// server.js
//
// A tiny server with one job: serve index.html over a real
// http://localhost address instead of opening it as a raw file.
//
// Why this matters: browsers restrict what a page can do when it's
// opened directly as a file (file://) — including blocking the fetch()
// requests this page needs to send to the CRM. Serving it through a
// real address avoids that entirely.
//
// Run with: npm start

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 8081;

app.use(express.static(path.join(__dirname)));

app.listen(PORT, () => {
  console.log(`\n🏡 Real estate landing page running at http://localhost:${PORT}\n`);
});
