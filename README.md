# Olivencia

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.2.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Deployment

The SSR server validates the `Host` header and answers 400 to hostnames it
does not recognise. Hosts known ahead of time are listed under
`security.allowedHosts` in `angular.json`.

Any hostname that only exists at deploy time — a preview or per-branch URL,
for example — must be supplied at runtime via `NG_ALLOWED_HOSTS`, a
comma-separated list. It is merged with the list in `angular.json` rather
than replacing it. On Cloudflare, set it as a variable of the Worker; locally:

```bash
pnpm run build
pnpm exec wrangler dev --var NG_ALLOWED_HOSTS:preview-abc123.example.net
```

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
