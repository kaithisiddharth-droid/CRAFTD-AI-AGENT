const PRODUCTS = [
    { id: 1, name: "Sneakers", emoji: "👟", category: "Footwear", desc: "Design your sole story", colors: ["#FF6B35", "#1A1A2E", "#E8D5B7"], tags: ["casual", "sport", "street"] },
    { id: 2, name: "Hoodie", emoji: "🧥", category: "Apparel", desc: "Wear your vibe", colors: ["#2D6A4F", "#D4A373", "#1A1A2E"], tags: ["cozy", "streetwear", "minimal"] },
    { id: 3, name: "Tote Bag", emoji: "👜", category: "Accessories", desc: "Carry your aesthetic", colors: ["#E63946", "#F4D03F", "#1A1A2E"], tags: ["eco", "fashion", "art"] },
    { id: 4, name: "Watch", emoji: "⌚", category: "Luxury", desc: "Time, your way", colors: ["#C9A84C", "#1A1A2E", "#8B8B8B"], tags: ["luxury", "minimal", "bold"] },
    { id: 5, name: "Mug", emoji: "☕", category: "Lifestyle", desc: "Sip in style", colors: ["#6B4226", "#F5CBA7", "#1A1A2E"], tags: ["cozy", "gift", "quirky"] },
    { id: 6, name: "Phone Case", emoji: "📱", category: "Tech", desc: "Protect with personality", colors: ["#9B59B6", "#1ABC9C", "#1A1A2E"], tags: ["tech", "art", "minimal"] },
    { id: 7, name: "Cap", emoji: "🧢", category: "Apparel", desc: "Top off your look", colors: ["#2C3E50", "#E74C3C", "#BDC3C7"], tags: ["sport", "casual", "bold"] },
    { id: 8, name: "Backpack", emoji: "🎒", category: "Accessories", desc: "Pack your identity", colors: ["#16A085", "#E8D5B7", "#1A1A2E"], tags: ["travel", "urban", "functional"] },
    { id: 9, name: "Jacket", emoji: "🧤", category: "Apparel", desc: "Layer up, stand out", colors: ["#1A1A2E", "#C0392B", "#F39C12"], tags: ["bold", "street", "luxury"] },
];

const MOODS = [
    { id: "energetic", label: "Energetic", icon: "⚡", color: "#FF6B35" },
    { id: "calm", label: "Calm", icon: "🌊", color: "#4A9EBB" },
    { id: "bold", label: "Bold", icon: "🔥", color: "#E63946" },
    { id: "minimal", label: "Minimal", icon: "◽", color: "#8B8B8B" },
    { id: "playful", label: "Playful", icon: "🎨", color: "#F4D03F" },
    { id: "luxe", label: "Luxurious", icon: "✨", color: "#C9A84C" },
    { id: "nature", label: "Nature", icon: "🌿", color: "#2D6A4F" },
    { id: "dark", label: "Dark & Edgy", icon: "🖤", color: "#7B8CDE" },
];

