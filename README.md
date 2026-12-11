# OneClick Hub — Professional Edition

A polished, responsive, frontend-only directory of useful official portals and trusted websites, built with HTML, CSS and vanilla JavaScript.

## Run in VS Code
1. Extract the ZIP file.
2. Open the `oneclick_hub_professional` folder in VS Code.
3. Open `index.html` in a browser, or use the **Live Server** extension.
4. No backend, build tools, API keys or package installation are required.

## Search suggestions
Start typing in the search box to see matching website suggestions. Select a suggestion to filter the directory. Use the keyboard arrow keys and Enter to navigate suggestions, or Escape to close them. If no match is found, the directory remains available and the page explains that there are no quick suggestions.

## Open destination websites
Each **Visit website** link opens the selected destination in a new browser tab. OneClick Hub remains open in the original tab.

## Publish with GitHub Pages
1. Create a GitHub repository.
2. Upload all project files to the repository root.
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish your site.

## Add or edit links
Edit `links.js`. Add an object to the `LINKS` array:

```js
{
  category: "Healthcare",
  icon: "🏥",
  name: "Example portal",
  description: "A short description of this service.",
  url: "https://example.gov.in/",
  tag: "Official portal"
}
```

Use the genuine official domain and verify each URL before publishing. The included links are a starter selection, not an exhaustive or endorsed list. Hotel entries link to hotel brands' own websites. OneClick Hub is an independent directory and is not affiliated with any listed organization.

## Features
- Responsive desktop, tablet and mobile design
- Live search suggestions while typing
- Keyboard navigation for suggestions
- Category filters and sorting
- Favorites stored locally in the browser
- Dark and light theme
- Multi-color accents and category styling
- Destination websites open in a new tab
- No backend required

## Limitations
Favorites and theme settings are stored in the current browser only. Secure user accounts, cross-device synchronization, admin management and shared user data require a backend or external service.
