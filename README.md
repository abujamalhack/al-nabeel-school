> الأيقونات مضمّنة حالياً كـ SVG داخل الصفحة، ومجلدا `icons/` و`fonts/` محجوزان للتوسّع لاحقاً.

## التشغيل محلياً

افتح `index.html` مباشرة في المتصفح. كل المسارات نسبية وتعمل من القرص المحلي. للخريطة وواتساب تحتاج اتصال إنترنت.

## استبدال الشعار والصور

الصور الحالية **بدائل تصميمية مبنية بالكود** وليست صوراً حقيقية للمدرسة. للاستبدال:

1. **الشعار**: ضع `logo.png` (يُفضّل 96×96 شفافاً) في `assets/images/`، ثم في `index.html` استبدل داخل `.brand__mark` عنصر `<svg>` بـ:
   `<img src="./assets/images/logo.png" alt="شعار مدارس النبيل الأهلية" width="46" height="46">`
2. **الأيقونة المفضّلة**: ضع `favicon.png` (32×32) واستبدل سطر `<link rel="icon" ...>` بـ `<link rel="icon" type="image/png" href="./assets/images/favicon.png">`
3. **خلفية الواجهة**: ضع `hero.jpg` (1920×1080)، وأزل التعليق عن قاعدة `.hero--photo` في `style.css`، وأضف `hero--photo` إلى `<section class="hero">`.
4. **بطاقات المراحل**: ضع `preparatory.jpg` / `primary.jpg` / `secondary.jpg` وأضف داخل كل `.card__media`:
   `<img src="./assets/images/preparatory.jpg" alt="المرحلة التمهيدية" loading="lazy" width="800" height="500">`
5. **المعرض**: ضع الصور في `assets/images/gallery/` وأضف داخل كل زر `.tile`:
   `<img src="./assets/images/gallery/01.jpg" alt="وصف الصورة" loading="lazy" width="800" height="800">`
   (ميزة التكبير والتنقل تعمل تلقائياً مع الصور الحقيقية.)
6. **الأخبار**: ضع صوراً في `assets/images/` وأضف `<img>` داخل `.news__top`.

يفضّل تحويل الصور إلى WebP وتصغيرها قبل الرفع.

## تعديل بيانات التواصل

البيانات مكرّرة في: الهيدر، قسم التواصل، التذييل، زر واتساب العائم، و`main.js` (رابط النموذج)، و`index.html` (Structured Data)، و`sitemap.xml`. استخدم البحث والاستبدال لتغييرها.

## تعديل النصوص

كل النصوص داخل `index.html` منظمة بأقسام معلّمة. محتوى نوافذ الأخبار في مصفوفة `NEWS` داخل `main.js`.

## النشر على GitHub Pages

1. أنشئ مستودعاً باسم `al-nabeel-school`.
2. ارفع **محتويات** المجلد (لا المجلد نفسه) إلى الجذر.
3. Settings ← Pages.
4. Deploy from a branch.
5. Branch: `main` — Folder: `/ (root)`.
6. Save، ثم انتظر انتهاء النشر.
7. اختبر الرابط.

تأكد أن `index.html` في الجذر، وأن `.nojekyll` مرفوع (يمنع معالجة Jekyll ويعطّل بناء الملفات).

## بعد النشر: تحديث النطاق

استبدل `USERNAME` و`REPOSITORY` في: `index.html` (canonical، og:url، og:image، twitter:image، JSON-LD) و`sitemap.xml` و`robots.txt`.

## ملاحظات حول نموذج التواصل

- لا يوجد Backend، ولا تُحفظ البيانات في قاعدة بيانات.
- النموذج يتحقق من الحقول ثم يفتح واتساب برسالة مُجهّزة للمستخدم ليضغط إرسال.
- بدائل اختيارية: Formspree أو Google Forms، وتتطلب تعديل دالة الإرسال في `main.js`.

## ملاحظة مهمة عن المحتوى

لم تُختلق أسماء إدارة أو أعداد طلاب أو إنجازات. أي إضافة لاحقة يجب أن تكون موثّقة من المدرسة. 
