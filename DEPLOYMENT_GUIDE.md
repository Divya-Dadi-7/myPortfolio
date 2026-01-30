# 🚀 Deployment Guide: Getting Your Portfolio Live at www.divyadadi.com

## Overview
This guide will help you deploy your portfolio website and make it accessible at www.divyadadi.com. We'll cover multiple hosting options from free to professional.

## 📋 Prerequisites
- Your website files (index.html, styles-clean.css, script.js, images folder)
- A domain name (divyadadi.com) - you'll need to purchase this
- Basic understanding of file uploads

## 🌐 Step 1: Domain Registration

### Purchase Your Domain
1. **Go to a domain registrar:**
   - **Namecheap** (recommended) - namecheap.com
   - **GoDaddy** - godaddy.com
   - **Google Domains** - domains.google.com
   - **Cloudflare** - cloudflare.com

2. **Search for "divyadadi.com"**
   - Check availability
   - Price typically ranges from $10-15/year

3. **Complete the purchase**
   - Add to cart and checkout
   - You'll receive domain management access

## 🏠 Step 2: Choose a Hosting Service

### Option A: GitHub Pages (FREE) ⭐ Recommended for Beginners
**Pros:** Free, easy setup, automatic HTTPS, good performance
**Cons:** Public repository required, limited server-side functionality

#### Setup Steps:
1. **Create GitHub Account** (if you don't have one)
   - Go to github.com
   - Sign up for free

2. **Create a New Repository**
   - Click "New repository"
   - Name it: `divyadadi-portfolio` or any name
   - Make it **Public**
   - Initialize with README

3. **Upload Your Files**
   - Click "Add file" → "Upload files"
   - Drag and drop all your files:
     - index.html
     - styles-clean.css
     - script.js
     - images/ folder (with all artwork)
   - Commit changes

4. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "Pages" section
   - Source: Deploy from a branch
   - Branch: main
   - Folder: / (root)
   - Save

5. **Your site will be live at:**
   `https://yourusername.github.io/divyadadi-portfolio`

### Option B: Netlify (FREE with Custom Domain) ⭐ Recommended
**Pros:** Free tier, custom domain, automatic deployments, excellent performance
**Cons:** Limited build minutes on free tier

#### Setup Steps:
1. **Go to netlify.com**
2. **Sign up** (can use GitHub account)
3. **Deploy your site:**
   - Option 1: Drag and drop your project folder
   - Option 2: Connect to GitHub repository
4. **Your site gets a random URL like:** `https://amazing-site-123.netlify.app`

### Option C: Vercel (FREE) 
**Pros:** Excellent performance, free custom domain, easy deployment
**Cons:** Primarily for developers

#### Setup Steps:
1. **Go to vercel.com**
2. **Sign up** with GitHub
3. **Import your repository**
4. **Deploy automatically**

### Option D: Traditional Web Hosting (PAID)
**Pros:** Full control, professional features, email hosting
**Cons:** Costs money ($3-10/month)

**Recommended Providers:**
- **Hostinger** - $1.99/month
- **Bluehost** - $3.95/month  
- **SiteGround** - $4.99/month
- **Namecheap Hosting** - $2.88/month

## 🔗 Step 3: Connect Your Custom Domain

### For GitHub Pages:
1. **In your repository settings:**
   - Go to Pages section
   - Custom domain: enter `divyadadi.com`
   - Save

2. **Configure DNS at your domain registrar:**
   ```
   Type: A Record
   Name: @
   Value: 185.199.108.153
   
   Type: A Record  
   Name: @
   Value: 185.199.109.153
   
   Type: A Record
   Name: @
   Value: 185.199.110.153
   
   Type: A Record
   Name: @
   Value: 185.199.111.153
   
   Type: CNAME
   Name: www
   Value: yourusername.github.io
   ```

### For Netlify:
1. **In Netlify dashboard:**
   - Go to Site settings
   - Domain management
   - Add custom domain: `divyadadi.com`

2. **Configure DNS:**
   ```
   Type: A Record
   Name: @
   Value: 75.2.60.5
   
   Type: CNAME
   Name: www
   Value: your-site-name.netlify.app
   ```

### For Vercel:
1. **In Vercel dashboard:**
   - Go to project settings
   - Domains
   - Add `divyadadi.com`

2. **Follow DNS instructions provided by Vercel**

### For Traditional Hosting:
1. **Upload files via FTP/File Manager**
2. **Point domain to hosting nameservers**
3. **Configure in hosting control panel**

## 📁 Step 4: Prepare Your Files for Upload

### File Structure:
```
your-website/
├── index.html
├── styles-clean.css
├── script.js
├── images/
│   ├── Acrylic art/
│   ├── pencil art/
│   ├── Crayons/
│   └── portrait/
└── README.md (optional)
```

### Important Notes:
- **Keep file names exactly as they are** (case-sensitive)
- **Ensure all image paths are correct** in your HTML
- **Test locally first** by opening index.html in browser

## ⚡ Step 5: Quick Deployment (Recommended Path)

### Fastest Method - Netlify:
1. **Go to netlify.com**
2. **Drag your project folder** to the deploy area
3. **Site is live instantly** with a temporary URL
4. **Add custom domain** `divyadadi.com` in settings
5. **Configure DNS** as shown above
6. **Wait 24-48 hours** for DNS propagation

## 🔧 Step 6: DNS Configuration Details

### At Your Domain Registrar:
1. **Login to your domain control panel**
2. **Find DNS Management/DNS Records**
3. **Add the records** as specified for your hosting choice
4. **Save changes**

### DNS Propagation:
- **Takes 24-48 hours** to fully propagate worldwide
- **Use tools to check:** whatsmydns.net
- **Your site will be accessible** at both:
  - `http://divyadadi.com`
  - `http://www.divyadadi.com`

## 🛡️ Step 7: Enable HTTPS (Security)

### Most hosting providers offer free SSL:
- **GitHub Pages:** Automatic
- **Netlify:** Automatic  
- **Vercel:** Automatic
- **Traditional hosts:** Usually available in control panel

## 📊 Step 8: Optional Enhancements

### Google Analytics:
```html
<!-- Add before closing </head> tag -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### SEO Meta Tags (add to <head>):
```html
<meta name="description" content="Divya Dadi - Data Engineer & Creative Artist Portfolio">
<meta name="keywords" content="data engineer, machine learning, artist, portfolio">
<meta property="og:title" content="Divya Dadi - Portfolio">
<meta property="og:description" content="Data Engineer & Creative Artist">
<meta property="og:image" content="https://divyadadi.com/images/profile.jpg">
```

## 🎯 Recommended Quick Start

**For immediate deployment:**
1. **Buy domain** from Namecheap ($12/year)
2. **Deploy to Netlify** (free)
3. **Connect domain** in Netlify settings
4. **Configure DNS** at Namecheap
5. **Wait 24-48 hours** for propagation

**Total cost:** ~$12/year
**Time to live:** ~1 hour setup + 24-48 hours DNS propagation

## 🆘 Troubleshooting

### Common Issues:
- **Site not loading:** Check DNS propagation
- **Images not showing:** Verify file paths and case sensitivity
- **CSS not loading:** Check file path in HTML
- **Domain not working:** Wait for DNS propagation (up to 48 hours)

### Support Resources:
- **Netlify Docs:** docs.netlify.com
- **GitHub Pages Docs:** docs.github.com/pages
- **DNS Checker:** whatsmydns.net

## 📞 Need Help?
If you encounter any issues during deployment, the hosting provider's support team can help with DNS configuration and technical setup.

Your portfolio will be live at **www.divyadadi.com** once DNS propagates! 🎉