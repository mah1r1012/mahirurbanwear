let total = 0;

function addToCart(product, price) {
  let cartItems = document.getElementById("cart-items");

  let li = document.createElement("li");
  li.textContent = product + " - KES " + price;
  cartItems.appendChild(li);

  total += price;
  document.getElementById("total").textContent = total;
}

function checkout() {
  let city = document.getElementById("city").value;

  if (city !== "Nairobi" && city !== "Mombasa") {
    alert("Sorry, we only ship to Nairobi and Mombasa.");
    return;
  }

  if (total === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Redirecting to M-Pesa payment for KES " + total);
}
