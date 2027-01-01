export interface NavItem {
  label: string;
  href: string;
  description?: string;
  isPillar?: boolean;
}

export const MAIN_NAV: NavItem[] = [
  { label: 'Skincare', href: '/skincare/', description: 'Educational aloe skincare guides and literature summaries' },
  { label: 'Hair & Scalp', href: '/hair-care/', description: 'Scalp comfort & hair hydration guides' },
  { label: 'Health & Juice', href: '/health/', description: 'Digestion, published safety limits & aloin removal guides' },
  { label: 'Plant Care', href: '/cultivation/', description: 'Aloe harvesting, repotting & horticulture guides' },
  { label: 'Product Audits', href: '/audits/', description: 'The AloeDaily Purity Index™ & INCI label desk audits' },
];

export const TOOL_NAV: NavItem[] = [
  { label: 'Aloin Flush Timer', href: '/health/how-to-remove-aloin-from-aloe-leaf/' },
  { label: 'Educational Aloe Juice Reference Estimator', href: '/health/aloe-vera-juice-dosage-calculator/' },
  { label: 'Plant Diagnostic Guide', href: '/cultivation/fix-soft-mushy-aloe-leaves/' },
  { label: 'Retail Gel Iodine Test', href: '/audits/how-to-spot-fake-aloe-vera-gel/' },
];

export const FOOTER_NAV = {
  pillars: MAIN_NAV,
  tools: TOOL_NAV,
  company: [
    { label: 'About AloeDaily', href: '/about/' },
    { label: 'Editorial & Media Contact', href: '/contact/' },
    { label: 'Editorial & Fact-Checking Policy', href: '/editorial-policy/' },
    { label: 'Editorial Standards & Publisher Profile', href: '/author' },
    { label: 'INCI Purity Index Methodology', href: '/audits/' },
    { label: 'Privacy Policy', href: '/privacy/' },
    { label: 'Terms of Service', href: '/terms/' },
    { label: 'RSS Context Feed', href: '/feed.xml' },
  ]
};
