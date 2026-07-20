let cartItems = document.querySelector("#cart_items");
let totalPrice = document.querySelector("#total_price");
let addedItem = localStorage.getItem("ProductsInCart")
    ? JSON.parse(localStorage.getItem("ProductsInCart"))
    : [];

addedItem.forEach((item)=>{

    if(!item.quantity){
        item.quantity = 1;
    }

});

function drawCart(){


    if(cartItems){

        cartItems.innerHTML = "";

        let total = 0;


        addedItem.forEach((item)=>{


            total += item.priceNumber * item.quantity;



            cartItems.innerHTML += `


            <div class="cart_box">


                <img src="${item.imageUrl}">


                <div class="cart_info">


                    <h3>${item.propertyType}</h3>


                    <p>Location: ${item.location}</p>


                    <p>Price: ${item.price}</p>


                    <p>
                    Total:
                    ${(item.priceNumber * item.quantity).toLocaleString()} EGP
                    </p>



                    <button onclick="changeQuantity(${item.id},-1)">
                        -
                    </button>


                    <span>${item.quantity}</span>


                    <button onclick="changeQuantity(${item.id},1)">
                        +
                    </button>



                    <button class="remove"
                    onclick="removeItem(${item.id})">
                        Remove from cart
                    </button>



                </div>


            </div>


            `;


        });



        totalPrice.innerHTML =`
        Total : ${total.toLocaleString()} EGP;
        `

    }


}


drawCart();






function changeQuantity(id, amount){


    let item = addedItem.find(
        (item)=> item.id === id
    );


    if(item){


        item.quantity += amount;
        if(item.quantity <= 0){

            addedItem = addedItem.filter(
                (item)=> item.id !== id
            );

        }
        localStorage.setItem(
            "ProductsInCart",
            JSON.stringify(addedItem)
        );
        drawCart();

    }
}

function removeItem(id){


    addedItem = addedItem.filter(
        (item)=> item.id !== id
    );


    localStorage.setItem(
        "ProductsInCart",
        JSON.stringify(addedItem)
    );


    drawCart();

}

function goHome(){

    window.location = "index.html";

}