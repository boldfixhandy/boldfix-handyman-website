export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceCategory {
  id: number;
  slug: string;
  title: string;
  amharicTitle: string;
  shortDescription: string;
  fullDescription: string;
  executionScope: 'direct' | 'partner_coordinated';
  executionScopeLabel: string;
  imageUrl: string;
  examples: string[];
  whatsIncluded: string[];
  typicalProblems: string[];
  processSteps: Array<{ title: string; detail: string }>;
  relatedSlugs: string[];
  faqs: ServiceFaq[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 1,
    slug: 'plumbing',
    title: 'Plumbing',
    amharicTitle: 'የውሃ ቧንቧ ጥገና',
    shortDescription:
      'Tap and mixer replacements, leak diagnostics, toilet cistern repairs, drain clearing, and pressure valve upkeep.',
    fullDescription:
      'Reliable residential plumbing maintenance for Addis Ababa apartments and villas. From dripping kitchen mixers and running toilet flush valves to water tank float switches and sink trap seals, Boldfix handles everyday plumbing upkeep cleanly.',
    executionScope: 'direct',
    executionScopeLabel: 'Performed directly by Boldfix technicians',
    imageUrl: '/src/assets/images/boldfix_shower_cabin_enhanced_1797455525144.jpg',
    examples: [
      'Kitchen and bathroom faucet replacement',
      'Toilet flush mechanism & fill valve repair',
      'Under-sink trap leak sealing',
      'Showerhead and hose installation',
      'Roof tank float valve adjustment',
    ],
    whatsIncluded: [
      'Inspection of visible supply lines, shut-off valves, and drainage joints',
      'Clean installation or adjustment with protective floor mats',
      'Pressure and leak check before completion',
      'Coordination of specialist plumbing contractors for concealed main-line or structural pipework',
    ],
    typicalProblems: [
      'Constant dripping from kitchen or basin mixers wasting stored tank water',
      'Weak water pressure or stuck float valves on rooftop water tanks',
      'Slow bathroom floor drains or odors from worn sink traps',
      'Running toilet tanks increasing monthly water bills',
    ],
    processSteps: [
      { title: 'Share the issue', detail: 'Select Plumbing in our booking form and upload a quick photo of the fixture or leak.' },
      { title: 'Scope & transparent quote', detail: 'We confirm whether it fits a standard visit or requires replacement parts with a clear ETB quote.' },
      { title: 'Clean repair & check', detail: 'Your technician arrives with organized tools, completes the work, and verifies zero leaks.' },
    ],
    relatedSlugs: ['kitchen-bathroom', 'preventive-maintenance', 'general-maintenance'],
    faqs: [
      {
        question: 'Do you handle major underground pipe replacements or municipal sewer tie-ins?',
        answer:
          'Routine fixture repairs, valves, traps, and visible lines are performed directly by Boldfix. Major concealed structural plumbing or municipal tie-ins are coordinated through vetted licensed plumbing partners.',
      },
      {
        question: 'Can Boldfix source replacement mixers or valves in Addis Ababa?',
        answer:
          'Yes. You can provide your preferred hardware, or we can confirm part options and ETB pricing with you before purchase.',
      },
    ],
  },
  {
    id: 2,
    slug: 'electrical',
    title: 'Electrical',
    amharicTitle: 'የኤሌክትሪክ ስራ',
    shortDescription:
      'Light fixtures, wall switches, socket replacements, ceiling fans, surge protection checks, and inverter backup outlets.',
    fullDescription:
      'Safe, tidy residential electrical upkeep tailored to Ethiopian home wiring standards. We replace worn sockets, hang pendant and chandelier lighting, install voltage protectors, and troubleshoot tripped room breakers.',
    executionScope: 'direct',
    executionScopeLabel: 'Performed directly by Boldfix (high-voltage panels via licensed partners)',
    imageUrl: '/src/assets/images/boldfix_solar_electrical_enhanced_1797455525828.jpg',
    examples: [
      'Pendant, chandelier, and wall sconce installation',
      'Wall switch and grounded socket replacement',
      'Voltage guard & appliance surge protector mounting',
      'Ceiling and exhaust fan installation',
      'Breaker label organization and outlet testing',
    ],
    whatsIncluded: [
      'Circuit isolation and polarity/voltage check before work begins',
      'Secure fixture mounting with rated anchors and neat wiring terminations',
      'Operational load test upon completion',
      'Referral & coordination with licensed electrical engineers for three-phase distribution upgrades or main utility meters',
    ],
    typicalProblems: [
      'Loose wall sockets sparking when plugging in kitchen appliances or kettles',
      'Flickering LED fixtures or switches that feel warm to the touch',
      'New imported lighting fixtures waiting unmounted after moving in',
      'Need for dedicated voltage protection on refrigerators and washing machines',
    ],
    processSteps: [
      { title: 'Describe fixtures & rooms', detail: 'Tell us how many outlets, switches, or lights need attention.' },
      { title: 'Safety & compatibility review', detail: 'We verify fixture weight, ceiling box type, and electrical safety scope.' },
      { title: 'Precision installation', detail: 'Your technician completes wiring, mounts fixtures level, and tests every circuit.' },
    ],
    relatedSlugs: ['smart-home', 'tv-mounting-shelving', 'preventive-maintenance'],
    faqs: [
      {
        question: 'Does Boldfix handle full house rewiring or Ethiopian Electric Utility meter applications?',
        answer:
          'Day-to-day fixture swaps, switches, sockets, and indoor circuit troubleshooting are done directly. Full rewiring, three-phase main panels, and utility meter work are coordinated with licensed specialist partners.',
      },
    ],
  },
  {
    id: 3,
    slug: 'painting-finishing',
    title: 'Painting & Finishing',
    amharicTitle: 'ቀለም እና የማጠናቀቂያ ስራ',
    shortDescription:
      'Interior room repainting, damp-spot touch-ups, trim varnishing, sealant renewal, and post-move wall refreshes.',
    fullDescription:
      'Crisp, clean interior painting and surface finishing that respects your furniture and floors. Whether refreshing a living room, touching up scuff marks after a move, or re-varnishing timber trim, we deliver even coats with clean edges.',
    executionScope: 'direct',
    executionScopeLabel: 'Performed directly by Boldfix technicians',
    imageUrl: '/src/assets/images/office_painting_team_1797489565317.jpg',
    examples: [
      'Single room or accent wall repainting',
      'Move-in and end-of-tenancy paint touch-ups',
      'Interior door frame and skirting varnish',
      'Bath and kitchen silicone caulk renewal',
      'Stain-blocking primer after roof or pipe dampness',
    ],
    whatsIncluded: [
      'Drop-cloth protection for floors, rugs, and furniture',
      'Surface sanding, crack filling, and primer preparation',
      'Low-odor interior finish application and clean tape lines',
    ],
    typicalProblems: [
      'Scuffed hallways and stairwells in busy family homes',
      'Peeling paint near windows after the Kiremt rainy season',
      'Discolored silicone around kitchen sinks and shower enclosures',
    ],
    processSteps: [
      { title: 'Room & surface walkthrough', detail: 'Share room count or wall dimensions during booking or assessment.' },
      { title: 'Color & material confirmation', detail: 'Confirm paint finish and transparent ETB labor/material quotation.' },
      { title: 'Protected execution', detail: 'Clean masking, patching, painting, and spotless cleanup.' },
    ],
    relatedSlugs: ['wall-repairs-drywall', 'doors-windows', 'property-improvement'],
    faqs: [
      {
        question: 'Can you match existing wall paint colors?',
        answer:
          'We inspect your existing sheen and tint during assessment and advise whether a spot touch-up or full wall coat will blend invisibly.',
      },
    ],
  },
  {
    id: 4,
    slug: 'carpentry-woodwork',
    title: 'Carpentry & Woodwork',
    amharicTitle: 'የእንጨት ስራ',
    shortDescription:
      'Custom shelving, cabinet hinge and drawer repairs, wooden trim, wardrobe adjustments, and solid-wood restoration.',
    fullDescription:
      'Thoughtful residential carpentry crafted for the Ethiopian home—fixing sticking wardrobe tracks, reinforcing kitchen cabinet carcasses, fitting custom wooden shelving, and restoring solid timber pieces.',
    executionScope: 'direct',
    executionScopeLabel: 'Performed directly by Boldfix technicians',
    imageUrl: '/src/assets/images/boldfix_carpentry_enhanced_1797455523228.jpg',
    examples: [
      'Kitchen cabinet soft-close hinge upgrades',
      'Built-in closet rod and shelf additions',
      'Drawer runner alignment and replacement',
      'Baseboard and timber threshold fitting',
      'Custom solid-wood storage benches',
    ],
    whatsIncluded: [
      'Accurate laser and spirit-level measurement',
      'Clean wood cutting with dust management',
      'Hardware calibration so doors and drawers glide smoothly',
    ],
    typicalProblems: [
      'Sagging kitchen cabinet doors that no longer latch',
      'Wardrobe sliding doors jumping off aluminum tracks',
      'Underutilized alcoves needing sturdy custom timber shelving',
    ],
    processSteps: [
      { title: 'Capture measurements or photos', detail: 'Send us photos of the woodwork or measurements.' },
      { title: 'Hardware & timber plan', detail: 'We outline repair vs custom fabrication options in ETB.' },
      { title: 'Crafted fitting', detail: 'On-site carpentry finished cleanly and tested.' },
    ],
    relatedSlugs: ['furniture-assembly', 'doors-windows', 'kitchen-bathroom'],
    faqs: [
      {
        question: 'Do you fabricate entire kitchen cabinetry sets from scratch?',
        answer:
          'Boldfix handles cabinet repairs, hardware upgrades, shelving, and custom storage additions directly. Full-room architectural cabinetry builds can be coordinated with our specialist workshop partners.',
      },
    ],
  },
  {
    id: 5,
    slug: 'furniture-assembly',
    title: 'Furniture Assembly & Repairs',
    amharicTitle: 'የቤት ዕቃ መገጣጠም እና ጥገና',
    shortDescription:
      'Flat-pack wardrobes, beds, office desks, dining chairs, wobbly joint reinforcement, and safe wall anchoring.',
    fullDescription:
      'Save hours of frustration with flat-pack boxes and specialized hardware. Boldfix assembles imported and locally purchased furniture square and level, anchors tall bookcases for child safety, and tightens loose dining chairs and bed frames.',
    executionScope: 'direct',
    executionScopeLabel: 'Performed directly by Boldfix technicians',
    imageUrl: '/assets/aistudio/photo_17_2026-12-17_00-05-25_1f35fa4e.jpg',
    examples: [
      'Wardrobe, dresser, and bed frame assembly',
      'Home office desk and ergonomic chair setup',
      'Anti-tip wall anchoring for kids’ rooms',
      'Wobbly dining chair and table leg reinforcement',
      'Sofa frame & recliner mechanism tightening',
    ],
    whatsIncluded: [
      'Full hardware inventory check before assembly',
      'Square alignment and door/drawer tuning',
      'Packaging breakdown and neat workspace sweep',
    ],
    typicalProblems: [
      'Newly delivered flat-pack wardrobes missing clear assembly help',
      'Heavy bookcases or TV consoles needing secure masonry wall anchors',
      'Creaking wooden bed slats or loose dining chair joinery',
    ],
    processSteps: [
      { title: 'List your pieces', detail: 'Tell us what furniture arrived or needs repair.' },
      { title: 'Estimate visit time', detail: 'We confirm expected time and pricing.' },
      { title: 'Assemble & anchor', detail: 'Built solid, leveled, and ready for daily use.' },
    ],
    relatedSlugs: ['carpentry-woodwork', 'tv-mounting-shelving', 'general-maintenance'],
    faqs: [
      {
        question: 'Do you anchor tall wardrobes to concrete or hollow block walls?',
        answer:
          'Yes—we bring appropriate masonry and hollow-block anchors suited to Addis Ababa wall construction.',
      },
    ],
  },
  {
    id: 6,
    slug: 'doors-windows',
    title: 'Doors & Windows',
    amharicTitle: 'በሮች እና መስኮቶች',
    shortDescription:
      'Sticking wooden doors, locksets and deadbolts, aluminum window latches, hinges, weatherstripping, and curtain tracks.',
    fullDescription:
      'Doors and windows take daily wear from seasonal humidity shifts and dusty winds. We plane binding timber doors, replace faulty cylinder locks, repair aluminum window handles, seal drafts, and hang heavy curtain rods cleanly.',
    executionScope: 'direct',
    executionScopeLabel: 'Performed directly by Boldfix technicians',
    imageUrl: '/src/assets/images/curtain_track_4x3.jpg',
    examples: [
      'Entry and interior lockset & deadbolt replacement',
      'Planing swollen or dragging wooden doors',
      'Aluminum sliding window rollers and latch fixes',
      'Door closer and magnetic stopper installation',
      'Heavy-duty curtain rod & blind mounting',
    ],
    whatsIncluded: [
      'Frame plumb check and hinge screw reinforcement',
      'Smooth latch alignment so locks turn without forcing',
      'Dust and draft weather-seal application where needed',
    ],
    typicalProblems: [
      'Bedroom doors swelling during rainy months and scraping tile floors',
      'Entry locks sticking or keys turning loosely in worn cylinders',
      'Curtain rods pulling out of plaster walls',
    ],
    processSteps: [
      { title: 'Identify door or window type', detail: 'Timber, aluminum, or steel security door.' },
      { title: 'Confirm lock or hardware match', detail: 'We review compatible hardware options.' },
      { title: 'Align & secure', detail: 'Smooth closing, secure locking, and clean finish.' },
    ],
    relatedSlugs: ['carpentry-woodwork', 'painting-finishing', 'smart-home'],
    faqs: [
      {
        question: 'Can you upgrade standard cylinder locks to smart locks?',
        answer:
          'Yes, provided your door thickness and backset match the smart lock specification—we check compatibility first.',
      },
    ],
  },
  {
    id: 7,
    slug: 'wall-repairs-drywall',
    title: 'Wall Repairs & Plaster / Drywall',
    amharicTitle: 'የግድግዳ ጥገና እና ልስን',
    shortDescription:
      'Plaster crack patching, masonry anchor repairs, drywall dent fixes, corner bead restoration, and smooth sanding.',
    fullDescription:
      'Ethiopian homes combine masonry plaster, gypsum board partitions, and painted stucco. We repair hairline settlement cracks, patch holes left by old AC brackets or anchors, and sand surfaces smooth ready for seamless paint.',
    executionScope: 'direct',
    executionScopeLabel: 'Performed directly by Boldfix technicians',
    imageUrl: '/src/assets/images/wall_putty_skimming_1797490303670.jpg',
    examples: [
      'Doorknob impact hole and gypsum board patching',
      'Settlement crack routing and flexible filling',
      'Old anchor hole filling after removing TVs or AC units',
      'Skim-coat smoothing and primer preparation',
    ],
    whatsIncluded: [
      'Loose plaster removal and substrate stabilization',
      'Multi-stage filler application and fine sanding',
      'Dust containment during sanding',
    ],
    typicalProblems: [
      'Crumbling anchor holes in hollow brick walls',
      'Visible hairline cracks above door frames',
      'Dents in gypsum partitions from furniture moves',
    ],
    processSteps: [
      { title: 'Send wall photos', detail: 'Close-up and wide shot of the damaged wall.' },
      { title: 'Repair plan', detail: 'We confirm curing stages and whether touch-up painting is included.' },
      { title: 'Patch & blend', detail: 'Smooth surface restored cleanly.' },
    ],
    relatedSlugs: ['painting-finishing', 'tv-mounting-shelving', 'general-maintenance'],
    faqs: [
      {
        question: 'Do you repair structural foundation cracks?',
        answer:
          'We repair cosmetic plaster and gypsum wall damage directly. If a crack suggests structural movement, we advise consulting a structural engineer first.',
      },
    ],
  },
  {
    id: 8,
    slug: 'tv-mounting-shelving',
    title: 'TV Mounting & Shelving',
    amharicTitle: 'ቲቪ እና መደርደሪያ መስቀል',
    shortDescription:
      'Heavy-duty masonry and partition TV mounting, cable concealment channels, floating shelves, mirrors, and gallery walls.',
    fullDescription:
      'Mount screens, artwork, and shelving level on the first try. We use deep masonry anchors for concrete and hollow block walls, conceal messy HDMI and power cords neatly, and space gallery frames with precision.',
    executionScope: 'direct',
    executionScopeLabel: 'Performed directly by Boldfix technicians',
    imageUrl: '/src/assets/images/tv_mounting_finished_1797490301860.jpg',
    examples: [
      'Fixed, tilt, and full-motion TV bracket mounting',
      'Paintable cord-concealment raceways',
      'Heavy mirror and framed artwork hanging',
      'Floating oak shelves and kitchen spice racks',
      'Soundbar mounting beneath wall screens',
    ],
    whatsIncluded: [
      'Wall substrate check (concrete, hollow brick, or gypsum)',
      'Laser-leveled layout with customer height confirmation',
      'Load-rated anchors and tidy cable management',
    ],
    typicalProblems: [
      'Uncertain how to mount a 65-inch TV safely on hollow block walls',
      'Crooked picture frames or shelves sagging under book weight',
      'Tangled cables hanging beneath wall-mounted screens',
    ],
    processSteps: [
      { title: 'Share TV size & wall type', detail: 'Let us know screen size and whether you already have a bracket.' },
      { title: 'Height & placement check', detail: 'Confirm viewing height and outlet position on site.' },
      { title: 'Level mount & tidy cords', detail: 'Securely anchored and tested before sign-off.' },
    ],
    relatedSlugs: ['electrical', 'wall-repairs-drywall', 'furniture-assembly'],
    faqs: [
      {
        question: 'Do I need to supply the TV wall bracket?',
        answer:
          'You can use your own VESA-compatible bracket or request that we include a heavy-duty bracket option in your quotation.',
      },
    ],
  },
  {
    id: 9,
    slug: 'kitchen-bathroom',
    title: 'Kitchen & Bathroom Maintenance',
    amharicTitle: 'የማዕድ ቤት እና የመታጠቢያ ቤት ጥገና',
    shortDescription:
      'Silicone resealing, grout touch-ups, shower enclosures, vanity hinges, exhaust fans, and drainage maintenance.',
    fullDescription:
      'Keep the highest-traffic rooms in your home fresh, dry, and hygienic. Boldfix handles bathroom resealing, cabinet alignment, towel rail mounting, shower door rollers, and kitchen sink fittings.',
    executionScope: 'direct',
    executionScopeLabel: 'Performed directly by Boldfix technicians',
    imageUrl: '/src/assets/images/boldfix_kitchen_hood_enhanced_1797455523829.jpg',
    examples: [
      'Mold-resistant silicone resealing around tubs and sinks',
      'Shower glass door rollers and magnetic strip replacement',
      'Vanity mirror, towel bar, and soap dispenser mounting',
      'Grout repair in shower corners',
      'Kitchen hood filter and exhaust fan upkeep',
    ],
    whatsIncluded: [
      'Complete removal of old peeling silicone before resealing',
      'Masonry-safe tile drilling without cracking ceramic tiles',
      'Watertight check on joints and seals',
    ],
    typicalProblems: [
      'Blackened or peeling silicone causing water to seep behind vanities',
      'Loose towel bars pulling out of tiled bathroom walls',
      'Glass shower doors scraping or leaking at the threshold',
    ],
    processSteps: [
      { title: 'Select kitchen or bath tasks', detail: 'Bundle multiple small bathroom and kitchen fixes in one visit.' },
      { title: 'Inspect moisture areas', detail: 'Identify seals, hinges, or fixtures needing attention.' },
      { title: 'Clean finish', detail: 'Crisp silicone lines, tight fittings, and clear curing instructions.' },
    ],
    relatedSlugs: ['plumbing', 'painting-finishing', 'carpentry-woodwork'],
    faqs: [
      {
        question: 'Can you drill into porcelain tiles without cracking them?',
        answer:
          'Yes. Our technicians use diamond-tipped tile bits and low-speed cooling techniques to mount accessories cleanly.',
      },
    ],
  },
  {
    id: 10,
    slug: 'general-maintenance',
    title: 'General Home Maintenance',
    amharicTitle: 'አጠቃላይ የቤት ጥገና',
    shortDescription:
      'Your catch-all home to-do list—squeaky hinges, loose handles, weather seals, caulking, and seasonal tidy-ups.',
    fullDescription:
      'Every home builds a list of small annoyances that don’t justify calling five different tradespeople. Boldfix clears your entire multi-room list in one organized visit with transparent tracking.',
    executionScope: 'direct',
    executionScopeLabel: 'Performed directly by Boldfix technicians',
    imageUrl: '/src/assets/images/framed_art_4x3.jpg',
    examples: [
      'Multi-room hardware tightening and hinge lubrication',
      'Exterior gate latch and intercom mounting',
      'Balcony railing bolt tightening and touch-ups',
      'Smoke/CO battery replacement and detector mounting',
      'Move-in punch list clearance',
    ],
    whatsIncluded: [
      'Structured multi-task checklist completed in priority order',
      'Standard fasteners and basic consumables carried on site',
      'Clear log of completed items in your customer portal',
    ],
    typicalProblems: [
      'Ten small unfinished repairs piling up across bedrooms, kitchen, and veranda',
      'Recently purchased or rented apartment needing a full move-in readiness sweep',
    ],
    processSteps: [
      { title: 'Share your running list', detail: 'Add multiple tasks at once in our booking flow or portal.' },
      { title: 'Prioritize together', detail: 'We estimate visit duration and share an upfront plan.' },
      { title: 'Knock out the list', detail: 'One skilled technician resolves items systematically.' },
    ],
    relatedSlugs: ['preventive-maintenance', 'doors-windows', 'furniture-assembly'],
    faqs: [
      {
        question: 'Can I combine plumbing, electrical, and carpentry tasks in one booking?',
        answer:
          'Yes! That is one of Boldfix’s core strengths—select multiple categories in Step 2 of the booking funnel.',
      },
    ],
  },
  {
    id: 11,
    slug: 'smart-home',
    title: 'Smart Home Installation',
    amharicTitle: 'ዘመናዊ የቤት መሳሪያ ገጠማ',
    shortDescription:
      'Video doorbells, indoor/outdoor security cameras, smart locks, mesh Wi-Fi wall mounts, and smart switches.',
    fullDescription:
      'Modernize your Addis Ababa home with cleanly installed connected devices. We mount outdoor cameras cleanly, configure smart doorbells, install smart switches with neutral-wire checks, and neatly route mesh Wi-Fi nodes.',
    executionScope: 'direct',
    executionScopeLabel: 'Performed directly by Boldfix (enterprise networks via specialist partners)',
    imageUrl: '/src/assets/images/boldfix_smartlock_enhanced_1797455524167.jpg',
    examples: [
      'Smart video doorbell and chime setup',
      'Outdoor Wi-Fi security camera mounting',
      'Mesh Wi-Fi router bracket installation for thick concrete walls',
      'Smart Wi-Fi light switches and motion sensors',
      'Digital keypad door lock installation',
    ],
    whatsIncluded: [
      'Signal & power availability check at mounting spots',
      'Neat masonry mounting and weatherproof sealing outdoors',
      'Walkthrough of basic device app pairing on site',
    ],
    typicalProblems: [
      'Concrete walls blocking Wi-Fi between floors in multi-story villas',
      'Security cameras bought abroad sitting unused without clean mounting',
    ],
    processSteps: [
      { title: 'Share device models', detail: 'Tell us which cameras, locks, or routers you want installed.' },
      { title: 'Wiring & wall check', detail: 'We confirm power supply and wall compatibility.' },
      { title: 'Mount & test', detail: 'Devices positioned, powered, and connected cleanly.' },
    ],
    relatedSlugs: ['electrical', 'doors-windows', 'tv-mounting-shelving'],
    faqs: [
      {
        question: 'Do smart switches work with Ethiopian 220V wiring?',
        answer:
          'We verify voltage rating and whether a neutral wire exists in your switch box before installation.',
      },
    ],
  },
  {
    id: 12,
    slug: 'property-improvement',
    title: 'Property Improvement Projects',
    amharicTitle: 'የቤት ማሻሻያ ፕሮጀክቶች',
    shortDescription:
      'Home office conversions, reading nooks, wardrobe room upgrades, veranda lighting, and multi-day refresh projects.',
    fullDescription:
      'Beyond quick fixes, Boldfix coordinates multi-trade residential upgrades—from transforming a spare room into a quiet home office to refreshing guest bathrooms and outdoor veranda seating areas.',
    executionScope: 'partner_coordinated',
    executionScopeLabel: 'Managed by Boldfix with specialist trade partners where required',
    imageUrl: '/src/assets/images/fluted_wall_finished_1797489593513.jpg',
    examples: [
      'Home office built-in desk, lighting, and cable routing',
      'Veranda shade, outdoor lighting, and seating refresh',
      'Full apartment repaint and fixture modernization before move-in',
      'Guest bathroom hardware, mirror, and lighting overhaul',
    ],
    whatsIncluded: [
      'On-site scoping assessment and itemized ETB project quotation',
      'Single Boldfix point of contact coordinating carpenters, painters, and electricians',
      'Milestone tracking and photo updates inside your customer portal',
    ],
    typicalProblems: [
      'Wanting to modernize an older residence without managing five uncoordinated subcontractors',
      'Preparing a property for family move-in or diaspora homecoming',
    ],
    processSteps: [
      { title: 'Book a site assessment', detail: 'Walk through the space and your goals with our project coordinator.' },
      { title: 'Approve itemized scope', detail: 'Review transparent ETB timeline, phases, and material allowances.' },
      { title: 'Coordinated delivery', detail: 'Supervised execution until final walkthrough sign-off.' },
    ],
    relatedSlugs: ['painting-finishing', 'carpentry-woodwork', 'commercial-maintenance'],
    faqs: [
      {
        question: 'Can diaspora homeowners coordinate improvements for family homes in Addis Ababa?',
        answer:
          'Yes. You can approve quotations, track progress, upload instructions, and settle verified invoices through the customer portal and WhatsApp.',
      },
    ],
  },
  {
    id: 13,
    slug: 'preventive-maintenance',
    title: 'Preventive Maintenance',
    amharicTitle: 'ቅድመ-መከላከያ ጥገና',
    shortDescription:
      'Pre-Kiremt roof & gutter checks, water tank valve inspections, door seal tune-ups, and semi-annual home checklists.',
    fullDescription:
      'Prevent costly water damage and sudden breakdowns before they happen. Boldfix’s preventive checklists prepare your home for Addis Ababa’s rainy Kiremt season and keep plumbing, electrical, and carpentry hardware working smoothly year-round.',
    executionScope: 'direct',
    executionScopeLabel: 'Performed directly by Boldfix technicians',
    imageUrl: '/src/assets/images/boldfix_solar_electrical_enhanced_1797455525828.jpg',
    examples: [
      'Pre-rainy-season gutter clearing and window seal inspection',
      'Water pump, tank float valve, and filter housing check',
      'Door hinge, lock, and sliding track lubrication',
      'GFCI/breaker trip check and smoke detector testing',
    ],
    whatsIncluded: [
      'Structured multi-point residential inspection checklist',
      'Minor adjustments completed on the spot',
      'Digital condition summary logged in your property history',
    ],
    typicalProblems: [
      'Blocked balcony or roof drains overflowing during heavy July/August rains',
      'Small undetected under-sink drips warping kitchen cabinetry over months',
    ],
    processSteps: [
      { title: 'Schedule seasonal check', detail: 'Ideal before Kiremt or as part of a Home Care plan.' },
      { title: 'Room-by-room inspection', detail: 'Technician evaluates plumbing, doors, seals, and fixtures.' },
      { title: 'Preventive report', detail: 'Receive clear notes and optional follow-up quotes.' },
    ],
    relatedSlugs: ['general-maintenance', 'plumbing', 'doors-windows'],
    faqs: [
      {
        question: 'Is preventive maintenance included in Home Care memberships?',
        answer:
          'Yes, scheduled preventive inspections can be included depending on the membership tier configured for your home.',
      },
    ],
  },
  {
    id: 14,
    slug: 'commercial-maintenance',
    title: 'Commercial & Office Maintenance',
    amharicTitle: 'የንግድ እና ቢሮ ጥገና',
    shortDescription:
      'Reliable facility upkeep for Addis Ababa offices, clinics, cafes, diplomatic residences, and boutique properties.',
    fullDescription:
      'Keep your workspace presentable, safe, and uninterrupted. Boldfix supports offices, NGOs, clinics, and hospitality spaces with scheduled maintenance, lighting updates, furniture repairs, and documented invoicing.',
    executionScope: 'partner_coordinated',
    executionScopeLabel: 'Direct handyman upkeep + licensed partner coordination for specialized systems',
    imageUrl: '/src/assets/images/mercy_corps_paint_1797489564737.jpg',
    examples: [
      'Workstation assembly, monitor arms, and cable routing',
      'Office door closers, access locks, and glass partitions',
      'Restroom fixture maintenance and lighting replacements',
      'Scheduled monthly facility walkthroughs with formal ETB invoicing',
    ],
    whatsIncluded: [
      'Dedicated business coordinator and documented work orders',
      'Formal quotations and verifiable ETB invoices',
      'Off-hours scheduling options where arranged in advance',
    ],
    typicalProblems: [
      'Small office repairs distracting staff or waiting weeks for unreliable freelancers',
      'Need for proper receipts, quotations, and organized maintenance records for accounting',
    ],
    processSteps: [
      { title: 'Request facility walkthrough', detail: 'Tell us your property size and operational hours.' },
      { title: 'Custom maintenance schedule', detail: 'Choose on-demand calls or recurring monthly support.' },
      { title: 'Documented execution', detail: 'Clear job logs and invoice history in your portal.' },
    ],
    relatedSlugs: ['property-improvement', 'electrical', 'general-maintenance'],
    faqs: [
      {
        question: 'Do you provide formal ETB quotations and invoices for organizations?',
        answer:
          'Yes. Quotations, payment reference tracking, and invoices are available directly in the portal.',
      },
    ],
  },
];

export const MARQUEE_TASKS = [
  'Fix leaking kitchen mixer',
  'Mount 65" TV cleanly',
  'Plane sticking wooden door',
  'Reseal shower silicone',
  'Assemble flat-pack wardrobe',
  'Install voltage protector',
  'Patch & paint hallway scuffs',
  'Hang blackout curtain rods',
  'Adjust rooftop tank float valve',
  'Install smart video doorbell',
  'Build custom reading shelves',
  'Clear pre-Kiremt balcony drains',
];
