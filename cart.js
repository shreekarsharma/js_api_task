let cart = JSON.parse(localStorage.getItem("cart"));
let totalAmountEl = document.querySelector(".total");
let totalAmount = 0;
const cartDiv = document.querySelector("#cart");
(async () => {
  try {
    const response = await fetch(`https://dummyjson.com/products`);
    const data = await response.json();
    const products = data.products;
    cart.forEach((element) => {
      const product = products.find((item) => item.id === element.id);
      cartDiv.innerHTML += `
            <div class="grid grid-cols-5 items-center gap-4 py-3 border-b">
                <img
                    src="${product.thumbnail}"
                    alt="${product.title}"
                    class="w-16 h-16 object-cover rounded"
                >
                <p class="font-medium">${product.title}</p>
                <p>$${product.price}</p>
                <p>${element.quantity}</p>
                <p class="font-semibold">$${(product.price * element.quantity).toFixed(2)}</p>
            </div>
        `;
      totalAmount += product.price * element.quantity;
    });
    totalAmountEl.innerHTML = `Total Amount: $${totalAmount.toFixed(2)}`;
  } catch {}
})();
