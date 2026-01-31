// Product Database
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        category: "Smartphones",
        price: 10,
        rating: "★★★★★",
        description: "6.7-inch display, A17 Pro chip, advanced camera system",
        specs: "• Display: 6.7-inch Super Retina XDR\n• Camera: 48MP Main + 12MP Ultra Wide\n• Battery: 4685 mAh\n• Storage: 256GB",
        emoji: "📱"
    },
    {
        id: 2,
        name: "Samsung Galaxy S24",
        category: "smartphones",
        price: 10,
        rating: "★★★★★",
        description: "6.1-inch AMOLED, Snapdragon 8 Gen 3, 50MP camera",
        specs: "• Display: 6.1-inch Dynamic AMOLED 2X\n• Processor: Snapdragon 8 Gen 3\n• Camera: 50MP Main\n• Battery: 4000 mAh",
        emoji: "📱"
    },
    {
        id: 3,
        name: "iPad Pro 12.9",
        category: "tablets",
        price: 20,
        rating: "★★★★★",
        description: "12.9-inch Liquid Retina XDR, M2 chip, stunning display",
        specs: "• Display: 12.9-inch Liquid Retina XDR\n• Processor: M2 chip\n• Storage: 512GB\n• ProMotion 120Hz",
        emoji: "📲"
    },
    {
        id: 4,
        name: "Samsung Galaxy Tab S10",
        category: "tablets",
        price: 80,
        rating: "★★★★☆",
        description: "10.9-inch AMOLED, Snapdragon 8 Gen 3, S Pen included",
        specs: "• Display: 10.9-inch Dynamic AMOLED\n• Processor: Snapdragon 8 Gen 3\n• Stylus: S Pen included\n• Storage: 256GB",
        emoji: "📲"
    },
    {
        id: 5,
        name: "Apple Watch Series 9",
        category: "wearables",
        price: 39,
        rating: "★★★★★",
        description: "1.9-inch display, always-on, fitness tracking",
        specs: "• Display: 1.9-inch Retina\n• Water Resistant: 50m\n• Battery: All-day battery\n• Health: ECG, Blood Oxygen",
        emoji: "⌚"
    },
    {
        id: 6,
        name: "Samsung Galaxy Watch 6",
        category: "wearables",
        price: 40,
        rating: "★★★★☆",
        description: "1.3-inch AMOLED, Wear OS 3, long battery life",
        specs: "• Display: 1.3-inch AMOLED\n• OS: Wear OS 3\n• Battery: Up to 40 hours\n• Water Resistant: 50m",
        emoji: "⌚"
    },
    {
        id: 7,
        name: "AirPods Pro",
        category: "accessories",
        price: 50,
        rating: "★★★★★",
        description: "Active noise cancellation, transparency mode, spatial audio",
        specs: "• Features: ANC, Transparency Mode\n• Audio: Spatial Audio\n• Battery: Up to 6 hours\n• Charging Case Included",
        emoji: "🎧"
    },
    {
        id: 8,
        name: "Sony WH-1000XM5",
        category: "accessories",
        price: 39,
        rating: "★★★★★",
        description: "Industry-leading noise cancellation, 30-hour battery",
        specs: "• Features: ANC, LDAC\n• Battery: 30 hours\n• Drivers: 40mm\n• Connection: Bluetooth 5.3",
        emoji: "🎧"
    },
    {
        id: 9,
        name: "Google Pixel 8",
        category: "smartphones",
        price: 79,
        rating: "★★★★★",
        description: "6.2-inch OLED, Tensor G3, AI-powered camera",
        specs: "• Display: 6.2-inch OLED\n• Processor: Tensor G3\n• Camera: 50MP Main + 12MP Ultra Wide\n• Battery: 4575 mAh",
        emoji: "📱"
    },
    {
        id: 10,
        name: "OnePlus 12",
        category: "smartphones",
        price: 80,
        rating: "★★★★☆",
        description: "6.7-inch AMOLED, Snapdragon 8 Gen 3, 100W charging",
        specs: "• Display: 6.7-inch AMOLED\n• Processor: Snapdragon 8 Gen 3\n• Charging: 100W Super VOOC\n• Battery: 5400 mAh",
        emoji: "📱"
    },
    {
        id: 11,
        name: "Fitbit Sense 2",
        category: "wearables",
        price: 90,
        rating: "★★★★☆",
        description: "Advanced health tracking, EDA sensor, stress management",
        specs: "• Display: 1.58-inch AMOLED\n• Health: ECG, Blood Oxygen, EDA\n• Battery: 6+ days\n• Water Resistant: 50m",
        emoji: "⌚"
    },
    {
        id: 12,
        name: "Anker PowerBank",
        category: "accessories",
        price: 49.99,
        rating: "★★★★★",
        description: "30000mAh capacity, fast charging, dual USB-C ports",
        specs: "• Capacity: 30000mAh\n• Output: 65W\n• Ports: 2x USB-C\n• Weight: 680g",
        emoji: "🔋"
    }
];

