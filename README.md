# منيو شيخ الطباخين — QR Digital Menu

موقع منيو رقمي (عربي فقط) لمطعم وكبابجي **شيخ الطباخين**.
Angular 20 (standalone + signals + zoneless) — بدون Backend — جاهز للرفع على Vercel.

## التشغيل
```bash
npm install
npm start          # http://localhost:4200
npm run build      # الناتج في dist/sheikh-menu/browser
```

## تعديل الأسعار والأصناف
كل البيانات في ملف واحد: `src/app/data/menu.data.ts`
- السعر: غيّر الرقم في `price`.
- صنف جديد: انسخ سطر وغيّر `id` و`name` و`price`.
- `price: null` → يظهر "اسأل على السعر".
- بيانات المطعم (العنوان، التليفونات، المواعيد، السوشيال) في `RESTAURANT` فوق الملف.

## إضافة الصور
1. حط الصور في `public/images/menu/` (يفضل WebP، عرض ~800px، نسبة 4:3).
2. اسم الصورة = `id` الصنف — مثال: `grilled-chicken.webp`.
3. اكتب المسار في الصنف: `image: 'images/menu/grilled-chicken.webp'`.
- صورة القسم: `image` جوه القسم نفسه.
- صورة الـ Hero: `RESTAURANT.heroImage = 'images/hero.webp'`.
أي صنف أو قسم من غير صورة بيظهر مكانه أيقونة صورة (Font Awesome `fa-regular fa-image`).

## سهولة الاستخدام (لكل الفئات)
- شبكة أقسام كبيرة في أول الصفحة.
- السعر كبير وبكلمة "جنيه" كاملة.
- زرار السماعة بيقرا اسم الأكلة والسعر بصوت عربي (بيظهر بس لو الموبايل فيه صوت عربي).
- زرار "تكبير" للخط في الهيدر (بيتحفظ على الموبايل).
- أزرار كبيرة سهلة اللمس، وزرار اتصال مباشر.

## الهيكل
```
src/app/
  data/menu.data.ts          ← الأسعار وبيانات المطعم
  models/menu.models.ts
  services/ menu · speech · ui
  components/ header · hero · category-grid · featured · category-nav ·
              search-box · menu-section · food-card · food-image ·
              food-details · restaurant-info · footer · mobile-nav · icon
```

## الرفع على Vercel
`vercel.json` جاهز (Build: `ng build` — Output: `dist/sheikh-menu/browser`).
ارفع المشروع على GitHub → Import في Vercel → Deploy.
