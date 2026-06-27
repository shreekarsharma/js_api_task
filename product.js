const productId = new URLSearchParams(window.location.search).get("id");
console.log(productId);
const productDiv = document.querySelector("#product");
(async () => {
  try {
    const response = await fetch(`https://dummyjson.com/products/${productId}`);
    const product = await response.json();
    console.log(product);
    
    productDiv.innerHTML += `
        <div class="max-w-5xl mx-auto p-6">
            <div class="grid md:grid-cols-2 gap-8">
                <div>
                    <img
                        src="${product.thumbnail}"
                        alt="${product.title}"
                        class="w-full rounded border"
                    >
                </div>
                <div>
                    <h1 class="text-3xl font-bold">${product.title}</h1>

                    <p class="text-gray-600 mt-4">
                        ${product.description}
                    </p>

                    <h2 class="text-2xl font-semibold text-sky-600 mt-6">
                        $${product.price}
                    </h2>

                    <button class="mt-6 bg-green-700 text-white px-6 py-2 rounded hover:bg-green-800" onClick="addToCart(${product.id})">
                        Add To Cart
                    </button>
                </div>

            </div>
        </div>
        `;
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