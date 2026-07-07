const https = require("https");
const fs = require("fs");
const path = require("path");

const API_URL = "https://hevoteam.com/api/v2";
const MARKUP_PERCENT = 25;
const MARKUP_MULTIPLIER = 1 + MARKUP_PERCENT / 100;

const apiKey = process.env.HEVO_API_KEY || process.argv[2];

if (!apiKey) {
  console.error("ERROR: API Key غير موجود.");
  console.error("شغّل السكريبت بهذا الشكل:");
  console.error("node scripts/import-rashq-services.js YOUR_API_KEY");
  process.exit(1);
}

function cleanText(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function toNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function roundPrice(value) {
  return Math.round(value * 1000000) / 1000000;
}

function postForm(url, data) {
  return new Promise((resolve, reject) => {
    const postData = new URLSearchParams(data).toString();
    const parsedUrl = new URL(url);

    const options = {
      hostname: parsedUrl.hostname,
      path: parsedUrl.pathname,
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Content-Length": Buffer.byteLength(postData)
      }
    };

    const req = https.request(options, (res) => {
      let body = "";

      res.on("data", (chunk) => {
        body += chunk;
      });

      res.on("end", () => {
        resolve(body);
      });
    });

    req.on("error", reject);
    req.write(postData);
    req.end();
  });
}

async function fetchServices() {
  const responseText = await postForm(API_URL, {
    key: apiKey,
    action: "services"
  });

  let data;

  try {
    data = JSON.parse(responseText);
  } catch (error) {
    console.error("الرد من API ليس JSON صحيح:");
    console.error(responseText);
    throw error;
  }

  if (!Array.isArray(data)) {
    console.error("رد API غير متوقع:");
    console.error(data);
    throw new Error("الخدمات لم ترجع كقائمة.");
  }

  return data;
}

function convertServicesToRashqProducts(services) {
  return services.map((service, index) => {
    const originalRatePer1000 = toNumber(service.rate, 0);
    const rateAfterMarkupPer1000 = originalRatePer1000 * MARKUP_MULTIPLIER;

    // غالبًا سعر SMM Panel يكون لكل 1000.
    // موقعنا الحالي يحسب price × quantity،
    // لذلك نحول السعر إلى سعر الوحدة.
    const unitPrice = rateAfterMarkupPer1000 / 1000;

    const category = cleanText(service.category || "خدمات الرشق");
    const type = cleanText(service.type || "رشق");

    return {
      id: toNumber(service.service, index + 1),
      providerServiceId: String(service.service || ""),
      section: "rashq",
      name: cleanText(service.name || `خدمة رقم ${index + 1}`),
      price: roundPrice(unitPrice),
      unit: "EGP",
      min: toNumber(service.min, 1),
      max: toNumber(service.max, 1),
      desc: `${category} — السعر بعد زيادة ${MARKUP_PERCENT}%: ${roundPrice(rateAfterMarkupPer1000)} لكل 1000`,
      type: type,
      originalRatePer1000: roundPrice(originalRatePer1000),
      rateAfterMarkupPer1000: roundPrice(rateAfterMarkupPer1000),
      refill: service.refill,
      cancel: service.cancel,
      dripfeed: service.dripfeed
    };
  });
}

function buildOutputFile(products) {
  return `/*
  هذا الملف مولد تلقائيًا من Hevo Team API.
  لم يتم تعديل js/data.js.
  المطلوب لاحقًا: نراجع المنتجات، ثم ننقل منتجات الرشق فقط إلى js/data.js.
*/

const RASHQ_IMPORTED_PRODUCTS = ${JSON.stringify(products, null, 2)};
`;
}

async function main() {
  console.log("جاري جلب خدمات الرشق من Hevo Team API...");

  const services = await fetchServices();
  console.log(`تم العثور على ${services.length} خدمة.`);

  const rashqProducts = convertServicesToRashqProducts(services);

  const outputPath = path.join(__dirname, "rashq-products.generated.js");
  fs.writeFileSync(outputPath, buildOutputFile(rashqProducts), "utf8");

  console.log("تم إنشاء ملف المنتجات بدون تعديل data.js:");
  console.log(outputPath);
  console.log("تمت زيادة الأسعار بنسبة 25%.");
}

main().catch((error) => {
  console.error("فشل الاستيراد:");
  console.error(error.message);
  process.exit(1);
});