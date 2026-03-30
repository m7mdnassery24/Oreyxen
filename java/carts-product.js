let productcart = localStorage.getItem("productcart")
let allproducts = document.querySelector(".parent-product")
let fav = localStorage.getItem("fav")
let favcart = document.querySelector(".parent-products")



if(fav){
    let items = JSON.parse(fav)
    draws(items)
}

function draws(products){
    let yak2 = products.map((item)=>{
        return ` 
        <div class="card col-8 col-sm-6 col-md-4 col-lg-3 g-3 bg-light p-0 product" style="height: 380px;">
          <img src=${item.imageurl} style="display: block; height: 59%;">
          <h5 class="text-center mt-3">${item.title}</h5>
          <h6 class="text-center"> Price :$ ${item.price}</h6>
          <h6 class="text-center"> Category :${item.category}</h6>

          <div class="d-flex justify-content-arround align-items-center mx-auto mt-2">

           


            <button class="btn btn-danger me-2 removal" onclick="removal(${item.id})">Remove From Favorit</button>

          </div>
        </div>
        <br><br>
        `
    })

    favcart.innerHTML = yak2.join("")
}


function removal(id){
  
let fav = JSON.parse(localStorage.getItem("fav"))

let filteres = fav.filter((item) => item.id !== id)

localStorage.setItem("fav",JSON.stringify(filteres))

  draws(filteres)

}


if (productcart) {
    let item = JSON.parse(productcart)
    drawcarts(item)
}








let quantity = 1;

function drawcarts(products) {


    let yak = products.map((item) => {
        item.quantity= item.quantity || 1;

        return ` 
   
    
            <div class="card col-8 col-sm-6 col-md-4 col-lg-3 g-3 bg-light p-0 product" style="height: 430px;">
                    
            <img src=${item.imageurl} style="display: block; height: 59%;">
            <h5 class="text-center mt-3">${item.title}</h5>
            <h6 class="text-center fluks"> price :$ ${item.price*item.quantity}</h6>
            <h6 class="text-center"> Category :${item.category}</h6>

     <div class="d-flex justify-content-around alighn-items-cernter mx-auto mt-2">  
     
     
     </div>


<div class="btn-group">
        
 <button class="btn btn-primary btnx btnx-minus" data-id="${item.id}">-</button>
 <span class="qty">${item.quantity}</span>
 <button class="btn btn-primary btnx btnx-plus" data-id="${item.id}">+</button>

</div>

<div class="d-flex justify-content-arround align-items-center mx-auto mt-2">

 <button class="btn btn-danger  me-2 adds" onclick="removes(${item.id})" type="button" data-id="${item.id}" >remove from cart</button>

  </div>

  

    </div>
    
            `;


    });


 
    allproducts.innerHTML = yak.join("");

  
    let pricey = document.querySelectorAll(".fluks")
let plus = document.querySelectorAll(".btnx-plus")
    
let minus = document.querySelectorAll(".btnx-minus")

minus.forEach((btn)=>{
    btn.onclick=function(){
        let id = this.getAttribute("data-id");
        let product = products.find(p=> p.id === Number(id));
        if(product.quantity >1){
        product.quantity--;
        };
        drawcarts(products)
    }
})

plus.forEach((btn)=>{
    btn.onclick=function(){
        let id = this.getAttribute("data-id");

        let product = products.find(p => p.id === Number(id));

        product.quantity++;

        drawcarts(products);
    }

})

let total = products.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
}, 0);
document.querySelector(".raten").style.display="block"
document.querySelector(".raten").innerHTML = `Total Price: $${total}`;    
}



function removes(id) {
    let productcart = JSON.parse(localStorage.getItem("productcart"))
    let filtered = productcart.filter((item) => item.id !== Number(id));
    localStorage.setItem("productcart", JSON.stringify(filtered));

    drawcarts(filtered);

}








