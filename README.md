# Nexora Technologies — Digital Menus Portfolio

الموقع التعريفي الرسمي لشركة **نيكسورا تكنولوجيز (Nexora Technologies)** المتخصصة في بناء المنيوهات الرقمية للمطاعم والكافيهات بكود QR والطلب المباشر عبر واتساب.

## Live Demo

**[https://nexora-technologies-eg.github.io/](https://nexora-technologies-eg.github.io/)**

## Featured Live Menus

| المطعم / الكافيه | الرابط المباشر |
| --- | --- |
| مشويات الباشا (El Basha Grill) | [elbasha-menu](https://nexora-technologies-eg.github.io/elbasha-menu/) |
| مطعم زين (Zein) | [zein-menu](https://nexora-technologies-eg.github.io/zein-menu/) |
| مولو بروست (Molo Broast) | [molo-menu](https://nexora-technologies-eg.github.io/molo-menu/) |
| دي كاف (DE CAF) | [decaf-menu](https://nexora-technologies-eg.github.io/decaf-menu/) |
| مدى (MADA — Coffee & More) | [mada-menu](https://nexora-technologies-eg.github.io/mada-menu/) |

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # نشر تلقائي على GitHub Pages
├── assets/                        # اللوجو، الأيقونة، وصورة المعاينة
├── css/style.css                  # التنسيقات والـ Responsive
├── js/main.js                     # معاينة المنيوهات اللايف والحركات
├── index.html                     # الصفحة الرئيسية
├── 404.html                       # صفحة خطأ 404 مخصصة
├── robots.txt                     # إعدادات محركات البحث
├── sitemap.xml                    # خريطة الموقع
└── .nojekyll                      # تعطيل Jekyll لسرعة النشر
```

## Deploy on GitHub Pages

1. أنشئ ريبو جديد على حساب `nexora-technologies-eg` باسم:
   `nexora-technologies-eg.github.io`
2. ارفع الملفات على فرع `main`:
   ```bash
   git remote add origin https://github.com/nexora-technologies-eg/nexora-technologies-eg.github.io.git
   git push -u origin main
   ```
3. من إعدادات الريبو: **Settings → Pages → Build and deployment → Source** اختار **GitHub Actions** (أو **Deploy from a branch** → `main` / `/root`).
4. خلال دقيقة هيكون الموقع لايف على:
   `https://nexora-technologies-eg.github.io/`

## Contact

- **WhatsApp:** [تواصل معنا](https://wa.me/201559159038)
- **Email:** nexora.technologies.eg@gmail.com
- **Location:** طنطا، الغربية، مصر
