// Get current logged in vendor
function getCurrentVendor() {
    return JSON.parse(localStorage.getItem('currentUser')) || null;
}

// Show vendor's products
function showMyProducts() {
    const vendor = getCurrentVendor();
    if (!vendor || !vendor.stallId) {
        alert('No stall assigned');
        return;
    }
    
    const products = getProductsByStall(vendor.stallId);
    const content = document.getElementById('vendorContent');
    
    let html = '<h2>My Products</h2>';
    html += '<button onclick="showAddProductForm()">+ Add New Product</button>';
    html += '<div class="product-table">';
    html += '<table><tr><th>Product</th><th>Price</th><th>Unit</th><th>Last Updated</th><th>Action</th></tr>';
    
    products.forEach(p => {
        html += `<tr>
            <td>${p.productName}</td>
            <td>₱${p.price}</td>
            <td>${p.unit}</td>
            <td>${p.lastUpdated}</td>
            <td><button onclick="editPrice(${p.id})">Edit Price</button></td>
        </tr>`;
    });
    
    html += '</table></div>';
    content.innerHTML = html;
}

// Add new product form
function showAddProductForm() {
    const content = document.getElementById('vendorContent');
    
    content.innerHTML = `
        <h2>Add New Product</h2>
        <form id="addProductForm">
            <div class="form-group">
                <label>Product Name:</label>
                <input type="text" id="productName" required>
            </div>
            <div class="form-group">
                <label>Price (₱):</label>
                <input type="number" id="price" step="0.01" required>
            </div>
            <div class="form-group">
                <label>Unit:</label>
                <select id="unit">
                    <option value="kg">per kg</option>
                    <option value="pc">per piece</option>
                    <option value="sack">per sack</option>
                    <option value="bundle">per bundle</option>
                </select>
            </div>
            <div class="form-group">
                <label>Available Quantity (optional):</label>
                <input type="text" id="quantity" placeholder="e.g., 10 kg">
            </div>
            <button type="submit">Save Product</button>
        </form>
    `;
    
    // Add submit event listener
    document.getElementById('addProductForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const vendor = getCurrentVendor();
        const productData = {
            stallId: vendor.stallId,
            productName: document.getElementById('productName').value,
            price: parseFloat(document.getElementById('price').value),
            unit: document.getElementById('unit').value,
            quantity: document.getElementById('quantity').value || 'Available'
        };
        
        addProduct(productData);
        alert('Product added successfully!');
        showMyProducts(); // Refresh list
    });
}

// Edit price
function editPrice(productId) {
    const products = getAllProducts();
    const product = products.find(p => p.id == productId);
    
    const newPrice = prompt('Enter new price:', product.price);
    if (newPrice && !isNaN(newPrice)) {
        updateProductPrice(productId, parseFloat(newPrice));
        alert('Price updated!');
        showMyProducts(); // Refresh
    }
}