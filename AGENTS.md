# Repository Guidelines

## Project Structure & Module Organization
- Root HTML entry points live at `index.html`, `lessons.html`, and `whiteboard.html`; shared styling is in `style.css`, and shared JavaScript utilities sit in `childscript.js`.
- Server-side helpers reside in `contact.php` and under `code/` (`download.php`, `save.php`), while static assets are grouped under `img/`, `background/`, and `art/`.
- Curriculum and examples are kept in `lessonplans/`, `examples/`, and `documentation.html`;

## Build, Test, and Development Commands
- The site is static with lightweight PHP helpers; no build step is required.
- Run locally from the repo root with a simple server, e.g.:
  - `php -S localhost:8000` (serves all PHP and HTML files)
  - `python -m http.server 8000` (for HTML-only checks if PHP is not needed)
- After changes, reload the affected pages in a browser and confirm console remains clean.

## Coding Style & Naming Conventions
- Match existing files: tabs for indentation, trailing semicolons in JavaScript, and ES5-compatible syntax (`var`, function declarations) to preserve older browser support.
- Extend the shared `cS` namespace in `childscript.js` for new utilities; avoid global leakage.
- Favor lowercase, hyphen-separated filenames for new assets (`img/new-graphic.png`) and keep paths relative.
- Inline CSS is discouraged; place reusable styles in `style.css`.

## Testing Guidelines
- There is no automated test suite; validate changes manually:
  - Exercise interactive elements that rely on `childscript.js` (form submissions, scrolling helpers, AJAX calls).
  - Verify responsive layout on desktop and mobile breakpoints for key pages.
- If you add JavaScript, include small inline usage notes near the function or link to an example page under `examples/`.

## Commit & Pull Request Guidelines
- Use short, imperative commit messages that state intent (e.g., `Add lesson page layout`, `Fix contact form email validation`).
- For pull requests, include: summary of changes, affected pages/files, manual test notes, and before/after screenshots for visible UI updates.
- Link any related issue or task ID when available and call out any backward-compatibility risks (older browsers, PHP version assumptions).

## Security & Configuration Tips
- Keep PHP endpoints strict: validate user input server-side and avoid exposing file paths; never write to `docs/` from runtime code.
- Do not commit secrets; use environment variables or local config files ignored by VCS.
