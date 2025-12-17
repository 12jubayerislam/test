// storage.js
export const Storage = {
    getItems() {
        return JSON.parse(localStorage.getItem('lostFoundItems') || '[]');
    },
    saveItems(items) {
        localStorage.setItem('lostFoundItems', JSON.stringify(items));
    },
    getUsers() {
        return JSON.parse(localStorage.getItem('lostFoundUsers') || '[]');
    },
    saveUsers(users) {
        localStorage.setItem('lostFoundUsers', JSON.stringify(users));
    },
    getCurrentUser() {
        return JSON.parse(localStorage.getItem('currentUser'));
    },
    setCurrentUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    },
    clearCurrentUser() {
        localStorage.removeItem('currentUser');
    }
};