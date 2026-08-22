# Short-Url
Best Free Domain/Emoji URL Shortener for iMonetizeIt Affiliate Network SmartLink and CPA

## 🚀 Features

### Core Features
- **Custom Domain Support**: Use your own domain like `xn--qeiqeiq9hq9h.rent-girls.online`
- **Custom URL Aliases**: Choose your own custom alias or get a random one
- **Affiliate Tracking**: Track performance with affiliate codes
- **Click Analytics**: Real-time click tracking and analytics
- **URL History**: View last 10 shortened URLs with click counts
- **Copy to Clipboard**: One-click copying of shortened URLs

### Advanced Features
- **Click History Reports**: Detailed tracking of all clicks
- **Geographic Analytics**: Country-wise click distribution
- **Browser/Platform Tracking**: Device and browser analytics
- **Real-time Dashboard**: Live statistics and charts
- **Export Options**: Export URL lists and analytics data

## 🛠️ Installation & Setup

### Option 1: GitHub Pages Deployment (FREE - No Hosting Required)

1. **Fork this repository** to your GitHub account
2. **Go to Repository Settings** → **Pages**
3. **Select Source**: `GitHub Actions`
4. **Save the settings**
5. **Wait a few minutes** for deployment to complete
6. **Access your URL shortener** at: `https://yourusername.github.io/Short-Url/`

### Option 2: AWS EC2 Deployment (Your Server - Full Control)

1. **Use your EC2 instance**: `i-0048d007e28e28e87081` (184.73.111.247)
2. **Follow detailed guide**: [AWS EC2 Deployment Guide](deploy-aws-ec2.md)
3. **Access at**: `http://184.73.111.247/` or custom domain

### Option 3: Local Testing

1. **Clone the repository**
   ```bash
   git clone https://github.com/imonetizeitbd/Short-Url.git
   cd Short-Url
   ```

2. **Open `index.html`** in your browser

**Choose based on your needs:**
- **GitHub Pages**: Free, simple, no maintenance
- **AWS EC2**: Full control, custom domains, SSL certificates
- **Both**: Use GitHub for development, AWS for production

## 📁 Project Structure

```
Short-Url/
├── index.html          # Main application interface
├── style.css           # Styling and themes with all features
├── script.js           # Complete frontend functionality
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

**No backend needed** - Uses browser localStorage for data persistence

## 🔧 Configuration

### Domain Configuration
Change your domain by clicking the "Change Domain" button in the header or setting environment variables:

```bash
# Local development
export BASE_DOMAIN="your-domain.com"
export PROTOCOL="https://"

# Or edit in the UI
Domain: your-domain.com
Protocol: HTTPS
```

### Database Configuration
The application uses SQLite by default. For production, you can configure different databases:

```python
# In server.py, modify the DB_FILE variable
DB_FILE = 'production_database.db'
```

## 📊 Analytics Features

### 1. Click Tracking
- Real-time click counters
- IP address tracking
- User agent detection
- Geographic location (country-level)
- Referrer tracking

### 2. Performance Reports
- Last 7 days click history
- Top performing URLs
- Click-through rates
- Peak traffic times

### 3. Affiliate Reports
- Affiliate code performance
- Conversion tracking
- Revenue attribution
- Campaign effectiveness

## 🎯 Usage Guide

### Step-by-Step Deployment on GitHub Pages

#### 1. **Fork the Repository**
   - Go to https://github.com/imonetizeitbd/Short-Url
   - Click "Fork" (top-right)
   - This creates your own copy

#### 2. **Enable GitHub Pages**
   - Go to your forked repository
   - Click "Settings"
   - Select "Pages" from left menu
   - Under "Source", select "GitHub Actions"
   - Save the settings

#### 3. **Wait for Deployment**
   - GitHub will automatically deploy
   - Check Actions tab → All workflows → Deploy to GitHub Pages
   - When finished, you'll get your URL:
     `https://yourusername.github.io/Short-Url/`

#### 4. **Change Your Domain**
   - Open the app: `https://yourusername.github.io/Short-Url/`
   - Click "Change Domain" button
   - Set your custom domain:
     - Domain: `xn--qeiqeiq9hq9h.rent-girls.online`
     - Protocol: `https://`
   - Click "Save Domain"

#### 5. **Start Shortening URLs**
   - Enter your long URL
   - Add custom alias (optional)
   - Add affiliate code (optional)
   - Click "Shorten URL"
   - Copy the shortened URL

### Example Usage
**Input:**
```
Original URL: https://imonetizeitbd.com/affiliate/program?ref=12345
Custom Alias: my-affiliate
Affiliate Code: IM12345
```

**Output:**
```
Short URL: https://xn--qeiqeiq9hq9h.rent-girls.online/#my-affiliate
GitHub Pages URL: https://yourusername.github.io/Short-Url/#my-affiliate
```

### Sharing Your Short URLs
1. **For your domain**: `https://xn--qeiqeiq9hq9h.rent-girls.online/#my-affiliate`
2. **For GitHub Pages**: `https://yourusername.github.io/Short-Url/#my-affiliate`

Both URLs work and track clicks automatically!

## 🔒 Privacy & Security

### Data Storage
- **Local Storage**: All data stays in your browser
- **No Server**: No data sent to external servers
- **User Privacy**: Complete privacy control
- **GDPR Compliant**: All data stays client-side

### Benefits of Client-Side Only
- No hosting costs
- Complete data ownership
- Instant deployment
- No server maintenance
- 100% free to use

## 🚨 Troubleshooting

### Common Issues & Solutions

#### 1. **Redirects Not Working**
```
Problem: Short URL doesn't redirect
Solution: Clear browser cache and localStorage
```

#### 2. **Data Lost After Clearing Browser**
```
Problem: URLs disappear after clearing cache
Solution: Data is stored in browser localStorage
       - Export URLs before clearing
       - Use multiple browsers/devices
```

#### 3. **Click Tracking Not Updating**
```
Problem: Click counts don't increase
Solution: Disable ad-blockers on your site
```

#### 4. **GitHub Pages Deployment Failed**
```
Problem: Site not showing after deployment
Solution: Check GitHub Actions logs
        - Ensure index.html exists
        - Check for syntax errors in JavaScript
```

#### 5. **Domain Not Working**
```
Problem: Custom domain not working
Solution: Use GitHub Pages URL temporarily
         https://yourusername.github.io/Short-Url/#alias
```

### Performance Features
- **Instant Loading**: No server requests needed
- **Offline Support**: Works without internet
- **Fast Analytics**: Real-time click tracking
- **Zero Maintenance**: No server to maintain
- **100% Free**: No hosting costs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Development Guidelines
- Follow existing code style
- Add comments for complex logic
- Update documentation
- Write tests for new features

## 📞 Support

For issues and support:
- Create an issue on GitHub
- Check existing issues
- Contact maintainers

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- iMonetizeIt Affiliate Network
- All contributors
- Open source community

---

**Made with ❤️ for the iMonetizeIt Affiliate Network**
