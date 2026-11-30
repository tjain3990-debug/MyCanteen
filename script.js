 
let cart = [];
 
let buttons = document.querySelectorAll(".add-btn");

 
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let name = button.getAttribute("data-name");
        let price = Number(button.getAttribute("data-price"));

        let item = {
            name: name,
            price: price
        };

        cart.push(item);

        displayCart();
    });

});
 
function displayCart() {

    let cartItems = document.getElementById("cart-items");
    let totalElement = document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    cart.forEach(function(item, index) {

        total = total + item.price;

        let div = document.createElement("div");

        div.className = "cart-item";

        let name = document.createElement("span");
        name.textContent = item.name + " - ₹" + item.price;

        let removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {
            removeItem(index);
        });

        div.appendChild(name);
        div.appendChild(removeButton);

        cartItems.appendChild(div);

    });

    totalElement.textContent = total;

}

 
function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

}

 
document.getElementById("clear-btn").addEventListener("click", function() {

    cart = [];

    displayCart();

});

 
displayCart();