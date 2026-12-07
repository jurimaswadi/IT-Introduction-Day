# IT Major · Introduction Day

A pastel retro desktop for the IT major's booth at Majors Introduction Day. Visitors open course folders, then watch, read or view student projects stored in Google Drive.

It is plain HTML, CSS and JavaScript, with no build step and no dependencies. It runs on GitHub Pages, on a laptop with a projector, and on phones (for example after scanning a QR code).

```
index.html       page skeleton
data.js          ← ALL CONTENT: edit this file
css/style.css    the look (colors are at the top, in :root)
js/icons.js      icons drawn in SVG
js/app.js        desktop, windows, explorer, viewers, start menu
```

---

## 1. Edit the content (`data.js`)

All text and projects are in **`data.js`**. You don't need to touch any other file.

### Add or change a project

Each course has a `projects` list. A project looks like this:

```js
{
  title: "Blender animation",
  students: ["Sara Ahmed", "Omar Khalid"],
  description: "A short 3D animated scene, modeled, lit and rendered in Blender.",
  type: "video",
  url: "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz012345/view?usp=sharing",
},
```

| Field         | What to put there |
|---------------|-------------------|
| `title`       | The project name, shown under the icon and in the viewer. |
| `students`    | A list of names in quotes, separated by commas. |
| `description` | One or two short sentences. |
| `type`        | `"video"`, `"pdf"`, `"image"`, `"link"` or `"figma"`. It sets the icon and the viewer (Media Player, Document Viewer, Photo Viewer, or a small card with a button). |
| `url`         | For `video`, `pdf` and `image`, paste the normal Google Drive share link. You don't need to change anything in the link: the site extracts the file ID itself. For `link` and `figma`, use any web address, such as a GitHub repo or a Figma prototype link (`https://www.figma.com/proto/...`). Opening the file shows the project info and an **Open link** / **Open prototype** button that opens the address in a new tab. |

Links in these forms all work:

```
https://drive.google.com/file/d/FILE_ID/view?usp=sharing
https://drive.google.com/open?id=FILE_ID
https://docs.google.com/.../d/FILE_ID/edit
FILE_ID        (just the ID on its own)
```

While a project still has the placeholder link (`PASTE_FILE_ID_HERE`), its viewer shows a "Coming soon ✿" screen instead of an error. You can fill in projects one at a time.

To **add a project**, copy one `{ ... },` block, paste it below and change the values. To **remove a project**, delete its block. Keep the commas between blocks.

### Add or rename a course

Each course has an `id` (short, no spaces), a `name` (the folder name, also used in the address bar `C:\Users\IT\Courses\<name>`), an `emoji` (the badge on the folder icon), a `description` and its `projects`. Courses appear on the desktop and in the Start menu in the order they are listed.

### Other text

- `site`: the big title on the wallpaper, your university's name, the "See you next semester!" shutdown text, and `allFilesUrl`: the Drive folder that the **Browse all files** desktop shortcut opens in a new tab. Remove `allFilesUrl` to hide that shortcut.
- `welcome`: the text of the **Welcome.txt** window that opens on start. If you rename courses, update the list in this text too.
- `about`: the **About the IT Major** window: tagline, intro, the "System" facts and the bullet-point sections.
- `recycleBin`: the joke files in the Recycle Bin easter egg.

### Check your changes

Open `index.html` in a browser (double-click it) and refresh after each change. If the page stays on the boot screen or shows nothing, `data.js` probably has a typo, usually a missing comma or quote. Press F12 and open the **Console** tab to see which line is wrong.

Tip: add `?noboot` to the address (e.g. `index.html?noboot`) to skip the boot animation while testing.

---

## 2. Share Drive files as "Anyone with the link"

The site shows each file in a Google Drive preview. That only works if the file is public to anyone with the link. Otherwise visitors see "You need access".

For **each** file (video, PDF or image):

1. Open [drive.google.com](https://drive.google.com), right-click the file, and choose **Share → Share**.
2. Under **General access**, change **Restricted** to **Anyone with the link**.
3. Keep the role on the right as **Viewer**.
4. Click **Copy link**, then **Done**.
5. Paste the link into that project's `url` in `data.js`.

Faster: put all the project files in one Drive folder and share the folder as **Anyone with the link → Viewer**. The files inside inherit that access. You still need to copy each file's own link (right-click the file, then **Share → Copy link**).

Things to know:

- **University Google accounts** sometimes only allow "Anyone at *Your University* with the link". Visitors who aren't signed in with a university account can't see those files. If that is the only option, upload the files to a personal Google account instead.
- **New videos** need a few minutes (longer for big files) before Drive can play them. Until then the player says the video is still being processed.
- **Check in a private/incognito window** that each link opens without signing in. If it does, it will work on the site.
- Supported formats: videos MP4 or MOV, PDFs, images JPG or PNG. Each viewer also has an **Open in Google Drive** button, which is useful on phones.

---

## 3. Deploy on GitHub Pages

1. Push this folder to a GitHub repository (it is already a git repo):
   ```bash
   git add .
   git commit -m "IT Introduction Day site"
   git remote add origin https://github.com/<your-username>/IT-Introduction-Day.git   # only the first time
   git push -u origin main
   ```
   The repository must be **public** for free GitHub Pages.
2. On GitHub, open the repository and go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch **main** and folder **/ (root)**, then click **Save**.
5. Wait a minute or two and refresh the page. GitHub shows the address:
   `https://<your-username>.github.io/IT-Introduction-Day/`

**Updating later:** edit `data.js`, then commit and push. GitHub redeploys automatically in about a minute. You can also edit `data.js` on github.com: open the file, click the ✏️ pencil, make the change and click **Commit changes**.

**QR code:** make a QR code for the GitHub Pages address with any QR generator and print it for the booth. Scan it with a phone before the event to check that it works.

The empty `.nojekyll` file tells GitHub Pages to serve the files exactly as they are. Keep it.

---

## On the day

- **Projector:** open the site, then click the ⛶ button in the taskbar (or press F11) for full screen. Each video and image viewer also has its own full-screen button.
- **Sound:** the speaker button in the taskbar mutes the click sounds. The site remembers this choice on that browser.
- **Internet:** the projects stream from Google Drive, so the laptop needs a connection.
- **Phones:** windows open full screen, a single tap opens icons, and the taskbar shows icons only.

## Customizing the look

The colors are CSS variables at the top of `css/style.css` (`--pink-…`, `--yellow-…`, `--blue-…`, `--ink`). All icons are drawn in SVG in `js/icons.js`. The site uses no Microsoft logos or assets.
