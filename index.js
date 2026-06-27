const productsDiv = document.querySelector("#products");
(async () => {
  try {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    const products = data.products;
    products.forEach((product) => {
      productsDiv.innerHTML += `
        <div class="border border-gray-300 rounded p-4 w-64">
            <img
                src="${product.thumbnail}"
                alt="${product.title}"
                class="w-full h-40 object-fit rounded"
            >
            <div class="mt-3">
                <h2 class="text-lg font-bold">${product.title}</h2>
                <p class="text-gray-600 text-sm">${product.description}</p>
                <h3 class="text-sky-600 font-semibold">$${product.price}</h3>
                <div class="flex gap-2 mt-2">
                    <a href="product.html?id=${product.id}" class="text-xs bg-green-700 text-white px-2 py-1 rounded hover:bg-green-800">View Product</a>
                    <button class="text-xs bg-blue-700 text-white px-2 py-1 rounded hover:bg-blue-800" onClick="addToCart(${product.id})">Add To Cart</button>
                </div>
            </div>
        </div>
        `;
    });
  } catch {}
})();
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart"));
  const product = cart.find((item) => item.id === id);
  if (!product) {
    cart.push({ id: id, quantity: 1 });
    localStorage.setItem("cart",JSON.stringify(cart));
  } else {
    product.quantity++;
    localStorage.setItem("cart",JSON.stringify(cart));    
  }
}
