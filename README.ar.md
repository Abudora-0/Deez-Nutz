<div dir="rtl">

# Deez Nutz

[English](README.md) | [اردو](README.ur.md) | [हिन्दी](README.hi.md) | **العربية** | [Español](README.es.md)

<img src="docs/logo.svg" alt="Deez Nutz logo" width="620">

مكتبة ميمز وGIF وملصقات مع أداة للتعليق على الصور. دون حساب ودون علامات مائية.

**الموقع:** https://deez-nutzz.vercel.app

| Gallery | Search | Caption studio |
| --- | --- | --- |
| ![Gallery](docs/shot-gallery.webp) | ![Search](docs/shot-search.webp) | ![Caption studio](docs/shot-caption.webp) |

## ماذا تضم المكتبة

كل المصادر مجانية.

| التبويب | المصدر | هل يحتاج مفتاحًا |
|---|---|---|
| Templates | قوالب فارغة من imgflip وmemegen.link | لا |
| GIFs | صور GIF الرائجة ونتائج البحث من Giphy | مفتاح Giphy المجاني |
| Stickers | تعابير 7TV ورموز Noto المتحركة من Google وملصقات Giphy | لا (ملصقات Giphy تحتاجه) |
| Fresh | منشورات مصورة من قائمة ثابتة من مجتمعات الميمز على Reddit عبر meme-api.com | لا |

يُنسب كل عنصر إلى مصدره. يجلب زر "Load more" صفحات إضافية، وإذا تعطل مصدر تبقى المصادر الأخرى. يُرشَّح ما يرفعه المستخدمون بعلامات المصادر وبقائمة كلمات محظورة، ولا يمكن لهذا أن يلتقط كل شيء.

## المزايا

- بحث في المصادر ضمن التبويب الحالي
- اكتب تعليقًا على قالب أو أي صورة في الموقع أو صورة ترفعها. يتم ذلك داخل متصفحك ولا يُرفع شيء
- نزّل الملف أو انسخ الصورة أو انسخ رابطًا أو markdown أو شارك
- اختر عدة عناصر ونزّلها في ملف zip
- مفضلة محفوظة على جهازك
- عرض شرائح بملء الشاشة: الأسهم للتنقل، ومفتاح المسافة للتشغيل التلقائي، و`D` للتنزيل، و`Esc` للإغلاق
- اضغط `K` لفتح لوحة الأوامر
- اختيار يومي مميز وألوان تمييز ودعم لوحة المفاتيح وتقليل الحركة

## التقنيات

Next.js 16 وReact 19 وTypeScript وTailwind CSS 4 وMotion وRadix UI وcmdk، مستضاف على Vercel.

## التشغيل محليًا

<div dir="ltr">

```bash
git clone https://github.com/Abudora-0/Deez-Nutz.git
cd Deez-Nutz
npm install
npm run dev
```

</div>

افتح http://localhost:3000. المتغير الوحيد، وهو اختياري، يوضع في `.env.local`:

<div dir="ltr">

```
GIPHY_API_KEY=your_free_key_from_developers.giphy.com
```

</div>

بنية المشروع والنشر في [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) (بالإنجليزية).

## المحتوى وحقوق النشر

الوسائط ملك لأصحابها. لا يستضيفها هذا المشروع ولا يدّعي ملكيتها. إذا كان شيء ما ينتهك حقوقك فافتح issue وسيُعالج بسرعة.

## المساهمة والأمان

اقرأ [CONTRIBUTING.md](CONTRIBUTING.md) و[مدونة السلوك](CODE_OF_CONDUCT.md) قبل فتح طلب دمج. أبلغ عن مشكلات الأمان بشكل خاص كما هو موضح في [SECURITY.md](SECURITY.md).

## الترخيص

جميع الحقوق محفوظة. الشيفرة متاحة للقراءة، لكن لا يجوز نسخها أو تعديلها أو إعادة توزيعها أو بيعها دون إذن مكتوب. انظر [LICENSE](LICENSE).

</div>
