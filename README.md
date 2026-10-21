# Introductory Hydrology — DRAFT (not for distribution)

Static HTML site (no build step needed). Every page carries a "DRAFT — NOT FOR DISTRIBUTION" banner,
watermark and footer, and is behind a simple client-side password gate.

## Publish on GitHub Pages
1. Create a repository and push the contents of this folder to the `main` branch.
2. Repo **Settings → Pages → Build and deployment**: Source "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://<user>.github.io/<repo>/`.

## Change the password
    python3 set_password.py "new password"
then commit and push `assets/gate.js`.

## Limits of the password
The gate runs in the visitor's browser. It stops casual visitors, but anyone who can read the repository
(if it is public) or view the page source can read the chapters. For actual privacy use a private repository
(GitHub Pages from private repos needs a paid plan) or another host with real access control.
