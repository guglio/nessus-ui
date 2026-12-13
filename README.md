# Nessus UI

Web application that requests a list of hosts from a remote server and displays them in a table.
The table can be sorted by any column and searched.
A second page (Request) lets the user change how many hosts are requested from the server.

A running version is available at [https://guglio.github.io/nessus-ui/](https://guglio.github.io/nessus-ui/).

## Getting started

### Prerequisites

[Node.js](https://nodejs.org/) 20.19+ or 22.12+ (required by Vite), with npm.

### Installing

```shell
git clone https://github.com/guglio/nessus-ui.git
cd nessus-ui
npm install
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Start the Vite development server at [http://localhost:5173/nessus-ui/](http://localhost:5173/nessus-ui/) |
| `npm test` | Run the tests with [Vitest](https://vitest.dev) |
| `npm run build` | Create a production build in `build/` |
| `npm run preview` | Serve the production build locally |
| `npm run deploy` | Build and publish to GitHub Pages |

## Deploying to GitHub Pages

The site is published from the `gh-pages` branch using [gh-pages](https://github.com/tschaub/gh-pages):

```shell
npm run deploy
```

This builds the app (`predeploy`) and pushes the contents of `build/` to the `gh-pages` branch. In the repository's **Settings → Pages**, the source must be set to the `gh-pages` branch.

The app is served from `/nessus-ui/`, which is set by `base` in `vite.config.mjs`. If the repository is renamed or the site moves to a custom domain, update `base` (and `homepage` in `package.json`) to match.

## Structure of the application

```ANSI
.
├── README.md
├── index.html            # HTML entry point
├── package-lock.json
├── package.json
├── vite.config.mjs       # Vite and Vitest configuration
├── public                # Static files copied as-is into the build
│   ├── favicon.ico
│   └── manifest.json
└── src
    ├── App.test.jsx
    ├── components
    │   ├── AlertDialog.jsx
    │   ├── App.jsx
    │   ├── Header.jsx
    │   ├── HostsInput.jsx
    │   ├── HostsTable.jsx
    │   ├── Main.jsx
    │   ├── Request.jsx
    │   └── menu.jsx
    ├── config.json       # API server URL
    ├── constants
    │   └── index.js      # Theme and table configuration
    ├── containers
    │   ├── TableContent.jsx
    │   └── TableHeader.jsx
    ├── index.css
    ├── index.jsx         # Renders the app into the page
    └── services
        └── index.js      # API requests (axios)
```

### Component tree

```ANSI
index.jsx
  └── App.jsx
        ├── Header.jsx
        ├── menu.jsx
        ├── Main.jsx
        │   ├── AlertDialog.jsx
        │   ├── HostsInput.jsx
        │   └── HostsTable.jsx
        │       ├── TableHeader.jsx
        │       └── TableContent.jsx
        └── Request.jsx
```

- __index.jsx__: renders `App.jsx` into the page.
- __App.jsx__: wraps the application and displays the active view.
- __Header.jsx__: top application bar.
- __menu.jsx__: left menu for navigation.
- __Main.jsx__: handles the hosts view:
    1. requests the list of hosts from the remote server
    2. while the request is pending, displays a spinner
    3. when the request succeeds:
        1. fills a table with the hosts' information (-> HostsTable)
        2. lets the user search the hosts (-> HostsInput)
        3. lets the user sort by any column (-> HostsTable)
    4. when the request fails, displays an error message (-> AlertDialog)
- __Request.jsx__: shows the current configuration and lets the user change how many hosts are requested.

## API structure

The app calls an endpoint with this shape: `https://[server]/download/request?host=2`

For this project, the server is hosted on [Heroku](https://www.heroku.com) and the code of the Node server is [here](https://github.com/guglio/nessus).
The response uses this schema:
```json
{
  "configurations" : [
    {
      "name" : "name of the host",
      "hostname" : "hostname",
      "port" : "port number",
      "username" : "username"
    }
  ]
}
```
The server generates as many random hosts as the `host` query parameter asks for.

The API can be tested without the application by opening [https://nessus-ui.herokuapp.com/download/request?host=2](https://nessus-ui.herokuapp.com/download/request?host=2) in a browser (change `host=2` to `host=100` to request 100 random hosts).

The server URL is set in `src/config.json`.

## Built with

* [React](https://react.dev/) - the heart of the web application
* [Material-UI](https://mui.com/) (v1) - React components that implement Google's Material Design
* [axios](https://github.com/axios/axios) - promise-based HTTP client
* [Vite](https://vite.dev/) - build tool and development server
* [Vitest](https://vitest.dev/) - test runner
* [gh-pages](https://github.com/tschaub/gh-pages) - deploys the application to GitHub Pages
* [Heroku](https://www.heroku.com) - cloud application server
* [Custom API - nessus](https://github.com/guglio/nessus) - custom-made API that populates the table

## Author

[Guglielmo Turco](https://github.com/guglio)
