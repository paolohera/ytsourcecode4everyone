
        // Cart and favorites functionality
        let cart = [];
        let favorites = [];

        // DOM Elements
        const cartIcon = document.getElementById('cart-icon');
        const cartModal = document.getElementById('cart-modal');
        const checkoutModal = document.getElementById('checkout-modal');
        const successModal = document.getElementById('success-modal');
        const closeModalButtons = document.querySelectorAll('.close-modal');
        const cartItemsContainer = document.getElementById('cart-items');
        const emptyCartMessage = document.getElementById('empty-cart-message');
        const cartSubtotal = document.getElementById('cart-subtotal');
        const cartShipping = document.getElementById('cart-shipping');
        const cartTotal = document.getElementById('cart-total');
        const checkoutBtn = document.getElementById('checkout-btn');
        const completePurchaseBtn = document.getElementById('complete-purchase-btn');
        const checkoutForm = document.getElementById('checkout-form');
        const continueShoppingBtn = document.getElementById('continue-shopping');
        const cartCount = document.getElementById('cart-count');
        const favoritesCount = document.getElementById('favorites-count');
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        const favoriteButtons = document.querySelectorAll('.favorite-btn');
        const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        const navLinks = document.querySelector('.nav-links');
        const checkoutItemsContainer = document.getElementById('checkout-items');
        const checkoutSubtotal = document.getElementById('checkout-subtotal');
        const checkoutShipping = document.getElementById('checkout-shipping');
        const checkoutTotal = document.getElementById('checkout-total');
        const paymentMethods = document.querySelectorAll('.payment-method');

        // Event Listeners
        cartIcon.addEventListener('click', openCartModal);
        checkoutBtn.addEventListener('click', openCheckoutModal);
        completePurchaseBtn.addEventListener('click', completePurchase);
        continueShoppingBtn.addEventListener('click', closeSuccessModal);
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);

        closeModalButtons.forEach(button => {
            button.addEventListener('click', closeModal);
        });

        paymentMethods.forEach(method => {
            method.addEventListener('click', function() {
                paymentMethods.forEach(m => m.classList.remove('active'));
                this.classList.add('active');
            });
        });

        // Add to cart functionality
        addToCartButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productCard = this.closest('.product-card');
                const productId = productCard.getAttribute('data-id');
                const productName = productCard.querySelector('.product-name').textContent;
                const productPrice = parseFloat(productCard.querySelector('.price-current').textContent.replace('$', ''));
                const productImage = productCard.querySelector('.product-image').style.backgroundImage.slice(5, -2);
                
                addToCart(productId, productName, productPrice, productImage);
                
                // Show feedback
                this.innerHTML = '<i class="fas fa-check"></i> Added';
                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-shopping-cart"></i> Add';
                }, 2000);
            });
        });

        // Favorite functionality
        favoriteButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productCard = this.closest('.product-card');
                const productId = productCard.getAttribute('data-id');
                
                toggleFavorite(productId, this);
            });
        });

        // Functions
        function openCartModal() {
            cartModal.style.display = 'flex';
            updateCartDisplay();
        }

        function openCheckoutModal() {
            if (cart.length === 0) return;
            checkoutModal.style.display = 'flex';
            updateCheckoutDisplay();
        }

        function closeModal() {
            cartModal.style.display = 'none';
            checkoutModal.style.display = 'none';
            successModal.style.display = 'none';
        }

        function closeSuccessModal() {
            successModal.style.display = 'none';
            cartModal.style.display = 'none';
        }

        function toggleMobileMenu() {
            navLinks.classList.toggle('active');
        }

        function addToCart(id, name, price, image) {
            // Check if product is already in cart
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: id,
                    name: name,
                    price: price,
                    image: image,
                    quantity: 1
                });
            }
            
            updateCartCount();
            updateCartDisplay();
        }

        function removeFromCart(id) {
            cart = cart.filter(item => item.id !== id);
            updateCartCount();
            updateCartDisplay();
        }

        function updateQuantity(id, change) {
            const item = cart.find(item => item.id === id);
            if (item) {
                item.quantity += change;
                if (item.quantity < 1) {
                    removeFromCart(id);
                } else {
                    updateCartDisplay();
                }
            }
        }

        function toggleFavorite(id, button) {
            const index = favorites.indexOf(id);
            
            if (index === -1) {
                favorites.push(id);
                button.classList.add('favorited');
            } else {
                favorites.splice(index, 1);
                button.classList.remove('favorited');
            }
            
            updateFavoritesCount();
        }

        function updateCartCount() {
            const count = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = count;
        }

        function updateFavoritesCount() {
            favoritesCount.textContent = favorites.length;
        }

        function updateCartDisplay() {
            // Clear cart items
            cartItemsContainer.innerHTML = '';
            
            if (cart.length === 0) {
                emptyCartMessage.style.display = 'block';
                cartItemsContainer.appendChild(emptyCartMessage);
                checkoutBtn.disabled = true;
            } else {
                emptyCartMessage.style.display = 'none';
                checkoutBtn.disabled = false;
                
                let subtotal = 0;
                
                cart.forEach(item => {
                    const itemTotal = item.price * item.quantity;
                    subtotal += itemTotal;
                    
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item';
                    cartItem.innerHTML = `
                        <div class="cart-item-image" style="background-image: url('${item.image}')"></div>
                        <div class="cart-item-details">
                            <div class="cart-item-header">
                                <h3 class="cart-item-name">${item.name}</h3>
                                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                            </div>
                            <div class="cart-item-footer">
                                <div class="cart-item-quantity">
                                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                                    <input type="text" class="quantity-input" value="${item.quantity}" readonly>
                                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                                </div>
                                <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">
                                    <i class="fas fa-trash"></i> Remove
                                </button>
                            </div>
                        </div>
                    `;
                    
                    cartItemsContainer.appendChild(cartItem);
                });
                
                // Calculate shipping (free over $200)
                const shipping = subtotal >= 200 ? 0 : 19.99;
                const total = subtotal + shipping;
                
                // Update summary
                cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
                cartShipping.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
                cartTotal.textContent = `$${total.toFixed(2)}`;
            }
        }

        function updateCheckoutDisplay() {
            // Clear checkout items
            checkoutItemsContainer.innerHTML = '';
            
            let subtotal = 0;
            
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                subtotal += itemTotal;
                
                const orderItem = document.createElement('div');
                orderItem.className = 'order-item';
                orderItem.innerHTML = `
                    <span class="order-item-name">${item.name} x${item.quantity}</span>
                    <span class="order-item-total">$${itemTotal.toFixed(2)}</span>
                `;
                
                checkoutItemsContainer.appendChild(orderItem);
            });
            
            // Calculate shipping (free over $200)
            const shipping = subtotal >= 200 ? 0 : 19.99;
            const total = subtotal + shipping;
            
            // Update summary
            checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
            checkoutShipping.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
            checkoutTotal.textContent = `$${total.toFixed(2)}`;
        }

        function completePurchase(e) {
            e.preventDefault();
            
            // In a real application, you would process the payment here
            // For this demo, we'll just show the success message
            
            checkoutModal.style.display = 'none';
            successModal.style.display = 'flex';
            
            // Clear the cart
            cart = [];
            updateCartCount();
            updateCartDisplay();
        }

        // Close modal when clicking outside
        window.addEventListener('click', function(e) {
            if (e.target === cartModal) {
                cartModal.style.display = 'none';
            }
            if (e.target === checkoutModal) {
                checkoutModal.style.display = 'none';
            }
            if (e.target === successModal) {
                successModal.style.display = 'none';
            }
        });

        // Filter tabs functionality
        document.querySelectorAll('.filter-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });

        // Initialize
        updateCartCount();
        updateFavoritesCount();
