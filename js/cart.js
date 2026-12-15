const cart = [];

function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1
    });
  }

  renderCart();
}
function removeFromCart(id) {
  const index = cart.findIndex(item => item.id === id);

  if (index === -1) {
    return;
  }

  cart.splice(index, 1);
  renderCart();
}

function getCartQuantity(id) {
  const item = cart.find(cartItem => cartItem.id === id);
  return item ? item.qty : 0;
}

function decreaseCartQuantity(id) {
  const item = cart.find(cartItem => cartItem.id === id);

  if (!item) {
    return;
  }

  if (item.qty === 1) {
    removeFromCart(id);
    return;
  }

  item.qty -= 1;
  renderCart();
}

function getCartTotal() {
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].qty;
  }

  return total;
}

function renderCart() {
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  document.getElementById("cart-count").textContent = itemCount;
  document.getElementById("cart-total").textContent =
    "₹" + getCartTotal().toFixed(2);
}
