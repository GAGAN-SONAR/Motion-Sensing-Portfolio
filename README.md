# Gagan G Sonar Portfolio

A responsive, static personal portfolio built with HTML5, CSS3, Bootstrap 5, Bootstrap Icons and vanilla JavaScript.

## Run locally

Open `index.html` directly, or serve the folder with any static server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Structure

- `index.html` — content and semantic page structure
- `assets/css/style.css` — design system and responsive styles
- `assets/js/script.js` — navigation, theme, form and general interactions
- `assets/js/motion.js` — pointer, touch and motion interactions
- `assets/js/animations.js` — reveal animations
- `assets/images/` — optional images
- `assets/resume/` — downloadable resume PDF

## Updating content

Verified personal details are written directly in `index.html`. GitHub and profile media are intentionally omitted until supplied.

To add a GitHub profile, add it to the hero and footer markup. For projects, replace the project status card in `index.html` with verified project cards and only add confirmed links and screenshots.

## Resume

Place the actual resume PDF at `assets/resume/Gagan-G-Sonar-Resume.pdf`. The Download Resume button will work once that file exists.

## Profile photo

Optional. Place a real photo at `assets/images/profile.jpg`, then integrate it into the central visual. Do not use the monogram or abstract visual as a fabricated profile photo.

## Contact form

The form validates input and prepares a `mailto:` message. Static hosting cannot securely send email by itself. For serverless delivery, connect the form to a form service or Netlify Forms.

## Deployment

### GitHub Pages

Push the folder to a GitHub repository, open Settings → Pages, and choose the branch and root folder.

### Netlify

Drag and drop the folder in Netlify Drop or connect the repository and deploy with the publish directory set to `/`.
