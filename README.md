# MUI Portfolio Template

One-page React + MUI portfolio template with Framer Motion animations.

Quick start (PowerShell on Windows):

```powershell
cd C:\Users\user\Desktop\Protofolio\webdev-portfolio
npm install
npm run dev
```

Open http://localhost:5173

Files:
- `src/components` - UI components (Header, About, Skills, Experience, Education)
- `src/theme.js` - MUI theme
- `index.html`, `src/main.jsx`, `src/App.jsx` - app entry

Contact form (Formspree)
- The contact form in `src/components/Contact.jsx` is configured to POST to a Formspree endpoint. Replace the placeholder URL `https://formspree.io/f/your-form-id` with your Formspree form URL.
- To test the form locally, you can submit and watch the Snackbar feedback. For production use, make sure your form endpoint is set and Formspree is configured.

Background video
- The template attempts to load a background video at `src/assets/bg.mp4` for the Hero component. Add an MP4 file at that path to enable the video background. If you don't want a video, you can remove the `<video>` tag in `src/components/Hero.jsx` and the gradient overlay will be used instead.


