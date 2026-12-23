export type SubService = { id: string; name: string; blurb: string };
export type ServiceStat = { label: string; value: string; sourceLabel: string; sourceUrl: string };
export type ServiceReview = {
  name: string;
  location: string;
  quote: string;
  avatar?: string;
  photos?: string[];
  serviceType?: string;
  source?: 'Thumbtack' | 'Yelp' | 'Google';
  sourceUrl?: string;
  date?: string;
  datePublished?: string;
};
export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  longDescription: string[];
  benefits: string[];
  bestFor: string[];
  iconKey: string;
  image: string;
  // 2026-09-02: secondaryImage used to sit in its own .alt-image box next to the city-
  // context text (a landscape box that cropped portrait sources badly — see the removed
  // secondaryImagePortrait field's history in git blame if this comes up again). It's now
  // just the first tile in ServicePhotoStrip alongside realPhotos, so the aspect-ratio
  // mismatch that flag worked around doesn't apply anymore.
  secondaryImage: string;
  // 2026-09-02: thumbnail for the homepage ServiceAnchorGrid card. Falls back to `image`
  // when unset (see app/page.tsx). Only set this to a confirmed real Zelo job photo of
  // this specific material — several of the `image`/`secondaryImage` values across
  // services are stock/manufacturer photos, and this field exists specifically so the
  // anchor grid doesn't inherit that uncertainty for the services we do have real shots
  // for (currently: carpet, LVP, hardwood, tile — see the "real Zelo photos" section
  // in the project notes for why laminate/cork/rubber/VCT don't have one yet).
  anchorImage?: string;
  // 2026-09-02: a small strip of additional confirmed-real, confirmed-material job
  // photos rendered on this service's own page (see app/[slug]/page.tsx,
  // components/ServicePhotoStrip.tsx). Omit entirely rather than guess at material —
  // several "wood-look" photos in public/img/projects/2025-showcase/ could be hardwood
  // or LVP and weren't confident enough to assign to either.
  realPhotos?: { src: string; alt: string }[];
  metaTitle: string;
  h1?: string; // optional override for the page H1; defaults to "{name} in San Diego, CA"
  metaDescription: string;
  lastUpdated: string;
  heroTagline: string;
  heroBullets: string[];
  heroChip: string;
  // New lead-gen layout fields
  primaryKeyword: string; // for hero H1, e.g. "Hardwood Flooring San Diego"
  heroValueProp: string; // 1-sentence value prop
  trustBullets: string[]; // 3 differentiators for hero microbar
  subServices: SubService[];
  stats: ServiceStat[];
  reviews: ServiceReview[];
  // 'grid' renders every review as a visible card instead of the one-at-a-time slider
  reviewsLayout?: 'grid';
  faqs: ServiceFaq[];
  blogSlug?: string; // optional internal link
};

