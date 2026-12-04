// Static reference data shared by the seed script and the UI.

export const PALETTE = {
  oxblood: { hex: "#5b1a1a", name: "Oxblood", ink: "#f5efe4" },
  charcoal: { hex: "#1f1b17", name: "Charcoal", ink: "#f5efe4" },
  forest: { hex: "#2f4a2a", name: "Forest", ink: "#f5efe4" },
  navy: { hex: "#1a2847", name: "Navy", ink: "#f5efe4" },
  mustard: { hex: "#e6a934", name: "Mustard", ink: "#1f1b17" },
  cream: { hex: "#efe6d4", name: "Cream", ink: "#1f1b17" },
  plum: { hex: "#4a1f45", name: "Plum", ink: "#f5efe4" },
  crimson: { hex: "#b3302a", name: "Crimson", ink: "#f5efe4" },
  sky: { hex: "#7fa6c9", name: "Sky", ink: "#1f1b17" },
  heather: { hex: "#9a958d", name: "Heather Grey", ink: "#1f1b17" },
} as const;

export type ColorKey = keyof typeof PALETTE;

export function colorOf(key: string) {
  return PALETTE[key as ColorKey] ?? PALETTE.charcoal;
}

export const CATEGORIES = [
  { slug: "hoodies", name: "Hoodies", blurb: "Heavyweight fleece, embroidered crests." },
  { slug: "t-shirts", name: "T-Shirts", blurb: "240gsm cotton that survives every wash." },
  { slug: "headwear", name: "Headwear", blurb: "Snapbacks and bucket hats." },
  { slug: "jackets", name: "Jackets", blurb: "Letterman classics with chenille patches." },
  { slug: "accessories", name: "Accessories", blurb: "Totes for lecture notes and market runs." },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export type ArtTemplate = "hoodie" | "tee" | "cap" | "bucket" | "jacket" | "tote";

export const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "One Size"];

export type SchoolSeed = {
  slug: string;
  name: string;
  short: string;
  city: string;
  state: string;
  tier: "university" | "high_school";
  primary: ColorKey;
  secondary: ColorKey;
  founded: number;
};

