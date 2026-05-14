const productsContainer = document.getElementById('products-container');
async function fetchProducts() {
    try {
        const response = await fetch('https://dummyjson.com/products');
        console.log(response);
        const data = await response.json();
        console.log(data.products);

        data.products.forEach(product => {
            const card = document.createElement('div');
            card.classList.add('product-card');

            card.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">
            <div class="card-content">
                <h3>${product.title}</h3>
                <p class="price">$${product.price}</p>
                <p class="description">${product.description.substring(0, 60)}...</p>
                <button class="details-btn" onclick="viewProductDetails(${product.id})">View Details</button>
            </div>
            `;
            productsContainer.appendChild(card);
        });
    } catch (error) {
        productsContainer.innerHTML = '<p>Failed to load products.</p>';
        console.error(error);
    }
}

function viewProductDetails(productId) {
    window.location.href = `product-details.html?id=${productId}`;
}

fetchProducts();
