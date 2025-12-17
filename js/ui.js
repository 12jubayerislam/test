// ui.js এ renderItems ফাংশনের ভিতরে card HTML অংশটি এভাবে আপডেট করুন

export const UI = {
    renderItems(items, containerId) {
        const container = document.getElementById(containerId);
        container.innerHTML = items.length === 0 
            ? '<p class="text-muted">কোনো আইটেম পাওয়া যায়নি।</p>'
            : items.map(item => `
                <div class="col-md-4 mb-4">
                    <div class="card h-100">
                        ${item.image ? `<img src="${item.image}" class="card-img-top" alt="Item">` : ''}
                        <div class="card-body">
                            <h5 class="card-title text-${item.type === 'lost' ? 'danger' : 'success'}">
                                ${item.type === 'lost' ? 'হারিয়েছে' : 'পাওয়া গেছে'}: ${item.description}
                            </h5>
                            <p class="card-text">
                                <strong>ক্যাটাগরি:</strong> ${item.category}<br>
                                <strong>স্থান:</strong> ${item.location}<br>
                                <strong>তারিখ:</strong> ${item.date}<br>
                                ${item.phone ? `<strong>মোবাইল:</strong> ${item.phone}<br>` : ''}
                                ${item.email ? `<strong>ইমেইল:</strong> ${item.email}` : ''}
                            </p>
                        </div>
                    </div>
                </div>
            `).join('');
    }
};