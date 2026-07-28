/* Vineyard demo data — sample listings are illustrative; project copy adapted
   from vineyard-re.com's own published project descriptions. */

const IMG = "assets/img/";

const LISTINGS = [
  {
    id: "palm-signature-villa",
    title: "Signature Frond Villa, tip position with private beach",
    community: "Palm Jumeirah",
    type: "Villa",
    intent: "sale",
    price: 38500000,
    beds: 6, baths: 7, sqft: 12208,
    tag: "Exclusive",
    images: ["villa-pool-1.jpg", "int-living-1.jpg", "int-bedroom-1.jpg", "int-bath-1.jpg", "beach-sunset.jpg"],
    blurb: "A fully upgraded Signature villa on a high-numbered frond, with 90 feet of private beach, skyline views across the Marina, and a temperature-controlled pool.",
    features: ["Private beach", "Skyline view", "Upgraded interiors", "Temperature-controlled pool", "Maid + driver rooms", "Smart home"]
  },
  {
    id: "downtown-sky-penthouse",
    title: "Sky Collection penthouse facing Burj Khalifa",
    community: "Downtown Dubai",
    type: "Penthouse",
    intent: "sale",
    price: 27900000,
    beds: 4, baths: 5, sqft: 6980,
    tag: "Penthouse",
    images: ["int-living-3.jpg", "downtown-burj.jpg", "int-kitchen.jpg", "int-bath-2.jpg"],
    blurb: "Full-floor penthouse with a 270° wraparound terrace, direct Burj Khalifa and fountain views, private elevator lobby and five-star hotel services below.",
    features: ["Full floor", "Private elevator", "Fountain view", "Hotel services", "4 parking bays"]
  },
  {
    id: "emirates-hills-mansion",
    title: "Contemporary mansion on the Montgomerie fairway",
    community: "Emirates Hills",
    type: "Villa",
    intent: "sale",
    price: 55000000,
    beds: 7, baths: 9, sqft: 21500,
    tag: "Trophy Asset",
    images: ["villa-white-pool.jpg", "int-dining.jpg", "int-living-5.jpg", "int-bath-2.jpg"],
    blurb: "A newly built contemporary estate on one of Emirates Hills' largest golf-facing plots — double-height reception, cinema, spa floor and a 25-metre lap pool.",
    features: ["Golf course plot", "Cinema", "Spa + gym floor", "25m lap pool", "Show kitchen + prep kitchen"]
  },
  {
    id: "bluewaters-penthouse",
    title: "Duplex penthouse with Ain Dubai and open sea views",
    community: "Bluewaters Island",
    type: "Penthouse",
    intent: "sale",
    price: 24000000,
    beds: 3, baths: 4, sqft: 4820,
    tag: "Sea View",
    images: ["int-living-2.jpg", "burj-beach.jpg", "int-bedroom-2.jpg"],
    blurb: "Rare duplex on Bluewaters with uninterrupted sea views, a double-height living room and one of the island's largest terraces.",
    features: ["Duplex", "Double-height living", "Sea view", "Beach access", "Vacant on transfer"]
  },
  {
    id: "hills-estate-villa",
    title: "Park-backing family villa in Dubai Hills Estate",
    community: "Dubai Hills Estate",
    type: "Villa",
    intent: "sale",
    price: 12800000,
    beds: 5, baths: 6, sqft: 7650,
    tag: "Family",
    images: ["villa-exterior.jpg", "int-living-4.jpg", "int-kitchen.jpg"],
    blurb: "Sienna-type villa backing directly onto the park, walking distance to Dubai Hills Mall, with a landscaped garden and private pool.",
    features: ["Park backing", "Private pool", "Landscaped garden", "Near Kings' School", "Type B1"]
  },
  {
    id: "al-barari-villa",
    title: "Botanical-garden villa amid Al Barari greenery",
    community: "Al Barari",
    type: "Villa",
    intent: "sale",
    price: 19500000,
    beds: 6, baths: 7, sqft: 14200,
    tag: "Green Living",
    images: ["villa-dark.jpg", "int-living-1.jpg", "int-bath-1.jpg"],
    blurb: "Set within Dubai's greenest community, this Bromellia villa is wrapped in mature landscaping with streams, a naturally shaded terrace and resort-style pool.",
    features: ["60% green plot", "Mature landscaping", "Resort pool", "Private majlis", "Quiet cul-de-sac"]
  },
  {
    id: "jge-fairway-villa",
    title: "Fairway-view villa, Jumeirah Golf Estates",
    community: "Jumeirah Golf Estates",
    type: "Villa",
    intent: "sale",
    price: 9750000,
    beds: 4, baths: 5, sqft: 6100,
    tag: "Golf",
    images: ["villa-dusk.jpg", "int-living-5.jpg", "int-bedroom-1.jpg"],
    blurb: "Sunset-facing villa overlooking the Earth course, with an entertainer's terrace, heated pool and full golf-club membership transfer.",
    features: ["Earth course view", "Heated pool", "Club membership", "West-facing terrace"]
  },
  {
    id: "creek-harbour-2br",
    title: "Two-bedroom with Creek Tower district views",
    community: "Dubai Creek Harbour",
    type: "Apartment",
    intent: "sale",
    price: 2950000,
    beds: 2, baths: 2, sqft: 1230,
    tag: "Waterfront",
    images: ["int-living-5.jpg", "hero-skyline.jpg", "int-bedroom-2.jpg"],
    blurb: "High-floor corner unit in Creek Beach district — full skyline panorama, chevron parquet upgrade and two balconies.",
    features: ["Corner unit", "High floor", "Two balconies", "Beach access", "Handover complete"]
  },
  {
    id: "business-bay-1br",
    title: "Canal-view one-bedroom, Business Bay",
    community: "Business Bay",
    type: "Apartment",
    intent: "sale",
    price: 1650000,
    beds: 1, baths: 1, sqft: 780,
    tag: "Investor Pick",
    images: ["int-bedroom-2.jpg", "int-apartment.jpg"],
    blurb: "Tenanted at 8.1% gross yield until Q2 2027 — a turn-key investment on the canal walk with branded building management.",
    features: ["8.1% gross yield", "Tenanted", "Canal view", "Branded management"]
  },
  {
    id: "marina-quays-2br",
    title: "Marina Quays two-bedroom over the water",
    community: "Dubai Marina",
    type: "Apartment",
    intent: "rent",
    price: 185000,
    beds: 2, baths: 3, sqft: 1440,
    tag: "Waterfront",
    images: ["int-apartment.jpg", "marina-beach.jpg", "int-bath-1.jpg"],
    blurb: "Directly above the Marina promenade with floor-to-ceiling water views, chiller-free, one month free on two-cheque terms.",
    features: ["Chiller free", "1 month free", "Marina view", "2 cheques accepted"]
  },
  {
    id: "city-walk-1br",
    title: "Designer one-bedroom in City Walk",
    community: "City Walk",
    type: "Apartment",
    intent: "rent",
    price: 140000,
    beds: 1, baths: 2, sqft: 890,
    tag: "Furnished",
    images: ["int-apartment-2.jpg", "int-kitchen.jpg"],
    blurb: "Fully furnished by the developer's design studio, steps from the boulevard retail — available immediately, flexible cheques.",
    features: ["Fully furnished", "Boulevard access", "Flexible cheques", "Available now"]
  },
  {
    id: "jbr-3br-sea",
    title: "Sea-facing three-bedroom on JBR beachfront",
    community: "Jumeirah Beach Residence",
    type: "Apartment",
    intent: "rent",
    price: 260000,
    beds: 3, baths: 4, sqft: 1980,
    tag: "Beachfront",
    images: ["palm-beach.jpg", "int-living-4.jpg", "int-bedroom-1.jpg"],
    blurb: "Front-line beach living with full sea views from every room, upgraded kitchen, and direct promenade access below the tower.",
    features: ["Full sea view", "Beach access", "Upgraded kitchen", "Family building"]
  }
];

