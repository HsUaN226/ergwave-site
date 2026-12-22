# Ergwave website

One page, without a build step: `index.html`, `style.css` and the pictures in `img/`. GitHub Pages serves it from the `main` branch, so a push is all it takes to update it.

The app itself is downloaded from this repository's Releases. Each release holds the APK under the name `ergwave.apk`, so the button on the page always gets the newest one. The version number next to it, in `index.html` and `get-started.html`, is changed by hand with each release.

Bugs in the app: please open an issue.

After changing `style.css`, change the `?v=` behind it in both pages too. Otherwise browsers may show the new page with the old style for up to ten minutes.

`CNAME` holds the address, `ergwave.com`. GitHub Pages needs it there; the domain itself points to GitHub in its DNS settings at Cloudflare.

The same goes for `try.js`: change the `?v=` behind it in `index.html` after changing it.
