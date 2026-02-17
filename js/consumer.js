// ===== CONSUMER FUNCTIONS =====

// Filter products by section
function filterBySection(section) {
    console.log('Filtering by section:', section);
    
    // Get all product cards
    const productGrid = document.querySelector('.product-grid');
    const allProducts = document.querySelectorAll('.product-card');
    
    if (!productGrid) return;
    
    // If "All" is clicked, show all products
    if (section === 'all') {
        allProducts.forEach(product => {
            product.style.display = 'block';
        });
        
        // Update active section highlight
        updateActiveSection('all');
        return;
    }
    
    // Show/hide products based on section
    allProducts.forEach(product => {
        const productCategory = product.querySelector('.product-category');
        if (productCategory) {
            const category = productCategory.textContent.trim();
            
            if (category === section) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        }
    });
    
    // Update active section highlight
    updateActiveSection(section);
    
    // Show message if no products in this section
    checkEmptySection(section);
}

// Update active section styling
function updateActiveSection(activeSection) {
    const sectionCards = document.querySelectorAll('.section-card');
    
    sectionCards.forEach(card => {
        const sectionTitle = card.querySelector('.section-title');
        if (sectionTitle) {
            const section = sectionTitle.textContent.trim();
            
            if (section === activeSection || (activeSection === 'all' && section === 'All Sections')) {
                card.style.background = 'var(--primary)';
                card.style.color = 'white';
                if (sectionTitle) sectionTitle.style.color = 'white';
            } else {
                card.style.background = 'white';
                card.style.color = 'var(--gray-800)';
                if (sectionTitle) sectionTitle.style.color = 'var(--gray-800)';
            }
        }
    });
}

// Check if section has products
function checkEmptySection(section) {
    const allProducts = document.querySelectorAll('.product-card');
    let visibleCount = 0;
    
    allProducts.forEach(product => {
        if (product.style.display !== 'none') {
            visibleCount++;
        }
    });
    
    // Remove existing message if any
    const existingMsg = document.querySelector('.empty-section-message');
    if (existingMsg) existingMsg.remove();
    
    // Add message if no products
    if (visibleCount === 0) {
        const productGrid = document.querySelector('.product-grid');
        const message = document.createElement('div');
        message.className = 'empty-section-message';
        message.style.cssText = `
            grid-column: 1 / -1;
            text-align: center;
            padding: 3rem;
            background: var(--gray-100);
            border-radius: var(--radius-lg);
            color: var(--gray-600);
        `;
        message.innerHTML = `
            <span style="font-size: 3rem; display: block; margin-bottom: 1rem;">🥬</span>
            <h3 style="margin-bottom: 0.5rem;">No products in this section yet</h3>
            <p>Check back later or browse other sections</p>
        `;
        productGrid.appendChild(message);
    }
}

// Search products
function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.toLowerCase().trim();
    
    if (query.length < 2) {
        // Show all products if search is too short
        showAllProducts();
        return;
    }
    
    const allProducts = document.querySelectorAll('.product-card');
    let matchCount = 0;
    
    allProducts.forEach(product => {
        const productName = product.querySelector('h3')?.textContent.toLowerCase() || '';
        const category = product.querySelector('.product-category')?.textContent.toLowerCase() || '';
        const stall = product.querySelector('.meta-item')?.textContent.toLowerCase() || '';
        
        if (productName.includes(query) || category.includes(query) || stall.includes(query)) {
            product.style.display = 'block';
            matchCount++;
        } else {
            product.style.display = 'none';
        }
    });
    
    // Update search results count
    updateSearchResults(matchCount, query);
}

// Show all products
function showAllProducts() {
    const allProducts = document.querySelectorAll('.product-card');
    allProducts.forEach(product => {
        product.style.display = 'block';
    });
    
    // Remove any empty message
    const emptyMsg = document.querySelector('.empty-section-message');
    if (emptyMsg) emptyMsg.remove();
    
    // Update section highlight to "All"
    updateActiveSection('all');
}

// Update search results message
function updateSearchResults(count, query) {
    // Remove existing message
    const existingMsg = document.querySelector('.search-results-message');
    if (existingMsg) existingMsg.remove();
    
    // Add new message
    const searchSection = document.querySelector('.search-section');
    const message = document.createElement('div');
    message.className = 'search-results-message';
    message.style.cssText = `
        margin-top: 1rem;
        padding: 0.5rem;
        background: var(--gray-100);
        border-radius: var(--radius-md);
        color: var(--gray-600);
        font-size: 0.9rem;
    `;
    
    if (count === 0) {
        message.innerHTML = `❌ No products found for "<strong>${query}</strong>"`;
        message.style.background = '#fff3e0';
        message.style.color = '#ff8c42';
    } else {
        message.innerHTML = `✅ Found <strong>${count}</strong> product(s) for "<strong>${query}</strong>"`;
        message.style.background = 'var(--primary-soft)';
        message.style.color = 'var(--primary)';
    }
    
    searchSection.appendChild(message);
}

// Sort products
function sortProducts(sortBy) {
    const productGrid = document.querySelector('.product-grid');
    const products = Array.from(document.querySelectorAll('.product-card'));
    
    // Remove products from grid
    products.forEach(p => p.remove());
    
    // Sort products
    products.sort((a, b) => {
        if (sortBy === 'price-low') {
            const priceA = getPrice(a);
            const priceB = getPrice(b);
            return priceA - priceB;
        } else if (sortBy === 'price-high') {
            const priceA = getPrice(a);
            const priceB = getPrice(b);
            return priceB - priceA;
        } else if (sortBy === 'name') {
            const nameA = a.querySelector('h3').textContent;
            const nameB = b.querySelector('h3').textContent;
            return nameA.localeCompare(nameB);
        }
        return 0;
    });
    
    // Add sorted products back
    products.forEach(p => productGrid.appendChild(p));
}

// Helper function to extract price
function getPrice(product) {
    const priceElement = product.querySelector('.product-price');
    if (priceElement) {
        const priceText = priceElement.textContent.replace('₱', '').split('.')[0];
        return parseFloat(priceText) || 0;
    }
    return 0;
}

// Add "All Sections" option
function addAllSectionsButton() {
    const sectionGrid = document.querySelector('.section-grid');
    
    // Create "All Sections" card
    const allCard = document.createElement('div');
    allCard.className = 'section-card';
    allCard.setAttribute('onclick', 'filterBySection("all")');
    allCard.innerHTML = `
        <span class="section-icon">📋</span>
        <span class="section-title">All Sections</span>
        <span class="section-count">View all</span>
    `;
    
    // Add to beginning of section grid
    sectionGrid.insertBefore(allCard, sectionGrid.firstChild);
}

// Initialize page
function initConsumerPage() {
    console.log('Consumer page initialized');
    addAllSectionsButton();
    
    // Add event listener for search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }
}

// Run when page loads
document.addEventListener('DOMContentLoaded', initConsumerPage);