const FEATURED_IDS = ["palm-signature-villa", "downtown-sky-penthouse", "bluewaters-penthouse", "al-barari-villa", "emirates-hills-mansion", "hills-estate-villa"];

/* Off-plan projects — copy adapted from Vineyard's current site */
const PROJECTS = [
  {
    slug: "palm-jebel-ali",
    name: "Palm Jebel Ali",
    developer: "Nakheel",
    location: "Jebel Ali, Dubai",
    priceFrom: 18000000,
    handover: "2028",
    unitTypes: "Beachfront villas · 5–7 BR",
    plan: [20, 60, 20],
    planLabels: ["On booking", "During construction", "On handover"],
    image: "palm-aerial.jpg",
    welcome: "Welcome to Palm Jebel Ali",
    copy: "Twice the size of Palm Jumeirah, Palm Jebel Ali is Dubai's next icon in the making — an archipelago of beachfront villas with private shoreline, 90 kilometres of new coastline and a masterplan built around green boulevards and blue lagoons.",
    copy2: "Coral and Beach Collection villas place every residence directly on the sand, with double-height living spaces, sunset-facing terraces and uninterrupted views of the Arabian Gulf."
  },
  {
    slug: "ghaf-woods",
    name: "Ghaf Woods",
    developer: "Majid Al Futtaim",
    location: "Global Village district, Dubai",
    priceFrom: 1200000,
    handover: "2027",
    unitTypes: "Forest apartments · 1–3 BR",
    plan: [10, 60, 30],
    planLabels: ["On booking", "During construction", "On handover"],
    image: "villa-dark.jpg",
    welcome: "Welcome to Ghaf Woods",
    copy: "Ghaf Woods is Dubai's inaugural forest-living community. Located next to Global Village, this eco-centric development offers a life amid a lush forest setting — more trees than people, over 20 resident bird species, and air that is measurably cleaner.",
    copy2: "Every apartment looks into the canopy. Pedestrian-first design, underground parking and a natural cooling effect keep the community up to 5°C cooler than the surrounding city."
  },
  {
    slug: "haven-by-aldar",
    name: "Haven",
    developer: "Aldar",
    location: "Dubailand, Dubai",
    priceFrom: 2500000,
    handover: "2027",
    unitTypes: "Wellness villas & townhouses · 3–6 BR",
    plan: [10, 55, 35],
    planLabels: ["On booking", "During construction", "On handover"],
    image: "villa-exterior.jpg",
    welcome: "Welcome to Haven by Aldar",
    copy: "Haven by Aldar is a wellness-focused community in Dubailand designed to nurture mind, body and soul. Centred around a majestic treehouse and nestled in greenery, it pairs tranquil spaces with health-oriented amenities that promote holistic well-being.",
    copy2: "Thoughtfully designed villas and townhouses feature open layouts, private gardens and large balconies that encourage indoor-outdoor living — from sunrise yoga to forest walks at dusk."
  },
  {
    slug: "damac-lagoons",
    name: "DAMAC Lagoons",
    developer: "DAMAC",
    location: "Dubailand, Dubai",
    priceFrom: 2100000,
    handover: "2026",
    unitTypes: "Lagoon villas & townhouses · 3–7 BR",
    plan: [20, 40, 40],
    planLabels: ["On booking", "During construction", "On handover"],
    image: "resort-pool.jpg",
    welcome: "Welcome to DAMAC Lagoons",
    copy: "DAMAC Lagoons is a Mediterranean-inspired community that brings the charm of Europe's coastal towns to Dubai. Themed clusters — Venice, Santorini, Morocco — sit around crystal lagoons, sandy beaches and colourful architecture.",
    copy2: "From rooftop terraces to waterfront patios, homes are built for an outdoor-centric lifestyle: sunset by the lagoon, al fresco dinners, and white-sand mornings minutes from your door."
  },
  {
    slug: "damac-islands",
    name: "DAMAC Islands",
    developer: "DAMAC",
    location: "Dubailand, Dubai",
    priceFrom: 2300000,
    handover: "2028",
    unitTypes: "Island villas · 4–7 BR",
    plan: [20, 55, 25],
    planLabels: ["On booking", "During construction", "On handover"],
    image: "palm-beach.jpg",
    welcome: "Welcome to DAMAC Islands",
    copy: "Live the island dream in DAMAC Islands' exquisite villas — private beach access, infinity pools, expansive outdoor terraces and panoramic water views across a tropical-themed masterplan.",
    copy2: "These homes are designed for those who appreciate sophistication, elegance and the soothing rhythm of the water, with wellness amenities woven through every cluster."
  },
  {
    slug: "chelsea-residences-by-damac",
    name: "Chelsea Residences",
    developer: "DAMAC × Chelsea FC",
    location: "Dubai Maritime City",
    priceFrom: 2170000,
    handover: "2029",
    unitTypes: "Sea-facing apartments · 1–3 BR",
    plan: [20, 60, 20],
    planLabels: ["On booking", "During construction", "On handover"],
    image: "beach-sunset.jpg",
    welcome: "Welcome to Chelsea Residences by DAMAC",
    copy: "Experience luxury living with a football twist at Chelsea Residences by DAMAC — the world's first Chelsea FC-branded residences. Modern finishes, floor-to-ceiling glass and panoramic sea views meet a unique blend of sport and sophistication.",
    copy2: "Residents enjoy fitness and recovery amenities designed with the club, from pro-grade training spaces to wellness decks overlooking the Gulf."
  },
  {
    slug: "the-acres",
    name: "The Acres",
    developer: "Meraas",
    location: "Dubailand, Dubai",
    priceFrom: 5090000,
    handover: "2028",
    unitTypes: "Garden villas · 3–5 BR",
    plan: [10, 60, 30],
    planLabels: ["On booking", "During construction", "On handover"],
    image: "villa-pool-2.jpg",
    welcome: "Welcome to The Acres",
    copy: "Discover The Acres' elegant 3 to 5-bedroom villas, each designed with outdoor courtyards and scenic rear gardens that integrate seamlessly with the community's natural landscape.",
    copy2: "Swimmable lagoons, ripe gardens and looping nature trails create a village where light, air and greenery reach every moment of the day."
  },
  {
    slug: "the-oasis",
    name: "The Oasis",
    developer: "Emaar",
    location: "Dubai, near Al Maktoum Airport corridor",
    priceFrom: 8100000,
    handover: "2028",
    unitTypes: "Waterfront mansions · 4–7 BR",
    plan: [10, 70, 20],
    planLabels: ["On booking", "During construction", "On handover"],
    image: "villa-white-pool.jpg",
    welcome: "Welcome to The Oasis",
    copy: "Each villa in The Oasis is an architectural masterpiece — grand open-plan layouts, bespoke interiors and private outdoor spaces with pools, gardens and terraces beside navigable water canals.",
    copy2: "The seamless integration of indoor and outdoor living enhances the sense of freedom and connection to nature across Emaar's most exclusive masterplan to date."
  }
];

