export const BRAND = {
  orange: "#ff4500",
  charcoal: "#1c1c1c",
  violet: "#1a0b1f",
  chrome: "#4a4a4a",
  gold: "#d4af37",
  white: "#f5f5f5",
  black: "#0a0a0a",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
];

export const MOCK_BLOG_POSTS = [
  {
    id: "1",
    slug: "welcome-to-vlad-store",
    title: "Welcome to VLAD Store",
    excerpt:
      "VLAD is not your average store. Built for a select few, every product is curated with intent.",
    date: "April 18, 2025",
    readTime: "3 min read",
  },
  {
    id: "2",
    slug: "how-membership-works",
    title: "How Membership Works",
    excerpt:
      "Our approval-based model ensures every member belongs here. Here's what to expect after you apply.",
    date: "April 20, 2025",
    readTime: "5 min read",
  },
  {
    id: "3",
    slug: "what-we-carry",
    title: "What We Carry",
    excerpt:
      "From rare finds to everyday essentials — the VLAD catalogue is updated regularly by our team.",
    date: "April 22, 2025",
    readTime: "4 min read",
  },
];

export const MOCK_PRODUCTS = [
  {
    id: "1",
    name: "Obsidian Jacket",
    price: 279,
    tag: "New Arrival",
  },
  {
    id: "2",
    name: "Chrome Series Watch",
    price: 540,
    tag: "Members Pick",
  },
  {
    id: "3",
    name: "Midnight Tote",
    price: 145,
    tag: "Limited",
  },
  {
    id: "4",
    name: "Brutalist Sneaker",
    price: 320,
    tag: "Exclusive",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Submit Your Details",
    description:
      "Fill out the registration form with your information. Your request goes directly to our admin team.",
  },
  {
    step: "02",
    title: "Await Approval",
    description:
      "Our team reviews every application manually. You will be notified once a decision is made.",
  },
  {
    step: "03",
    title: "Receive Your Code",
    description:
      "If approved, a unique access code is mailed to you. Guard it — it is your key to the store.",
  },
  {
    step: "04",
    title: "Start Shopping",
    description:
      "Use your code to log in and unlock the full VLAD catalogue. Members-only pricing included.",
  },
];

export type BillingCycle = "monthly" | "yearly";

export interface PricingPlan {
  id: string;
  name: string;
  tag: string | null;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    tag: null,
    description: "For individuals getting their first taste of the VLAD catalogue.",
    monthlyPrice: 19,
    yearlyPrice: 180,
    highlighted: false,
    cta: "Apply for Starter",
    features: [
      "Access to standard catalogue",
      "Up to 5 orders per month",
      "Email support",
      "Member pricing on all products",
      "Access code on approval",
    ],
  },
  {
    id: "member",
    name: "Member",
    tag: "Most Popular",
    description: "The full VLAD experience. Preferred by most of our approved members.",
    monthlyPrice: 49,
    yearlyPrice: 468,
    highlighted: true,
    cta: "Apply for Member",
    features: [
      "Everything in Starter",
      "Unlimited orders per month",
      "Priority admin review",
      "Early access to new arrivals",
      "Dedicated account manager",
      "Members-only drops & exclusives",
    ],
  },
  {
    id: "elite",
    name: "Elite",
    tag: "Invite Only",
    description: "Reserved for high-volume members and long-standing accounts.",
    monthlyPrice: 99,
    yearlyPrice: 948,
    highlighted: false,
    cta: "Request Elite Access",
    features: [
      "Everything in Member",
      "Personal shopping concierge",
      "Custom order requests",
      "VIP event invitations",
      "White-glove delivery",
      "Direct line to VLAD team",
    ],
  },
];

