/* ============================================================
   Short-Url — Modern Client-Side URL Shortener
   Features: shorten, custom alias, affiliate code, click tracking,
   QR codes, search, JSON export, dark/light theme, redirect page.
   ============================================================ */

class UrlShortener {
    constructor() {
        this.baseDomain = localStorage.getItem('baseDomain') || 'xn--qeiqeiq9hq9h.rent-girls.online/';
        this.protocol = localStorage.getItem('protocol') || 'https://';
        this.urls = JSON.parse(localStorage.getItem('shortUrls')) || [];
        this.totalClicks = parseInt(localStorage.getItem('totalClicks')) || 0;
        this.urlClicks = JSON.parse(localStorage.getItem('urlClicks')) || {};
        this.searchQuery = '';

        // Redirect mode must run before UI init
        if (this.handleRedirect()) return;

        this.init();
    }

    /* ---------- init ---------- */
    init() {
        this.initTheme();
        this.setupEventListeners();
        this.renderAll();
    }

    renderAll() {
        this.loadHistory();
        this.updateStats();
        this.generateTopUrls();
        document.getElementById('currentDomain').textContent = `${this.protocol}${this.baseDomain}/`;
    }

    /* ---------- theme ---------- */
    initTheme() {
        const saved = localStorage.getItem('theme') || 'dark';
        document.documentElement.dataset.theme = saved;
        this.updateThemeIcon(saved);
    }

    toggleTheme() {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        localStorage.setItem('theme', next);
        this.updateThemeIcon(next);
    }

