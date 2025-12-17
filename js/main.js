// main.js
import { Storage } from './storage.js';
import { Auth } from './auth.js';
import { UI } from './ui.js';
import { NotificationManager } from './notification.js';

let items = Storage.getItems();

// UI Elements
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));

// Update UI based on login status
function updateAuthUI() {
    if (Auth.isLoggedIn()) {
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'block';
    } else {
        loginBtn.style.display = 'block';
        logoutBtn.style.display = 'none';
    }
}

// Login/Logout
loginBtn.addEventListener('click', () => loginModal.show());
logoutBtn.addEventListener('click', () => {
    Auth.logout();
    updateAuthUI();
    NotificationManager.show('সফলভাবে লগআউট হয়েছে।');
});

document.getElementById('loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    if (Auth.login(username, password)) {
        loginModal.hide();
        updateAuthUI();
        NotificationManager.show(`স্বাগতম, ${username}!`);
    } else {
        alert('ভুল ইউজারনেম বা পাসওয়ার্ড');
    }
});

document.getElementById('registerBtn').addEventListener('click', () => {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    if (username && password) {
        if (Auth.register(username, password)) {
            alert('রেজিস্ট্রেশন সফল! এখন লগইন করুন।');
        } else {
            alert('এই ইউজারনেম ইতিমধ্যে ব্যবহৃত হয়েছে।');
        }
    }
});

// Post Item
document.getElementById('postForm').addEventListener('submit', e => {
    e.preventDefault();
    if (!Auth.isLoggedIn()) {
        alert('পোস্ট করতে প্রথমে লগইন করুন।');
        loginModal.show();
        return;
    }

    const type = document.getElementById('itemType').value;
    const description = document.getElementById('itemDescription').value.trim();
    const category = document.getElementById('itemCategory').value;
    const location = document.getElementById('itemLocation').value.trim();
    const phone = document.getElementById('contactPhone').value.trim();     // নতুন
    const email = document.getElementById('contactEmail').value.trim();     // নতুন
    const date = new Date().toISOString().split('T')[0];

    const fileInput = document.getElementById('itemImage');
    if (fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = ev => {
            saveItem({ type, description, category, location, phone, email, date, image: ev.target.result });
        };
        reader.readAsDataURL(fileInput.files[0]);
    } else {
        saveItem({ type, description, category, location, phone, email, date, image: null });
    }

    function saveItem(item) {
        items.push(item);
        Storage.saveItems(items);
        NotificationManager.show(`নতুন ${item.type === 'lost' ? 'হারানো' : 'পাওয়া'} আইটেম পোস্ট হয়েছে!`);
        NotificationManager.browserNotify('নতুন পোস্ট', item.description);
        e.target.reset();
    }
});

// Load by Date
document.getElementById('loadDateItems').addEventListener('click', () => {
    const date = document.getElementById('datePicker').value;
    if (!date) return alert('তারিখ নির্বাচন করুন');
    const filtered = items.filter(i => i.date === date);
    UI.renderItems(filtered, 'dailyItems');
});

// Search
document.getElementById('searchBtn').addEventListener('click', () => {
    const query = document.getElementById('searchQuery').value.toLowerCase().trim();
    if (!query) return;
    const filtered = items.filter(i => 
        i.description.toLowerCase().includes(query) ||
        i.category.toLowerCase().includes(query) ||
        i.location.toLowerCase().includes(query)
    );
    UI.renderItems(filtered, 'searchResults');
});

// Initial UI update
updateAuthUI();