/* ── RICH RETAILER PROFILES ────────────────────────── */
const RETAILERS_FULL = [
    {
        id: 1, name: "CraftHive Studios", location: "Mumbai, India", flag: "🇮🇳",
        rating: 4.9, reviews: 312, avatar: "🏭", avatarBg: "linear-gradient(135deg,#FF6B35,#C0392B)",
        specialty: "APPAREL & FOOTWEAR",
        bio: "CraftHive has been crafting premium apparel and footwear for over 12 years. Founded by ex-Nike manufacturing lead Priya Sharma, the studio combines old-world craftsmanship with precision CNC tooling.",
        capacity: "1,200 units/month",
        turnaround: "10–14 days",
        minOrder: "25 units",
        tags: ["Footwear", "Apparel", "Leather"],
        certifications: ["ISO 9001", "OEKO-TEX"],
        fulfilled: 847,
    },
    {
        id: 2, name: "LuxeMake", location: "Bangalore, India", flag: "🇮🇳",
        rating: 4.7, reviews: 198, avatar: "💎", avatarBg: "linear-gradient(135deg,#C9A84C,#E8C97A)",
        specialty: "LUXURY GOODS",
        bio: "LuxeMake specialises in small-batch, ultra-premium goods. Each product is hand-finished by artisans trained at the National Institute of Design. Trusted by three international fashion houses.",
        capacity: "300 units/month",
        turnaround: "14–21 days",
        minOrder: "10 units",
        tags: ["Luxury", "Watches", "Jewelry", "Leather"],
        certifications: ["Fair Trade", "Artisan Certified"],
        fulfilled: 423,
    },
    {
        id: 3, name: "UrbanForge", location: "Delhi, India", flag: "🇮🇳",
        rating: 4.8, reviews: 274, avatar: "🔨", avatarBg: "linear-gradient(135deg,#2C3E50,#3498DB)",
        specialty: "STREETWEAR & ACCESSORIES",
        bio: "Born on the streets of Karol Bagh, UrbanForge is the go-to manufacturer for bold streetwear and custom accessories. Fast turnaround, zero compromise on materials, and a design team that gets culture.",
        capacity: "2,000 units/month",
        turnaround: "7–10 days",
        minOrder: "50 units",
        tags: ["Streetwear", "Caps", "Bags", "Accessories"],
        certifications: ["GOTS Certified", "Carbon Neutral"],
        fulfilled: 1_204,
    },
    {
        id: 4, name: "TechCraft", location: "Hyderabad, India", flag: "🇮🇳",
        rating: 4.6, reviews: 156, avatar: "⚙️", avatarBg: "linear-gradient(135deg,#9B59B6,#1ABC9C)",
        specialty: "TECH ACCESSORIES",
        bio: "TechCraft bridges industrial design and fashion. Specialists in phone cases, wearables, and tech-adjacent lifestyle goods. Their in-house injection moulding and laser engraving facilities mean rapid prototyping and tight specs.",
        capacity: "5,000 units/month",
        turnaround: "5–8 days",
        minOrder: "100 units",
        tags: ["Phone Cases", "Wearables", "Tech", "Gadgets"],
        certifications: ["ISO 14001", "RoHS Compliant"],
        fulfilled: 2_891,
    },
    {
        id: 5, name: "NaturaMake", location: "Pune, India", flag: "🇮🇳",
        rating: 4.5, reviews: 112, avatar: "🌱", avatarBg: "linear-gradient(135deg,#2D6A4F,#D4A373)",
        specialty: "ECO & LIFESTYLE",
        bio: "NaturaMake is India's first fully carbon-neutral custom manufacturer. Every product uses GOTS-certified organic materials, plant-based dyes, and biodegradable packaging. Perfect for the conscious creator.",
        capacity: "400 units/month",
        turnaround: "12–18 days",
        minOrder: "20 units",
        tags: ["Eco", "Organic", "Lifestyle", "Mugs", "Bags"],
        certifications: ["Carbon Neutral", "GOTS", "Fairtrade"],
        fulfilled: 318,
    },
    {
        id: 6, name: "Apex Craft Co.", location: "Chennai, India", flag: "🇮🇳",
        rating: 4.8, reviews: 389, avatar: "🏆", avatarBg: "linear-gradient(135deg,#E8C97A,#FF6B35)",
        specialty: "FOOTWEAR & LEATHER",
        bio: "Three generations of cobbling expertise now meets AI-driven design. Apex Craft is Chennai's most respected footwear manufacturer, producing everything from hand-stitched moccasins to technical performance trainers.",
        capacity: "800 units/month",
        turnaround: "10–16 days",
        minOrder: "30 units",
        tags: ["Footwear", "Leather", "Luxury", "Custom"],
        certifications: ["LWG Gold", "ISO 9001"],
        fulfilled: 1_056,
    },
];

/* Retailers shown in the result page bid simulation */
const RETAILERS = [
    { id: 1, name: "CraftHive", location: "Mumbai", rating: 4.9, specialty: "Apparel & Footwear", avatar: "🏭" },
    { id: 2, name: "LuxeMake", location: "Bangalore", rating: 4.7, specialty: "Luxury Goods", avatar: "💎" },
    { id: 3, name: "UrbanForge", location: "Delhi", rating: 4.8, specialty: "Streetwear & Accessories", avatar: "🔨" },
    { id: 4, name: "TechCraft", location: "Hyderabad", rating: 4.6, specialty: "Tech Accessories", avatar: "⚙️" },
    { id: 5, name: "NaturaMake", location: "Pune", rating: 4.5, specialty: "Eco & Lifestyle", avatar: "🌱" },
];

const RETAILER_RESPONSES = [
    { status: "accepted", modification: null },
    { status: "accepted", modification: null },
    { status: "modified", modification: "We can produce this with a recycled material substitute that closely matches the original spec." },
    { status: "accepted", modification: null },
    { status: "declined", modification: null },
    { status: "modified", modification: "Our team suggests adjusting the primary colour by 10% for better dye consistency at scale." },
    { status: "accepted", modification: null },
    { status: "modified", modification: "We propose a slightly different hardware finish that achieves the same aesthetic with better durability." },
];

