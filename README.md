# Enterprise Cloud Service Catalog

A beginner-friendly Node.js and Express.js application that presents an enterprise cloud service catalogue and two JSON API endpoints. The landing page identifies the student as Alby Anil (Roll No. 2648005).

## Setup and local run

1. Install [Node.js](https://nodejs.org/).
2. Open a terminal in this project folder.
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:8080` in a browser.

## API documentation

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/services` | Returns four cloud services. Every item contains `serviceId`, `serviceName`, `category`, and `pricingModel`. |
| GET | `/api/status` | Returns the application health metadata: `status`, `developer`, and `environment`. |

## Local port versus Vercel port (about 100 words)

During local development, this application uses `process.env.PORT || 8080`. When no environment variable is supplied, Node listens on port 8080, so the developer can reliably open `http://localhost:8080`. A platform environment variable still takes priority, which makes the same code portable. On Vercel, the platform controls the runtime and assigns the networking details needed to receive production traffic. Developers should not depend on port 8080 being publicly reachable there. Vercel invokes the deployed serverless entry point and routes the public HTTPS URL to it. Using `process.env.PORT` first keeps the application compatible with managed hosting while preserving an easy, predictable local default.

## Vercel deployment readiness

`vercel.json` routes requests to the Express application in `server.js`. The app exports the Express instance for Vercel while starting a listener only during local execution. Do not commit `node_modules`; it is excluded by `.gitignore` and Vercel installs dependencies from `package.json`.
