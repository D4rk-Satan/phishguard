import { NextRequest } from "next/server";
import { checkAllowlist, checkBlocklist } from "../../../lib/crypto-blocklist";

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

    let score = 0;
    const reasons: string[] = [];

    // 2) Call Google Safe Browsing API v4
    const apiKey = process.env.GOOGLE_SAFE_BROWSING_KEY;
    console.log("Safe Browsing Key status:", apiKey ? "loaded ✓" : "missing ✗");
    if (!apiKey) {
      console.warn("GOOGLE_SAFE_BROWSING_KEY is not set. Skipping Safe Browsing check.");
    } else {
      try {
        const response = await fetch(
          `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${apiKey}`,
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
        const data = await response.json();
        console.log("Safe Browsing response:", JSON.stringify(data));
        if (data.matches && data.matches.length > 0) {
          score += 60;
          reasons.push("Flagged by Google Safe Browsing: " + data.matches[0].threatType);
        }
      } catch (err) {
        console.error("Error calling Google Safe Browsing API:", err);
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
