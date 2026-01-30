# Quick Deployment Guide

## Option 1: GitHub Pages (Recommended for beginners)

1. **Create a GitHub account** if you don't have one
2. **Create a new repository** named `your-username.github.io`
3. **Upload your files** to the repository
4. **Enable GitHub Pages** in repository settings
5. **Your site will be live** at `https://your-username.github.io`

### Step-by-step GitHub Pages:
```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial portfolio website"

# Add GitHub remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/yourusername.github.io.git

# Push to GitHub
git push -u origin main
```

## Option 2: Netlify (Recommended for features)

1. **Go to** [netlify.com](https://netlify.com)
2. **Sign up** with GitHub account
3. **Drag and drop** your project folder to Netlify
4. **Get instant live URL** (like `amazing-site-123.netlify.app`)
5. **Optional**: Connect custom domain

### Netlify Benefits:
- ✅ Free HTTPS
- ✅ Form handling
- ✅ Automatic deployments
- ✅ Custom domains
- ✅ Fast CDN

## Option 3: Vercel

1. **Go to** [vercel.com](https://vercel.com)
2. **Sign up** with GitHub
3. **Import your repository**
4. **Deploy automatically**

## Custom Domain Setup

### After deployment, to use your own domain:

1. **Buy a domain** from:
   - Namecheap
   - GoDaddy
   - Google Domains
   - Cloudflare

2. **Configure DNS**:
   - For Netlify: Add CNAME record pointing to your Netlify URL
   - For GitHub Pages: Add CNAME record pointing to `yourusername.github.io`

3. **Enable HTTPS** (usually automatic)

## Before Deployment Checklist

- [ ] Replace all placeholder content with your real information
- [ ] Add your actual profile photo
- [ ] Update project descriptions and links
- [ ] Add your real contact information
- [ ] Test on mobile devices
- [ ] Optimize images for web
- [ ] Check all links work
- [ ] Proofread all content

## After Deployment

1. **Test your live site** on different devices
2. **Set up Google Analytics** for visitor tracking
3. **Submit to Google Search Console** for SEO
4. **Share your portfolio** on social media and LinkedIn
5. **Update regularly** with new projects and artwork

## Quick Commands

```bash
# To test locally (if you have Python installed)
python -m http.server 8000
# Then visit http://localhost:8000

# Or with Node.js
npx serve .
# Then visit http://localhost:3000
```

## Need Help?

- Check the main README.md for detailed customization guide
- GitHub Pages documentation: https://pages.github.com/
- Netlify documentation: https://docs.netlify.com/
- Vercel documentation: https://vercel.com/docs