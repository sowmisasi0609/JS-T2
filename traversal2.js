// Load cart from localStorage
function loadCart() {
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
    cartItems.forEach(item => addCartItem(item.name, item.price, item.qty));
}

// Save cart to localStorage
function saveCart() {
    const items = [];
    const lis = document.querySelectorAll("#cart li");
    lis.forEach(li => {
        const name = li.querySelector(".item-name").textContent;
        const price = parseFloat(li.querySelector(".item-price").textContent);
        const qty = parseInt(li.querySelector(".item-qty").value);
        items.push({ name, price, qty });
    });
    localStorage.setItem("cart", JSON.stringify(items));
}

// Add product to cart
function addtocart(btn) {
    const product = btn.parentElement;               // DOM traversal
    const name = product.querySelector(".name").textContent;
    const price = parseFloat(product.querySelector(".price").textContent);

    // Check if product already in cart
    const lis = document.querySelectorAll("#cart li");
    for(let li of lis){
        if(li.querySelector(".item-name").textContent === name){
            const qtyInput = li.querySelector(".item-qty");
            qtyInput.value = parseInt(qtyInput.value) + 1;
            saveCart();
            return;
        }
    }

    // Add new product
    addCartItem(name, price, 1);
    saveCart();
}

// Create cart <li> element
function addCartItem(name, price, qty) {
    const li = document.createElement("li");

    const spanName = document.createElement("span");
    spanName.textContent = name;
    spanName.className = "item-name";

    const spanPrice = document.createElement("span");
    spanPrice.textContent = price;
    spanPrice.className = "item-price";

    const qtyInput = document.createElement("input");
    qtyInput.type = "number";
    qtyInput.value = qty;
    qtyInput.min = 1;
    qtyInput.className = "item-qty";
    qtyInput.onchange = saveCart;   // update cart on qty change

    const delBtn = document.createElement("button");
    delBtn.textContent = "Remove";
    delBtn.onclick = function(){
        li.remove();
        saveCart();
    };

    li.appendChild(spanName);
    li.appendChild(document.createTextNode(" - $"));
    li.appendChild(spanPrice);
    li.appendChild(document.createTextNode(" x "));
    li.appendChild(qtyInput);
    li.appendChild(delBtn);

    document.getElementById("cart").appendChild(li);
}

// Apply promo code (stored in SessionStorage)
function applyPromo() {
    const code = document.getElementById("promoCode").value;
    sessionStorage.setItem("promoCode", code);
    alert("Promo code applied: " + code);
}

// Initialize
loadCart();
