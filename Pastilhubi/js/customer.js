// ========== CUSTOMER STATE & FUNCTIONS ==========

let selectedToppingId = null;
let selectedRiceId = null;
let selectedCupSizeId = null;
let selectedAddOnIds = [];

function getSelectedTopping() { return menuData.toppings.find(t => t.id === selectedToppingId); }
function getSelectedRice() { return menuData.riceOptions.find(r => r.id === selectedRiceId); }
function getSelectedCupSize() { return menuData.cupSizes.find(c => c.id === selectedCupSizeId); }
function getSelectedAddOns() { return menuData.addOns.filter(a => selectedAddOnIds.includes(a.id)); }

function calculateTotal() {
    let total = 0;
    const topping = getSelectedTopping();
    const rice = getSelectedRice();
    const cup = getSelectedCupSize();
    const addOns = getSelectedAddOns();
    if (topping) total += topping.price;
    if (rice) total += rice.price;
    if (cup) total += cup.price;
    addOns.forEach(addon => total += addon.price);
    return total;
}

function proceedToSummary() {
    if (!selectedToppingId) { alert('Please select a pastil topping!'); return false; }
    if (!selectedRiceId) { alert('Please select a rice type!'); return false; }
    if (!selectedCupSizeId) { alert('Please select a cup size!'); return false; }
    showOrderSummary = true;
    render();
    return true;
}

function placeOrder() {
    let customerName = document.getElementById('customerNameSummary')?.value;
    if (!customerName) { alert('Please enter your name!'); return false; }
    
    const topping = getSelectedTopping();
    const rice = getSelectedRice();
    const cup = getSelectedCupSize();
    const addOns = getSelectedAddOns();
    
    const order = {
        id: Date.now(),
        orderNumber: 'ORD-' + Math.floor(Math.random() * 10000),
        customer: customerName,
        mode: orderMode,
        topping: topping.name,
        toppingPrice: topping.price,
        rice: rice.name,
        ricePrice: rice.price,
        cupSize: cup.name,
        cupPrice: cup.price,
        addOns: addOns.map(a => ({ name: a.name, price: a.price })),
        total: calculateTotal(),
        status: 'pending',
        time: new Date().toLocaleString(),
        timestamp: Date.now()
    };
    
    orders.unshift(order);
    saveOrders();
    
    alert(`ORDER PLACED!\n\nOrder #: ${order.orderNumber}\nCustomer: ${order.customer}\nTotal: ₱${order.total}\n\nThank you!`);
    
    selectedToppingId = null;
    selectedRiceId = null;
    selectedCupSizeId = null;
    selectedAddOnIds = [];
    showModeSelection = true;
    orderMode = null;
    showOrderSummary = false;
    render();
    return true;
}

function backToOrdering() { showOrderSummary = false; render(); }

// Selection functions
window.selectTopping = (id) => { selectedToppingId = selectedToppingId === id ? null : id; render(); };
window.selectRice = (id) => { selectedRiceId = selectedRiceId === id ? null : id; render(); };
window.selectCupSize = (id) => { selectedCupSizeId = selectedCupSizeId === id ? null : id; render(); };
window.toggleAddOn = (id) => {
    if (selectedAddOnIds.includes(id)) {
        selectedAddOnIds = selectedAddOnIds.filter(i => i !== id);
    } else {
        selectedAddOnIds.push(id);
    }
    render();
};

// Render Mode Selection
function renderModeSelection() {
    return `
        <div class="mode-selection">
            <h2>PastilHub</h2>
            <p>How would you like to order?</p>
            <div class="mode-buttons">
                <div class="mode-btn" onclick="selectMode('dinein')">
                    <span class="emoji">🍽️</span>
                    <h3>Dine In</h3>
                    <p>Enjoy your meal here</p>
                </div>
                <div class="mode-btn" onclick="selectMode('takeout')">
                    <span class="emoji">🛍️</span>
                    <h3>Take Out</h3>
                    <p>Order to go</p>
                </div>
            </div>
        </div>
    `;
}

window.selectMode = (mode) => { orderMode = mode; showModeSelection = false; render(); };

// Render Toppings Column
function renderToppingsColumn() {
    return menuData.toppings.map(topping => `
        <div class="menu-item ${selectedToppingId === topping.id ? 'selected' : ''}" onclick="selectTopping(${topping.id})">
            <img class="menu-item-img" src="${topping.image}" alt="${topping.name}" onerror="this.src='https://placehold.co/55x55/F5DEB3/8B4513?text=No+Img'">
            <div class="menu-item-info">
                <div class="menu-item-name">${topping.name}</div>
                <div class="menu-item-price">₱${topping.price}</div>
            </div>
            <input type="checkbox" class="menu-item-checkbox" ${selectedToppingId === topping.id ? 'checked' : ''} onclick="event.stopPropagation(); selectTopping(${topping.id})">
        </div>
    `).join('');
}

