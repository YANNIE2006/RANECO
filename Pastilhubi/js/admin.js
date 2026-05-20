// ========== ADMIN FUNCTIONS ==========

function addTopping() {
    const name = prompt('Enter topping name:'); if (!name) return;
    const price = parseFloat(prompt('Enter price:')); if (isNaN(price)) return;
    const newId = Math.max(...menuData.toppings.map(t => t.id), 0) + 1;
    menuData.toppings.push({ id: newId, name, price, image: "images/placeholder.png" });
    saveMenu(); render();
}

function editTopping(id) {
    const topping = menuData.toppings.find(t => t.id === id);
    if (!topping) return;
    const name = prompt('Edit name:', topping.name); if (!name) return;
    const price = parseFloat(prompt('Edit price:', topping.price)); if (isNaN(price)) return;
    topping.name = name; topping.price = price;
    saveMenu(); render();
}

function deleteTopping(id) { 
    if (confirm('Delete?')) { 
        menuData.toppings = menuData.toppings.filter(t => t.id !== id); 
        saveMenu(); render(); 
    } 
}

function addRice() {
    const name = prompt('Enter rice name:'); if (!name) return;
    const price = parseFloat(prompt('Enter price:')); if (isNaN(price)) return;
    const newId = Math.max(...menuData.riceOptions.map(r => r.id), 0) + 1;
    menuData.riceOptions.push({ id: newId, name, price, image: "images/placeholder.png" });
    saveMenu(); render();
}

function editRice(id) {
    const rice = menuData.riceOptions.find(r => r.id === id);
    if (!rice) return;
    const name = prompt('Edit name:', rice.name); if (!name) return;
    const price = parseFloat(prompt('Edit price:', rice.price)); if (isNaN(price)) return;
    rice.name = name; rice.price = price;
    saveMenu(); render();
}

function deleteRice(id) { 
    if (confirm('Delete?')) { 
        menuData.riceOptions = menuData.riceOptions.filter(r => r.id !== id); 
        saveMenu(); render(); 
    } 
}

function addCupSize() {
    const name = prompt('Enter cup size name:'); if (!name) return;
    const price = parseFloat(prompt('Enter price:')); if (isNaN(price)) return;
    const newId = Math.max(...menuData.cupSizes.map(c => c.id), 0) + 1;
    menuData.cupSizes.push({ id: newId, name, price });
    saveMenu(); render();
}

function editCupSize(id) {
    const cup = menuData.cupSizes.find(c => c.id === id);
    if (!cup) return;
    const name = prompt('Edit name:', cup.name); if (!name) return;
    const price = parseFloat(prompt('Edit price:', cup.price)); if (isNaN(price)) return;
    cup.name = name; cup.price = price;
    saveMenu(); render();
}

function deleteCupSize(id) { 
    if (confirm('Delete?')) { 
        menuData.cupSizes = menuData.cupSizes.filter(c => c.id !== id); 
        saveMenu(); render(); 
    } 
}

function addAddOn() {
    const name = prompt('Enter add-on name:'); if (!name) return;
    const price = parseFloat(prompt('Enter price:')); if (isNaN(price)) return;
    const newId = Math.max(...menuData.addOns.map(a => a.id), 0) + 1;
    menuData.addOns.push({ id: newId, name, price, image: "images/placeholder.png" });
    saveMenu(); render();
}

function editAddOn(id) {
    const addon = menuData.addOns.find(a => a.id === id);
    if (!addon) return;
    const name = prompt('Edit name:', addon.name); if (!name) return;
    const price = parseFloat(prompt('Edit price:', addon.price)); if (isNaN(price)) return;
    addon.name = name; addon.price = price;
    saveMenu(); render();
}

function deleteAddOn(id) { 
    if (confirm('Delete?')) { 
        menuData.addOns = menuData.addOns.filter(a => a.id !== id); 
        saveMenu(); render(); 
    } 
}

function updateOrderStatus(orderId, status) {
    const order = orders.find(o => o.id === orderId);
    if (order) { 
        order.status = status; 
        saveOrders(); render(); 
    }
}

function deleteOrder(orderId) { 
    if (confirm('Delete order?')) { 
        orders = orders.filter(o => o.id !== orderId); 
        saveOrders(); render(); 
    } 
}

