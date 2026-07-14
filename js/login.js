let email = document.querySelector("#email");
let password = document.querySelector("#password");
let loginBtn = document.querySelector("#sign_in");

let getEmail = localStorage.getItem("email");
let getPassword = localStorage.getItem("password");

loginBtn.addEventListener("click", function (e) {
    e.preventDefault();
    
    if (email.value === "" || password.value === "") {
        alert("Please fill in the data");
    } else {
        
        if (getEmail && getEmail.trim() === email.value.trim() && getPassword && getPassword === password.value) {
            setTimeout(() => {
                window.location = "index.html";
            }, 1500);
        } else {
           
            alert("Email or password is wrong"); 
            console.log("Emial or password is wrong");
        }
    }
});