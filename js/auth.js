// auth.js
import { Storage } from './storage.js';

export const Auth = {
    currentUser: Storage.getCurrentUser(),

    login(username, password) {
        const users = Storage.getUsers();
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            this.currentUser = { username };
            Storage.setCurrentUser(this.currentUser);
            return true;
        }
        return false;
    },

    register(username, password) {
        const users = Storage.getUsers();
        if (users.find(u => u.username === username)) return false;
        users.push({ username, password });
        Storage.saveUsers(users);
        return true;
    },

    logout() {
        this.currentUser = null;
        Storage.clearCurrentUser();
    },

    isLoggedIn() {
        return this.currentUser !== null;
    },

    getUsername() {
        return this.currentUser?.username || '';
    }
};