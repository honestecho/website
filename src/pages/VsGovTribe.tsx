import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart2, Target, CheckCircle, Zap, Filter, Layers } from 'lucide-react';
import FlyIn from '../components/FlyIn';
import Notice from '../components/Notice';
import { SoftwareApplicationSchema, FAQPageSchema } from '../components/SchemaOrg';
import HeroPursuitCardZoom from '../components/HeroPursuitCardZoom';

const faqs = [
  {
    q: 'What is the best GovTribe alternative for bid/no-bid decisions?',
    a: 'GovTribe is a federal market research tool — contract history, agency spend, competitor and people search. It can now also answer "should we bid this one": subject to GovTribe AI access and credits, GovTribe AI drafts a Bid / No-Bid Assessment as a Word document, with a pursue, no-bid, watch or partner recommendation built from the notice, its files and the company details you add. HE Pursuit is built only for that call. It evaluates a specific SAM.gov notice against your company profile and returns a Go, Conditional Go, or No-Go recommendation with the drivers behind it, and its notice analyzer is free with no account. If you already research in GovTribe, its draft may be enough. If you want a first read on a notice without an account, start with HE Pursuit\'s free analyzer.',
  },
  {
    q: 'How much does GovTribe cost compared to HE Pursuit?',
    a: 'GovTribe sells per-seat annual subscriptions and quotes pricing on request. HE Pursuit publishes its pricing: Free, Starter at $99/month, Pro at $199/month, and Team at $299/month, with no credit card required to start. The SAM.gov notice analyzer is free and requires no account at all.',
  },
  {
    q: 'Who should NOT use HE Pursuit?',
    a: 'Teams whose real need is market research. If you want to study an agency\'s spending history, map competitors, track federal award data across years, or find the contracting officer behind a program, GovTribe does those things and HE Pursuit does not. HE Pursuit assumes you can already find opportunities and helps you decide which ones deserve proposal hours.',
  },
  {
    q: 'Does HE Pursuit replace GovTribe?',
    a: 'For most small contractors it solves a different problem rather than replacing it. Teams that use both typically research the market in GovTribe and run the go/no-go decision in HE Pursuit. Teams that only use GovTribe to triage new notices can try that job in HE Pursuit\'s free analyzer first.',
  },
  {
    q: 'Can I try HE Pursuit without signing up?',
    a: 'Yes. The SAM.gov notice analyzer at honestecho.com/tools/sam-gov-notice-analyzer is public and requires no login — paste any notice ID or SAM.gov URL and it returns a scored assessment with the reasoning behind it.',
  },
];

const cards = [
  {
    Icon: CheckCircle,
    title: 'Go / Conditional Go / No-Go output',
    body: "GovTribe AI drafts a bid/no-bid memo in Word for you to comment on and revise. A completed HE Pursuit evaluation ends with a clear recommendation — Go, Conditional Go, or No-Go — and the drivers behind it, grounded in structured analysis, not gut feel.",
  },
  {
    Icon: Target,
    title: 'Pursuit qualification, not market analytics',
    body: "GovTribe is built around market intelligence — contract history, agency spend, competitor analysis — with bid/no-bid drafting added through GovTribe AI. HE Pursuit is built around one question: should you pursue this specific opportunity? It structures the go/no-go decision your team needs to make right now.",
  },
  {
    Icon: BarChart2,
    title: 'Stop browsing. Start deciding.',
    body: "GovTribe is built for market research. HE Pursuit is a decision workflow. It walks you through fit, eligibility, strategic value, and effort — and produces a structured recommendation your team can act on.",
  },
  {
    Icon: Filter,
    title: 'Filter out weak fits before they drain resources',
    body: "If your problem is qualification rather than discovery, HE Pursuit is built for it: the free analyzer screens a notice before you spend proposal hours on it.",
  },
  {
    Icon: Zap,
    title: 'A shorter path to a decision',
    body: "HE Pursuit takes a notice from opportunity to a recommendation in one structured pass, so your team can qualify more opportunities without adding overhead.",
  },
  {
    Icon: Layers,
    title: 'Use what fits your stage',
    body: "If you need deep market intel, GovTribe delivers. If you need to decide whether to pursue a specific SAM.gov opportunity — today, with limited BD bandwidth — HE Pursuit is the tool that fits.",
  },
];

