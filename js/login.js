let email = document.querySelector("#email");
let password = document.querySelector("#password");

let loginBtn = document.querySelector("#sign_in");

let getemail = localStorage.getItem("email");
let getPassword = localStorage.getItem("password");

loginBtn.addEventListener("click", function (e) {

    e.preventDefault();

    if (email.value === "" || password.value === "") {

        alert("Please fill in all fields.");

    } 
    else if (getemail === null || getPassword === null) {

        alert("You don't have an account yet. Please register first.");

    } 
    else if (getemail.trim() === email.value.trim() &&
             getPassword.trim() === password.value.trim()) {

        setTimeout(() => {
            localStorage.setItem("isLoggedIn", "true");
            window.location = "index.html";
        }, 1500);

    } 
    else {

        alert("Email or password is incorrect.");

    }

});