export const SCHOOLS: SchoolSeed[] = [
  { slug: "unilag", name: "University of Lagos", short: "UNILAG", city: "Akoka", state: "Lagos", tier: "university", primary: "oxblood", secondary: "mustard", founded: 1962 },
  { slug: "ui", name: "University of Ibadan", short: "UI", city: "Ibadan", state: "Oyo", tier: "university", primary: "forest", secondary: "mustard", founded: 1948 },
  { slug: "oau", name: "Obafemi Awolowo University", short: "OAU", city: "Ile-Ife", state: "Osun", tier: "university", primary: "mustard", secondary: "navy", founded: 1962 },
  { slug: "unn", name: "University of Nigeria, Nsukka", short: "UNN", city: "Nsukka", state: "Enugu", tier: "university", primary: "navy", secondary: "mustard", founded: 1955 },
  { slug: "abu", name: "Ahmadu Bello University", short: "ABU", city: "Zaria", state: "Kaduna", tier: "university", primary: "plum", secondary: "cream", founded: 1962 },
  { slug: "covenant", name: "Covenant University", short: "CU", city: "Ota", state: "Ogun", tier: "university", primary: "charcoal", secondary: "crimson", founded: 2002 },
  { slug: "uniben", name: "University of Benin", short: "UNIBEN", city: "Benin City", state: "Edo", tier: "university", primary: "crimson", secondary: "cream", founded: 1970 },
  { slug: "unilorin", name: "University of Ilorin", short: "UNILORIN", city: "Ilorin", state: "Kwara", tier: "university", primary: "forest", secondary: "cream", founded: 1975 },
  { slug: "uniport", name: "University of Port Harcourt", short: "UNIPORT", city: "Port Harcourt", state: "Rivers", tier: "university", primary: "oxblood", secondary: "sky", founded: 1975 },
  { slug: "lasu", name: "Lagos State University", short: "LASU", city: "Ojo", state: "Lagos", tier: "university", primary: "navy", secondary: "crimson", founded: 1983 },
  { slug: "babcock", name: "Babcock University", short: "BU", city: "Ilishan-Remo", state: "Ogun", tier: "university", primary: "forest", secondary: "mustard", founded: 1959 },
  { slug: "pau", name: "Pan-Atlantic University", short: "PAU", city: "Ibeju-Lekki", state: "Lagos", tier: "university", primary: "charcoal", secondary: "sky", founded: 2002 },
  { slug: "futa", name: "Federal University of Technology, Akure", short: "FUTA", city: "Akure", state: "Ondo", tier: "university", primary: "mustard", secondary: "forest", founded: 1981 },
  { slug: "buk", name: "Bayero University Kano", short: "BUK", city: "Kano", state: "Kano", tier: "university", primary: "forest", secondary: "cream", founded: 1977 },
  { slug: "unijos", name: "University of Jos", short: "UNIJOS", city: "Jos", state: "Plateau", tier: "university", primary: "plum", secondary: "mustard", founded: 1975 },
  { slug: "unical", name: "University of Calabar", short: "UNICAL", city: "Calabar", state: "Cross River", tier: "university", primary: "crimson", secondary: "navy", founded: 1975 },
  { slug: "landmark", name: "Landmark University", short: "LMU", city: "Omu-Aran", state: "Kwara", tier: "university", primary: "navy", secondary: "mustard", founded: 2011 },
  { slug: "aun", name: "American University of Nigeria", short: "AUN", city: "Yola", state: "Adamawa", tier: "university", primary: "oxblood", secondary: "cream", founded: 2004 },
  { slug: "redeemers", name: "Redeemer's University", short: "RUN", city: "Ede", state: "Osun", tier: "university", primary: "charcoal", secondary: "mustard", founded: 2005 },
  { slug: "bowen", name: "Bowen University", short: "BOWEN", city: "Iwo", state: "Osun", tier: "university", primary: "forest", secondary: "crimson", founded: 2001 },
  { slug: "kings-college", name: "King's College", short: "KC", city: "Lagos Island", state: "Lagos", tier: "high_school", primary: "navy", secondary: "mustard", founded: 1909 },
  { slug: "queens-college", name: "Queen's College", short: "QC", city: "Yaba", state: "Lagos", tier: "high_school", primary: "oxblood", secondary: "cream", founded: 1927 },
  { slug: "fgc-lagos", name: "Federal Government College, Lagos", short: "FGCL", city: "Ijanikin", state: "Lagos", tier: "high_school", primary: "forest", secondary: "mustard", founded: 1975 },
  { slug: "loyola-jesuit", name: "Loyola Jesuit College", short: "LJC", city: "Abuja", state: "FCT", tier: "high_school", primary: "charcoal", secondary: "crimson", founded: 1996 },
  { slug: "atlantic-hall", name: "Atlantic Hall", short: "AH", city: "Epe", state: "Lagos", tier: "high_school", primary: "mustard", secondary: "navy", founded: 1987 },
  { slug: "grange", name: "Grange School", short: "GRANGE", city: "Ikeja", state: "Lagos", tier: "high_school", primary: "crimson", secondary: "charcoal", founded: 1958 },
  { slug: "bisl", name: "British International School", short: "BISL", city: "Victoria Island", state: "Lagos", tier: "high_school", primary: "navy", secondary: "crimson", founded: 2001 },
  { slug: "lagoon", name: "Lagoon School", short: "LAGOON", city: "Lekki", state: "Lagos", tier: "high_school", primary: "plum", secondary: "cream", founded: 1995 },
  { slug: "greensprings", name: "Greensprings School", short: "GSS", city: "Anthony", state: "Lagos", tier: "high_school", primary: "forest", secondary: "cream", founded: 1985 },
  { slug: "corona", name: "Corona Secondary School", short: "CORONA", city: "Agbara", state: "Ogun", tier: "high_school", primary: "oxblood", secondary: "mustard", founded: 2000 },
  { slug: "dowen", name: "Dowen College", short: "DOWEN", city: "Lekki", state: "Lagos", tier: "high_school", primary: "navy", secondary: "sky", founded: 1991 },
  { slug: "whitesands", name: "Whitesands School", short: "WSS", city: "Lekki", state: "Lagos", tier: "high_school", primary: "charcoal", secondary: "sky", founded: 2003 },
  { slug: "chrisland", name: "Chrisland College", short: "CHRIS", city: "Idimu", state: "Lagos", tier: "high_school", primary: "crimson", secondary: "mustard", founded: 1977 },
  { slug: "hillcrest", name: "Hillcrest School", short: "HILL", city: "Jos", state: "Plateau", tier: "high_school", primary: "forest", secondary: "mustard", founded: 1942 },
  { slug: "day-waterman", name: "Day Waterman College", short: "DWC", city: "Abeokuta", state: "Ogun", tier: "high_school", primary: "plum", secondary: "mustard", founded: 1999 },
  { slug: "vivian-fowler", name: "Vivian Fowler Memorial College", short: "VFMC", city: "Ikeja", state: "Lagos", tier: "high_school", primary: "navy", secondary: "cream", founded: 1991 },
];