const AI_CONCEPTS = {
    energetic: { name: "Velocity Rush", tagline: "Engineered for the ones who never slow down.", colors: [{ hex: "#FF6B35", name: "Blaze" }, { hex: "#FFD700", name: "Ignite" }, { hex: "#1A1A2E", name: "Void" }], features: ["High-contrast graphic print", "Moisture-wicking premium fabric", "Bold reflective detailing", "Ergonomic performance cut"], material: "Recycled performance polyester blend", aesthetic: "Sport futurism" },
    calm: { name: "Still Waters", tagline: "Wear the quiet confidence of deep water.", colors: [{ hex: "#4A9EBB", name: "Cerulean" }, { hex: "#D4E8E8", name: "Mist" }, { hex: "#1A2E35", name: "Abyss" }], features: ["Muted tonal palette", "Brushed soft-touch finish", "Minimalist silhouette", "Hand-stitched edge detail"], material: "Organic brushed cotton twill", aesthetic: "Zen coastal" },
    bold: { name: "Statement Piece", tagline: "Too loud to ignore, too good to deny.", colors: [{ hex: "#E63946", name: "Crimson" }, { hex: "#F4D03F", name: "Voltage" }, { hex: "#0D0D14", name: "Eclipse" }], features: ["Oversized logo placement", "Contrast-stitched seams", "Heavyweight structured build", "Graphic emblem embroidery"], material: "12oz heavyweight canvas", aesthetic: "Maximalist street" },
    minimal: { name: "Zero Noise", tagline: "Nothing extra. Everything essential.", colors: [{ hex: "#C8C8C8", name: "Ash" }, { hex: "#F5F5F0", name: "Ivory" }, { hex: "#111111", name: "Carbon" }], features: ["Monochrome tonal design", "Seamless clean construction", "Hidden branded tag only", "Single-tone premium finish"], material: "Supima cotton single-jersey", aesthetic: "Luxury silence" },
    playful: { name: "Joy Riot", tagline: "Because serious is overrated.", colors: [{ hex: "#F4D03F", name: "Banana" }, { hex: "#FF6B6B", name: "Coral" }, { hex: "#6C63FF", name: "Grape" }], features: ["Illustrated character patch", "Rainbow internal lining", "Playful font typography", "Surprise pocket detail"], material: "Soft-washed ripstop cotton", aesthetic: "Neo-pop art" },
    luxe: { name: "Gilded Edition", tagline: "Crafted for those who appreciate the extraordinary.", colors: [{ hex: "#C9A84C", name: "24K Gold" }, { hex: "#1A1A2E", name: "Midnight" }, { hex: "#F5ECD7", name: "Champagne" }], features: ["Gold foil debossed logo", "Hand-finished leather trim", "Satin interior lining", "Certificate of authenticity"], material: "Full-grain Italian leather with brass hardware", aesthetic: "Modern opulence" },
    nature: { name: "Terra Living", tagline: "Rooted in the wild, worn with intention.", colors: [{ hex: "#2D6A4F", name: "Moss" }, { hex: "#D4A373", name: "Clay" }, { hex: "#F0EDE8", name: "Stone" }], features: ["Plant-dye inspired palette", "Organic texture weave", "Botanical pattern embroidery", "Forest-certified materials"], material: "GOTS-certified organic linen-cotton", aesthetic: "Biomimicry slow fashion" },
    dark: { name: "Midnight Cipher", tagline: "Designed in the dark. Meant for those who know.", colors: [{ hex: "#2C2C2C", name: "Onyx" }, { hex: "#C0392B", name: "Blood Moon" }, { hex: "#3A3A5A", name: "Dusk" }], features: ["Tonal dark embossing", "Distressed edge detailing", "Hidden message inner print", "Matte-black hardware only"], material: "Heavy washed obsidian denim", aesthetic: "Gothic underground" },
};

const ARIA_REPLIES = [
    { keywords: ["color", "colour"], reply: "Great choice! Colours carry so much mood energy. I'd suggest complementing that with a muted accent to let the primary breathe — contrast makes everything pop. ✨" },
    { keywords: ["material", "fabric", "texture"], reply: "Material choice defines how something *feels* to wear or use. I love where your head is at — premium materials elevate even the simplest designs. 🎨" },
    { keywords: ["name", "call", "title"], reply: "Naming a product is like naming a feeling. What you've got is powerful — short, memorable, with character. That's exactly what sticks in people's minds. 🔥" },
    { keywords: ["logo", "brand", "emboss"], reply: "A well-placed logo is a signature, not a label. Minimal branding often carries more luxury weight than anything shoutier. Less is more when quality speaks first. ✦" },
    { keywords: ["size", "fit", "cut"], reply: "Fit determines how the product communicates personality. Oversized signals ease and confidence; tailored signals precision. Both can be stunning! 🧥" },
    { keywords: ["change", "modify", "different", "update"], reply: "Absolutely, let's evolve it! Every great design goes through iterations. That change makes the overall concept even stronger. 💪" },
    { keywords: ["yes", "love", "great", "perfect", "amazing"], reply: "I love that energy! We're building something really special here. Retailers are going to compete hard for this one. ✨" },
    { keywords: ["no", "don't", "not sure", "maybe"], reply: "Totally valid! The best products are ones you feel 100% about. What feels off? Let's fix it together." },
];

