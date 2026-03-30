let loginbtn = document.querySelector(".login-home")
let logoutbtn = document.querySelector(".log-out")

loginbtn.addEventListener("click", function (e) {
    e.preventDefault()

    window.location = "login.html"
})

let registerbtn = document.querySelector(".registery")

if (localStorage.getItem("email")) {
    if (registerbtn) registerbtn.remove();
} else {
    logoutbtn.remove();
};

let userdata = document.querySelector(".userdata");

function checkLogin() {

    if (localStorage.getItem("email")) {

        if (loginbtn) loginbtn.remove();


        if (localStorage.getItem("first")) {
            userdata.innerHTML = `Hello, ${localStorage.getItem("first")}`;
        }
    }
}


checkLogin();

logoutbtn.addEventListener("click", function () {
    localStorage.clear();
    window.location.reload();
});

let allproducts = document.querySelector(".parent-product")

let products = [

    { id: 1, title: "classic watch", price: "400", category: "watches", imageurl: "images/pexels-pixabay-277390.jpg" },

    { id: 2, title: "Braclet", price: "160", category: "Jewellery", imageurl: "images/braclet.jpg" },

    { id: 3, title: "Earpods 1", price: "400", category: "Electronics", imageurl: "images/earpods.jpg" },

    { id: 4, title: "Earings", price: "150", category: "Jewellery", imageurl: "images/earings.jpg" },

    { id: 5, title: " Silver Ring", price: "265", category: "Jewellery", imageurl: "images/ring.jpg" },

    { id: 6, title: "Necklace", price: "850", category: "Jewellery", imageurl: "images/neck.jpg" },

    { id: 7, title: "Minimalist Dress Watch", price: "350", category: "watches", imageurl: "images/wat.png" },

    { id: 8, title: "Earpods 2", price: "400", category: "Electronics", imageurl: "images/pexels-kavin4666-9204671.jpg" },

    { id: 9, title: " Engagment Ring", price: "650", category: "Jewellery", imageurl: "images/pexels-megapixelstock-17834.jpg" },

    { id: 10, title: "Leather Watch", price: "650", category: "watches", imageurl: "images/pexels-analog-watch-1845547_1920.jpg" },

    { id: 11, title: "Necklace", price: "650", category: "Jewellery", imageurl: "images/josch13-pearl-necklace-232335_1920.jpg" },


]




function draw(products) {
    let yak = products.map((item) => {
        return ` 
        <div class="card col-8 col-sm-6 col-md-4 col-lg-3 g-3 bg-light p-0 product" style="height: 380px;">
          <img src=${item.imageurl} style="display: block; height: 59%;">
          <h5 class="text-center mt-3">${item.title}</h5>
          <h6 class="text-center"> Price :$ ${item.price}</h6>
          <h6 class="text-center"> Category :${item.category}</h6>
              <div class="d-flex justify-content-arround align-items-center mx-auto mt-2">

  <i class="fas fa-heart heart-icon me-2 icons" onclick="addtofav(${item.id} , this)" ></i>

  <button class="btn btn-dark  me-2 adds" type="button" data-id="${item.id}" >Add to cart</button>

  <button class="btn btn-danger  me-2 removal" type="button" data-id="${item.id}" style="display:none" >Remove from cart</button>


</div>
        </div>
        `;
    });

    allproducts.innerHTML = yak.join("");
}


draw(products);


let addeditems = [];



function addtofav(id, event) {
    icons = document.querySelectorAll(".icons")

    let choosed = products.find((item) => item.id === id)
    let exists = addeditems.find((item) => item.id === id)


    if (exists) {
        addeditems = addeditems.filter((item) => item.id !== id)

        event.style.color = "black"
    } else {
        addeditems.push(choosed)
        event.style.color = "red"
    }
    localStorage.setItem("fav", JSON.stringify(addeditems))


}





// function addtofav(id , event){
// icons = document.querySelectorAll(".icons")

// let choosed = products.find((item) => item.id === id)
// let exists = addeditems.find((item)=> item.id === id)

// addeditems=[...addeditems , choosed]
// localStorage.setItem("fav", JSON.stringify(addeditems))


