// Production entry point for Hostinger (hPanel Node.js App / Passenger / VPS with PM2).
// Hostinger asks for an "entry file" and supplies the port through process.env.PORT.
// Run `npm run build` first, then start with `node server.js` (or `npm start`).
const { createServer } = require("http");
const next = require("next");

const port = parseInt(process.env.PORT, 10) || 3000;
const hostname = process.env.HOST || "0.0.0.0";

const app = next({ dev: false, hostname, port });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer((req, res) => handle(req, res)).listen(port, hostname, () => {
      console.log(`> Chayatol app ready on http://${hostname}:${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start Next.js server:", err);
    process.exit(1);
  });
