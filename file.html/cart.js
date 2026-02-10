document.addEventListener("DOMContentLoaded",() => {
  const cartItemsEl = document.getElementById("cart-items");
  const totalPriceEL = document.getElementById("total-price");
  const emptyCartEl = document.getElementById("empty-cart");
  const cartCountEl = document.getElementById("cart-count");
  const checkoutButton = document.getElementById("checkout-button");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  renderCart();

  function renderCart() {
    cartItemsEl.innerHTML = "";

    if (cart.length === 0) {
        emptyCartEl.style.display = "block";
        totalPriceEL.textContent = "Total: 0$";
        cartCountEl.textContent = "0";
        checkoutButton.style.display = "none";
        return
    }

    emptyCartEl.style.display = "none";
    checkoutButton.style.display = "block";

    let total = 0;
    let totalQuantity = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        totalQuantity += item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
        <img src="${item.image}" width="80">
        <h4>${item.name}</h4>
        <p>$${item.price}</p>

        <div class="quantity">
        <button class="minus">-</button>
        <span>${item.quantity}</span>
        <button class="plus">+</button>
        </div>

        <button class="remove">delete</button>
      `;

      div.querySelector(".minus").addEventListener("click", () => {
        if (item.quantity > 1) {
            item.quantity--;
        } else {
            cart.splice(index, 1);
        }
        saveAndRender();
      });

      div.querySelector(".plus").addEventListener("click", () => {
        item.quantity++;
        saveAndRender();
      });


      div.querySelector(".remove").addEventListener("click", () => {
        cart.splice(index, 1);
        saveAndRender();
      });

      cartItemsEl.appendChild(div);

    });

    totalPriceEL.textContent = `Total: $${total}`;
    cartCountEl.textContent = totalQuantity;
  }

    function saveAndRender() {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  }

    checkoutButton.addEventListener("click", () => {
        if (cart.length === 0) return;

        alert("Order confirmed succesfully!");
        localStorage.removeItem("cart");
        window.location.href = "products.html";
    });
});