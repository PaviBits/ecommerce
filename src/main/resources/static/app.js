// Cart state
let cart = [];
let cartCount = 0;
const API_BASE_URL = '/api';

// Product images by category - CATEGORY SPECIFIC IMAGES
const categoryProductImages = {
    // TV Collection - Electronics/TV images (8 images)
    'tv': [
        'https://loremflickr.com/500/600/tv?lock=1',
        'https://loremflickr.com/500/600/television?lock=2',
        'https://loremflickr.com/500/600/monitor?lock=3',
        'https://loremflickr.com/500/600/electronics?lock=4',
        'https://loremflickr.com/500/600/screen?lock=5',
        'https://loremflickr.com/500/600/display?lock=6',
        'https://loremflickr.com/500/600/tv,electronics?lock=7',
        'https://loremflickr.com/500/600/television,screen?lock=8'
    ],
    // T-Shirt Collection - Clothing/Apparel images (8 images)
    'tshirt': [
        'https://loremflickr.com/500/600/tshirt?lock=1',
        'https://loremflickr.com/500/600/shirt?lock=2',
        'https://loremflickr.com/500/600/clothing?lock=3',
        'https://loremflickr.com/500/600/apparel?lock=4',
        'https://loremflickr.com/500/600/fashion?lock=5',
        'https://loremflickr.com/500/600/cloth?lock=6',
        'https://loremflickr.com/500/600/tshirt,clothing?lock=7',
        'https://loremflickr.com/500/600/shirt,fashion?lock=8'
    ],
    // Sofa Collection - Furniture/Couch images (8 images)
    'sofa': [
        'https://loremflickr.com/500/600/sofa?lock=1',
        'https://loremflickr.com/500/600/couch?lock=2',
        'https://loremflickr.com/500/600/furniture?lock=3',
        'https://loremflickr.com/500/600/chair?lock=4',
        'https://loremflickr.com/500/600/living,room?lock=5',
        'https://loremflickr.com/500/600/sofa,furniture?lock=6',
        'https://loremflickr.com/500/600/couch,interior?lock=7',
        'https://loremflickr.com/500/600/seating?lock=8'
    ],
    // Jeans Collection - Jeans/Denim/Pants images (8 images)
    'jeans': [
        'https://loremflickr.com/500/600/jeans?lock=1',
        'https://loremflickr.com/500/600/denim?lock=2',
        'https://loremflickr.com/500/600/pants?lock=3',
        'https://loremflickr.com/500/600/trousers?lock=4',
        'https://loremflickr.com/500/600/blue,jeans?lock=5',
        'https://loremflickr.com/500/600/denim,pants?lock=6',
        'https://loremflickr.com/500/600/jeans,fashion?lock=7',
        'https://loremflickr.com/500/600/casual,pants?lock=8'
    ]
};

// Fallback category images
const categoryImageMap = {
    'tv': 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22500%22%3E%3Crect fill=%22%230066CC%22 width=%22400%22 height=%22500%22/%3E%3Ctext x=%22200%22 y=%22250%22 text-anchor=%22middle%22 font-size=%2280%22 fill=%22white%22%3E📺%3C/text%3E%3C/svg%3E',
    'tshirt': 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22500%22%3E%3Crect fill=%22%2328A745%22 width=%22400%22 height=%22500%22/%3E%3Ctext x=%22200%22 y=%22250%22 text-anchor=%22middle%22 font-size=%2280%22 fill=%22white%22%3E👕%3C/text%3E%3C/svg%3E',
    'sofa': 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22500%22%3E%3Crect fill=%22%238B4513%22 width=%22400%22 height=%22500%22/%3E%3Ctext x=%22200%22 y=%22250%22 text-anchor=%22middle%22 font-size=%2280%22 fill=%22white%22%3E🛋️%3C/text%3E%3C/svg%3E',
    'jeans': 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22500%22%3E%3Crect fill=%22%231C1C2E%22 width=%22400%22 height=%22500%22/%3E%3Ctext x=%22200%22 y=%22250%22 text-anchor=%22middle%22 font-size=%2280%22 fill=%22white%22%3E👖%3C/text%3E%3C/svg%3E'
};

// Get image based on category and product index
function getProductImage(product, index) {
    const categoryImages = categoryProductImages[product.category];
    if (categoryImages && categoryImages.length > 0) {
        // Cycle through images for variety
        return categoryImages[index % categoryImages.length];
    }
    // Fallback to emoji image
    return categoryImageMap[product.category];
}

// Category info
const categoryInfo = {
    'tv': { emoji: '📺', color: '#0066CC' },
    'tshirt': { emoji: '👕', color: '#28A745' },
    'sofa': { emoji: '🛋️', color: '#8B4513' },
    'jeans': { emoji: '👖', color: '#1C1C2E' }
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('App initialized');
    loadDefaultProducts();
    updateCartDisplay();
    setupCartButton();
});

// Load products by category
function loadCategory(category) {
    console.log('Loading category:', category);
    fetch(`${API_BASE_URL}/products/${category}`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch');
            return response.json();
        })
        .then(products => {
            console.log('Products:', products);
            displayProducts(products);
            scrollToSection('products');
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Failed to load products');
        });
}