export const FAQS = [
  {
    q: "How does the approval process work?",
    a: "After you apply, our admin team reviews your details manually. If approved, a unique access code is sent to your email. This code is required for login and purchases.",
  },
  {
    q: "Can I switch plans after approval?",
    a: "Yes. You can upgrade or downgrade at any time from your account dashboard. Changes take effect at the start of your next billing cycle.",
  },
  {
    q: "What happens if I lose my access code?",
    a: "Contact our support team with your registered email. After identity verification, a new code will be issued within 24 hours.",
  },
  {
    q: "Is there a free trial?",
    a: "We do not offer a free trial. Access to VLAD is membership-based and subject to approval. The Starter plan is the lowest entry point.",
  },
  {
    q: "How much do I save on yearly billing?",
    a: "Yearly billing gives you roughly two months free compared to paying monthly. The exact saving is shown on each plan when you toggle to yearly.",
  },
];


// ── Add these to your @/constants/index.ts ──────────────────────────

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  content: BlogSection[];
}

export interface BlogSection {
  type: "paragraph" | "heading" | "quote" | "list";
  text?: string;
  items?: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "welcome-to-vlad-store",
    title: "Welcome to VLAD Store",
    excerpt:
      "VLAD is not your average store. Built for a select few, every product is curated with intent.",
    date: "April 18, 2025",
    readTime: "3 min read",
    category: "Announcements",
    content: [
      {
        type: "paragraph",
        text: "VLAD was built on a single principle: not everyone deserves access. That is not arrogance — it is curation. Every product we carry, every member we approve, is a deliberate decision.",
      },
      {
        type: "heading",
        text: "What Makes VLAD Different",
      },
      {
        type: "paragraph",
        text: "Most stores are built for volume. VLAD is built for quality. We keep our member count intentionally small so that the experience never gets diluted. When you receive your access code, you are joining a group of people who have been evaluated and chosen.",
      },
      {
        type: "quote",
        text: "Access is earned, not given. That is the foundation every decision at VLAD is built on.",
      },
      {
        type: "paragraph",
        text: "Our catalogue is updated regularly by the core team. Every item goes through a review process before it is listed. We do not add products to fill space.",
      },
      {
        type: "heading",
        text: "How to Get Started",
      },
      {
        type: "list",
        items: [
          "Submit your application through the Register page.",
          "Our admin team reviews your details within 48 hours.",
          "If approved, your unique access code is sent by email.",
          "Use the code to log in and start browsing the full catalogue.",
        ],
      },
      {
        type: "paragraph",
        text: "We are glad you found us. Whether or not you are approved, you now know what VLAD stands for.",
      },
    ],
  },
  {
    id: "2",
    slug: "how-membership-works",
    title: "How Membership Works",
    excerpt:
      "Our approval-based model ensures every member belongs here. Here is what to expect after you apply.",
    date: "April 20, 2025",
    readTime: "5 min read",
    category: "Membership",
    content: [
      {
        type: "paragraph",
        text: "When you apply to VLAD, you are not creating a standard account. You are submitting a request to join a curated community. Our process is deliberate and our standards are consistent.",
      },
      {
        type: "heading",
        text: "The Review Process",
      },
      {
        type: "paragraph",
        text: "Every application is reviewed manually by our admin team. We look at the information provided and make a decision based on fit. There is no automated filter — a human reads every form.",
      },
      {
        type: "quote",
        text: "Every application is a conversation starter. We take it seriously.",
      },
      {
        type: "heading",
        text: "What Happens After Approval",
      },
      {
        type: "list",
        items: [
          "You receive an email with your unique access code.",
          "Store the code securely — it is tied to your account.",
          "Use it to log in at any time from any device.",
          "Your chosen plan billing begins immediately upon approval.",
        ],
      },
      {
        type: "paragraph",
        text: "If your application is not approved, you will also receive an email explaining the decision. You may reapply after 30 days.",
      },
    ],
  },
  {
    id: "3",
    slug: "what-we-carry",
    title: "What We Carry",
    excerpt:
      "From rare finds to everyday essentials — the VLAD catalogue is updated regularly by our team.",
    date: "April 22, 2025",
    readTime: "4 min read",
    category: "Catalogue",
    content: [
      {
        type: "paragraph",
        text: "The VLAD catalogue is not static. We add, remove, and rotate products based on quality, availability, and member demand. Nothing sits on the shelf indefinitely.",
      },
      {
        type: "heading",
        text: "Our Selection Criteria",
      },
      {
        type: "list",
        items: [
          "Every product must meet our internal quality standard.",
          "We prioritise items that are difficult to find elsewhere.",
          "Member feedback directly influences what stays in the catalogue.",
          "Seasonal rotations happen quarterly.",
        ],
      },
      {
        type: "quote",
        text: "We carry what we would buy ourselves. Nothing more, nothing less.",
      },
      {
        type: "paragraph",
        text: "As a member, you get early access notifications when new items are added. Elite members receive direct previews before anything goes live to the wider catalogue.",
      },
      {
        type: "heading",
        text: "Requesting Products",
      },
      {
        type: "paragraph",
        text: "Member plan holders can submit product requests through their account dashboard. We review all requests and respond within 7 days. While we cannot fulfil every request, we take every one seriously.",
      },
    ],
  },
];


