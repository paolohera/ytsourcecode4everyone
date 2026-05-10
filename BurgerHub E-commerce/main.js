
        // Menu Data
        const menuItems = [
            {
                id: 1,
                name: "Classic Cheeseburger",
                price: 9.99,
                category: "classic",
                description: "Juicy beef patty with melted cheese, fresh lettuce, tomato, and our special sauce.",
                image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1398&q=80",
                rating: 4.8
            },
            {
                id: 2,
                name: "BBQ Bacon Burger",
                price: 12.99,
                category: "premium",
                description: "Premium beef with crispy bacon, cheddar cheese, onion rings, and smoky BBQ sauce.",
                image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1368&q=80",
                rating: 4.9
            },
            {
                id: 3,
                name: "Mushroom Swiss Burger",
                price: 11.99,
                category: "premium",
                description: "Tender beef patty topped with sautéed mushrooms and melted Swiss cheese.",
                image: "https://images.unsplash.com/photo-1512152272829-e3139592d56f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                rating: 4.7
            },
            {
                id: 4,
                name: "Veggie Delight",
                price: 10.99,
                category: "veggie",
                description: "Plant-based patty with avocado, sprouts, tomato, and vegan mayo on a whole wheat bun.",
                image: "https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80",
                rating: 4.6
            },
            {
                id: 5,
                name: "Double Trouble",
                price: 14.99,
                category: "premium",
                description: "Two beef patties, double cheese, bacon, and all the fixings for the ultimate burger experience.",
                image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1480&q=80",
                rating: 4.9
            },
            {
                id: 6,
                name: "Spicy Chicken Burger",
                price: 10.99,
                category: "classic",
                description: "Crispy chicken fillet with spicy mayo, lettuce, and pickles for a kick of flavor.",
                image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                rating: 4.5
            }
        ];

        // Cart functionality
        let cart = [];
        const cartIcon = document.getElementById('cartIcon');
        const cartModal = document.getElementById('cartModal');
        const closeModal = document.querySelector('.close-modal');
        const cartItemsContainer = document.getElementById('cartItems');
        const cartTotalElement = document.getElementById('cartTotal');
        const cartCountElement = document.querySelector('.cart-count');
        const menuGrid = document.getElementById('menuGrid');
        const categoryButtons = document.querySelectorAll('.category-btn');
        const proceedToCheckoutBtn = document.getElementById('proceedToCheckout');
        const checkoutForm = document.getElementById('checkoutForm');
        const orderConfirmation = document.getElementById('orderConfirmation');
        const backToCartBtn = document.getElementById('backToCart');
        const placeOrderBtn = document.getElementById('placeOrder');
        const newOrderBtn = document.getElementById('newOrder');
        const orderSummary = document.getElementById('orderSummary');
        
        // Mobile navigation elements
        const mobileNavToggle = document.getElementById('mobileNavToggle');
        const mobileNav = document.getElementById('mobileNav');
        const overlay = document.getElementById('overlay');

        // Initialize the menu
        function initializeMenu() {
            displayMenuItems(menuItems);
            
            // Add event listeners to category buttons
            categoryButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Remove active class from all buttons
                    categoryButtons.forEach(btn => btn.classList.remove('active'));
                    // Add active class to clicked button
                    button.classList.add('active');
                    
                    const category = button.getAttribute('data-category');
                    filterMenuItems(category);
                });
            });
        }

        // Display menu items
        function displayMenuItems(items) {
            menuGrid.innerHTML = '';
            
            items.forEach(item => {
                const menuItemElement = document.createElement('div');
                menuItemElement.classList.add('menu-item');
                menuItemElement.setAttribute('data-category', item.category);
                
                menuItemElement.innerHTML = `
                    <div class="item-image" style="background-image: url('${item.image}')"></div>
                    <div class="item-content">
                        <div class="item-header">
                            <h3 class="item-title">${item.name}</h3>
                            <div class="item-price">$${item.price.toFixed(2)}</div>
                        </div>
                        <p class="item-description">${item.description}</p>
                        <div class="item-footer">
                            <div class="rating">
                                ${generateStarRating(item.rating)}
                                <span>${item.rating}</span>
                            </div>
                            <button class="add-to-cart" data-id="${item.id}">Add to Cart</button>
                        </div>
                    </div>
                `;
                
                menuGrid.appendChild(menuItemElement);
            });
            
            // Add event listeners to "Add to Cart" buttons
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', (e) => {
                    const itemId = parseInt(e.target.getAttribute('data-id'));
                    addToCart(itemId);
                });
            });
        }

        // Generate star rating HTML
        function generateStarRating(rating) {
            let stars = '';
            const fullStars = Math.floor(rating);
            const hasHalfStar = rating % 1 >= 0.5;
            
            for (let i = 0; i < fullStars; i++) {
                stars += '<i class="fas fa-star"></i>';
            }
            
            if (hasHalfStar) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            }
            
            const emptyStars = 5 - Math.ceil(rating);
            for (let i = 0; i < emptyStars; i++) {
                stars += '<i class="far fa-star"></i>';
            }
            
            return stars;
        }

        // Filter menu items by category
        function filterMenuItems(category) {
            if (category === 'all') {
                displayMenuItems(menuItems);
            } else {
                const filteredItems = menuItems.filter(item => item.category === category);
                displayMenuItems(filteredItems);
            }
        }

        // Add item to cart
        function addToCart(itemId) {
            const item = menuItems.find(menuItem => menuItem.id === itemId);
            const existingItem = cart.find(cartItem => cartItem.id === itemId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    ...item,
                    quantity: 1
                });
            }
            
            updateCart();
            
            // Show a quick confirmation
            const addButton = document.querySelector(`.add-to-cart[data-id="${itemId}"]`);
            const originalText = addButton.textContent;
            addButton.textContent = 'Added!';
            addButton.style.backgroundColor = '#4ecdc4';
            
            setTimeout(() => {
                addButton.textContent = originalText;
                addButton.style.backgroundColor = '';
            }, 1000);
        }

        // Update cart display
        function updateCart() {
            // Update cart count
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCountElement.textContent = totalItems;
            
            // Update cart items in modal
            cartItemsContainer.innerHTML = '';
            
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
                proceedToCheckoutBtn.style.display = 'none';
            } else {
                cart.forEach(item => {
                    const cartItemElement = document.createElement('div');
                    cartItemElement.classList.add('cart-item');
                    
                    cartItemElement.innerHTML = `
                        <div class="cart-item-info">
                            <div class="cart-item-image" style="background-image: url('${item.image}')"></div>
                            <div>
                                <div class="cart-item-name">${item.name}</div>
                                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                            </div>
                        </div>
                        <div class="cart-item-controls">
                            <button class="quantity-btn decrease-btn" data-id="${item.id}">-</button>
                            <span class="item-quantity">${item.quantity}</span>
                            <button class="quantity-btn increase-btn" data-id="${item.id}">+</button>
                        </div>
                    `;
                    
                    cartItemsContainer.appendChild(cartItemElement);
                });
                
                // Add event listeners to quantity buttons
                document.querySelectorAll('.increase-btn').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const itemId = parseInt(e.target.getAttribute('data-id'));
                        increaseQuantity(itemId);
                    });
                });
                
                document.querySelectorAll('.decrease-btn').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const itemId = parseInt(e.target.getAttribute('data-id'));
                        decreaseQuantity(itemId);
                    });
                });
                
                proceedToCheckoutBtn.style.display = 'block';
            }
            
            // Update total
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotalElement.textContent = `$${total.toFixed(2)}`;
        }

        // Increase item quantity
        function increaseQuantity(itemId) {
            const item = cart.find(cartItem => cartItem.id === itemId);
            if (item) {
                item.quantity += 1;
                updateCart();
            }
        }

        // Decrease item quantity
        function decreaseQuantity(itemId) {
            const itemIndex = cart.findIndex(cartItem => cartItem.id === itemId);
            if (itemIndex !== -1) {
                if (cart[itemIndex].quantity > 1) {
                    cart[itemIndex].quantity -= 1;
                } else {
                    cart.splice(itemIndex, 1);
                }
                updateCart();
            }
        }

        // Show checkout form
        function showCheckoutForm() {
            cartItemsContainer.style.display = 'none';
            proceedToCheckoutBtn.style.display = 'none';
            checkoutForm.classList.add('active');
        }

        // Show cart items
        function showCartItems() {
            cartItemsContainer.style.display = 'block';
            proceedToCheckoutBtn.style.display = 'block';
            checkoutForm.classList.remove('active');
            orderConfirmation.classList.remove('active');
        }

        // Show order confirmation
        function showOrderConfirmation() {
            cartItemsContainer.style.display = 'none';
            proceedToCheckoutBtn.style.display = 'none';
            checkoutForm.classList.remove('active');
            orderConfirmation.classList.add('active');
            
            // Generate order summary
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const orderNumber = Math.floor(Math.random() * 1000000);
            
            let summaryHTML = `
                <h4>Order #${orderNumber}</h4>
                <div class="order-items">
            `;
            
            cart.forEach(item => {
                summaryHTML += `
                    <div class="order-item">
                        <span>${item.name} x ${item.quantity}</span>
                        <span>$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `;
            });
            
            summaryHTML += `
                </div>
                <div class="order-total">
                    <span>Total:</span>
                    <span>$${total.toFixed(2)}</span>
                </div>
            `;
            
            orderSummary.innerHTML = summaryHTML;
        }

        // Reset cart and start new order
        function resetCart() {
            cart = [];
            updateCart();
            showCartItems();
            
            // Reset form fields
            document.getElementById('customerName').value = '';
            document.getElementById('customerEmail').value = '';
            document.getElementById('customerPhone').value = '';
            document.getElementById('customerAddress').value = '';
            document.getElementById('paymentMethod').value = '';
            document.getElementById('deliveryTime').value = '';
        }

        // Toggle mobile navigation
        function toggleMobileNav() {
            mobileNav.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
            
            // Change icon based on state
            const icon = mobileNavToggle.querySelector('i');
            if (mobileNav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }

        // Close mobile navigation
        function closeMobileNav() {
            mobileNav.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
            
            // Reset icon
            const icon = mobileNavToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }

        // Event listeners
        cartIcon.addEventListener('click', () => {
            cartModal.style.display = 'flex';
        });

        closeModal.addEventListener('click', () => {
            cartModal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                cartModal.style.display = 'none';
            }
        });

        proceedToCheckoutBtn.addEventListener('click', showCheckoutForm);
        
        backToCartBtn.addEventListener('click', showCartItems);
        
        placeOrderBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Simple form validation
            const name = document.getElementById('customerName').value;
            const email = document.getElementById('customerEmail').value;
            const phone = document.getElementById('customerPhone').value;
            const address = document.getElementById('customerAddress').value;
            const payment = document.getElementById('paymentMethod').value;
            const delivery = document.getElementById('deliveryTime').value;
            
            if (!name || !email || !phone || !address || !payment || !delivery) {
                alert('Please fill in all fields before placing your order.');
                return;
            }
            
            // Show confirmation
            showOrderConfirmation();
        });
        
        newOrderBtn.addEventListener('click', () => {
            resetCart();
            cartModal.style.display = 'none';
        });

        // Mobile navigation event listeners
        mobileNavToggle.addEventListener('click', toggleMobileNav);
        overlay.addEventListener('click', closeMobileNav);
        
        // Close mobile nav when clicking on a link
        document.querySelectorAll('.mobile-nav a').forEach(link => {
            link.addEventListener('click', closeMobileNav);
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('nav a').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile nav if open
                if (mobileNav.classList.contains('active')) {
                    closeMobileNav();
                }
            });
        });

        // Initialize the application
        initializeMenu();
    