    updateThemeIcon(theme) {
        const icon = document.querySelector('#themeToggleBtn i');
        if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    /* ---------- events ---------- */
    setupEventListeners() {
        const on = (id, ev, fn) => document.getElementById(id)?.addEventListener(ev, fn);

        on('shortenBtn', 'click', () => this.shortenUrl());
        on('clearBtn', 'click', () => this.clearFields());
        on('copyBtn', 'click', () => this.copyShortUrl());
        on('qrBtn', 'click', () => this.toggleQr());
        on('themeToggleBtn', 'click', () => this.toggleTheme());
        on('exportBtn', 'click', () => this.exportData());

        on('changeDomainBtn', 'click', () => this.showDomainModal());
        on('closeModalBtn', 'click', () => this.hideDomainModal());
        on('cancelDomainBtn', 'click', () => this.hideDomainModal());
        on('saveDomainBtn', 'click', () => this.saveDomain());

        // Collapsible advanced options
        on('optionsToggle', 'click', () => {
            document.getElementById('optionsToggle').classList.toggle('open');
            document.getElementById('advancedOptions').classList.toggle('open');
        });

        // Live search
        on('searchInput', 'input', (e) => {
            this.searchQuery = e.target.value.toLowerCase().trim();
            this.loadHistory();
        });

        // Enter key submits
        ['originalUrl', 'customAlias', 'affiliateCode'].forEach(id => {
            on(id, 'keypress', (e) => { if (e.key === 'Enter') this.shortenUrl(); });
        });

        // Close modal on backdrop click / Escape
        document.getElementById('domainModal')?.addEventListener('click', (e) => {
            if (e.target.id === 'domainModal') this.hideDomainModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.hideDomainModal();
        });
    }

    /* ---------- helpers ---------- */
    generateRandomAlias(length = 6) {
        const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
        return Array.from(crypto.getRandomValues(new Uint32Array(length)),
            n => chars[n % chars.length]).join('');
    }

    isValidUrl(url) {
        try {
            const u = new URL(url);
            return u.protocol === 'http:' || u.protocol === 'https:';
        } catch { return false; }
    }

    escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, c => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[c]));
    }

    truncateUrl(url, maxLength) {
        return url.length <= maxLength ? url : url.substring(0, maxLength) + '…';
    }

    formatDate(dateString, short = false) {
        const date = new Date(dateString);
        return short ? date.toLocaleDateString() : date.toLocaleString();
    }

    /* ---------- shorten ---------- */
    shortenUrl() {
        const originalUrl = document.getElementById('originalUrl').value.trim();
        let customAlias = document.getElementById('customAlias').value.trim();
        const affiliateCode = document.getElementById('affiliateCode').value.trim();
        const enableTracking = document.getElementById('enableTracking').checked;

        if (!originalUrl) return this.showToast('Please enter a URL to shorten', 'error');
        if (!this.isValidUrl(originalUrl)) {
            return this.showToast('Please enter a valid URL (include http:// or https://)', 'error');
        }

        if (!customAlias) {
            do { customAlias = this.generateRandomAlias(); }
            while (this.urls.some(u => u.alias === customAlias));
        } else {
            if (!/^[a-zA-Z0-9-_]{1,50}$/.test(customAlias)) {
                return this.showToast('Alias: only letters, numbers, hyphens & underscores (max 50)', 'error');
            }
            if (this.urls.some(u => u.alias === customAlias)) {
                return this.showToast('This alias is already taken. Please choose another one.', 'error');
            }
        }

        const shortUrl = {
            id: Date.now().toString(),
            originalUrl,
            alias: customAlias,
            affiliateCode: affiliateCode || null,
            shortUrl: `${this.protocol}${this.baseDomain}/#${customAlias}`,
            clicks: 0,
            created: new Date().toISOString(),
            trackingEnabled: enableTracking
        };

        this.urlClicks[customAlias] = this.urlClicks[customAlias] || 0;
        this.urls.unshift(shortUrl);
        this.saveToStorage();

        this.displayResult(shortUrl);
        this.renderAll();
        this.showToast('URL shortened successfully! 🎉', 'success');
    }

    displayResult(urlData) {
        document.getElementById('shortUrlResult').textContent = urlData.shortUrl;
        document.getElementById('clickCount').textContent = urlData.clicks;
        document.getElementById('createdDate').textContent = this.formatDate(urlData.created);
        document.getElementById('openBtn').href = urlData.shortUrl;
        document.getElementById('qrWrap').classList.add('hidden');

        const section = document.getElementById('resultSection');
        section.classList.remove('hidden');
        section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    /* ---------- QR ---------- */
    toggleQr() {
        const wrap = document.getElementById('qrWrap');
        if (wrap.classList.contains('hidden')) {
            const url = document.getElementById('shortUrlResult').textContent;
            document.getElementById('qrImage').src =
                `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;
            wrap.classList.remove('hidden');
        } else {
            wrap.classList.add('hidden');
        }
    }

    /* ---------- history ---------- */
    loadHistory() {
        const tbody = document.getElementById('urlHistoryBody');
        const noHistoryMessage = document.getElementById('noHistoryMessage');

        let list = this.urls;
        if (this.searchQuery) {
            list = list.filter(u =>
                u.alias.toLowerCase().includes(this.searchQuery) ||
                u.originalUrl.toLowerCase().includes(this.searchQuery) ||
                (u.affiliateCode || '').toLowerCase().includes(this.searchQuery)
            );
        }

        if (list.length === 0) {
            tbody.innerHTML = '';
            noHistoryMessage.classList.remove('hidden');
            noHistoryMessage.querySelector('p').textContent = this.searchQuery
                ? 'No links match your search.'
                : 'No URLs shortened yet. Start by shortening your first URL above!';
            return;
        }
        noHistoryMessage.classList.add('hidden');

        tbody.innerHTML = list.slice(0, 15).map(url => `
            <tr>
                <td>
                    <div class="short-url-cell">
                        <code title="${this.escapeHtml(url.shortUrl)}">${this.escapeHtml(url.shortUrl)}</code>
                        <button class="btn-icon" onclick="shortener.copyToClipboard('${this.escapeHtml(url.shortUrl)}')" title="Copy">
                            <i class="far fa-copy"></i>
                        </button>
                    </div>
                </td>
                <td>
                    <div class="original-url-cell" title="${this.escapeHtml(url.originalUrl)}">
                        ${this.escapeHtml(this.truncateUrl(url.originalUrl, 45))}
                        ${url.affiliateCode ? `<span class="affiliate-badge">${this.escapeHtml(url.affiliateCode)}</span>` : ''}
                    </div>
                </td>
                <td>
                    <div class="click-cell">
                        <i class="fas fa-mouse-pointer"></i>
                        <strong>${this.urlClicks[url.alias] || 0}</strong>
                    </div>
                </td>
                <td>${this.formatDate(url.created, true)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-icon" onclick="shortener.viewDetails('${url.id}')" title="Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn-icon" onclick="shortener.showQrFor('${url.id}')" title="QR code">
                            <i class="fas fa-qrcode"></i>
                        </button>
                        <button class="btn-icon danger" onclick="shortener.deleteUrl('${url.id}')" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    showQrFor(urlId) {
        const urlData = this.urls.find(u => u.id === urlId);
        if (!urlData) return;
        this.displayResult(urlData);
        document.getElementById('qrImage').src =
            `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(urlData.shortUrl)}`;
        document.getElementById('qrWrap').classList.remove('hidden');
        document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
    }

    /* ---------- clipboard ---------- */
    copyToClipboard(text) {
        navigator.clipboard.writeText(text)
            .then(() => this.showToast('Copied to clipboard!', 'success'))
            .catch(() => this.showToast('Failed to copy to clipboard', 'error'));
    }

    copyShortUrl() {
        this.copyToClipboard(document.getElementById('shortUrlResult').textContent);
    }

    /* ---------- export ---------- */
    exportData() {
        if (this.urls.length === 0) return this.showToast('Nothing to export yet', 'info');
        const data = {
            exportedAt: new Date().toISOString(),
            domain: `${this.protocol}${this.baseDomain}`,
            totalClicks: this.totalClicks,
            urls: this.urls.map(u => ({ ...u, clicks: this.urlClicks[u.alias] || 0 }))
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `short-urls-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(a.href);
        this.showToast('Exported as JSON!', 'success');
    }

    /* ---------- redirect (short link opened) ---------- */
    handleRedirect() {
        const hash = decodeURIComponent(window.location.hash.substring(1));
        if (!hash) return false;
        const urlData = this.urls.find(u => u.alias === hash);
        if (!urlData) return false;

        this.urlClicks[hash] = (this.urlClicks[hash] || 0) + 1;
        urlData.clicks = this.urlClicks[hash];
        this.totalClicks++;
        this.saveToStorage();

        const safeUrl = this.escapeHtml(urlData.originalUrl);
        document.body.innerHTML = `
            <div class="bg-glow bg-glow-1"></div>
            <div class="bg-glow bg-glow-2"></div>
            <div class="redirect-message">
                <div class="redirect-content">
                    <div class="redirect-header">
                        <i class="fas fa-link"></i>
                        <h2>Redirecting to<br><small>${this.escapeHtml(this.truncateUrl(urlData.originalUrl, 60))}</small></h2>
                    </div>
                    <div class="spinner-circle"></div>
                    <div class="redirect-progress"><div class="progress-bar"></div></div>
                    <div class="redirect-stats">
                        <p><i class="fas fa-mouse-pointer"></i> Clicks: <strong>${urlData.clicks}</strong></p>
                        <p><i class="fas fa-clock"></i> Redirecting in <strong id="countdown">3</strong>s…</p>
                    </div>
                    <a href="${safeUrl}" class="direct-link"><i class="fas fa-arrow-right"></i> Go now</a>
                    <div class="redirect-footer">
                        <p>Short-Url by <strong>Monir Hasan</strong> · iMonetizeIt Affiliate Network</p>
                    </div>
                </div>
            </div>`;

        let countdown = 3;
        const el = document.getElementById('countdown');
        const timer = setInterval(() => {
            countdown--;
            if (el) el.textContent = countdown;
            if (countdown <= 0) {
                clearInterval(timer);
                window.location.href = urlData.originalUrl;
            }
        }, 1000);
        return true;
    }

    /* ---------- domain modal ---------- */
    showDomainModal() {
        document.getElementById('domainModal').classList.remove('hidden');
        document.getElementById('domainInput').value = this.baseDomain;
        document.getElementById('protocolSelect').value = this.protocol;
    }

    hideDomainModal() {
        document.getElementById('domainModal')?.classList.add('hidden');
    }

    saveDomain() {
        const newDomain = document.getElementById('domainInput').value.trim().replace(/^https?:\/\//, '').replace(/\/+$/, '');
        const newProtocol = document.getElementById('protocolSelect').value;
        if (!newDomain) return this.showToast('Please enter a domain', 'error');

        this.baseDomain = newDomain;
        this.protocol = newProtocol;
        localStorage.setItem('baseDomain', newDomain);
        localStorage.setItem('protocol', newProtocol);

        this.urls.forEach(u => { u.shortUrl = `${this.protocol}${this.baseDomain}/#${u.alias}`; });
        this.saveToStorage();
        this.renderAll();
        this.hideDomainModal();
        this.showToast('Domain updated successfully!', 'success');
    }

    /* ---------- storage & stats ---------- */
    saveToStorage() {
        localStorage.setItem('shortUrls', JSON.stringify(this.urls));
        localStorage.setItem('totalClicks', String(this.totalClicks));
        localStorage.setItem('urlClicks', JSON.stringify(this.urlClicks));
    }

    updateStats() {
        const totalUrls = this.urls.length;
        const avg = totalUrls ? (this.totalClicks / totalUrls).toFixed(1) : 0;
        const top = Math.max(0, ...this.urls.map(u => this.urlClicks[u.alias] || 0));

        const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
        set('totalUrls', totalUrls);
        set('totalClicks', this.totalClicks);
        set('totalUrlsStat', totalUrls);
        set('totalClicksStat', this.totalClicks);
        set('avgClicksStat', avg);
        set('topClicksStat', top);
    }

    generateTopUrls() {
        const container = document.getElementById('topUrlsList');
        const sorted = [...this.urls].sort((a, b) =>
            (this.urlClicks[b.alias] || 0) - (this.urlClicks[a.alias] || 0)
        ).slice(0, 5);

        if (sorted.length === 0) {
            container.innerHTML = `
                <div class="no-data-small">
                    <i class="fas fa-chart-bar"></i>
                    <p>No clicks tracked yet</p>
                </div>`;
            return;
        }

        const maxClicks = Math.max(1, this.urlClicks[sorted[0].alias] || 0);
        container.innerHTML = sorted.map((url, i) => {
            const clicks = this.urlClicks[url.alias] || 0;
            return `
            <div class="top-url-item">
                <div class="top-url-rank">${i + 1}</div>
                <div class="top-url-info">
                    <div class="top-url-alias">/${this.escapeHtml(url.alias)}</div>
                    <div class="top-url-original">${this.escapeHtml(this.truncateUrl(url.originalUrl, 45))}</div>
                </div>
                <div class="top-url-bar"><div class="top-url-bar-fill" style="width:${(clicks / maxClicks) * 100}%"></div></div>
                <div class="top-url-clicks"><i class="fas fa-mouse-pointer"></i>${clicks}</div>
            </div>`;
        }).join('');
    }

    /* ---------- actions ---------- */
    viewDetails(urlId) {
        const u = this.urls.find(x => x.id === urlId);
        if (!u) return;
        alert(`URL Details

Original URL: ${u.originalUrl}
Short URL: ${u.shortUrl}
Alias: ${u.alias}
Affiliate Code: ${u.affiliateCode || 'None'}
Created: ${this.formatDate(u.created)}
Total Clicks: ${this.urlClicks[u.alias] || 0}
Tracking: ${u.trackingEnabled ? 'Enabled' : 'Disabled'}`);
    }

    deleteUrl(urlId) {
        if (!confirm('Are you sure you want to delete this URL?')) return;
        const index = this.urls.findIndex(u => u.id === urlId);
        if (index === -1) return;
        const [deleted] = this.urls.splice(index, 1);
        this.totalClicks = Math.max(0, this.totalClicks - (this.urlClicks[deleted.alias] || 0));
        delete this.urlClicks[deleted.alias];
        this.saveToStorage();
        this.renderAll();
        this.showToast('URL deleted', 'success');
    }

    clearFields() {
        ['originalUrl', 'customAlias', 'affiliateCode'].forEach(id => {
            document.getElementById(id).value = '';
        });
        document.getElementById('resultSection').classList.add('hidden');
        this.showToast('Fields cleared', 'info');
    }

    /* ---------- toast ---------- */
    showToast(message, type = 'info') {
        document.querySelector('.toast')?.remove();
        const icons = { success: 'fa-circle-check', error: 'fa-circle-exclamation', info: 'fa-circle-info' };
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `<i class="fas ${icons[type]}"></i><span>${this.escapeHtml(message)}</span>`;
        document.body.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 350);
        }, 3000);
    }
}

const shortener = new UrlShortener();
window.shortener = shortener;