// ── Add these to your @/constants/index.ts ──────────────────────────

export type ProductCategory =
  | "All"
  | "Apparel"
  | "Accessories"
  | "Footwear"
  | "Lifestyle";

export type ProductSortOption = "newest" | "price-asc" | "price-desc";

export interface ProductVariant {
  label: string;
  available: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  tag: string;
  description: string;
  details: string[];
  variants: ProductVariant[];
  images: number; // number of placeholder slots
  inStock: boolean;
  isNew: boolean;
  createdAt: string; // ISO date string for sort by newest
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "All",
  "Apparel",
  "Accessories",
  "Footwear",
  "Lifestyle",
];

export const PRODUCT_SORT_OPTIONS: { label: string; value: ProductSortOption }[] = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Obsidian Jacket",
    price: 279,
    category: "Apparel",
    tag: "New Arrival",
    description:
      "A heavyweight outer layer built for the city. Obsidian-treated shell fabric, sealed seams, and a clean silhouette that does not compromise on function.",
    details: [
      "100% treated nylon shell",
      "Sealed seams, water-resistant finish",
      "Two internal zip pockets",
      "Relaxed fit — size up for a roomier look",
      "Dry clean only",
    ],
    variants: [
      { label: "XS", available: true },
      { label: "S", available: true },
      { label: "M", available: true },
      { label: "L", available: true },
      { label: "XL", available: false },
    ],
    images: 3,
    inStock: true,
    isNew: true,
    createdAt: "2025-04-20",
  },
  {
    id: "2",
    name: "Chrome Series Watch",
    price: 540,
    category: "Accessories",
    tag: "Members Pick",
    description:
      "Brushed chrome casing, sapphire crystal glass, and a minimalist dial. The Chrome Series watch is designed for people who do not need to announce the time.",
    details: [
      "316L stainless steel case",
      "Sapphire crystal glass",
      "Japanese quartz movement",
      "Water resistant to 50m",
      "Comes with two interchangeable straps",
    ],
    variants: [
      { label: "38mm", available: true },
      { label: "42mm", available: true },
    ],
    images: 4,
    inStock: true,
    isNew: false,
    createdAt: "2025-03-14",
  },
  {
    id: "3",
    name: "Midnight Tote",
    price: 145,
    category: "Accessories",
    tag: "Limited",
    description:
      "A structured carry-all in midnight canvas. Large enough for a laptop and daily essentials, minimal enough to work with anything.",
    details: [
      "Heavy canvas exterior",
      "Full grain leather handles",
      "Internal zip compartment + two slip pockets",
      "Fits up to 15-inch laptop",
      "Limited run — 200 units only",
    ],
    variants: [
      { label: "Black", available: true },
      { label: "Charcoal", available: true },
    ],
    images: 2,
    inStock: true,
    isNew: false,
    createdAt: "2025-02-28",
  },
  {
    id: "4",
    name: "Brutalist Sneaker",
    price: 320,
    category: "Footwear",
    tag: "Exclusive",
    description:
      "Chunky sole, premium leather upper, and a construction that ages well. The Brutalist is built to be worn hard and worn long.",
    details: [
      "Full grain leather upper",
      "Rubber lug sole",
      "Padded ankle collar",
      "Removable insole",
      "Resoleable construction",
    ],
    variants: [
      { label: "UK 7", available: true },
      { label: "UK 8", available: true },
      { label: "UK 9", available: true },
      { label: "UK 10", available: true },
      { label: "UK 11", available: false },
    ],
    images: 3,
    inStock: true,
    isNew: false,
    createdAt: "2025-01-10",
  },
  {
    id: "5",
    name: "Void Crew Neck",
    price: 95,
    category: "Apparel",
    tag: "New Arrival",
    description:
      "Heavyweight 400gsm fleece in a true void black. No branding. No noise. Just fabric and fit.",
    details: [
      "400gsm 100% cotton fleece",
      "Garment dyed — void black",
      "Boxy, relaxed fit",
      "Ribbed cuffs and hem",
      "Machine wash cold",
    ],
    variants: [
      { label: "S", available: true },
      { label: "M", available: true },
      { label: "L", available: true },
      { label: "XL", available: true },
    ],
    images: 2,
    inStock: true,
    isNew: true,
    createdAt: "2025-04-22",
  },
  {
    id: "6",
    name: "Monolith Candle",
    price: 68,
    category: "Lifestyle",
    tag: "Members Pick",
    description:
      "A 60-hour burn candle in concrete form. Cedar, black pepper, and vetiver. Designed to fill a room without demanding attention.",
    details: [
      "Soy wax blend",
      "60-hour burn time",
      "Concrete vessel — reusable",
      "Cedar, black pepper, vetiver scent",
      "Hand-poured in small batches",
    ],
    variants: [
      { label: "Single", available: true },
      { label: "Set of 3", available: true },
    ],
    images: 2,
    inStock: true,
    isNew: false,
    createdAt: "2025-03-01",
  },
  {
    id: "7",
    name: "Steel Card Wallet",
    price: 89,
    category: "Accessories",
    tag: "New Arrival",
    description:
      "Machined aluminium, RFID blocking, holds up to 12 cards. Slim enough to disappear into a front pocket.",
    details: [
      "Aircraft grade aluminium",
      "RFID blocking",
      "Holds 6-12 cards",
      "3.2mm slim profile",
      "Lifetime warranty",
    ],
    variants: [
      { label: "Raw Aluminium", available: true },
      { label: "Matte Black", available: true },
      { label: "Gunmetal", available: false },
    ],
    images: 2,
    inStock: true,
    isNew: true,
    createdAt: "2025-04-18",
  },
  {
    id: "8",
    name: "Phantom Parka",
    price: 420,
    category: "Apparel",
    tag: "Limited",
    description:
      "A long-body parka in phantom grey. Fill-down insulated, storm-ready, and precise in construction. Built for winters that mean business.",
    details: [
      "Fill-down insulation, 700 fill power",
      "Phantom grey ripstop shell",
      "Detachable hood",
      "YKK zippers throughout",
      "Limited to 150 units globally",
    ],
    variants: [
      { label: "S", available: false },
      { label: "M", available: true },
      { label: "L", available: true },
      { label: "XL", available: true },
    ],
    images: 3,
    inStock: true,
    isNew: false,
    createdAt: "2025-02-05",
  },
];