const AREAS = [
  { name: "Palm Jumeirah", img: "palm-aerial.jpg", avg: "AED 4,120 / sq.ft", yield: "4.8%", line: "The island address — beachfront villas and branded residences." },
  { name: "Downtown Dubai", img: "downtown-burj.jpg", avg: "AED 2,650 / sq.ft", yield: "5.6%", line: "Burj Khalifa views, fountain-side living, the city's centre of gravity." },
  { name: "Dubai Marina", img: "marina-beach.jpg", avg: "AED 1,890 / sq.ft", yield: "6.4%", line: "Waterfront towers, promenade life, the strongest rental engine." },
  { name: "Emirates Hills", img: "villa-white-pool.jpg", avg: "AED 3,400 / sq.ft", yield: "3.9%", line: "Dubai's Beverly Hills — gated golf estates and trophy mansions." },
  { name: "Dubai Hills Estate", img: "villa-exterior.jpg", avg: "AED 2,150 / sq.ft", yield: "5.9%", line: "The family favourite — parks, schools, and the Hills Mall." },
  { name: "Business Bay", img: "hero-skyline.jpg", avg: "AED 2,050 / sq.ft", yield: "6.8%", line: "Canal-side towers minutes from Downtown — investor territory." },
  { name: "Jumeirah Golf Estates", img: "villa-dusk.jpg", avg: "AED 1,750 / sq.ft", yield: "5.2%", line: "Championship fairways and quiet, green villa communities." },
  { name: "Dubai Creek Harbour", img: "burj-beach.jpg", avg: "AED 2,380 / sq.ft", yield: "6.1%", line: "The next skyline — waterfront district rising across the Creek." }
];

