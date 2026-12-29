# Hard Road of Hope

The film site is a static Sapper export in `web`. Sanity Studio lives in
`studio`. Each directory has its own npm lockfile. The root package runs both
development servers.

## Development

Use Node 24.15 or later in the Node 24 line and npm 11. Run `npm ci` and
`npm run setup` from the root. The setup command installs the two lockfiles
separately. Only the legacy Studio needs npm's legacy peer resolution.

`npm run dev` starts the [film site](http://localhost:3000) and
[editor](http://localhost:3333). The public dataset serves the film content.
The reader origin must be allowed by Sanity for client-side navigation.

## Verification

Run `npm --prefix web exec -- playwright install chromium` once, then
`npm test`. The web tests serve a local export under the reader origin in
Playwright. They read published content and images. Outbound analytics,
checkout and video requests are intercepted. The Studio checks lint the
sources, build the editor and check the generated JavaScript.

`npm run build` builds both installed projects. Run `npm audit` at the root
and in each subdirectory to check each dependency tree separately.

## Netlify

Both projects deploy from the `production` branch. The root `netlify.toml` selects
the command by Netlify site name and installs only that project’s lockfile.
Keep each project’s publish directory in its Netlify settings.

| Project | Root command | Publish directory |
| --- | --- | --- |
| `hroh` | `npm run build-web` | `web/__sapper__/export` |
| `hroh-studio` | `npm run build-studio` | `studio/dist` |

Verify both deployments after a change to the shared branch. Use `?test`
on the film site to skip analytics until the next full page load.

Publish documents in Sanity. To rebuild a site, trigger a deploy from its
Netlify dashboard or merge a reviewed change into `production`. Never put
deploy credentials in the Studio dashboard. The build includes its settings
in public JavaScript. Rotate both previously embedded hooks in Netlify.

Sanity 2.36.2 places sign-in buttons directly inside a list. The Studio
build changes only their container to a div in the installed login package.
Review `studio/fix-login-markup.cjs` when updating Sanity.
