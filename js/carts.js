let ProductsInCart = localStorage.getItem("cart");
let allProducts = document.querySelector(".products");
let totalPriceDiv = document.getElementById("totalprice");

if(ProductsInCart){
    let item = JSON.parse(ProductsInCart) ;
    drawCartProducts(item);
}

function drawCartProducts(products){
    let total = 0;
    
    let y = products.map((item, index) => {
        total += item.price * item.qty;
        return `
        <div class="card" style="width: 18rem; margin: 15px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); display: flex; flex-direction: column;">
            <img src="${item.imgSrc}" class="card-img-top" alt="${item.title}" style="height:200px; object-fit:cover;">
            <div class="card-body" style="text-align: center; display: flex; flex-direction: column; flex-grow: 1;">
                <h5 class="card-title">${item.title}</h5>
                <p class="card-text" style="margin-bottom: 5px;">Price: $${item.price}</p>
                <p class="card-text" style="margin-bottom: 15px;">Quantity: ${item.qty}</p>
                <div class="action-container" style="text-align: center; margin-top: auto;">
                    <button class="remove-btn" onClick="removeFromCartPage(${index})" style="background-color: #dc3545; color: white; border: none; padding: 8px 20px; border-radius: 5px; cursor: pointer; width: 100%; transition: 0.3s;">Remove</button>
                </div>
            </div>
        </div>
        `;
    });

    if(allProducts) {
        allProducts.style.display = 'flex';
        allProducts.style.flexWrap = 'wrap';
        allProducts.style.justifyContent = 'center';
        allProducts.innerHTML = y.join('');
    }
    
    if(totalPriceDiv) {
        totalPriceDiv.innerHTML = `<h2 style="width: 100%; text-align: center; margin-top: 30px; color: #3A2A1A;">Total Price: $${total.toFixed(2)}</h2>`;
    }

    updateCartBadge();
}

window.removeFromCartPage = function(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    drawCartProducts(cart);
};

function drawFavorites() {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    let favContainer = document.getElementById('favorite-items-container');
    if (!favContainer) return; 
    
    if (favorites.length === 0) {
        favContainer.innerHTML = '<p style="text-align:center; color: #888; width: 100%; font-size: 18px;">Your favorites list is empty.</p>';
        return;
    }

    let favHTML = favorites.map((item) => {
        return `
        <div class="card" style="width: 18rem; margin: 15px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
            <img src="${item.imgSrc}" class="card-img-top" alt="${item.title}" style="height:200px; object-fit:cover;">
            <div class="card-body">
                <h5 class="card-title">${item.title}</h5>
                <p class="card-text">Price: $${item.price}</p>
                <div class="action-container" style="text-align: center;">
                    <i class="fas fa-heart active" onclick="removeFromFavoritesPage('${item.title}')" style="color: red; cursor: pointer; font-size: 24px;"></i>
                </div>
            </div>
        </div>
        `;
    });
    
    favContainer.innerHTML = `<div style="display: flex; flex-wrap: wrap; justify-content: center;">${favHTML.join('')}</div>`;
}

window.removeFromFavoritesPage = function(title) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    favorites = favorites.filter(item => item.title !== title);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    drawFavorites();
};

function updateCartBadge() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let badge = document.querySelector('.cart-badge') || document.querySelector('.badge'); 
    if (badge) {
        badge.textContent = cart.length;
    }
}

drawFavorites();
window.addEventListener('DOMContentLoaded', updateCartBadge);