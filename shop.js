
document.addEventListener("DOMContentLoaded", () => {
    const productGrid = document.getElementById("show-product-grid");
    const paginationContainer = document.getElementById("pagination");
    const resultCountEl= document.getElementById("result-count");

    // Filter and Sort elements
    const categoryFilter = document.getElementById("category-filter");
    const tagFilter = document.getElementById("tag-filter");
    const minPriceInput = document.getElementById("min-price");
    const maxPriceInput = document.getElementById("max-price");
    const sortBySelect = document.getElementById("sort-by");
    const resetFiltersBtn = document.getElementById("reset-filters");

    let currentPage = 1;
    const productsPerPage = 16;

    // Populate Categories
    const categories = ["all", ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
    categories.slice(1).forEach(cat => {
      const option = document.createElement("option");
      option.value = cat;
      option.textContent = cat;
      categoryFilter.appendChild(option);
    });
    
    function applyFiltersAndSort() {
        let result = [...PRODUCTS];
        
        //Filter by Category
        const selectedCategory = categoryFilter.value;
        if (selectedCategory !== "all") {
            result = result.filter(p => p.category === selectedCategory);
        }

        //Filter by Tag
        const selectedTag = tagFilter.value;
        if (selectedTag !== "all") {
            result = result.filter(p => p.tag?.toLowerCase() === selectedTag);
        }

        //Filter by Price
        const minPrice = parseFloat(minPriceInput.value) || 0;
        const maxPrice = parseFloat(maxPriceInput.value) || Infinity;
        result = result.filter(p => p.price >= minPrice && p.price <= maxPrice);

        //Sort Products
        const sortBy = sortBySelect.value;
        if (sortBy === "price-asc") {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === "price-desc") {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === "name-asc") {
            result.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortBy === "name-desc") {
            result.sort((a, b) => b.name.localeCompare(a.name));
        }
        
        return result;
    };
    


    function renderPage (products, page) {
        currentPage = page;
        
        const totalProducts = products.length;
        const totalPages = Math.ceil(totalProducts / productsPerPage);
        
        const start = (page - 1) * productsPerPage;
        const end = start + productsPerPage;
        const paginatedProducts = products.slice(start, end);
        // Render products
        if (paginatedProducts.length > 0){
            productGrid.innerHTML = paginatedProducts.map(product => `
                <div class="product-card">
                    <div class="product-image">
                        <img src="${product.images[0]}" alt="${product.name}">
                        ${product.discount ? `<span class="badge discount">-${product.discount.toLocaleString()}%</span>` : ""}
                        ${product.tag === "New" ? `<span class="badge new">New</span>` : ""}
                    </div>
                    <div class="product-text">
                        <p class="product-title">${product.name}</p>
                        <p class="product-info">${product.shortDescription}</p>
                        <div class="price">
                            <span class="current">Rp ${product.price.toLocaleString()}</span>
                            ${product.oldPrice ? `<span class="old">Rp ${product.oldPrice.toLocaleString()}</span>` : ""}
                        </div>
                    </div>
                    <div class="product-overlay">
                        <button class="add-to-cart-btn">Add to cart</button>
                        <div class="product-actions">
                            <span><i class="fas fa-share-alt"></i> Share</span>
                            <span><i class="fas fa-exchange-alt"></i> Compare</span>
                            <span><i class="fas fa-heart"></i> Like</span>
                        </div>
                    </div>
                </div>
            `).join("");
        }
        else {
            productGrid.innerHTML = "<p style=\"grid-column: 1 / -1; text-align: center;\">No products found matching your criteria.</p>";
        }
    
    
        // Render pagination
        paginationContainer.innerHTML = "";
        if (totalPages > 1) {
            // Prev button
            if (currentPage > 1) {
                const prevBtn = document.createElement("button");
                prevBtn.textContent = "Prev";
                prevBtn.classList.add("prev");
                prevBtn.addEventListener("click", () => {renderPage(products, page - 1)});
                paginationContainer.appendChild(prevBtn);
            }

            // Page numbers
            for (let i = 1; i <= totalPages; i++) {
                const pageBtn = document.createElement("button");
                pageBtn.textContent = i;
                if (i === currentPage) pageBtn.classList.add("active");
                pageBtn.addEventListener("click", () => {renderPage(products, i)});
                paginationContainer.appendChild(pageBtn);
            }

            // Next button
            if (currentPage < totalPages) {
                const nextBtn = document.createElement("button");
                nextBtn.textContent = "Next";
                nextBtn.classList.add("next");
                nextBtn.addEventListener("click", () => {renderPage(products, page + 1)});
                paginationContainer.appendChild(nextBtn);
            }

        // Update result count
        const startCount = totalProducts > 0 ? start + 1 : 0;
        const endCount = Math.min(end, totalProducts);
            resultCountEl.textContent = `Showing ${startCount} - ${endCount} of ${totalProducts} results`;
        }
    }

    function updateDisplay() {
        let filteredProducts = applyFiltersAndSort();
        renderPage(filteredProducts, 1);
    };

    function resetFilters() {
        categoryFilter.value = "all";
        tagFilter.value = "all";
        minPriceInput.value = "";
        maxPriceInput.value = "";
        sortBySelect.value = "default";
        updateDisplay();
    };

    // Event Listeners for filters and sorting
    categoryFilter.addEventListener("change", updateDisplay);
    tagFilter.addEventListener("change", updateDisplay);
    minPriceInput.addEventListener("input", updateDisplay);
    maxPriceInput.addEventListener("input", updateDisplay);
    sortBySelect.addEventListener("change", updateDisplay);
    resetFiltersBtn.addEventListener("click", resetFilters);

    // Initial display
    updateDisplay();

});