/* FAQs — questions from Vineyard's current site */
const FAQS = [
  {
    q: "How can I buy a property in Dubai as a foreigner?",
    a: "Foreigners can buy freehold property in designated areas of Dubai. We guide you through the entire purchasing process — property selection, legal documentation, due diligence, and ownership transfer with the Dubai Land Department."
  },
  {
    q: "Can international buyers invest in UAE property through Vineyard?",
    a: "Absolutely. We support global clients with remote property bookings, secure cross-border transactions, legal documentation and title registration, as well as visa support where applicable."
  },
  {
    q: "Can I get residency by buying property in the UAE?",
    a: "Yes. Property investment of AED 750,000+ can qualify you for a 2-year residence visa, and AED 2,000,000+ for the 10-year Golden Visa. We handle the eligibility assessment and application end-to-end."
  },
  {
    q: "Is it better to buy off-plan or ready properties in Dubai?",
    a: "It depends on your goals. Off-plan offers lower entry prices, payment plans and capital-growth upside; ready property delivers immediate rental income and occupancy. We model both scenarios for you before you commit."
  },
  {
    q: "How do I know if a property is a good investment?",
    a: "We evaluate every recommendation against transaction data: price per square foot versus community average, achievable rent and gross yield, service charges, developer track record, and exit liquidity. You see the numbers before you decide."
  },
  {
    q: "How can I list my property for sale or rent with Vineyard?",
    a: "Simply contact us at realestate@vineyardholding.com or fill out the form on our website. Our agents will assist with pricing, staging, marketing, and closing."
  },
  {
    q: "Do you offer property management services?",
    a: "Yes — full-service management: tenant sourcing and screening, Ejari registration, rent collection, maintenance coordination and annual reporting, so your asset performs without your time."
  }
];

