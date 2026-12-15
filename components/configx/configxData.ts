/* Content of the ConfigX page (/products/configx). It was a static copy of the live site's page; it is now written here, so the copy,
   the figures and the images can be changed in one place. The wording is the live page's, unchanged. */

const IMG = (n: string) => `/configx/${n}`;

export const PALETTE = {
  paper: "#FCFCFC", cream: "#FCF3D6", ink: "#1C1A15", muted: "#545454", border: "#D9D3C9", line: "#E4DFD5", yellow: "#FFD400", yellowHover: "#E6BF00", text: "#2B2923",
};

/* one quiet accent for icons, badges and panels: warm grey with dark ink. Yellow is kept for buttons and the highlights in headings. */
export const NEUTRAL = { tint: "#F3F0EA", ink: "#1C1A15" } as const;

export const HERO = {
  eyebrow: "ConfigX · Visual product configuration platform",
  title: "Make complex products easier to buy.",
  lead: "Configure products, visualize every option, calculate the right price, create accurate quotes, and move directly to purchase.",
  slides: [
    { src: IMG("cpq-hero-enclosure.png"), alt: "Industrial enclosure configurator with live pricing" },
    { src: IMG("cpq-hero-sofa.png"), alt: "Modular sofa configurator with live pricing" },
    { src: IMG("cpq-hero-gate.png"), alt: "Sliding gate configurator with live pricing" },
    { src: IMG("cpq-hero-scooter.png"), alt: "Electric scooter configurator with live pricing" },
    { src: IMG("cpq-hero-door-system.png"), alt: "Curtain wall door system configurator with live pricing" },
  ],
  capabilities: [
    { icon: "cube", label: "Product configuration" },
    { icon: "squares", label: "Visualization" },
    { icon: "document", label: "Pricing and quotes" },
    { icon: "cart", label: "Commerce" },
  ],
  tagline: ["One platform.", "Endless possibilities."],
  primary: "Request a demo",
};

export const CHALLENGE = {
  eyebrow: "The Challenge",
  title: ["The more configurable the product, ", "the harder it is to sell."] as const,
  text: "Product rules, pricing and technical specifications sit in disconnected systems and manual processes, and three groups feel it.",
  problems: [
    { key: "sales", who: "Sales teams", text: "Spend their time building quotes.", img: IMG("sales-team.jpg"), alt: "A salesperson and a client look at a laptop together", pos: "50% 30%" },
    { key: "experts", who: "Product experts", text: "Become the bottleneck.", img: IMG("product-experts.jpg"), alt: "Colleagues examine product designs on a computer screen", pos: "50% 45%" },
    { key: "customers", who: "Customers", text: "Struggle to understand what they are buying.", img: IMG("customer.jpg"), alt: "A man works at a laptop at a table", pos: "50% 28%" },
  ],
  link: { label: "See the solution", href: "#solution" },
};

export const SOLUTIONS = {
  eyebrow: "The Solution",
  title: ["Configure products. Sell them ", "your way."] as const,
  lead: "Bring product configuration, visualization and commercial workflows together on a platform.",
  /* four capabilities, in the order of the steps. Visualization shows its three views on the picture. */
  cards: [
    { title: "Product configuration", subtitle: "Bring product complexity into focus.", text: "Create guided experiences where options, dependencies and constraints follow your product rules.", tags: ["Options", "Dependencies", "Constraints"], img: IMG("cpq-solution-visual-configuration.png"), views: null },
    { title: "Visualization", subtitle: "See the result before the buyer decides.", text: "Show the configured product in 2D for dimensions and layouts, in 3D with materials and finishes, and in AR for scale and placement.", tags: ["2D", "3D", "AR"], img: IMG("cpq-solution-3d-configurator.png"), views: [{ label: "2D", img: IMG("cpq-solution-2d-configurator.png"), alt: "2D view with dimensions and layouts" }, { label: "3D", img: IMG("cpq-solution-3d-configurator.png"), alt: "3D view with materials and finishes" }, { label: "AR", img: IMG("cpq-solution-ar-configurator.png"), alt: "AR view for scale and placement" }] },
    { title: "Pricing and quotes", subtitle: "Turn configuration into a quote.", text: "Apply pricing rules, discounts and approvals as options change, and send a quote that matches the configuration.", tags: ["CPQ", "Discounts", "Approvals"], img: IMG("cpq-solution-cpq.png"), views: null },
    { title: "Commerce", subtitle: "Take configured products to checkout.", text: "A complete buying experience for customers, dealers and sales teams, from cart to order.", tags: ["B2B", "B2C", "Cart", "Checkout"], img: IMG("cpq-solution-commerce.png"), views: null },
  ],
};

export const FLOW = {
  eyebrow: "How ConfigX works",
  title: "Product experts set the rules, and sales teams quote from them",
  lead: "Dealers and customers follow them too, through self-service and your online store.",
  steps: [
    { title: "Define", who: "Product experts", text: "Set the options, dependencies, constraints and pricing rules that sellers work within." },
    { title: "Configure", who: "Sales teams, dealers and customers", text: "Select options with the buyer, or let buyers configure on their own, guided to combinations that work." },
    { title: "Visualize", who: "Sales teams and customers", text: "Show the buyer the configured product in 2D, 3D and AR before they decide." },
    { title: "Price and quote", who: "Sales teams and dealers", text: "Pricing, discounts and approvals follow your rules as options change, and the quote matches the configuration." },
    { title: "Order", who: "Customers, dealers and sales teams", text: "Carry the final configuration into the cart, checkout and your order workflow." },
  ],
  angles: ["cpq-product-angle-tl.png", "cpq-product-angle-tr.png", "cpq-product-angle-bl.png", "cpq-product-angle-br.png"].map(IMG),
  integrationsLabel: "Connected to your business systems",
  integrations: [
    { icon: "database", label: "ERP" }, { icon: "users", label: "CRM" }, { icon: "cube", label: "PIM" },
    { icon: "wrench", label: "CAD & Engineering" }, { icon: "cart", label: "Commerce" }, { icon: "gear", label: "Production" },
  ],
};

export const INDUSTRIES = {
  eyebrow: "Built for real industries",
  title: ["Built for products that need ", "configuration."] as const,
  lead: "From highly configurable consumer products to complex industrial systems, support the way your customers buy.",
  items: [
    { icon: "armchair", label: "Furniture & interiors", img: IMG("cpq-industry-furniture.jpg") },
    { icon: "buildings", label: "Building products", img: IMG("cpq-industry-building.jpg") },
    { icon: "car", label: "Automotive", img: IMG("cpq-industry-automotive.jpg") },
    { icon: "factory", label: "Industrial equipment", img: IMG("cpq-industry-industrial.jpg") },
    { icon: "gear", label: "Manufacturing", img: IMG("cpq-industry-manufacturing.jpg") },
    { icon: "package", label: "Consumer products", img: IMG("cpq-industry-consumer.jpg") },
  ],
};

export const CTA = {
  eyebrow: "Let's build what's next",
  title: ["Ready to simplify complex product sales", "?"] as const,
  text: "See how configuration, visualization, pricing, quoting and commerce can work as one process.",
};
