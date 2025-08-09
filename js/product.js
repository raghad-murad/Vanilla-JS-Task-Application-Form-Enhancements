/*
    Initialize the page by fetching and displaying products
    This function is assigned to `window.initPage` so it can be called globally
*/
window.initPage = async function () {
    try {
        // Show loader
        showLoader();

        // Fetch product data from the Dummy/Fake Store API (limit to 20 products)
        const fetchData = await fetch('https://fakestoreapi.com/products?limit=20');
        // Parse the JSON response
        const data = await fetchData.json();

         // If the container exists, add the product cards to it
        const container = document.querySelector('#products-container');
        if (container) {
            container.innerHTML = data.map(p => `
                <div class="card">
                    <img src="${p.image}" alt="${p.title}" loading="lazy"/>
                    <h2 class="heading" style="text-overflow: ellipsis">${p.title}</h2>
                    <p>${p.description.slice(0, 60)}...</p>
                    <p class="price">$${p.price}</p>
                </div>
            `).join(''); 
        }
    } catch (error) {
        console.error('Error loading products:', error);
    } finally {
        // Hide loader
        hideLoader();
    }
};

// Display the loader by setting its display style to 'flex'
function showLoader() {
    const loader = document.querySelector('.loader-wrapper');
    if (loader) loader.style.display = 'flex';
};

// Hide the loader by setting its display style to 'none'
function hideLoader() {
    const loader = document.querySelector('.loader-wrapper');
    if (loader) loader.style.display = 'none';
};

