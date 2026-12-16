import { createServer } from "node:http";
import sirv from "sirv";
const port = Number(process.argv[2] || 3000);
createServer(sirv("out")).listen(port, "127.0.0.1", () => {
  console.log("Static preview at http://127.0.0.1:" + port);
});