export type ProductTemplate = {
  key: string;
  name: string;
  category: CategorySlug;
  art: ArtTemplate;
  price: number;
  compareAt?: number;
  colors: ColorKey[];
  sizes: string[];
  isNew?: boolean;
  featured?: boolean;
  label: (short: string) => string;
  description: string;
  details: string[];
};

const APPAREL = ["S", "M", "L", "XL", "XXL"];
const TEE = ["XS", "S", "M", "L", "XL", "XXL"];

export const TEMPLATES: ProductTemplate[] = [
  {
    key: "varsity-hoodie",
    name: "Classic Varsity Hoodie",
    category: "hoodies",
    art: "hoodie",
    price: 18500,
    compareAt: 22000,
    colors: ["oxblood", "charcoal", "forest", "navy"],
    sizes: APPAREL,
    featured: true,
    label: (s) => `${s} '26`,
    description:
      "Our signature hoodie. 380gsm brushed-back fleece, double-lined hood and a felt-applique wordmark that holds its shape semester after semester.",
    details: ["380gsm cotton-poly fleece", "Felt applique wordmark", "Kangaroo pocket, ribbed cuffs", "Officially licensed"],
  },
  {
    key: "crest-hoodie",
    name: "Premium Crest Hoodie",
    category: "hoodies",
    art: "hoodie",
    price: 24000,
    compareAt: 28000,
    colors: ["charcoal", "oxblood", "plum", "heather"],
    sizes: APPAREL,
    isNew: true,
    label: (s) => `EST. ${s}`,
    description:
      "A heavier, boxier cut with a tonal embroidered crest. Built for harmattan mornings and late library nights.",
    details: ["450gsm heavyweight fleece", "Tonal embroidered crest", "Boxy, dropped-shoulder fit", "Officially licensed"],
  },
  {
    key: "crest-tee",
    name: "Crested Graphic Tee",
    category: "t-shirts",
    art: "tee",
    price: 8500,
    colors: ["charcoal", "cream", "oxblood", "forest"],
    sizes: TEE,
    featured: true,
    label: (s) => s,
    description: "The everyday essential. Heavyweight cotton with a screen-printed varsity wordmark across the chest.",
    details: ["240gsm combed cotton", "Plastisol screen print", "Pre-shrunk, relaxed fit", "Officially licensed"],
  },
  {
    key: "campus-tee",
    name: "Campus Sunset Tee",
    category: "t-shirts",
    art: "tee",
    price: 9500,
    colors: ["mustard", "cream", "sky"],
    sizes: TEE,
    isNew: true,
    label: (s) => `CAMPUS ${s}`,
    description: "Washed-out colours inspired by golden hour on campus. Garment-dyed so every piece is slightly unique.",
    details: ["220gsm garment-dyed cotton", "Water-based print", "Soft vintage hand-feel", "Officially licensed"],
  },
  {
    key: "alumni-tee",
    name: "Alumni Pride Tee",
    category: "t-shirts",
    art: "tee",
    price: 11500,
    colors: ["plum", "charcoal", "cream", "oxblood"],
    sizes: TEE,
    label: (s) => `${s} ALUMNI`,
    description: "For the ones who walked the halls before. A premium tee to carry your school with you, wherever you land.",
    details: ["260gsm supima cotton", "Puff-print graphic", "Taped neck seam", "Officially licensed"],
  },
  {
    key: "bucket-hat",
    name: "Heritage Bucket Hat",
    category: "headwear",
    art: "bucket",
    price: 6500,
    colors: ["forest", "charcoal", "oxblood", "mustard"],
    sizes: ["One Size"],
    featured: true,
    label: (s) => s,
    description: "Washed cotton twill bucket hat with an embroidered wordmark. Sun protection, campus style.",
    details: ["Washed cotton twill", "Embroidered front", "Stitched brim, eyelet vents", "Officially licensed"],
  },
  {
    key: "snapback",
    name: "Crest Snapback",
    category: "headwear",
    art: "cap",
    price: 7500,
    colors: ["oxblood", "charcoal", "navy", "forest"],
    sizes: ["One Size"],
    label: (s) => s,
    description: "Structured six-panel snapback with a raised 3D-embroidered wordmark and contrast under-visor.",
    details: ["Structured six-panel crown", "3D puff embroidery", "Adjustable snap closure", "Officially licensed"],
  },
  {
    key: "letterman",
    name: "Letterman Jacket",
    category: "jackets",
    art: "jacket",
    price: 34500,
    colors: ["navy", "oxblood", "charcoal", "forest"],
    sizes: APPAREL,
    featured: true,
    isNew: true,
    label: (s) => s.slice(0, 1),
    description:
      "The heirloom piece. Wool-blend body, faux-leather sleeves and a chenille letter patch. Built to be handed down.",
    details: ["Wool-blend body, PU sleeves", "Chenille letter patch", "Quilted satin lining", "Officially licensed"],
  },
  {
    key: "tote",
    name: "Mascot Tote Bag",
    category: "accessories",
    art: "tote",
    price: 5500,
    colors: ["cream", "charcoal", "oxblood", "forest"],
    sizes: ["One Size"],
    label: (s) => s,
    description: "12oz canvas tote that carries a laptop, three textbooks and lunch from the buka.",
    details: ["12oz cotton canvas", "Inside zip pocket", "Reinforced handles", "Officially licensed"],
  },
];

