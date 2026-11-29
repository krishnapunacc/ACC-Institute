# Publishing accinstitute.com.np with GitHub + Cloudflare Pages

Everything here is free. It takes about 20 minutes of clicking, plus up to 24 hours for the domain to switch over.

## Part 1: GitHub (your website files)
The files are in the GitHub repository **krishnapunacc/acc-website**.
Later, when anything on the site changes, the change is saved there and Cloudflare updates the live site automatically.

## Part 2: Connect Cloudflare Pages
1. Go to **dash.cloudflare.com** and sign up (or log in).
2. In the left menu click **Workers & Pages**, then the **Create** button.
3. Choose the **Pages** tab, then **Connect to Git**.
4. Click **Connect GitHub**, sign in to GitHub, and allow access to the **acc-website** repository.
5. Select **acc-website** and click **Begin setup**.
6. Fill in the settings:
   - Project name: `acc-institute`
   - Production branch: `main`
   - Framework preset: **None**
   - Build command: *(leave empty)*
   - Build output directory: `/`
7. Click **Save and Deploy**. After about a minute you get a free link like `acc-institute.pages.dev`. Open it to check the site.

## Part 3: Add your domain to Cloudflare
1. On the Cloudflare home page click **Add a domain** (or **Add site**).
2. Type `accinstitute.com.np` and click **Continue**. Choose the **Free** plan.
3. Cloudflare shows you **two nameservers**, for example `anna.ns.cloudflare.com` and `bob.ns.cloudflare.com`. Keep this page open.

## Part 4: Change nameservers at register.com.np
1. Go to **register.com.np** and log in.
2. Open your domain **accinstitute.com.np** and choose to edit / update the **nameservers**.
3. Delete the old nameservers and paste the **two Cloudflare nameservers** from Part 3.
4. Save. Back in Cloudflare, click **Check nameservers** (or **Done**).
5. Wait. Cloudflare emails you when the domain is active (usually a few hours, at most 24 to 48 hours).

## Part 5: Connect the domain to the website
1. In Cloudflare go to **Workers & Pages** and open **acc-institute**.
2. Open the **Custom domains** tab and click **Set up a custom domain**.
3. Type `accinstitute.com.np` and click **Continue**, then **Activate domain**.
4. Do the same again for `www.accinstitute.com.np`.
5. After a few minutes, **https://accinstitute.com.np** shows your website with the secure padlock.

## Easier option without GitHub
In Part 2, choose **Upload assets** (instead of Connect to Git), name it `acc-institute`, and drag in the
`acc-website` folder from the zip. Parts 3 to 5 stay the same. With this option you need to upload the folder again whenever the site changes.
