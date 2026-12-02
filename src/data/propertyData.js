// Central property configuration & local content for Silverline Falls — Poondi, Kodaikanal.
export const PROPERTY = {
  name: "Silverline Falls",
  tagline: "Ecofarmstay · Tent Camping, Mudhouse & Stonehouse",
  location: "Poondi, Kodaikanal, Tamil Nadu",
  shortAddress: "Silverline Falls Ecofarmstay, Poondi, Kodaikanal, Tamil Nadu 624103",
  whatsappNumber: "919539459052",
  displayPhone: "+91 95394 59052",
  instagramHandle: "@tentstay_poondi_kodaikanal",
  instagramUrl: "https://www.instagram.com/tentstay_poondi_kodaikanal/",
};

export function buildWhatsAppUrl({
  accommodation = "",
  customText = "",
} = {}) {
  let body = customText;
  if (!body) {
    body = accommodation
      ? `Hello! I would like to book the ${accommodation} at Silverline Falls Ecofarmstay in Poondi, Kodaikanal.`
      : `Hello! I would like to book my Ecofarmstay at Silverline Falls in Poondi, Kodaikanal (Tent Stay / Mudhouse / Stonehouse).`;
  }
  return `https://wa.me/${PROPERTY.whatsappNumber}?text=${encodeURIComponent(body)}`;
}

export const ACCOMMODATIONS = [
  {
    id: "tent-stay",
    name: "Tent Stay",
    category: "Ecofarmstay · #TentCamping",
    description:
      "Wake up inside drifting mountain mist surrounded by lush forest, terrace farming, and the sound of nearby waterfalls. Cozy weatherproof tents pitched on scenic hillside terraces.",
    capacity: "2 – 4 Guests per Tent",
    area: "Terrace Camp Deck",
    orientation: "Forest & Valley Mist View",
    image: "/images/poondi-06.jpg",
    amenities: [
      "Weatherproof alpine & dome tents",
      "Warm sleeping bags & mattresses",
      "Surrounded by forest & terrace farms",
      "Evening campfire access",
      "Home-cooked farm meals on request",
      "Shared clean washroom facilities",
    ],
  },
  {
    id: "mudhouse",
    name: "Mudhouse",
    category: "Traditional Earthy Ecofarmstay",
    description:
      "Handcrafted with natural earth and timber in the heart of Poondi's terraced farmlands. Naturally insulated against the crisp Kodaikanal chill for a grounded, rustic stay.",
    capacity: "2 – 4 Guests",
    area: "420 sq. ft.",
    orientation: "Terrace Farming & Mist Line",
    image: "/images/poondi-13.jpg",
    amenities: [
      "Natural earthen & timber walls",
      "Cozy bedding with warm blankets",
      "Direct terrace farm views",
      "Hot water facility",
      "Morning tea & farm-fresh food on request",
      "Quiet veranda sit-out",
    ],
  },
  {
    id: "stonehouse",
    name: "Stonehouse",
    category: "Hillside Stone Cottage",
    description:
      "Built from local mountain stone along the green slopes of Poondi, offering panoramic views of the valley, distant cascades, and peaceful village trails.",
    capacity: "2 – 6 Guests",
    area: "540 sq. ft.",
    orientation: "Waterfall & Valley Ridge",
    image: "/images/poondi-05.jpg",
    amenities: [
      "Traditional hand-laid stone walls",
      "Spacious family-friendly interior",
      "Hot water facility",
      "Campfire & stargazing lawn",
      "Home-style meals on request",
      "Easy access to waterfall trails",
    ],
  },
];