export const DELIVERY_OPTIONS = [
  {
    id: "pickup",
    name: "Campus pickup",
    fee: 0,
    eta: "Every Friday at your campus pickup point",
  },
  {
    id: "standard",
    name: "Doorstep delivery",
    fee: 2500,
    eta: "3–5 working days nationwide",
  },
  {
    id: "express",
    name: "Express delivery",
    fee: 5000,
    eta: "1–2 working days (Lagos, Abuja, PH)",
  },
] as const;

export type DeliveryId = (typeof DELIVERY_OPTIONS)[number]["id"];

export const FREE_STANDARD_THRESHOLD = 60000;

export function deliveryFee(method: DeliveryId, subtotal: number) {
  const opt = DELIVERY_OPTIONS.find((o) => o.id === method)!;
  if (method === "standard" && subtotal >= FREE_STANDARD_THRESHOLD) return 0;
  return opt.fee;
}

export const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta",
  "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi",
  "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto",
  "Taraba", "Yobe", "Zamfara",
];

export const ORDER_STATUSES = [
  { id: "pending_payment", label: "Awaiting payment" },
  { id: "paid", label: "Paid" },
  { id: "processing", label: "Being packed" },
  { id: "shipped", label: "Shipped" },
  { id: "ready_for_pickup", label: "Ready for pickup" },
  { id: "delivered", label: "Delivered" },
  { id: "cancelled", label: "Cancelled" },
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number]["id"];

export function statusLabel(s: string) {
  return ORDER_STATUSES.find((o) => o.id === s)?.label ?? s;
}
