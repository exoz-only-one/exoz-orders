# EXOZ DIYABLO Site

نسخة Frontend منظمة لموقع خدمات رقمية بتصميم داكن بنفسجي وأسود.

## الملفات

```text
exoz-diyablo-site/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── data.js
│   └── app.js
└── assets/
```

## التشغيل على جهازك

1. افتح الفولدر في VS Code.
2. افتح ملف `index.html`.
3. اضغط Right Click ثم Open with Live Server.
4. أو افتح `index.html` مباشرة في المتصفح.

## تعديل الخدمات

عدّل ملف:

```text
js/data.js
```

ستجد:

```js
const PRODUCTS = [
  {
    id: 1,
    section: "rashq",
    name: "مشاهدات تيليجرام",
    price: 25,
    unit: "EGP",
    min: 100,
    max: 100000,
    desc: "وصف الخدمة",
    type: "رشق"
  }
];
```

## تعديل الأقسام

عدّل:

```js
const CATEGORIES = [
  { id: "rashq", name: "خدمات الرشق", subtitle: "..." }
];
```

لو أضفت قسمًا جديدًا، لازم تضيف له:

1. زر في `index.html`
2. section في `index.html`
3. عنصر داخل `CATEGORIES`
4. خدمات داخل `PRODUCTS`

## النشر المجاني

أنسب خيار سريع:

- Netlify Drop: اسحب فولدر الموقع وارفعه.
- GitHub Pages: ارفع الملفات على GitHub ثم فعّل Pages.

## تنبيه مهم

هذه نسخة Frontend فقط. لا تضع API Key داخلها.
لو احتجت API أو Login أو Orders حقيقية، لازم Backend منفصل.
