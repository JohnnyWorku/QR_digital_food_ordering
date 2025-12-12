const app = require("./app");
const dotenv = require("dotenv");

dotenv.config({ path: "./config.env" });

const port = process.env.SERVER_PORT || 5000;
const host = process.env.SERVER_HOST || "127.0.0.1";

app.listen(port, host, () => {
  console.log("server has launched ...");
  console.log(`server running on http://${host}:${port}`);
});
