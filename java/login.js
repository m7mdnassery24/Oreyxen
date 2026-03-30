let email = document.querySelector(".email");
let password = document.querySelector(".password");
let login = document.querySelector(".login-btn");

login.addEventListener("click", function (e) {
    e.preventDefault();

    let getemail = localStorage.getItem("email");
    let getpassword = localStorage.getItem("password");

    if (email.value === "" || password.value === "") {
        alert("Please enter your data");
    } else {
        if (email.value === getemail && password.value === getpassword) {

       window.location="index.html"

        } else {
            alert("wrong data");
        }
    }
});
