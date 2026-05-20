// ========== MENU DATA ==========
// Using working placeholder images

let menuData = {
    toppings: [
        { id: 1, name: "Chicken Pastil", price: 0, image: "https://via.placeholder.com/400x300/F5DEB3/8B4513?text=Chicken" },
        { id: 2, name: "Beef Pastil", price: 10, image: "https://via.placeholder.com/400x300/F5DEB3/8B4513?text=Beef" },
        { id: 3, name: "Pork Pastil", price: 5, image: "https://via.placeholder.com/400x300/F5DEB3/8B4513?text=Pork" }
    ],
    riceOptions: [
        { id: 1, name: "White Rice", price: 0, image: "https://via.placeholder.com/400x300/F5DEB3/8B4513?text=White+Rice" },
        { id: 2, name: "Jasmine Rice", price: 10, image: "https://via.placeholder.com/400x300/F5DEB3/8B4513?text=Jasmine+Rice" },
        { id: 3, name: "Brown Rice", price: 15, image: "https://via.placeholder.com/400x300/F5DEB3/8B4513?text=Brown+Rice" }
    ],
    cupSizes: [
        { id: 1, name: "Small Cup", price: 0 },
        { id: 2, name: "Medium Cup", price: 15 },
        { id: 3, name: "Large Cup", price: 25 }
    ],
    addOns: [
        { id: 1, name: "Lime", price: 5, image: "https://via.placeholder.com/400x300/F5DEB3/8B4513?text=Lime" },
        { id: 2, name: "Mayonnaise", price: 10, image: "https://via.placeholder.com/400x300/F5DEB3/8B4513?text=Mayo" },
        { id: 3, name: "Tuyo Sauce", price: 8, image: "https://via.placeholder.com/400x300/F5DEB3/8B4513?text=Tuyo" },
        { id: 4, name: "Chili Oil", price: 7, image: "https://via.placeholder.com/400x300/F5DEB3/8B4513?text=Chili" },
        { id: 5, name: "Boiled Egg", price: 15, image: "https://via.placeholder.com/400x300/F5DEB3/8B4513?text=Egg" },
        { id: 6, name: "Fried Egg", price: 20, image: "https://via.placeholder.com/400x300/F5DEB3/8B4513?text=Fried+Egg" },
        { id: 7, name: "Toasted Garlic", price: 10, image: "https://via.placeholder.com/400x300/F5DEB3/8B4513?text=Garlic" }
    ]
};

let orders = JSON.parse(localStorage.getItem('pastilhub_orders')) || [];
const ADMIN_USER = { username: "admin", password: "admin123" };

const savedMenu = localStorage.getItem('pastilhub_menu');
if (savedMenu) {
    const parsed = JSON.parse(savedMenu);
    menuData = parsed;
    saveMenu();
} else {
    saveMenu();
}

function saveMenu() { 
    localStorage.setItem('pastilhub_menu', JSON.stringify(menuData)); 
}

function saveOrders() { 
    localStorage.setItem('pastilhub_orders', JSON.stringify(orders)); 
}