import type { Locale } from './routes';
import { ZONE_CHART_EFFECTIVE } from '../lib/zones';
const en = {
  updatedOn: 'Checked on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Compiled by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Questions people ask before they mail', relatedCalculators: 'Next steps', sourcesTitle: 'Postal Service price files, manual chapters and filings behind this page', writtenBy: 'Compiled by',
  asOf: 'Prices of', lastUpdated: 'files last read on', footerValidated: `Data: USPS Notice 123 price files of July 2026, October 2026 and January 2027 (proposed), the Domestic Mail Manual and the USPS domestic zone chart effective ${ZONE_CHART_EFFECTIVE}`,
  footerBrowser: 'The calculator runs in your browser · no account, no name, no e-mail asked · no label sold',
  footerDisclaimer: 'Independent site published by Radif Partners: not the United States Postal Service, not a label seller, and not affiliated with the Postal Service, UPS or FedEx. Prices for guidance: the price shown at the counter or at checkout is the one you pay.',
  footerPopular: 'Most asked',
  notFound: 'This address leads nowhere. The calculator on the home page gives the postage for a package from one ZIP Code to another, at the Post Office and online, today and from January 17, 2027.',
  readMore: 'Read the full answer',
  estimate: 'Prices are read from the Postal Service price files, never estimated. They leave out pickup, special handling, hazardous material and any extra service you add at the counter. The January 17, 2027 prices are proposed and await review by the Postal Regulatory Commission.',
};
export function t(_lang: Locale) { return en; }