function renderAdminPanel() {
    const pendingOrders = orders.filter(o => o.status === 'pending');
    const completedOrders = orders.filter(o => o.status === 'completed');
    const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
    let calendarContent = renderCalendar() + renderOrdersBySelectedDate();
    
    return `
        <div class="admin-full-width">
            <div class="dashboard-stats">
                <div class="stat-card"><h3>Total Orders</h3><div class="number">${orders.length}</div></div>
                <div class="stat-card"><h3>Pending</h3><div class="number">${pendingOrders.length}</div></div>
                <div class="stat-card"><h3>Completed</h3><div class="number">${completedOrders.length}</div></div>
                <div class="stat-card"><h3>Total Sales</h3><div class="number">₱${totalSales}</div></div>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:15px;">
                <div class="section"><h2>Toppings</h2><button class="add-btn" onclick="addTopping()">+ Add</button>
                    <table class="admin-table"><thead><tr><th>Name</th><th>Price</th><th>Actions</th></tr></thead>
                    <tbody>${menuData.toppings.map(t=>`<tr><td style="font-size:12px">${t.name}</td><td style="font-size:12px">₱${t.price}</td><td><button class="edit-btn" onclick="editTopping(${t.id})">Edit</button><button class="delete-btn" onclick="deleteTopping(${t.id})">Del</button></td></tr>`).join('')}</tbody></table></div>
                <div class="section"><h2>Rice</h2><button class="add-btn" onclick="addRice()">+ Add</button>
                    <table class="admin-table"><thead><tr><th>Name</th><th>Price</th><th>Actions</th></tr></thead>
                    <tbody>${menuData.riceOptions.map(r=>`<tr><td style="font-size:12px">${r.name}</td><td style="font-size:12px">₱${r.price}</td><td><button class="edit-btn" onclick="editRice(${r.id})">Edit</button><button class="delete-btn" onclick="deleteRice(${r.id})">Del</button></td></tr>`).join('')}</tbody></table></div>
                <div class="section"><h2>Cup Sizes</h2><button class="add-btn" onclick="addCupSize()">+ Add</button>
                    <table class="admin-table"><thead><tr><th>Name</th><th>Price</th><th>Actions</th></tr></thead>
                    <tbody>${menuData.cupSizes.map(c=>`<tr><td style="font-size:12px">${c.name}</td><td style="font-size:12px">₱${c.price}</td><td style="font-size:12px"><button class="edit-btn" onclick="editCupSize(${c.id})">Edit</button><button class="delete-btn" onclick="deleteCupSize(${c.id})">Del</button></td></tr>`).join('')}</tbody></table></div>
                <div class="section"><h2>Add-ons</h2><button class="add-btn" onclick="addAddOn()">+ Add</button>
                    <table class="admin-table"><thead><tr><th>Name</th><th>Price</th><th>Actions</th></tr></thead>
                    <tbody>${menuData.addOns.map(a=>`<tr><td style="font-size:12px">${a.name}</td><td style="font-size:12px">₱${a.price}</td><td><button class="edit-btn" onclick="editAddOn(${a.id})">Edit</button><button class="delete-btn" onclick="deleteAddOn(${a.id})">Del</button></td></tr>`).join('')}</tbody></table></div>
            </div>
            <div class="section" style="margin-top:15px;">
                <h2>Calendar</h2>
                <div class="view-buttons"><button class="view-btn ${calendarViewMode === 'day' ? 'active' : ''}" onclick="setCalendarView('day')">Day</button></div>
                ${calendarContent}
            </div>
            <div class="section"><h2>All Orders</h2>
                <table class="admin-table"><thead><tr><th>Order #</th><th>Customer</th><th>Mode</th><th>Items</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>${orders.map(o=>`<tr><td style="font-size:10px">${o.orderNumber}</td><td style="font-size:10px">${o.customer}</td><td style="font-size:10px">${o.mode==='dinein'?'Dine In':'Take Out'}</td><td style="font-size:10px">${o.topping}<br>${o.rice}</td><td style="font-size:10px">₱${o.total}</td><td><select onchange="updateOrderStatus(${o.id},this.value)"><option value="pending" ${o.status==='pending'?'selected':''}>Pending</option><option value="completed" ${o.status==='completed'?'selected':''}>Completed</option></select></td><td><button class="delete-btn" onclick="deleteOrder(${o.id})">Del</button></td></tr>`).join('')}</tbody></table>
            </div>
        </div>
    `;
}

function renderLoginPage() {
    return `
        <div class="login-admin-container">
            <div class="login-background"></div>
            <div class="login-dashboard-right">
                <div class="login-box">
                    <div class="login-photo" style="width:80px;height:80px;background:#e8d5a3;border-radius:50%;margin:0 auto 20px;display:flex;align-items:center;justify-content:center;">
                        <span style="font-size:40px;">🍚</span>
                    </div>
                    <h1>PastilHub</h1>
                    <h2 style="margin-bottom:20px;">Admin Login</h2>
                    <form id="loginForm">
                        <input type="text" id="username" placeholder="Username" />
                        <input type="password" id="password" placeholder="Password" />
                        <div id="loginError" class="error" style="display:none;color:red;"></div>
                        <button type="submit">Login</button>
                    </form>
                    <button onclick="switchToCustomer()" style="margin-top:10px; background:#aa8c54">Back to Customer</button>
                </div>
            </div>
        </div>
    `;
}

// Make admin functions global
window.addTopping = addTopping;
window.editTopping = editTopping;
window.deleteTopping = deleteTopping;
window.addRice = addRice;
window.editRice = editRice;
window.deleteRice = deleteRice;
window.addCupSize = addCupSize;
window.editCupSize = editCupSize;
window.deleteCupSize = deleteCupSize;
window.addAddOn = addAddOn;
window.editAddOn = editAddOn;
window.deleteAddOn = deleteAddOn;
window.updateOrderStatus = updateOrderStatus;
window.deleteOrder = deleteOrder;