// Load default products (TV collection on page load)
function loadDefaultProducts() {
    loadCategory('tv');
}

// Display products in grid
function displayProducts(products) {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = '';

    if (!products || products.length === 0) {
        productGrid.innerHTML = '<div class="col-12"><p class="text-center">No products found.</p></div>';
        return;
    }

    products.forEach((product, index) => {
        const productCard = createProductCard(product, index);
        productGrid.appendChild(productCard);
    });
}

// Create product card element
function createProductCard(product, index) {
    const div = document.createElement('div');
    div.className = 'product-card';

    // Badge
    let badge = '';
    if (index % 3 === 0) {
        badge = '<span class="product-badge">Featured</span>';
    } else if (index % 2 === 0) {
        badge = '<span class="product-badge">Top Seller</span>';
    }

    // Get image based on category
    const imageUrl = getProductImage(product, index);
    const info = categoryInfo[product.category] || { emoji: '📦', color: '#666' };

    // Rating
    const rating = (4 + Math.random()).toFixed(1);
    const stars = '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));

    // Create unique IDs for buttons
    const addBtnId = `add-btn-${product.id}-${product.category}`;
    const orderBtnId = `order-btn-${product.id}-${product.category}`;
    const imgId = `img-${product.id}-${product.category}`;

    div.innerHTML = `
        <div class="product-image-container" style="position: relative; overflow: hidden; background-color: ${info.color};">
            ${badge}
            <img id="${imgId}" src="${imageUrl}" alt="${product.name}" class="product-image" 
                 style="width: 100%; height: 100%; object-fit: cover; display: block; background: ${info.color};" 
                 loading="lazy">
        </div>
        <div class="product-info">
            <h6 class="product-name">${product.name}</h6>
            <div class="product-rating">${stars} ${rating}</div>
            <div class="product-price">₹${product.price.toLocaleString('en-IN')}</div>
            <div class="product-actions">
                <button class="btn-add-cart" id="${addBtnId}" type="button">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="btn-order" id="${orderBtnId}" type="button">
                    Order Now
                </button>
            </div>
        </div>
    `;

    // Attach event listeners
    const addBtn = div.querySelector(`#${addBtnId}`);
    const orderBtn = div.querySelector(`#${orderBtnId}`);
    const imgElement = div.querySelector(`#${imgId}`);

    // Handle image errors
    if (imgElement) {
        imgElement.addEventListener('error', function() {
            console.log('Image failed to load:', imageUrl);
            this.style.background = info.color;
        });
        imgElement.addEventListener('load', function() {
            console.log('Image loaded:', imageUrl);
        });
    }

    if (addBtn) {
        addBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            addToCart(product.id, product.name, product.price, product.category);
        });
    }

    if (orderBtn) {
        orderBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            placeOrder(this, product.id, product.name, product.price);
        });
    }

    return div;
}

// Add to cart function
function addToCart(id, name, price, category) {
    console.log('Adding to cart:', name);
    
    const cartItem = {
        id: id,
        name: name,
        price: price,
        category: category,
        quantity: 1
    };

    // Check if exists
    const existing = cart.find(item => item.id === id && item.category === category);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push(cartItem);
    }

    cartCount++;
    updateCartDisplay();
    showNotification(`✓ ${name} added to cart!`);
}

// Update cart display
function updateCartDisplay() {
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 1500);
}

// Place order
function placeOrder(button, productId, productName, price) {
    console.log('Placing order:', productName);
    
    // Add to cart
    addToCart(productId, productName, price, 'order');

    // Show modal
    const orderModal = document.getElementById('orderModal');
    if (orderModal) {
        const modal = new bootstrap.Modal(orderModal);
        modal.show();
    }

    // Disable and change button
    button.disabled = true;
    button.textContent = 'Ordered ✓';
    button.classList.add('ordered');

    // Reset after 2 seconds
    setTimeout(() => {
        cart = [];
        cartCount = 0;
        updateCartDisplay();
        button.disabled = false;
        button.textContent = 'Order Now';
        button.classList.remove('ordered');
    }, 2000);
}

// Filter products
function filterProducts(filter) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        let shouldShow = false;

        if (filter === 'all') {
            shouldShow = true;
        } else if (filter === 'featured') {
            const badge = card.querySelector('.product-badge');
            shouldShow = badge && badge.textContent === 'Featured';
        } else if (filter === 'topseller') {
            const badge = card.querySelector('.product-badge');
            shouldShow = badge && badge.textContent === 'Top Seller';
        }

        card.style.display = shouldShow ? 'block' : 'none';
    });
}

// Scroll to section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Cart button handler
function setupCartButton() {
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            
            let cartSummary = 'Cart Items:\n\n';
            let totalPrice = 0;
            
            cart.forEach(item => {
                const subtotal = item.price * item.quantity;
                cartSummary += `${item.name} x${item.quantity} - ₹${subtotal.toLocaleString('en-IN')}\n`;
                totalPrice += subtotal;
            });
            
            cartSummary += `\n---\nTotal: ₹${totalPrice.toLocaleString('en-IN')}`;
            alert(cartSummary);
        });
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.2);
        }
    }
`;
document.head.appendChild(style);
