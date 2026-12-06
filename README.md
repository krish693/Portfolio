# Krish Rauniyar | Portfolio

Personal portfolio website built with plain HTML, CSS and JavaScript (no build step).

## Run locally
Open `index.html` in a browser, or use the **Live Server** extension in VS Code
(right-click `index.html` -> "Open with Live Server").

## Project structure
```
index.html                      page markup
css/style.css                   all styles
js/main.js                      interactions, project pages, contact form
assets/photo.jpg                profile photo
assets/Krish_Rauniyar_Resume.pdf   file behind the "Download CV" button
```

## Contact form (EmailJS)
The form is configured at the top of `js/main.js` in the `EJ` object
(public key, service ID, template ID). The auto-reply is the template linked
to the main template inside the EmailJS dashboard.
After the site is live, add your domain in EmailJS under Account -> Security
so only your site can use the key.

## Deploy
Any static host works (Vercel, Netlify, Render Static Site, GitHub Pages).
No build command is needed and the publish directory is the project root.
