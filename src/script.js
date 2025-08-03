   // Global variables
            let currentUser = null;
            let cart = [];

            // Sample product data for search
            const products = [
                { name: "Motorola G45 5G", price: 15999, image: "../assets/asset 35.jpeg" },
                { name: "Oppo K13 5G", price: 18999, image: "../assets/asset 36.jpeg" },
                { name: "Motorola G85 5G", price: 21999, image: "../assets/asset 37.jpeg" },
                { name: "Realme P3 5G", price: 16499, image: "../assets/asset 37.jpeg" },
                { name: "Poco F7 5G", price: 22999, image: "../assets/asset 38.jpeg" },
                { name: "Vivo 14 5G", price: 19999, image: "../assets/asset 39.jpeg" }
            ];

            // Initialize the page
            document.addEventListener('DOMContentLoaded', function () {
                // Set up search functionality
                const searchBar = document.querySelector('.search_bar');
                const searchResults = document.getElementById('searchResults');

                searchBar.addEventListener('input', function () {
                    const query = this.value.toLowerCase();
                    searchResults.innerHTML = '';

                    if (query.length > 0) {
                        const results = products.filter(product =>
                            product.name.toLowerCase().includes(query))
                            .slice(0, 5);

                        if (results.length > 0) {
                            results.forEach(product => {
                                const item = document.createElement('div');
                                item.className = 'search_result_item';
                                item.textContent = product.name;
                                item.onclick = function () {
                                    addToCart(product.name, product.price, product.image);
                                    searchBar.value = '';
                                    searchResults.style.display = 'none';
                                    showPage('cart');
                                };
                                searchResults.appendChild(item);
                            });
                            searchResults.style.display = 'block';
                        } else {
                            const item = document.createElement('div');
                            item.className = 'search_result_item';
                            item.textContent = 'No results found';
                            searchResults.appendChild(item);
                            searchResults.style.display = 'block';
                        }
                    } else {
                        searchResults.style.display = 'none';
                    }
                });

                // Close search results when clicking outside
                document.addEventListener('click', function (e) {
                    if (!e.target.closest('.search')) {
                        searchResults.style.display = 'none';
                    }
                });

                // Load cart from localStorage if available
                const savedCart = localStorage.getItem('cart');
                if (savedCart) {
                    cart = JSON.parse(savedCart);
                    updateCart();
                }
            });

            // Show specific page and hide others
            function showPage(pageId) {
                document.querySelectorAll('.container').forEach(container => {
                    container.classList.remove('active');
                });
                document.getElementById(pageId).classList.add('active');
            }

            // Login function
            function login() {
                const email = document.getElementById('email').value;
                const password = document.getElementById('password').value;

                if (email && password) {
                    currentUser = email;
                    alert('Login successful!');
                    showPage('home');
                } else {
                    alert('Please enter both email and password');
                }
            }

            // Add item to cart
            function addToCart(name, price, image) {
                // Check if item already in cart
                const existingItem = cart.find(item => item.name === name);

                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({
                        name: name,
                        price: price,
                        image: image,
                        quantity: 1
                    });
                }

                updateCart();
                alert(`${name} added to cart!`);
            }

            // Update cart display
            function updateCart() {
                const cartItems = document.getElementById('cartItems');
                const emptyCart = cartItems.querySelector('.empty_cart');

                // Save cart to localStorage
                localStorage.setItem('cart', JSON.stringify(cart));

                if (cart.length === 0) {
                    if (!emptyCart) {
                        const emptyDiv = document.createElement('div');
                        emptyDiv.className = 'empty_cart';
                        emptyDiv.textContent = 'Your cart is empty';
                        cartItems.innerHTML = '';
                        cartItems.appendChild(emptyDiv);
                    }
                } else {
                    cartItems.innerHTML = '';

                    let totalPrice = 0;

                    cart.forEach((item, index) => {
                        totalPrice += item.price * item.quantity;

                        const cartItem = document.createElement('div');
                        cartItem.className = 'cart_item';

                        cartItem.innerHTML = `
                        <div class="cart_item_image">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="cart_item_details">
                            <div class="cart_item_title">${item.name}</div>
                            <div class="cart_item_price">₹${item.price.toLocaleString()}</div>
                            <div class="cart_item_actions">
                                <button class="quantity_btn" onclick="updateQuantity(${index}, -1)">-</button>
                                <input type="text" class="quantity_input" value="${item.quantity}" readonly>
                                <button class="quantity_btn" onclick="updateQuantity(${index}, 1)">+</button>
                                <span class="remove_btn" onclick="removeFromCart(${index})">REMOVE</span>
                            </div>
                        </div>
                    `;

                        cartItems.appendChild(cartItem);
                    });

                    // Update summary
                    const summaryRows = document.querySelectorAll('.summary_row');
                    summaryRows[0].innerHTML = `<span>Price (${cart.reduce((acc, item) => acc + item.quantity, 0)} items)</span><span>₹${totalPrice.toLocaleString()}</span>`;

                    const discount = Math.floor(totalPrice * 0.1); // 10% discount
                    summaryRows[1].innerHTML = `<span>Discount</span><span style="color:#388e3c">-₹${discount.toLocaleString()}</span>`;

                    const totalAmount = totalPrice - discount;
                    summaryRows[3].innerHTML = `<span>Total Amount</span><span>₹${totalAmount.toLocaleString()}</span>`;
                }
            }

            // Update item quantity
            function updateQuantity(index, change) {
                const newQuantity = cart[index].quantity + change;

                if (newQuantity > 0) {
                    cart[index].quantity = newQuantity;
                    updateCart();
                } else {
                    removeFromCart(index);
                }
            }

            // Remove item from cart
            function removeFromCart(index) {
                cart.splice(index, 1);
                updateCart();
            }