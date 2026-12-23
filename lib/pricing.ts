// Installed price ranges per service: the single source for the homepage cost table
// and the OfferCatalog priceSpecification in app/layout.tsx.
// Every range matches the service's own cost blog post (cost-to-install-carpet,
// vinyl-plank-flooring-cost, how-much-does-*-flooring-cost, what-is-cork-flooring,
// what-is-vct-flooring) and its service-page FAQ. AI answer engines distrust a site that
// quotes different prices for the same thing on different pages, so change a range here
// AND in the matching blog post together, never one alone.
// Timelines come from each service's aeoCostAnswer in lib/service-local-data.ts.

export type InstalledPricing = {
  label: string;
  min: number;
  max: number;
  timeline: string;
  included: string;
};

export const INSTALLED_PRICING: Record<string, InstalledPricing> = {
  'vinyl-flooring-san-diego': {
    label: 'Luxury Vinyl Plank (LVP)',
    min: 4,
    max: 9,
    timeline: '2 to 3 days for a 1,000 to 1,500 sq ft home',
    included: 'Slab moisture test, flatness check, underlayment, waterproof click-lock or glue-down',
  },
  'carpet-flooring-san-diego': {
    label: 'Carpet',
    min: 3,
    max: 8,
    timeline: '1 day for most whole homes',
    included: 'Power-stretching, 8 lb rebond pad, old carpet and pad removal',
  },
  'hardwood-flooring-san-diego': {
    label: 'Hardwood (Engineered and Solid)',
    min: 8,
    max: 20,
    timeline: '2 to 3 days to install, after 5 to 7 days of acclimation',
    included: 'Moisture readings, acclimation, nail-down or glue-down, trim',
  },
  'tile-flooring-san-diego': {
    label: 'Tile (Porcelain and Ceramic)',
    min: 4,
    max: 25,
    timeline: '2 to 3 days for a bathroom or kitchen floor',
    included: 'Substrate prep, layout, setting, and grout',
  },
  'laminate-flooring-san-diego': {
    label: 'Laminate',
    min: 2.5,
    max: 8,
    timeline: '1 to 2 days for a 1,000 sq ft home',
    included: 'Subfloor prep and vapor-barrier underlayment on every slab',
  },
  'rubber-flooring-san-diego': {
    label: 'Rubber and Gym Flooring',
    min: 3.5,
    max: 16,
    timeline: '1 to 2 days for a 500 sq ft home gym',
    included: 'Slab crack repair, rolls or interlocking tiles, commercial adhesive where needed',
  },
  'cork-flooring-san-diego': {
    label: 'Cork',
    min: 5,
    max: 10,
    timeline: '2 to 3 days for 500 to 1,000 sq ft',
    included: '72-hour acclimation and slab moisture sealing on glue-down jobs',
  },
  'vinyl-composition-tile-flooring-san-diego': {
    label: 'VCT (Commercial)',
    min: 2,
    max: 5,
    timeline: '4 to 7 days for a 5,000 sq ft commercial space',
    included: 'Substrate prep, finish coats, after-hours and weekend scheduling',
  },
};

export function formatPrice(n: number): string {
  return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
}

// Consumer financing through Sunbit (agency package 2026-11-29). Single source for the
// homepage financing section, credentials row, and FAQ. Terms are Sunbit's published
// merchant terms; confirm them against Endri's Sunbit merchant marketing kit before deploy.
// prequalUrl stays null until Endri sends his own Sunbit/Workiz pre-qualification link;
// until then the CTA opens the estimate form instead.
export const FINANCING = {
  provider: 'Sunbit',
  lender: 'Transportation Alliance Bank Inc., dba TAB Bank',
  min: 60,
  max: 10000,
  prequalUrl: null as string | null,
};

// Carpet page price rows (2026-11-29). Feed the visible cost table on /carpet-flooring-san-diego
// AND the Service node's OfferCatalog, so the two can never disagree. Every range sits inside
// INSTALLED_PRICING carpet ($3 to $8) and the cost-to-install-carpet blog (stairs $15 to $30
// straight, $25 to $45 winding). A row with min null shows "Flat quote after inspection" and
// is left out of schema.
export type ServiceOffer = {
  label: string;
  schemaName: string;
  min: number | null;
  max: number | null;
  unit: 'sq ft' | 'step';
  timeline: string;
  included: string;
};

