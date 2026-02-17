// Verify this is admin
function requireAdmin() {
    const user = requireAuth();
    if (user && user.role !== 'admin') {
        alert('Admin access only');
        window.location.href = 'index.html';
        return false;
    }
    return user;
}

// Manage stalls
function showStallManagement() {
    const stalls = JSON.parse(localStorage.getItem('stalls')) || [];
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const vendors = users.filter(u => u.role === 'vendor' && !u.stallId);
    
    const content = document.getElementById('adminContent');
    
    let html = '<h2>Stall Management</h2>';
    
    // Add new stall form
    html += `
        <h3>Add New Stall</h3>
        <form id="addStallForm">
            <input type="text" id="stallNumber" placeholder="Stall Number (e.g., A-12)" required>
            <input type="text" id="section" placeholder="Section" required>
            <input type="text" id="location" placeholder="Location Description" required>
            <button type="submit">Add Stall</button>
        </form>
    `;
    
    // List existing stalls
    html += '<h3>Existing Stalls</h3>';
    html += '<table><tr><th>Stall #</th><th>Section</th><th>Vendor</th><th>Action</th></tr>';
    
    stalls.forEach(stall => {
        const vendor = users.find(u => u.stallId === stall.id);
        const vendorName = vendor ? vendor.email : 'Unassigned';
        
        html += `<tr>
            <td>${stall.number}</td>
            <td>${stall.section}</td>
            <td>${vendorName}</td>
            <td>
                <button onclick="assignVendor(${stall.id})">Assign Vendor</button>
                <button onclick="deleteStall(${stall.id})">Delete</button>
            </td>
        </tr>`;
    });
    
    html += '</table>';
    content.innerHTML = html;
    
    // Handle add stall form
    document.getElementById('addStallForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const stalls = JSON.parse(localStorage.getItem('stalls')) || [];
        const newStall = {
            id: stalls.length > 0 ? Math.max(...stalls.map(s => s.id)) + 1 : 1,
            number: document.getElementById('stallNumber').value,
            section: document.getElementById('section').value,
            location: document.getElementById('location').value,
            vendorName: 'Available for Rent'
        };
        
        stalls.push(newStall);
        localStorage.setItem('stalls', JSON.stringify(stalls));
        alert('Stall added!');
        showStallManagement(); // Refresh
    });
}

// Assign vendor to stall
function assignVendor(stallId) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const unassignedVendors = users.filter(u => u.role === 'vendor' && !u.stallId);
    
    if (unassignedVendors.length === 0) {
        alert('No unassigned vendors available');
        return;
    }
    
    let options = '';
    unassignedVendors.forEach(v => {
        options += `<option value="${v.id}">${v.email}</option>`;
    });
    
    const vendorId = prompt(`Assign which vendor?\n${unassignedVendors.map(v => v.id + ': ' + v.email).join('\n')}`);
    
    if (vendorId) {
        // Update vendor's stallId
        const vendor = users.find(u => u.id == vendorId);
        if (vendor) {
            vendor.stallId = stallId;
            localStorage.setItem('users', JSON.stringify(users));
            
            // Update stall name
            const stalls = JSON.parse(localStorage.getItem('stalls')) || [];
            const stall = stalls.find(s => s.id == stallId);
            if (stall) {
                stall.vendorName = vendor.email;
                localStorage.setItem('stalls', JSON.stringify(stalls));
            }
            
            alert('Vendor assigned successfully!');
            showStallManagement();
        }
    }
}