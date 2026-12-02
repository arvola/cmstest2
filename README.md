# Sveltia CMS test

A scratch repo for trying the Sveltia CMS editor: toolbar, built-in image
component (separate alt text and caption), and a custom Gallery component.

## Try it

1. Create a **public** GitHub repo and upload everything in this folder,
   keeping the folder structure (the hidden `.nojekyll` file too).
2. Edit `admin/config.yml` and set `repo:` to `your-username/your-repo`.
3. In the repo's Settings > Pages, deploy from the `main` branch, root folder.
4. Open `https://your-username.github.io/your-repo/admin/`.
5. Sign in with a GitHub personal access token (see Sveltia's GitHub backend
   guide for the permissions it needs; read and write access to the repo's
   contents), or deploy the `sveltia-cms-auth` worker to sign in with GitHub.
6. Open Blog posts > "Kantele (test copy)".

## Home page links (new in this version)

`src/links.yml` holds your real home page data, converted from
`arvola.github.io/src/data.json`: 7 categories, 35 links. Open
Home page > Links. Logos are the existing processed images in `src/logos/`.

Things to check there:

- Are categories and links easy to find, add, reorder and delete?
- Does the Icon dropdown make sense? (A visual picker would come later.)
- Does the logo field show a picker and a preview, and can you upload a new one?
- Does the URL field reject text that does not start with http:// or https://?

Imported logos are already resized and circle-masked, so they are set to
"Keep as is". The site's links script will process new uploads.

## Things to check (blog editor)

- Does the toolbar make sense without explanation?
- Insert menu: can you add a Gallery and an Image? Do they show alt text and
  caption as separate fields?
- In the Gallery, can you add, reorder and remove pictures? Is the alt text
  field required?
- Do the two existing galleries open as editable components, or do they show
  as raw HTML? After saving, is the Markdown file unchanged apart from your edits?
- If the Gallery's list does not work, swap the script tag in
  `admin/index.html` to `gallery-slots.js` and try again.
