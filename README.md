# Portfolio

My portfolio site, made with plain HTML, CSS and JavaScript (no build step). It lives in the `Portfolio/` folder.

## Editing my content

Everything on the **About Me** and **Showcase** pages comes from one file:

**`Portfolio/script/data.js`**

Open it in any text editor, change it, save, then refresh the page in your browser.

### Change About Me

In the `ABOUT` section at the top of `data.js`:

- `intro`: one string per paragraph. Use `\n` for a line break inside a paragraph.
- `skills`: each group has a `title` and a list of `items`. Add a skill by adding `"New Skill",` to a list.

### Add a project

1. Put the project's pictures or video in `Portfolio/images/`.
2. In `data.js`, find `var PROJECTS = [`.
3. Copy the template from the comment just above it, and paste it into the list where you want it to appear. Projects show in list order, and the first one opens when the page loads.
4. Fill it in:

| Field | What it is |
| --- | --- |
| `id` | Short unique name, letters and numbers only |
| `title` | Name in the library list |
| `heading` | Big title on the project page |
| `category` | `"game"` or `"web"` (used by the filter chips) |
| `team` | `"Solo project"` or `"Group project"` |
| `cover` | `"images/cover.jpg"`, or `{ text: "ABC", color: "#e8115b" }` for a coloured tile |
| `media` | List of `{ image: "..." }`, `{ video: "..." }` or `{ youtube: "https://www.youtube.com/embed/..." }` |
| `description` | List of paragraphs |
| `sections` | Optional lists, e.g. `{ title: "My Contributions", items: ["Inventory", "Dialogue"] }`. An item can have sub-points: `{ text: "Order page", items: ["Checkout", "Payment"] }` |

5. Make sure each project `{ ... }` ends with a comma, then save.

If a page goes blank after an edit, there's usually a missing comma or quote in `data.js`. Your browser's developer console (F12) shows the line.

## Files

- `Portfolio/index.html`: home page (animated profile card)
- `Portfolio/aboutme.html`, `showcase.html`, `education.html`: the other pages
- `Portfolio/css/style.css`: original styles (used by every page)
- `Portfolio/css/theme.css`: dark theme for every page except the home page
- `Portfolio/script/data.js`: **your content**
- `Portfolio/script/render.js`: builds the pages from `data.js`
- `Portfolio/script/script.js`: showcase tabs, filter chips and the phone menu
