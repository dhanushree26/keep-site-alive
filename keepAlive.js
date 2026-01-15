const https = require("https");

function pingSite() {
  https
    .get("https://www.btsearthmovers.com/", (res) => {
      console.log(`[${new Date().toLocaleString()}] Status: ${res.statusCode}`);
    })
    .on("error", (err) => {
      console.error("Request failed:", err.message);
    });
}

// First ping immediately
pingSite();

// Then ping every hour (3600000 ms)
setInterval(pingSite, 3600000);