// Render Rice Column
function renderRiceColumn() {
    return menuData.riceOptions.map(rice => `
        <div class="menu-item ${selectedRiceId === rice.id ? 'selected' : ''}" onclick="selectRice(${rice.id})">
            <img class="menu-item-img" src="${rice.image}" alt="${rice.name}" onerror="this.src='https://placehold.co/55x55/F5DEB3/8B4513?text=No+Img'">
            <div class="menu-item-info">
                <div class="menu-item-name">${rice.name}</div>
                <div class="menu-item-price">₱${rice.price}</div>
            </div>
            <input type="checkbox" class="menu-item-checkbox" ${selectedRiceId === rice.id ? 'checked' : ''} onclick="event.stopPropagation(); selectRice(${rice.id})">
        </div>
    `).join('');
}

// Render Cup Column - TEXT ONLY, no emoji box
function renderCupColumn() {
    return menuData.cupSizes.map(cup => `
        <div class="menu-item ${selectedCupSizeId === cup.id ? 'selected' : ''}" onclick="selectCupSize(${cup.id})" style="justify-content: space-between;">
            <div class="menu-item-info" style="flex: none;">
                <div class="menu-item-name">${cup.name}</div>
                <div class="menu-item-price">₱${cup.price}</div>
            </div>
            <input type="checkbox" class="menu-item-checkbox" ${selectedCupSizeId === cup.id ? 'checked' : ''} onclick="event.stopPropagation(); selectCupSize(${cup.id})">
        </div>
    `).join('');
}

// Render Menu Table
function renderMenuTable() {
    return `
        <div class="menu-container">
            <table class="menu-table">
                <thead>
                    <tr><th>Pastil Topping</th><th>Rice</th><th>Cup Size</th></tr>
                </thead>
                <tbody>
                    <tr>
                        <td>${renderToppingsColumn()}</td>
                        <td>${renderRiceColumn()}</td>
                        <td>${renderCupColumn()}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

// Render Add-ons Section
function renderAddOnsSection() {
    return `
        <div class="addons-section">
            <div class="addons-title">Add-ons</div>
            <div class="addons-grid">
                ${menuData.addOns.map(addon => `
                    <div class="addon-item ${selectedAddOnIds.includes(addon.id) ? 'selected' : ''}" onclick="toggleAddOn(${addon.id})">
                        <img class="addon-img" src="${addon.image}" alt="${addon.name}" onerror="this.src='https://placehold.co/45x45/F5DEB3/8B4513?text=No'">
                        <div class="addon-info">
                            <span class="addon-name">${addon.name}</span>
                            <span class="addon-price">₱${addon.price}</span>
                        </div>
                        <input type="checkbox" class="addon-checkbox" ${selectedAddOnIds.includes(addon.id) ? 'checked' : ''} onclick="event.stopPropagation(); toggleAddOn(${addon.id})">
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Render Total Section
function renderTotalSection() {
    return `
        <div class="total-section">
            <span class="total-label">Total:</span>
            <span class="total-amount">₱${calculateTotal()}</span>
            <button class="ok-btn" onclick="proceedToSummary()">OK</button>
        </div>
    `;
}

// Render Ordering Page
function renderOrderingPage() {
    return renderMenuTable() + renderAddOnsSection() + renderTotalSection();
}

// Render Order Summary
function renderOrderSummary() {
    const topping = getSelectedTopping();
    const rice = getSelectedRice();
    const cup = getSelectedCupSize();
    const addOns = getSelectedAddOns();
    const total = calculateTotal();
    const addOnsTotal = addOns.reduce((s, a) => s + a.price, 0);
    
    return `
        <div class="order-summary-page">
            <h2 style="text-align:center; margin-bottom:20px;">Order Summary</h2>
            <p style="text-align:center; margin-bottom:15px;">${orderMode === 'dinein' ? 'Dine In' : 'Take Out'}</p>
            <input type="text" id="customerNameSummary" class="customer-input" placeholder="Enter your name" />
            <div class="order-items">
                <div class="order-item"><span>Pastil:</span><span><strong>${topping?.name}</strong> (+₱${topping?.price || 0})</span></div>
                <div class="order-item"><span>Rice:</span><span><strong>${rice?.name}</strong> (+₱${rice?.price || 0})</span></div>
                <div class="order-item"><span>Cup:</span><span><strong>${cup?.name}</strong> (+₱${cup?.price || 0})</span></div>
                ${addOns.length > 0 ? `<div class="order-item"><span>Add-ons:</span><span><strong>${addOns.map(a=>a.name).join(', ')}</strong> (+₱${addOnsTotal})</span></div>` : ''}
            </div>
            <div class="total-section" style="margin-top:15px;">
                <span class="total-label">TOTAL:</span>
                <span class="total-amount">₱${total}</span>
            </div>
            <button class="pay-btn" onclick="placeOrder()">Pay Now</button>
            <button class="pay-btn back-btn" onclick="backToOrdering()">Back to Menu</button>
        </div>
    `;
}

// Main Customer Render Function
function renderCustomer() {
    if (showModeSelection) return renderModeSelection();
    if (showOrderSummary) return renderOrderSummary();
    return renderOrderingPage();
}

// Make functions globally available
window.proceedToSummary = proceedToSummary;
window.placeOrder = placeOrder;
window.backToOrdering = backToOrdering;
window.calculateTotal = calculateTotal;