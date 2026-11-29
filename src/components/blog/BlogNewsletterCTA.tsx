import { useState } from 'react';
import { Mail, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

export function BlogNewsletterCTA() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email.trim()) {
            setSubmitted(true);
        }
    };

    return (
        <section className="mt-16 sm:mt-24 overflow-hidden rounded-2xl bg-gradient-to-br from-navy via-[#0c2445] to-navy p-8 sm:p-12 text-white shadow-xl border border-gold/30">
            <div className="max-w-3xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 rounded bg-gold/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold border border-gold/40 mb-4">
                    <ShieldCheck size={14} />
                    <span>Infinity Technical Journal</span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-white leading-tight">
                    Stay Ahead of Fire Safety &amp; Architectural Codes
                </h3>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300 max-w-xl mx-auto">
                    Subscribe to receive quarterly technical bulletins, NBC &amp; BS EN regulatory updates, and architectural specification templates directly in your inbox.
                </p>

                {submitted ? (
                    <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-500/20 border border-emerald-400/40 px-5 py-3 text-xs font-bold text-emerald-300 animate-fadeIn">
                        <CheckCircle2 size={18} />
                        <span>Thank you! You are now subscribed to Infinity Technical Bulletins.</span>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                        <div className="relative w-full">
                            <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                required
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="Enter your business email"
                                className="w-full rounded border border-white/20 bg-navy/90 py-3 pl-10 pr-3 text-xs text-white placeholder-slate-400 focus:border-gold focus:outline-none"
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn-shimmer w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded border border-gold bg-red px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-red/90"
                        >
                            <span>Subscribe</span>
                            <ArrowRight size={14} />
                        </button>
                    </form>
                )}

                <p className="mt-4 text-[10px] text-slate-400">
                    Strict privacy. Zero spam. Unsubscribe at any time.
                </p>
            </div>
        </section>
    );
}
