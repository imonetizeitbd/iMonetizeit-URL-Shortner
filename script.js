// URL Shortener Application - Client Side Only
class UrlShortener {
    constructor() {
        this.baseDomain = 'xn--qeiqeiq9hq9h.rent-girls.online';
        this.protocol = 'https://';
        this.urls = JSON.parse(localStorage.getItem('shortUrls')) || [];
        this.totalClicks = parseInt(localStorage.getItem('totalClicks')) || 0;
        
        // Initialize URL click tracking
        this.urlClicks = JSON.parse(localStorage.getItem('urlClicks')) || {};
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadHistory();
        this.updateStats();
        this.updateClickCounts();
        this.initCharts();
    }

    setupEventListeners() {
        // Shorten button
        document.getElementById('shortenBtn').addEventListener('click', () => this.shortenUrl());
        
        // Clear button
        document.getElementById('clearBtn').addEventListener('click', () => this.clearFields());
        
        // Copy button
        document.getElementById('copyBtn').addEventListener('click', () => this.copyShortUrl());
        
        // Domain configuration
        document.getElementById('changeDomainBtn').addEventListener('click', () => this.showDomainModal());
        document.getElementById('closeModalBtn').addEventListener('click', () => this.hideDomainModal());
        document.getElementById('cancelDomainBtn').addEventListener('click', () => this.hideDomainModal());
        document.getElementById('saveDomainBtn').addEventListener('click', () => this.saveDomain());
        
        // Enter key support
        document.getElementById('originalUrl').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.shortenUrl();
        });
        
        document.getElementById('customAlias').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.shortenUrl();
        });
        
        // Handle URL clicks tracking
        this.trackUrlClicks();
    }

    generateRandomAlias(length = 6) {
        const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch (_) {
            return false;
        }
    }

    shortenUrl() {
        const originalUrl = document.getElementById('originalUrl').value.trim();
        let customAlias = document.getElementById('customAlias').value.trim();
        const affiliateCode = document.getElementById('affiliateCode').value.trim();
        const enableTracking = document.getElementById('enableTracking').checked;
        
        // Validation
        if (!originalUrl) {
            this.showToast('Please enter a URL to shorten', 'error');
            return;
        }
        
        if (!this.isValidUrl(originalUrl)) {
            this.showToast('Please enter a valid URL (include http:// or https://)', 'error');
            return;
        }
        
        // Generate or use custom alias
        if (!customAlias) {
            customAlias = this.generateRandomAlias();
            // Ensure alias is unique
            while (this.urls.find(url => url.alias === customAlias)) {
                customAlias = this.generateRandomAlias();
            }
        } else {
            // Validate custom alias
            if (!/^[a-zA-Z0-9-_]+$/.test(customAlias)) {
                this.showToast('Custom alias can only contain letters, numbers, hyphens, and underscores', 'error');
                return;
            }
            
            // Check if alias already exists
            if (this.urls.find(url => url.alias === customAlias)) {
                this.showToast('This alias is already taken. Please choose another one.', 'error');
                return;
            }
        }
        
        // Create short URL object
        const shortUrl = {
            id: Date.now().toString(),
            originalUrl: originalUrl,
            alias: customAlias,
            affiliateCode: affiliateCode || null,
            shortUrl: `${this.protocol}${this.baseDomain}/#${customAlias}`,
            githubPagesUrl: `https://yourusername.github.io/Short-Url/#${customAlias}`,
            clicks: 0,
            created: new Date().toISOString(),
            trackingEnabled: enableTracking
        };
        
        // Add click tracking
        if (!this.urlClicks[customAlias]) {
            this.urlClicks[customAlias] = 0;
        }
        
        // Add to storage
        this.urls.unshift(shortUrl);
        this.saveToStorage();
        
        // Update UI
        this.displayResult(shortUrl);
        this.loadHistory();
        this.updateStats();
        
        this.showToast('URL shortened successfully!', 'success');
    }

    displayResult(urlData) {
        document.getElementById('shortUrlResult').textContent = urlData.shortUrl;
        document.getElementById('clickCount').textContent = urlData.clicks;
        document.getElementById('createdDate').textContent = this.formatDate(urlData.created);
        
        // Update domain display
        document.getElementById('currentDomain').textContent = `${this.protocol}${this.baseDomain}/`;
        
        // Show result section
        document.getElementById('resultSection').classList.remove('hidden');
        
        // Scroll to result
        document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
    }

    loadHistory() {
        const tbody = document.getElementById('urlHistoryBody');
        const noHistoryMessage = document.getElementById('noHistoryMessage');
        
        if (this.urls.length === 0) {
            tbody.innerHTML = '';
            noHistoryMessage.classList.remove('hidden');
            return;
        }
        
        noHistoryMessage.classList.add('hidden');
        
        // Show only last 10 URLs
        const recentUrls = this.urls.slice(0, 10);
        
        tbody.innerHTML = recentUrls.map(url => `
            <tr>
                <td>
                    <div class="short-url-cell">
                        <code title="${url.githubPagesUrl || url.shortUrl}">${url.shortUrl}</code>
                        <div class="url-tooltip">GitHub Pages URL: ${url.githubPagesUrl || url.shortUrl}</div>
                        <button class="btn-small btn-copy" onclick="shortener.copyToClipboard('${url.githubPagesUrl || url.shortUrl}')">
                            <i class="far fa-copy"></i>
                        </button>
                    </div>
                </td>
                <td>
                    <div class="original-url-cell">
                        <span title="${url.originalUrl}">${this.truncateUrl(url.originalUrl, 40)}</span>
                        ${url.affiliateCode ? `<span class="affiliate-badge">${url.affiliateCode}</span>` : ''}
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
                        <button class="btn-action btn-view" onclick="shortener.viewDetails('${url.id}')" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn-action btn-delete" onclick="shortener.deleteUrl('${url.id}')" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    formatDate(dateString, short = false) {
        const date = new Date(dateString);
        if (short) {
            return date.toLocaleDateString();
        }
        return date.toLocaleString();
    }

    truncateUrl(url, maxLength) {
        if (url.length <= maxLength) return url;
        return url.substring(0, maxLength) + '...';
    }

    copyToClipboard(text) {
        navigator.clipboard.writeText(text)
            .then(() => this.showToast('Copied to clipboard!', 'success'))
            .catch(err => {
                console.error('Failed to copy:', err);
                this.showToast('Failed to copy to clipboard', 'error');
            });
    }

    copyShortUrl() {
        const shortUrl = document.getElementById('shortUrlResult').textContent;
        this.copyToClipboard(shortUrl);
    }

    trackUrlClicks() {
        // Check if we're accessing a shortened URL
        const hash = window.location.hash.substring(1); // Remove the #
        if (hash) {
            // Find the URL with this alias
            const urlData = this.urls.find(url => url.alias === hash);
            if (urlData) {
                // Increment click count
                this.urlClicks[hash] = (this.urlClicks[hash] || 0) + 1;
                urlData.clicks = this.urlClicks[hash];
                this.totalClicks++;
                
                this.saveToStorage();
                
                // Redirect to original URL after 1 second delay
                setTimeout(() => {
                    window.location.href = urlData.originalUrl;
                }, 1000);
                
                // Show redirect message with creator details
                document.body.innerHTML = `
                    <div class="redirect-message">
                        <div class="redirect-content">
                            <div class="redirect-header">
                                <i class="fas fa-link"></i>
                                <h2>Redirecting to ${this.truncateUrl(urlData.originalUrl, 50)}</h2>
                            </div>
                            
                            <div class="redirect-animation">
                                <div class="loading-spinner">
                                    <div class="spinner-circle"></div>
                                    <div class="spinner-text">Processing...</div>
                                </div>
                                <div class="redirect-progress">
                                    <div class="progress-bar"></div>
                                </div>
                            </div>
                            
                            <div class="redirect-stats">
                                <p><i class="fas fa-mouse-pointer"></i> Clicks tracked: <strong>${urlData.clicks}</strong></p>
                                <p><i class="fas fa-clock"></i> Redirecting in <strong id="countdown">3</strong> seconds...</p>
                            </div>
                            
                            <div class="creator-details">
                                <div class="creator-header">
                                    <i class="fas fa-user"></i>
                                    <h3>Creator Details</h3>
                                </div>
                                <div class="creator-info">
                                    <div class="creator-profile">
                                        <div class="creator-name">Monir Hasan</div>
                                        <div class="creator-title">Sales Manager & Affiliate Specialist</div>
                                        <div class="creator-company">
                                            <i class="fas fa-building"></i> iMonetizeIt Limited - Hong Kong
                                        </div>
                                    </div>
                                    <div class="creator-links">
                                        <a href="https://monirimonetizeit.com/about.php" target="_blank" class="creator-link">
                                            <i class="fas fa-info-circle"></i> About Monir Hasan
                                        </a>
                                        <a href="https://imonetizeitbd.github.io/" target="_blank" class="creator-link">
                                            <i class="fab fa-github"></i> GitHub Profile
                                        </a>
                                        <a href="https://www.linkedin.com/in/imonetizeitbd/" target="_blank" class="creator-link">
                                            <i class="fab fa-linkedin"></i> LinkedIn
                                        </a>
                                    </div>
                                </div>
                                <div class="creator-quote">
                                    <i class="fas fa-quote-left"></i>
                                    <p>"Success is built through consistency, continuous learning, strong relationships, and the ability to adapt to change."</p>
                                    <p class="quote-author">— Monir Hasan</p>
                                </div>
                            </div>
                            
                            <div class="imonetizeit-features">
                                <div class="features-header">
                                    <i class="fas fa-star"></i>
                                    <h3>iMonetizeIt Features</h3>
                                </div>
                                <div class="features-list">
                                    <div class="feature-item">
                                        <i class="fas fa-chart-line"></i>
                                        <span>SmartLink Technology</span>
                                    </div>
                                    <div class="feature-item">
                                        <i class="fas fa-bullseye"></i>
                                        <span>CPA Marketing</span>
                                    </div>
                                    <div class="feature-item">
                                        <i class="fas fa-globe"></i>
                                        <span>Global Traffic</span>
                                    </div>
                                    <div class="feature-item">
                                        <i class="fas fa-shield-alt"></i>
                                        <span>Traffic Verification</span>
                                    </div>
                                    <div class="feature-item">
                                        <i class="fas fa-money-bill-wave"></i>
                                        <span>High Payouts</span>
                                    </div>
                                    <div class="feature-item">
                                        <i class="fas fa-headset"></i>
                                        <span>24/7 Support</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="redirect-footer">
                                <p>iMonetizeIt: Premium CPA & SmartLink Affiliate Network since 2018</p>
                                <p>If redirect doesn't work, <a href="${urlData.originalUrl}" class="direct-link">click here</a></p>
                            </div>
                        </div>
                    </div>
                `;
                
                // Start countdown
                let countdown = 3;
                const countdownElement = document.getElementById('countdown');
                const countdownInterval = setInterval(() => {
                    countdown--;
                    if (countdownElement) countdownElement.textContent = countdown;
                    if (countdown <= 0) {
                        clearInterval(countdownInterval);
                        window.location.href = urlData.originalUrl;
                    }
                }, 1000);
                
                return;
            }
        }
    }

    updateClickCounts() {
        // Update click counts in UI
        this.urls.forEach(url => {
            url.clicks = this.urlClicks[url.alias] || 0;
        });
        this.saveToStorage();
    }

    clearFields() {
        document.getElementById('originalUrl').value = '';
        document.getElementById('customAlias').value = '';
        document.getElementById('affiliateCode').value = '';
        document.getElementById('resultSection').classList.add('hidden');
        this.showToast('Fields cleared', 'info');
    }

    showDomainModal() {
        document.getElementById('domainModal').classList.remove('hidden');
        document.getElementById('domainInput').value = this.baseDomain;
        document.getElementById('protocolSelect').value = this.protocol;
    }

    hideDomainModal() {
        document.getElementById('domainModal').classList.add('hidden');
    }

    saveDomain() {
        const newDomain = document.getElementById('domainInput').value.trim();
        const newProtocol = document.getElementById('protocolSelect').value;
        
        if (!newDomain) {
            this.showToast('Please enter a domain', 'error');
            return;
        }
        
        this.baseDomain = newDomain;
        this.protocol = newProtocol;
        
        // Update all existing URLs
        this.urls.forEach(url => {
            url.shortUrl = `${this.protocol}${this.baseDomain}/${url.alias}`;
        });
        
        this.saveToStorage();
        
        // Update UI
        document.getElementById('currentDomain').textContent = `${this.protocol}${this.baseDomain}/`;
        this.loadHistory();
        this.hideDomainModal();
        
        this.showToast('Domain updated successfully!', 'success');
    }

    saveToStorage() {
        localStorage.setItem('shortUrls', JSON.stringify(this.urls));
        localStorage.setItem('totalClicks', this.totalClicks.toString());
        localStorage.setItem('urlClicks', JSON.stringify(this.urlClicks));
    }

    updateStats() {
        document.getElementById('totalUrls').textContent = this.urls.length;
        document.getElementById('totalClicks').textContent = this.totalClicks;
    }

    initCharts() {
        this.generateTopUrls();
        this.updateQuickStats();
    }

    generateTopUrls() {
        const topUrlsContainer = document.getElementById('topUrlsList');
        
        // Sort URLs by clicks (descending)
        const sortedUrls = [...this.urls].sort((a, b) => {
            const clicksA = this.urlClicks[a.alias] || 0;
            const clicksB = this.urlClicks[b.alias] || 0;
            return clicksB - clicksA;
        });
        
        // Take top 5
        const top5Urls = sortedUrls.slice(0, 5);
        
        if (top5Urls.length === 0) {
            topUrlsContainer.innerHTML = `
                <div class="no-data-small">
                    <i class="fas fa-chart-bar"></i>
                    <p>No clicks tracked yet</p>
                </div>
            `;
            return;
        }
        
        topUrlsContainer.innerHTML = top5Urls.map(url => `
            <div class="top-url-item">
                <div class="top-url-info">
                    <div class="top-url-alias">${url.alias}</div>
                    <div class="top-url-original">${this.truncateUrl(url.originalUrl, 30)}</div>
                </div>
                <div class="top-url-clicks">
                    <i class="fas fa-mouse-pointer"></i>
                    <strong>${this.urlClicks[url.alias] || 0}</strong>
                </div>
            </div>
        `).join('');
    }

    updateQuickStats() {
        const totalUrls = this.urls.length;
        const totalClicks = this.totalClicks;
        const avgClicks = totalUrls > 0 ? (totalClicks / totalUrls).toFixed(1) : 0;
        
        document.getElementById('totalUrlsStat').textContent = totalUrls;
        document.getElementById('totalClicksStat').textContent = totalClicks;
        document.getElementById('avgClicksStat').textContent = avgClicks;
    }

    viewDetails(urlId) {
        const urlData = this.urls.find(url => url.id === urlId);
        if (!urlData) return;
        
        const details = `
            Original URL: ${urlData.originalUrl}
            Short URL: ${urlData.shortUrl}
            Alias: ${urlData.alias}
            Affiliate Code: ${urlData.affiliateCode || 'None'}
            Created: ${this.formatDate(urlData.created)}
            Total Clicks: ${urlData.clicks}
            Tracking: ${urlData.trackingEnabled ? 'Enabled' : 'Disabled'}
        `;
        
        alert(`URL Details:\n\n${details}`);
    }

    showAnalytics(urlId) {
        const urlData = this.urls.find(url => url.id === urlId);
        if (!urlData) return;
        
        this.showToast(`Showing analytics for ${urlData.alias}`, 'info');
        // In a real app, this would show detailed analytics modal
    }

    deleteUrl(urlId) {
        if (!confirm('Are you sure you want to delete this URL?')) return;
        
        const index = this.urls.findIndex(url => url.id === urlId);
        if (index !== -1) {
            const deletedUrl = this.urls[index];
            this.totalClicks -= deletedUrl.clicks;
            this.urls.splice(index, 1);
            this.saveToStorage();
            this.loadHistory();
            this.updateStats();
            this.showToast('URL deleted successfully', 'success');
        }
    }

    showToast(message, type = 'info') {
        // Remove existing toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) existingToast.remove();
        
        // Create new toast
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(toast);
        
        // Show toast
        setTimeout(() => toast.classList.add('show'), 10);
        
        // Hide toast after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// Initialize the application
const shortener = new UrlShortener();

// Make shortener available globally for inline onclick handlers
window.shortener = shortener;