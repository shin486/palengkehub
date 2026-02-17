// ============ LOCAL STORAGE VERSION ============
// Start with this - it's easier!

// Initialize default data
function initializeData() {
    if (!localStorage.getItem('users')) {
        // Default admin account
        const users = [
            { id: 1, email: 'admin@palengkehub.com', password: 'admin123', role: 'admin' },
            { id: 2, email: 'vendor1@email.com', password: 'vendor123', role: 'vendor', stallId: 101 }
        ];
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    if (!localStorage.getItem('stalls')) {
        const stalls = [
            { id: 101, number: 'A-01', section: 'Vegetables', vendorName: 'Juana Store', location: 'Section A, Row 1' },
            { id: 102, number: 'B-05', section: 'Meat', vendorName: 'Pedro Meats', location: 'Section B, Row 2' }
        ];
        localStorage.setItem('stalls', JSON.stringify(stalls));
    }
    
    if (!localStorage.getItem('products')) {
        const products = [
            { id: 1, stallId: 101, productName: 'Rice', price: 45, unit: 'kg', lastUpdated: '2024-01-15' },
            { id: 2, stallId: 101, productName: 'Eggplant', price: 35, unit: 'kg', lastUpdated: '2024-01-15' },
            { id: 3, stallId: 102, productName: 'Pork', price: 280, unit: 'kg', lastUpdated: '2024-01-15' }
        ];
        localStorage.setItem('products', JSON.stringify(products));
    }
}

// Call this when page loads
initializeData();

// ============ DATA FUNCTIONS ============

// Get all products
function getAllProducts() {
    return JSON.parse(localStorage.getItem('products')) || [];
}

// Get products by stall
function getProductsByStall(stallId) {
    const products = getAllProducts();
    return products.filter(p => p.stallId == stallId);
}

// Add new product (vendor function)
function addProduct(productData) {
    const products = getAllProducts();
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    
    const newProduct = {
        id: newId,
        ...productData,
        lastUpdated: new Date().toISOString().split('T')[0]
    };
    
    products.push(newProduct);
    localStorage.setItem('products', JSON.stringify(products));
    return newProduct;
}

// Update product price
function updateProductPrice(productId, newPrice) {
    const products = getAllProducts();
    const index = products.findIndex(p => p.id == productId);
    
    if (index !== -1) {
        products[index].price = newPrice;
        products[index].lastUpdated = new Date().toISOString().split('T')[0];
        localStorage.setItem('products', JSON.stringify(products));
        return true;
    }
    return false;
}

// Search products
function searchProducts(query) {
    const products = getAllProducts();
    const stalls = JSON.parse(localStorage.getItem('stalls')) || [];
    
    // Join product with stall info
    return products.filter(p => 
        p.productName.toLowerCase().includes(query.toLowerCase())
    ).map(p => {
        const stall = stalls.find(s => s.id == p.stallId);
        return { ...p, stallInfo: stall };
    });
}

// Get price range for a product (min, max, avg)
function getPriceRange(productName) {
    const products = getAllProducts();
    const filtered = products.filter(p => 
        p.productName.toLowerCase() === productName.toLowerCase()
    );
    
    if (filtered.length === 0) return null;
    
    const prices = filtered.map(p => p.price);
    return {
        min: Math.min(...prices),
        max: Math.max(...prices),
        avg: (prices.reduce((a,b) => a + b, 0) / prices.length).toFixed(2),
        count: filtered.length
    };
}