export default function VsGovTribe() {
  return (
    <>
      <Helmet>
        <title>HE Pursuit vs GovTribe — GovTribe Alternative for GovCon Teams</title>
        <meta name="description" content="A GovTribe alternative built only for bid/no-bid decisions. HE Pursuit helps small contractors qualify SAM.gov opportunities, and its notice analyzer is free with no account." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://honestecho.com/vs-govtribe" />
        <meta property="og:title" content="HE Pursuit vs GovTribe — GovTribe Alternative for GovCon Teams" />
        <meta property="og:description" content="GovTribe is market research with an AI-drafted bid/no-bid memo. HE Pursuit is built only for the bid/no-bid call, and its SAM.gov notice analyzer is free with no account." />
        <meta property="og:image" content="https://honestecho.com/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="HE Pursuit vs GovTribe — GovTribe Alternative for GovCon Teams" />
        <meta name="twitter:description" content="GovTribe is market research with an AI-drafted bid/no-bid memo. HE Pursuit is built only for the bid/no-bid call, and its SAM.gov notice analyzer is free with no account." />
        <meta name="twitter:image" content="https://honestecho.com/og-image.jpg" />
      </Helmet>
      <SoftwareApplicationSchema />

      {/* Hero — copy left, live sample verdict right (same pattern as Home) */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          <div className="w-full lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00c3ff]/10 border border-[#00c3ff]/20 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00c3ff]"></div>
              <span className="text-xs font-bold text-[#00c3ff] tracking-widest uppercase font-label">GovTribe Alternative</span>
            </div>
            <h1 className="font-headline font-black text-5xl md:text-6xl xl:text-7xl text-white mb-5 tracking-tighter leading-tight drop-shadow-2xl">
              Beyond market data.<br className="hidden md:block" /> Built for bid decisions.
            </h1>
            <p className="text-[#a0b2c8] text-lg leading-relaxed font-body max-w-3xl">
              GovTribe is a strong market intelligence tool. But if your team's real bottleneck is deciding which SAM.gov opportunities are worth pursuing — not finding them — HE Pursuit is built for that one job, and you can try it on a real notice free, without an account.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-8">
              <Link
                to="/tools/sam-gov-notice-analyzer/"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#00c3ff] text-[#030B17] font-bold rounded-lg shadow-[0_0_40px_rgba(0,195,255,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all font-headline focus-visible:ring-2 focus-visible:ring-[#00c3ff] focus-visible:outline-none"
              >
                Analyze a SAM.gov Notice — Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/signup/"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#0b1120] border border-[#1e2d4a] text-white font-bold rounded-lg hover:bg-[#152033] hover:border-[#00c3ff]/40 transition-all duration-300 font-headline focus-visible:ring-2 focus-visible:ring-[#00c3ff] focus-visible:outline-none"
              >
                Start Free
              </Link>
            </div>
          </div>
          <div className="w-full lg:w-[58%] relative hidden md:flex items-center transition-transform duration-700 hover:-translate-y-2">
            <HeroPursuitCardZoom />
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <FlyIn>
            <p className="sm:hidden text-xs text-[#8b9bb4] font-body text-right mb-2">Swipe to compare &rarr;</p>
            <div className="relative">
            <div className="overflow-x-auto rounded-2xl border border-[#1e2d4a] bg-[#0b1120]">
              <table className="w-full min-w-[560px] text-left font-body text-sm">
                <thead>
                  <tr className="border-b border-[#1e2d4a]">
                    <th scope="col" className="px-6 py-4 w-[22%] sticky left-0 z-10 bg-[#0b1120] border-r border-[#1e2d4a]"><span className="sr-only">Category</span></th>
                    <th scope="col" className="px-6 py-4 font-headline font-bold text-[#8b9bb4] tracking-tight">GovTribe</th>
                    <th scope="col" className="px-6 py-4 font-headline font-bold text-[#00c3ff] tracking-tight border-l border-[#00c3ff]/25 bg-[#00c3ff]/[0.07]">HE&nbsp;Pursuit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#1e2d4a]">
                    <th scope="row" className="px-6 py-4 font-headline font-bold text-xs tracking-widest uppercase text-[#8b9bb4] align-top sticky left-0 z-10 bg-[#0b1120] border-r border-[#1e2d4a]">Built for</th>
                    <td className="px-6 py-4 text-[#8b9bb4] leading-relaxed align-top">Researchers and analysts</td>
                    <td className="px-6 py-4 text-white leading-relaxed align-top border-l border-[#00c3ff]/25 bg-[#00c3ff]/[0.05]">Owner-operators and small contracting teams</td>
                  </tr>
                  <tr className="border-b border-[#1e2d4a]">
                    <th scope="row" className="px-6 py-4 font-headline font-bold text-xs tracking-widest uppercase text-[#8b9bb4] align-top sticky left-0 z-10 bg-[#0b1120] border-r border-[#1e2d4a]">The job it does</th>
                    <td className="px-6 py-4 text-[#8b9bb4] leading-relaxed align-top">Market intelligence — contract history, agency spend, competitor analysis</td>
                    <td className="px-6 py-4 text-white leading-relaxed align-top border-l border-[#00c3ff]/25 bg-[#00c3ff]/[0.05]">Bid/no-bid qualification of a specific opportunity</td>
                  </tr>
                  <tr className="border-b border-[#1e2d4a]">
                    <th scope="row" className="px-6 py-4 font-headline font-bold text-xs tracking-widest uppercase text-[#8b9bb4] align-top sticky left-0 z-10 bg-[#0b1120] border-r border-[#1e2d4a]">What you get</th>
                    <td className="px-6 py-4 text-[#8b9bb4] leading-relaxed align-top">Market data, plus a GovTribe AI bid/no-bid draft in Word to revise (subject to GovTribe AI access and credits)</td>
                    <td className="px-6 py-4 text-white leading-relaxed align-top border-l border-[#00c3ff]/25 bg-[#00c3ff]/[0.05]">A Go, Conditional Go, or No-Go recommendation</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-headline font-bold text-xs tracking-widest uppercase text-[#8b9bb4] align-top sticky left-0 z-10 bg-[#0b1120] border-r border-[#1e2d4a]">Free way to try it</th>
                    <td className="px-6 py-4 text-[#8b9bb4] leading-relaxed align-top">7-day free trial</td>
                    <td className="px-6 py-4 leading-relaxed align-top border-l border-[#00c3ff]/25 bg-[#00c3ff]/[0.05]">Notice analyzer, <span className="text-[#00c3ff] font-bold">free with no account</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="sm:hidden pointer-events-none absolute inset-y-0 right-0 w-12 rounded-r-2xl bg-gradient-to-l from-[#0b1120] to-transparent" aria-hidden="true"></div>
            </div>
            <Notice tone="soft" align="left" className="mt-4">
              If you need deep market intel, GovTribe delivers. For a fast, free first read on whether to bid, start with <span className="font-bold text-[#00c3ff]">HE Pursuit</span>.
            </Notice>
          </FlyIn>
        </div>
      </section>

      {/* Cards */}
      <section className="pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {cards.map((card, i) => (
              <FlyIn key={card.title} delay={['', 'delay-150', 'delay-300', 'delay-[450ms]'][i % 4]}>
              <div className="group bg-[#0b1120] border border-[#1e2d4a] rounded-2xl p-8 relative overflow-hidden h-full hover:border-[#00c3ff]/40 hover:shadow-[0_0_40px_rgba(0,195,255,0.08)] transition-all duration-500">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#00c3ff]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl"></div>
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-10 h-10 flex items-center justify-center relative overflow-visible shrink-0">
                    <div className="absolute inset-0 bg-[#00c3ff] blur-md opacity-20 group-hover:opacity-60 transition-opacity duration-500 rounded-full scale-150"></div>
                    <card.Icon className="w-5 h-5 text-[#00c3ff] group-hover:text-white group-hover:scale-110 drop-shadow-[0_0_8px_rgba(0,195,255,0.8)] group-hover:drop-shadow-[0_0_15px_rgba(0,195,255,1)] transition-all duration-500 ease-out relative z-10" fill="currentColor" fillOpacity={0.15} strokeWidth={2} />
                  </div>
                  <h2 className="font-headline font-bold text-white text-xl tracking-tight pt-1.5">{card.title}</h2>
                </div>
                <p className="text-[#a0b2c8] text-sm font-body leading-relaxed">{card.body}</p>
              </div>
              </FlyIn>
            ))}
          </div>
        </div>
      </section>

      {/* Appian Example */}
      <section className="pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#0b1120] border border-[#00c3ff]/30 rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#00c3ff]/60 to-transparent rounded-t-2xl"></div>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,195,255,0.04)_0%,transparent_70%)] pointer-events-none"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00c3ff]/10 border border-[#00c3ff]/20 mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00c3ff]"></div>
                <span className="text-xs font-bold text-[#00c3ff] tracking-widest uppercase font-label">Based on Real Events</span>
              </div>
              <h2 className="font-headline font-bold text-white text-2xl tracking-tight mb-4">
                You already found the opportunity. The question is whether to bid it.
              </h2>
              <p className="text-[#a0b2c8] text-sm font-body leading-relaxed mb-4">
                Discovery wasn't the hard part here — anyone watching the market saw this federal services solicitation come through. The trap was inside the requirements: the buyer wanted a{' '}
                <strong className="text-white">senior Appian-certified developer with 10+ years of federal acquisition experience and an active Top Secret clearance</strong>.
                {' '}Run that combination through LinkedIn and fewer than twenty people worldwide match all three criteria. That wasn't deliberate exclusivity — it was a buyer trying to sound thorough.
                Every small business that got as far as reading the requirement faced the same fork: self-disqualify, or burn an afternoon on a{' '}
                <em>"we don't quite meet this but..."</em> paragraph destined to fail compliance review.
              </p>
              <p className="text-[#00c3ff] font-bold font-body">
                That's the qualification gap. HE Pursuit's Phase 2 eligibility review scans every requirement for hard disqualifiers like this one — so the No-Go call costs you minutes, not the afternoon.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQPageSchema items={faqs} />
      <section className="py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline font-bold text-white text-3xl tracking-tight text-center mb-8">
            GovTribe alternative questions, answered
          </h2>
          <div className="space-y-4">
            {faqs.map(f => (
              <div key={f.q} className="bg-[#0b1120] border border-[#1e2d4a] rounded-2xl p-6">
                <h3 className="font-headline font-bold text-white text-base mb-2">{f.q}</h3>
                <p className="text-[#a0b2c8] text-sm font-body leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-8 pb-24 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/signup/"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#00c3ff] text-[#030B17] font-bold rounded-lg shadow-[0_0_40px_rgba(0,195,255,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all font-headline focus-visible:ring-2 focus-visible:ring-[#00c3ff] focus-visible:outline-none"
          >
            Start Free
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/pricing/"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#0b1120] border border-[#1e2d4a] text-white font-bold rounded-lg hover:bg-[#152033] hover:border-[#00c3ff]/40 transition-all duration-300 font-headline focus-visible:ring-2 focus-visible:ring-[#00c3ff] focus-visible:outline-none"
          >
            See Pricing
          </Link>
        </div>
      </section>
    </>
  );
}