// ── Add these to your @/constants/index.ts ──────────────────────────

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";
export type TransactionType = "credit" | "debit";

export interface OrderItem {
  productId: string;
  name: string;
  variant: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  reference: string;
  date: string;
  status: OrderStatus;
  total: number;
  items: OrderItem[];
}

export interface CartItem {
  productId: string;
  name: string;
  variant: string;
  price: number;
  quantity: number;
  category: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  balance: number;
}

export interface AccountStats {
  totalOrders: number;
  walletBalance: number;
  membershipPlan: string;
  membershipStatus: "active" | "pending" | "suspended";
  memberSince: string;
  accessCode: string;
}

// ── Mock Data ────────────────────────────────────────────────────────

export const ACCOUNT_STATS: AccountStats = {
  totalOrders: 14,
  walletBalance: 320.5,
  membershipPlan: "Member",
  membershipStatus: "active",
  memberSince: "January 2025",
  accessCode: "VLAD-7X92-KP44",
};

export const ACCOUNT_ORDERS: Order[] = [
  {
    id: "ord-1",
    reference: "VLD-20250418-001",
    date: "April 18, 2025",
    status: "delivered",
    total: 374,
    items: [
      { productId: "1", name: "Obsidian Jacket", variant: "M", price: 279, quantity: 1 },
      { productId: "7", name: "Steel Card Wallet", variant: "Matte Black", price: 89, quantity: 1 },
      { productId: "6", name: "Monolith Candle", variant: "Single", price: 6, quantity: 1 },
    ],
  },
  {
    id: "ord-2",
    reference: "VLD-20250401-002",
    date: "April 1, 2025",
    status: "shipped",
    total: 540,
    items: [
      { productId: "2", name: "Chrome Series Watch", variant: "42mm", price: 540, quantity: 1 },
    ],
  },
  {
    id: "ord-3",
    reference: "VLD-20250315-003",
    date: "March 15, 2025",
    status: "delivered",
    total: 415,
    items: [
      { productId: "4", name: "Brutalist Sneaker", variant: "UK 9", price: 320, quantity: 1 },
      { productId: "3", name: "Midnight Tote", variant: "Black", price: 95, quantity: 1 },
    ],
  },
  {
    id: "ord-4",
    reference: "VLD-20250210-004",
    date: "February 10, 2025",
    status: "delivered",
    total: 95,
    items: [
      { productId: "5", name: "Void Crew Neck", variant: "L", price: 95, quantity: 1 },
    ],
  },
  {
    id: "ord-5",
    reference: "VLD-20250422-005",
    date: "April 22, 2025",
    status: "processing",
    total: 420,
    items: [
      { productId: "8", name: "Phantom Parka", variant: "L", price: 420, quantity: 1 },
    ],
  },
];

