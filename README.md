# My research website

## Publish (once)
1. On GitHub create a **public** repo named `YOUR-USERNAME.github.io`.
2. Click **Add file > Upload files**, drag in everything from this folder (index.html, content.js, the CV PDF, the `images` folder), then **Commit**.
3. Open https://YOUR-USERNAME.github.io after about a minute. (If it's not live: repo Settings > Pages > Deploy from branch > main.)

## Add photos
1. Resize photos first (about 1600 px wide, under 500 KB each).
2. In the repo, open the `images` folder > **Add file > Upload files** > commit.
3. Open `content.js`, click the pencil icon, and list the filename under that project's `images: [...]`, e.g. `"images/ridesync-3.jpg"`. Commit.
Filenames are case-sensitive, so keep them lowercase with no spaces. Your portrait goes in `images/profile.jpg`.

## Update anything else
Edit `content.js` only: add a publication, project or job by copying an existing `{ ... },` block. To update your CV, upload a new PDF with the same filename.
