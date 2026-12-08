# Kido Works

Marketing site for Kido Works. Tagline: Brightness from day one. The name is 輝度, brightness. The company is registered as KIDO WORKS (Pty) Ltd.

The public site is [https://kido.works](https://kido.works). The Afrikaans version is at [https://kido.works/af/](https://kido.works/af/).

Static HTML, CSS, and JavaScript. It deploys to GitHub Pages with no build step.

The contact address used throughout the site is `hello@kido.works`. The contact button opens that address in the visitor's mail app. Change the address in `index.html` if the inbox is different.

## Deploy to GitHub Pages

1. Push this repository to GitHub, on the `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to `main`. The workflow in `.github/workflows/pages.yml` publishes the site.
5. Under **Settings → Pages → Custom domain**, set `kido.works`. The `CNAME` file in this repo already records that domain.

Point the domain at GitHub Pages:

- An `A` record for `kido.works` to GitHub’s Pages addresses: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
- A `CNAME` record for `www` to `<owner>.github.io`.

To publish from a branch instead of Actions, set Pages to deploy from the `main` branch and the `/ (root)` folder. The `.nojekyll` file keeps Jekyll from rewriting the site.

## Local preview

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`.
