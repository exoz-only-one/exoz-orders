const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "..", "data.js");
const importedPath = path.join(__dirname, "rashq-products.generated.js");

function loadDataFile() {
  const code = fs.readFileSync(dataPath, "utf8");

  return new Function(`
    ${code}
    return { CATEGORIES, PRODUCTS };
  `)();
}

function loadImportedProducts() {
  const code = fs.readFileSync(importedPath, "utf8");

  return new Function(`
    ${code}
    return RASHQ_IMPORTED_PRODUCTS;
  `)();
}

function buildDataFile(categories, products) {
  return `const CATEGORIES = ${JSON.stringify(categories, null, 2)};

const PRODUCTS = ${JSON.stringify(products, null, 2)};
`;
}

function main() {
  console.log("جاري قراءة data.js...");
  const { CATEGORIES, PRODUCTS } = loadDataFile();

  console.log("جاري قراءة منتجات الرشق المستوردة...");
  const rashqProducts = loadImportedProducts();

  if (!Array.isArray(rashqProducts) || rashqProducts.length === 0) {
    throw new Error("ملف منتجات الرشق فارغ أو غير صحيح.");
  }

  const otherProducts = PRODUCTS.filter(product => product.section !== "rashq");
  const mergedProducts = [...rashqProducts, ...otherProducts];

  fs.writeFileSync(dataPath, buildDataFile(CATEGORIES, mergedProducts), "utf8");

  console.log("تم الدمج بنجاح.");
  console.log(`منتجات الرشق الجديدة: ${rashqProducts.length}`);
  console.log(`باقي المنتجات كما هي: ${otherProducts.length}`);
  console.log("تم تحديث js/data.js فقط.");
}

main();