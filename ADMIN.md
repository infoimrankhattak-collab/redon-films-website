# Website admin

Office staff can edit the website at **/admin** (for example `https://www.redonfilms.com/admin`) without touching code.

## What can be edited

| Section | What it covers |
| --- | --- |
| Projects | Add, edit, reorder or remove projects. Each has its own page at `/work/<link name>`, with photo, story, YouTube video, key facts and disciplines. |
| Team | People, roles, photos and short bios. |
| Clients | Client logos, the list of client names, and the credits list on the Work page. |
| Numbers | The figures under the homepage hero. |
| Services | The seven Media 360 disciplines, the process steps and the sectors. |
| Company details | Email, phone, WhatsApp, address, tagline, description and social links. |
| Recent changes | The last 15 saves, who made them and when. |

## How saving works

Content lives in `src/content/data/*.json`. When someone presses **Save and publish**, the admin commits the changed file (and any new photos, under `public/images/uploads/`) to GitHub. Vercel sees the commit and rebuilds the site, which takes about two minutes. The admin shows when the change is live.

Because every save is a Git commit, any change can be undone from GitHub, and the commit message says who made it.

If two people edit the same section at once, the second save is stopped with a message, so nobody overwrites someone else's work.

Photos are shrunk in the browser to at most 1800 px and saved as WebP before upload.

## One-time setup (Vercel)

Add these in Vercel, under **Project → Settings → Environment Variables**, then redeploy:

| Name | Value |
| --- | --- |
| `ADMIN_USERS` | Staff logins as `Name:password` pairs separated by commas, e.g. `Imran:a-long-password,Omer:another-long-password`. Remove a pair to remove someone's access (they are signed out straight away). |
| `ADMIN_SECRET` | Any random string of 32+ characters. Changing it signs everyone out. |
| `GITHUB_TOKEN` | A GitHub fine-grained personal access token with access to only this repository and **Contents: Read and write** permission. |
| `GITHUB_BRANCH` | Optional. The branch to save to. Defaults to the branch the deployment was built from, so set this to `main` on production if production deploys from `main`. |
| `GITHUB_REPO` | Optional. Defaults to this repository. |

To make the token: GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token. Pick only `redon-films-website`, set Repository permissions → Contents to Read and write, and choose an expiry. When it expires the admin will say so; make a new one and update `GITHUB_TOKEN`.

## GoDaddy / static copy

The admin needs a server, so `npm run build:static` leaves it out of the plain-HTML copy. Staff edits made on the Vercel site still land in GitHub; rebuild and re-upload the static copy to bring them across.
