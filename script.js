let cart = [];
function addToCart(product, price) {
  cart.push({ product, price });
  renderCart();
}
function renderCart() {
  const cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = '';
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement('li');
    li.textContent = item.product + ' - ' + item.price + ' افغانی';
    const btn = document.createElement('button');
    btn.textContent = 'حذف';
    btn.onclick = () => { removeFromCart(index); };
    li.appendChild(btn);
    cartItems.appendChild(li);
  });
  document.getElementById('total').textContent = 'جمع کل: ' + total + ' افغانی';
}
function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}
