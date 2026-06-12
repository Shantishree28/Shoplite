function renderProducts() {
  app.innerHTML = `
    <h2 class="title">🛍 Products</h2>

    <input id="searchInput" placeholder="Search products..." class="search"/>

    <div class="grid" id="productGrid">
      ${products.map(p => `
        <div class="card">
          
          <img src="${p.image}" alt="${p.name}" />

          <div class="card-body">
            <h3>${p.name}</h3>
            <p class="price">₹${p.price}</p>

            <button onclick='addToCart(${JSON.stringify(p)})'>
              Add to Cart
            </button>
          </div>

        </div>
      `).join("")}
    </div>
  `;

  const input = document.getElementById("searchInput");

  input.addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase();

    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(value)
    );

    document.getElementById("productGrid").innerHTML =
      filtered.map(p => `
        <div class="card">
          <img src="${p.image}" alt="${p.name}" />

          <div class="card-body">
            <h3>${p.name}</h3>
            <p class="price">₹${p.price}</p>

            <button onclick='addToCart(${JSON.stringify(p)})'>
              Add to Cart
            </button>
          </div>
        </div>
      `).join("");
  });
}