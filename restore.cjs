// Rebuilds the folders from flat file names ("__" means "/").
const fs = require("fs");
const path = require("path");
for (const name of fs.readdirSync(__dirname)) {
  if (!name.includes("__")) continue;
  const target = path.join(__dirname, ...name.split("__"));
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(__dirname, name), target);
}
