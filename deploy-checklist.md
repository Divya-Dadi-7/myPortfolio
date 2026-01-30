# 🚀 Quick Deployment Checklist for www.divyadadi.com

## ✅ Pre-Deployment Checklist

### 1. File Verification
- [ ] `index.html` - Main website file
- [ ] `styles-clean.css` - Styling file  
- [ ] `script.js` - JavaScript functionality
- [ ] `images/` folder with all artwork:
  - [ ] `images/Acrylic art/` folder
  - [ ] `images/pencil art/` folder  
  - [ ] `images/Crayons/` folder
  - [ ] `images/portrait/` folder

### 2. Test Locally
- [ ] Open `index.html` in browser
- [ ] Check all sections load properly
- [ ] Verify all images display correctly
- [ ] Test navigation menu
- [ ] Test arts gallery scrolling
- [ ] Check mobile responsiveness (resize browser)

### 3. Domain Purchase
- [ ] Buy `divyadadi.com` from registrar (Namecheap recommended)
- [ ] Save domain login credentials
- [ ] Access DNS management panel

## 🎯 Recommended Deployment Path (Easiest)

### Step 1: Netlify Deployment (5 minutes)
1. **Go to:** [netlify.com](https://netlify.com)
2. **Sign up** for free account
3. **Drag and drop** your entire project folder to Netlify
4. **Your site is live!** (with temporary URL like `amazing-site-123.netlify.app`)

### Step 2: Connect Custom Domain (2 minutes)
1. **In Netlify dashboard:**
   - Go to "Site settings"
   - Click "Domain management"  
   - Click "Add custom domain"
   - Enter: `divyadadi.com`
   - Click "Verify"

### Step 3: Configure DNS (5 minutes)
1. **Go to your domain registrar** (where you bought divyadadi.com)
2. **Find "DNS Management" or "DNS Records"**
3. **Add these records:**
   ```
   Type: A
   Name: @
   Value: 75.2.60.5
   TTL: Auto
   
   Type: CNAME  
   Name: www
   Value: your-site-name.netlify.app
   TTL: Auto
   ```
4. **Save changes**

### Step 4: Wait for DNS Propagation (24-48 hours)
- Your site will be accessible at `www.divyadadi.com`
- Check progress at: [whatsmydns.net](https://whatsmydns.net)

## 💰 Cost Breakdown
- **Domain:** ~$12/year (divyadadi.com)
- **Hosting:** FREE (Netlify)
- **SSL Certificate:** FREE (automatic)
- **Total:** $12/year

## 🔧 Alternative: GitHub Pages (Also Free)

### If you prefer GitHub:
1. **Create GitHub account** at [github.com](https://github.com)
2. **Create new repository** named `divyadadi-portfolio`
3. **Upload all your files** to the repository
4. **Enable GitHub Pages** in repository settings
5. **Add custom domain** `divyadadi.com` in Pages settings
6. **Configure DNS** with GitHub's IP addresses (see full guide)

## 📱 Mobile Testing
Before going live, test on mobile:
- **Chrome DevTools:** Press F12 → Toggle device toolbar
- **Test different screen sizes:** iPhone, iPad, Android
- **Check touch interactions:** Navigation menu, arts gallery

## 🎨 Final Touches (Optional)
- [ ] Add Google Analytics tracking code
- [ ] Add favicon (website icon)
- [ ] Optimize images for faster loading
- [ ] Add meta descriptions for SEO

## 🆘 Quick Troubleshooting
- **Images not loading?** Check file paths are exactly correct (case-sensitive)
- **CSS not working?** Verify `styles-clean.css` path in HTML
- **Domain not working?** Wait 24-48 hours for DNS propagation
- **Mobile issues?** Test responsive design in browser dev tools

## 📞 Support
- **Netlify Support:** [docs.netlify.com](https://docs.netlify.com)
- **Domain Help:** Contact your registrar's support
- **DNS Checker:** [whatsmydns.net](https://whatsmydns.net)

---

**🎉 Once complete, your portfolio will be live at www.divyadadi.com!**

**Estimated total time:** 15 minutes setup + 24-48 hours DNS propagation