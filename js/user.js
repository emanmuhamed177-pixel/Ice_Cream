let userInfo = document.querySelector ("#user_info")
let userD = document.querySelector ("#user")
let links = document.querySelector ("#links")

let storedName = localStorage.getItem("first_name"); 
if (storedName){
    if(links) links.remove()
    if(userInfo) userInfo.style.display ="flex"
    if(userD) userD.innerHTML = "Hello, " + storedName;
}
let logOutBtn = document.querySelector("#logout")
if(logOutBtn) {
    logOutBtn.addEventListener("click", function (e){
        e.preventDefault();
        localStorage.clear();
        setTimeout(() => {
            window.location = "login.html";
        } , 1500)
    })
}

function updateAuthUI() {
    const userInfo = document.getElementById('user-info'); 
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    if(userInfo){
        if (isLoggedIn === 'true') {
            userInfo.style.display = 'flex'; 
        } else {
            userInfo.style.display = 'none';
        }
    }
}
updateAuthUI();

function logout() {
    localStorage.setItem('isLoggedIn', 'false');
    updateAuthUI();
}
function calculateTotal() {
    let total = 0;
    const cartItems = document.querySelectorAll('.cart-item-price'); 

    cartItems.forEach(item => {
        total += parseFloat(item.innerText.replace('$', ''));
    });
    
    const display = document.getElementById('total-price-display');
    if(display) {
        display.innerText = `Total Price: $${total.toFixed(2)}`;
    }
}

calculateTotal();