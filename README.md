# Torera – Shades & More (Netlify site)

## Put it online (about 10 minutes)
1. Create a free account at github.com and make a new repository called `torera`.
2. Upload everything in this folder to it (keep the folder structure).
3. Create a free account at netlify.com, choose "Add new site" > "Import an existing project", and pick the `torera` repository. Leave the build settings as they are and deploy.
4. In Netlify open Site configuration > Environment variables and add `ADMIN_PASSWORD` with a strong password only you know.
5. Open Deploys > "Trigger deploy" > "Deploy site" once so the password takes effect.
6. Open your site, click **Admin** in the top bar, log in with that password.

Note: Netlify's drag-and-drop upload does not work for this site, because it needs a build step for the admin back end.

## Using the admin
Log in, then add items (photo, name, price, optional old price and colours), edit prices, mark sold out, or delete. Changes are live straight away for every visitor.

## When you get your domain
Netlify > Domain management > Add a domain. Nothing in the site needs to change.

## Change contact details
Open `public/index.html` and search for `2347041042965` (WhatsApp) and `Torera_shadesandmore`.
