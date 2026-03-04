# Deployment Guide for Valentine's Website

## Quick Start (Recommended: Render Static Site)

### Option 1: Static Site Deployment (Easiest & Free) ⭐
1. Go to [Render.com](https://render.com)
2. Click "New" → "Static Site"
3. Connect your GitHub repository
4. Set Build Command: (leave empty or use `echo "No build"`)
5. Set Publish Directory: `.` (current directory)
6. Click "Deploy"
7. Website live at `https://yourapp.onrender.com`

**Pros:**
- No Python/Flask backend needed
- Instant deployments
- Perfect for static content
- Free tier is generous

---

### Option 2: Web Service Deployment (More Control)
1. Go to [Render.com](https://render.com)
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Environment:** Python
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
5. Click "Deploy"

**Pros:**
- Can add backend features later
- Better control over runtime

**Cons:**
- Uses a compute instance (limited free tier)

---

## Pre-Deployment Checklist

- [ ] All files in project root directory:
  - index.html
  - script.js
  - styles.css
  - config.js
  - theme.js
  - app.py
  - Procfile
  - requirements.txt
  - render.yaml (optional)
  - music1/ folder with song.mp3 and scratch.mp3

- [ ] Push to GitHub:
  ```bash
  git init
  git add .
  git commit -m "Initial commit: Valentine website"
  git push origin main
  ```

- [ ] Test locally first:
  ```bash
  # Option 1: Using Flask
  python app.py
  # Then visit http://localhost:5000
  
  # Option 2: Using Python HTTP Server
  python -m http.server 8000
  # Then visit http://localhost:8000
  ```

---

## File Structure

```
valentine-website-2025-main/
├── index.html              # Main HTML document
├── script.js               # All interactive logic (990 lines)
├── styles.css              # All styling & animations (1613 lines)
├── config.js               # Configuration & text content
├── theme.js                # Theme variables (if used)
├── app.py                  # Flask server (required for Web Service option)
├── Procfile                # Render startup command
├── requirements.txt        # Python dependencies
├── render.yaml             # Render configuration (optional)
├── DEPLOYMENT.md           # This file
└── music1/
    ├── song.mp3            # Background music
    └── scratch.mp3         # Pen scratch sound
```

---

## Environment Variables (Optional)

If using Web Service option, you can set:

| Variable | Value | Purpose |
|----------|-------|---------|
| `FLASK_ENV` | `production` | Production mode |
| `PYTHON_VERSION` | `3.11` | Python version |

---

## Troubleshooting

### Music Won't Play
- **Cause:** Browser autoplay restrictions
- **Solution:** Music plays after user clicks → don't worry, this is normal!

### JavaScript Errors in Console
- **Cause:** Browser security restrictions on local files
- **Solution:** Always serve via HTTP (using app.py or Python HTTP server)

### Quiz Not Working
- **Cause:** script.js not loading
- **Check:** Look in browser DevTools → Network tab → verify script.js loads

### Compatibility Percentage Doesn't Show
- **Cause:** CSS or animation issues
- **Solution:** Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)

---

## After Deployment

1. Test on Render's live URL:
   - Go through entire quiz flow
   - Click "Read Letter Aloud" (TTS)
   - Verify music plays after first click

2. Share with your special someone! 💕

---

## Support

If you encounter issues:
1. Check Render deployment logs at `https://dashboard.render.com`
2. Verify all files uploaded (use Render's files viewer)
3. Clear browser cache and reload
4. Test in different browser (Chrome, Firefox, Safari)

---

## Advanced: Custom Domain

Once deployed on Render:
1. Go to Service Settings
2. Add Custom Domain
3. Update DNS records with Render's values
4. Wait 24 hours for propagation

---

## Cost

- **Static Site (Recommended):** FREE forever
- **Web Service:** FREE tier allows limited compute hours

> Static Site is the perfect choice for this website!
