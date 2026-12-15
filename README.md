# iCoRe Lab website

Intelligent Collaborative Robotics & Digital Twin Lab, Dongguk University (Prof. Muhammad Sohail).
This is a plain static site: HTML, CSS and JavaScript with no build step, ready for GitHub Pages.

## Updating content

**All text lives in `data.js`.** Edit that one file to change:

| What | Where in data.js |
|---|---|
| Lab name, address, office, email | `LAB` |
| Professor profile (education, experience, awards, links) | `PI` |
| Students (add, move to alumni, change degree) | `PEOPLE`: set `group` (`phd`, `ms`, `postdoc`, `undergrad`) and `status` (`current` or `alumni`) |
| Research themes | `RESEARCH` |
| Papers, conferences, patents | `PUBLICATIONS`: set `type` to `journal`, `conference` or `patent` |
| News | `NEWS` (newest first) |
| "Join us" banner | `RECRUITING` (`open: false` hides it) |

**Photos:** put them in the same folder as the HTML files. The professor photo should be named
`muhammad-sohail.jpg`. Until it exists, the site shows initials.
A 3:4 portrait (e.g. 600×800 px) looks best.

**Moving a student to alumni:** change `status: "current"` to `status: "alumni"` and
optionally fill in `now: "Company / University"`.

## Publishing on GitHub Pages

### Option A: personal site at `https://<your-id>.github.io`
1. Sign in to GitHub and create a **new public repository** named exactly `<your-id>.github.io`.
2. On the repository page, click **Add file → Upload files**. Drag **the contents** of this folder
   (all files; there are no subfolders) and click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**,
   branch **main**, folder **/(root)**, then **Save**.
4. After 1–2 minutes the site is live at `https://<your-id>.github.io`.

### Option B: project site at `https://<your-id>.github.io/iCoRe`
Same steps, but name the repository `iCoRe` (or anything you like).

### Using git from the command line
```bash
cd icore-lab-website
git init
git add .
git commit -m "Initial lab website"
git branch -M main
git remote add origin https://github.com/<your-id>/<your-id>.github.io.git
git push -u origin main
```
Then enable Pages as in step 3 above.

### Updating later
Edit `data.js` directly on GitHub (open the file, click the pencil icon, then **Commit changes**).
The site refreshes within a minute or two.

### Optional: custom domain (e.g. icore.dgu.ac.kr)
Ask the university IT office to add a DNS **CNAME** record pointing your subdomain to
`<your-id>.github.io`, then enter the domain under **Settings → Pages → Custom domain** and tick **Enforce HTTPS**.

## Preview locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```