/* Sample orders for My Orders section */
const SAMPLE_ORDERS = [
    {
        emoji: "👟", name: "Velocity Rush Sneaker",
        meta: "Ordered 3 days ago", retailer: "CraftHive Studios",
        status: "In Production", statusClass: "status-production",
        timeline: ["Designed", "Confirmed", "Producing", "Deliver"],
        currentStep: 2,
    },
    {
        emoji: "⌚", name: "Gilded Edition Watch",
        meta: "Ordered 18 days ago", retailer: "LuxeMake",
        status: "Delivered", statusClass: "status-delivered",
        timeline: ["Designed", "Confirmed", "Produced", "Delivered"],
        currentStep: 3,
    },
    {
        emoji: "🎒", name: "Terra Living Backpack",
        meta: "Submitted 1 hour ago", retailer: "5 retailers evaluating",
        status: "Awaiting Bids", statusClass: "status-pending",
        timeline: ["Designed", "Bidding", "Confirm", "Deliver"],
        currentStep: 1,
    },
    {
        emoji: "🧥", name: "Midnight Cipher Jacket",
        meta: "Ordered 7 days ago", retailer: "UrbanForge",
        status: "Bidding", statusClass: "status-bidding",
        timeline: ["Designed", "Bidding", "Confirm", "Deliver"],
        currentStep: 1,
    },
];

/* ── STATE ─────────────────────────────────────────── */
let state = {
    selectedProduct: null,
    selectedMood: null,
    aiSuggestion: null,
    customOptions: {},
    chatHistory: [],
    step: 1,
};

/* ── HELPERS ───────────────────────────────────────── */
function $(id) { return document.getElementById(id); }
function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

/* ── INIT ──────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
    initParticles();
    renderProductGrid();
    renderRetailersFullPage();
    renderOrders();
    bindModalClose();
    bindEscapeKey();
});

/* ── PARTICLES ─────────────────────────────────────── */
function initParticles() {
    const bg = $("particle-bg");
    const colors = ["#C9A84C22", "#FF6B3511", "#4A9EBB11"];
    for (let i = 0; i < 18; i++) {
        const p = document.createElement("div");
        p.className = "particle";
        const size = 120 + (i * 47) % 200;
        p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${(i * 137) % 100}%; top:${(i * 73) % 100}%;
      background: radial-gradient(circle, ${colors[i % 3]} 0%, transparent 70%);
      animation: float${i % 3} ${8 + (i % 5) * 2}s ease-in-out infinite;
      animation-delay: ${(i * 0.7) % 5}s;
    `;
        bg.appendChild(p);
    }
}

/* ══════════════════════════════════════════════════════
   NAVIGATION — SECTIONS & PAGES
══════════════════════════════════════════════════════ */

const SECTIONS = ["home", "products", "how-it-works", "my-orders", "retailers"];
const NAV_MAP = {
    "home": "nav-home",
    "products": "nav-products",
    "how-it-works": "nav-how",
    "my-orders": "nav-orders",
    "retailers": "nav-retailers",
};

function showSection(id) {
    SECTIONS.forEach(s => {
        const el = $(`section-${s}`);
        const btn = $(NAV_MAP[s]);
        if (el) el.style.display = (s === id) ? "" : "none";
        if (btn) btn.classList.toggle("active", s === id);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showPage(name) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    $("page-" + name).classList.add("active");
    window.scrollTo(0, 0);
}

/* Logo / topbar home button — always works */
function goToHome() {
    showPage("home");
    showSection("home");
    /* reset state so the user can start fresh */
    state = {
        selectedProduct: null, selectedMood: null,
        aiSuggestion: null, customOptions: {},
        chatHistory: [], step: 1,
    };
}

/* backwards compat */
function goHome() { goToHome(); }

function setStepDots(n) {
    document.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i < n));
}

/* ══════════════════════════════════════════════════════
   PRODUCT GRID
══════════════════════════════════════════════════════ */
function renderProductGrid() {
    const grid = $("product-grid");
    grid.innerHTML = "";
    PRODUCTS.forEach((p, i) => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.style.animationDelay = `${i * 0.07}s`;
        card.innerHTML = `
      <div class="card-glow"></div>
      <div class="card-dots">
        ${p.colors.map(c => `<div class="card-dot" style="background:${c}"></div>`).join("")}
      </div>
      <div class="card-emoji">${p.emoji}</div>
      <div class="card-category" style="color:${p.colors[0]}">${p.category}</div>
      <div class="card-name">${p.name}</div>
      <div class="card-desc">${p.desc}</div>
      <div class="card-tags">${p.tags.map(t => `<span class="card-tag">#${t}</span>`).join("")}</div>
      <div class="card-cta">Customize →</div>
    `;
        const glow = card.querySelector(".card-glow");
        const cta = card.querySelector(".card-cta");
        card.addEventListener("mouseenter", () => {
            glow.style.background = `radial-gradient(circle at top right, ${p.colors[0]}18, transparent 70%)`;
            card.style.boxShadow = `0 20px 60px ${p.colors[0]}22, 0 4px 20px #00000050`;
            card.style.borderColor = `${p.colors[0]}55`;
            cta.style.background = p.colors[0];
            cta.style.color = "#0D0D14";
        });
        card.addEventListener("mouseleave", () => {
            glow.style.background = "";
            card.style.boxShadow = "";
            card.style.borderColor = "";
            cta.style.background = "";
            cta.style.color = "";
        });
        card.addEventListener("click", () => selectProduct(p));
        grid.appendChild(card);
    });
}

