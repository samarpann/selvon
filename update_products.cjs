const fs = require("fs");
const content = fs.readFileSync("src/data/products.js", "utf8");
const pFiles = fs
  .readdirSync("src/assets/images/products")
  .filter((f) => f.endsWith(".jpg") || f.endsWith(".JPG"));

const getImgs = (prefix) =>
  pFiles
    .filter((f) => f.includes(prefix))
    .map((f) => "/src/assets/images/products/" + f);

let updated = content;

updated = updated.replace(
  /images:\s*\[\"\/src\/assets\/images\/products\/Single Phase Air Cooled Servo Voltage Stabilizer\.jpg\"\]/,
  "images: " + JSON.stringify(getImgs("Single Phase Air Cooled")),
);
updated = updated.replace(
  /images:\s*\[\"\/src\/assets\/images\/products\/Linear Servo Voltage Stabilizer \(Roller Type\)\.jpg\"\]/,
  "images: " + JSON.stringify(getImgs("Linear Servo Voltage Stabilizer")),
);
updated = updated.replace(
  /images:\s*\[\"\/src\/assets\/images\/products\/Isolation Transformer\(IT\)\.jpg\"\]/,
  "images: " + JSON.stringify(getImgs("Isolation Transformer(IT)")),
);
updated = updated.replace(
  /images:\s*\[\"\/src\/assets\/images\/products\/Three Phase Air Cooled Servo Voltage Stabilzer\.jpg\"\]/,
  "images: " + JSON.stringify(getImgs("Three Phase Air Cooled")),
);
updated = updated.replace(
  /images:\s*\[\"\/src\/assets\/images\/products\/Automatic Power Factor Corrector Panel\(APFC\)\.jpg\"\]/,
  "images: " +
    JSON.stringify(getImgs("Automatic Power Factor Corrector Panel")),
);
updated = updated.replace(
  /images:\s*\[\"\/src\/assets\/images\/products\/Automatic Voltage Regulator\(AVR\)\.jpg\"\]/,
  "images: " + JSON.stringify(getImgs("Automatic Voltage Regulator(AVR)")),
);
updated = updated.replace(
  /images:\s*\[\"\/src\/assets\/images\/products\/Three Phase Oil Cooled Servo Voltage Stabilizer\.jpg\"\]/,
  "images: " + JSON.stringify(getImgs("Three Phase Oil Cooled")),
);

fs.writeFileSync("src/data/products.js", updated);