/* ---- helpers ---- */

function fmtAED(n, intent) {
  const s = "AED " + n.toLocaleString("en-US");
  return intent === "rent" ? s + " / yr" : s;
}

function fmtAEDshort(n) {
  if (n >= 1000000) return "AED " + (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 2).replace(/\.00$/, "") + "M";
  return "AED " + Math.round(n / 1000) + "K";
}

function getListing(id) { return LISTINGS.find(l => l.id === id); }
function getProject(slug) { return PROJECTS.find(p => p.slug === slug); }

function pcardHTML(l) {
  return `
  <a class="pcard rv" href="property.html?id=${l.id}">
    <div class="pcard__media">
      <span class="pcard__tag ${l.intent === "rent" ? "" : "pcard__tag--dark"}">${l.intent === "rent" ? "For Rent" : "For Sale"}</span>
      <img src="${IMG}${l.images[0]}" alt="${l.title}" loading="lazy">
    </div>
    <div class="pcard__body">
      <div class="pcard__price">${fmtAED(l.price, l.intent)}</div>
      <div class="pcard__title">${l.title}</div>
      <div class="pcard__loc">◦ ${l.community} · ${l.type}</div>
      <div class="pcard__specs">
        <span><b>${l.beds}</b> Beds</span>
        <span><b>${l.baths}</b> Baths</span>
        <span><b>${l.sqft.toLocaleString()}</b> sq.ft</span>
      </div>
    </div>
  </a>`;
}

function jcardHTML(p) {
  return `
  <a class="jcard rv" href="project.html?slug=${p.slug}">
    <img src="${IMG}${p.image}" alt="${p.name}" loading="lazy">
    <span class="jcard__go">↗</span>
    <div class="jcard__body">
      <div class="jcard__dev">${p.developer}</div>
      <div class="jcard__name">${p.name}</div>
      <div class="jcard__meta"><span>From ${fmtAEDshort(p.priceFrom)}</span><span>Handover ${p.handover}</span></div>
    </div>
  </a>`;
}
