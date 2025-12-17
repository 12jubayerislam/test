// notification.js
export const NotificationManager = {
    show(message, duration = 5000) {
        const alert = document.getElementById('notifications');
        alert.textContent = message;
        alert.style.display = 'block';
        setTimeout(() => alert.style.display = 'none', duration);
    },

    browserNotify(title, body) {
        if (Notification.permission === 'granted') {
            new Notification(title, { body });
        } else if (Notification.permission !== 'denied') {
            Notification.requestPermission().then(perm => {
                if (perm === 'granted') new Notification(title, { body });
            });
        }
    }
};