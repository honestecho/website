import { Link, useLocation } from 'react-router-dom';
import { RESOURCES } from '../../content/resources';

// D-73 (2026-12-09): FAR part pages offer only the email list, so the analyzer link is hidden there.
const ANALYZER_TO = '/tools/sam-gov-notice-analyzer/';

export default function Footer() {
  const { pathname } = useLocation();
  const onFarPart = /^\/far-overhaul\/part-\d+\/?$/.test(pathname);
  return (
    <footer className="relative z-10 border-t border-[#1e2d4a] bg-[#030B17] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10">

        {/* Top: brand (centered) + 3 link columns (right-grouped) */}
        <div className="flex flex-col xl:flex-row items-stretch gap-12 mb-6">

          {/* Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <Link to="/" aria-label="Honest Echo home">
              <img src="/he-logo-mark.png" alt="Honest Echo" className="h-10 w-auto" />
            </Link>
            <div className="flex flex-col min-[360px]:flex-row items-stretch gap-3 sm:gap-5">
              <Link to="/" className="flex flex-col leading-none justify-between gap-1">
                <span className="font-headline font-black text-xl tracking-tighter leading-none">
                  <span className="text-white">Honest </span><span className="text-[#00c3ff]">Echo</span>
                </span>
                <span className="font-body text-xs text-[#8b9bb4] tracking-widest uppercase whitespace-nowrap">Know Before You Bid</span>
              </Link>
              <div className="hidden min-[360px]:block border-l border-[#1e2d4a] self-stretch"></div>
              <div className="flex flex-col justify-end gap-0.5 leading-none">
                <p className="text-xs text-[#8b9bb4]">Fairfax, VA</p>
                <a href="mailto:info@honestecho.com" className="text-xs text-[#8b9bb4] hover:text-[#00c3ff] transition-colors whitespace-nowrap">
                  info@honestecho.com
                </a>
              </div>
            </div>
          </div>

          {/* Link columns — centered in remaining space, generously spaced */}
          <div className="grid flex-1 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 items-start gap-8 lg:gap-10">

            {/* Product column */}
            <div>
              <p className="text-xs font-bold text-[#00c3ff] uppercase tracking-widest mb-3">Product</p>
              <ul className="space-y-2">
                {[
                  { label: 'How Pursuit Works', to: '/how-pursuit-works/' },
                  ...(onFarPart ? [] : [{ label: 'Free Analyzer', to: ANALYZER_TO }]),
                  { label: 'Pursuit Readout', to: '/tools/pursuit-readout/' },
                  { label: 'Construction Contracts', to: '/government-contracts-for-bid/construction/' },
                  { label: 'OT & CSO Notices', to: '/government-contracts-for-bid/other-transactions/' },
                  { label: 'Pricing', to: '/pricing/' },
                  { label: 'Security', to: '/security/' },
                  { label: 'FAQ', to: '/faq/' },
                ].map(({ label, to }) => (
                  <li key={to}>
                    <Link to={to} className="inline-block py-1 -my-1 text-sm text-[#8b9bb4] hover:text-white transition-colors sm:whitespace-nowrap">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Who it's for column */}
            <div>
              <p className="text-xs font-bold text-[#00c3ff] uppercase tracking-widest mb-3">Who It&rsquo;s For</p>
              <ul className="space-y-2">
                {[
                  { label: 'Small Business Owners', to: '/for-small-business-owners/' },
                  { label: 'Proposal Managers', to: '/for-proposal-managers/' },
                  { label: 'GovCon Consultants', to: '/for-govcon-consultants/' },
                ].map(({ label, to }) => (
                  <li key={to}>
                    <Link to={to} className="inline-block py-1 -my-1 text-sm text-[#8b9bb4] hover:text-white transition-colors sm:whitespace-nowrap">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company column */}
            <div>
              <p className="text-xs font-bold text-[#00c3ff] uppercase tracking-widest mb-3">Company</p>
              <ul className="space-y-2">
                {[
                  { label: 'About', to: '/about/' },
                  { label: 'Contact', to: '/contact/' },
                  { label: 'Terms of Service', to: '/terms/' },
                  { label: 'Privacy Policy', to: '/privacy/' },
                ].map(({ label, to }) => (
                  <li key={to}>
                    <Link to={to} className="inline-block py-1 -my-1 text-sm text-[#8b9bb4] hover:text-white transition-colors sm:whitespace-nowrap">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Compare column */}
            <div>
              <p className="text-xs font-bold text-[#00c3ff] uppercase tracking-widest mb-3">Compare</p>
              <ul className="space-y-2">
                {[
                  { label: 'vs GovWin', to: '/vs-govwin/' },
                  { label: 'vs GovTribe', to: '/vs-govtribe/' },
                  { label: 'SAM.gov Analysis', to: '/sam-gov-opportunity-analysis/' },
                ].map(({ label, to }) => (
                  <li key={to}>
                    <Link to={to} className="inline-block py-1 -my-1 text-sm text-[#8b9bb4] hover:text-white transition-colors sm:whitespace-nowrap">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Guides column — the grid has always declared five columns; the
                guides used to sit under Compare, which is where comparison
                pages belong. They now hang off their own index at /resources/. */}
            <div>
              <p className="text-xs font-bold text-[#00c3ff] uppercase tracking-widest mb-3">Guides</p>
              <ul className="space-y-2">
                {[
                  { label: 'All Guides', to: '/resources/' },
                  ...RESOURCES.map(r => ({ label: r.navLabel, to: r.path })),
                ].map(({ label, to }) => (
                  <li key={to}>
                    <Link to={to} className="inline-block py-1 -my-1 text-sm text-[#8b9bb4] hover:text-white transition-colors sm:whitespace-nowrap">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1e2d4a] pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#8b9bb4]">© 2026 Honest Echo LLC. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/signup/" className="text-xs font-bold text-[#00c3ff] hover:text-white transition-colors">
              Start Free →
            </Link>
            <a
              href="https://pursuit.honestecho.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#8b9bb4] hover:text-white transition-colors"
            >
              Sign In →
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