export const EXPERIENCES = [
  {
    id: "tent-camping",
    title: "Tent Camping in the Mist",
    subtitle: "#tentcamping · Poondi Hills",
    description:
      "Pitch up beneath drifting clouds and starlit skies on our quiet hillside terraces, with cool mountain air and zero city noise.",
    image: "/images/poondi-14.jpg",
  },
  {
    id: "waterfalls-streams",
    title: "Waterfalls & Mountain Streams",
    subtitle: "Cascades around the farmstay",
    description:
      "Follow lush green paths to crystal-clear mountain streams and roaring seasonal falls tucked inside Poondi's forested valleys.",
    image: "/images/poondi-12.jpg",
  },
  {
    id: "terrace-farming",
    title: "Terrace Farming Walks",
    subtitle: "Living highland agriculture",
    description:
      "Stroll through emerald step-farms growing garlic, carrots, and mountain greens right beside the ecofarmstay.",
    image: "/images/poondi-10.jpg",
  },
  {
    id: "forest-trails",
    title: "Forest & Shola Ridge Trails",
    subtitle: "Eucalyptus & wildflower paths",
    description:
      "Wander along quiet ridge footpaths framed by wildflowers, tall eucalyptus trees, and sweeping views of the Western Ghats.",
    image: "/images/poondi-01.jpg",
  },
  {
    id: "poondi-lake-mornings",
    title: "Poondi Lake & Village Horizons",
    subtitle: "Golden hour in Poondi",
    description:
      "Catch mirror-still reflections at Poondi's lakeside roads and watch golden morning light spill across the surrounding peaks.",
    image: "/images/poondi-08.jpg",
  },
  {
    id: "waterfall-pools",
    title: "Hidden Valley Cascades",
    subtitle: "Unspoiled nature photography",
    description:
      "Discover tranquil emerald pools and rocky cascades surrounded by untouched montane greenery.",
    image: "/images/poondi-11.jpg",
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    src: "/images/poondi-13.jpg",
    title: "Misty Terrace Farms of Poondi",
    category: "Terraces",
  },
  {
    id: 2,
    src: "/images/poondi-06.jpg",
    title: "Tent Camping Above the Valley Mist",
    category: "Stays",
  },
  {
    id: 3,
    src: "/images/poondi-12.jpg",
    title: "Cascading Falls & Green Terraces",
    category: "Falls",
  },
  {
    id: 4,
    src: "/images/poondi-05.jpg",
    title: "Stonehouse Amidst the Hills",
    category: "Stays",
  },
  {
    id: 5,
    src: "/images/poondi-14.jpg",
    title: "Terrace Tent Camping — Escape From Noise",
    category: "Stays",
  },
  {
    id: 6,
    src: "/images/poondi-11.jpg",
    title: "Magical Poondi Waterfall Pool",
    category: "Falls",
  },
  {
    id: 7,
    src: "/images/poondi-02.jpg",
    title: "Misty Mountain Stream",
    category: "Falls",
  },
  {
    id: 8,
    src: "/images/poondi-15.jpg",
    title: "Ridge Footpath & Farmstay Cottage",
    category: "Stays",
  },
  {
    id: 9,
    src: "/images/poondi-10.jpg",
    title: "Sunlit Step Farming Slopes",
    category: "Terraces",
  },
  {
    id: 10,
    src: "/images/poondi-01.jpg",
    title: "Wildflower Ridge & Eucalyptus Canopy",
    category: "Trails",
  },
  {
    id: 11,
    src: "/images/poondi-04.jpg",
    title: "Forested Valley & Hidden Cascade",
    category: "Trails",
  },
  {
    id: 12,
    src: "/images/poondi-08.jpg",
    title: "Poondi Lakeside Morning",
    category: "Trails",
  },
  {
    id: 13,
    src: "/images/poondi-03.jpg",
    title: "Clouds Drifting Over Terrace Pastures",
    category: "Terraces",
  },
  {
    id: 14,
    src: "/images/poondi-07.jpg",
    title: "Twilight Over Poondi Terraces",
    category: "Terraces",
  },
  {
    id: 15,
    src: "/images/poondi-09.jpg",
    title: "Highland Escarpment & Forest Ridge",
    category: "Trails",
  },
];

export const ATTRACTIONS = [
  {
    name: "Poondi Lake & Village",
    time: "8 mins",
    summary: "Calm high-altitude waters framed by pine slopes and terraced farms.",
    image: "/images/poondi-08.jpg",
  },
  {
    name: "Poondi Waterfalls & Streams",
    time: "5 mins",
    summary: "Scenic mountain cascades and cool forest streams right near the farmstay.",
    image: "/images/poondi-11.jpg",
  },
  {
    name: "Terrace Farming Slopes",
    time: "On-site",
    summary: "Lush step-cultivated hills surrounding the tent camp, mudhouse, and stonehouse.",
    image: "/images/poondi-10.jpg",
  },
  {
    name: "Kukkal & Mannavanur Belt",
    time: "25 mins",
    summary: "Pristine shola forests, caves, and expansive green highland meadows.",
    image: "/images/poondi-04.jpg",
  },
];

export const STAY_STANDARDS = [
  {
    code: "01",
    title: "Direct WhatsApp Booking",
    detail:
      "Message us directly on WhatsApp (+91 95394 59052) to book your Tent Stay, Mudhouse, or Stonehouse with zero middlemen.",
  },
  {
    code: "02",
    title: "Forest, Farms & Falls",
    detail:
      "Surrounded by dense forest, living terrace farming, and natural waterfalls in Poondi's quiet green belt.",
  },
  {
    code: "03",
    title: "Authentic Ecofarmstay",
    detail:
      "Choose between stargazing tent camping, earthy mudhouses, or classic stonehouses with warm local hospitality.",
  },
];
