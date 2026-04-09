"use client";

import React, { useState, useEffect } from "react";

const Shield = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);

const SearchIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
);

const CheckCircle = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>
);

const AlertTriangle = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
);

const XCircle = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>
);

const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
);

const LinkIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
);

const Loader2 = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
);

const MailIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);

const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
);

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [fbName, setFbName] = useState("");
  const [fbEmail, setFbEmail] = useState("");
  const [fbType, setFbType] = useState("Bug Report");
  const [fbMessage, setFbMessage] = useState("");
  const [fbAttachedUrl, setFbAttachedUrl] = useState("");

  useEffect(() => {
    setMounted(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFeedbackOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!mounted) return null;

  const examples = [
    "https://metamask.xyz",
    "https://uniswap.click",
    "https://app.arbitrum.top"
  ];

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:alpha.gk@protonmail.com?subject=${encodeURIComponent(`[PhishGuard Feedback] ${fbType}`)}&body=${encodeURIComponent(
      `Name: ${fbName}\nEmail: ${fbEmail}\nFeedback Type: ${fbType}\nMessage:\n${fbMessage}\n\nAttached URL: ${fbAttachedUrl}`
    )}`;
    window.location.href = mailtoLink;
    
    setFeedbackOpen(false);
    setFbName("");
    setFbEmail("");
    setFbMessage("");
    setFbType("Bug Report");
    setFbAttachedUrl("");

    setToastMessage("Feedback sent! Thank you.");
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCheck = async (testUrl: string) => {
    if (!testUrl) return;
    setLoading(true);
    setResult(null);
    setError(null);
    setUrl(testUrl);
    setFbAttachedUrl(testUrl);
    
    try {
      const res = await fetch("/api/check", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ url: testUrl })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to check URL");
      }
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getVerdictConfig = (verdict: string) => {
    switch (verdict) {
      case 'block':
        return {
          color: "text-rose-400",
          bg: "bg-rose-400/10",
          border: "border-rose-500/30",
          gradient: "from-rose-500/20 to-transparent",
          icon: <XCircle className="w-8 h-8 text-rose-400" />,
          label: "Malicious (Block)",
          barColor: "bg-rose-500"
        };
      case 'warn':
        return {
          color: "text-amber-400",
          bg: "bg-amber-400/10",
          border: "border-amber-500/30",
          gradient: "from-amber-500/20 to-transparent",
          icon: <AlertTriangle className="w-8 h-8 text-amber-400" />,
          label: "Suspicious (Warning)",
          barColor: "bg-amber-500"
        };
      case 'safe':
      default:
        return {
          color: "text-emerald-400",
          bg: "bg-emerald-400/10",
          border: "border-emerald-500/30",
          gradient: "from-emerald-500/20 to-transparent",
          icon: <CheckCircle className="w-8 h-8 text-emerald-400" />,
          label: "Safe to Visit",
          barColor: "bg-emerald-500"
        };
    }
  };

  return (
    <main suppressHydrationWarning={true} className="min-h-screen bg-[#050914] text-white relative overflow-hidden flex flex-col items-center pt-24 pb-12 selection:bg-purple-500/30 w-full px-4">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-purple-700/20 rounded-full mix-blend-screen filter blur-[100px] opacity-70 pointer-events-none"></div>
      <div className="absolute top-[20%] right-[-10%] w-[35rem] h-[35rem] bg-blue-700/20 rounded-full mix-blend-screen filter blur-[100px] opacity-70 pointer-events-none"></div>

      <div className="z-10 w-full max-w-4xl flex flex-col items-center text-center">
        {/* Brand / Hero */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-purple-300 text-sm font-medium mb-8 backdrop-blur-md">
          <Shield className="w-4 h-4" />
          <span>Web3 Security Scanner</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-br from-white via-indigo-100 to-purple-400 bg-clip-text text-transparent drop-shadow-sm">
          PhishGuard
        </h1>
        
        <p className="text-lg md:text-2xl text-slate-400 font-light max-w-2xl mb-12 leading-relaxed">
          Protect your crypto wallet from phishing attacks. <br className="hidden md:block"/>
          Instantly analyze suspicious URLs.
        </p>

        {/* Input Form */}
        <form 
          onSubmit={(e) => { e.preventDefault(); handleCheck(url); }} 
          className="w-full max-w-2xl relative group mb-8"
        >
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
            <LinkIcon className="w-6 h-6 text-slate-500 group-focus-within:text-purple-400 transition-colors" />
          </div>
          <input 
            suppressHydrationWarning={true}
            type="url" 
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full pl-14 pr-36 md:pr-40 py-5 md:py-6 bg-slate-900/60 backdrop-blur-2xl border border-slate-700/60 rounded-3xl text-lg md:text-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all shadow-2xl"
            placeholder="e.g. https://metamask.xyz"
          />
          <div className="absolute inset-y-2 right-2 flex items-center">
            <button 
              suppressHydrationWarning={true}
              type="submit"
              disabled={loading || !url}
              className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-2xl shadow-lg transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="hidden md:inline">Scanning</span>
                </>
              ) : (
                <>
                  <span>Check</span>
                  <SearchIcon className="w-5 h-5 hidden md:block" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Example Chips */}
        <div className="flex flex-col items-center gap-3 w-full animate-in fade-in duration-700">
          <p className="text-sm text-slate-500 font-medium tracking-wide uppercase">Try an example</p>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {examples.map((ex, idx) => (
              <button 
                key={idx}
                type="button"
                onClick={() => handleCheck(ex)}
                disabled={loading}
                className="px-4 py-2 rounded-xl bg-slate-800/50 hover:bg-slate-700 border border-slate-700/50 text-slate-300 text-sm transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>

        {/* Error Handle */}
        {error && (
          <div className="mt-8 px-6 py-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center gap-3 animate-in slide-in-from-bottom-4 duration-300 max-w-2xl w-full">
            <AlertTriangle className="w-5 h-5" />
            <p className="text-left font-medium">{error}</p>
          </div>
        )}

        {/* Results Card */}
        {result && !error && (
          <div className="w-full max-w-2xl mt-12 text-left animate-[fade-in-up_0.5s_ease-out_forwards]">
            <style dangerouslySetInnerHTML={{__html: `
              @keyframes fade-in-up {
                0% { opacity: 0; transform: translateY(20px); }
                100% { opacity: 1; transform: translateY(0); }
              }
            `}} />
            
            {(() => {
              const cfg = getVerdictConfig(result.verdict);
              const hasDownloadWarning = result.reasons && result.reasons.some((r: string) => {
                const low = r.toLowerCase();
                return low.includes('download') || low.includes('install') || low.includes('extension') || low.includes('executable');
              });
              return (
                <div className={`relative overflow-hidden rounded-3xl border ${cfg.border} bg-slate-900/80 backdrop-blur-xl shadow-2xl transition-all duration-500`}>
                  {/* Top Gradient Accents */}
                  <div className={`absolute top-0 inset-x-0 h-1 ${cfg.barColor}`}></div>
                  <div className={`absolute top-0 inset-x-0 h-32 bg-gradient-to-b ${cfg.gradient} opacity-50 pointer-events-none`}></div>
                  
                  <div className="p-6 md:p-8 relative z-10">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-2xl ${cfg.bg} ${cfg.border} border`}>
                          {cfg.icon}
                        </div>
                        <div>
                          <p className="text-sm text-slate-400 font-medium uppercase tracking-widest mb-1">Verdict</p>
                          <h2 className={`text-2xl md:text-3xl font-bold ${cfg.color}`}>{cfg.label}</h2>
                        </div>
                      </div>
                      <div className="text-right flex flex-col items-end">
                         <div className="text-4xl md:text-5xl font-black text-white mix-blend-overlay opacity-90">
                           {result.score}
                         </div>
                         <div className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">Threat Score</div>
                      </div>
                    </div>

                    {/* Threat Bar */}
                    <div className="mb-8">
                      <div className="flex justify-between text-xs text-slate-500 font-medium mb-2 px-1">
                        <span>Safe (0)</span>
                        <span>High Risk (100)</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-3 md:h-4 overflow-hidden border border-slate-700/50 shadow-inner">
                        <div 
                          className={`h-full ${cfg.barColor} transition-all duration-1000 ease-in-out relative`} 
                          style={{ width: `${result.score}%` }} 
                        >
                          <div className="absolute inset-0 bg-white/20 w-full h-full animate-pulse"></div>
                        </div>
                      </div>
                    </div>

                    {hasDownloadWarning && (
                      <div className="mb-6 p-4 rounded-xl bg-red-950/80 border border-red-500/50 shadow-lg flex gap-3 text-red-200 animate-in fade-in slide-in-from-top-2 duration-500">
                        <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                        <div className="text-sm leading-relaxed">
                          <strong className="block text-red-400 text-base mb-1 font-bold">WARNING: This link may prompt you to download software.</strong>
                          Never install crypto wallets, extensions, or apps from unknown links. Always use official sources like metamask.io, phantom.app, or your browser's official extension store.
                        </div>
                      </div>
                    )}

                    {/* Reasons list */}
                    <div className="bg-slate-950/50 rounded-2xl p-5 border border-slate-800/50 shadow-inner">
                      <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4 pb-4 border-b border-slate-800/50">Analysis Breakdown</h3>
                      <ul className="space-y-3">
                        {result.reasons && result.reasons.length > 0 ? result.reasons.map((r: string, i: number) => (
                          <li key={i} className="flex items-start group">
                            <div className="flex-shrink-0 mt-0.5 mr-3 p-0.5 rounded-full bg-slate-800 group-hover:bg-slate-700 transition-colors">
                              <ChevronRight className={`w-4 h-4 ${cfg.color}`} />
                            </div>
                            <span className="text-slate-300 leading-relaxed text-sm md:text-base">{r}</span>
                          </li>
                        )) : (
                          <li className="flex items-start">
                            <div className="flex-shrink-0 mt-0.5 mr-3 p-0.5 rounded-full bg-emerald-900/50">
                              <CheckCircle className="w-4 h-4 text-emerald-400" />
                            </div>
                            <span className="text-slate-300 leading-relaxed text-sm md:text-base">All basic security checks passed. No suspicious indicators detected.</span>
                          </li>
                        )}
                      </ul>
                    </div>

                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>

      <div className="absolute bottom-6 text-slate-600 text-sm font-medium z-10">
        Stay safe in Web3
      </div>

      {/* Feedback FAB */}
      <button
        onClick={() => setFeedbackOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-slate-900/60 backdrop-blur-xl border border-purple-500/30 text-purple-300 font-semibold shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] hover:bg-slate-800 transition-all duration-300 hover:-translate-y-1 group"
      >
        <MailIcon className="w-5 h-5 group-hover:text-purple-400 transition-colors" />
        <span>Feedback</span>
      </button>

      {/* Feedback Modal */}
      {feedbackOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300">
          <div 
            className="absolute inset-0"
            onClick={() => setFeedbackOpen(false)}
          ></div>
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700/60 rounded-3xl p-6 md:p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setFeedbackOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <XIcon className="w-5 h-5" />
            </button>
            <h2 className="text-2xl font-bold text-white mb-1">Send Feedback</h2>
            <p className="text-slate-400 text-sm mb-6">Help us improve PhishGuard</p>

            <form onSubmit={handleFeedbackSubmit} className="space-y-4 text-left">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Your Name</label>
                  <input
                    type="text"
                    suppressHydrationWarning={true}
                    value={fbName}
                    onChange={e => setFbName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950/50 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                    placeholder="Satoshi Nakamoto"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Your Email</label>
                  <input
                    type="email"
                    suppressHydrationWarning={true}
                    value={fbEmail}
                    onChange={e => setFbEmail(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950/50 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                    placeholder="satoshi@bitcoin.org"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Feedback Type</label>
                <select
                  suppressHydrationWarning={true}
                  value={fbType}
                  onChange={e => setFbType(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950/50 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors appearance-none"
                >
                  <option>Bug Report</option>
                  <option>False Positive (safe site flagged)</option>
                  <option>False Negative (phishing site missed)</option>
                  <option>Feature Request</option>
                  <option>General Feedback</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Message</label>
                <textarea
                  required
                  suppressHydrationWarning={true}
                  value={fbMessage}
                  onChange={e => setFbMessage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950/50 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors min-h-[100px] resize-y"
                  placeholder="Describe your feedback..."
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Attach URL</label>
                <input
                  type="url"
                  suppressHydrationWarning={true}
                  value={fbAttachedUrl}
                  onChange={e => setFbAttachedUrl(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950/50 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                  placeholder="https://... (optional)"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-800/60 mt-2">
                <button
                  type="button"
                  suppressHydrationWarning={true}
                  onClick={() => setFeedbackOpen(false)}
                  className="px-5 py-2.5 rounded-xl font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  suppressHydrationWarning={true}
                  className="px-5 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg transition-all hover:shadow-purple-500/25"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3 rounded-full bg-emerald-950/90 border border-emerald-500/50 shadow-2xl animate-in fade-in slide-in-from-bottom-5 text-emerald-200">
          <CheckCircle className="w-5 h-5 text-emerald-400" />
          <span className="font-medium text-sm">{toastMessage}</span>
        </div>
      )}
    </main>
  );
}
