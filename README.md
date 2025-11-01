# Demoapp

## Implementation Notes

### Filters & Infinite Scroll
- **Filters:**
	- There are three filter buttons: All, False, True.
	- Clicking a filter resets the list and fetches todos from the first page for that filter.
	- The filter is passed as a query param to the API (`completed=true` or `completed=false`).
- **Infinite Scroll:**
	- The app loads 10 items at a time using the API's `_start` and `_limit` params.
	- An `IntersectionObserver` watches a sentinel div at the bottom of the list. When it becomes visible, the next page is loaded (if available).
	- When a filter changes, the scroll and paging state reset.

### Skeleton Loader & Error State
- While loading, skeleton shimmer placeholders are shown using Tailwind utility classes.
- If the API request fails, a simple error message is displayed.

### Mobile UX & Styling
- The UI uses Tailwind CSS for a clean, mobile-first layout (max width ~375px).
- Buttons and list items are touch-friendly and spaced for mobile use.

### Trade-offs & Assumptions
- The API is assumed to be fast and reliable; no retry logic is implemented.
- The infinite scroll loads 10 items at a time and stops when the API returns fewer than 10 items.
- No global state management is used; all state is local to the items component.
- The app is minimal and does not include authentication or advanced error handling.

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.19.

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

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
