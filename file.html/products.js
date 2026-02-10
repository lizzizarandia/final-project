document.addEventListener("DOMContentLoaded", () => {
const cart = JSON.parse(localStorage.getItem("cart")) || []; 
const buttons = document.querySelectorAll(".addToCart");
const cartcountEl = document.getElementById("cart-count");

updateCartCount();

buttons.forEach(btn => {
  btn.addEventListener("click", (event) => {
    const id = btn.dataset.id;
    const name = btn.dataset.name;
    const price = Number(btn.dataset.price);
    const image = btn.closest(".product").querySelector("img").src

    const existingProduct = cart.find((item) => item.id === id);

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      cart.push ({
        id, 
        name, 
        price,
         quantity: 1,
         image,
      })
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();                  
  });
});

function updateCartCount() {
  let total = 0;
  cart.forEach((item) => {
    total += item.quantity;
  });

  cartcountEl.textContent = total;
}
});