function selectProduct(product) {
    state.selectedProduct = product;
    state.selectedMood = null;
    state.aiSuggestion = null;
    state.customOptions = {};
    state.chatHistory = [];
    state.step = 1;

    $("cust-product-emoji").textContent = product.emoji;
    $("cust-product-cat").textContent = product.category.toUpperCase();
    $("cust-product-name").textContent = "Custom " + product.name;
    $("preview-emoji").textContent = product.emoji;

    $("fine-tune-card").style.display = "none";
    $("preview-details").style.display = "none";
    $("preview-placeholder").style.display = "block";
    $("chat-messages").innerHTML = `
    <div class="chat-empty" id="chat-empty">
      <div style="font-size:28px;margin-bottom:8px;">✦</div>
      <div>Generate a concept first,<br/>then chat with ARIA</div>
    </div>`;
    $("chat-input").disabled = true;
    $("chat-send").disabled = true;
    $("chat-send").classList.remove("ready");
    $("btn-generate").textContent = "✦ GENERATE CONCEPT";
    $("btn-generate").className = "btn-generate";
    $("user-desc").value = "";

    renderMoodGrid();
    setStepDots(1);
    showPage("customize");
}

/* ══════════════════════════════════════════════════════
   MOOD GRID
══════════════════════════════════════════════════════ */
function renderMoodGrid() {
    const grid = $("mood-grid");
    grid.innerHTML = "";
    MOODS.forEach(m => {
        const item = document.createElement("div");
        item.className = "mood-item";
        item.dataset.id = m.id;
        item.innerHTML = `<div class="mood-emoji">${m.icon}</div><div class="mood-label">${m.label}</div>`;
        item.addEventListener("click", () => selectMood(m, item));
        grid.appendChild(item);
    });
}

function selectMood(mood, el) {
    state.selectedMood = mood;
    document.querySelectorAll(".mood-item").forEach(i => {
        i.classList.remove("selected");
        i.style.background = "";
        i.style.borderColor = "";
        i.querySelector(".mood-label").style.color = "";
    });
    el.classList.add("selected");
    el.style.background = `${mood.color}22`;
    el.style.borderColor = `${mood.color}88`;
    el.querySelector(".mood-label").style.color = mood.color;

    $("btn-generate").classList.add("ready");
    setStepDots(2);
}

async function generateConcept() {
    if (!state.selectedMood) return;
    const btn = $("btn-generate");
    if (btn.classList.contains("loading")) return;

    btn.textContent = "✦ ARIA IS CREATING...";
    btn.className = "btn-generate loading";
    setStepDots(3);

    await delay(1800);

    const concept = AI_CONCEPTS[state.selectedMood.id] || AI_CONCEPTS["luxe"];
    const userDesc = $("user-desc").value.trim();
    let finalConcept = { ...concept };
    if (userDesc.length > 3) {
        finalConcept.tagline = concept.tagline + " " + userDesc.split(" ").slice(0, 3).join(" ") + "...";
    }

    state.aiSuggestion = finalConcept;
    state.customOptions = {
        name: finalConcept.name,
        tagline: finalConcept.tagline,
        primaryColor: finalConcept.colors[0].hex,
        accentColor: finalConcept.colors[1].hex,
        material: finalConcept.material,
        features: [...finalConcept.features],
    };

    renderFineTuneCard(finalConcept);
    renderPreview();
    initChat(finalConcept);

    btn.textContent = "✦ REGENERATE";
    btn.className = "btn-generate ready";
    setStepDots(4);
}

