const path = require("node:path");

// barra separadora de carpetas según SO
console.log(path.sep);

// Unir rutas con path.join
const filePath = path.join("/content", "subfolder", "test.txt");
console.log(filePath);

const base = path.basename(filePath, ".txt");
console.log(base);

const extension = path.extname(filePath);
console.log(extension);