// if(exists){
//     addeditems= addeditems.filter((item)=> item.id !== id)

//     event.style.color="black"
// }else{
//     addeditems.push(choosed)
//     event.style.color="red"
// }


// }



// icons.forEach(icon=>{
//     icon.addEventListener("click", function(e){
//         e.preventDefault();
//       if(this.style.color === "red"){
//         this.style.color="black"
//       }else{
//         this.style.color="red"
//       }
//     })
// })


let search = document.querySelector(".searche");

search.oninput = function () {
    let value = this.value.toLowerCase();

    if (value.trim() === " ") {
        draw(products);

    }

    let filtered = products.filter(item =>
        item.title.toLowerCase().includes(value)
    );

    draw(filtered);
};


let dropone = document.querySelector(".dropone")

let droptwo = document.querySelector(".droptwo")

let dropthree = document.querySelector(".dropthree")

let dropall = document.querySelector(".dropall")


dropone.addEventListener("click", function (e) {
    e.preventDefault();

    let filterd = products.filter((item) => item.category.toLocaleLowerCase() === "watches");
    draw(filterd)
});


droptwo.addEventListener("click", function (e) {
    e.preventDefault();
    let filterd = products.filter((item) => item.category.toLocaleLowerCase() === "jewellery")
    draw(filterd)
});


dropthree.addEventListener("click", function (e) {
    e.preventDefault();
    let filterd = products.filter((item) => item.category.toLocaleLowerCase() === "electronics")
    draw(filterd);
})


dropall.addEventListener("click", function (e) {
    e.preventDefault();

    draw(products);
})





let additem = localStorage.getItem("productcart") ? JSON.parse(localStorage.getItem("productcart")) : [];


let viewer = document.querySelector(".view-view div")

let holder = document.querySelector(".cart-holder")

let counter = document.querySelector(".circle-number")
let count = 0;
    draw(products);
let addbtns = document.querySelectorAll(".adds");
 
addbtns.forEach(btn => {

    btn.addEventListener("click", function (e) {
        e.preventDefault();

        if (!localStorage.getItem("email")) {
            window.location = "register.html"
        } else {

            holder.style.display = "block"

            count++;
            counter.innerHTML = count;

            let id = btn.getAttribute("data-id")
            let existing = viewer.querySelector(`[data-id="${id}"]`);

            if (!existing) {
                let quantity = 1;
                let choosenitem = products.find((item) => item.id == id)
                let div = document.createElement("div");
                div.classList.add("card-viewer")
                div.setAttribute("data-id", id); // مهم جدًا
                viewer.appendChild(div)

                div.innerHTML += `<p>${choosenitem.title} </p>
    <br>
    <p class="amount"> Price:$${choosenitem.price} </p>
    <br>
    <div class="d-flex mx-auto align-items-center justify-content-around nights"> 
        <button class="btn btn-primary minus">-</button> 
        <span class="text-light qty">${quantity}</span>
        <button class="btn btn-primary plus">+</button>
    </div>
    `

                let amount = div.querySelector(".amount")
                let plus = div.querySelector(".plus")
                let minus = div.querySelector(".minus")
                let qty = div.querySelector(".qty")
                let total = choosenitem.price;

                plus.addEventListener("click", function () {
                    quantity++;
                    qty.innerHTML = quantity;
                    total = quantity * choosenitem.price;
                    amount.innerHTML = `<p>Price:$${total}</p>`
                })

                minus.addEventListener("click", function () {
                    if (quantity > 1) {
                        quantity--;
                        qty.innerHTML = quantity;
                        total = quantity * choosenitem.price;
                        amount.innerHTML = `<p>Price:$${total}</p>`
                    }

                });
                additem = [...additem, choosenitem]
                localStorage.setItem("productcart", JSON.stringify(additem))
            }




        }



    })

})


let productview = document.querySelector(".view-view")

holder.addEventListener("click", function () {
    productview.style.display = "block"
})




let viewbtns = document.querySelector(".viewbtns")

viewbtns.addEventListener("click", function (e) {
    e.preventDefault();
    window.location = "carts-product.html"
})

//   additem = [...additem, choosenitem]
// localStorage.setItem("productcart", JSON.stringify(additem))