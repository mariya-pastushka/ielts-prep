# English lessons

Elementary is the homepage. Its “Уроки на досках” link opens Sunday Studio at `boards/index.html`. Board lessons and MNU Listening & Writing are bundled as static pages and audio files; no ChatGPT sign-in is required on GitHub Pages.

## Local preview

```powershell
cd elementary
npm install
npm run dev
```

For a production preview use `npm run build` followed by `npm run preview`. The build copies the current board materials from `autumn-lesson-studio/dist` automatically. Do not edit the generated `elementary/public/boards` copy.

## GitHub Pages

The workflow `.github/workflows/deploy-pages.yml` builds both sites and publishes `elementary/dist` on pushes to `main`. In repository Settings → Pages, the publishing source must be **GitHub Actions**.

Expected project URLs after successful deployment:

- Elementary: https://mariya-pastushka.github.io/ielts-prep/
- Boards: https://mariya-pastushka.github.io/ielts-prep/boards/
- MNU Listening & Writing: https://mariya-pastushka.github.io/ielts-prep/boards/mnu.html
