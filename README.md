# ACC Institute website: how to update and publish

Plain HTML, CSS and JavaScript. No build step: open `index.html` in a browser to view it.

```
acc-website/
  index.html      all page content
  css/style.css   design (brand colours at the top)
  js/main.js      menu, gallery, form, settings
  images/         put your photos here
```

## 1. Photos and logo

Your logo and posters are already in `images/` (resized so the site loads fast).

- `logo.png`, `favicon.png`, `apple-touch-icon.png`: the ACC logo
- `hero-1.jpg` … `hero-4.jpg`: the rotating posters at the top of the page
- `computer-class.jpg`, `c-*.jpg`: computer course posters
- `japanese.jpg`, `korean.jpg`, `english.jpg`, `tuition.jpg`: section posters
- `gallery/`: each gallery poster has a small `thumb-` version and a full-size version

To change a poster, save the new image with the same file name (around 900 px wide is plenty).
To add a gallery poster, put both versions in `images/gallery/` and copy one `g-item` line in `index.html`
(the `data-cat` value decides which filter button shows it: computer, japanese, korean, english or tuition).

## 2. Two settings in `js/main.js`

```js
facebookUrl: "",   // paste your Facebook page link, e.g. "https://www.facebook.com/yourpage"
formEndpoint: ""   // optional, see below
```

**Enquiry form:** a static site cannot send email by itself. Make a free account at
formspree.io (or similar), create a form, and paste the URL it gives you into `formEndpoint`.
Enquiries then arrive in your email. If left empty, the form thanks the visitor and asks them to call 071-533263.

## 3. Edit text

Open `index.html` in any text editor (VS Code or Notepad). Places worth editing are marked
with `<!-- EDIT -->` or `<!-- PHOTO -->` comments, e.g. the exact list of computer courses.
Course details and class times come from your posters. Fees and staff names are not shown.

## 4. Hosting on accinstitute.com.np

`.com.np` domains are free from Mercantile (register.com.np) and you manage only the nameservers (DNS) there.
Pick any host below, then point the domain to it.

**Option A: Free with Netlify or Cloudflare Pages (recommended)**
1. Sign up at netlify.com (or pages.cloudflare.com).
2. Drag and drop the whole `acc-website` folder to deploy it.
3. In the site's *Domain settings*, add `accinstitute.com.np` and `www.accinstitute.com.np`.
4. The host shows you its nameservers (for Netlify, e.g. `dns1.p0x.nsone.net`…).
   Log in at register.com.np, open your domain, and replace the nameservers with those.
5. Wait for DNS to update (from a few hours up to 24–48 hours). HTTPS is set up automatically.

**Option B: Free with GitHub Pages**
Upload the folder to a GitHub repository, turn on Pages, add a `CNAME` file containing
`accinstitute.com.np`, and point DNS at GitHub (A records 185.199.108.153, .109.153, .110.153, .111.153).
This needs a DNS provider such as Cloudflare in between, since register.com.np only sets nameservers.

**Option C: Paid Nepali hosting (cPanel)**
Buy a small shared hosting plan, upload the files into `public_html` with the File Manager,
and set the domain's nameservers to the ones your host gives you.

After it goes live: submit the site at Google Search Console, and set up a Google Business Profile
for "ACC Institute, Traffic Chowk, Butwal" so you appear on Google Maps.
