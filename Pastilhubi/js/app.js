// ========== APP STATE & MAIN RENDER ==========

let currentPage = 'customer';
let isAdminLoggedIn = false;
let showModeSelection = true;
let orderMode = null;
let showOrderSummary = false;

function render() {
    const appDiv = document.getElementById('app');
    
    // Show login page if admin page is selected but not logged in
    if (currentPage === 'admin' && !isAdminLoggedIn) {
        appDiv.innerHTML = renderLoginPage();
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const username = document.getElementById('username').value;
                const password = document.getElementById('password').value;
                if (username === ADMIN_USER.username && password === ADMIN_USER.password) {
                    isAdminLoggedIn = true;
                    render();
                } else {
                    document.getElementById('loginError').textContent = 'Invalid credentials!';
                    document.getElementById('loginError').style.display = 'block';
                }
            });
        }
        return;
    }
    
    // Main app with navigation
    appDiv.innerHTML = `
        <div class="nav-bar">
            <h1>PastilHub</h1>
            <div class="nav-links">
                <button id="customerBtn" class="${currentPage === 'customer' ? 'active' : ''}">Customer</button>
                <button id="adminBtn" class="${currentPage === 'admin' ? 'active' : ''}">Admin</button>
                ${currentPage === 'admin' && isAdminLoggedIn ? '<button id="logoutAdminBtn" class="logout-nav-btn">Logout</button>' : ''}
            </div>
        </div>
        ${currentPage === 'customer' ? renderCustomer() : renderAdminPanel()}
    `;
    
    // Add event listeners
    document.getElementById('customerBtn')?.addEventListener('click', () => { 
        currentPage = 'customer'; 
        render(); 
    });
    
    document.getElementById('adminBtn')?.addEventListener('click', () => { 
        currentPage = 'admin'; 
        render(); 
    });
    
    document.getElementById('logoutAdminBtn')?.addEventListener('click', () => { 
        isAdminLoggedIn = false; 
        currentPage = 'customer'; 
        render(); 
    });
}

window.switchToCustomer = () => { 
    currentPage = 'customer'; 
    showModeSelection = true; 
    orderMode = null; 
    showOrderSummary = false; 
    render(); 
};

// Start the app
render();