
const params = new URLSearchParams(window.location.search);

const productId = Number(params.get("id"));

const product = products.find(function(item) {
    return item.id === productId;
});

const detailsContainer = document.getElementById("product-details");

if (product) {

    detailsContainer.innerHTML = `
        <div class="details-image">
            <img src="${product.image}" alt="${product.name}">
        </div>

        <div class="details-info">
            <p>${product.category}</p>

            <h1>${product.name}</h1>

            <h2>₹${product.price}</h2>

            <p>★ ${product.rating} (${product.reviews} reviews)</p>

            <p>
                Explore this product from our ShopEase collection.
                Quality products at prices you'll love.
            </p>

            <button id="details-add-cart" class="add-cart-btn">
                Add to Cart
            </button>

            <p>
                <a href="index.html#products">← Back to Products</a>
            </p>
        </div>
    `;

    document.getElementById("details-add-cart")
        .addEventListener("click", function() {
            addToCart(product.id);
            alert("Product added to cart!");
        });

} else {

    detailsContainer.textContent = "Product not found.";

}