export const ACCOUNT_CART_ITEMS: CartItem[] = [
  {
    productId: "1",
    name: "Obsidian Jacket",
    variant: "L",
    price: 279,
    quantity: 1,
    category: "Apparel",
  },
  {
    productId: "2",
    name: "Chrome Series Watch",
    variant: "42mm",
    price: 540,
    quantity: 1,
    category: "Accessories",
  },
  {
    productId: "6",
    name: "Monolith Candle",
    variant: "Set of 3",
    price: 68,
    quantity: 2,
    category: "Lifestyle",
  },
];

export const ACCOUNT_TRANSACTIONS: Transaction[] = [
  {
    id: "txn-1",
    date: "April 22, 2025",
    description: "Top-up via bank transfer",
    amount: 500,
    type: "credit",
    balance: 820.5,
  },
  {
    id: "txn-2",
    date: "April 18, 2025",
    description: "Order VLD-20250418-001",
    amount: 374,
    type: "debit",
    balance: 320.5,
  },
  {
    id: "txn-3",
    date: "April 1, 2025",
    description: "Order VLD-20250401-002",
    amount: 540,
    type: "debit",
    balance: 694.5,
  },
  {
    id: "txn-4",
    date: "March 20, 2025",
    description: "Top-up via bank transfer",
    amount: 1000,
    type: "credit",
    balance: 1234.5,
  },
  {
    id: "txn-5",
    date: "March 15, 2025",
    description: "Order VLD-20250315-003",
    amount: 415,
    type: "debit",
    balance: 234.5,
  },
];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pending",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  pending: "text-[#d4af37] border-[#d4af37]",
  processing: "text-[#4a9eff] border-[#4a9eff]",
  shipped: "text-[#ff4500] border-[#ff4500]",
  delivered: "text-[#22c55e] border-[#22c55e]",
  cancelled: "text-[#4a4a4a] border-[#4a4a4a]",
};