export const SERVICES: Service[] = [
  {
    slug: 'carpet-flooring-san-diego',
    name: 'Carpet Installation',
    shortName: 'Carpet',
    tagline: 'Soft, warm, and built for everyday comfort.',
    description:
      'Plush, frieze, berber, and patterned carpet installed by experienced San Diego flooring pros.',
    longDescription: [
      'Carpet is still the most comfortable flooring option you can put in a bedroom, family room, or stairway. We carry a wide range of fibers - nylon, polyester, triexta, and wool blends - from the brands installers actually trust.',
      'Whether you need new San Diego carpet flooring for a single room or a full carpet replacement across your whole home, our crew brings physical samples to you, measures on site, and gives you a firm quote before any work begins.',
    ],
    benefits: [
      'Wide range of styles, colors and price points',
      'Stain and pet-resistant options',
      'Sound absorption and warmth underfoot',
      'Premium 8 lb pad included',
      'Proper seaming and stretching by certified installers',
    ],
    bestFor: ['Bedrooms', 'Family rooms', 'Stairs and hallways', 'Rentals and offices'],
    iconKey: 'carpet',
    // 2026-09-02: was carpet-plush.webp, a generic stock photo (a child's bare feet
    // on shag carpet) — client: "hero images... too ugly". Swapped for a confirmed
    // real Zelo carpet install (same photo used in Carpet's realPhotos strip below;
    // hero is dimmed/atmospheric so reusing it there isn't a visible duplicate).
    image: '/img/projects/portfolio/zelo-project-17.webp',
    // 2026-09-02: was Patterned-Carpet.webp (stock swatch) — client: "there is an
    // internet image, and 2 real images [on this page]... replace the real one" (i.e.
    // replace the stock one with a real photo, to match the 2 real ones already in the
    // photo strip below). Swapped to project-16, the other confirmed real carpet photo,
    // so this page isn't just the same one photo repeated in every slot.
    // 2026-09-02: only 2 confirmed real carpet photos exist (16, 17) — 16 lives here as
    // secondaryImage, so it's dropped from realPhotos below to avoid showing it twice in
    // the same photo grid (ServicePhotoStrip prepends secondaryImage to realPhotos).
    secondaryImage: '/img/projects/portfolio/zelo-project-16.webp',
    // 2026-09-02: carpet-01/carpet-02 (2025-showcase) were originally assigned here, but
    // client review caught that both are actually old, worn carpet awaiting replacement,
    // not a finished Zelo install (I'd bucketed them as "carpet" by material without
    // checking condition) — moved to BehindTheScenes as before shots instead. Swapped in
    // zelo-project-16/17, confirmed clean finished carpet installs.
    anchorImage: '/img/projects/portfolio/zelo-project-16.webp',
    realPhotos: [
      { src: '/img/projects/portfolio/zelo-project-17.webp', alt: 'Carpet installed by Zelo Flooring in a bright room' },
    ],
    metaTitle: 'Carpet Installation San Diego CA',
    metaDescription:
      'Licensed San Diego carpet installation by CSLB #1083572 pros. Power-stretched installs, 8 lb pad, 1-day turnaround, and Sunbit financing. Call (619) 777-4334.',
    lastUpdated: '2026-11-29',
    heroChip: 'San Diego, CA',
    heroTagline: 'Power-stretched. Premium pad. No shortcuts.',
    heroBullets: [
      'Power-stretched on every residential install',
      '8 lb premium rebond pad standard',
      'Real samples brought to your home',
      'CSLB Licensed, bonded, and insured',
    ],
    primaryKeyword: 'Carpet Installation San Diego',
    heroValueProp:
      'Zelo Flooring provides licensed carpet installation in San Diego, CA for bedrooms, stairs, condos, and rental turnovers. Led by CSLB C-15 #1083572 journeyman installer Endri Zelollari, our Mira Mesa crew delivers power-stretched installs, 8 lb rebond pad, old carpet haul-away, written line-item quotes, and Sunbit financing across San Diego County.',
    trustBullets: [
      'CSLB C-15 #1083572, licensed, bonded, and insured',
      '5.0 rated across verified San Diego reviews',
      'Premium 8 lb rebond pad included',
      '1-day turnaround for most 3-bedroom homes',
      'Sunbit financing up to $10,000',
    ],
    subServices: [
      { id: 'plush', name: 'Plush and Saxony Carpet', blurb: 'Dense, soft cut-pile carpet for primary bedrooms, nurseries, and quiet sitting rooms. Nylon, polyester, and triexta options with stain warranties from Stainmaster, Mohawk SmartStrand, and Shaw R2X.' },
      { id: 'frieze', name: 'Textured and Frieze Carpet', blurb: 'Twisted, durable fibers that hide vacuum tracks and footprints in family hallways and living rooms.' },
      { id: 'berber', name: 'Berber and Loop Carpet', blurb: 'Low-pile berber for hallways, rentals, and high-traffic rooms. Wool blends and nylon level loop, both pet-resistant and easy to vacuum.' },
      { id: 'patterned', name: 'Patterned and Cut-Loop Carpet', blurb: 'Modern patterned and cut-loop styles that hide footprints and vacuum tracks. Great for living rooms with large open sightlines.' },
      { id: 'stairs', name: 'Stair Runner and Wall-to-Wall Stairs', blurb: 'Tightly wrapped stair installs with proper waterfall or French cap finish. Premium pad upgrade standard on stairs for extra cushion and tread life.' },
      { id: 'commercial', name: 'Commercial Glue-Down and Carpet Tile', blurb: 'Direct glue-down carpet and modular carpet tile for San Diego offices, classrooms, retail, and rentals, with after-hours and weekend scheduling and quick turnaround between leases.' },
      { id: 'restretch', name: 'Carpet Re-Stretching and Seam Repair', blurb: 'Wall-to-wall power-stretching that removes ripples, buckles, and loose or pet-damaged seams without replacing carpet that still has life in it.' },
    ],
    stats: [
      { label: 'Average residential carpet lifespan with proper install', value: '8-15 years', sourceLabel: 'Carpet and Rug Institute', sourceUrl: 'https://carpet-rug.org' },
      { label: 'CA contractor licenses verified by the CSLB', value: '290,000+', sourceLabel: 'CSLB', sourceUrl: 'https://www.cslb.ca.gov' },
    ],
    // The 6 reviews from the agency's carpet package (2026-11-29), shown as a static grid
    // (reviewsLayout). Thumbtack blocks automated fetches, so the wording still needs a manual
    // check against the live profile before deploy. Not in Review JSON-LD by design.
    reviewsLayout: 'grid',
    reviews: [
      { name: 'Faramarz R.', location: 'San Diego, CA', serviceType: 'Rental carpet replacement', source: 'Thumbtack', date: 'May 4, 2026', quote: 'Zelo Flooring is one of the better flooring companies I have worked with. Endri was very courteous and professional. We met at my rental, he assessed the scope of work, provided a very fair and competitive estimate, and his team took care of replacing the carpet in less than one day. Quality of workmanship was great.' },
      { name: 'Hao L.', location: 'San Diego, CA', serviceType: '5-room carpet re-stretching', source: 'Thumbtack', date: 'April 27, 2026', quote: 'Did a great job for carpet re-stretching across 5 rooms. Price is very reasonable.' },
      { name: 'Bryan K.', location: 'San Diego, CA', serviceType: 'Short-notice carpet replacement', source: 'Thumbtack', quote: 'Endri replaced my carpet on short notice when a lot of other installers were booked a few weeks out. He was easy to work with and did a fantastic job.' },
      { name: 'Darshil S.', location: 'San Diego, CA', serviceType: 'Vinyl floor repair and carpet installation', source: 'Thumbtack', quote: 'Endri did a perfect job fixing my vinyl and installing carpet. He is very responsible and gives attention to every detail. I highly recommend him for any flooring job.' },
      { name: 'Dave Z.', location: 'San Diego, CA', serviceType: 'Plush carpet installation in an attic room', source: 'Thumbtack', date: 'April 13, 2024', quote: 'Endri and Zelo Flooring exceeded my expectations. Endri expertly installed carpet in my attic room and wrapped up ahead of schedule. Their professionalism, honesty, and tailored service make Zelo Flooring my top recommendation for quality flooring services.' },
      { name: 'Jennifer B.', location: 'San Diego, CA', serviceType: 'Commercial Berber stair carpet', source: 'Thumbtack', date: 'June 26, 2024', quote: 'Great installation on commercial Berber stairs using customer-supplied carpet.' },
    ],
    // Agency's buyer-objection FAQs first (2026-11-29; the install-only one was dropped, client
    // doesn't want labor-only leads), each with a call CTA in its first
    // 60 words, then the 3 earlier FAQs that target tracked keywords (commercial carpet
    // installers near me, stair runner installation near me, the r/sandiego full-home thread).
    faqs: [
      { q: 'How Much Does Carpet Installation Cost Per Square Foot in San Diego?', a: 'Carpet installation in San Diego typically costs $3 to $8 per square foot installed, covering the carpet, 8 lb rebond pad, tack strips, seams, and licensed labor. Call (619) 777-4334 for a free in-home estimate. Stairs, furniture moving, old carpet disposal, and subfloor patching are itemized in your written quote.' },
      { q: 'Do You Power-Stretch Carpet and Remove Old Carpet and Padding?', a: 'Yes. Every wall-to-wall residential install is stretched with a full power stretcher, not just a knee kicker, so it stays free of ripples and buckling. Call (619) 777-4334 for a free estimate. Old carpet tear-out, pad removal, staple pulling, slab edge patching, and haul-away are part of the job.' },
      { q: 'How Fast Can You Replace Carpet in a 3-Bedroom Home or Rental Property?', a: 'Most 3-bedroom homes, living rooms, and San Diego rental turnovers finish in a single day. Call (619) 777-4334 for the earliest opening. Larger multi-level homes, custom staircases, or jobs that need subfloor squeak repair take 1 to 2 days, and Sunbit financing from $60 to $10,000 is available on qualifying projects.' },
      { q: 'Do You Install Commercial Carpet in San Diego?', a: 'Yes. If you are searching for commercial carpet installers near me, our CSLB-licensed San Diego crew handles offices, classrooms, and rental units directly, call (619) 777-4334 for a commercial quote. We use value-priced loop carpet built for high traffic and can schedule installs after hours or over a weekend to avoid downtime for property managers and HOAs.' },
      { q: 'Do You Install Stair Runners in San Diego?', a: 'Yes. If you are searching for stair runner installation near me, we handle it directly, call (619) 777-4334 for a free estimate. Every stair runner and wall-to-wall stair install gets a tightly wrapped waterfall or French cap finish with a premium 10 lb pad upgrade standard, for stairs that hold up under daily traffic.' },
      { q: 'Do You Install Carpet for Full Homes, or Just Quick Apartment Turnovers?', a: 'Full homes and whole-house carpet installation, not high-volume apartment turnovers, is what Zelo is built for, call (619) 777-4334 for a free in-home estimate. We are an owner-led, CSLB-licensed San Diego crew that power-stretches every install with a premium pad and brings real samples to your home, whether the job is in Mira Mesa, Miramar, La Jolla, or anywhere in between. If a big-box store or a quick-turn shop left you unimpressed before, this is the difference an owner-operated crew makes.' },
    ],
    blogSlug: 'cost-to-install-carpet',
  },
  {
    slug: 'vinyl-flooring-san-diego',
    name: 'Luxury Vinyl Plank (LVP) Flooring',
    shortName: 'Vinyl',
    tagline: 'Waterproof, durable, and beautiful.',
    description:
      'Luxury vinyl plank that looks like real hardwood but handles spills, pets, and San Diego sunlight.',
    longDescription: [
      'Luxury vinyl plank is the most popular flooring we install in San Diego - 100% waterproof, scratch resistant, and the realistic wood-look options today are genuinely hard to tell apart from hardwood.',
      'If you are comparing vinyl flooring in San Diego, CA, Zelo Flooring installs luxury vinyl plank and vinyl tile in homes and small commercial spaces, with slab moisture testing and flatness checks on every job.',
    ],
    benefits: [
      '100% waterproof - safe for kitchens and bathrooms',
      'Scratch and dent resistant rigid core',
      'Realistic wood and stone visuals',
      'No expansion issues in San Diego heat',
      'Easy to clean, allergen friendly',
    ],
    bestFor: ['Kitchens', 'Bathrooms', 'Whole-home installs', 'Homes with pets and kids'],
    iconKey: 'vinyl',
    // 2026-09-02: was vinyl-luxury-plank.webp, a plain stock texture — client: "hero
    // images... too ugly". Swapped for a real Zelo LVP install (freed up when the
    // homepage AlternatingSection moved off this same file to room-04.jpg).
    image: '/img/projects/lvp-whole-home/after-open-floor-lvp.webp',
    secondaryImage: '/img/projects/lvp-whole-home/after-kitchen-lvp.webp',
    anchorImage: '/img/projects/lvp-whole-home/after-entryway-lvp.webp',
    // Same entryway before and after, per the file's own naming — one of the only
    // confirmed same-room pairs in the whole photo library (see the project notes).
    realPhotos: [
      { src: '/img/projects/lvp-whole-home/before-entryway-old-carpet.webp', alt: 'Entryway before, old carpet' },
      { src: '/img/projects/lvp-whole-home/after-entryway-lvp.webp', alt: 'Same entryway after, new LVP flooring' },
      { src: '/img/projects/lvp-whole-home/after-stairway-lvp.webp', alt: 'LVP flooring installed on a stairway' },
      { src: '/img/projects/lvp-whole-home/after-closet-hallway-lvp.webp', alt: 'LVP flooring installed in a hallway' },
    ],
    metaTitle: 'Luxury Vinyl Flooring San Diego',
    h1: 'Luxury Vinyl Flooring Installation in San Diego, CA',
    metaDescription:
      'Vinyl flooring in San Diego installed by a CSLB-licensed crew. Waterproof SPC and WPC plank, slab moisture testing, and Sunbit financing. Call (619) 777-4334.',
    lastUpdated: '2026-11-29',
    heroChip: 'San Diego, CA',
    heroTagline: 'Waterproof. Slab-tested. Manufacturer-spec.',
    heroBullets: [
      'Slab moisture test on every job',
      '100% waterproof rigid-core SPC and WPC',
      'Click-lock and full-spread glue-down',
      'CSLB Licensed, bonded, and insured',
    ],
    primaryKeyword: 'Vinyl Flooring San Diego',
    heroValueProp:
      'Zelo Flooring provides licensed vinyl flooring installation in San Diego, CA for kitchens, bathrooms, whole homes, and condos. Led by CSLB C-15 #1083572 journeyman installer Endri Zelollari, our Mira Mesa crew installs waterproof SPC and WPC luxury vinyl plank with slab moisture testing, flatness checks, written line-item quotes, and Sunbit financing.',
    trustBullets: [
      'CSLB C-15 #1083572, licensed, bonded, and insured',
      '5.0 rated across verified San Diego reviews',
      'Slab moisture and flatness test on every job',
      '2 to 3 days for most 1,500 sq ft homes',
      'Sunbit financing up to $10,000',
    ],
    subServices: [
      { id: 'spc', name: 'Rigid-Core SPC Vinyl', blurb: 'Stone-polymer composite core. The most stable LVP for San Diego slabs and dry-climate temperature swings. Our default whole-home recommendation.' },
      { id: 'wpc', name: 'WPC Wood-Plastic Composite', blurb: 'Softer underfoot than SPC with a thicker core. Great for upper floors and condos where comfort matters.' },
      { id: 'glue-down', name: 'Glue-Down LVP', blurb: 'Full-spread urethane installs for commercial and high-traffic residential. No expansion gaps to worry about, quieter underfoot than click-lock.' },
      { id: 'click-lock', name: 'Click-Lock Floating Plank', blurb: 'Fastest installation method for whole-home retrofits. Proper underlayment and flatness check on every job.' },
      { id: 'waterproof-bath', name: 'Waterproof Kitchen and Bath', blurb: 'LVP-rated for full bathrooms with silicone-perimeter sealing and toilet flange detail. The right choice when tile is overkill.' },
    ],
    stats: [
      { label: 'US homes choosing LVP over hardwood (2024 industry data)', value: '40%+', sourceLabel: 'Floor Covering Weekly', sourceUrl: 'https://www.floorcoveringweekly.com' },
      { label: 'Manufacturer flatness spec for SPC vinyl', value: '3/16" over 10 ft', sourceLabel: 'Shaw Industries', sourceUrl: 'https://shawfloors.com' },
    ],
    // Real Thumbtack reviews that mention vinyl work (same wording as the homepage set), shown
    // as a static grid. The 3 earlier reviews (Michael R., Anna P., David L.) had no traceable
    // source and were removed 2026-11-29, same as on the carpet page.
    reviewsLayout: 'grid',
    reviews: [
      { name: 'Leah A.', location: 'San Diego, CA', serviceType: 'Carpet to LVP and squeaky subfloor repair', source: 'Thumbtack', date: 'July 2024', quote: 'Endri and team were great to work with. I was nervous about finding an installer who could fix my squeaking subfloors that bothered me for 4 years when replacing carpet with LVP in our main bedroom. Zelo Flooring fixed the subfloor and installed the LVP, and I finally have quiet floors.' },
      { name: 'Ian R.', location: 'San Diego, CA', serviceType: 'Commercial vinyl floor repair', source: 'Thumbtack', date: 'March 2024', quote: "Endri is a pro, very knowledgeable and straightforward. He repaired someone else's hasty vinyl job and went above and beyond my expectations. I will be using his company in the future." },
      { name: 'Tatyana M.', location: 'San Diego, CA', serviceType: 'Vinyl and carpet, commercial space', source: 'Thumbtack', date: 'September 2024', quote: 'If you want to get the job done perfectly by people who show up on time, do a great job, keep the site tidy, and give you a reasonable quote, go ahead with these guys. The owner is very pleasant to deal with, timely, and quick.' },
      { name: 'Darshil S.', location: 'San Diego, CA', serviceType: 'Vinyl floor repair and carpet installation', source: 'Thumbtack', quote: 'Endri did a perfect job fixing my vinyl and installing carpet. He is very responsible and gives attention to every detail. I highly recommend him for any flooring job.' },
    ],
    // 4 buyer-objection FAQs first (2026-11-29), each with a call CTA in its first 60 words,
    // then the 3 earlier FAQs that target tracked keywords (luxury vinyl flooring near me,
    // vinyl tile San Diego, LVP vs hardwood).
    faqs: [
      { q: 'How Much Does Vinyl Plank Flooring Installation Cost in San Diego?', a: 'Most San Diego vinyl plank installs run $4 to $9 per square foot for materials and labor, and premium thick SPC lines reach $10 to $16. Call (619) 777-4334 for a free in-home estimate. Slab grinding or self-leveling ($1 to $3 per square foot) and old flooring removal are listed as separate lines in your written quote.' },
      { q: 'Do You Test the Slab for Moisture and Flatness Before Installing LVP?', a: 'Yes, on every job. Call (619) 777-4334 to book a free estimate. We check flatness with a 10-foot straight edge against the manufacturer spec of 3/16 inch over 10 feet and run a moisture test on the slab, then grind, patch, or self-level before any plank goes down.' },
      { q: 'What Is the Best Vinyl Plank Flooring for Dogs and Kids?', a: 'A rigid-core SPC or thick WPC plank with at least a 20 mil wear layer. Call (619) 777-4334 and we will bring pet-rated samples to your home. Thin 6 to 12 mil budget planks scratch through from claws and tracked-in beach sand within a few years, while a 20 mil layer typically lasts 15 to 20 years.' },
      { q: 'How Long Does a Vinyl Plank Installation Take in a San Diego Home?', a: 'A 1,000 to 1,500 square foot home usually takes 2 to 3 days, one for tear-out and prep and one to two for install. Call (619) 777-4334 for the earliest opening. We drop the planks off 48 hours early to acclimate, and slab grinding adds half a day to a full day.' },
      { q: 'Who Installs Luxury Vinyl Flooring Near Me in San Diego?', a: 'If you are searching for luxury vinyl flooring near me, Zelo Flooring is a CSLB-licensed San Diego crew that installs it directly, call (619) 777-4334 for a free in-home estimate. We bring samples to your home, test the slab, and quote prep separately, serving homes from Mira Mesa and La Jolla to Carlsbad, Poway, and Escondido.' },
      { q: 'Do You Install Vinyl Tile in San Diego, or Only Vinyl Plank?', a: 'Both. Vinyl tile (LVT) is the same rigid-core vinyl cut in square or rectangular tiles that look like stone or ceramic, and it is a good fit for bathrooms, entryways, and kitchens. Call (619) 777-4334 for a free estimate. Our guide to LVP vs LVT covers the format differences in detail.' },
      { q: 'Is LVP Better Than Hardwood for a San Diego Home?', a: 'For kitchens, bathrooms, pets, and slab homes, usually yes. LVP is waterproof and costs roughly half as much installed ($4 to $9 per square foot versus $8 to $15 for hardwood). Hardwood wins on refinishing and resale feel. We lay out both options side by side during the free in-home visit.' },
    ],
    blogSlug: 'vinyl-plank-flooring-cost',
  },
  {
    slug: 'hardwood-flooring-san-diego',
    name: 'Hardwood Flooring',
    shortName: 'Hardwood',
    tagline: 'Timeless wood floors, properly installed.',
    description:
      'Solid and engineered hardwood from oak, maple, hickory, walnut and more.',
    longDescription: [
      'Hardwood is the floor that earns its keep over decades. Done right, it can be sanded and refinished three or four times across its life and adds real resale value.',
      'Zelo Flooring installs and refinishes hardwood floors in San Diego homes, with a free in-home estimate and a start date you can plan around. Call (619) 777-4334 any day between 7am and 7pm.',
    ],
    benefits: [
      'Solid and engineered hardwood options',
      'Refinishable for long-term value',
      'Adds resale value to your home',
      'NWFA-spec installation',
      'Wide and narrow plank widths available',
    ],
    bestFor: ['Living rooms', 'Dining rooms', 'Bedrooms', 'Whole-home upgrades'],
    iconKey: 'wood',
    // 2026-09-02: was hardwood-solid-wood.webp, a staged stock interior photo (a red
    // throw blanket on a showroom chair) — under the hero's dark overlay the red
    // blanket read as an unexplained red blob (client: "hero images... too ugly").
    // Swapped for a real Zelo hardwood staircase, not already used in this service's
    // realPhotos strip below.
    image: '/img/projects/2025-showcase/stair-05.jpg',
    secondaryImage: '/img/hardwood-engineered-oak-2.webp',
    anchorImage: '/img/projects/2025-showcase/stair-06.jpg',
    realPhotos: [
      { src: '/img/projects/2025-showcase/stair-01.jpg', alt: 'Hardwood staircase installed by Zelo Flooring' },
      { src: '/img/projects/2025-showcase/stair-04.jpg', alt: 'Two-tone hardwood staircase installed by Zelo Flooring' },
      { src: '/img/projects/2025-showcase/stair-08.jpg', alt: 'Hardwood staircase installed by Zelo Flooring' },
      { src: '/img/projects/2025-showcase/stair-09.jpg', alt: 'Hardwood staircase installed by Zelo Flooring' },
      // 2026-09-02: client flagged this as "looks like carpet installation" (image
      // 46/76 in the /projects lightbox) — it's actually dark hardwood flooring in the
      // entryway/staircase, no carpet visible. Added here instead of Carpet.
      { src: '/img/projects/portfolio/zelo-project-08.webp', alt: 'Hardwood flooring in an entryway and staircase' },
    ],
    metaTitle: 'Hardwood Flooring San Diego',
    metaDescription:
      'Licensed hardwood flooring San Diego, CA: installation, refinishing, and repair. Solid and engineered oak, maple, hickory. Free in-home estimate. Call +1 (619) 777-4334.',
    lastUpdated: '2026-11-02',
    heroChip: 'San Diego, CA',
    heroTagline: 'NWFA-aligned. Refinish-first. No rushed acclimation.',
    heroBullets: [
      'NWFA-aligned moisture testing and acclimation',
      'Solid, engineered, and refinishing of existing hardwood',
      'Dust-contained sanding on refinish jobs',
      'CSLB Licensed, bonded, and insured',
    ],
    primaryKeyword: 'Hardwood Flooring San Diego',
    heroValueProp:
      'NWFA-aligned hardwood installation across San Diego. Solid, engineered, and refinishing of existing hardwood with documented moisture testing and acclimation.',
    trustBullets: [
      'C-15 Licensed CSLB #1083572',
      '15 years of journeyman experience',
      '5.0★ on Thumbtack (34 reviews)',
    ],
    subServices: [
      { id: 'engineered', name: 'Engineered Hardwood Installation', blurb: 'Multi-ply core stays stable on slab and in dry-climate humidity swings. Our default for San Diego homes. Mirage, Anderson Tuftex, Mannington, Hallmark.' },
      { id: 'solid', name: 'Solid Hardwood Installation', blurb: 'Nail-down install on plywood subfloors. Refinishable many times. Best in older San Diego homes with a proper plywood subfloor.' },
      { id: 'refinishing', name: 'Hardwood Refinishing', blurb: 'Sanding, staining, and finishing of existing solid hardwood. Festool or Bona dust-contained sander keeps the house livable through the project.' },
      { id: 'repair', name: 'Floor Repair and Board Replacement', blurb: 'Water-damaged or gouged board in the middle of an existing floor? Often replaceable with a stain match instead of a full tear-out.' },
      { id: 'wide-plank', name: 'Wide-Plank Installation', blurb: '6-inch and wider engineered plank with adhesive install. We use the right adhesive trowel for the spec, not whatever is in the truck.' },
      { id: 'stairs', name: 'Stair Treads and Risers', blurb: 'Site-finished or factory-finished stair treads matched to the floor. Open-stringer and closed-stringer both.' },
    ],
    stats: [
      { label: 'Acclimation period the NWFA recommends before install', value: '5-7 days', sourceLabel: 'NWFA', sourceUrl: 'https://nwfa.org' },
      { label: 'Times solid hardwood can be sanded and refinished', value: '3-4', sourceLabel: 'NWFA', sourceUrl: 'https://nwfa.org' },
    ],
    reviews: [
      { name: 'Kevin H.', location: 'Del Mar, CA', quote: 'Engineered Mirage white oak across our whole downstairs in Del Mar. Zelo refused to install until the slab readings were where they needed to be. Two summers in, no cups, no gaps.' },
      { name: 'Linda B.', location: 'La Jolla, CA', quote: 'Refinishing instead of replacing was Zelo\'s recommendation, and they were right. Saved us thousands. The dust-contained sander meant we could keep living in the house through the project.' },
      { name: 'Thomas G.', location: 'Coronado, CA', quote: 'Walnut on plywood subfloor in a 1950s Coronado home. Zelo handled the squeak repair, the threshold transitions, and the trim work. Came in on time, on budget, and the floor is gorgeous.' },
    ],
    faqs: [
      { q: 'Why Does Engineered Hardwood Cost About the Same as Solid in Your Quotes?', a: 'Quality engineered with a 3 to 4 mm wear layer costs roughly the same as mid-grade solid. The difference is mostly in performance over slab and at wide widths, not price. Cheap engineered with a 1 mm wear layer is less expensive but cannot be refinished and we do not recommend it.' },
      { q: 'How Long Does the Install Take and When Can I Walk on It?', a: 'A 1,500 square foot project is typically a full week start to finish: 5 to 7 days of acclimation, 2 to 3 days of install, plus a day for trim. You can walk on engineered floors as soon as installation finishes. Site-finished solid hardwood needs 24 to 48 hours after the last coat.' },
      { q: 'Will My New Floor Have Gaps in Winter?', a: 'A small amount of seasonal movement is normal. Larger gaps usually mean the wood went down with high moisture content and lost it later, or the install skipped acclimation. Our acclimation step prevents this. Engineered floors move less than solid because of the cross-ply core.' },
      { q: 'Can Hardwood Be Installed in a Kitchen or Bathroom?', a: 'Engineered hardwood is fine in kitchens with normal precautions: silicone at sink and dishwasher, mat at the sink, prompt cleanup. We do not recommend any wood in full bathrooms because of long-term humidity. Powder rooms with no shower are a maybe.' },
      { q: 'How Do I Book Hardwood Floor Installation in San Diego?', a: 'Call (619) 777-4334 any day between 7am and 7pm, or request a free estimate online. We visit your home, test moisture, measure, and give a written quote. A 1,500 sq ft project is typically about a week start to finish once you approve it.' },
      { q: 'Do You Offer Hardwood Floor Refinishing in San Diego?', a: 'Yes. If you are searching for hardwood floor refinishing near me, Zelo Flooring is a licensed San Diego crew that handles it directly, call (619) 777-4334 for a free estimate. Refinishing is often a better value than tearing out and replacing. We sand and refinish with a dust-contained sander (Festool or Bona) so your home stays livable through the project, and stain-test on your actual floor before committing to a color. Most refinishing jobs take 3 to 5 days plus cure time.' },
      { q: 'Can You Stain Hardwood Floors a Different Color in San Diego?', a: 'Yes, call (619) 777-4334 for a free in-home consultation. We stain-test 2 to 3 shades directly on your existing floor before committing, since San Diego\'s coastal light and inland light both change how a stain reads once it is down. Popular shifts are golden oak to a modern gray-brown or espresso. Staining happens during the same sanding and refinishing visit, no separate trip required.' },
      { q: 'Do You Offer No-Sand Hardwood Floor Refinishing in San Diego?', a: 'Sometimes, call (619) 777-4334 and we will tell you honestly after a quick look. Screen-and-recoat (a light abrasion and new topcoat, no sanding) works when the existing finish and wood are still in good shape, and it is faster and less expensive than a full refinish. It will not fix deep scratches, stains, or floors that have already been refinished 3 to 4 times, the wood itself has to have life left in it.' },
      { q: 'Do You Repair Damaged Hardwood Floors in San Diego?', a: 'Yes. We repair water-damaged, gouged, and squeaking hardwood boards across San Diego, often replacing just the affected boards with a stain match instead of a full tear-out. Board repair is usually faster and less expensive than homeowners expect, and we quote it separately from a full refinish.' },
      { q: 'Can You Match an Existing Hardwood Floor When I Add On?', a: 'Sometimes. Same species and same width give you a starting chance, but old floors have aged and oxidized. We are honest about what is achievable. If a perfect match is not possible, we suggest threshold transitions or refinishing the existing floor at the same time.' },
      { q: 'Can You Fix a Sagging or Bouncy Hardwood Floor?', a: 'Yes. A sagging or bouncy floor is almost always a subfloor problem, not the hardwood itself: weakened floor joists, a damaged subfloor panel, or a settled foundation. As a hardwood floor repair contractor, we inspect the subfloor where accessible, re-sheet or sister damaged framing, then reinstall or refinish the hardwood on top rather than guessing at a surface-level fix.' },
      { q: 'Can You Use Pine-Sol or Other Household Cleaners on Hardwood Floors?', a: 'We do not recommend Pine-Sol or other oil-soap and ammonia-based household cleaners on finished hardwood. Most leave a dulling residue or slowly break down the polyurethane finish with repeated use. Use a pH-neutral hardwood cleaner and a microfiber mop instead, and check your specific finish manufacturer\'s cleaning guidance first.' },
    ],
    blogSlug: 'engineered-vs-solid-hardwood',
  },
  {
    slug: 'laminate-flooring-san-diego',
    name: 'Laminate Flooring',
    shortName: 'Laminate',
    tagline: 'Affordable, durable, and easy to live with.',
    description:
      "The smart-budget option when you want a wood look that's tough enough to handle real life.",
    longDescription: [
      "Today's high-AC-rated laminate from brands like Pergo and Mohawk RevWood is dent-resistant, water-resistant, and visually almost identical to engineered hardwood at a fraction of the cost.",
    ],
    benefits: [
      'Excellent value vs. real hardwood',
      'Scratch and dent resistant surface',
      'Water-resistant options available',
      'Wide range of wood looks and finishes',
      'Quick installation with minimal disruption',
    ],
    bestFor: ['Budget remodels', 'Rentals', 'Hallways', 'Family rooms'],
    iconKey: 'laminate',
    // 2026-09-02: was laminate-room-install.webp — turned out to be mislabeled, the
    // actual photo is a black-and-white checkerboard commercial VCT/tile hallway, no
    // laminate visible at all. No confirmed real Zelo laminate photo exists yet
    // (flagged in the project notes), so swapped for a stock photo that at least accurately
    // shows laminate/wood-look plank.
    image: '/img/laminate-wide-plank.webp',
    secondaryImage: '/img/Water-Resistant-Laminate-Flooring.jpg',
    metaTitle: 'Laminate Flooring Installation San Diego',
    metaDescription:
      'Quality laminate flooring installation in San Diego. Pergo, Mohawk RevWood and more. Affordable wood-look floors. Call +1 (619) 777-4334.',
    lastUpdated: '2026-07-11',
    heroChip: 'San Diego, CA',
    heroTagline: 'Honest material advice. Clean trim work. Proper underlayment.',
    heroBullets: [
      'AC4 and AC5 commercial-rated lines available',
      'Pergo, Mohawk RevWood, Quick-Step, Shaw Repel',
      'Vapor-barrier underlayment standard on slab',
      'CSLB Licensed, bonded, and insured',
    ],
    primaryKeyword: 'Laminate Flooring San Diego',
    heroValueProp:
      'Laminate flooring installed across San Diego with vapor-barrier underlayment, proper expansion gaps, and the brands that actually hold up under daily use.',
    trustBullets: [
      'C-15 Licensed CSLB #1083572',
      '15 years of journeyman experience',
      '5.0★ on Thumbtack (34 reviews)',
    ],
    subServices: [
      { id: 'waterproof', name: 'Waterproof Laminate', blurb: 'Pergo Outlast+, Mohawk RevWood Plus, Shaw Repel. Sealed-edge laminate that handles spills and pet accidents that older laminate could not.' },
      { id: 'commercial', name: 'AC4 and AC5 Commercial-Rated', blurb: 'Heavy-traffic laminate for offices, retail, and rental properties. Same install standards as residential, longer wear rating.' },
      { id: 'wood-look', name: 'Wood-Look Whole-Home Install', blurb: 'Realistic embossed surface that reads as engineered hardwood at a fraction of the cost. Whole-home installs in 1 to 2 days for typical 1,000 sq ft layouts.' },
      { id: 'rental', name: 'Rental and Multifamily Turnovers', blurb: 'Value-priced laminate rated for rental durability with quick unit-turn scheduling between leases.' },
    ],
    stats: [
      { label: 'AC rating where laminate is rated for commercial use', value: 'AC4-AC5', sourceLabel: 'EPLF Standards', sourceUrl: 'https://www.eplf.com' },
      { label: 'Typical lifespan of quality residential laminate', value: '15-25 years', sourceLabel: 'World Floor Covering Association', sourceUrl: 'https://wfca.org' },
    ],
    reviews: [
      { name: 'Peter and Jenny F.', location: 'Chula Vista, CA', quote: 'Whole house in Mohawk RevWood for a fraction of what hardwood quotes were. Zelo did the prep work right and the floor has held up to two kids and a Labrador for three years.' },
      { name: 'Nathan W.', location: 'Vista, CA', quote: 'Two-unit duplex in Vista. Pergo Outlast+ in both units. Quick turnaround between tenants and the units rent faster now that the floors look modern.' },
      { name: 'Grace L.', location: 'Poway, CA', quote: 'Asked Zelo to compare laminate and LVP for our home. They pushed us toward laminate because it suited our use better. Honest advice and a clean install.' },
    ],
    faqs: [
      { q: 'Is Laminate Better Than LVP, or Vice Versa?', a: 'Different floors. Laminate has a harder, firmer feel and a more authentic embossed wood texture; LVP is softer, warmer, and 100% waterproof core. We recommend laminate for whole-home installs in dry rooms, LVP for kitchens, bathrooms, and homes with pets.' },
      { q: 'Can Laminate Be Installed Over Existing Tile?', a: 'Often yes. The tile must be flat (no broken tiles, no missing grout), well bonded, and not in a wet area. We may add self-leveling compound first if grout lines are wide. Otherwise the laminate floats on top with proper underlayment.' },
      { q: 'Will the Floor Sound Hollow or Noisy?', a: 'Quality underlayment and a flat subfloor eliminate the hollow click. We use foam or cork underlayment with sound attenuation rating, not the cheapest option. Premium waterproof laminate from Mohawk and Shaw has built-in pad to reduce noise further.' },
      { q: 'How Long Does the Install Take?', a: 'A 1,000 square foot home is typically 1 to 2 days. Subfloor prep and slab self-leveling can extend that. Furniture moving, baseboard removal, and trim work also factor in. We give you a clear schedule before we start.' },
      { q: 'Can I Install Waterproof Laminate in My Bathroom?', a: 'In a powder room with no shower, yes. In a full bathroom we recommend tile or LVP. Even waterproof laminate has joints, and prolonged shower humidity eventually finds them. We tell you honestly during the consultation.' },
      { q: 'What Underlayment Do You Use, and Is It Included?', a: 'Foam or cork underlayment with vapor barrier on slab, sound-attenuation pad on upper floors. Underlayment is included in our standard quote. Premium acoustic pad upgrades are quoted separately for noise-sensitive condos.' },
      { q: 'Is Laminate Wood Flooring Actually Waterproof?', a: 'Most standard laminate is water-resistant, not waterproof, and can swell if water sits at a seam. Newer waterproof laminate wood flooring, like Pergo Outlast+, Mohawk RevWood Plus, and Shaw Repel, uses a sealed core and locking edge that block water at the seams for spills and pet accidents. Even these are not recommended for full bathrooms.' },
      { q: 'How Do I Clean Laminate Wood Floors?', a: 'Sweep or dry-mop laminate wood floors regularly so grit does not scratch the surface, then damp-mop, never wet-mop, with a laminate-safe cleaner. Skip steam mops, oil soaps, and wax-based products, they can dull the finish or force moisture into the seams. Wipe up spills immediately, especially on standard (non-waterproof) laminate.' },
    ],
  },
  {
    slug: 'tile-flooring-san-diego',
    name: 'Tile Flooring',
    shortName: 'Tile',
    tagline: 'Porcelain, ceramic, and stone tile installation.',
    description:
      'Bathroom, kitchen, and entryway tile installed level, square, and built to last.',
    longDescription: [
      'Tile is still the right call for wet areas - bathrooms, mudrooms, kitchen backsplashes, and outdoor patios. Modern porcelain tiles can also do a convincing wood-look in any room of the house.',
    ],
    benefits: [
      'Waterproof and stain resistant',
      'Porcelain, ceramic, and natural stone',
      'Wood-look porcelain plank options',
      'Proper waterproofing in wet areas',
      'Precise grout lines and layout',
    ],
    bestFor: ['Bathrooms', 'Kitchens', 'Mudrooms', 'Entryways and patios'],
    iconKey: 'tile',
    // 2026-09-02: was tile-porcelain.webp, a plain stock texture — client: "hero
    // images... too ugly". Swapped for a real Zelo tile install (not already used as
    // this service's anchorImage/realPhotos below).
    image: '/img/projects/2025-showcase/tile-03.jpg',
    secondaryImage: '/img/Natural-Stone-Tile.jpg',
    anchorImage: '/img/projects/2025-showcase/tile-02.jpg',
    realPhotos: [
      { src: '/img/projects/2025-showcase/tile-01.jpg', alt: 'Marble-look tile flooring installed by Zelo Flooring' },
      { src: '/img/projects/2025-showcase/tile-02.jpg', alt: 'Marble-look tile hallway installed by Zelo Flooring' },
      { src: '/img/projects/2025-showcase/tile-03.jpg', alt: 'Marble-look tile flooring installed by Zelo Flooring' },
    ],
    metaTitle: 'Tile Flooring Installation San Diego',
    metaDescription:
      'Porcelain, ceramic and natural stone tile installation in San Diego. Bathroom, kitchen, and entryway tile done right. Call +1 (619) 777-4334.',
    lastUpdated: '2026-07-11',
    heroChip: 'San Diego, CA',
    heroTagline: 'Substrate first. Waterproofing where it matters.',
    heroBullets: [
      'Schluter Kerdi or RedGard waterproofing in wet zones',
      'Cement backer board, never greenboard',
      'Crack isolation membrane on slab where needed',
      'CSLB Licensed, bonded, and insured',
    ],
    primaryKeyword: 'Tile Flooring San Diego',
    heroValueProp:
      'Porcelain, ceramic, and natural stone tile installed across San Diego. Proper substrate prep, waterproofing in wet zones, and tight grout lines on every job.',
    trustBullets: [
      'C-15 Licensed CSLB #1083572',
      '15 years of journeyman experience',
      '5.0★ on Thumbtack (34 reviews)',
    ],
    subServices: [
      { id: 'porcelain', name: 'Porcelain Tile Installation', blurb: 'Through-body porcelain in stone-look, wood-look, and concrete-look visuals. The most durable everyday tile we install.' },
      { id: 'ceramic', name: 'Ceramic Tile Installation', blurb: 'Glazed ceramic for backsplashes, walls, and lower-traffic floors. More affordable than porcelain, easier to cut, narrower color range.' },
      { id: 'stone', name: 'Natural Stone Tile', blurb: 'Travertine, marble, slate, and limestone. Properly sealed before grout. Polished, honed, and tumbled finishes.' },
      { id: 'shower', name: 'Showers and Curbless Wet Rooms', blurb: 'Schluter Kerdi sheet membrane or RedGard liquid waterproofing. Pre-formed Kerdi pans for curbless showers. Pan slope checked with a level before tile.' },
      { id: 'wood-look', name: 'Wood-Look Porcelain Plank', blurb: '6x36 and 8x40 wood-look plank for whole-home installs. Looks like real hardwood, takes pets and spills like tile.' },
      { id: 'patio', name: 'Patio and Outdoor Tile', blurb: 'Frost-rated porcelain with proper expansion joints and slip-rated finish for pool decks and exterior patios.' },
    ],
    stats: [
      { label: 'Tile Council of North America (TCNA) flatness spec for large-format tile', value: '1/8" over 10 ft', sourceLabel: 'TCNA Handbook', sourceUrl: 'https://www.tcnatile.com' },
      { label: 'Typical lifespan of properly installed porcelain tile', value: '50+ years', sourceLabel: 'Ceramic Tile Education Foundation', sourceUrl: 'https://www.tilecareer.com' },
    ],
    reviews: [
      { name: 'Brian S.', location: 'Solana Beach, CA', quote: 'Curbless walk-in shower with Schluter Kerdi waterproofing. Two years in, no leaks, no mold, and the linear drain still runs perfectly. Zelo did the math on the slope and it shows.' },
      { name: 'Mariela R.', location: 'Chula Vista, CA', quote: 'Wood-look porcelain plank across our kitchen and dining room. Looks like real hardwood until you look very close. Survives spills, dogs, and the dishwasher leak we did not know about.' },
      { name: 'Carla M.', location: 'Rancho Santa Fe, CA', quote: 'Patio tile around the pool. Frost-rated porcelain with proper expansion joints. The slip-rated surface gave us peace of mind with the kids.' },
    ],
    faqs: [
      { q: 'Can You Tile Over My Existing Tile?', a: 'Sometimes, but it is usually not the right call. Existing tile must be flat, fully bonded (no hollow spots), and the additional height has to work at thresholds and under doors. We tear out and start fresh on most jobs because the result is more reliable.' },
      { q: 'What Size Tile Is Best for My Floor?', a: 'Larger format (12x24, 24x24, 24x48) reads modern and reduces grout lines. It demands a flatter substrate, which we prep for. Smaller mosaic tile works best in showers because it conforms to slope. Wood-look plank in 6x36 or 8x40 is ideal for kitchens and main floors.' },
      { q: 'How Long Does the Install Take?', a: 'A typical bathroom floor is 2 to 3 days including substrate prep and grout cure. A full bathroom remodel with shower waterproofing and tile is 5 to 8 days. Kitchen floor over a flat slab is usually 2 to 3 days. Backsplashes are 1 day.' },
      { q: 'Do You Do Shower Waterproofing?', a: 'Yes. We use Schluter Kerdi sheet membrane or RedGard liquid membrane depending on the build. Pre-formed Kerdi pans for curbless showers. Pan slope checked with a level before tile.' },
      { q: 'Can I Walk on the New Tile Right Away?', a: 'Light foot traffic is fine 24 hours after grout. We recommend keeping it out of service for 48 to 72 hours before heavy use, especially in showers where waterproofing needs to fully cure.' },
      { q: 'Can Large-Format Tile Crack from Slab Settling?', a: 'Yes, if there is a crack in the slab below it. We use crack isolation membrane (Schluter Ditra) over slabs with known cracks or in rooms where a crack would be likely. The membrane absorbs minor lateral slab movement so the tile does not transfer it.' },
    ],
  },
  {
    slug: 'cork-flooring-san-diego',
    name: 'Cork Flooring',
    shortName: 'Cork',
    tagline: 'Sustainable, soft, and naturally insulating.',
    description:
      'Eco-friendly cork flooring for homeowners who want comfort and a low environmental footprint.',
    longDescription: [
      'Cork is the underdog of flooring - soft underfoot, naturally antimicrobial, sound-absorbing, and made from a renewable resource.',
    ],
    benefits: [
      'Naturally renewable and sustainable',
      'Soft and warm underfoot',
      'Sound dampening - great for upstairs rooms',
      'Naturally antimicrobial',
      'Hypoallergenic',
    ],
    bestFor: ['Kitchens', 'Home offices', 'Playrooms', 'Eco-conscious builds'],
    iconKey: 'cork',
    // 2026-09-02: checked against the client's "hero images... too ugly" feedback —
    // this one's a plain top-down cork/wood plank texture, no staging issue, kept.
    // No confirmed real Zelo cork photo exists yet to swap in instead.
    image: '/img/Cork-Plank-Flooring.webp',
    secondaryImage: '/img/Cork-Tile-Flooring.webp',
    metaTitle: 'Cork Flooring Installation San Diego',
    metaDescription:
      'Sustainable cork flooring installation in San Diego. Eco-friendly, soft, and quiet. Glue-down and floating cork. Call +1 (619) 777-4334.',
    lastUpdated: '2026-07-11',
    heroChip: 'San Diego, CA',
    heroTagline: 'Niche product done right. Honest suitability advice.',
    heroBullets: [
      'Slab moisture sealing standard on cork installs',
      'Wicanders, APC, US Floors, Globus product lines',
      'Glue-down tile and floating plank both',
      'CSLB Licensed, bonded, and insured',
    ],
    primaryKeyword: 'Cork Flooring San Diego',
    heroValueProp:
      'Cork flooring installed across San Diego. Glue-down tile and floating plank from Wicanders, APC, and Globus, with proper slab moisture sealing on every job.',
    trustBullets: [
      'C-15 Licensed CSLB #1083572',
      '15 years of journeyman experience',
      '5.0★ on Thumbtack (34 reviews)',
    ],
    subServices: [
      { id: 'glue-down', name: 'Glue-Down Cork Tile', blurb: 'Traditional cork tile in 12x12 or 12x24 with full-spread adhesive. Best for kitchens and bathrooms where moisture resistance matters. Wicanders, APC, Globus.' },
      { id: 'floating', name: 'Floating Cork Plank', blurb: 'Click-lock cork plank with HDF core. Faster install, easier replacement, great for upper floors and condos.' },
      { id: 'sound', name: 'Sound-Reduction Cork Underlayment', blurb: 'Cork as underlayment beneath hardwood, laminate, or tile in condos and townhomes. Meets HOA sound-attenuation specs.' },
      { id: 'eco', name: 'FSC-Certified Sustainable Cork', blurb: 'Sourced from FSC-certified Portuguese cork oak forests. Bark regrows every 9 years without harming the tree.' },
      { id: 'refinish', name: 'Cork Refinishing', blurb: 'Light sanding and re-seal of existing cork. Saves a full replacement when only the finish has worn.' },
    ],
    stats: [
      { label: 'Years between cork bark harvests on a single tree', value: '9 years', sourceLabel: 'Cork Quality Council', sourceUrl: 'https://www.corkqc.com' },
      { label: 'Average sound reduction of cork underlayment vs bare slab', value: '15-20 dB', sourceLabel: 'ASTM E492 testing', sourceUrl: 'https://www.astm.org' },
    ],
    reviews: [
      { name: 'Helen W.', location: 'La Mesa, CA', quote: 'Glue-down Wicanders cork in our kitchen. The difference standing at the stove or sink is night and day compared to the old tile. Knees do not ache anymore.' },
      { name: 'Frank D.', location: 'Escondido, CA', quote: 'Music room over the master bedroom. The drum kit upstairs used to be a problem. Floating cork solved it. Honest install, fair price.' },
      { name: 'Ellen K.', location: 'San Marcos, CA', quote: 'Asked Zelo about cork in a full bathroom and they talked me out of it. Recommended porcelain instead. I appreciated the honesty more than a sales pitch.' },
    ],
    faqs: [
      { q: 'Is Cork Flooring Good for Kitchens?', a: 'Yes, with the right install. Glue-down cork tile with sealed perimeter handles kitchen splashes well. We use silicone caulk along the dishwasher, sink, and refrigerator perimeter. Cleanup is wipe-and-go. Standing comfort is the underrated benefit.' },
      { q: 'Will Cork Hold Up with Pets?', a: 'Cork is more pet-friendly than people expect. The surface gives slightly under claws and resists scratching better than hardwood. The pre-finished UV-cured top coat resists pet stains. Very large dogs with very long claws can mark it over time.' },
      { q: 'How Does Cork Handle UV and Sun Exposure?', a: 'Cork can fade and lighten in direct sun over years. UV-cured pre-finished cork resists this much better than older site-finished cork. We do not recommend cork in a south-facing room with all-day sun unless you accept some patina change over time.' },
      { q: 'Is Cork Good for Basements?', a: 'Only with proper moisture management. We do calcium chloride or RH probe testing on the slab and install a vapor barrier or moisture-tolerant adhesive. Cork in a damp basement without prep is a guaranteed failure.' },
      { q: 'How Long Does Cork Installation Take?', a: 'A 500 to 1,000 square foot kitchen is typically 2 to 3 days including 72-hour acclimation. Floating cork plank goes faster than glue-down tile.' },
      { q: 'Is Cork Really Sustainable?', a: 'Yes. Cork is harvested from the bark of the cork oak tree, which regrows every nine years without harming the tree. The trees themselves live 200+ years. Wicanders, APC, and Globus all source from FSC-certified Portuguese forests.' },
    ],
  },
  {
    slug: 'rubber-flooring-san-diego',
    name: 'Rubber Flooring',
    shortName: 'Rubber',
    tagline: 'Tough flooring for gyms, garages, and commercial spaces.',
    description:
      'Rolled and tile rubber flooring for home gyms, commercial gyms, garages, and play areas.',
    longDescription: [
      'Rubber is the right floor when you need real impact resistance - home gyms, commercial fitness, garages, daycare and play areas.',
    ],
    benefits: [
      'Heavy impact and dropped-weight tested',
      'Slip resistant when wet',
      'Easy to clean and disinfect',
      'Rolled, tile, and interlocking options',
      'Commercial and residential installs',
    ],
    bestFor: ['Home gyms', 'Commercial gyms', 'Garages', 'Daycare and play areas'],
    iconKey: 'rubber',
    // 2026-09-02: checked against the client's "hero images... too ugly" feedback —
    // plain rubber tile texture, no staging issue, kept. No confirmed real Zelo rubber
    // photo exists yet to swap in instead.
    image: '/img/rubber-tiles-commercial.webp',
    secondaryImage: '/img/9191-Ecofit-Rubber-Floor_Mosaic.jpg',
    metaTitle: 'Rubber Floor Installers San Diego',
    h1: 'Rubber Floor Installers in San Diego, CA',
    metaDescription:
      'Licensed San Diego rubber floor installers for home gyms, commercial gyms, and garages. Rolled, tile, interlocking. Free estimate. Call +1 (619) 777-4334.',
    lastUpdated: '2026-11-01',
    heroChip: 'San Diego, CA',
    heroTagline: 'Right thickness for the job. Heat-welded seams.',
    heroBullets: [
      'Rolled, interlocking tile, and poured rubber',
      'Heat-welded seams on commercial installs',
      'Ecore, Mondo, Regupol, RB Rubber',
      'CSLB Licensed, bonded, and insured',
    ],
    primaryKeyword: 'Rubber Floor Installers San Diego',
    heroValueProp:
      'Rubber flooring installed across San Diego for home gyms, commercial fitness, garages, and play areas. Right thickness for the application, every job.',
    trustBullets: [
      'C-15 Licensed CSLB #1083572',
      '15 years of journeyman experience',
      '5.0★ on Thumbtack (34 reviews)',
    ],
    subServices: [
      { id: 'home-gym', name: 'Home Gym Rubber', blurb: '3/8" to 1/2" rolled or interlocking rubber gym flooring for residential gyms. Free-weight and cardio rated. Slab crack repair included where needed.' },
      { id: 'commercial-gym', name: 'Commercial Gym Buildouts', blurb: 'Full gym buildouts: platform zones, free-weight zones, cardio zones, locker rooms. Mondo, Ecore, Regupol product lines.' },
      { id: 'garage', name: 'Garage Rubber', blurb: 'Interlocking tile and rolled rubber for garages and workshops. Hides slab cracks and oil stains, easy to clean.' },
      { id: 'daycare', name: 'Daycare and Play Areas', blurb: 'Fall-rated rubber tile for play areas and daycare. ASTM F1292 impact attenuation specs met for the play heights you need.' },
      { id: 'rolled', name: 'Rolled Rubber Installation', blurb: 'Full-spread adhesive rolled rubber. The most professional finish, fewest seams, easiest to clean. Heat-welded seams on commercial.' },
      { id: 'poured', name: 'Poured Rubber Surfacing', blurb: 'EPDM granule poured surfacing for play areas and platform zones. Color-blended, seamless, fully bonded to the slab.' },
    ],
    stats: [
      { label: 'ASTM F1292 standard for fall-attenuation rubber surfacing', value: '6-12 ft fall heights', sourceLabel: 'ASTM International', sourceUrl: 'https://www.astm.org' },
      { label: 'Lifespan of commercial-grade rubber flooring', value: '20+ years', sourceLabel: 'Resilient Floor Covering Institute', sourceUrl: 'https://rfci.com' },
    ],
    reviews: [
      { name: 'Jason P.', location: 'Poway, CA', quote: 'Three-quarter inch rolled rubber across our garage gym. Dropping the deadlift bar no longer makes the family upstairs jump. Slab cracks all hidden, no smell after the first week.' },
      { name: 'Patricia O.', location: 'San Diego (Mira Mesa), CA', quote: 'Daycare buildout in Mira Mesa. Zelo handled the fall-rated tile in the play area and the sealed seamed roll in the kitchen. Easy to clean, kids love it.' },
      { name: 'Darius M.', location: 'San Diego (Mission Valley), CA', quote: 'Commercial gym in Mission Valley. Mondo poured rubber in the platform zone, rolled in cardio. Heat-welded seams that look factory.' },
    ],
    faqs: [
      { q: 'How Do I Book a Rubber Flooring Installation?', a: 'Call (619) 777-4334 any day between 7am and 7pm, or request a free estimate online. We look at the space, check the slab, and quote the job. A 500 sq ft home gym installs in 1 to 2 days, and commercial gym and daycare projects take 1 to 2 weeks, with after-hours and weekend scheduling for buildouts.' },
      { q: 'Will the New Rubber Smell?', a: 'Yes, briefly. Premium product (Ecore, Mondo) has minimal smell that aerates within a week. Budget recycled tire tile can smell strongly for a month or longer. We tell you which products are which during the consultation.' },
      { q: 'Can Rubber Go Over My Existing Garage Slab with Cracks?', a: 'Yes. We fill significant cracks with epoxy first and grind any high spots so the rubber sits flat. Hairline cracks generally do not telegraph through 3/8 inch rubber or thicker.' },
      { q: 'Do You Need Underlayment for Rubber Flooring?', a: 'Usually not. Rolled and interlocking rubber goes directly over a flat, clean slab, and the rubber itself absorbs impact. We check the slab at your free estimate, fill cracks, grind high spots, and tell you up front if anything else is needed. Call (619) 777-4334 to schedule.' },
      { q: 'Should I Get Rolled or Interlocking Tile?', a: 'Rolled is more durable, looks more professional, and seams are minimal. Tile is portable, easier to replace if a piece gets damaged, and lets you start small and expand. Rolled wins for permanent installs; tile wins for renters and small spaces.' },
      { q: 'Do You Handle Commercial Gym Buildouts?', a: 'Yes. If you are searching for gym floor installers near me or commercial gym flooring installers near me, our CSLB-licensed San Diego crew handles it directly, call (619) 777-4334 for a free estimate. We work with general contractors and gym owners on full buildouts: platform zones, free-weight zones, cardio zones, locker rooms. After-hours installs available to keep gyms open during conversion.' },
      { q: 'Should I Hire a Rubber Flooring Installation Company, or Install It Myself?', a: 'DIY can work for a small interlocking-tile area, but full rooms benefit from a professional install: proper slab crack repair, thickness matched to the activity, and heat-welded or fully-bonded seams that will not curl or shift under heavy equipment. If you are searching for a rubber floor installation company near me, Zelo Flooring is a CSLB-licensed installer based in San Diego, call (619) 777-4334 for a free estimate. We handle both home gyms and full commercial buildouts.' },
      { q: 'What Should I Look for in Gym Floor Installers?', a: 'Look for a CSLB-licensed gym flooring contractor who works directly with general contractors, not a sub several layers removed, and who names the actual product line, Mondo, Ecore, or Regupol, rather than just "commercial rubber." Zelo Flooring meets all three and heat-welds every commercial seam, call (619) 777-4334 for a free estimate.' },
    ],
  },
  {
    slug: 'vinyl-composition-tile-flooring-san-diego',
    name: 'VCT Flooring',
    shortName: 'VCT',
    tagline: 'Commercial-grade tile flooring built for high traffic.',
    description:
      'VCT installation for retail, schools, healthcare and commercial spaces in San Diego.',
    longDescription: [
      'Vinyl Composition Tile (VCT) is a workhorse - found in schools, hospitals, retail stores and offices throughout the country.',
    ],
    benefits: [
      'Commercial-grade durability',
      'Pattern and color customization',
      'Affordable per square foot',
      'Easy to maintain long-term',
      'After-hours installation available',
    ],
    bestFor: ['Schools', 'Healthcare', 'Retail', 'Offices and commercial spaces'],
    iconKey: 'vct',
    image: '/img/vct-commercial-heavy-duty.webp',
    secondaryImage: '/img/Patterned-Vinyl-Composition-Tile-2.jpg',
    metaTitle: 'VCT Flooring Installation San Diego',
    metaDescription:
      'Vinyl Composition Tile (VCT) commercial flooring installation in San Diego. Schools, healthcare, retail. Call +1 (619) 777-4334.',
    lastUpdated: '2026-07-11',
    heroChip: 'San Diego, CA',
    heroTagline: 'Commercial volume. After-hours installs. Pattern layouts to spec.',
    heroBullets: [
      'Schools, healthcare, retail, and government',
      'After-hours and weekend scheduling',
      'Armstrong Excelon, Mannington, Tarkett, Roppe',
      'CSLB Licensed, bonded, and insured',
    ],
    primaryKeyword: 'VCT Flooring San Diego',
    heroValueProp:
      'VCT installed across San Diego for schools, healthcare, retail, and offices. Pattern layouts, cove base, and after-hours scheduling so your space stays open.',
    trustBullets: [
      'C-15 Licensed CSLB #1083572',
      '15 years of journeyman experience',
      '5.0★ on Thumbtack (34 reviews)',
    ],
    subServices: [
      { id: 'schools', name: 'School and Education VCT', blurb: 'Summer-break installs. Color-bordered hallways, custom mascot inlays, full classroom turnover before students return.' },
      { id: 'healthcare', name: 'Healthcare and Dental', blurb: 'Heat-welded seams in operatories, sealed cove base, slip-rated finishes that meet healthcare facility specs.' },
      { id: 'retail', name: 'Retail and Restaurant', blurb: 'Weekend turnovers between leases. Custom patterns, brand colors, water-jet logos.' },
      { id: 'pattern', name: 'Custom Patterns and Logos', blurb: 'Quarter-turn, ashlar, basket-weave, color borders, water-jet cut logos and school mascots. Dry-laid before adhesive.' },
      { id: 'asbestos', name: 'Asbestos-Aware Removal', blurb: 'Pre-1985 VCT may contain asbestos. We coordinate with licensed abatement partners and do not disturb suspect material until tested and abated.' },
      { id: 'maintenance', name: 'Stripping, Waxing, Maintenance', blurb: 'Initial 4 to 5 finish coats out of the gate, then strip-and-re-wax cycles every 12 to 24 months. Maintenance plans available.' },
    ],
    stats: [
      { label: 'Typical lifespan of properly maintained VCT', value: '20-30 years', sourceLabel: 'Resilient Floor Covering Institute', sourceUrl: 'https://rfci.com' },
      { label: 'Year asbestos was banned in new VCT manufacturing', value: '1985', sourceLabel: 'EPA', sourceUrl: 'https://www.epa.gov/asbestos' },
    ],
    reviews: [
      { name: 'Facilities Director', location: 'Elementary School District, San Diego, CA', quote: 'Summer break classroom retrofit at our elementary school. 18,000 square feet of Armstrong Excelon, color-bordered hallways, all done before students returned. Zelo hit every milestone.' },
      { name: 'Retail Operations Manager', location: 'San Diego (Mission Valley), CA', quote: 'Two retail stores in a Mission Valley shopping center. Zelo handled both turnovers in a single weekend, doors open Monday morning.' },
      { name: 'Dr. R. Patel', location: 'San Diego, CA', quote: 'Dental clinic refresh. We needed seamless heat-welded edges in the operatories and a clean cove base throughout. Zelo handled the prep, asbestos coordination on the old tile, and the new install.' },
    ],
    faqs: [
      { q: 'Is VCT the Same as LVT?', a: 'No. VCT (Vinyl Composition Tile) is a homogeneous tile of vinyl, limestone, plasticizer, and pigment. It needs regular stripping and waxing. LVT (Luxury Vinyl Tile) is multi-layer with a printed wear layer and pre-finished top coat that does not need waxing. VCT is cheaper per square foot but has higher long-term maintenance.' },
      { q: 'How Often Does VCT Need to Be Stripped and Waxed?', a: 'Standard maintenance is 4 to 5 finish coats out of the gate, then a strip and re-wax every 12 to 24 months depending on traffic. High-traffic schools and hospitals are usually annual. Low-traffic offices can stretch to 24 months.' },
      { q: 'Can You Handle Asbestos VCT Removal?', a: 'We coordinate with licensed asbestos abatement contractors. VCT installed before 1985 may contain asbestos in the tile body or in the cutback adhesive underneath. We do not disturb suspect material until it has been tested and abated where required.' },
      { q: 'Do You Work After Hours and Weekends?', a: 'Yes. Most of our commercial work is nights, weekends, school break, or phased installs in operating buildings. Tell us your operating constraints and we will build the schedule around them.' },
      { q: 'How Long Until We Can Walk on the New Floor?', a: 'Light foot traffic is fine 24 hours after install. We typically apply seal and finish coats the next day, with full cure of finish in 24 to 48 hours after the last coat. Heavy rolling traffic waits a full week.' },
      { q: 'Can You Do Custom Patterns and Logos?', a: 'Yes. Quarter-turn, ashlar, basket-weave, color borders, water-jet cut logos, school mascots, and brand colors. We dry-lay patterns before adhesive so you approve the look before it is committed.' },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const MAIN_SERVICES = SERVICES.filter((s) =>
  ['carpet-flooring-san-diego', 'vinyl-flooring-san-diego', 'hardwood-flooring-san-diego', 'laminate-flooring-san-diego'].includes(s.slug)
);

export const OTHER_SERVICES = SERVICES.filter((s) =>
  ['tile-flooring-san-diego', 'cork-flooring-san-diego', 'rubber-flooring-san-diego', 'vinyl-composition-tile-flooring-san-diego'].includes(s.slug)
);
