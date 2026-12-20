
/* ==========================================
   ROYAL TASTE
   Ethiopian Traditional Restaurant
   Frontend JavaScript
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // FOOD MENU DATA
    const foods = [
        {
            id: 1,
            name: "Doro Wot",
            category: "wot",
            price: 450,
            description: "Traditional Ethiopian chicken stew with egg.",
            image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600"
        },
        {
            id: 2,
            name: "Sega Wot",
            category: "wot",
            price: 380,
            description: "Delicious traditional Ethiopian beef stew.",
            image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600"
        },
        {
            id: 3,
            name: "Beyaynet",
            category: "vegetarian",
            price: 250,
            description: "A colorful combination of Ethiopian vegetarian dishes.",
            image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600"
        },
        {
            id: 4,
            name: "Shiro Wot",
            category: "vegetarian",
            price: 180,
            description: "Traditional Ethiopian chickpea flour stew.",
            image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600"
        },
        {
            id: 5,
            name: "Kitfo",
            category: "special",
            price: 500,
            description: "Traditional Ethiopian seasoned minced beef.",
            image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600"
        },
        {
            id: 6,
            name: "Special Tibs",
            category: "special",
            price: 420,
            description: "Delicious Ethiopian beef tibs with spices.",
            image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600"
        },
        {
            id: 7,
            name: "Misir Wot",
            category: "vegetarian",
            price: 160,
            description: "Spicy Ethiopian red lentil stew.",
            image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600"
        },
        {
            id: 8,
            name: "Gored Gored",
            category: "special",
            price: 480,
            description: "Traditional Ethiopian beef cubes with spices.",
            image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600"
        },
        {
            id: 9,
            name: "Key Wot",
            category: "wot",
            price: 350,
            description: "Spicy Ethiopian beef stew with berbere.",
            image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600"
        }
    ];

    // ELEMENTS
    const menuGrid = document.getElementById("menuGrid");
    const filterButtons = document.querySelectorAll(".filter-btn");

    const cartButton = document.getElementById("cartButton");
    const cartOverlay = document.getElementById("cartOverlay");
    const closeCart = document.getElementById("closeCart");

    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    const checkoutButton = document.getElementById("checkoutButton");

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    // CART DATA
    let cart = [];

    try {
        const savedCart = JSON.parse(
            localStorage.getItem("royalTasteCart")
        );

        if (Array.isArray(savedCart)) {
            cart = savedCart.filter(item =>
                foods.some(food => food.id === item.id) &&
                Number.isInteger(item.quantity) &&
                item.quantity > 0
            );
        }
    } catch (error) {
        cart = [];
    }

    // FORMAT PRICE
    function formatPrice(price) {
        return price.toLocaleString("en-US") + " ETB";
    }

    // DISPLAY FOOD MENU
    function displayFoods(category = "all", search = "") {

        if (!menuGrid) return;

        const filteredFoods = foods.filter(food => {

            const matchesCategory =
                category === "all" || food.category === category;

            const matchesSearch =
                food.name.toLowerCase().includes(search.toLowerCase()) ||
                food.description.toLowerCase().includes(search.toLowerCase());

            return matchesCategory && matchesSearch;
        });

        menuGrid.innerHTML = "";

        if (filteredFoods.length === 0) {
            menuGrid.innerHTML = `
                <p style="grid-column:1/-1;text-align:center;color:#d4af37;padding:30px;">
                    No food items found.
                </p>
            `;
            return;
        }

        filteredFoods.forEach(food => {

            const card = document.createElement("div");
            card.className = "food-card";

            const img = document.createElement("img");
            img.src = food.image;
            img.alt = food.name;
            img.loading = "lazy";

            const info = document.createElement("div");
            info.className = "food-info";

            const heading = document.createElement("h3");
            heading.textContent = food.name;

            const description = document.createElement("p");
            description.textContent = food.description;

            const bottom = document.createElement("div");
            bottom.className = "food-bottom";

            const price = document.createElement("span");
            price.className = "food-price";
            price.textContent = formatPrice(food.price);

            const button = document.createElement("button");
            button.className = "add-cart";
            button.textContent = "ADD TO CART";

            button.addEventListener("click", () => {
                addToCart(food.id);
            });

            bottom.append(price, button);
            info.append(heading, description, bottom);
            card.append(img, info);

            menuGrid.appendChild(card);
        });
    }

    // CATEGORY FILTER
    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            displayFoods(
                button.dataset.category,
                searchInput.value
            );
        });
    });

    // SEARCH INPUT
    const searchContainer = document.createElement("div");

    searchContainer.style.cssText = `
        max-width:500px;
        margin:0 auto 35px;
        display:flex;
        align-items:center;
        border:1px solid rgba(212,175,55,.4);
        background:#171717;
        padding:0 15px;
    `;

    const searchIcon = document.createElement("i");
    searchIcon.className = "fa-solid fa-magnifying-glass";
    searchIcon.style.color = "#d4af37";

    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.placeholder = "Search Ethiopian food...";
    searchInput.setAttribute("aria-label", "Search food");

    searchInput.style.cssText = `
        width:100%;
        padding:16px;
        background:transparent;
        border:none;
        outline:none;
        color:white;
        font-family:inherit;
    `;

    searchContainer.append(searchIcon, searchInput);

    if (menuGrid) {
        menuGrid.parentNode.insertBefore(
            searchContainer,
            menuGrid
        );
    }

    searchInput.addEventListener("input", () => {

        const activeFilter =
            document.querySelector(".filter-btn.active");

        displayFoods(
            activeFilter?.dataset.category || "all",
            searchInput.value
        );
    });

    // ADD TO CART
    function addToCart(foodId) {

        const existingItem = cart.find(
            item => item.id === foodId
        );

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id: foodId,
                quantity: 1
            });
        }

        saveCart();
        updateCart();

        alert("Food added to your cart!");
    }

    // SAVE CART
    function saveCart() {
        localStorage.setItem(
            "royalTasteCart",
            JSON.stringify(cart)
        );
    }

    // UPDATE CART
    function updateCart() {

        cartItems.innerHTML = "";

        let total = 0;
        let count = 0;

        cart.forEach(item => {

            const food = foods.find(
                f => f.id === item.id
            );

            if (!food) return;

            const subtotal = food.price * item.quantity;

            total += subtotal;
            count += item.quantity;

            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";

            const details = document.createElement("div");

            const name = document.createElement("h4");
            name.textContent = food.name;

            const price = document.createElement("p");
            price.textContent = formatPrice(subtotal);

            details.append(name, price);

            const quantityBox = document.createElement("div");
            quantityBox.className = "cart-quantity";

            const decrease = document.createElement("button");
            decrease.textContent = "-";
            decrease.setAttribute("aria-label", "Decrease quantity");

            decrease.addEventListener("click", () => {
                changeQuantity(item.id, -1);
            });

            const quantity = document.createElement("span");
            quantity.textContent = item.quantity;

            const increase = document.createElement("button");
            increase.textContent = "+";
            increase.setAttribute("aria-label", "Increase quantity");

            increase.addEventListener("click", () => {
                changeQuantity(item.id, 1);
            });

            quantityBox.append(
                decrease,
                quantity,
                increase
            );

            const remove = document.createElement("button");
            remove.className = "remove-item";
            remove.innerHTML = '<i class="fa-solid fa-trash"></i>';
            remove.setAttribute("aria-label", "Remove item");

            remove.addEventListener("click", () => {
                removeFromCart(item.id);
            });

            cartItem.append(
                details,
                quantityBox,
                remove
            );

            cartItems.appendChild(cartItem);
        });

        if (cart.length === 0) {
            cartItems.innerHTML = `
                <p style="text-align:center;color:#aaa;padding:30px;">
                    Your cart is empty.
                </p>
            `;
        }

        cartCount.textContent = count;
        cartTotal.textContent = formatPrice(total);

        checkoutButton.disabled = cart.length === 0;
        checkoutButton.style.opacity =
            cart.length === 0 ? "0.5" : "1";
    }

    // CHANGE QUANTITY
    function changeQuantity(foodId, amount) {

        const item = cart.find(
            item => item.id === foodId
        );

        if (!item) return;

        item.quantity += amount;

        if (item.quantity <= 0) {
            cart = cart.filter(
                item => item.id !== foodId
            );
        }

        saveCart();
        updateCart();
    }

    // REMOVE ITEM
    function removeFromCart(foodId) {

        cart = cart.filter(
            item => item.id !== foodId
        );

        saveCart();
        updateCart();
    }

    // OPEN CART
    cartButton.addEventListener("click", () => {
        cartOverlay.classList.add("open");
    });

    // CLOSE CART
    closeCart.addEventListener("click", () => {
        cartOverlay.classList.remove("open");
    });

    cartOverlay.addEventListener("click", event => {

        if (event.target === cartOverlay) {
            cartOverlay.classList.remove("open");
        }
    });

    // MOBILE NAVIGATION
    menuToggle.addEventListener("click", () => {

        navbar.classList.toggle("active");

        const icon = menuToggle.querySelector("i");

        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
    });

    navbar.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("active");

            const icon = menuToggle.querySelector("i");

            icon.classList.add("fa-bars");
            icon.classList.remove("fa-xmark");
        });
    });

    // CHECKOUT DEMO
    checkoutButton.addEventListener("click", () => {

        if (cart.length === 0) return;

        const customerName = prompt(
            "Enter your full name:"
        );

        if (!customerName?.trim()) return;

        const phone = prompt(
            "Enter your phone number:"
        );

        if (!phone?.trim()) return;

        const address = prompt(
            "Enter your delivery address:"
        );

        if (!address?.trim()) return;

        const total = cart.reduce((sum, item) => {

            const food = foods.find(
                f => f.id === item.id
            );

            return sum + food.price * item.quantity;

        }, 0);

        const order = {
            id: "RT-" + Date.now(),
            customerName: customerName.trim(),
            phone: phone.trim(),
            address: address.trim(),
            items: cart,
            total: total,
            date: new Date().toISOString(),
            status: "Pending"
        };

        const previousOrders = JSON.parse(
            localStorage.getItem("royalTasteOrders") || "[]"
        );

        previousOrders.push(order);

        localStorage.setItem(
            "royalTasteOrders",
            JSON.stringify(previousOrders)
        );

        alert(
            "Thank you, " + order.customerName +
            "!\n\nYour demo order has been saved in this browser." +
            "\nOrder ID: " + order.id +
            "\nTotal: " + formatPrice(total) +
            "\n\nThis is a frontend demonstration. No restaurant has received the order."
        );

        cart = [];

        saveCart();
        updateCart();

        cartOverlay.classList.remove("open");
    });

    // CONTACT FORM DEMO
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = document.getElementById("contactName").value;
        const status = document.getElementById("contactStatus");

        status.textContent =
            "Thank you, " + name +
            "! This demo form does not send messages.";

        contactForm.reset();
    });

    // INITIALIZE WEBSITE
    displayFoods();
    updateCart();

    console.log("ROYAL TASTE Website Initialized Successfully!");

});
