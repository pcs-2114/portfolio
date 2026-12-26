# Chandra Shekhar Pavuluri · Desert Atlas and Northern Lights

This portfolio runs as static files on [GitHub Pages](https://pcs-2114.github.io/portfolio/). Python 3 builds the pages using only its standard library. The browser runs the Data Lab demos locally.

**To add a project, add one entry to `projects` in [build.py](build.py), add a matching SVG in [assets/](assets/), then run `python3 build.py`.** That creates the homepage card and a project detail page. Data Lab is optional.

## Switch themes

Desert Atlas is the default. Use the sun and moon switch beside **Résumé** on any page to turn Northern Lights on or off. The choice stays in this browser’s local storage when available. Use the local HTTP preview below to test persistence across pages.

On the Northern Lights homepage, the pause button in the sky stops the falling snow and aurora. Press it again to resume. The scene pauses offscreen and stays still when the device requests reduced motion.

New project pages automatically include the switch. Both themes share the same content. [js/theme.js](js/theme.js) restores the choice before the page paints, and [css/style.css](css/style.css) defines the colors and artwork. Check new content in both themes, including the demo controls.

## Update the résumé

The **Résumé** download button on every page and the **Résumé** link under **Get in touch** both use [assets/resume.pdf](assets/resume.pdf). There is no upload form on the website.

1. Export a public PDF without your phone number or private project details. Check the text and links in the exported file.
2. In Finder, open the portfolio’s [assets folder](assets/). Copy the new PDF there and replace the existing file. Keep the exact lowercase name `resume.pdf`. If you use GitHub’s upload interface on an approved branch, open `assets/` first and upload the file with that same name.
3. **No rebuild is needed for a PDF-only replacement.** Open the [local preview](#start-a-local-preview), click **Résumé** in the header and open the newly downloaded file. The suggested download name is `Chandra_Shekhar_Pavuluri_Resume.pdf`. Confirm a specific recent change, then check the link under **Get in touch**.
4. Include `assets/resume.pdf` in the branch changes. Visitors get the update once the approved change is deployed to GitHub Pages. After deployment, repeat the download check on the [live site](https://pcs-2114.github.io/portfolio/) in a fresh private window to avoid a cached copy.

If you change the file path, update `RESUME` in [build.py](build.py) and run `python3 build.py`. The suggested download name is set separately in the header’s `download` attribute.

## Start a local preview

Run these commands from the folder containing `build.py`. Use the branch that contains Desert Atlas. If your checkout has no `build.py`, check the branch before continuing.

```sh
git status -sb
python3 build.py
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [Projects](http://127.0.0.1:8000/#projects). Keep the server running while you work. After changing `build.py`, rebuild in a second terminal and refresh the browser. Press **Ctrl+C** in the server terminal to stop it. You can also open [index.html](index.html) directly in a browser.

## Add a project

### 1. Choose a short name

Use a unique lowercase name such as `order-audit` for the **slug**. Use letters, digits and hyphens. The slug determines the filenames and demo ID. Avoid existing IDs such as `tickets`, `projects` and `contact`.

Work on a local branch. For a future addition starting from a clean checkout of the current portfolio, you can run `git switch -c project/order-audit`. If you already have a working branch, stay on it.

### 2. Add the project details

Find `projects = [` in [build.py](build.py). Paste an entry inside the list, before the closing `]`. Cards appear in list order. This fictional example shows the seven fields in the required order. Replace the content and repository name with your own before publishing.

```python
    (
        'order-audit',
        'Order audit',
        'Data engineering',
        'order-audit-pipeline',
        'Find orders with missing IDs before they reach a sales report.',
        'Python · SQL · DuckDB',
        'I checked each order ID and sent incomplete rows to a separate file for review.',
    ),
```

| Field | Where it appears |
| --- | --- |
| Slug | `assets/order-audit.svg`, `projects/order-audit.html` and optional demo |
| Title | Card and page heading |
| Category | Small label above the title |
| Repository | **View on GitHub** links to `https://github.com/pcs-2114/<repository>`. Enter only the exact public repo name. |
| Summary | Card, detail page and search description |
| Technologies | Detail page |
| Details | What you built, how it works and any verified results |

Keep the trailing comma after the closing parenthesis. Use double quotes around Python strings containing apostrophes. The templates insert text into HTML, so use `&amp;` for a literal ampersand in visible HTML and avoid pasting untrusted markup. The summary also feeds the page description, so prefer plain words there.

### 3. Add the artwork

Save your illustration as `assets/order-audit.svg`. Match the slug exactly, including case. The existing layout uses a `480 × 274` view box. This original starter works for a first preview.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 274">
  <rect width="480" height="274" fill="#0b413e"/>
  <path d="M110 84h136M110 137h108M110 190h136" stroke="#fff3dc"
        stroke-width="14" stroke-linecap="round"/>
  <path d="M276 134l32 32 64-72" fill="none" stroke="#ffb159"
        stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

Use original or licensed work. Read the license file, keep any required notices and record the source and terms in the `page('credits.html', ...)` section of `build.py`.

### 4. Rebuild and inspect

Run `python3 build.py`. Open the new card under [Projects](http://127.0.0.1:8000/#projects) and check the [example detail page](http://127.0.0.1:8000/projects/order-audit.html) if you used the sample slug. The project is complete at this point if you only want a description and GitHub link.

## Optional Data Lab demo

Use a self-contained browser example with fictional inputs. These three edits add the same demo to the project page and the homepage. Keep the slug identical in all three places.

**1. In `build.py`, add the markup inside `demos = {`.** The builder supplies the outer element with the slug as its ID.

```python
    'order-audit': '''
      <h2>Check order IDs</h2>
      <p>Simulation using four fictional orders.</p>
      <button type="button" class="button">Run check</button>
      <p role="status"></p>''',
```

**2. In `build.py`, add this entry inside `examples = {`.** Add a comma after the previous item if it was the last one. Skip this step for a demo that lives only on its detail page.

```python
    'order-audit': 'Order audit',
```

**3. Append the behavior to [js/main.js](js/main.js).** The script loads on every page. Check that the panel exists and look up controls inside it so another demo cannot intercept the action.

```js
const orderAudit = document.getElementById('order-audit');
if (orderAudit) {
  const orders = ['A12', '', 'A14', 'A15'];
  const result = orderAudit.querySelector('[role="status"]');
  orderAudit.querySelector('button').addEventListener('click', () => {
    const missing = orders.filter(id => !id.trim()).length;
    result.textContent = `${missing} of ${orders.length} orders missing an ID.`;
  });
}
```

Rebuild and click **Run check** in both places. The sample should report **1 of 4 orders missing an ID**. Add any custom styles under `#order-audit` in [css/style.css](css/style.css). Check the dark Data Lab panel and the light project page.

For a separately hosted demo, use a verified public HTTPS link. The current builder has no live-URL field. To put a link only on the detail page, add an entry to `demos` containing a descriptive `<a class="button" href="…">` link and omit it from `examples`. Keep RoadLens weights in their own repository. Keep command-running tools private and use a description, simulation or recorded replay.

## Review before publishing

- [ ] Check the card, artwork, project details, GitHub link and return navigation. Use relative asset paths so the site works under `/portfolio/`.
- [ ] Test on a narrow phone and laptop. Use Tab, Enter and Space, enable reduced motion and check Chrome, Firefox and Safari when available.
- [ ] Label simulations and replays. Use verified results. Exclude private repositories, secrets, personal phone numbers and real university records.
- [ ] Run `python3 build.py`, `git diff --check` and `git status --short`. Review new files as well as tracked edits.
- [ ] Include the source, artwork, generated `index.html`, new `projects/<slug>.html` and any changed credits, scripts or styles in the same change. GitHub Pages serves the generated files. Keep a working preview for review and get approval before pushing, merging or changing repository settings.

## Maintenance and troubleshooting

| Symptom | What to check |
| --- | --- |
| An edit disappeared | Edit `build.py`. Every build rewrites `index.html`, `credits.html` and current project pages. |
| New card is missing | Check that the entry is inside `projects`, rebuild from the correct branch and reload the preview. |
| Broken illustration | Verify `assets/<slug>.svg` exists and the filename matches exactly. The builder does not check for missing artwork. |
| Build fails with `KeyError` | Each project key in `examples` needs a matching entry in `demos`. The built-in `tickets` example is handled separately. |
| Demo appears only on the detail page | Check the slug in `examples` and rebuild. |
| Two projects share a page | Give them distinct slugs. The last entry with a repeated slug overwrites the earlier page. |
| A project was renamed or removed | Update `projects`, `demos`, `examples` and related JavaScript. After rebuilding, remove the obsolete generated page and any unused assets. The builder leaves old files in place. |
