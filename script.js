/**
 * RAZA MART PREMIUM CORE PLATFORM APPLICATION ENGINE INITIALIZATION
 * Architecture: Reactive Data Arrays mapping to dynamic rendering engine layouts.
 * Capabilities: Cart tracking state engine, telemetry lookups, search parameters, theme toggling, custom loaders.
 */

// Enterprise Mock Database Payload Array Matrix (10 Core Luxury Provisions Representing the 1000+ item matrix structure)
const RAZA_MART_DATABASE = [
    { id: 1, name: "Premium Organic Hass Avocados (Imported Bundle)", sku: "RM-AVO-091", category: "Fresh Fruits", brand: "AgroLux Global", stock: 45, rating: 4.9, reviews: 124, discount: 15, price: 1200, oldPrice: 1410, image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=400&q=80", premium: true, desc: "Direct cold-chain logistics imported single origin avocados certified organic nutrient heavy value parameters." },
    { id: 2, name: "Hydroponic Organic Cherry Tomatoes Cluster", sku: "RM-TOM-104", category: "Vegetables", brand: "PureAgro Farms", stock: 80, rating: 4.8, reviews: 92, discount: 0, price: 450, oldPrice: 450, image: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=400&q=80", premium: false, desc: "Grown in chemically static water base environment arrays for maximized sugar consistency matrices." },
    { id: 3, name: "Artisanal European Salted Butter Block (Reserve)", sku: "RM-BUT-552", category: "Dairy", brand: "Lactalis Elite", stock: 12, rating: 5.0, reviews: 210, discount: 20, price: 890, oldPrice: 1110, image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=400&q=80", premium: true, desc: "High fat concentration ratio traditional churn processing model ideal for elite pastry development projects." },
    { id: 4, name: "Organic Multigrain Sourdough Boule (Woodfired)", sku: "RM-BAK-002", category: "Bakery", brand: "Raza Artisan Vault", stock: 25, rating: 4.7, reviews: 64, discount: 10, price: 550, oldPrice: 610, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80", premium: false, desc: "24-hour natural wild fermentation framework processed manually by master bakers inside woodfire brick ovens." },
    { id: 5, name: "Premium New Zealand Grass-Fed Ribeye Steak", sku: "RM-MEAT-781", category: "Bakery", brand: "Kiwi pastures HQ", stock: 8, rating: 4.9, reviews: 340, discount: 0, price: 4200, oldPrice: 4200, image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=400&q=80", premium: true, desc: "Aged 21 days wet chill control configuration providing optimal tenderness ratios and extreme marbling layouts." },
    { id: 6, name: "Cold-Pressed Organic Honeycrisp Apple Nectar", sku: "RM-BEV-990", category: "Fresh Fruits", brand: "Orchard Press Co", stock: 50, rating: 4.6, reviews: 45, discount: 5, price: 780, oldPrice: 820, image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=400&q=80", premium: false, desc: "Zero added standard sugars or chemical chemical preservation elements. 100% natural pure liquid compression." },
    { id: 7, name: "White Truffle Infused Extra Virgin Olive Oil", sku: "RM-OIL-012", category: "Household", brand: "Alba Gold Matrix", stock: 15, rating: 4.9, reviews: 88, discount: 25, price: 3400, oldPrice: 4530, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80", premium: true, desc: "First cold press olive extract blended meticulously with genuine white winter truffles sourced from Alba regions." },
    { id: 8, name: "Premium Madagascar Bourbon Vanilla Pods", sku: "RM-POD-404", category: "Household", brand: "SpiceRoute Elite", stock: 30, rating: 5.0, reviews: 17, discount: 0, price: 1950, oldPrice: 1950, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80", premium: true, desc: "Hand-selected long plump pods rich in natural vanillin crystals for gourmet culinary conversions." },
    { id: 9, name: "Organic Japanese Ceremonial Matcha Powder", sku: "RM-MAT-884", category: "Dairy", brand: "Uji Legacy Fields", stock: 22, rating: 4.8, reviews: 103, discount: 12, price: 2900, oldPrice: 3295, image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=400&q=80", premium: true, desc: "First spring harvest stone-ground tencha tea leaves optimizing natural L-theanine and antioxidant counts." },
    { id: 10, name: "Fresh Atlantic Scottish Salmon Fillet", sku: "RM-SEA-339", category: "Bakery", brand: "Scotch Coast Marine", stock: 14, rating: 4.9, reviews: 76, discount: 8, price: 3800, oldPrice: 4130, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=400&q=80", premium: true, desc: "Rich in omega long-chain fatty complexes, processed instantly post-catch and transported under deep freeze protocols." }
];

// Curated Category Struct Block Layout Mapping Reference Definitions Array
const CATEGORIES_MATRIX = [
    { name: "Fresh Fruits", icon: "fa-apple-alt", count: 240 },
    { name: "Vegetables", icon: "fa-carrot", count: 180 },
    { name: "Dairy", icon: "fa-cheese", count: 135 },
    { name: "Bakery & Meat", icon: "fa-bread-slice", count: 95 },
    { name: "Household & Living", icon: "fa-blender", count: 210 },
    { name: "Health & Wellness", icon: "fa-heartbeat", count: 150 }
];

// Reactive Core Internal Memory State Storage Infrastructure Buffers
let SYSTEM_CART = [];
let ACTIVE_CATEGORY_FILTER = "All";
let ACTIVE_SORT_METHOD = "default";

/**
 * APPLICATION SYSTEM INITIALIZATION DOM EVENT LIFECYCLE
 */
document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize System Graphical Loaders
    initializeApplicationLoaderFramework();

    // 2. Map Mouse Spatial Telemetry Vectors to Custom Luxury Pointer Elements Layer
    initializeHardwareCursorTelemetry();

    // 3. Render Categorical Navigation Elements Data Streams
    injectCategoryMatrixInterfaceCards();

    // 4. Render Primary Marketplace Goods Layout Component Blocks Grid Frame
    evaluateAndInjectMarketplaceGrid();

    // 5. Instantiate Global Scroll Interactive Reveal Watchers Matrix
    AOS.init({ once: true, offset: 50 });

    // 6. Wire Up Functional System Engine Interface Actions Pointers listeners
    registerPlatformEventEngineListeners();

    // 7. Fire Up Countdown Micro-System Clocks
    initializeOffersCountdownClockEngine();
});

/**
 * 1. HIGH RESOLUTION GRAPHICAL SYSTEM INITIALIZATION LOADER FUNCTION
 */
function initializeApplicationLoaderFramework() {
    const bar = document.querySelector(".progress-fill");
    const loader = document.getElementById("page-loader");
    if(bar) {
        let pct = 0;
        const iv = setInterval(() => {
            pct += 20;
            bar.style.width = `${pct}%`;
            if(pct >= 100) {
                clearInterval(iv);
                setTimeout(() => {
                    if(loader) {
                        loader.style.opacity = "0";
                        loader.style.visibility = "hidden";
                    }
                    // GSAP Entrance Animations for Hero Cluster Elements Once Page Assets Clear
                    gsap.from(".hero-title", { duration: 1, y: 50, opacity: 0, ease: "power4.out", delay: 0.2 });
                    gsap.from(".hero-subtitle", { duration: 1, y: 30, opacity: 0, ease: "power3.out", delay: 0.4 });
                    gsap.from(".hero-action-cluster", { duration: 1, y: 20, opacity: 0, ease: "power2.out", delay: 0.6 });
                    gsap.from(".hero-interactive-visual", { duration: 1.2, scale: 0.9, opacity: 0, ease: "elastic.out(1, 0.75)", delay: 0.5 });
                }, 400);
            }
        }, 100);
    }
}

/**
 * 2. MOUSE SPATIAL INTERACTION POINTER MATRIX ROUTER
 */
function initializeHardwareCursorTelemetry() {
    const dot = document.querySelector(".custom-cursor-dot");
    const outline = document.querySelector(".custom-cursor-outline");
    if(!dot || !outline) return;

    window.addEventListener("mousemove", (e) => {
        dot.style.opacity = "1";
        outline.style.opacity = "1";
        
        // Dynamic Matrix Translation with Hardware-Accelerated Layout Pointers
        gsap.to(dot, { duration: 0.1, x: e.clientX, y: e.clientY });
        gsap.to(outline, { duration: 0.25, x: e.clientX, y: e.clientY });
    });

    document.addEventListener("mouseleave", () => {
        dot.style.opacity = "0";
        outline.style.opacity = "0";
    });
}

/**
 * 3. RENDER CORE CATEGORY STRUCT INTERFACE DATA ARRAYS
 */
function injectCategoryMatrixInterfaceCards() {
    const target = document.getElementById("categories-injection-flow");
    if(!target) return;
    target.innerHTML = CATEGORIES_MATRIX.map((c, idx) => `
        <div class="col-6 col-md-4 col-lg-2" data-aos="fade-up" data-aos-delay="${idx * 50}">
            <div class="category-lux-frame-card custom-glass-panel" onclick="executeQuickCategoryFilteringSelection('${c.name}')">
                <div class="category-icon-wrapper"><i class="fas ${c.icon}"></i></div>
                <h6 class="fw-bold text-dark mb-1 small">${c.name}</h6>
                <span class="text-muted font-xs">${c.count} Provisions</span>
            </div>
        </div>
    `).join("");
}

/**
 * 4. RENDER MARKETPLACE CORE DATA PACKETS STRUCT GRID
 */
function evaluateAndInjectMarketplaceGrid() {
    const target = document.getElementById("marketplace-grid-injector");
    if(!target) return;

    // Filter Logic Application
    let processingPool = [...RAZA_MART_DATABASE];
    if(ACTIVE_CATEGORY_FILTER !== "All") {
        processingPool = processingPool.filter(p => p.category === ACTIVE_CATEGORY_FILTER || (ACTIVE_CATEGORY_FILTER === "Bakery & Meat" && p.category === "Bakery"));
    }

    // Sorting Engine Mechanics Logic Route Map Configuration Execution
    if(ACTIVE_SORT_METHOD === "price-low") processingPool.sort((a,b) => (a.price*(1-a.discount/100)) - (b.price*(1-b.discount/100)));
    else if(ACTIVE_SORT_METHOD === "price-high") processingPool.sort((a,b) => (b.price*(1-b.discount/100)) - (a.price*(1-a.discount/100)));
    else if(ACTIVE_SORT_METHOD === "rating") processingPool.sort((a,b) => b.rating - a.rating);

    if(processingPool.length === 0) {
        target.innerHTML = `<div class='col-12 text-center py-5 text-muted'><i class='fas fa-exclamation-triangle fa-2x mb-2'></i><p>No inventory packets matching criteria vectors found.</p></div>`;
        return;
    }

    target.innerHTML = processingPool.map(p => {
        const netPrice = Math.round(p.price * (1 - p.discount / 100));
        return `
            <div class="col-sm-6 col-md-4 col-lg-3 product-card-structural-node" data-product-id="${p.id}" data-aos="fade-up">
                <div class="product-lux-card custom-glass-panel">
                    <div class="product-media-vault">
                        <div class="product-badge-stack">
                            ${p.discount > 0 ? `<span class="lux-badge-discount">-${p.discount}% OFF</span>` : ""}
                            ${p.premium ? `<span class="lux-badge-premium"><i class="fas fa-crown"></i> Reserve</span>` : ""}
                        </div>
                        <div class="product-interactive-layer-tray">
                            <button class="icon-action-btn bg-white" onclick="triggerProductQuickInspectionModal(${p.id})" title="Quick System Inspection"><i class="far fa-eye"></i></button>
                            <button class="icon-action-btn bg-white" onclick="executeAddToWishlistAction(${p.id})" title="Add to Wishlist Matrix"><i class="far fa-heart"></i></button>
                        </div>
                        <img src="${p.image}" alt="${p.name}" class="product-show-img img-fluid">
                    </div>
                    <div class="product-structural-details-body">
                        <div>
                            <span class="prod-meta-tag-line">${p.category}</span>
                            <h5 class="product-title-heading">${p.name}</h5>
                            <div class="rating-stars-assembly">
                                ${Array(Math.floor(p.rating)).fill('<i class="fas fa-star"></i>').join("")}
                                ${p.rating % 1 !== 0 ? '<i class="fas fa-star-half-alt"></i>' : ""}
                                <span class="text-muted font-xs ms-1">(${p.reviews})</span>
                            </div>
                        </div>
                        <div>
                            <div class="price-valuation-matrix-cluster">
                                <span class="current-net-valuation">Rs. ${netPrice}</span>
                                ${p.discount > 0 ? `<span class="historical-strike-valuation">Rs. ${p.oldPrice}</span>` : ""}
                            </div>
                            <button class="premium-btn w-100 py-2-5 small text-uppercase font-outfit tracking-wider" onclick="commitProductToCartMemoryArray(${p.id})"><i class="fas fa-cart-plus me-2"></i> Deploy To Cart</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

/**
 * 5. CORE STATE MUTATION ENGINES: CART INTERNAL STORAGE WRITE SYSTEMS
 */
function commitProductToCartMemoryArray(prodId) {
    const matchPacket = RAZA_MART_DATABASE.find(p => p.id === prodId);
    if(!matchPacket) return;

    const targetExistingElement = SYSTEM_CART.find(item => item.product.id === prodId);
    if(targetExistingElement) {
        targetExistingElement.quantity += 1;
    } else {
        SYSTEM_CART.push({ product: matchPacket, quantity: 1 });
    }

    evaluateActiveCartStateChanges();
    
    // Smooth Fly-In UI Feedback Trigger Animation Using Native Components Pointers
    const badge = document.querySelector(".cart-counter");
    if(badge) {
        gsap.fromTo(badge, { scale: 0.6, backgroundColor: "#FF3B30" }, { scale: 1, backgroundColor: "#0FA958", duration: 0.4 });
    }
}

function modifyCartItemQuantityUnitCount(prodId, modifierValue) {
    const targetElement = SYSTEM_CART.find(item => item.product.id === prodId);
    if(!targetElement) return;

    targetElement.quantity += modifierValue;
    if(targetElement.quantity <= 0) {
        SYSTEM_CART = SYSTEM_CART.filter(item => item.product.id !== prodId);
    }
    evaluateActiveCartStateChanges();
}

/**
 * COMPUTE REALTIME PRICING SCALES MATRIX RENDER
 */
function evaluateActiveCartStateChanges() {
    // 1. Refresh Global Counters Badges Indicator
    const aggregateUnits = SYSTEM_CART.reduce((acc, curr) => acc + curr.quantity, 0);
    document.querySelectorAll(".cart-counter").forEach(counterEl => {
        counterEl.textContent = aggregateUnits;
    });

    // 2. Render Side Drawer View Template
    const outputContainer = document.getElementById("cartRealtimeOutputCluster");
    const fallbackMsg = document.getElementById("cartNullPayloadMessage");
    
    if(SYSTEM_CART.length === 0) {
        if(fallbackMsg) fallbackMsg.classList.remove("d-none");
        if(outputContainer) {
            // Remove previous items but keep structural empty tag visible
            const items = outputContainer.querySelectorAll(".cart-live-node-item-row");
            items.forEach(el => el.remove());
        }
        document.getElementById("cartCalculatedSubtotal").textContent = "Rs. 0";
        return;
    }

    if(fallbackMsg) fallbackMsg.classList.add("d-none");
    
    let subtotalAccumulator = 0;
    const computedHTMLRows = SYSTEM_CART.map(item => {
        const finalNetPrice = Math.round(item.product.price * (1 - item.product.discount / 100));
        const cumulativeCost = finalNetPrice * item.quantity;
        subtotalAccumulator += cumulativeCost;

        return `
            <div class="cart-live-node-item-row d-flex align-items-center gap-3 py-3 border-bottom border-white-10">
                <img src="${item.product.image}" alt="" class="rounded" style="width:60px; height:60px; object-fit:contain; background:#FFF; padding:4px;">
                <div class="flex-grow-1">
                    <h6 class="small fw-bold text-dark mb-1 text-truncate max-w-250">${item.product.name}</h6>
                    <span class="font-xs text-muted d-block mb-1">Rs. ${finalNetPrice} / Unit</span>
                    <div class="d-flex align-items-center justify-content-between">
                        <div class="d-flex align-items-center border rounded-pill bg-white px-2">
                            <button class="btn btn-sm p-0 border-0 font-xs" onclick="modifyCartItemQuantityUnitCount(${item.product.id}, -1)"><i class="fas fa-minus px-1"></i></button>
                            <span class="px-2 small fw-bold text-dark">${item.quantity}</span>
                            <button class="btn btn-sm p-0 border-0 font-xs" onclick="modifyCartItemQuantityUnitCount(${item.product.id}, 1)"><i class="fas fa-plus px-1"></i></button>
                        </div>
                        <span class="small fw-bold text-dark font-outfit">Rs. ${cumulativeCost}</span>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    // Retain fallback element construct structure, replace dynamically structural rows safely
    const existingItems = outputContainer.querySelectorAll(".cart-live-node-item-row");
    existingItems.forEach(el => el.remove());
    outputContainer.insertAdjacentHTML("beforeend", computedHTMLRows);

    document.getElementById("cartCalculatedSubtotal").textContent = `Rs. ${subtotalAccumulator}`;
    
    // Synch Checkout View Blocks if visibility flag is enabled
    syncCheckoutSettlementTotalsBlockValues(subtotalAccumulator);
}

function syncCheckoutSettlementTotalsBlockValues(subtotal) {
    const chkSub = document.getElementById("chkSubtotal");
    if(!chkSub) return;

    const deliveryFreightFee = parseInt(document.getElementById("deliveryTypeEngineSelector").value) || 300;
    const computedTaxTariff = Math.round(subtotal * 0.05);
    const grossAggregateTotal = subtotal + deliveryFreightFee + computedTaxTariff;

    document.getElementById("chkSubtotal").textContent = `Rs. ${subtotal}`;
    document.getElementById("chkDelivery").textContent = `Rs. ${deliveryFreightFee}`;
    document.getElementById("chkTax").textContent = `Rs. ${computedTaxTariff}`;
    document.getElementById("chkGrandTotal").textContent = `Rs. ${grossAggregateTotal}`;

    // Render Mini Consignment Itemized View Rows inside Checkout Template Panel Block
    const summaryTarget = document.getElementById("checkoutSummaryInventoryList");
    summaryTarget.innerHTML = SYSTEM_CART.map(item => `
        <div class="d-flex justify-content-between align-items-center small py-2 border-bottom border-light">
            <span class="text-truncate max-w-250">${item.product.name} <strong class="text-success">x${item.quantity}</strong></span>
            <span class="fw-bold text-dark">Rs. ${Math.round(item.product.price * (1 - item.product.discount / 100)) * item.quantity}</span>
        </div>
    `).join("");
}

/**
 * 6. MODULAR CONTROLS & EVENT SYSTEMS INTERCEPT ROUTING REGISTRATION
 */
function registerPlatformEventEngineListeners() {
    // Top Navbar Scrolling Component Structural Transformer Transitions
    window.addEventListener("scroll", () => {
        const nav = document.querySelector(".premium-navbar");
        if(window.scrollY > 40) nav.classList.add("navbar-scrolled");
        else nav.classList.remove("navbar-scrolled");
    });

    // Dark Mode Theme Transition Logic Engine Route Selector
    const themeBtn = document.getElementById("themeToggler");
    if(themeBtn) {
        themeBtn.addEventListener("click", () => {
            const activeTheme = document.documentElement.getAttribute("data-theme");
            const nextTheme = activeTheme === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", nextTheme);
            themeBtn.innerHTML = nextTheme === "dark" ? '<i class="fas fa-sun text-warning"></i>' : '<i class="fas fa-moon"></i>';
        });
    }

    // Category Filter Selection Processing Action Connectors
    const catSelector = document.getElementById("categoryFilterEngine");
    if(catSelector) {
        catSelector.addEventListener("change", (e) => {
            ACTIVE_CATEGORY_FILTER = e.target.value;
            evaluateAndInjectMarketplaceGrid();
        });
    }

    // Global Sorting Dropdown Interceptor Action Route Map
    const sortSelector = document.getElementById("sortEngine");
    if(sortSelector) {
        sortSelector.addEventListener("change", (e) => {
            ACTIVE_SORT_METHOD = e.target.value;
            evaluateAndInjectMarketplaceGrid();
        });
    }

    // Live Instant Parametric Search Core Matching Engine Routing Event Processing Hook
    const searchInput = document.getElementById("liveSearchEngineInputField");
    if(searchInput) {
        searchInput.addEventListener("input", (e) => {
            const val = e.target.value.toLowerCase().trim();
            const feedback = document.getElementById("liveSearchEngineStatusFeedback");
            const targetContainer = document.getElementById("liveSearchEngineResultsPayloadContainer");

            if(val.length < 2) {
                feedback.textContent = "Enter query data stream to initiate search routing matrix matching index.";
                targetContainer.innerHTML = "";
                return;
            }

            const matches = RAZA_MART_DATABASE.filter(p => p.name.toLowerCase().includes(val) || p.category.toLowerCase().includes(val));
            feedback.textContent = `Located ${matches.length} spatial index matches within primary data matrices cluster.`;

            targetContainer.innerHTML = matches.map(p => `
                <div class="col-12 p-2 border-bottom rounded bg-hover-light dynamic-transition d-flex align-items-center gap-3 cursor-pointer" onclick="closeSearchModalAndLoadProductInspection(${p.id})">
                    <img src="${p.image}" alt="" style="width:40px; height:40px; object-fit:contain; background:#FFF;">
                    <div class="flex-grow-1">
                        <h6 class="small mb-0 text-dark fw-bold">${p.name}</h6>
                        <span class="font-xs text-success font-outfit">Rs. ${Math.round(p.price * (1-p.discount/100))}</span>
                    </div>
                    <i class="fas fa-chevron-right text-muted font-xs"></i>
                </div>
            `).join("");
        });
    }

    // Switch Routing Views Actions to Display Checkout Settlements Panels Framework Block Area
    const checkBtn = document.getElementById("cartExecuteCheckoutActionTriggerButton");
    if(checkBtn) {
        checkBtn.addEventListener("click", () => {
            if(SYSTEM_CART.length === 0) {
                alert("Cannot proceed to settlement routing layout. Sourcing cart inventory payload is null.");
                return;
            }
            // Dismiss active offcanvas canvas layer using standard interface triggers mechanisms safely
            const activeOffcanvasInstance = bootstrap.Offcanvas.getInstance(document.getElementById("cartOffcanvas"));
            if(activeOffcanvasInstance) activeOffcanvasInstance.hide();

            const chkSec = document.getElementById("checkout-section");
            chkSec.classList.remove("d-none");
            // Jump processing directly into viewpoint viewport target coordinates instantly
            chkSec.scrollIntoView({ behavior: "smooth" });
            evaluateActiveCartStateChanges();
        });
    }

    // Delivery Cost Shift Logic Selection Listener Interface Mapping
    const delSelect = document.getElementById("deliveryTypeEngineSelector");
    if(delSelect) {
        delSelect.addEventListener("change", () => {
            evaluateActiveCartStateChanges();
        });
    }

    // Checkout Final Form Execution Processing Interface Trigger Event Handler
    const chkForm = document.getElementById("checkoutProcessingEngineForm");
    if(chkForm) {
        chkForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("SUCCESS! System Request Authenticated. Transaction ID Code Generated: RZ-" + Math.floor(Math.random()*900000+100000) + "-LHR. Consignment routed to logistics pipeline.");
            SYSTEM_CART = [];
            evaluateActiveCartStateChanges();
            document.getElementById("checkout-section").classList.add("d-none");
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Telemetry Order Query Interface Database Simulation Execution Action Router
    const trackForm = document.getElementById("trackingControlEngineForm");
    if(trackForm) {
        trackForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const orderIdInputVal = document.getElementById("trackInputId").value;
            const outputBlock = document.getElementById("trackingTelemetryOutput");
            
            document.getElementById("telemetryOrderIdDisplay").textContent = orderIdInputVal.toUpperCase();
            outputBlock.classList.remove("d-none");
            
            // Dynamic Progress Pulse Bar Animation Configurations via Target Element Nodes mapping
            const bar = document.getElementById("telemetryProgressBar");
            gsap.fromTo(bar, { width: "0%" }, { width: "75%", duration: 2, ease: "power2.inOut" });
        });
    }
}

/**
 * QUICK UTILITY ACCELERATOR FOR INTERFACE FILTERS
 */
function executeQuickCategoryFilteringSelection(catName) {
    const el = document.getElementById("categoryFilterEngine");
    if(el) {
        el.value = catName;
        ACTIVE_CATEGORY_FILTER = catName;
        evaluateAndInjectMarketplaceGrid();
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    }
}

/**
 * POP UP MODAL WINDOW CONTENT STRUCT INJECTION ENGINE
 */
function triggerProductQuickInspectionModal(prodId) {
    const p = RAZA_MART_DATABASE.find(item => item.id === prodId);
    if(!p) return;

    const target = document.getElementById("quickViewInspectionModalTargetPayloadRenderContainer");
    const net = Math.round(p.price * (1 - p.discount / 100));

    target.innerHTML = `
        <div class="col-md-6 text-center bg-light rounded p-4">
            <img src="${p.image}" alt="" class="img-fluid max-h-350 object-contain">
        </div>
        <div class="col-md-6 d-flex flex-column justify-content-between">
            <div>
                <span class="badge bg-success mb-2">${p.category}</span>
                <h3 class="fw-bold text-dark mb-1">${p.name}</h3>
                <small class="text-muted d-block mb-3">Model Matrix SKU Sequence: <strong>${p.sku}</strong> | Brand: <strong>${p.brand}</strong></small>
                <div class="h4 fw-bold text-success font-outfit mb-3">Rs. ${net} ${p.discount > 0 ? `<del class="text-muted h6 font-normal ms-2">Rs. ${p.oldPrice}</del>` : ""}</div>
                <p class="small text-secondary leading-relaxed">${p.desc}</p>
            </div>
            <div class="pt-4 border-top">
                <button class="action-glow-btn w-100 py-3 text-uppercase tracking-wider font-outfit fw-bold" onclick="commitProductToCartMemoryArray(${p.id}); dismissQuickViewModalInstance();">Deploy To Cart Framework Pipeline</button>
            </div>
        </div>
    `;

    const modalObj = new bootstrap.Modal(document.getElementById("quickViewInspectionModal"));
    modalObj.show();
}

function dismissQuickViewModalInstance() {
    const el = document.getElementById("quickViewInspectionModal");
    const instance = bootstrap.Modal.getInstance(el);
    if(instance) instance.hide();
}

function closeSearchModalAndLoadProductInspection(prodId) {
    const el = document.getElementById("searchModal");
    const instance = bootstrap.Modal.getInstance(el);
    if(instance) instance.hide();
    
    setTimeout(() => {
        triggerProductQuickInspectionModal(prodId);
    }, 400);
}

function executeAddToWishlistAction(prodId) {
    alert("System Matrix Notification: Product Signature Added to Security Profile Node Wishlist Array.");
}

/**
 * 7. HIGH RESOLUTION OFFERS FLASH TIME SCHEDULING CLOCK ENGINE
 */
function initializeOffersCountdownClockEngine() {
    let targetHorizonHours = 14;
    let targetHorizonMins = 32;
    let targetHorizonSecs = 45;

    setInterval(() => {
        targetHorizonSecs--;
        if(targetHorizonSecs < 0) {
            targetHorizonSecs = 59;
            targetHorizonMins--;
            if(targetHorizonMins < 0) {
                targetHorizonMins = 59;
                targetHorizonHours--;
                if(targetHorizonHours < 0) {
                    targetHorizonHours = 24; // Dynamic reset safety buffer loop structure configuration fallback
                }
            }
        }

        const hrEl = document.getElementById("cd-hours");
        const minEl = document.getElementById("cd-mins");
        const secEl = document.getElementById("cd-secs");

        if(hrEl) hrEl.textContent = String(targetHorizonHours).padStart(2, "0");
        if(minEl) minEl.textContent = String(targetHorizonMins).padStart(2, "0");
        if(secEl) secEl.textContent = String(targetHorizonSecs).padStart(2, "0");
    }, 1000);
}