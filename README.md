# grail-site

The website for [grail](https://github.com/MPKoutsoukos/grail), at **https://grailnotebook.com**: the home page
(the grail method, its history, the app, downloads) and the privacy policy the apps link to. Static files only,
no build step, no cookies, no analytics and no third-party requests; published by GitHub Pages from `main`.

```
index.html           home page, terminal style: what, screenshots (android/desktop tabs), how it works, download, changelog, faq
site.js              the small interactive bits: typed prompt, tabs, full-size screenshots, your-OS hint, tmux-style status bar
privacy/index.html   privacy policy  ->  https://grailnotebook.com/privacy/
style.css            one stylesheet: the system's monospace font, xterm-256 colours
fonts/               Newsreader, only for the grail wordmark (the app icon's face), with its SIL Open Font License
shots/               screenshots of the desktop and Android apps (WebP)
icon.png, og.png     favicon and link preview
CNAME                the custom domain: grailnotebook.com
```

The download buttons point to the `releases/latest` pages of
[grail](https://github.com/MPKoutsoukos/grail/releases/latest) and
[grail-desktop](https://github.com/MPKoutsoukos/grail-desktop/releases/latest), so they never need updating.

## Hosting

GitHub Pages serves the site over HTTPS (enforced). The domain's DNS points at GitHub Pages: four `A` records
for the apex (`185.199.108.153` to `185.199.111.153`) and a `CNAME` for `www` to `mpkoutsoukos.github.io`.
Mail records for the domain are separate and unaffected.

## Changing the privacy policy

Edit `privacy/index.html`, give it a new effective date, and push: it's live within a minute. Keep the copy in
the grail repo (`docs/store/privacy.html`) the same.

## Licence

The site's text and images: © 2026 MPKoutsoukos. Newsreader keeps its own licence (SIL Open Font License, `fonts/Newsreader-OFL.txt`).
