# Circus React Sample App

This React app demonstrates component models in a small UI with Today and
Tomorrow checklists. Click **Add** to create a checklist item, then edit its
text. The app keeps items in memory for the current page session.

## Run Locally

From the repository root, install the workspace dependencies and start Vite.

```sh
yarn install
yarn workspace @zthun/cirque-react start
```

Open [http://localhost:5173](http://localhost:5173).

## Build and Host

```sh
yarn workspace @zthun/cirque-react build
```

Serve `packages/cirque-react/dist` as the root of a static web server. The app
runs entirely in the browser.

## Docker Compose

The [Compose service](../../docker-compose.yml) mounts the checkout into a Linux
container. Install the workspace dependencies for that environment before
starting the service.

```sh
docker compose up circus-services-react
```

Open [http://localhost:5173](http://localhost:5173).

## Component Models

The [todo app model](./src/todo/todo-app.cm.mts) locates checklists by name. The
[checklist model](./src/todo/checklist/checklist.cm.mts) and
[item model](./src/todo/checklist/checklist-item.cm.mts) handle adding, finding,
and editing items. The [todo app tests](./src/todo/todo-app.spec.tsx) show how
to use these models with the React test adapter.
