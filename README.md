# cursorbeat.dev

The CursorBeat home page, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).
The blog lives in a [separate repository](https://github.com/cursorbeat/blog.cursorbeat.dev).

## Develop

Needs the Node version in `.nvmrc`.

```sh
nvm use
npm install
npm run dev      # local server with live reload
npm run build    # type check, then build to dist/
npm run preview  # serve the build
```

## Deploy

Pushing to `source` builds the site and publishes it to `master`, which GitHub Pages serves.
Don't edit `master` by hand; each deploy replaces it.
