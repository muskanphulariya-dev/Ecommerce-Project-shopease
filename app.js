// =====================================
// SUPABASE CONNECTION
// =====================================

const SUPABASE_URL = "https://fodeelqitidyygxeuuke.supabase.co";

const SUPABASE_KEY = "sb_publishable_Qg2ExBVZhwngSYIPjzTEiQ_q5io-eNr";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Supabase connected successfully!");
// =====================================
// 1. PRODUCT DATA
// =====================================

const products = [

    // FOOTWEAR
    {
        id: 1,
        name: "Classic Sneakers",
        category: "Footwear",
        price: 1499,
        rating: 4.5,
        reviews: 120,
        description: "Comfortable everyday sneakers with a stylish design.",
    image: "https://images.unsplash.com/photo-1726133731560-7e69521c36b7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Running Shoes",
        category: "Footwear",
        price: 1899,
        rating: 4.6,
        reviews: 95,
        description: "Lightweight running shoes designed for everyday movement.",
        image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=500"
    },
    {
        id: 3,
        name: "Casual White Shoes",
        category: "Footwear",
        price: 1299,
        rating: 4.4,
        reviews: 80,
        description: "Minimal white shoes that match casual outfits.",
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
    },
    {
        id: 4,
        name: "Sports Shoes",
        category: "Footwear",
        price: 2199,
        rating: 4.7,
        reviews: 150,
        description: "Supportive sports shoes for active everyday use.",
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600"
    },

    // ACCESSORIES
    {
        id: 5,
        name: "Casual Backpack",
        category: "Accessories",
        price: 999,
        rating: 4.3,
        reviews: 85,
        description: "A spacious backpack for college, work and travel.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
        id: 6,
        name: "Leather Handbag",
        category: "Accessories",
        price: 1599,
        rating: 4.5,
        reviews: 70,
        description: "A stylish handbag for everyday use.",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    },
    {
        id: 7,
        name: "Classic Sunglasses",
        category: "Accessories",
        price: 799,
        rating: 4.2,
        reviews: 65,
        description: "Classic sunglasses to complete your everyday look.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },
    {
        id: 8,
        name: "Wrist Watch",
        category: "Accessories",
        price: 1199,
        rating: 4.6,
        reviews: 110,
        description: "A simple and elegant wrist watch.",
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600"
    },

    // ELECTRONICS
    {
        id: 9,
        name: "Smart Watch",
        category: "Electronics",
        price: 2499,
        rating: 4.7,
        reviews: 200,
        description: "A smart watch for tracking your everyday activity.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 10,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1799,
        rating: 4.5,
        reviews: 140,
        description: "Wireless headphones for music and entertainment.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 11,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 1299,
        rating: 4.4,
        reviews: 90,
        description: "Portable speaker for enjoying music anywhere.",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },
    {
        id: 12,
        name: "Wireless Earbuds",
        category: "Electronics",
        price: 1499,
        rating: 4.3,
        reviews: 105,
        description: "Compact wireless earbuds for daily listening.",
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600"
    },

    // CLOTHING
    {
        id: 13,
        name: "Casual T-Shirt",
        category: "Clothing",
        price: 599,
        rating: 4.3,
        reviews: 75,
        description: "A comfortable casual t-shirt for everyday wear.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        id: 14,
        name: "Denim Jacket",
        category: "Clothing",
        price: 1899,
        rating: 4.6,
        reviews: 100,
        description: "A versatile denim jacket for casual outfits.",
        image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600"
    },
    {
        id: 15,
        name: "Casual Hoodie",
        category: "Clothing",
        price: 1299,
        rating: 4.5,
        reviews: 88,
        description: "A comfortable hoodie for relaxed everyday styling.",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600"
    }
];

window.products = products;


// =====================================
// 2. SELECT HTML ELEMENTS
// =====================================

const container = document.getElementById("product-container");

const cartDisplay = document.querySelector(".cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalDisplay = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");

const wishlistContainer = document.getElementById("wishlist-items");
const wishlistCount = document.getElementById("wishlist-count");


// =====================================
// 3. LOAD DATA FROM LOCAL STORAGE
// =====================================

function loadFromStorage(key, fallback) {
    try {
        const savedData = JSON.parse(localStorage.getItem(key));

        return savedData ?? fallback;

    } catch (error) {
        console.error("Could not load saved data:", error);
        return fallback;
    }
}

let cart = loadFromStorage("shopEaseCart", []);

let wishlist = loadFromStorage("shopEaseWishlist", []);

let filteredProducts = [...products];


// =====================================
// 4. DISPLAY PRODUCTS
// =====================================

function displayProducts() {

    if (!container) return;

    container.innerHTML = "";

    if (filteredProducts.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    filteredProducts.forEach(function(product) {

        const isWishlisted = wishlist.includes(product.id);

        const productCard = document.createElement("div");

        productCard.classList.add("product-card");

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <p>★ ${product.rating} (${product.reviews} reviews)</p>

            <button
                class="wishlist-btn ${isWishlisted ? "wishlisted" : ""}"
                data-id="${product.id}"
                data-action="wishlist">

                ${isWishlisted ? "♥ Saved" : "♡ Wishlist"}

            </button>

            <button class="add-cart-btn" data-id="${product.id}">
                Add to Cart
            </button>

            <button class="view-details-btn" data-id="${product.id}">
                View Details
            </button>
        `;

        container.appendChild(productCard);
    });
}


// =====================================
// 5. SEARCH AND CATEGORY FILTER
// =====================================

function filterProducts() {

    const searchValue = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const selectedCategory = categoryFilter
        ? categoryFilter.value
        : "all";

    filteredProducts = products.filter(function(product) {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts();
}

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterProducts);
}


// =====================================
// 6. SAVE CART
// =====================================

function saveCart() {

    localStorage.setItem("shopEaseCart", JSON.stringify(cart));
}


// =====================================
// 7. ADD PRODUCT TO CART
// =====================================

function addToCart(productId) {

    const selectedProduct = products.find(function(product) {
        return product.id === Number(productId);
    });

    if (!selectedProduct) return;

    const existingProduct = cart.find(function(item) {
        return item.id === selectedProduct.id;
    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            ...selectedProduct,
            quantity: 1
        });
    }

    updateCart();
}

window.addToCart = addToCart;


// =====================================
// 8. DISPLAY CART
// =====================================

function displayCart() {

    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {

        cartItemsContainer.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';
    }

    cart.forEach(function(item) {

        const cartItem = document.createElement("div");

        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>₹${item.price}</p>

                <div class="quantity-controls">

                    <button data-action="decrease" data-id="${item.id}">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button data-action="increase" data-id="${item.id}">
                        +
                    </button>

                    <button
                        class="remove-btn"
                        data-action="remove"
                        data-id="${item.id}">
                        Remove
                    </button>

                </div>

            </div>

            <strong>₹${item.price * item.quantity}</strong>
        `;

        cartItemsContainer.appendChild(cartItem);
    });

    const total = cart.reduce(function(sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

    const totalQuantity = cart.reduce(function(sum, item) {
        return sum + item.quantity;
    }, 0);

    if (cartTotalDisplay) {
        cartTotalDisplay.textContent = total;
    }

    if (cartDisplay) {
        cartDisplay.textContent = `Cart (${totalQuantity})`;
    }
}


// =====================================
// 9. UPDATE CART
// =====================================

function updateCart() {

    saveCart();

    displayCart();
}


// =====================================
// 10. WISHLIST FUNCTIONALITY
// =====================================

// SAVE WISHLIST

function saveWishlist() {

    localStorage.setItem(
        "shopEaseWishlist",
        JSON.stringify(wishlist)
    );
}


// UPDATE WISHLIST COUNT

function updateWishlistCount() {

    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }
}


// ADD OR REMOVE PRODUCT FROM WISHLIST

function toggleWishlist(productId) {

    productId = Number(productId);

    const productExists = products.some(function(product) {
        return product.id === productId;
    });

    if (!productExists) return;

    if (wishlist.includes(productId)) {

        wishlist = wishlist.filter(function(id) {
            return id !== productId;
        });

    } else {

        wishlist.push(productId);
    }

    saveWishlist();

    displayProducts();

    displayWishlist();

    updateWishlistCount();
}


// DISPLAY WISHLIST PRODUCTS

function displayWishlist() {

    if (!wishlistContainer) return;

    wishlistContainer.innerHTML = "";

    if (wishlist.length === 0) {

        wishlistContainer.innerHTML = `
            <p class="empty-wishlist">
                Your wishlist is empty. Add products you love!
            </p>
        `;

        updateWishlistCount();

        return;
    }

    wishlist.forEach(function(productId) {

        const product = products.find(function(item) {
            return item.id === productId;
        });

        if (!product) return;

        const wishlistCard = document.createElement("div");

        wishlistCard.classList.add("wishlist-card");

        wishlistCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="wishlist-card-info">

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <p>★ ${product.rating} (${product.reviews} reviews)</p>

                <button
                    class="add-cart-btn"
                    data-action="wishlist-add-cart"
                    data-id="${product.id}">
                    Add to Cart
                </button>

                <button
                    class="wishlist-remove-btn"
                    data-action="wishlist-remove"
                    data-id="${product.id}">
                    Remove
                </button>

            </div>
        `;

        wishlistContainer.appendChild(wishlistCard);
    });

    updateWishlistCount();
}


// WISHLIST BUTTON EVENTS ON PRODUCT CARDS

if (container) {

    container.addEventListener("click", function(event) {

        const wishlistButton = event.target.closest(".wishlist-btn");

        const addButton = event.target.closest(".add-cart-btn");

        const detailsButton = event.target.closest(".view-details-btn");


        if (wishlistButton) {

            const productId = Number(wishlistButton.dataset.id);

            toggleWishlist(productId);

            return;
        }


        if (addButton) {

            const productId = Number(addButton.dataset.id);

            addToCart(productId);

            addButton.textContent = "Added!";

            setTimeout(function() {
                addButton.textContent = "Add to Cart";
            }, 1000);

            return;
        }


        if (detailsButton) {

            const productId = Number(detailsButton.dataset.id);

            showProductDetails(productId);
        }
    });
}


// WISHLIST SECTION BUTTON EVENTS

if (wishlistContainer) {

    wishlistContainer.addEventListener("click", function(event) {

        const button = event.target.closest("button");

        if (!button) return;

        const productId = Number(button.dataset.id);

        const action = button.dataset.action;


        if (action === "wishlist-remove") {

            toggleWishlist(productId);
        }


        if (action === "wishlist-add-cart") {

            addToCart(productId);

            button.textContent = "Added!";

            setTimeout(function() {
                button.textContent = "Add to Cart";
            }, 1000);
        }
    });
}


// =====================================
// 11. QUANTITY AND REMOVE BUTTONS
// =====================================

if (cartItemsContainer) {

    cartItemsContainer.addEventListener("click", function(event) {

        const button = event.target.closest("button");

        if (!button) return;

        const productId = Number(button.dataset.id);

        const action = button.dataset.action;

        const selectedItem = cart.find(function(item) {
            return item.id === productId;
        });

        if (!selectedItem) return;


        if (action === "increase") {

            selectedItem.quantity++;
        }

        else if (action === "decrease") {

            selectedItem.quantity--;

            if (selectedItem.quantity <= 0) {

                cart = cart.filter(function(item) {
                    return item.id !== productId;
                });
            }
        }

        else if (action === "remove") {

            cart = cart.filter(function(item) {
                return item.id !== productId;
            });
        }

        updateCart();
    });
}


// =====================================
// 12. SAME-PAGE PRODUCT DETAILS
// =====================================

function showProductDetails(productId) {

    const product = products.find(function(item) {
        return item.id === Number(productId);
    });

    if (!product) return;

    let detailsSection = document.getElementById("product-details-section");

    if (!detailsSection) {

        detailsSection = document.createElement("section");

        detailsSection.id = "product-details-section";
        detailsSection.className = "product-details-section";

        const cartSection = document.getElementById("cart");

        const main = document.querySelector("main");

        if (cartSection && main) {

            main.insertBefore(detailsSection, cartSection);

        } else if (main) {

            main.appendChild(detailsSection);
        }
    }

    detailsSection.innerHTML = `
        <h2>Product Details</h2>

        <div class="product-details">

            <div class="details-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="details-info">

                <p>${product.category}</p>

                <h2>${product.name}</h2>

                <h3>₹${product.price}</h3>

                <p>★ ${product.rating} (${product.reviews} reviews)</p>

                <p>${product.description}</p>

                <button id="details-add-cart" class="add-cart-btn">
                    Add to Cart
                </button>

                <button id="details-wishlist" class="wishlist-btn">
                    ${wishlist.includes(product.id) ? "♥ Saved" : "♡ Wishlist"}
                </button>

                <button id="close-details" class="view-details-btn">
                    Back to Products
                </button>

            </div>
        </div>
    `;

    detailsSection.scrollIntoView({
        behavior: "smooth"
    });


    document.getElementById("details-add-cart")
        .addEventListener("click", function() {

            addToCart(product.id);

            alert("Product added to cart!");
        });


    document.getElementById("details-wishlist")
        .addEventListener("click", function() {

            toggleWishlist(product.id);

            document.getElementById("details-wishlist").textContent =
                wishlist.includes(product.id) ? "♥ Saved" : "♡ Wishlist";
        });


    document.getElementById("close-details")
        .addEventListener("click", function() {

            detailsSection.innerHTML = "";

            document.getElementById("products")
                .scrollIntoView({ behavior: "smooth" });
        });
}



 
// =====================================
// 13. CHECKOUT POPUP
// =====================================

const checkoutOverlay = document.getElementById("checkout-overlay");
const closeCheckout = document.getElementById("close-checkout");
const checkoutSummary = document.getElementById("checkout-summary");
const checkoutForm = document.getElementById("checkout-form");

// ORDER CONFIRMATION ELEMENTS
const orderConfirmation = document.getElementById("order-confirmation");
const confirmationDetails = document.getElementById("confirmation-details");
const continueShopping = document.getElementById("continue-shopping");

// OPEN CHECKOUT
if (checkoutBtn && checkoutOverlay) {

    checkoutBtn.addEventListener("click", function() {

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        let total = 0;
        checkoutSummary.innerHTML = "";

        cart.forEach(function(item) {

            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            checkoutSummary.innerHTML += `
                <p>${item.name} x ${item.quantity} - ₹${itemTotal}</p>
            `;
        });

        checkoutSummary.innerHTML += `
            <h3>Total: ₹${total}</h3>
        `;

        checkoutOverlay.style.display = "flex";
    });
}

// CLOSE CHECKOUT
if (closeCheckout) {

    closeCheckout.addEventListener("click", function() {
        checkoutOverlay.style.display = "none";
    });
}

// CLICK OUTSIDE TO CLOSE
if (checkoutOverlay) {

    checkoutOverlay.addEventListener("click", function(event) {

        if (event.target === checkoutOverlay) {
            checkoutOverlay.style.display = "none";
        }
    });
}

// PLACE ORDER
if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const orderId = "SE" + Date.now();

        const total = cart.reduce(function(sum, item) {
            return sum + item.price * item.quantity;
        }, 0);

        const order = {
            orderId: orderId,

            items: cart.map(function(item) {
                return {
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity
                };
            }),

            total: total,
            paymentMethod: "Cash on Delivery",
            status: "Order Placed",
            date: new Date().toLocaleString()
        };

        // SAVE ORDER
        const orders = loadFromStorage("shopEaseOrders", []);
        orders.push(order);

        localStorage.setItem("shopEaseOrders", JSON.stringify(orders));

        // UPDATE ORDER HISTORY
        if (typeof displayOrderHistory === "function") {
            displayOrderHistory();
        }

        // EMPTY CART
        cart = [];
        updateCart();

        // CLOSE CHECKOUT
        checkoutOverlay.style.display = "none";
        checkoutForm.reset();

        // SHOW ORDER CONFIRMATION
        if (orderConfirmation && confirmationDetails) {

            confirmationDetails.innerHTML = `
                <p><strong>Order ID:</strong> ${order.orderId}</p>
                <p><strong>Total Amount:</strong> ₹${order.total}</p>
                <p><strong>Payment:</strong> ${order.paymentMethod}</p>
                <p><strong>Status:</strong> ${order.status}</p>
            `;

            orderConfirmation.style.display = "flex";

            orderConfirmation.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

    });
}

// CONTINUE SHOPPING
if (continueShopping) {

    continueShopping.addEventListener("click", function() {

        if (orderConfirmation) {
            orderConfirmation.style.display = "none";
        }

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });
    });
}



 
 // =====================================
 // 14. EMAIL OTP AUTHENTICATION
 // =====================================

const openAuth = document.getElementById("open-auth");
const closeAuth = document.getElementById("close-auth");
const authOverlay = document.getElementById("auth-overlay");

const emailForm = document.getElementById("email-form");
const otpForm = document.getElementById("otp-form");

const authEmail = document.getElementById("auth-email");
const authName = document.getElementById("auth-name");
const nameLabel = document.getElementById("name-label");
const authOtp = document.getElementById("auth-otp");

const authMessage = document.getElementById("auth-message");
const authTitle = document.getElementById("auth-title");
const authDescription = document.getElementById("auth-description");

const sendOtpBtn = document.getElementById("send-otp-btn");
const resendOtpBtn = document.getElementById("resend-otp");
const switchSignup = document.getElementById("switch-signup");
const authSwitch = document.getElementById("auth-switch");
const logoutBtn = document.getElementById("logout-btn");

let isSignup = false;


// OPEN POPUP

if (openAuth) {
    openAuth.addEventListener("click", function(event) {
        event.preventDefault();

        authOverlay.hidden = false;
        document.body.classList.add("auth-open");

        emailForm.hidden = false;
        otpForm.hidden = true;

        authMessage.textContent = "";
    });
}


// CLOSE POPUP

function closeAuthPopup() {
    authOverlay.hidden = true;
    document.body.classList.remove("auth-open");
}

if (closeAuth) {
    closeAuth.addEventListener("click", closeAuthPopup);
}

if (authOverlay) {
    authOverlay.addEventListener("click", function(event) {
        if (event.target === authOverlay) {
            closeAuthPopup();
        }
    });
}


// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && authOverlay && !authOverlay.hidden) {
        closeAuthPopup();
    }
});


// SWITCH LOGIN / SIGNUP

if (switchSignup) {
    switchSignup.addEventListener("click", function(event) {
        event.preventDefault();

        isSignup = !isSignup;

        authTitle.textContent = isSignup
            ? "Create Your Account"
            : "Welcome to ShopEase!";

        authDescription.textContent = isSignup
            ? "Sign up using your email address."
            : "Login using your email address.";

        nameLabel.hidden = !isSignup;
        authName.hidden = !isSignup;
        authName.required = isSignup;

        switchSignup.textContent = isSignup
            ? "Login"
            : "Create Account";

        authSwitch.firstChild.textContent = isSignup
            ? "Already have an account? "
            : "New to ShopEase?";

        authMessage.textContent = "";
    });
}


/** SEND OTP

if (emailForm) {
    emailForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = authEmail.value.trim();

        if (isSignup && !authName.value.trim()) {
            authMessage.textContent = "Please enter your name.";
            return;
        }

        sendOtpBtn.disabled = true;
        authMessage.textContent = "Sending OTP...";

        try {
            const { error } = await supabaseClient.auth.signInWithOtp({
                email: email,
                options: {
                    shouldCreateUser: isSignup,
                    data: isSignup
                        ? { full_name: authName.value.trim() }
                        : undefined
                }
            });

            if (error) throw error;

            emailForm.hidden = true;
            otpForm.hidden = false;

            authMessage.textContent = "OTP sent! Check your email.";

        } catch (error) {
            authMessage.textContent = error.message;
        }

        sendOtpBtn.disabled = false;
    });
} **/   

// SEND OTP
if (emailForm) {
    emailForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = authEmail.value.trim();

        if (isSignup && !authName.value.trim()) {
            authMessage.textContent = "Please enter your name.";
            return;
        }

        sendOtpBtn.disabled = true;
        authMessage.textContent = "Sending OTP...";

        try {
            const { error } = await supabaseClient.auth.signInWithOtp({
                email: email,
                options: {
                    shouldCreateUser: isSignup,
                    data: isSignup
                        ? { full_name: authName.value.trim() }
                        : undefined
                }
            });

            if (error) throw error;

            emailForm.hidden = true;
            otpForm.hidden = false;
            authMessage.textContent = "OTP sent! Check your email.";

        } catch (error) {
            authMessage.textContent = error.message;
            console.error("OTP Error:", error);
        }

        sendOtpBtn.disabled = false;
    });
}



// VERIFY OTP

if (otpForm) {
    otpForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = authEmail.value.trim();
        const token = authOtp.value.trim();

        authMessage.textContent = "Verifying OTP...";

        try {
            const { data, error } =
                await supabaseClient.auth.verifyOtp({
                    email: email,
                    token: token,
                    type: "email"
                });

            if (error) throw error;

            authMessage.textContent = "Email verified successfully!";

            if (data.user) {
                openAuth.textContent = data.user.email;
            }

            setTimeout(closeAuthPopup, 1200);

        } catch (error) {
            authMessage.textContent = error.message;
        }
    });
}


// RESEND OTP

if (resendOtpBtn) {
    resendOtpBtn.addEventListener("click", async function() {
        authMessage.textContent = "Resending OTP...";

        try {
            const { error } = await supabaseClient.auth.signInWithOtp({
                email: authEmail.value.trim(),
                options: {
                    shouldCreateUser: isSignup
                }
            });

            if (error) throw error;

            authMessage.textContent = "New OTP sent to your email.";

        } catch (error) {
            authMessage.textContent = error.message;
        }
    });
}


// LOGOUT

if (logoutBtn) {
    logoutBtn.addEventListener("click", async function() {
        const { error } = await supabaseClient.auth.signOut();

        if (error) {
            authMessage.textContent = error.message;
            return;
        }

        openAuth.textContent = "Login";
        logoutBtn.hidden = true;

        authMessage.textContent = "Logged out successfully.";
    });
}


// RESTORE LOGIN SESSION

async function checkAuthSession() {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        console.error(error.message);
        return;
    }

    if (data.session && openAuth) {
        openAuth.textContent = data.session.user.email;
    }
}

checkAuthSession();


// LISTEN FOR AUTH CHANGES

supabaseClient.auth.onAuthStateChange(function(event, session) {
    if (openAuth) {
        openAuth.textContent = session
            ? session.user.email
            : "Login";
    }
});


// =====================================
// 15. INITIAL DISPLAY
// =====================================

displayProducts();
displayCart();
displayWishlist();
updateWishlistCount();

// =====================================
// 16. ORDER HISTORY
// =====================================

function displayOrderHistory() {

    const orderContainer = document.getElementById(
        "order-history-container"
    );

    if (!orderContainer) return;

    const orders = loadFromStorage("shopEaseOrders", []);

    orderContainer.innerHTML = "";

    if (orders.length === 0) {
        orderContainer.innerHTML = `
            <p class="empty-orders">
                You haven't placed any orders yet.
            </p>
        `;
        return;
    }

    orders.slice().reverse().forEach(function(order) {

        const orderCard = document.createElement("div");

        orderCard.classList.add("order-card");

        orderCard.innerHTML = `
            <h3>Order ID: ${order.orderId}</h3>
            <p><strong>Date:</strong> ${order.date}</p>
            <p><strong>Total:</strong> ₹${order.total}</p>
            <p><strong>Payment:</strong> ${order.paymentMethod}</p>
            <p><strong>Status:</strong> ${order.status}</p>

${order.status !== "Cancelled" ? `
    <button class="cancel-order-btn" data-id="${order.orderId}">
        Cancel Order
    </button>
` : ""}

<h4>Products:</h4>

            <h4>Products:</h4>

            ${order.items.map(function(item) {
                return `
                    <p>${item.name} x ${item.quantity}</p>
                `;
            }).join("")}
        `;

        orderContainer.appendChild(orderCard);
    });
}

displayOrderHistory();

// =====================================
// 17. CANCEL ORDER
// =====================================

const orderHistoryContainer = document.getElementById("order-history-container");

if (orderHistoryContainer) {

    orderHistoryContainer.addEventListener("click", function(event) {

        if (event.target.classList.contains("cancel-order-btn")) {

            const orderId = event.target.dataset.id;

            const confirmCancel = confirm(
                "Are you sure you want to cancel this order?"
            );

            if (!confirmCancel) {
                return;
            }

            const orders = loadFromStorage("shopEaseOrders", []);

            const updatedOrders = orders.map(function(order) {

                if (order.orderId === orderId) {
                    order.status = "Cancelled";
                }

                return order;
            });

            localStorage.setItem(
                "shopEaseOrders",
                JSON.stringify(updatedOrders)
            );

            displayOrderHistory();

            alert("Your order has been cancelled!");
        }

    });
}