// ── Add these to your @/constants/index.ts ──────────────────────────

export type AdminUserStatus = "pending" | "approved" | "rejected";
export type AdminOrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

export interface AdminUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  plan: string;
  status: AdminUserStatus;
  referralCode?: string;
  appliedAt: string;
  approvedAt?: string;
  accessCode?: string;
  totalOrders: number;
  totalSpent: number;
}

export interface AdminOrder {
  id: string;
  reference: string;
  userId: string;
  userName: string;
  userEmail: string;
  date: string;
  status: AdminOrderStatus;
  total: number;
  items: { name: string; variant: string; qty: number; price: number }[];
}

export interface AdminProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  tag: string;
  inStock: boolean;
  visible: boolean;
  createdAt: string;
}

export interface AdminBlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  published: boolean;
}

export interface AdminStats {
  totalUsers: number;
  activeMembers: number;
  pendingApprovals: number;
  totalOrders: number;
  totalRevenue: number;
}

// ── Mock Data ────────────────────────────────────────────────────────

export const ADMIN_STATS: AdminStats = {
  totalUsers: 1248,
  activeMembers: 1102,
  pendingApprovals: 17,
  totalOrders: 8943,
  totalRevenue: 1284750,
};

export const ADMIN_USERS: AdminUser[] = [
  { id: "u1", fullName: "Marcus Osei", email: "marcus@example.com", phone: "+1 202 555 0101", plan: "Member", status: "pending", appliedAt: "April 25, 2025", totalOrders: 0, totalSpent: 0 },
  { id: "u2", fullName: "Zara Lindqvist", email: "zara@example.com", phone: "+44 7700 900123", plan: "Elite", status: "pending", referralCode: "VLAD-FR34", appliedAt: "April 24, 2025", totalOrders: 0, totalSpent: 0 },
  { id: "u3", fullName: "Aiden Nakamura", email: "aiden@example.com", phone: "+81 90 1234 5678", plan: "Starter", status: "pending", appliedAt: "April 23, 2025", totalOrders: 0, totalSpent: 0 },
  { id: "u4", fullName: "Priya Menon", email: "priya@example.com", phone: "+91 98765 43210", plan: "Member", status: "approved", appliedAt: "March 10, 2025", approvedAt: "March 12, 2025", accessCode: "VLAD-9X12-MN88", totalOrders: 7, totalSpent: 1843 },
  { id: "u5", fullName: "Leon Beaumont", email: "leon@example.com", phone: "+33 6 12 34 56 78", plan: "Elite", status: "approved", appliedAt: "February 5, 2025", approvedAt: "February 6, 2025", accessCode: "VLAD-2K77-QR19", totalOrders: 22, totalSpent: 8430 },
  { id: "u6", fullName: "Fatima Al-Rashid", email: "fatima@example.com", phone: "+971 50 123 4567", plan: "Starter", status: "rejected", appliedAt: "April 20, 2025", totalOrders: 0, totalSpent: 0 },
];

