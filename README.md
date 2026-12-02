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

## Things to check

- Does the toolbar make sense without explanation?
- Insert menu: can you add a Gallery and an Image? Do they show alt text and
  caption as separate fields?
- In the Gallery, can you add, reorder and remove pictures? Is the alt text
  field required?
- Do the two existing galleries open as editable components, or do they show
  as raw HTML? After saving, is the Markdown file unchanged apart from your edits?
- If the Gallery's list does not work, swap the script tag in
  `admin/index.html` to `gallery-slots.js` and try again.