export const CARPET_OFFERS: ServiceOffer[] = [
  { label: 'Plush and Saxony Carpet', schemaName: 'Residential Plush and Saxony Carpet Installation', min: 3, max: 7, unit: 'sq ft', timeline: '1 day for 3 bedrooms', included: 'Full power-stretch install, 8 lb rebond pad, fresh tack strips, doorway transitions' },
  { label: 'Textured and Frieze Carpet', schemaName: 'Textured and Frieze Carpet Installation', min: 3.5, max: 7.5, unit: 'sq ft', timeline: '1 day for 3 bedrooms', included: 'Heat-bonded seams, 8 lb rebond pad, power-stretching' },
  { label: 'Berber and Low-Pile Loop', schemaName: 'Berber and Low-Pile Loop Carpet Installation', min: 4, max: 8, unit: 'sq ft', timeline: '1 to 2 days', included: 'Precision row-cutting, edge sealing, high-density pad for stairs and hallways' },
  { label: 'Rental Turnover and Commercial Glue-Down', schemaName: 'Rental Turnover and Commercial Glue-Down Carpet Installation', min: 3, max: 6, unit: 'sq ft', timeline: '1 day turnaround', included: 'Stain-resistant polyester, direct glue-down, or carpet tile, with after-hours scheduling' },
  { label: 'Staircases and Carpet Runners', schemaName: 'Staircase Carpet and Runner Installation', min: 15, max: 45, unit: 'step', timeline: 'Half day to 1 day', included: 'Waterfall or bullnose wrapping, $15 to $30 per straight step and $25 to $45 per winding step' },
  { label: 'Carpet Re-Stretching and Seam Repair', schemaName: 'Carpet Re-Stretching and Seam Repair', min: null, max: null, unit: 'sq ft', timeline: '2 to 4 hours', included: 'Wall-to-wall power-stretching to remove ripples, buckles, and loose seams' },
];

// Vinyl page price rows (2026-11-29), same contract as CARPET_OFFERS. Every figure comes from
// the vinyl-plank-flooring-cost blog: SPC $4 to $8, WPC $5 to $9.50, glue-down $4.50 to $9,
// premium thick SPC $10 to $16, and self-leveling $1 to $3 (also in the vinyl cost FAQ).
export const VINYL_OFFERS: ServiceOffer[] = [
  { label: 'Rigid-Core SPC Vinyl Plank', schemaName: 'Rigid-Core SPC Luxury Vinyl Plank Installation', min: 4, max: 8, unit: 'sq ft', timeline: '2 to 3 days for 1,000 to 1,500 sq ft', included: 'Slab moisture test, flatness check, underlayment, click-lock install, transitions' },
  { label: 'WPC Vinyl Plank', schemaName: 'WPC Luxury Vinyl Plank Installation', min: 5, max: 9.5, unit: 'sq ft', timeline: '2 to 3 days', included: 'Thicker, softer core for upper floors and condos, sound underlayment' },
  { label: 'Glue-Down LVP and Vinyl Tile', schemaName: 'Glue-Down Luxury Vinyl Plank and Vinyl Tile Installation', min: 4.5, max: 9, unit: 'sq ft', timeline: '2 to 4 days', included: 'Full-spread adhesive on a prepped slab, no expansion gaps, commercial-rated' },
  { label: 'Premium Thick SPC (20 to 28 mil)', schemaName: 'Premium Commercial-Rated SPC Vinyl Plank Installation', min: 10, max: 16, unit: 'sq ft', timeline: '2 to 3 days', included: 'Pet and rental grade wear layer, moisture test, flatness check, underlayment' },
  { label: 'Slab Grinding and Self-Leveling', schemaName: 'Concrete Slab Grinding and Self-Leveling Before Vinyl Plank', min: 1, max: 3, unit: 'sq ft', timeline: 'Adds half a day to 1 day', included: 'Grinding high spots, patching, or pouring self-leveler to the 3/16 inch over 10 ft spec' },
];

export const SERVICE_OFFERS: Record<string, ServiceOffer[]> = {
  'carpet-flooring-san-diego': CARPET_OFFERS,
  'vinyl-flooring-san-diego': VINYL_OFFERS,
};