let cart = [];
let currentFilter = 'all';
let currentUser = null;

// Load user from localStorage on page load
function loadUserFromStorage() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserUI();
    }
}

// Initialize Products
function initializeProducts() {
    displayProducts(products);
}

// Display Products
function displayProducts(productsToDisplay) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image" onclick="showProductDetail(${product.id})">
                ${product.emoji}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-rating">${product.rating}</div>
                <div class="product-footer">
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id}, event)">Add Cart</button>
                </div>
            </div>
        `;
        grid.appendChild(productCard);
    });
}

// Filter Products
function filterProducts(category) {
    currentFilter = category;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter and display
    const filtered = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    displayProducts(filtered);
}

// Add to Cart
function addToCart(productId, event) {
    event.stopPropagation();
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartCount();
    showNotification('Added to cart!');
}

// Update Cart Count
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Show Cart
document.getElementById('cartIcon').addEventListener('click', () => {
    document.getElementById('cartModal').style.display = 'block';
    updateCartDisplay();
});

// Close Cart
function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

// Close Product Detail
function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
}

// Update Cart Display
function updateCartDisplay() {
    const cartItemsDiv = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        document.getElementById('subtotal').textContent = '$0.00';
        document.getElementById('tax').textContent = '$0.00';
        document.getElementById('total').textContent = '$0.00';
        return;
    }

    cartItemsDiv.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="changeQuantity(${item.id}, -1)">−</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');

    updateCartTotals();
}

// Change Quantity
function changeQuantity(productId, change) {
    const item = cart.find(p => p.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartDisplay();
            updateCartCount();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
    updateCartCount();
}

// Update Cart Totals
function updateCartTotals() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = '$' + subtotal.toFixed(2);
    document.getElementById('tax').textContent = '$' + tax.toFixed(2);
    document.getElementById('total').textContent = '$' + total.toFixed(2);
}

// Show Product Detail
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    const detailContent = document.getElementById('productDetailContent');
    
    detailContent.innerHTML = `
        <div class="product-detail-image">${product.emoji}</div>
        <div class="product-detail-info">
            <h2>${product.name}</h2>
            <div class="price">$${product.price.toFixed(2)}</div>
            <div class="product-rating">${product.rating}</div>
            <p>${product.description}</p>
            <div class="specs">${product.specs.split('\n').join('<br>')}</div>
            <button class="detail-add-btn" onclick="addToCart(${product.id}, event)">Add to Cart</button>
        </div>
    `;
    
    document.getElementById('productModal').style.display = 'block';
}

// Checkout
function checkout() {
    if (!currentUser) {
        alert('Please login to proceed with checkout!');
        openLoginModal();
        return;
    }

    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    // Close cart modal and open checkout
    closeCart();
    openCheckout();
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        z-index: 2000;
        animation: slideIn 0.3s;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Close modals when clicking outside
window.addEventListener('click', (event) => {
    const cartModal = document.getElementById('cartModal');
    const productModal = document.getElementById('productModal');
    const loginModal = document.getElementById('loginModal');
    
    if (event.target === cartModal) {
        closeCart();
    }
    if (event.target === productModal) {
        closeProductModal();
    }
    if (event.target === loginModal) {
        closeLoginModal();
    }
});

// LOGIN & AUTHENTICATION FUNCTIONS

function openLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('loginForm').reset();
    document.getElementById('signupForm').reset();
}

function switchLoginTab(tab) {
    // Hide all forms
    document.getElementById('loginForm').classList.remove('active');
    document.getElementById('signupForm').classList.remove('active');
    
    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    // Show selected form
    if (tab === 'login') {
        document.getElementById('loginForm').classList.add('active');
        document.querySelectorAll('.tab-btn')[0].classList.add('active');
    } else {
        document.getElementById('signupForm').classList.add('active');
        document.querySelectorAll('.tab-btn')[1].classList.add('active');
    }
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('loginMessage');
    
    // Get all registered users
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = {
            name: user.name,
            email: user.email
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserUI();
        message.textContent = '✓ Login successful!';
        message.classList.add('success');
        message.classList.remove('error');
        
        setTimeout(() => {
            closeLoginModal();
        }, 1500);
    } else {
        message.textContent = '✗ Invalid email or password!';
        message.classList.add('error');
        message.classList.remove('success');
    }
}

function handleSignup(event) {
    event.preventDefault();
    
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const message = document.getElementById('signupMessage');
    
    if (password !== confirmPassword) {
        message.textContent = '✗ Passwords do not match!';
        message.classList.add('error');
        message.classList.remove('success');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.some(u => u.email === email)) {
        message.textContent = '✗ Email already registered!';
        message.classList.add('error');
        message.classList.remove('success');
        return;
    }
    
    // Add new user
    users.push({
        name: fullname,
        email: email,
        password: password
    });
    
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = {
        name: fullname,
        email: email
    };
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateUserUI();
    
    message.textContent = '✓ Account created successfully!';
    message.classList.add('success');
    message.classList.remove('error');
    
    setTimeout(() => {
        closeLoginModal();
    }, 1500);
}

function updateUserUI() {
    const loginBtn = document.getElementById('loginBtnNav');
    const userProfile = document.getElementById('userProfile');
    const adminBtn = document.getElementById('adminBtn');
    
    if (currentUser) {
        loginBtn.style.display = 'none';
        userProfile.style.display = 'flex';
        document.getElementById('userName').textContent = `👤 ${currentUser.name}`;
        
        // Show admin button if user is admin
        if (currentUser.email === ADMIN_EMAIL) {
            adminBtn.style.display = 'block';
        } else {
            adminBtn.style.display = 'none';
        }
    } else {
        loginBtn.style.display = 'block';
        userProfile.style.display = 'none';
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserUI();
    cart = [];
    updateCartCount();
    showNotification('Logged out successfully!');
}

// CHECKOUT FUNCTIONS

function openCheckout() {
    document.getElementById('checkoutModal').style.display = 'block';
    updateCheckoutDisplay();
}

function closeCheckout() {
    document.getElementById('checkoutModal').style.display = 'none';
}

function updateCheckoutDisplay() {
    const checkoutItemsDiv = document.getElementById('checkoutItems');
    
    checkoutItemsDiv.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <div>
                <div class="item-name">${item.name}</div>
                <div class="item-qty">Qty: ${item.quantity}</div>
            </div>
            <div class="item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');

    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = 10;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    document.getElementById('checkoutSubtotal').textContent = '$' + subtotal.toFixed(2);
    document.getElementById('checkoutShipping').textContent = '$' + shipping.toFixed(2);
    document.getElementById('checkoutTax').textContent = '$' + tax.toFixed(2);
    document.getElementById('checkoutTotal').textContent = '$' + total.toFixed(2);
}

function toggleBillingForm() {
    const sameAddress = document.getElementById('sameAddress').checked;
    document.getElementById('billingForm').style.display = sameAddress ? 'none' : 'block';
}

function showPaymentForm(method) {
    document.querySelectorAll('.payment-form').forEach(form => {
        form.classList.remove('active');
    });
    
    if (method === 'card') {
        document.getElementById('cardPayment').classList.add('active');
    } else if (method === 'paypal') {
        document.getElementById('paypalPayment').classList.add('active');
    } else if (method === 'transfer') {
        document.getElementById('transferPayment').classList.add('active');
    }
}

function processPayment(event) {
    event.preventDefault();
    
    const fullname = document.getElementById('ship-fullname').value;
    const phone = document.getElementById('ship-phone').value;
    const address = document.getElementById('ship-address').value;
    const city = document.getElementById('ship-city').value;
    const state = document.getElementById('ship-state').value;
    const zip = document.getElementById('ship-zip').value;
    const country = document.getElementById('ship-country').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const message = document.getElementById('checkoutMessage');
    
    if (!agreeTerms) {
        message.textContent = '✗ Please agree to the terms and conditions';
        message.classList.add('error');
        message.classList.remove('success');
        return;
    }

    // Validate card if using credit card
    if (paymentMethod === 'card') {
        const cardName = document.getElementById('cardName').value;
        const cardNumber = document.getElementById('cardNumber').value;
        const cardExpiry = document.getElementById('cardExpiry').value;
        const cardCVV = document.getElementById('cardCVV').value;

        if (!cardName || !cardNumber || !cardExpiry || !cardCVV) {
            message.textContent = '✗ Please fill in all card details';
            message.classList.add('error');
            message.classList.remove('success');
            return;
        }

        // Basic validation
        if (cardNumber.replace(/\s/g, '').length !== 16) {
            message.textContent = '✗ Card number must be 16 digits';
            message.classList.add('error');
            message.classList.remove('success');
            return;
        }

        if (cardExpiry.split('/').length !== 2) {
            message.textContent = '✗ Expiry date format should be MM/YY';
            message.classList.add('error');
            message.classList.remove('success');
            return;
        }

        if (cardCVV.length !== 3) {
            message.textContent = '✗ CVV must be 3 digits';
            message.classList.add('error');
            message.classList.remove('success');
            return;
        }
    }

    // Create order
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const total = (subtotal + 10) * 1.1;
    const orderNumber = 'ORD-' + Date.now();

    const orderData = {
        orderNumber: orderNumber,
        user: currentUser.name,
        email: currentUser.email,
        items: cart,
        shippingInfo: {
            fullname,
            phone,
            address,
            city,
            state,
            zip,
            country
        },
        paymentMethod,
        total: total.toFixed(2),
        date: new Date().toLocaleString(),
        status: 'Confirmed'
    };

    // Save order to localStorage
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(orderData);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Show success message
    message.textContent = '✓ Order placed successfully!';
    message.classList.add('success');
    message.classList.remove('error');

    // Show order confirmation
    setTimeout(() => {
        showOrderConfirmation(orderData);
        cart = [];
        updateCartCount();
        closeCheckout();
        document.getElementById('checkoutForm').reset();
    }, 1500);
}

function showOrderConfirmation(order) {
    const confirmation = document.createElement('div');
    confirmation.className = 'order-confirmation';
    confirmation.innerHTML = `
        <div class="confirmation-card">
            <h2>✓ Order Confirmed!</h2>
            <p class="order-number">Order #: ${order.orderNumber}</p>
            <div class="confirmation-details">
                <p><strong>Customer:</strong> ${order.user}</p>
                <p><strong>Email:</strong> ${order.email}</p>
                <p><strong>Total:</strong> $${order.total}</p>
                <p><strong>Payment Method:</strong> ${order.paymentMethod.toUpperCase()}</p>
                <p><strong>Shipping Address:</strong><br>${order.shippingInfo.fullname}<br>${order.shippingInfo.address}<br>${order.shippingInfo.city}, ${order.shippingInfo.state} ${order.shippingInfo.zip}</p>
                <p><strong>Items:</strong></p>
                <ul>
                    ${order.items.map(item => `<li>${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</li>`).join('')}
                </ul>
            </div>
            <p class="confirmation-message">Thank you for your purchase! Your order will be shipped within 24-48 hours.</p>
            <button onclick="this.parentElement.parentElement.remove()">Close</button>
        </div>
    `;
    document.body.appendChild(confirmation);
}


// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    loadUserFromStorage();
    initializeProducts();
});

// ADMIN PANEL FUNCTIONS

function openAdminPanel() {
    if (currentUser && currentUser.email === ADMIN_EMAIL) {
        document.getElementById('adminModal').style.display = 'block';
        loadAdminData();
    } else {
        alert('You do not have admin privileges!');
    }
}

function closeAdminPanel() {
    document.getElementById('adminModal').style.display = 'none';
}

function switchAdminTab(tab) {
    // Hide all tabs
    document.querySelectorAll('.admin-tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Remove active from all buttons
    document.querySelectorAll('.admin-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    const tabElement = document.getElementById(tab + 'Tab');
    if (tabElement) {
        tabElement.classList.add('active');
        event.target.classList.add('active');
    }
    
    // Load data for specific tabs
    if (tab === 'orders') {
        loadOrdersData();
    } else if (tab === 'products') {
        loadProductsData();
    } else if (tab === 'users') {
        loadUsersData();
    }
}

function loadAdminData() {
    // Load overview stats
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + parseFloat(order.total), 0);
    const totalUsers = users.length;
    const totalProducts = products.length;
    
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('totalRevenue').textContent = '$' + totalRevenue.toFixed(2);
    document.getElementById('totalUsers').textContent = totalUsers;
    document.getElementById('totalProducts').textContent = totalProducts;
}

function loadOrdersData() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const table = document.getElementById('ordersTable');
    
    if (orders.length === 0) {
        table.innerHTML = '<p>No orders yet</p>';
        return;
    }
    
    table.innerHTML = '<table class="admin-table"><thead><tr><th>Order #</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead><tbody>' +
        orders.map(order => `
            <tr>
                <td>${order.orderNumber}</td>
                <td>${order.user}</td>
                <td>$${order.total}</td>
                <td><span class="status-badge">${order.status}</span></td>
                <td>${order.date}</td>
            </tr>
        `).join('') +
        '</tbody></table>';
}

function loadProductsData() {
    const list = document.getElementById('productsList');
    
    list.innerHTML = '<table class="admin-table"><thead><tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Action</th></tr></thead><tbody>' +
        products.map(prod => `
            <tr>
                <td>${prod.id}</td>
                <td>${prod.name}</td>
                <td>${prod.category}</td>
                <td>$${prod.price.toFixed(2)}</td>
                <td><button class="delete-btn" onclick="deleteProduct(${prod.id})">Delete</button></td>
            </tr>
        `).join('') +
        '</tbody></table>';
}

function toggleAddProductForm() {
    const form = document.getElementById('addProductForm');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
}

function addNewProduct(event) {
    event.preventDefault();
    
    const name = document.getElementById('prodName').value;
    const category = document.getElementById('prodCategory').value;
    const price = parseFloat(document.getElementById('prodPrice').value);
    const emoji = document.getElementById('prodEmoji').value;
    const description = document.getElementById('prodDescription').value;
    
    const newProduct = {
        id: products.length + 1,
        name: name,
        category: category,
        price: price,
        rating: "★★★★★",
        description: description,
        specs: "Custom product added by admin",
        emoji: emoji
    };
    
    products.push(newProduct);
    
    document.getElementById('addProductForm').reset();
    document.getElementById('addProductForm').style.display = 'none';
    loadProductsData();
    showNotification('✓ Product added successfully!');
}

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        const index = products.findIndex(p => p.id === id);
        if (index > -1) {
            products.splice(index, 1);
            loadProductsData();
            showNotification('✓ Product deleted!');
        }
    }
}

function loadUsersData() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const table = document.getElementById('usersTable');
    
    if (users.length === 0) {
        table.innerHTML = '<p>No users registered</p>';
        return;
    }
    
    table.innerHTML = '<table class="admin-table"><thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead><tbody>' +
        users.map(user => `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.email === ADMIN_EMAIL ? '<span class="admin-badge">Admin</span>' : 'User'}</td>
            </tr>
        `).join('') +
        '</tbody></table>';
}

// Close modals when clicking outside
window.addEventListener('click', (event) => {
    const adminModal = document.getElementById('adminModal');
    if (event.target === adminModal) {
        closeAdminPanel();
    }
});
