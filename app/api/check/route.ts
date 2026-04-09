import { NextRequest } from "next/server";
import { checkAllowlist, checkBlocklist } from "../../../lib/crypto-blocklist";
import { LRUCache } from 'lru-cache';

const urlCache = new LRUCache<string, { score: number, verdict: string, reasons: string[] }>({
  max: 500,
  ttl: 1000 * 60 * 60 * 24 // 24 hours
});

function calculateEntropy(str: string): number {
  if (!str) return 0;
  const len = str.length;
  const frequencies: Record<string, number> = {};
  for (let i = 0; i < len; i++) {
    const char = str[i];
    frequencies[char] = (frequencies[char] || 0) + 1;
  }

  let entropy = 0;
  for (const count of Object.values(frequencies)) {
    const p = count / len;
    entropy -= p * Math.log2(p);
  }
  return entropy;
}


export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { url } = body;

    // 1) Validate the URL format
    if (!url || typeof url !== 'string') {
      return Response.json({ error: "Missing or invalid 'url' in request body" }, { status: 400 });
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
    } catch {
      return Response.json({ error: "Invalid URL format" }, { status: 400 });
    }

    const hostname = parsedUrl.hostname.toLowerCase();

    if (checkAllowlist(hostname)) {
      return Response.json({
        url,
        score: 0,
        verdict: "safe",
        reasons: ["Verified legitimate crypto domain"]
      }, { status: 200 });
    }

    const blockMatch = checkBlocklist(hostname);
    if (blockMatch) {
      return Response.json({
        url,
        score: 100,
        verdict: "block",
        reasons: [blockMatch.reason, "Chain targeted: " + blockMatch.chain]
      }, { status: 200 });
    }

    const normalizedUrl = parsedUrl.href;
    try {
      const cachedResult = urlCache.get(normalizedUrl);
      if (cachedResult) {
        return Response.json({ url, ...cachedResult }, { status: 200 });
      }
    } catch (err) {
      console.warn("Cache check failed, falling back to fresh scan:", err);
    }

    let score = 0;
    const reasons: string[] = [];

    // 2) Call APIs in parallel (Google Safe Browsing, VirusTotal, urlscan.io)
    const apiCalls: Promise<{ score: number, reason: string } | null>[] = [];

    // Google Safe Browsing
    const gsApiKey = process.env.GOOGLE_SAFE_BROWSING_KEY;
    console.log("Safe Browsing Key status:", gsApiKey ? "loaded ✓" : "missing ✗");
    if (gsApiKey) {
      apiCalls.push((async () => {
        try {
          const response = await fetch(
            `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${gsApiKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                client: { clientId: "phishguard", clientVersion: "1.0.0" },
                threatInfo: {
                  threatTypes: ["MALWARE", "SOCIAL_ENGINEERING", "UNWANTED_SOFTWARE", "POTENTIALLY_HARMFUL_APPLICATION"],
                  platformTypes: ["ANY_PLATFORM"],
                  threatEntryTypes: ["URL"],
                  threatEntries: [{ url: url }]
                }
              })
            }
          );
          if (!response.ok) return null;
          const data = await response.json();
          if (data.matches && data.matches.length > 0) {
            return { score: 60, reason: "Flagged by Google Safe Browsing: " + data.matches[0].threatType };
          }
        } catch (err) {
          console.error("Error calling Google Safe Browsing API:", err);
        }
        return null;
      })());
    } else {
      console.warn("GOOGLE_SAFE_BROWSING_KEY is not set. Skipping Safe Browsing check.");
    }

    // VirusTotal
    const vtApiKey = process.env.VIRUSTOTAL_API_KEY;
    if (vtApiKey) {
      apiCalls.push((async () => {
        try {
          // Base64 encode URL without padding for v3 API
          const base64url = Buffer.from(url).toString('base64').replace(/=/g, '');
          const response = await fetch(`https://www.virustotal.com/api/v3/urls/${base64url}`, {
            headers: { 'x-apikey': vtApiKey }
          });
          if (!response.ok) return null;
          const data = await response.json();
          const malicious = data.data?.attributes?.last_analysis_stats?.malicious || 0;
          if (malicious > 2) {
            return { score: 50, reason: `Flagged as malicious by ${malicious} vendors on VirusTotal` };
          }
        } catch (err) {
          console.error("Error calling VirusTotal API:", err);
        }
        return null;
      })());
    }

    // urlscan.io
    const urlscanApiKey = process.env.URLSCAN_API_KEY;
    if (urlscanApiKey) {
      apiCalls.push((async () => {
        try {
          const response = await fetch(`https://urlscan.io/api/v1/search/?q=domain:${hostname}`, {
            headers: { 'API-Key': urlscanApiKey }
          });
          if (!response.ok) return null;
          const data = await response.json();

          if (data.results && data.results.length > 0) {
            // Check if any recent scan for the domain is malicious
            const isMalicious = data.results.some((r: any) =>
              r.verdicts?.overall?.malicious === true || r.verdicts?.urlscan?.malicious === true || (r.result && typeof r.result === 'string' && r.result.includes('malicious'))
            );
            if (isMalicious) {
              return { score: 40, reason: "Recent scan on urlscan.io flagged domain as malicious" };
            }
          }
        } catch (err) {
          console.error("Error calling urlscan.io API:", err);
        }
        return null;
      })());
    }

    const settledResults = await Promise.allSettled(apiCalls);
    for (const res of settledResults) {
      if (res.status === 'fulfilled' && res.value) {
        score += res.value.score;
        reasons.push(res.value.reason);
      } else if (res.status === 'rejected') {
        console.error("One of the parallel API calls failed:", res.reason);
      }
    }

    // STEP 6B — Download and app installation detection
    const fullUrlLower = parsedUrl.href.toLowerCase();
    const urlPathLower = parsedUrl.pathname.toLowerCase();
    const cryptoBrands = ['metamask', 'uniswap', 'arbitrum', 'opensea', 'coinbase'];

    // HIGH RISK (+45)
    if (fullUrlLower.includes('download') && ['wallet', 'extension', 'app', 'setup', 'installer', 'client'].some(k => fullUrlLower.includes(k))) {
      score += 45;
      reasons.push("Prompts downloading a wallet/app — never download crypto software from unknown links");
    }
    const executableExts = ['.exe', '.msi', '.dmg', '.pkg', '.apk', '.ipa', '.zip', '.rar', '.7z', '.bat', '.sh', '.ps1'];
    if (executableExts.some(ext => urlPathLower.endsWith(ext))) {
      score += 45;
      reasons.push("Direct download of executable file — extremely high risk");
    }
    const foundBrandPathDL = cryptoBrands.find(brand => fullUrlLower.includes(brand) && ['/download/', '/install/', '/setup/'].some(p => urlPathLower.includes(p)));
    if (foundBrandPathDL) {
      score += 45;
      reasons.push(`Fake ${foundBrandPathDL} software download — install only from official sources`);
    }

    // MEDIUM RISK (+30)
    if (fullUrlLower.includes('extension') && ['install', 'add', 'chrome', 'firefox', 'brave', 'browser'].some(k => fullUrlLower.includes(k))) {
      score += 30;
      reasons.push("Prompts installing a browser extension — verify on official browser store only");
    }
    const foundBrandPlugin = cryptoBrands.find(brand => fullUrlLower.includes(brand) && ['plugin', 'addon'].some(k => fullUrlLower.includes(k)));
    if (foundBrandPlugin) {
      score += 30;
      reasons.push("Fake crypto plugin — could steal wallet keys");
    }
    const foundBrandUpdate = cryptoBrands.find(brand => fullUrlLower.includes(brand) && ['/releases/', '/latest/', '/update/'].some(p => urlPathLower.includes(p)));
    if (foundBrandUpdate) {
      score += 30;
      reasons.push(`Fake software update for ${foundBrandUpdate}`);
    }
    if (fullUrlLower.includes('wallet') && ['restore', 'recover'].some(k => fullUrlLower.includes(k)) && fullUrlLower.includes('download')) {
      score += 30;
      reasons.push("Wallet recovery download — seed phrase theft tactic");
    }

    // LOWER RISK (+20)
    const foundBrandVersion = cryptoBrands.find(brand => fullUrlLower.includes(brand) && fullUrlLower.includes('version'));
    if (foundBrandVersion) {
      score += 20;
      reasons.push(`Fake versioned release of ${foundBrandVersion}`);
    }
    const foundBrandMirror = cryptoBrands.find(brand => fullUrlLower.includes(brand) && ['mirror', 'backup'].some(k => fullUrlLower.includes(k)));
    if (foundBrandMirror) {
      score += 20;
      reasons.push(`Unofficial mirror of ${foundBrandMirror} software`);
    }
    if (fullUrlLower.includes('bot') && ['download', 'install', 'trade', 'profit'].some(k => fullUrlLower.includes(k))) {
      score += 20;
      reasons.push("Crypto trading bot download — common malware vector");
    }

    // 3) Compute Shannon entropy on the domain name
    // Exclude the dots to measure the entropy of characters in the domain
    const domainWithoutDots = hostname.replace(/\./g, '');
    const entropy = calculateEntropy(domainWithoutDots);

    if (entropy > 3.8) {
      score += 40;
      reasons.push(`High Shannon entropy (${entropy.toFixed(2)}) indicating a potentially suspicious or DGA generated domain`);
    } else if (entropy > 3.3) {
      score += 20;
      reasons.push(`Moderate Shannon entropy (${entropy.toFixed(2)}) in domain name`);
    }

    // 4) Check for crypto brand impersonation
    const suspiciousTLDs = ['.xyz', '.io', '.click', '.top'];

    const hasSuspiciousTLD = suspiciousTLDs.some(tld => hostname.endsWith(tld));
    const hasCryptoBrand = cryptoBrands.some(brand => hostname.includes(brand));

    if (hasSuspiciousTLD && hasCryptoBrand) {
      score += 80;
      reasons.push("Domain contains a crypto brand keyword combined with a suspicious TLD");
    } else if (hasSuspiciousTLD) {
      score += 20;
      reasons.push("Domain uses a TLD frequently associated with suspicious sites");
    } else if (hasCryptoBrand) {
      score += 10;
      reasons.push("Domain contains a crypto brand keyword");
    }

    // Cap score at 100
    score = Math.min(score, 100);

    // 5) Return JSON with {url, score: 0-100, verdict: "safe"|"warn"|"block", reasons: string[]}
    let verdict = "safe";
    if (score >= 80) {
      verdict = "block";
    } else if (score >= 40) {
      verdict = "warn";
    }

    try {
      urlCache.set(normalizedUrl, { score, verdict, reasons });
    } catch (err) {
      console.warn("Saving to cache failed:", err);
    }

    return Response.json({
      url,
      score,
      verdict,
      reasons
    }, { status: 200 });

  } catch (error) {
    console.error("Error processing check request:", error);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