export const ADMIN_ORDERS: AdminOrder[] = [
  { id: "ao1", reference: "VLD-20250422-005", userId: "u5", userName: "Leon Beaumont", userEmail: "leon@example.com", date: "April 22, 2025", status: "processing", total: 420, items: [{ name: "Phantom Parka", variant: "L", qty: 1, price: 420 }] },
  { id: "ao2", reference: "VLD-20250420-004", userId: "u4", userName: "Priya Menon", userEmail: "priya@example.com", date: "April 20, 2025", status: "shipped", total: 374, items: [{ name: "Obsidian Jacket", variant: "M", qty: 1, price: 279 }, { name: "Steel Card Wallet", variant: "Matte Black", qty: 1, price: 89 }, { name: "Monolith Candle", variant: "Single", qty: 1, price: 68 }] },
  { id: "ao3", reference: "VLD-20250418-003", userId: "u5", userName: "Leon Beaumont", userEmail: "leon@example.com", date: "April 18, 2025", status: "delivered", total: 540, items: [{ name: "Chrome Series Watch", variant: "42mm", qty: 1, price: 540 }] },
  { id: "ao4", reference: "VLD-20250410-002", userId: "u4", userName: "Priya Menon", userEmail: "priya@example.com", date: "April 10, 2025", status: "delivered", total: 415, items: [{ name: "Brutalist Sneaker", variant: "UK 9", qty: 1, price: 320 }, { name: "Midnight Tote", variant: "Black", qty: 1, price: 95 }] },
  { id: "ao5", reference: "VLD-20250405-001", userId: "u5", userName: "Leon Beaumont", userEmail: "leon@example.com", date: "April 5, 2025", status: "cancelled", total: 95, items: [{ name: "Void Crew Neck", variant: "L", qty: 1, price: 95 }] },
];

export const ADMIN_PRODUCTS: AdminProduct[] = [
  { id: "1", name: "Obsidian Jacket", category: "Apparel", price: 279, tag: "New Arrival", inStock: true, visible: true, createdAt: "April 20, 2025" },
  { id: "2", name: "Chrome Series Watch", category: "Accessories", price: 540, tag: "Members Pick", inStock: true, visible: true, createdAt: "March 14, 2025" },
  { id: "3", name: "Midnight Tote", category: "Accessories", price: 145, tag: "Limited", inStock: true, visible: true, createdAt: "February 28, 2025" },
  { id: "4", name: "Brutalist Sneaker", category: "Footwear", price: 320, tag: "Exclusive", inStock: true, visible: true, createdAt: "January 10, 2025" },
  { id: "5", name: "Void Crew Neck", category: "Apparel", price: 95, tag: "New Arrival", inStock: true, visible: true, createdAt: "April 22, 2025" },
  { id: "6", name: "Monolith Candle", category: "Lifestyle", price: 68, tag: "Members Pick", inStock: true, visible: false, createdAt: "March 1, 2025" },
  { id: "7", name: "Steel Card Wallet", category: "Accessories", price: 89, tag: "New Arrival", inStock: true, visible: true, createdAt: "April 18, 2025" },
  { id: "8", name: "Phantom Parka", category: "Apparel", price: 420, tag: "Limited", inStock: true, visible: true, createdAt: "February 5, 2025" },
];

export const ADMIN_BLOG_POSTS: AdminBlogPost[] = [
  { id: "b1", title: "Welcome to VLAD Store", slug: "welcome-to-vlad-store", category: "Announcements", date: "April 18, 2025", published: true },
  { id: "b2", title: "How Membership Works", slug: "how-membership-works", category: "Membership", date: "April 20, 2025", published: true },
  { id: "b3", title: "What We Carry", slug: "what-we-carry", category: "Catalogue", date: "April 22, 2025", published: true },
  { id: "b4", title: "Elite Access — What It Means", slug: "elite-access", category: "Membership", date: "April 25, 2025", published: false },
];

export const ADMIN_ORDER_STATUS_COLORS: Record<AdminOrderStatus, string> = {
  pending: "text-[#d4af37] border-[#d4af37]",
  processing: "text-[#4a9eff] border-[#4a9eff]",
  shipped: "text-[#ff4500] border-[#ff4500]",
  delivered: "text-[#22c55e] border-[#22c55e]",
  cancelled: "text-[#4a4a4a] border-[#4a4a4a]",
};

export const ADMIN_USER_STATUS_COLORS: Record<AdminUserStatus, string> = {
  pending: "text-[#d4af37] border-[#d4af37]",
  approved: "text-[#22c55e] border-[#22c55e]",
  rejected: "text-red-500 border-red-500",
};