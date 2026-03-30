let first=document.querySelector(".first-name")
let second=document.querySelector(".second-name")
let email=document.querySelector(".email")
let password=document.querySelector(".password")

let register=document.querySelector(".register-btn")

register.addEventListener("click", function(e){
    e.preventDefault( ) // this not ai code its me mohamed this prevent page from reloading 
    if(first.value ==="" || second.value === "" || email.value === "" || password.value === ""){
        alert("Please enter your data")
    }else{
        localStorage.setItem("first", first.value);
        localStorage.setItem("second" ,second.value);
        localStorage.setItem("email", email.value);
        localStorage.setItem("password", password.value);
  window.location="login.html";
    }
})


