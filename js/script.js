window.addEventListener('scroll', function() {
    const header = document.getElementById('main-header');
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
            header.classList.remove('header-transparent');
        } else {
            header.classList.add('header-transparent');
            header.classList.remove('header-scrolled');
        }
    }
});

const userInfo = document.querySelector("#user_info");
const userD = document.querySelector("#user");
const links = document.querySelector("#links"); 
const logOutBtn = document.querySelector("#logout");
const storedName = localStorage.getItem("first_name") || localStorage.getItem("username");

if (storedName) {
    if (links) links.remove(); 
    if (userInfo) userInfo.style.display = "flex"; 
    if (userD) userD.innerHTML = "Hello, " + storedName; 
}

if (logOutBtn) {
    logOutBtn.addEventListener("click", function(e) {
        e.preventDefault(); 
        localStorage.clear();
        setTimeout(() => {
            window.location = "login.html";
        }, 1500);
    });
}

// Cart logic
const shopButtons = document.querySelectorAll('.add-to-cart-btn');
const badge = document.querySelector('.badge');
const cartsProductsDiv = document.querySelector('.carts_products div'); 
const showItemDiv = document.getElementById('showitem');
const totalPriceDiv = document.getElementById('totalprice');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

shopButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        
        const isLoggedIn = localStorage.getItem("first_name") || localStorage.getItem("username");
        if (!isLoggedIn) {
            alert("You must log in first to add items to the cart.");
            return; 
        }

        const cardBody = e.target.closest('.card-body');
        const cardElement = e.target.closest('.card');
        
        const title = cardBody.querySelector('.card-title').innerText; 
        const priceText = cardBody.querySelectorAll('.card-text')[0].innerText;
        const price = parseFloat(priceText.replace('Price: $', ''));
        const imgSrc = cardElement.querySelector('.card-img-top').src;

        let existingItem = cart.find(item => item.title === title);
        if (existingItem) {
            existingItem.qty += 1;
        } else {
            cart.push({ title, price, imgSrc, qty: 1 });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
        
        if(showItemDiv) showItemDiv.style.display = "flex";
        if(totalPriceDiv) totalPriceDiv.style.display = "block";
    });
});

// 
function updateCartUI() {
    let totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    if (badge) badge.innerText = totalQty;

    if (cartsProductsDiv) {
        cartsProductsDiv.innerHTML = ''; 
        
        if (cart.length === 0) {
            cartsProductsDiv.innerHTML = `
                <p style="
                    text-align: center; 
                    padding: 15px 10px; 
                    margin: 0; 
                    color: #333; 
                    font-size: 16px; 
                    border-bottom: 1px solid #f1f1f1;
                ">Your cart is empty.</p>
            `;
        } else {
            cart.forEach((item, index) => {
                cartsProductsDiv.innerHTML += `
                    <div class="dropdown-cart-item">
                        <div class="drop-details">
                            <h4>${item.title}</h4>
                            <div class="drop-qty-controls">
                                <button onclick="changeQty(${index}, -1)">-</button>
                                <span>${item.qty}</span>
                                <button onclick="changeQty(${index}, 1)">+</button>
                            </div>
                        </div>
                        <div class="drop-price">Price:<br>$${item.price}</div>
                    </div>
                `;
            });
        }
    }

    if (showItemDiv) {
        showItemDiv.innerHTML = '';
        let total = 0;
        cart.forEach((item, index) => {
            total += item.price * item.qty;
            showItemDiv.innerHTML += `
                <div class="full-cart-item">
                    <img src="${item.imgSrc}" alt="${item.title}">
                    <div class="item-info">
                        <h3>${item.title}</h3>
                        <p>Price: $${item.price}</p>
                        <div class="controls-wrapper">
                            <div class="qty-controls">
                                <button onclick="changeQty(${index}, -1)">-</button>
                                <span>${item.qty}</span>
                                <button onclick="changeQty(${index}, 1)">+</button>
                            </div>
                            <button class="remove-btn" onclick="removeItem(${index})">Remove from Cart</button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        if(totalPriceDiv) {
            totalPriceDiv.innerHTML = `<h2>Total Price: $${total.toFixed(2)}</h2>`;
        }
    }
}

window.changeQty = function(index, change) {
    if (cart[index].qty + change > 0) {
        cart[index].qty += change;
    } else {
        cart.splice(index, 1); 
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
};

window.removeItem = function(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
};

updateCartUI();

// ////////////////////////////////////////
const hearts = document.querySelectorAll('.fa-heart');
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

if (hearts.length > 0) {
    hearts.forEach(heart => {
        const productCard = heart.closest('.card');
        const title = productCard.querySelector('.card-title').innerText;
        
        if (favorites.some(item => item.title === title)) {
            heart.classList.add('active');
            heart.style.color = "red";
        }

        heart.addEventListener('click', function() {
            const isLoggedIn = localStorage.getItem("first_name") || localStorage.getItem("username");
            if (!isLoggedIn) {
                alert("You must log in first to add items to favorites.");
                return;
            }

            this.classList.toggle('active');
            
            const priceText = productCard.querySelectorAll('.card-text')[0].innerText;
            const price = parseFloat(priceText.replace('Price: $', ''));
            const imgSrc = productCard.querySelector('.card-img-top').src;

            if (this.classList.contains('active')) {
                this.style.color = "red";
                favorites.push({ title, price, imgSrc });
            } else {
                this.style.color = "";
                favorites = favorites.filter(item => item.title !== title);
            }
            localStorage.setItem('favorites', JSON.stringify(favorites));
        });
    });
}

// Search
function liveSearch() {
    const searchType = document.getElementById('sele').value; 
    const searchText = document.getElementById('sear').value.toLowerCase().trim();
    const products = document.querySelectorAll('.card'); 

    products.forEach(product => {
        const titleElement = product.querySelector('.card-title');
        const categoryElements = product.querySelectorAll('.card-text');
        
        if (titleElement && categoryElements.length > 1) {
            const productName = titleElement.innerText.toLowerCase();
            const productCategory = categoryElements[1].innerText.toLowerCase(); 

            let isMatch = false;

            if (searchType === '1') { 
                isMatch = productName.includes(searchText);
            } else if (searchType === '2') { 
                isMatch = productCategory.includes(searchText);
            }

            if (isMatch) {
                product.style.display = 'flex'; 
            } else {
                product.style.display = 'none';
            }
        }
    });
}

const searInput = document.getElementById('sear');
if(searInput) searInput.addEventListener('input', liveSearch);

const seleInput = document.getElementById('sele');
if(seleInput) seleInput.addEventListener('change', liveSearch);

const searchBtn = document.querySelector('.sear_btn');
if(searchBtn) {
    searchBtn.addEventListener('click', function(e) {
        e.preventDefault();
        liveSearch();
    });
}