function renderFineTuneCard(concept) {
    $("ft-name").value = concept.name;
    $("ft-name").addEventListener("input", e => {
        state.customOptions.name = e.target.value;
        $("preview-name").textContent = e.target.value || "—";
    });

    const colorRow = $("color-row");
    colorRow.innerHTML = "";
    concept.colors.forEach((c, i) => {
        const group = document.createElement("div");
        group.className = "color-picker-group";
        group.innerHTML = `<input type="color" value="${c.hex}" /><span class="color-name">${c.name}</span>`;
        group.querySelector("input").addEventListener("input", e => {
            if (i === 0) { state.customOptions.primaryColor = e.target.value; updatePreviewVisual(); }
            if (i === 1) { state.customOptions.accentColor = e.target.value; updatePreviewVisual(); }
            updateColorDot(i, e.target.value);
        });
        colorRow.appendChild(group);
    });

    $("ft-material").value = concept.material;
    $("ft-material").addEventListener("input", e => { state.customOptions.material = e.target.value; });

    const featureList = $("features-list");
    featureList.innerHTML = "";
    concept.features.forEach((f, i) => {
        const row = document.createElement("div");
        row.className = "feature-row";
        row.innerHTML = `<span class="feature-num">0${i + 1}</span><input class="field-input" value="${f}" />`;
        row.querySelector("input").addEventListener("input", e => { state.customOptions.features[i] = e.target.value; });
        featureList.appendChild(row);
    });

    $("fine-tune-card").style.display = "block";
    $("fine-tune-card").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderPreview() {
    $("preview-placeholder").style.display = "none";
    $("preview-details").style.display = "block";
    $("preview-name").textContent = state.customOptions.name;
    $("preview-tagline").textContent = `"${state.customOptions.tagline}"`;
    updatePreviewVisual();

    const colorsEl = $("preview-colors");
    colorsEl.innerHTML = "";
    state.aiSuggestion.colors.forEach(c => {
        const dot = document.createElement("div");
        dot.className = "preview-color-dot";
        dot.style.background = c.hex;
        dot.title = c.name;
        colorsEl.appendChild(dot);
    });
}

function updatePreviewVisual() {
    const v = $("preview-visual");
    const pc = state.customOptions.primaryColor || "#C9A84C";
    const ac = state.customOptions.accentColor || "#1A1A2E";
    v.style.background = `radial-gradient(circle, ${pc}44, ${ac}88)`;
    v.style.borderColor = `${pc}44`;
    v.style.boxShadow = `0 0 40px ${pc}22`;
}

function updateColorDot(index, hex) {
    const dots = $("preview-colors").querySelectorAll(".preview-color-dot");
    if (dots[index]) dots[index].style.background = hex;
}

function initChat(concept) {
    state.chatHistory = [{
        role: "assistant",
        content: `✨ I've crafted a concept for your ${state.selectedProduct.name}! Based on your ${state.selectedMood.label} mood, I designed **${concept.name}** — "${concept.tagline}". Feel free to ask me to tweak anything!`,
    }];
    renderChatHistory();
    $("chat-input").disabled = false;
    $("chat-input").placeholder = "Ask ARIA to refine your design...";
    $("chat-send").disabled = false;
    $("chat-send").classList.add("ready");
}

function renderChatHistory() {
    const box = $("chat-messages");
    box.innerHTML = "";
    state.chatHistory.forEach(msg => appendChatBubble(msg.role, msg.content, false));
    box.scrollTop = box.scrollHeight;
}

function appendChatBubble(role, text, animate = true) {
    const box = $("chat-messages");
    const wrap = document.createElement("div");
    wrap.className = `chat-bubble-wrap ${role}`;
    if (animate) wrap.style.animation = "fadeSlideUp .3s ease";
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${role}`;
    bubble.textContent = text;
    wrap.appendChild(bubble);
    box.appendChild(wrap);
    box.scrollTop = box.scrollHeight;
}

function showTypingIndicator() {
    const box = $("chat-messages");
    const wrap = document.createElement("div");
    wrap.className = "chat-bubble-wrap assistant";
    wrap.id = "typing-indicator";
    wrap.innerHTML = `<div class="chat-typing">
    <div class="typing-dot" style="animation-delay:0s"></div>
    <div class="typing-dot" style="animation-delay:.2s"></div>
    <div class="typing-dot" style="animation-delay:.4s"></div>
  </div>`;
    box.appendChild(wrap);
    box.scrollTop = box.scrollHeight;
}

function removeTypingIndicator() {
    const el = $("typing-indicator");
    if (el) el.remove();
}

function simulateAriaReply(userMsg) {
    const lower = userMsg.toLowerCase();
    for (const entry of ARIA_REPLIES) {
        if (entry.keywords.some(k => lower.includes(k))) return entry.reply;
    }
    const fallbacks = [
        `Interesting direction! The ${state.aiSuggestion?.aesthetic} aesthetic really aligns with your ${state.selectedMood?.label} energy. 🎨`,
        `That's a fantastic idea! Incorporating that will make your ${state.selectedProduct?.name} stand out even more. ✦`,
        `Great feedback! Every detail on a ${state.selectedProduct?.name} should feel intentional — you're nailing it. 🔥`,
        `Love where you're going. Retailers are going to compete hard for this brief! ✨`,
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

async function sendChat() {
    const input = $("chat-input");
    const userMsg = input.value.trim();
    if (!userMsg || !state.aiSuggestion) return;
    input.value = "";
    appendChatBubble("user", userMsg);
    state.chatHistory.push({ role: "user", content: userMsg });
    showTypingIndicator();
    await delay(900 + Math.random() * 700);
    removeTypingIndicator();
    const reply = simulateAriaReply(userMsg);
    appendChatBubble("assistant", reply);
    state.chatHistory.push({ role: "assistant", content: reply });
}

async function sendToRetailers() {
    if (!state.aiSuggestion) return;
    state.customOptions.name = $("ft-name").value || state.customOptions.name;
    state.customOptions.material = $("ft-material").value || state.customOptions.material;

    $("result-emoji").textContent = state.selectedProduct.emoji;
    $("result-name").textContent = state.customOptions.name;
    $("result-tagline").textContent = `"${state.customOptions.tagline}"`;

    buildSpecList();
    buildRetailerCards();
    showPage("result");
    setStepDots(5);
    await simulateRetailerResponses();
}

function buildSpecList() {
    const s = state;
    const list = $("spec-list");
    const rows = [
        ["Product Type", s.selectedProduct.name],
        ["Mood Inspiration", `${s.selectedMood.icon} ${s.selectedMood.label}`],
        ["Material", s.customOptions.material],
        ["Aesthetic", s.aiSuggestion.aesthetic],
    ];
    list.innerHTML = rows.map(([k, v]) => `
    <div class="spec-row">
      <span class="spec-key">${k}</span>
      <span class="spec-val">${v}</span>
    </div>`).join("");

    const fs = $("features-spec");
    fs.innerHTML = `<div class="features-spec-label" style="margin-top:14px;">KEY FEATURES</div>` +
        s.customOptions.features.map((f, i) => `
      <div class="feature-spec-row">
        <span class="feature-spec-num">0${i + 1}</span>
        <span class="feature-spec-text">${f}</span>
      </div>`).join("");
}

function buildRetailerCards() {
    const container = $("retailer-cards");
    container.innerHTML = "";
    RETAILERS.forEach(r => {
        const card = document.createElement("div");
        card.className = "retailer-card";
        card.id = `retailer-${r.id}`;
        card.style.border = "1px solid var(--border)";
        card.innerHTML = `
      <div class="retailer-card-row">
        <div class="retailer-avatar">${r.avatar}</div>
        <div>
          <div class="retailer-name">${r.name}</div>
          <div class="retailer-meta">${r.location} · ⭐ ${r.rating}</div>
        </div>
        <div class="retailer-badge evaluating-pulse" id="badge-${r.id}"
          style="background:rgba(244,208,63,.1);color:#F4D03F;border:1px solid rgba(244,208,63,.3)">
          Evaluating...
        </div>
      </div>
      <div class="retailer-specialty">${r.specialty}</div>
      <div class="retailer-mod" id="mod-${r.id}" style="display:none;"></div>
    `;
        container.appendChild(card);
    });
    updateRetailerLabel(0);
}

async function simulateRetailerResponses() {
    let responded = 0;
    const pool = [...RETAILER_RESPONSES].sort(() => Math.random() - .5);
    for (let i = 0; i < RETAILERS.length; i++) {
        await delay(1200 + i * 800);
        const r = RETAILERS[i];
        const response = pool[i] || { status: "accepted", modification: null };
        const statusMap = {
            accepted: { color: "#2ECC71", label: "Can Produce ✓", borderColor: "rgba(46,204,113,.3)" },
            modified: { color: "#E67E22", label: "Proposing Mod ✏️", borderColor: "rgba(230,126,34,.3)" },
            declined: { color: "#E74C3C", label: "Cannot Fulfill", borderColor: "rgba(231,76,60,.3)" },
        };
        const s = statusMap[response.status];
        const card = $(`retailer-${r.id}`);
        const badge = $(`badge-${r.id}`);
        const mod = $(`mod-${r.id}`);
        card.style.border = `1px solid ${s.borderColor}`;
        if (response.status === "accepted") card.style.boxShadow = `0 0 20px rgba(46,204,113,.1)`;
        badge.classList.remove("evaluating-pulse");
        badge.style.background = `${s.color}22`;
        badge.style.color = s.color;
        badge.style.border = `1px solid ${s.borderColor}`;
        badge.textContent = s.label;
        if (response.modification) { mod.textContent = "💬 " + response.modification; mod.style.display = "block"; }
        responded++;
        updateRetailerLabel(responded);
    }
}

function updateRetailerLabel(n) {
    $("retailer-label").textContent = `RETAILER RESPONSES (${n}/${RETAILERS.length} responded)`;
}


function renderRetailersFullPage() {
    const grid = $("retailers-full-grid");
    if (!grid) return;
    grid.innerHTML = RETAILERS_FULL.map(r => `
    <div class="retailer-full-card">
      <div class="retailer-card-header">
        <div class="retailer-avatar-lg" style="background:${r.avatarBg}">${r.avatar}</div>
        <div class="retailer-card-info">
          <div class="retailer-card-name">${r.name} ${r.flag}</div>
          <div class="retailer-card-loc">📍 ${r.location}</div>
          <div class="retailer-rating-row">
            <span class="stars">${"★".repeat(Math.floor(r.rating))}</span>
            <span class="rating-num">${r.rating}</span>
            <span class="rating-count">(${r.reviews} reviews)</span>
          </div>
        </div>
      </div>
      <div class="retailer-card-body">
        <div class="retailer-specialty-badge">${r.specialty}</div>
        <div class="retailer-bio">${r.bio}</div>
        <div class="retailer-stats-row">
          <div class="ret-stat"><div class="ret-stat-num">${r.fulfilled.toLocaleString()}</div><div class="ret-stat-label">FULFILLED</div></div>
          <div class="ret-stat"><div class="ret-stat-num">${r.capacity}</div><div class="ret-stat-label">CAPACITY</div></div>
          <div class="ret-stat"><div class="ret-stat-num">${r.turnaround}</div><div class="ret-stat-label">TURNAROUND</div></div>
        </div>
      </div>
      <div class="retailer-card-footer">
        <div class="retailer-tags">${r.tags.map(t => `<span class="rtag">${t}</span>`).join("")}</div>
        <button class="retailer-contact-btn" onclick="showToast('Contact request sent to ${r.name}! ✦')">Contact →</button>
      </div>
    </div>
  `).join("");
}


function renderOrders() {
    const container = $("orders-container");
    if (!container) return;

    if (SAMPLE_ORDERS.length === 0) {
        container.innerHTML = `
      <div class="orders-empty">
        <div class="empty-icon">📦</div>
        <h3>No orders yet</h3>
        <p>Create your first custom product to get started</p>
        <div class="btn-primary" style="display:inline-block;padding:14px 32px;border-radius:12px;cursor:pointer;"
          onclick="showSection('products')">Start Creating →</div>
      </div>`;
        return;
    }

    container.innerHTML = `<div class="orders-list">` +
        SAMPLE_ORDERS.map(o => `
      <div class="order-card">
        <div class="order-emoji">${o.emoji}</div>
        <div class="order-info">
          <div class="order-name">${o.name}</div>
          <div class="order-meta">${o.meta}</div>
          <div class="order-retailer">✦ ${o.retailer}</div>
          <div class="order-timeline">
            ${o.timeline.map((t, i) => `
              <span class="order-tl-step ${i < o.currentStep ? "done" : i === o.currentStep ? "current" : ""}">${t}</span>
              ${i < o.timeline.length - 1 ? '<span class="order-tl-sep">→</span>' : ""}
            `).join("")}
          </div>
        </div>
        <div class="order-status-wrap">
          <div class="order-status ${o.statusClass}">${o.status}</div>
        </div>
      </div>
    `).join("") + `</div>`;
}


function openModal(id) { $(id).classList.add("open"); }
function closeModal(id) { $(id).classList.remove("open"); }

function bindModalClose() {
    document.querySelectorAll(".modal-overlay").forEach(el => {
        el.addEventListener("click", e => { if (e.target === el) closeModal(el.id); });
    });
}

function bindEscapeKey() {
    document.addEventListener("keydown", e => {
        if (e.key === "Escape") document.querySelectorAll(".modal-overlay.open").forEach(m => m.classList.remove("open"));
    });
}

function openLogin() { showPanel("login-panel"); openModal("modal-login"); }
function openSignup() { showPanel("signup-panel"); openModal("modal-login"); }
function openRetailerSignup() { showPanel("retailer-signup-panel"); openModal("modal-login"); }

function showPanel(show) {
    ["login-panel", "signup-panel", "retailer-signup-panel"].forEach(id => {
        const el = $(id);
        if (el) el.style.display = (id === show) ? "" : "none";
    });
}

function handleLogin() {
    showToast("Welcome back! Signing you in… ✦");
    setTimeout(() => closeModal("modal-login"), 900);
}
function handleSignup() {
    showToast("Account created! Welcome to CRAFTD ✦");
    setTimeout(() => closeModal("modal-login"), 900);
}
function handleRetailerSignup() {
    showToast("Application submitted! We'll be in touch within 48 hours ✦");
    setTimeout(() => closeModal("modal-login"), 1000);
}

let currentSlide = 0;
const TOTAL_SLIDES = 7;

function openDemoModal() {
    currentSlide = 0;
    renderSlide(0);
    openModal("modal-demo");
}

function renderSlide(index) {
    /* hide all, show target */
    document.querySelectorAll(".demo-slide").forEach((s, i) => {
        s.classList.toggle("active", i === index);
    });

    /* progress bar */
    const pct = ((index) / (TOTAL_SLIDES - 1)) * 100;
    $("demo-progress-fill").style.width = pct + "%";

    /* dots */
    document.querySelectorAll(".demo-dot").forEach((d, i) => {
        d.classList.toggle("active", i === index);
    });

    /* button states */
    const prevBtn = $("demo-prev");
    const nextBtn = $("demo-next");
    prevBtn.style.opacity = index === 0 ? "0.35" : "1";
    prevBtn.style.pointerEvents = index === 0 ? "none" : "all";

    if (index === TOTAL_SLIDES - 1) {
        nextBtn.textContent = "Start Creating →";
        nextBtn.onclick = () => { closeModal("modal-demo"); showSection("products"); };
    } else {
        nextBtn.textContent = "Next →";
        nextBtn.onclick = nextSlide;
    }
}

function nextSlide() {
    if (currentSlide < TOTAL_SLIDES - 1) { currentSlide++; renderSlide(currentSlide); }
}
function prevSlide() {
    if (currentSlide > 0) { currentSlide--; renderSlide(currentSlide); }
}
function goToSlide(i) { currentSlide = i; renderSlide(i); }

/* ── TOAST ─────────────────────────────────────────── */
let toastTimer;
function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}