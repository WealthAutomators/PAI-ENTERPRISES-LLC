/**
 * Match PAI ENTERPRISES products to the shared image library, copy assets
 * into public/products, and write data/products.ts.
 * The library is treated as read-only.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  pick,
  pickMany,
  products as libraryProducts,
  absolutePath,
} from "/Users/solomon/Documents/Ecommerce-Product-Library/scripts/select-image.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC_PRODUCTS = path.join(ROOT, "public", "products");
const OUT_FILE = path.join(ROOT, "data", "products.ts");

const STYLES = ["modern", "lifestyle", "editorial", "premium", "neutral", "studio"];

const catalog = [
  // ~20% reused concepts from the previous store, restyled
  {
    id: "p1",
    slug: "hand-crank-coffee-mill",
    name: "Hand-Crank Coffee Mill",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    query: "coffee grinder",
    shortDescription: "A wooden mill with a drawer for the morning grind.",
    description:
      "A hand-crank coffee mill with a wood body, a metal hopper, and a small drawer that catches the grind. It lives on the counter and slows the first cup down, on purpose.",
    features: ["Hand-crank mill", "Wood body with drawer", "Metal hopper", "Whole-bean grinding"],
    specifications: { Type: "Manual mill", Body: "Wood", Hopper: "Metal", Placement: "Countertop" },
    price: 58,
    rating: 4.7,
    reviews: 186,
    stock: 42,
    featured: true,
    sku: "PAI-KT-001",
    collections: ["everyday", "entertain"],
    reused: true,
  },
  {
    id: "p2",
    slug: "lake-cotton-towels",
    name: "Lake Cotton Bath Towels",
    category: "Home",
    categorySlug: "home",
    query: "bath towel",
    shortDescription: "Soft cotton towels in a quiet, warm tone.",
    description:
      "A set of cotton bath towels with a plush, absorbent pile. Chosen for everyday use in a bright, uncluttered bath — not a spa display.",
    features: ["Cotton terry pile", "Generous bath size", "Machine washable", "Neutral coloring"],
    specifications: { Material: "Cotton", Pieces: "Bath towel pair", Care: "Machine wash", Tone: "Warm neutral" },
    price: 64,
    salePrice: 52,
    rating: 4.8,
    reviews: 241,
    stock: 70,
    badge: "Sale",
    bestseller: true,
    sku: "PAI-HM-001",
    variants: [{ name: "Color", options: ["Warm sand", "Soft stone"] }],
    collections: ["home", "everyday", "personal"],
    reused: true,
  },
  {
    id: "p3",
    slug: "studio-yoga-mat",
    name: "Studio Yoga Mat",
    category: "Fitness & Wellness",
    categorySlug: "fitness-wellness",
    query: "yoga mat",
    shortDescription: "A cushioned mat for home practice.",
    description:
      "A non-slip yoga mat with enough cushion for floors that were not built as studios. Rolls easily and lives in a closet or under a bench.",
    features: ["Cushioned surface", "Non-slip texture", "Easy to roll and store", "Home-practice length"],
    specifications: { Use: "Yoga and stretching", Surface: "Textured", Storage: "Rolls closed", Setting: "Home" },
    price: 38,
    rating: 4.6,
    reviews: 312,
    stock: 88,
    featured: true,
    bestseller: true,
    sku: "PAI-FT-001",
    variants: [{ name: "Color", options: ["Aqua", "Charcoal"] }],
    collections: ["personal", "everyday"],
    reused: true,
  },
  {
    id: "p4",
    slug: "recovery-foam-roller",
    name: "Recovery Foam Roller",
    category: "Fitness & Wellness",
    categorySlug: "fitness-wellness",
    query: "foam roller",
    shortDescription: "A firm roller for after-work stretching.",
    description:
      "A high-density foam roller for loosening tight legs and backs after a walk, a commute, or a long day at a desk. Simple, solid, and easy to tuck away.",
    features: ["High-density foam", "Full-length roll", "Smooth surface", "Lightweight to carry"],
    specifications: { Density: "Firm", Use: "Recovery", Shape: "Cylinder", Storage: "Closet or gym bag" },
    price: 24,
    rating: 4.5,
    reviews: 154,
    stock: 96,
    sku: "PAI-FT-002",
    collections: ["personal"],
    reused: true,
  },
  {
    id: "p5",
    slug: "slim-leather-wallet",
    name: "Slim Leather Wallet",
    category: "Accessories",
    categorySlug: "accessories",
    query: "leather wallet",
    shortDescription: "A thin bifold that sits flat in a pocket.",
    description:
      "A slim leather wallet with room for cards and a little cash. Built for everyday carry without the bulk of a full-size bifold.",
    features: ["Genuine leather", "Slim pocket profile", "Card slots and bill pocket", "Quiet, unbranded face"],
    specifications: { Material: "Leather", Form: "Bifold", Carry: "Front or back pocket", Finish: "Warm brown" },
    price: 48,
    rating: 4.6,
    reviews: 129,
    stock: 74,
    featured: true,
    sku: "PAI-AC-001",
    variants: [{ name: "Color", options: ["Cognac", "Dark brown"] }],
    collections: ["everyday", "personal"],
    reused: true,
  },
  {
    id: "p6",
    slug: "piedmont-sunglasses",
    name: "Piedmont Sunglasses",
    category: "Accessories",
    categorySlug: "accessories",
    query: "sunglasses",
    shortDescription: "Classic frames for bright Carolina days.",
    description:
      "A pair of everyday sunglasses with a clean, contemporary frame. Made for errands, porches, and weekend drives — not a logo-heavy look.",
    features: ["Toned lenses", "Lightweight frame", "Includes a soft case", "Everyday unisex shape"],
    specifications: { Frame: "Classic", Lens: "Tinted", Carry: "Soft case", Style: "Everyday" },
    price: 42,
    salePrice: 34,
    rating: 4.4,
    reviews: 98,
    stock: 110,
    badge: "Sale",
    sku: "PAI-AC-002",
    collections: ["everyday", "travel"],
    reused: true,
  },
  {
    id: "p7",
    slug: "gooseneck-desk-lamp",
    name: "Gooseneck Desk Lamp",
    category: "Workspace",
    categorySlug: "workspace",
    query: "desk lamp",
    shortDescription: "A flexible lamp for a sunlit home desk.",
    description:
      "A gooseneck desk lamp with a focused shade and a stable round base. It sits by a window or a laptop and bends to the page you are actually reading.",
    features: ["Flexible gooseneck", "Focused shade", "Weighted round base", "Home-desk scale"],
    specifications: { Type: "Desk lamp", Arm: "Gooseneck", Finish: "Soft white", Placement: "Desk" },
    price: 54,
    rating: 4.6,
    reviews: 171,
    stock: 51,
    featured: true,
    sku: "PAI-WS-001",
    collections: ["workspace", "home"],
    reused: true,
  },
  {
    id: "p8",
    slug: "copper-tea-kettle",
    name: "Copper Tea Kettle",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    query: "kettle",
    shortDescription: "A hammered copper kettle for the stovetop.",
    description:
      "A copper tea kettle with a high bail handle and a long pouring spout. It belongs on the stove, not in a display cabinet — used for tea and the first pour of the morning.",
    features: ["Copper body", "High bail handle", "Long pouring spout", "Stovetop use"],
    specifications: { Material: "Copper", Type: "Stovetop kettle", Handle: "Bail", Placement: "Kitchen" },
    price: 46,
    salePrice: 38,
    rating: 4.7,
    reviews: 203,
    stock: 39,
    badge: "Sale",
    bestseller: true,
    sku: "PAI-KT-002",
    collections: ["everyday", "entertain"],
    reused: true,
  },
  {
    id: "p9",
    slug: "reed-diffuser",
    name: "Reed Diffuser",
    category: "Personal",
    categorySlug: "personal",
    query: "home fragrance diffuser",
    shortDescription: "A glass vessel with reeds for a quiet room scent.",
    description:
      "A clear glass reed diffuser that sits on a console or bath shelf. The scent is there when you walk in, without a machine humming in the background.",
    features: ["Glass vessel", "Natural reeds", "No heat or plug", "Console or bath placement"],
    specifications: { Type: "Reed diffuser", Vessel: "Glass", Setting: "Living room or bath", Power: "None" },
    price: 32,
    rating: 4.5,
    reviews: 144,
    stock: 63,
    sku: "PAI-PS-001",
    collections: ["personal", "home"],
    reused: true,
  },

  // New home
  {
    id: "p10",
    slug: "knit-throw-blanket",
    name: "Knit Throw Blanket",
    category: "Home",
    categorySlug: "home",
    query: "throw blanket",
    shortDescription: "A ribbed knit throw for the sofa or porch chair.",
    description:
      "A chunky knit throw in a warm oat color. Fold it on the sofa, or take it to a porch chair when the evening cools down.",
    features: ["Ribbed knit", "Warm oat tone", "Sofa and porch use", "Easy to fold"],
    specifications: { Type: "Knit throw", Color: "Oat", Use: "Sofa or chair", Feel: "Textured knit" },
    price: 78,
    rating: 4.8,
    reviews: 167,
    stock: 48,
    featured: true,
    bestseller: true,
    sku: "PAI-HM-002",
    variants: [{ name: "Color", options: ["Oat", "Sage"] }],
    collections: ["home", "carolina-edit"],
  },
  {
    id: "p11",
    slug: "olive-glaze-floor-vase",
    name: "Olive Glaze Floor Vase",
    category: "Home",
    categorySlug: "home",
    query: "vase",
    assetId: "asset_101",
    shortDescription: "A tall olive-glazed vase for a corner or console.",
    description:
      "A tall ceramic vase in a deep olive glaze, with vertical ribs that catch the light. It can hold branches, or stand empty as a quiet piece of the room.",
    features: ["Tall ceramic form", "Olive glaze", "Ribbed body", "Floor or console scale"],
    specifications: { Material: "Glazed ceramic", Form: "Tall vase", Finish: "Olive", Use: "Stems or sculptural" },
    price: 92,
    rating: 4.7,
    reviews: 88,
    stock: 22,
    featured: true,
    sku: "PAI-HM-003",
    collections: ["home", "carolina-edit"],
  },
  {
    id: "p12",
    slug: "pair-of-bud-vases",
    name: "Pair of Bud Vases",
    category: "Home",
    categorySlug: "home",
    query: "bud vase",
    shortDescription: "Two small vases for a single stem each.",
    description:
      "A pair of modest bud vases meant for a cutting from the yard or a single grocery stem. They look considered on a dining table or a bathroom shelf.",
    features: ["Sold as a pair", "Narrow necks", "Ceramic bodies", "Easy to group or separate"],
    specifications: { Pieces: "Two", Material: "Ceramic", Use: "Single stems", Placement: "Table or shelf" },
    price: 36,
    rating: 4.6,
    reviews: 74,
    stock: 55,
    newArrival: true,
    sku: "PAI-HM-004",
    collections: ["home", "entertain"],
  },
  {
    id: "p13",
    slug: "tripod-floor-lamp",
    name: "Tripod Floor Lamp",
    category: "Home",
    categorySlug: "home",
    query: "floor lamp",
    assetId: "asset_094",
    shortDescription: "A mid-century tripod lamp in a warm clay finish.",
    description:
      "A tripod floor lamp with a tapered shade and a clay-colored metal finish. It lights a reading chair without taking over the room.",
    features: ["Tripod base", "Tapered metal shade", "Warm clay finish", "Reading-chair height"],
    specifications: { Type: "Floor lamp", Base: "Tripod", Finish: "Clay metal", Placement: "Living room" },
    price: 118,
    rating: 4.8,
    reviews: 132,
    stock: 28,
    featured: true,
    bestseller: true,
    sku: "PAI-HM-005",
    collections: ["home", "carolina-edit"],
  },
  {
    id: "p14",
    slug: "walnut-wall-clock",
    name: "Walnut Wall Clock",
    category: "Home",
    categorySlug: "home",
    query: "wall clock",
    shortDescription: "A quiet analog clock with a wood face.",
    description:
      "An analog wall clock with a warm wood face and simple hands. Made to be read from across a kitchen or a hallway, without becoming décor for décor’s sake.",
    features: ["Wood face", "Analog hands", "Quiet movement", "Easy wall mount"],
    specifications: { Type: "Analog clock", Face: "Wood", Mount: "Wall", Movement: "Quiet" },
    price: 64,
    rating: 4.5,
    reviews: 91,
    stock: 34,
    newArrival: true,
    sku: "PAI-HM-006",
    collections: ["home", "workspace"],
  },
  {
    id: "p15",
    slug: "round-wall-mirror",
    name: "Round Wall Mirror",
    category: "Home",
    categorySlug: "home",
    query: "wall mirror",
    shortDescription: "A round mirror for an entry or dressing corner.",
    description:
      "A round wall mirror with a slim frame. Hang it in an entry, above a console, or beside a wardrobe for a little extra light.",
    features: ["Round silhouette", "Slim frame", "Ready to hang", "Brightens small rooms"],
    specifications: { Shape: "Round", Mount: "Wall", Frame: "Slim", Placement: "Entry or bedroom" },
    price: 128,
    rating: 4.7,
    reviews: 77,
    stock: 19,
    sku: "PAI-HM-007",
    collections: ["home"],
  },
  {
    id: "p16",
    slug: "oak-wall-shelf",
    name: "Oak Wall Shelf",
    category: "Home",
    categorySlug: "home",
    query: "wall shelf",
    shortDescription: "A slim oak shelf for books, frames, and small objects.",
    description:
      "A floating oak shelf with a clean edge. Use one in a hallway or stack a pair in a living room for books and a plant.",
    features: ["Oak construction", "Slim profile", "Hidden mounting", "Holds books and objects"],
    specifications: { Material: "Oak", Mount: "Wall", Use: "Display and storage", Finish: "Natural" },
    price: 72,
    rating: 4.6,
    reviews: 64,
    stock: 31,
    sku: "PAI-HM-008",
    collections: ["home", "workspace"],
  },
  {
    id: "p17",
    slug: "seagrass-storage-basket",
    name: "Seagrass Storage Basket",
    category: "Home",
    categorySlug: "home",
    query: "storage basket",
    shortDescription: "A woven basket for throws, toys, or laundry overflow.",
    description:
      "A sturdy woven basket that takes the visual noise out of a living room. Use it for throws, magazines, or the things that never quite make it to a closet.",
    features: ["Woven seagrass", "Open top", "Lightweight to carry", "Hides everyday clutter"],
    specifications: { Material: "Seagrass", Form: "Open basket", Use: "Living room storage", Handle: "Integrated" },
    price: 44,
    rating: 4.7,
    reviews: 158,
    stock: 60,
    bestseller: true,
    sku: "PAI-HM-009",
    collections: ["home", "everyday"],
  },
  {
    id: "p18",
    slug: "studio-art-print",
    name: "Studio Art Print",
    category: "Home",
    categorySlug: "home",
    query: "art print",
    shortDescription: "A figured print in a muted, archival palette.",
    description:
      "A studio art print with a figured subject and a muted, paper-warm palette. Hang it in a hallway or above a desk — it reads as an object, not a slogan.",
    features: ["Printed on paper", "Muted archival tones", "Square composition", "Ready to frame"],
    specifications: { Type: "Art print", Palette: "Muted", Form: "Square", Use: "Wall" },
    price: 86,
    rating: 4.5,
    reviews: 53,
    stock: 24,
    sku: "PAI-HM-010",
    collections: ["home", "carolina-edit"],
  },
  {
    id: "p19",
    slug: "heritage-pattern-rug",
    name: "Heritage Pattern Rug",
    category: "Home",
    categorySlug: "home",
    query: "area rug",
    shortDescription: "A patterned wool rug with a quiet, collected character.",
    description:
      "A patterned wool rug with a bordered field and a warm, collected palette. It grounds a sitting room the way a good piece of furniture does — present, not loud.",
    features: ["Wool pile", "Bordered pattern", "Warm collected palette", "Living-room scale"],
    specifications: { Material: "Wool", Pattern: "Heritage border", Use: "Living room", Tone: "Warm" },
    price: 248,
    rating: 4.8,
    reviews: 61,
    stock: 14,
    featured: true,
    sku: "PAI-HM-011",
    collections: ["home"],
  },
  {
    id: "p20",
    slug: "linen-cushion-set",
    name: "Linen Cushion Set",
    category: "Home",
    categorySlug: "home",
    query: "cushion",
    shortDescription: "Two linen cushions for a sofa or bench.",
    description:
      "A pair of linen cushions with a relaxed, slightly slubby weave. They soften a sofa without adding visual clutter.",
    features: ["Linen covers", "Sold as a pair", "Removable covers", "Soft, lived-in drape"],
    specifications: { Pieces: "Two", Material: "Linen", Fill: "Cushion insert", Care: "Cover removable" },
    price: 58,
    rating: 4.6,
    reviews: 102,
    stock: 47,
    sku: "PAI-HM-012",
    variants: [{ name: "Color", options: ["Sand", "Olive"] }],
    collections: ["home", "entertain"],
  },
  {
    id: "p21",
    slug: "soy-pillar-candle",
    name: "Soy Pillar Candle",
    category: "Home",
    categorySlug: "home",
    query: "candle",
    shortDescription: "A slow-burning pillar for the table or mantel.",
    description:
      "A soy-wax pillar candle with a clean burn and a restrained scent. Set it on a tray, a dining table, or a bathroom shelf.",
    features: ["Soy wax", "Pillar form", "Even burn", "Quiet, understated scent"],
    specifications: { Wax: "Soy", Form: "Pillar", Scent: "Restrained", Placement: "Table or mantel" },
    price: 28,
    rating: 4.7,
    reviews: 189,
    stock: 80,
    bestseller: true,
    sku: "PAI-HM-013",
    collections: ["home", "entertain", "gifts", "carolina-edit"],
  },
  {
    id: "p22",
    slug: "ceramic-planter",
    name: "Ceramic Planter",
    category: "Home",
    categorySlug: "home",
    query: "plant pot",
    assetId: "asset_096",
    shortDescription: "A rounded white planter for a coffee table or console.",
    description:
      "A glazed ceramic planter with a simple, rounded profile. It holds a small plant on a coffee table without looking like garden-center plastic.",
    features: ["Glazed ceramic", "Rounded form", "Indoor scale", "Pairs with greenery"],
    specifications: { Material: "Ceramic", Finish: "White glaze", Use: "Houseplants", Placement: "Tabletop" },
    price: 26,
    rating: 4.5,
    reviews: 118,
    stock: 72,
    sku: "PAI-HM-014",
    collections: ["home", "outdoor"],
  },
  {
    id: "p23",
    slug: "entry-doormat",
    name: "Entry Doormat",
    category: "Home",
    categorySlug: "home",
    query: "doormat",
    shortDescription: "A low-profile mat for a contemporary entry.",
    description:
      "A practical doormat with a clean geometric field. It catches grit from the driveway without looking like a cottage welcome sign.",
    features: ["Low profile", "Coir or fiber scrape surface", "Indoor-outdoor threshold", "Simple graphic field"],
    specifications: { Type: "Doormat", Placement: "Entry", Profile: "Low", Style: "Contemporary" },
    price: 32,
    rating: 4.4,
    reviews: 86,
    stock: 54,
    sku: "PAI-HM-015",
    collections: ["home", "everyday"],
  },
  {
    id: "p24",
    slug: "wall-coat-hooks",
    name: "Wall Coat Hooks",
    category: "Home",
    categorySlug: "home",
    query: "wall hooks",
    shortDescription: "A row of hooks for coats, bags, and keys.",
    description:
      "A wall-mounted hook rail that keeps the entry honest. Coats, totes, and a dog leash without a bulky hall tree.",
    features: ["Wall mounted", "Multiple hooks", "Holds coats and bags", "Compact rail"],
    specifications: { Type: "Hook rail", Mount: "Wall", Use: "Entry storage", Finish: "Metal" },
    price: 38,
    rating: 4.6,
    reviews: 71,
    stock: 40,
    sku: "PAI-HM-016",
    collections: ["home", "everyday"],
  },
  {
    id: "p25",
    slug: "ceramic-decorative-bowl",
    name: "Ceramic Decorative Bowl",
    category: "Home",
    categorySlug: "home",
    query: "decorative bowl",
    shortDescription: "A catch-all bowl for a table or console.",
    description:
      "A wide ceramic bowl for keys, fruit, or nothing at all. The kind of object that makes a console look finished.",
    features: ["Ceramic body", "Wide, shallow form", "Works as catch-all or fruit bowl", "Glazed interior"],
    specifications: { Material: "Ceramic", Form: "Shallow bowl", Use: "Table or console", Finish: "Glazed" },
    price: 48,
    rating: 4.6,
    reviews: 69,
    stock: 36,
    sku: "PAI-HM-017",
    collections: ["home", "entertain"],
  },

  // Kitchen & entertaining
  {
    id: "p26",
    slug: "celadon-serving-dish",
    name: "Celadon Serving Dish",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    query: "dinner plate",
    assetId: "asset_137",
    shortDescription: "A fluted celadon dish for the table.",
    description:
      "A celadon-glazed serving dish with a fluted rim and a quiet floral well. It belongs in the middle of the table as much as it does stacked with the everyday plates.",
    features: ["Celadon glaze", "Fluted rim", "Serving scale", "Table-ready form"],
    specifications: { Material: "Glazed ceramic", Color: "Celadon", Form: "Fluted dish", Use: "Serving" },
    price: 68,
    rating: 4.8,
    reviews: 214,
    stock: 45,
    featured: true,
    bestseller: true,
    sku: "PAI-KT-003",
    variants: [{ name: "Color", options: ["Celadon"] }],
    collections: ["entertain", "everyday", "carolina-edit"],
  },
  {
    id: "p27",
    slug: "everyday-mug-pair",
    name: "Everyday Mug Pair",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    query: "mug",
    shortDescription: "Two white ceramic mugs for the daily pour.",
    description:
      "A pair of white ceramic mugs with a slightly tapered body and a comfortable handle. They are the ones that stay out on the counter.",
    features: ["Sold as a pair", "White ceramic", "Comfortable handle", "Daily-use size"],
    specifications: { Material: "Ceramic", Pieces: "Two", Color: "White", Care: "Dishwasher safe" },
    price: 22,
    rating: 4.7,
    reviews: 276,
    stock: 120,
    bestseller: true,
    sku: "PAI-KT-004",
    variants: [{ name: "Color", options: ["White"] }],
    collections: ["everyday", "gifts"],
  },
  {
    id: "p28",
    slug: "stemmed-wine-glasses",
    name: "Stemmed Wine Glasses",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    query: "wine glass",
    shortDescription: "A set of clear glasses for the table.",
    description:
      "Stemmed wine glasses with a thin rim and a stable foot. For a weeknight pour or a longer Saturday table.",
    features: ["Clear glass", "Set of four", "Thin drinking rim", "Balanced stem"],
    specifications: { Material: "Glass", Pieces: "Four", Form: "Stemmed", Use: "Table" },
    price: 54,
    rating: 4.6,
    reviews: 97,
    stock: 38,
    featured: true,
    sku: "PAI-KT-005",
    collections: ["entertain"],
  },
  {
    id: "p29",
    slug: "serving-bowl",
    name: "Stoneware Serving Bowl",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    query: "serving bowl",
    shortDescription: "A wide bowl for salads, fruit, or a shared side.",
    description:
      "A generous serving bowl in stoneware. It moves from kitchen to table without looking like catering ware.",
    features: ["Wide serving capacity", "Stoneware", "Glazed interior", "Table-ready form"],
    specifications: { Material: "Stoneware", Use: "Serving", Form: "Wide bowl", Finish: "Glazed" },
    price: 42,
    rating: 4.7,
    reviews: 83,
    stock: 41,
    sku: "PAI-KT-006",
    collections: ["entertain", "everyday"],
  },
  {
    id: "p30",
    slug: "walnut-cutting-board",
    name: "Walnut Cutting Board",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    query: "cutting board",
    shortDescription: "A thick walnut board for prep and serving.",
    description:
      "A walnut cutting board with a smooth face and enough heft to stay put. Use it for prep, then carry it to the table with bread or cheese.",
    features: ["Solid walnut", "Juice groove", "Works for prep and serving", "Oil-finished surface"],
    specifications: { Material: "Walnut", Use: "Prep and serving", Finish: "Food-safe oil", Form: "Rectangular" },
    price: 64,
    rating: 4.8,
    reviews: 141,
    stock: 33,
    featured: true,
    sku: "PAI-KT-007",
    collections: ["entertain", "everyday", "carolina-edit"],
  },
  {
    id: "p31",
    slug: "cast-iron-skillet",
    name: "Cast Iron Skillet",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    query: "skillet",
    shortDescription: "A seasoned skillet for stove and oven.",
    description:
      "A cast iron skillet that goes from burner to oven. For cornbread, a weeknight chicken, or the eggs that start the weekend.",
    features: ["Cast iron", "Pre-seasoned", "Stove and oven safe", "Helper handle"],
    specifications: { Material: "Cast iron", Use: "Stove and oven", Finish: "Seasoned", Form: "Skillet" },
    price: 52,
    rating: 4.9,
    reviews: 198,
    stock: 44,
    bestseller: true,
    sku: "PAI-KT-008",
    collections: ["everyday", "entertain"],
  },
  {
    id: "p32",
    slug: "espresso-cup-pair",
    name: "Espresso Cup Pair",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    query: "espresso cup",
    shortDescription: "Two small cups for a short, strong pour.",
    description:
      "A pair of espresso cups with matching saucers. Compact, ceramic, and meant for the end of a meal or the start of a slow morning.",
    features: ["Set of two", "Ceramic", "Matching saucers", "Small, concentrated pour"],
    specifications: { Pieces: "Two cups with saucers", Material: "Ceramic", Use: "Espresso", Care: "Dishwasher safe" },
    price: 34,
    rating: 4.5,
    reviews: 66,
    stock: 50,
    newArrival: true,
    sku: "PAI-KT-009",
    collections: ["everyday", "entertain"],
  },
  {
    id: "p33",
    slug: "pour-over-coffee-set",
    name: "Pour-Over Coffee Set",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    query: "coffee dripper",
    shortDescription: "A cone, carafe, and glass for a slower brew.",
    description:
      "A pour-over set with a ceramic cone and a glass carafe. For the mornings when you would rather stand at the counter than wait on a machine.",
    features: ["Ceramic dripper", "Glass carafe", "Single-origin friendly brew", "Countertop ritual"],
    specifications: { Type: "Pour-over set", Includes: "Cone and carafe", Material: "Ceramic and glass", Use: "Manual brew" },
    price: 28,
    rating: 4.6,
    reviews: 79,
    stock: 57,
    sku: "PAI-KT-010",
    collections: ["everyday"],
  },
  {
    id: "p34",
    slug: "acacia-serving-tray",
    name: "Acacia Serving Tray",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    query: "serving tray",
    shortDescription: "A wood tray for drinks, cheese, or breakfast in another room.",
    description:
      "An acacia serving tray with low sides and easy handles. Carry coffee to the porch, or set a few glasses on the coffee table.",
    features: ["Acacia wood", "Integrated handles", "Low sides", "Indoor entertaining"],
    specifications: { Material: "Acacia", Use: "Serving", Form: "Rectangular tray", Finish: "Oiled wood" },
    price: 48,
    rating: 4.7,
    reviews: 92,
    stock: 29,
    sku: "PAI-KT-011",
    collections: ["entertain", "home"],
  },
  {
    id: "p35",
    slug: "glass-spice-jars",
    name: "Glass Spice Jars",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    query: "spice storage",
    shortDescription: "A small set of jars for a clearer spice drawer.",
    description:
      "Clear glass jars with simple lids, meant to replace the mismatched packets in a cabinet. They line up, they stack in a drawer, and they make cooking feel a little more considered.",
    features: ["Clear glass", "Uniform lids", "Drawer or shelf storage", "Set of several"],
    specifications: { Material: "Glass", Use: "Spice storage", Lid: "Fitted", Placement: "Cabinet or drawer" },
    price: 36,
    rating: 4.4,
    reviews: 58,
    stock: 46,
    sku: "PAI-KT-012",
    collections: ["everyday"],
  },

  // Outdoor
  {
    id: "p36",
    slug: "patio-hammock",
    name: "Striped Patio Hammock",
    category: "Outdoor Living",
    categorySlug: "outdoor-living",
    query: "hammock",
    shortDescription: "A fringed hammock for a porch, sunroom, or shaded yard.",
    description:
      "A gathered, striped hammock with a soft fringe. Hang it on a porch or in a sunroom — a place to stop in the afternoon, not a campsite look.",
    features: ["Striped woven body", "Fringed edges", "Porch and indoor-sunroom use", "Packs down when not in use"],
    specifications: { Type: "Hammock", Setting: "Porch or sunroom", Material: "Woven fabric", Style: "Striped" },
    price: 88,
    rating: 4.6,
    reviews: 73,
    stock: 21,
    featured: true,
    sku: "PAI-OD-001",
    collections: ["outdoor", "carolina-edit"],
  },
  {
    id: "p37",
    slug: "garden-tool-set",
    name: "Garden Tool Set",
    category: "Outdoor Living",
    categorySlug: "outdoor-living",
    query: "garden tool set",
    shortDescription: "Hand tools for beds, pots, and a small yard.",
    description:
      "A small set of garden hand tools with wood handles. Enough for patio pots, a raised bed, or the strip of planting by the walk.",
    features: ["Wood handles", "Essential hand tools", "For pots and beds", "Stores in a small caddy"],
    specifications: { Type: "Hand tools", Setting: "Garden and patio", Handles: "Wood", Use: "Planting and weeding" },
    price: 42,
    rating: 4.5,
    reviews: 81,
    stock: 37,
    sku: "PAI-OD-002",
    collections: ["outdoor"],
  },
  {
    id: "p38",
    slug: "enamel-watering-can",
    name: "Enamel Watering Can",
    category: "Outdoor Living",
    categorySlug: "outdoor-living",
    query: "watering can",
    shortDescription: "A long-spout can for indoor plants and porch pots.",
    description:
      "A watering can with a controlled spout and a comfortable carry. It lives by the back door and does the indoor plants on a Saturday morning.",
    features: ["Long spout", "Comfortable handle", "Indoor and porch use", "Enamel or metal body"],
    specifications: { Type: "Watering can", Spout: "Long", Setting: "Indoor and patio", Finish: "Enamel" },
    price: 36,
    rating: 4.6,
    reviews: 64,
    stock: 43,
    newArrival: true,
    sku: "PAI-OD-003",
    collections: ["outdoor", "home"],
  },
  {
    id: "p39",
    slug: "picnic-blanket",
    name: "Weekend Picnic Blanket",
    category: "Outdoor Living",
    categorySlug: "outdoor-living",
    query: "picnic blanket",
    shortDescription: "A packed-down blanket for lawns, parks, and lake grass.",
    description:
      "A picnic blanket that folds into itself. For a lake afternoon, a backyard, or the park at the end of the street — without looking like camping gear.",
    features: ["Folds into a carry size", "Soft upper face", "Water-resistant backing", "Family-size spread"],
    specifications: { Type: "Picnic blanket", Backing: "Water-resistant", Carry: "Folds compact", Setting: "Lawn and park" },
    price: 54,
    rating: 4.7,
    reviews: 109,
    stock: 35,
    featured: true,
    sku: "PAI-OD-004",
    collections: ["outdoor", "travel", "carolina-edit"],
  },
  {
    id: "p40",
    slug: "outdoor-lantern",
    name: "Enamel Patio Lantern",
    category: "Outdoor Living",
    categorySlug: "outdoor-living",
    query: "lantern",
    shortDescription: "A green enamel lantern for the patio table or the truck bed.",
    description:
      "A vintage-style enamel lantern with a wide shade and a carry handle. Set it on a patio table, or take it along for an evening that starts outdoors.",
    features: ["Enamel body", "Wide shade", "Carry handle", "Patio evening light"],
    specifications: { Type: "Lantern", Finish: "Green enamel", Setting: "Patio", Carry: "Handle" },
    price: 46,
    rating: 4.5,
    reviews: 72,
    stock: 32,
    sku: "PAI-OD-005",
    collections: ["outdoor", "entertain"],
  },

  // Travel
  {
    id: "p41",
    slug: "canvas-weekender",
    name: "Canvas Weekender",
    category: "Travel",
    categorySlug: "travel",
    query: "weekender bag",
    shortDescription: "A structured canvas bag for two or three nights away.",
    description:
      "A canvas weekender with leather details and a wide opening. It holds a couple of outfits, a Dopp kit, and the book you might actually finish.",
    features: ["Canvas body", "Wide opening", "Shoulder strap", "Weekend capacity"],
    specifications: { Material: "Canvas", Type: "Weekender", Carry: "Handles and strap", Use: "Short trips" },
    price: 148,
    rating: 4.8,
    reviews: 124,
    stock: 26,
    featured: true,
    bestseller: true,
    sku: "PAI-TR-001",
    variants: [{ name: "Color", options: ["Natural", "Olive"] }],
    collections: ["travel", "carolina-edit"],
  },
  {
    id: "p42",
    slug: "leather-daypack",
    name: "Leather Daypack",
    category: "Travel",
    categorySlug: "travel",
    query: "daypack",
    shortDescription: "A compact pack for workdays and short outings.",
    description:
      "A leather daypack that looks as right in a café as it does on a weekend walk. Laptop sleeve, a couple of pockets, no technical webbing.",
    features: ["Leather exterior", "Padded laptop sleeve", "Comfortable straps", "Everyday volume"],
    specifications: { Material: "Leather", Type: "Daypack", Laptop: "Padded sleeve", Use: "Daily carry" },
    price: 168,
    rating: 4.7,
    reviews: 95,
    stock: 18,
    featured: true,
    sku: "PAI-TR-002",
    collections: ["travel", "workspace"],
  },
  {
    id: "p43",
    slug: "leather-messenger-bag",
    name: "Leather Messenger Bag",
    category: "Travel",
    categorySlug: "travel",
    query: "messenger bag",
    assetId: "asset_192",
    shortDescription: "A leather messenger for workdays and lake weekends.",
    description:
      "A leather messenger bag with a flap closure and a shoulder strap. It carries a laptop, a notebook, and the few things a day actually requires.",
    features: ["Leather exterior", "Flap closure", "Shoulder strap", "Everyday volume"],
    specifications: { Material: "Leather", Type: "Messenger", Carry: "Shoulder", Use: "Daily and travel" },
    price: 198,
    rating: 4.6,
    reviews: 88,
    stock: 16,
    sku: "PAI-TR-003",
    collections: ["travel"],
  },
  {
    id: "p44",
    slug: "insulated-travel-tumbler",
    name: "Insulated Travel Tumbler",
    category: "Travel",
    categorySlug: "travel",
    query: "travel tumbler",
    shortDescription: "A sealed tumbler for the commute and the porch.",
    description:
      "An insulated tumbler with a fitted lid. Coffee stays hot on the drive; water stays cold on a walk around the neighborhood.",
    features: ["Insulated walls", "Fitted lid", "Fits most cup holders", "Daily-carry size"],
    specifications: { Type: "Tumbler", Insulation: "Double wall", Lid: "Fitted", Use: "Commute and travel" },
    price: 32,
    rating: 4.7,
    reviews: 211,
    stock: 90,
    bestseller: true,
    sku: "PAI-TR-004",
    variants: [{ name: "Color", options: ["Graphite", "Sand"] }],
    collections: ["travel", "everyday"],
  },

  // Apparel
  {
    id: "p45",
    slug: "white-oxford-shirt",
    name: "White Oxford Shirt",
    category: "Apparel",
    categorySlug: "apparel",
    query: "dress shirt",
    assetId: "asset_031",
    shortDescription: "A clean white shirt for the table, the office, and the weekend.",
    description:
      "A white oxford shirt with a straightforward collar and a regular cut. Wear it tucked for dinner, or open over a tee when the day is less formal.",
    features: ["White cotton", "Classic collar", "Regular cut", "Everyday dressing"],
    specifications: { Type: "Oxford shirt", Color: "White", Material: "Cotton", Fit: "Regular" },
    price: 98,
    rating: 4.6,
    reviews: 77,
    stock: 28,
    featured: true,
    newArrival: true,
    sku: "PAI-AP-001",
    variants: [
      { name: "Color", options: ["White"] },
      { name: "Size", options: ["S", "M", "L", "XL"] },
    ],
    collections: ["everyday", "carolina-edit"],
  },
  {
    id: "p46",
    slug: "cotton-crew-tee",
    name: "Cotton Crew Tee",
    category: "Apparel",
    categorySlug: "apparel",
    query: "t-shirt",
    shortDescription: "A substantial cotton tee with a clean crew neck.",
    description:
      "A cotton crew-neck tee with a little more weight than a gym shirt. The everyday layer under an overshirt or on its own.",
    features: ["Midweight cotton", "Crew neck", "Steady, unfussy cut", "Holds shape after washing"],
    specifications: { Material: "Cotton", Neck: "Crew", Weight: "Midweight", Fit: "Regular" },
    price: 34,
    rating: 4.5,
    reviews: 163,
    stock: 84,
    sku: "PAI-AP-002",
    variants: [
      { name: "Color", options: ["White", "Heather grey"] },
      { name: "Size", options: ["S", "M", "L", "XL"] },
    ],
    collections: ["everyday"],
  },
  {
    id: "p47",
    slug: "knit-crew-sweater",
    name: "Knit Crew Sweater",
    category: "Apparel",
    categorySlug: "apparel",
    query: "sweater",
    assetId: "asset_036",
    shortDescription: "A substantial knit for cool evenings.",
    description:
      "A knit crew sweater with a visible, textured stitch. It is the layer you pull on when the air conditioning is too much, or when October finally arrives.",
    features: ["Textured knit", "Crew neck", "Cool-weather weight", "Everyday layering"],
    specifications: { Type: "Crew sweater", Knit: "Textured", Neck: "Crew", Season: "Cool weather" },
    price: 118,
    rating: 4.7,
    reviews: 84,
    stock: 22,
    sku: "PAI-AP-003",
    variants: [
      { name: "Color", options: ["Grey", "Navy"] },
      { name: "Size", options: ["S", "M", "L", "XL"] },
    ],
    collections: ["everyday"],
  },
  {
    id: "p48",
    slug: "structured-ball-cap",
    name: "Structured Ball Cap",
    category: "Apparel",
    categorySlug: "apparel",
    query: "cap",
    assetId: "asset_023",
    shortDescription: "A low-profile cap for walks, errands, and late light.",
    description:
      "A structured ball cap in a warm burgundy. For walks, weekend errands, and the kind of late-day light that makes staying outside feel like the plan.",
    features: ["Structured crown", "Warm burgundy", "Everyday brim", "Adjustable fit"],
    specifications: { Type: "Ball cap", Crown: "Structured", Color: "Burgundy", Style: "Everyday" },
    price: 28,
    rating: 4.4,
    reviews: 91,
    stock: 66,
    sku: "PAI-AP-004",
    variants: [{ name: "Color", options: ["Burgundy"] }],
    collections: ["everyday", "outdoor"],
  },

  // Accessories
  {
    id: "p49",
    slug: "leather-belt",
    name: "Leather Belt",
    category: "Accessories",
    categorySlug: "accessories",
    query: "leather belt",
    shortDescription: "A simple leather belt with a quiet buckle.",
    description:
      "A leather belt cut to an everyday width, with a buckle that does not try to be jewelry. Wear it with trousers or a more relaxed jean.",
    features: ["Full-grain look leather", "Simple buckle", "Everyday width", "Holes at regular intervals"],
    specifications: { Material: "Leather", Width: "Everyday", Buckle: "Simple metal", Use: "Daily wear" },
    price: 58,
    rating: 4.6,
    reviews: 70,
    stock: 41,
    sku: "PAI-AC-003",
    variants: [{ name: "Color", options: ["Cognac", "Black"] }],
    collections: ["everyday"],
  },
  {
    id: "p50",
    slug: "field-wristwatch",
    name: "Field Wristwatch",
    category: "Accessories",
    categorySlug: "accessories",
    query: "watch",
    shortDescription: "A clean analog watch with a leather strap.",
    description:
      "An analog wristwatch with a readable face and a leather strap. Built to look finished without becoming a statement piece.",
    features: ["Analog face", "Leather strap", "Readable markers", "Everyday case size"],
    specifications: { Type: "Analog watch", Strap: "Leather", Face: "Marked", Style: "Field" },
    price: 164,
    rating: 4.7,
    reviews: 59,
    stock: 17,
    sku: "PAI-AC-004",
    collections: ["everyday", "gifts"],
  },
  {
    id: "p51",
    slug: "compact-umbrella",
    name: "Compact Umbrella",
    category: "Accessories",
    categorySlug: "accessories",
    query: "umbrella",
    shortDescription: "A collapsible umbrella that fits a tote or glove box.",
    description:
      "A compact umbrella for the kind of rain that arrives in the afternoon and is gone by dinner. Collapses small enough for a tote.",
    features: ["Collapsible shaft", "Tote-bag size", "Simple canopy", "Wrist strap"],
    specifications: { Type: "Compact umbrella", Carry: "Tote or glove box", Canopy: "Solid", Shaft: "Collapsible" },
    price: 26,
    rating: 4.3,
    reviews: 48,
    stock: 58,
    sku: "PAI-AC-005",
    collections: ["everyday", "travel"],
  },

  // Personal
  {
    id: "p52",
    slug: "stoneware-teapot",
    name: "Stoneware Teapot",
    category: "Kitchen & Dining",
    categorySlug: "kitchen-dining",
    query: "teapot",
    assetId: "asset_140",
    shortDescription: "A small dark teapot for a quiet afternoon pour.",
    description:
      "A rounded stoneware teapot with a dark glaze and a simple lid. It is for one or two cups, not a ceremony — the kind of object that makes four o’clock feel like a pause.",
    features: ["Stoneware body", "Dark glaze", "Small-batch pour", "Simple lid and handle"],
    specifications: { Material: "Stoneware", Color: "Dark glaze", Use: "Tea", Size: "Small" },
    price: 72,
    rating: 4.6,
    reviews: 63,
    stock: 27,
    newArrival: true,
    sku: "PAI-PS-002",
    collections: ["personal", "travel", "gifts"],
  },
  {
    id: "p53",
    slug: "bar-soap-set",
    name: "Bar Soap Set",
    category: "Personal",
    categorySlug: "personal",
    query: "soap bar",
    shortDescription: "A pair of well-made bars for the bath.",
    description:
      "A set of bar soaps with a clean, unsweet scent. They sit in a dish and do the job without looking like a gift-basket leftover.",
    features: ["Set of bars", "Clean scent", "Everyday bath use", "Simple wrapping"],
    specifications: { Type: "Bar soap", Pieces: "Set", Scent: "Clean", Use: "Bath" },
    price: 18,
    rating: 4.5,
    reviews: 112,
    stock: 95,
    sku: "PAI-PS-003",
    collections: ["personal", "gifts"],
  },
  {
    id: "p54",
    slug: "ceramic-jewelry-dish",
    name: "Ceramic Jewelry Dish",
    category: "Personal",
    categorySlug: "personal",
    query: "jewelry dish",
    shortDescription: "A small dish for rings, keys, and the day's remnants.",
    description:
      "A ceramic jewelry dish for a nightstand or entry bowl’s quieter cousin. Rings, a watch, the things you take off at the door.",
    features: ["Ceramic", "Shallow well", "Nightstand or entry", "Glazed finish"],
    specifications: { Material: "Ceramic", Form: "Shallow dish", Use: "Jewelry and small objects", Placement: "Nightstand" },
    price: 24,
    rating: 4.6,
    reviews: 81,
    stock: 52,
    sku: "PAI-PS-004",
    collections: ["personal", "home", "gifts"],
  },

  // Workspace
  {
    id: "p55",
    slug: "linen-bound-notebook",
    name: "Linen-Bound Notebook",
    category: "Workspace",
    categorySlug: "workspace",
    query: "notebook",
    shortDescription: "A cloth-bound notebook for lists and longer notes.",
    description:
      "A linen-bound notebook with paper that takes ink without fuss. For the desk, the bag, or the Saturday morning list.",
    features: ["Cloth binding", "Lay-flat pages", "Ink-friendly paper", "Pocket in the back"],
    specifications: { Type: "Notebook", Binding: "Linen", Paper: "Ruled or plain", Use: "Desk and travel" },
    price: 22,
    rating: 4.7,
    reviews: 134,
    stock: 78,
    newArrival: true,
    sku: "PAI-WS-002",
    collections: ["workspace", "gifts"],
  },
  {
    id: "p56",
    slug: "weekly-planner",
    name: "Weekly Planner",
    category: "Workspace",
    categorySlug: "workspace",
    query: "planner",
    assetId: "asset_154",
    shortDescription: "A ruled planner for lists, dates, and the week's shape.",
    description:
      "An open weekly planner with ruled pages and a quiet layout. It sits on the desk with a pencil and a cup of coffee — the analog version of keeping the week in view.",
    features: ["Ruled weekly layout", "Lay-flat binding", "Desk and bag size", "Pencil-friendly paper"],
    specifications: { Type: "Planner", Layout: "Weekly", Binding: "Lay-flat", Use: "Desk" },
    price: 48,
    rating: 4.6,
    reviews: 57,
    stock: 31,
    sku: "PAI-WS-003",
    collections: ["workspace", "gifts"],
  },
  {
    id: "p57",
    slug: "laptop-stand",
    name: "Laptop Stand",
    category: "Workspace",
    categorySlug: "workspace",
    query: "laptop stand",
    shortDescription: "A raised stand that levels a laptop to a better line.",
    description:
      "An angled laptop stand that lifts the screen and frees the desk. Aluminum or wood-look, depending on the piece — either way, it makes a kitchen-table office feel less improvised.",
    features: ["Raised viewing angle", "Stable base", "Fits common laptops", "Folds or stores easily"],
    specifications: { Type: "Laptop stand", Angle: "Ergonomic lift", Use: "Home office", Storage: "Compact" },
    price: 64,
    rating: 4.5,
    reviews: 89,
    stock: 24,
    sku: "PAI-WS-004",
    collections: ["workspace"],
  },
  {
    id: "p58",
    slug: "canvas-laptop-sleeve",
    name: "Canvas Laptop Sleeve",
    category: "Workspace",
    categorySlug: "workspace",
    query: "laptop sleeve",
    shortDescription: "A padded sleeve that slides into a tote or pack.",
    description:
      "A canvas laptop sleeve with a soft interior. Carry it alone to a café, or slide it into a larger bag for the commute.",
    features: ["Padded interior", "Canvas exterior", "Slim profile", "Fits common laptop sizes"],
    specifications: { Material: "Canvas", Type: "Sleeve", Padding: "Yes", Use: "Laptop carry" },
    price: 42,
    rating: 4.4,
    reviews: 61,
    stock: 39,
    sku: "PAI-WS-005",
    collections: ["workspace", "travel"],
  },

  // Fitness extras
  {
    id: "p59",
    slug: "cork-yoga-block",
    name: "Cork Yoga Block",
    category: "Fitness & Wellness",
    categorySlug: "fitness-wellness",
    query: "yoga block",
    shortDescription: "A firm cork block for a more supported practice.",
    description:
      "A cork yoga block with a stable, slightly grippy face. It lives with the mat and makes floor practice a little more generous.",
    features: ["Natural cork", "Stable rectangular form", "Slight grip", "Pairs with a home mat"],
    specifications: { Material: "Cork", Form: "Block", Use: "Yoga support", Setting: "Home" },
    price: 18,
    rating: 4.5,
    reviews: 74,
    stock: 62,
    sku: "PAI-FT-003",
    collections: ["personal"],
  },
  {
    id: "p60",
    slug: "insulated-sports-bottle",
    name: "Insulated Sports Bottle",
    category: "Fitness & Wellness",
    categorySlug: "fitness-wellness",
    query: "sports bottle",
    shortDescription: "A bottle that stays cold through a walk or a workout.",
    description:
      "An insulated sports bottle with a secure lid. For the gym bag, the car, or the long walk that is the whole workout.",
    features: ["Insulated body", "Secure lid", "Carry-friendly size", "Daily hydration"],
    specifications: { Type: "Sports bottle", Insulation: "Yes", Lid: "Secure", Use: "Fitness and commute" },
    price: 28,
    rating: 4.6,
    reviews: 143,
    stock: 71,
    sku: "PAI-FT-004",
    collections: ["personal", "everyday"],
  },

  // Light tech
  {
    id: "p61",
    slug: "analog-alarm-clock",
    name: "Analog Alarm Clock",
    category: "Technology",
    categorySlug: "technology",
    query: "alarm clock",
    shortDescription: "A bedside clock that does not glow like a phone.",
    description:
      "An analog alarm clock with a quiet face and a simple set. For the nightstand that would rather not start the day with a screen.",
    features: ["Analog face", "Simple alarm set", "Bedside scale", "Quiet tick"],
    specifications: { Type: "Alarm clock", Display: "Analog", Placement: "Nightstand", Alarm: "Yes" },
    price: 36,
    rating: 4.4,
    reviews: 68,
    stock: 33,
    newArrival: true,
    sku: "PAI-TC-001",
    collections: ["home", "workspace"],
  },
  {
    id: "p62",
    slug: "room-bluetooth-speaker",
    name: "Room Bluetooth Speaker",
    category: "Technology",
    categorySlug: "technology",
    query: "bluetooth speaker",
    shortDescription: "A compact speaker for the kitchen or the patio table.",
    description:
      "A small Bluetooth speaker with a rounded, furniture-friendly form. It is for a Saturday playlist in the kitchen — not a stage.",
    features: ["Wireless Bluetooth", "Compact body", "Indoor everyday use", "Simple controls"],
    specifications: { Type: "Bluetooth speaker", Use: "Indoor", Form: "Compact", Controls: "On-device" },
    price: 79,
    rating: 4.5,
    reviews: 119,
    stock: 27,
    sku: "PAI-TC-002",
    collections: ["home", "entertain"],
  },

  // Gifts
  {
    id: "p63",
    slug: "curated-gift-box",
    name: "Curated Gift Box",
    category: "Gifts",
    categorySlug: "gifts",
    query: "gift box",
    shortDescription: "A ready-to-give box of small, useful things.",
    description:
      "A gift box assembled around a few well-chosen pieces — something to unwrap without the guesswork of a generic basket. Suitable for housewarmings and quiet thank-yous.",
    features: ["Ready to give", "Useful contents", "Simple presentation", "Fits a host or a friend"],
    specifications: { Type: "Gift box", Occasion: "Host and thanks", Presentation: "Boxed", Use: "Ready to wrap" },
    price: 64,
    rating: 4.7,
    reviews: 55,
    stock: 23,
    sku: "PAI-GF-001",
    collections: ["gifts"],
  },
  {
    id: "p64",
    slug: "wicker-picnic-basket",
    name: "Wicker Picnic Basket",
    category: "Gifts",
    categorySlug: "gifts",
    query: "picnic basket",
    shortDescription: "A lidded basket for a packed lunch or a park afternoon.",
    description:
      "A wicker picnic basket with a lid and a handle. For the park, the lake grass, or a backyard that is trying to feel like a destination.",
    features: ["Wicker construction", "Lidded top", "Carry handle", "Picnic and gift use"],
    specifications: { Material: "Wicker", Form: "Lidded basket", Carry: "Handle", Use: "Picnic" },
    price: 78,
    rating: 4.6,
    reviews: 47,
    stock: 19,
    newArrival: true,
    sku: "PAI-GF-002",
    collections: ["gifts", "outdoor", "entertain"],
  },
];

function pickAsset(item, avoid, seed) {
  if (item.assetId) {
    const pinned = libraryProducts().find((p) => p.id === item.assetId);
    if (pinned) return pinned;
  }
  for (const style of STYLES) {
    const hit = pick(item.query, { style, avoid, seed });
    if (hit) return hit;
  }
  return pick(item.query, { avoid, seed });
}

function tsValue(value, indent = 2) {
  const pad = " ".repeat(indent);
  if (value === undefined) return undefined;
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    if (typeof value[0] === "string") {
      return `[${value.map((v) => JSON.stringify(v)).join(", ")}]`;
    }
    const inner = value
      .map((item) => {
        const fields = Object.entries(item)
          .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
          .join(", ");
        return `${pad}  { ${fields} }`;
      })
      .join(",\n");
    return `[\n${inner},\n${pad}]`;
  }
  if (typeof value === "object" && value !== null) {
    const inner = Object.entries(value)
      .map(([k, v]) => `${pad}  ${JSON.stringify(k)}: ${JSON.stringify(v)}`)
      .join(",\n");
    return `{\n${inner},\n${pad}}`;
  }
  return JSON.stringify(value);
}

async function main() {
  fs.mkdirSync(PUBLIC_PRODUCTS, { recursive: true });
  for (const file of fs.readdirSync(PUBLIC_PRODUCTS)) {
    fs.unlinkSync(path.join(PUBLIC_PRODUCTS, file));
  }

  const used = [];
  const missing = [];
  const products = [];

  for (const [index, item] of catalog.entries()) {
    const avoid = used.map((u) => u.id);
    const primary = pickAsset(item, avoid, 1800 + index);
    if (!primary) {
      missing.push(item.slug + " :: " + item.query);
      continue;
    }
    used.push(primary);

    const dest1 = `${item.slug}-1.jpg`;
    fs.copyFileSync(absolutePath(primary), path.join(PUBLIC_PRODUCTS, dest1));

    const images = [`/products/${dest1}`];
    const seconds = pickMany(item.query, 2, { avoid: used.map((u) => u.id), seed: 2600 + index });
    const alt = seconds.find((s) => s.id !== primary.id);
    if (alt) {
      used.push(alt);
      const dest2 = `${item.slug}-2.jpg`;
      fs.copyFileSync(absolutePath(alt), path.join(PUBLIC_PRODUCTS, dest2));
      images.push(`/products/${dest2}`);
    }

    products.push({
      ...item,
      images,
      assetId: primary.id,
      assetName: primary.name,
      assetType: primary.productType,
      assetPath: primary.path,
      visual: primary.visualDescription,
    });

    console.log(
      `${item.slug.padEnd(28)} ← ${primary.id} ${primary.productType.padEnd(22)} ${primary.path}`
    );
  }

  if (missing.length) {
    console.error("\nUNMATCHED PRODUCTS:");
    missing.forEach((m) => console.error("  " + m));
    process.exit(1);
  }

  const body = products
    .map((p) => {
      const lines = [
        `    id: ${JSON.stringify(p.id)},`,
        `    slug: ${JSON.stringify(p.slug)},`,
        `    name: ${JSON.stringify(p.name)},`,
        `    category: ${JSON.stringify(p.category)},`,
        `    categorySlug: ${JSON.stringify(p.categorySlug)},`,
        `    images: ${tsValue(p.images)},`,
        `    description: ${JSON.stringify(p.description)},`,
        `    shortDescription: ${JSON.stringify(p.shortDescription)},`,
        `    features: ${tsValue(p.features)},`,
        `    specifications: ${tsValue(p.specifications, 4)},`,
        `    price: ${p.price},`,
      ];
      if (p.salePrice) lines.push(`    salePrice: ${p.salePrice},`);
      lines.push(`    rating: ${p.rating},`);
      lines.push(`    reviews: ${p.reviews},`);
      lines.push(`    stock: ${p.stock},`);
      if (p.badge) lines.push(`    badge: ${JSON.stringify(p.badge)},`);
      if (p.featured) lines.push(`    featured: true,`);
      if (p.bestseller) lines.push(`    bestseller: true,`);
      if (p.newArrival) lines.push(`    newArrival: true,`);
      lines.push(`    sku: ${JSON.stringify(p.sku)},`);
      if (p.variants) lines.push(`    variants: ${tsValue(p.variants, 4)},`);
      if (p.collections) lines.push(`    collections: ${tsValue(p.collections)},`);
      return `  {\n${lines.join("\n")}\n  }`;
    })
    .join(",\n");

  const file = `import { Product } from "@/types";

export const products: Product[] = [
${body},
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsByCollection(collection: string): Product[] {
  return products.filter((p) => p.collections?.includes(collection));
}

export function getProductsBySlugs(slugs: readonly string[]): Product[] {
  return slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => p !== undefined);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestsellerProducts(): Product[] {
  return products.filter((p) => p.bestseller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.newArrival);
}

export function getDealProducts(): Product[] {
  return products.filter((p) => p.salePrice);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q)
  );
}

export function getRelatedProducts(product: Product, limit = 8): Product[] {
  const sameCategory = products.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const rest = products.filter(
    (p) => p.id !== product.id && p.categorySlug !== product.categorySlug
  );
  return [...sameCategory, ...rest].slice(0, limit);
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice ?? product.price;
}
`;

  fs.writeFileSync(OUT_FILE, file);
  console.log(`\nWrote ${products.length} products to data/products.ts`);
  console.log(`Copied ${fs.readdirSync(PUBLIC_PRODUCTS).length} images to public/products`);
  console.log(`Reused concepts: ${products.filter((p) => p.reused).length} / ${products.length}`);

  const byCat = {};
  for (const p of products) byCat[p.categorySlug] = (byCat[p.categorySlug] || 0) + 1;
  console.log("\nBy category:");
  Object.entries(byCat).forEach(([k, v]) => console.log(`  ${k}: ${v}`));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
