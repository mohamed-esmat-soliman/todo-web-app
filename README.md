# To-do list (HTML, CSS and JavaScript)

> Starter practice project, built with help while learning front-end basics. Not original work.

A small to-do list that runs in the browser with no build step and no libraries: plain HTML, CSS and
JavaScript, with the tasks saved in `localStorage`.

**Live demo:** https://mohamed-esmat-soliman.github.io/todo-web-app/

## How to run

Open `index.html` in a browser. That is all.

To serve it from a local server instead:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Features

- Add a task (button or Enter), mark it done, delete it.
- Filter by all, active or done.
- Clear all finished tasks at once.
- Shows how many tasks are done, e.g. "2 of 5 done".
- Saves the list in `localStorage`, so it is still there after a refresh.

## Concepts it covers

- Keeping the data in one place (`tasks`) and drawing the page from it with `render()`, instead of editing the page in several places.
- Creating elements with `createElement` and `textContent` rather than building HTML strings, so a task like `<b>hello</b>` shows as text and cannot inject markup.
- Saving and loading JSON with `localStorage`, and checking what comes back before trusting it.
- Small accessibility basics: a real label for the input, an `aria-label` on each checkbox and delete button, and a visible focus style.
- Filtering one array three ways instead of keeping three separate lists.

## Files

- `index.html` - the page structure
- `style.css` - the styling, one card layout that works on a phone too
- `app.js` - the state (`tasks` array), rendering, and `localStorage` saving
