# FrontendApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.4.

## Person Management System

This application includes a Person Management feature that allows you to:
- **List People**: View a table of all people fetched from the backend.
- **Add Person**: Create a new person record.
- **Edit Person**: Update an existing person's details.
- **Delete Person**: Remove a person from the system.

### Backend Requirement
The application expects a backend server running at `http://localhost:5000` with the following API endpoints:
- `GET /api/v1/person`: List all people
- `POST /api/v1/person`: Create a new person
- `PUT /api/v1/person/:id`: Update a person
- `DELETE /api/v1/person/:id`: Delete a person

**Note**: The backend must use MongoDB-style `_id` and the field `mobilenumber`.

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

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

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
