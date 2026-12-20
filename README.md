# Muhammad Waqas Kashif | Personal Portfolio

**Student ID:** FA24-BSCS-0305 · **Course:** Operating Systems Lab (open-ended project)

Responsive portfolio built with **React + Vite + Tailwind**, containerised with **Docker (nginx)** and deployed with **GitHub Pages**.

- Live site: https://TODO-username.github.io/TODO-repo/
- Repository: https://github.com/TODO-username/TODO-repo

## Run with Docker

```bash
docker build -t portfolio .
docker run -d --name portfolio -p 8080:80 portfolio
# open http://localhost:8080
```

## Run in development

```bash
npm install
npm run dev
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

## Edit content

- Contact details: `src/profile.js`
- Sections: `src/components/*.jsx`
- Profile picture: replace `src/assets/character.png` (transparent PNG works best)

## Credits

Layout and visual design based on the portfolio by Abdelrahman Hesham
(https://github.com/AbdoHesham/portfolio), used with his permission. All content is my own.
