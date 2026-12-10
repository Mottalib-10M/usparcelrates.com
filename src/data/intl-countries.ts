/**
 * Country price groups of the International Mail Manual, "Country Price Groups and Weight Limits"
 * (pe.usps.com/text/imm/immpg.htm), read on 2026-11-14 for the 34 destinations below. Copied as listed, never guessed:
 *   pmei / pmi       price group of Priority Mail Express International / Priority Mail International (1 to 20)
 *   pmeiMax / pmiMax maximum weight in pounds for that country
 *   pmeiFlat / pmiFlat price group of the flat rate envelopes and boxes (1 to 8)
 *   fcmi             First-Class Mail International group (letters, large envelopes, postcards)
 *   fcpis            First-Class Package International Service group (1 to 20)
 *   g27              group from January 17, 2027 (Federal Register 2026-24269, November 30, 2026, revised exhibit
 *                    "Country Price Groups and Weight Limits"): one group for PMEI, PMI, their flat rate items and FCPIS;
 *                    maximum weights and FCMI groups unchanged for these 34 countries.
 * A country missing here is not priced by the site: the reader is sent to the Postal Service's own lookup.
 */
export interface Country { name: string; pmei: number; pmeiMax: number; pmeiFlat: number; pmi: number; pmiMax: number; pmiFlat: number; fcmi: number; fcpis: number; g27: number }
const C = (name: string, pmei: number, pmeiMax: number, pmeiFlat: number, pmi: number, pmiMax: number, pmiFlat: number, fcmi: number, fcpis: number, g27: number): Country => ({ name, pmei, pmeiMax, pmeiFlat, pmi, pmiMax, pmiFlat, fcmi, fcpis, g27 });

export const COUNTRIES: Country[] = [
  C('Australia', 12, 44, 6, 12, 44, 6, 3, 12, 12),
  C('Brazil', 13, 66, 2, 13, 66, 2, 9, 13, 13),
  C('Canada', 1, 66, 1, 1, 66, 1, 1, 1, 1),
  C('China', 14, 66, 3, 14, 66, 3, 3, 14, 14),
  C('Colombia', 10, 44, 2, 10, 66, 2, 9, 6, 10),
  C('Dominican Republic', 11, 66, 2, 11, 44, 2, 9, 6, 11),
  C('El Salvador', 11, 66, 8, 11, 44, 8, 9, 6, 10),
  C('France', 15, 66, 4, 15, 66, 4, 5, 15, 15),
  C('Germany', 16, 66, 4, 16, 70, 4, 5, 16, 16),
  C('Ghana', 9, 66, 8, 9, 66, 8, 7, 5, 19),
  C('Guatemala', 10, 66, 8, 10, 44, 8, 9, 6, 10),
  C('Haiti', 10, 66, 8, 10, 55, 8, 9, 6, 11),
  C('Hong Kong', 18, 66, 3, 18, 66, 3, 3, 18, 18),
  C('India', 6, 70, 3, 6, 44, 3, 6, 10, 9),
  C('Ireland', 4, 66, 4, 4, 66, 4, 5, 9, 5),
  C('Israel', 4, 44, 4, 4, 44, 4, 5, 8, 8),
  C('Italy', 4, 66, 4, 4, 66, 4, 5, 9, 5),
  C('Jamaica', 11, 66, 8, 11, 22, 8, 9, 6, 11),
  C('Japan', 17, 66, 3, 17, 66, 3, 3, 17, 17),
  C('Mexico', 2, 70, 2, 2, 70, 2, 2, 2, 2),
  C('Netherlands', 4, 66, 4, 4, 66, 4, 5, 9, 5),
  C('New Zealand', 12, 66, 6, 12, 66, 6, 6, 12, 12),
  C('Nigeria', 9, 66, 8, 9, 66, 8, 7, 5, 19),
  C('Pakistan', 6, 66, 8, 6, 70, 8, 6, 4, 19),
  C('Philippines', 6, 44, 3, 6, 44, 3, 6, 4, 7),
  C('Poland', 3, 44, 4, 3, 44, 4, 4, 7, 6),
  C('South Africa', 9, 66, 8, 9, 66, 8, 7, 5, 6),
  C('South Korea', 18, 66, 3, 18, 44, 3, 3, 18, 18),
  C('Spain', 4, 66, 4, 4, 44, 4, 5, 8, 3),
  C('Switzerland', 5, 66, 4, 5, 66, 4, 5, 9, 4),
  C('Taiwan', 7, 33, 3, 7, 44, 3, 6, 10, 18),
  C('United Arab Emirates', 7, 66, 8, 7, 66, 8, 8, 10, 9),
  C('United Kingdom', 20, 66, 5, 20, 66, 5, 5, 20, 20),
  C('Vietnam', 6, 66, 3, 6, 70, 3, 6, 4, 7),
];
export const countryByName = (n: string) => COUNTRIES.find((c) => c.name === n);
