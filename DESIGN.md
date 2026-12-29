---
name: "ایران ماشینری"
description: "زبان بصری هاب تخصصی صنعت ماشین‌سازی با لایه‌های شیشهٔ مایع (Liquid Glass)"
colors:
  primary-accent: "#f64403"
  primary-action: "#fa5607"
  primary-icon: "#f85b10"
  primary-cta-arrow: "#ff6a22"
  primary-hover: "#d93800"
  navy-action: "#152a41"
  ink: "#13283f"
  brand-ink: "#1f3750"
  nav-slate: "#4a627a"
  muted-copy: "#4e6379"
  subdued-copy: "#596e83"
  placeholder-slate: "#6b8096"
  border-soft: "#bfcfdd"
  divider-hairline: "#c1d1df"
  surface: "#ffffff"
  mist-start: "#dce8f2"
  mist-middle: "#ebf2f7"
  mist-end: "#e4eff8"
  focus-ring: "#fa7029"
typography:
  display:
    fontFamily: "Vazirmatn, Tahoma, Arial, sans-serif"
    fontSize: "clamp(36px, 4.4vw, 72px)"
    fontWeight: 900
    lineHeight: 1.12
    letterSpacing: "-1.2px"
  headline:
    fontFamily: "Vazirmatn, Tahoma, Arial, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-1px"
  brand:
    fontFamily: "Vazirmatn, Tahoma, Arial, sans-serif"
    fontSize: "clamp(18px, 1.45vw, 24px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.3px"
  body:
    fontFamily: "Vazirmatn, Tahoma, Arial, sans-serif"
    fontSize: "clamp(13.78px, 1.05vw, 17.1px)"
    fontWeight: 400
    lineHeight: 1.92
  label:
    fontFamily: "Vazirmatn, Tahoma, Arial, sans-serif"
    fontSize: "clamp(12px, 0.98vw, 16px)"
    fontWeight: 500
  button:
    fontFamily: "Vazirmatn, Tahoma, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    letterSpacing: "-0.1px"
  menu-trigger:
    fontFamily: "Vazirmatn, Tahoma, Arial, sans-serif"
    fontSize: "13.5px"
    fontWeight: 600
rounded:
  input: "10px"
  md: "12px"
  menu-item: "14px"
  tilt-badge: "18px"
  menu-panel: "22px"
  dialog: "24px"
  capsule-mobile: "26px"
  pill: "999px"
  circle: "50%"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  section: "28px"
components:
  button-cta-glass:
    backgroundColor: "{colors.navy-action}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "46px"
    typography: "{typography.button}"
  button-menu-glass:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
    typography: "{typography.menu-trigger}"
  search-spotlight:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "7px 14px 7px 7px"
    width: "min(100%, 540px)"
  search-submit-orb:
    backgroundColor: "{colors.navy-action}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    size: "44px"
  button-primary:
    backgroundColor: "{colors.primary-action}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "58px"
    typography: "{typography.button}"
  menu-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.menu-panel}"
    padding: "8px"
    width: "248px"
  feature-capsule:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "16px 18px 16px 16px"
  feature-badge-tilt:
    backgroundColor: "{colors.navy-action}"
    textColor: "{colors.surface}"
    rounded: "{rounded.tilt-badge}"
    size: "54px"
  dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.dialog}"
    padding: "36px"
    width: "min(92%, 560px)"
---

# Design System: ایران ماشینری

## Overview

**Creative North Star: «اتاق فرمان صنعت»**

ایران ماشینری اتاق فرمانی آرام، دقیق و مدرن برای صنعت ماشین‌سازی است. روی بوم مه‌آلود سرد (`#dce8f2` تا `#e4eff8`)، عناصر کنترلی به‌صورت کپسول‌های شیشهٔ مایع (Liquid Glass) شناور می‌شوند تا بدون شلوغی بصری، تمرکز روی عنوان اصلی، جست‌وجوی سریع و صحنهٔ صنعتی باقی بماند.

نارنجی نشان‌گر هویت و اقدام اصلی است اما سهم آن محدود و حساب‌شده است؛ در بخش‌های غیرمحوری، سرمه‌ای عمیق (`#13283f` / `#152a41`) و لایه‌های نیمه‌شفاف سفید هدایت نگاه کاربر را بر عهده می‌گیرند. تایپوگرافی کاملاً با **Vazirmatn** و جهت راست‌به‌چپ (RTL) اجرا می‌شود تا دقت صنعتی و خوانایی فارسی هم‌زمان حفظ شود.

**Key Characteristics:**
- زمینهٔ مه‌آلود سرد و یکدست به‌جای کارت‌بندی هر ردیف.
- کنترل‌های شناور کپسولی با بافت **Liquid Glass** (شفافیت، محوشدگی پس‌زمینه، حاشیهٔ براق بالایی و سایهٔ ملایم).
- سربرگ خلوت و تک‌عمل‌محور: نشان برند فقط در دسکتاپ، کپسول **منو** با زیرمنوی شیشه‌ای و دکمهٔ **ثبت شرکت** سرمه‌ای دودی.
- تیتر تک‌خطی در دسکتاپ با کنتراست واضح میان سرمه‌ای عمیق و نارنجی مرجع (`#f64403`).

## Colors

پالت رنگی بر پایهٔ تضاد آرام میان زمینهٔ آبی-خاکستری سرد، مرکب سرمه‌ای عمیق و جرقه‌های دقیق نارنجی صنعتی ساخته شده است.

### Primary
- **Reference Brand Orange** (`#f64403`): کمان لوگو، واژهٔ «ماشینری» در تیتر اصلی، حالت بازِ دکمهٔ منو، هاور گزینه‌های زیرمنو و هاور دکمهٔ گرد جست‌وجو.
- **Industrial Action Orange** (`#fa5607`): دکمهٔ اصلی `.primary` و آیکون فهرست داخل پنجرهٔ گفت‌وگو.
- **Benefit Stroke Orange** (`#f85b10`): خط‌کش آیکون‌های ردیف مزیت‌ها.
- **CTA Arrow Ember** (`#ff6a22`): فلش داخل کپسول سرمه‌ای دودی «ثبت شرکت».
- **Deep Action Hover** (`#d93800`): انتهای گرادیان هاور دکمهٔ گرد جست‌وجو.

### Neutral
- **Command Navy Ink** (`#13283f`): متن اصلی، پایهٔ لوگو، تیتر صفحه و رنگ متن منو.
- **Softened Brand Ink** (`#1f3750`): متن برند در سربرگ دسکتاپ برای حضور آرام‌تر.
- **Smoked Navy Action** (`#152a41`): پایهٔ دکمه‌های عادی و گرادیان شیشه‌ای دکمهٔ «ثبت شرکت».
- **Calm Nav Slate** (`#4a627a`): لینک‌های ناوبری خطی در صورت استفاده.
- **Editorial Body Slate** (`#4e6379`): متن توضیحی زیر تیتر اصلی.
- **Subdued Caption Slate** (`#596e83`): زیرعنوان مزیت‌ها.
- **Placeholder Slate** (`#6b8096`): متن راهنمای جست‌وجو (placeholder) در کادر ورودی.
- **Soft Border Mist** (`#bfcfdd`) و **Divider Hairline** (`#c1d1df`): خطوط جداکنندهٔ افقی و عمودی ردیف مزیت‌ها.
- **Mist Canvas Gradient** (`#dce8f2` → `#ebf2f7` → `#e4eff8`): پس‌زمینهٔ کل صفحه با زاویهٔ ۱۱۵ درجه.
- **Pure White Surface** (`#ffffff`): سطح پنجره‌های گفت‌وگو و مبنای لایه‌های نیمه‌شفاف شیشهٔ مایع.
- **Focus Ring Amber** (`#fa7029`): حلقهٔ فوکوس صفحه‌کلید (`outline: 3px`).

**The Orange Is Action Rule.** نارنجی را برای هویت نشان، واژهٔ کلیدی تیتر، آیکون‌های مزیت و اقدام اصلی نگه دارید؛ هیچ سطح بزرگی را با نارنجی پر نکنید.

**The Mist Foundation Rule.** زمینهٔ مه‌آلود سرد را بدون کارت‌های مات اضافی حفظ کنید تا لایه‌های شیشهٔ مایع و صحنهٔ سه‌بعدی به‌درستی بدرخشند.

## Typography

**Display, Body & UI Font:** `Vazirmatn, Tahoma, Arial, sans-serif` — تنها خانوادهٔ تایپوگرافی محصول است که خوانایی بالای فارسی را با هندسهٔ صنعتی تمیز ترکیب می‌کند.

### Hierarchy
- **Display (`h1`)** (`900`, `clamp(36px, 4.4vw, 72px)`, `line-height: 1.12`, `letter-spacing: -1.2px`): تیتر اصلی تک‌خطی در دسکتاپ («ایران ماشینری»)؛ در عرض `≤ 760px` به `clamp(32px, 8.8vw, 48px)` تغییر کرده و آزادانه دوخطی می‌شود.
- **Headline (`dialog h2`)** (`800`, `30px`, `letter-spacing: -1px`): عنوان پنجره‌های گفت‌وگو.
- **Brand (`.site-header .brand`)** (`700`, `clamp(18px, 1.45vw, 24px)`, `line-height: 1.2`, `letter-spacing: -0.3px`): نوشتار برند کنار نشان در دسکتاپ.
- **Body (`.copy p`)** (`400`, `clamp(13.78px, 1.05vw, 17.1px)`, `line-height: 1.92`, `max-width: 27em`): توضیح کوتاه و موجز زیر تیتر اصلی؛ در موبایل وسط‌چین با `max-width: 360px`.
- **Label (`.benefit small`)** (`500`, `clamp(12px, 0.98vw, 16px)`): توضیح کوتاه زیرعنوان مزیت‌ها (`11px` در موبایل).
- **Button (`.company-registration-cta`, `.btn`)** (`700`, `14px`, `letter-spacing: -0.1px`): برچسب اقدامات اصلی و کپسول «ثبت شرکت».
- **Menu Trigger (`.mobile-menu summary`)** (`600`, `13.5px`): برچسب کپسول «منو» در کنار آیکون دومیل‌ای متحرک.

**The Persian Clarity Rule.** سلسله‌مراتب را با اندازه، وزن و فاصلهٔ خطوط بسازید؛ در متن‌های بدنه از فاصله‌گذاری فشرده یا حروف‌چینی تزئینی پرهیز کنید.

## Layout

- **کانتینر اصلی (`.wrap`):** `width: min(89%, 1510px)`؛ در عرض `≤ 1100px` برابر `92%` و در `≤ 760px` دوباره `89%`.
- **سربرگ (`.site-header`):** چینش افقی RTL با ارتفاع کمینهٔ `clamp(82px, 10.6vh, 106px)` و `padding: 18px 0`؛ شامل خوشهٔ برند + منو در یک سو و کپسول «ثبت شرکت» در سوی دیگر. در عرض `≤ 940px` برند پنهان می‌شود و سربرگ به ردیف خلوت بدون خط پایین (`min-height: 66px`, `padding: 16px 0`) تبدیل می‌شود.
- **بخش اصلی (`main`):** شبکهٔ دو ستونه با نسبت `59%` (صحنهٔ سه‌بعدی در `direction: ltr`) و `41%` (محتوای متنی RTL). در عرض `≤ 940px` نسبت `56% / 44%` و در `≤ 760px` ستون عمودی `column-reverse` (متن در بالا، صحنه در پایین).
- **ردیف امکانات (`.im-capsules`):** شبکهٔ ۴ ستونه در دسکتاپ با `gap: 16px` و `margin: 16px 0 40px`؛ در عرض `≤ 1180px` به ۲×۲ (`gap: 14px`) و در `≤ 580px` به تک‌ستونه (با `border-radius: 26px`) تبدیل می‌شود.
- **نقاط شکست (Breakpoints):** `1180px` (تبدیل `.im-capsules` به ۲ ستون)، `1100px` (فشرده‌سازی فاصله‌ها)، `940px` (مخفی‌سازی برند در سربرگ)، `760px` (چیدمان عمودی و وسط‌چین)، `580px` (تک‌ستونه‌شدن `.im-capsules`)، `420px` (کاهش عرض دکمهٔ CTA به `108px` و ارتفاع `42px`).

## Elevation & Depth

عمق صفحه از لایه‌بندی نوری شیشهٔ مایع (Liquid Glass) و سایه‌های بسیار نرم آبی-سرمه‌ای می‌آید، نه از سایه‌های سنگین یا کارت‌های مات.

**Shadow Vocabulary:**
- **Spotlight Glass Bar:** `0 14px 34px rgba(19,40,63,.08), 0 2px 6px rgba(19,40,63,.04), inset 0 1px 1.5px rgba(255,255,255,.96), inset 0 -1px 1px rgba(19,40,63,.05)` — روی نوار جست‌وجوی اصلی.
- **Liquid Feature Capsule:** `0 16px 32px -12px rgba(19,40,63,.13), 0 3px 8px rgba(19,40,63,.04), inset 0 1.5px 2px #fff, inset 0 -1px 2px rgba(19,40,63,.06)` — روی کپسول‌های امکانات `.im-cap`.
- **Tilted Volumetric Badge (Navy / Orange):** `0 10px 20px -6px rgba(19,40,63,.35)` (سرمه‌ای) و `0 10px 20px -6px rgba(246,68,3,.42)` (نارنجی) — روی نشان‌های حجمی زاویه‌دار داخل هر کپسول.
- **Glass Capsule Trigger:** `0 8px 24px rgba(19,40,63,.08), 0 1px 2px rgba(19,40,63,.05), inset 0 1px 1px rgba(255,255,255,.94), inset 0 -1px 1px rgba(19,40,63,.06)` — روی کپسول «منو».
- **Glass Dropdown Panel:** `0 22px 48px rgba(19,40,63,.16), 0 4px 12px rgba(19,40,63,.06), inset 0 1px 1px rgba(255,255,255,.96), inset 0 -1px 2px rgba(19,40,63,.06)` — روی پنل بازشدهٔ منو.
- **Smoked Navy CTA:** `0 6px 16px rgba(19,40,63,.11), inset 0 1px 1px rgba(255,255,255,.3)` — روی دکمهٔ «ثبت شرکت».
- **Modal Dialog:** `0 18px 90px #13283f33` همراه با پس‌زمینهٔ محو `backdrop-filter: blur(6px)`.

**The Intentional Depth Rule.** عمق و محوشدگی پس‌زمینه (`backdrop-filter`) را فقط برای کنترل‌های شناور شیشه‌ای و لایه‌های بازشده به کار ببرید؛ به متن اصلی سایه ندهید.

## Shapes

- **کپسول کامل (`999px`):** زبان غالب عناصر تعاملی شامل کپسول «منو»، دکمهٔ «ثبت شرکت»، نوار جست‌وجوی Spotlight، دکمهٔ گرد ارسال جست‌وجو و کپسول‌های امکانات `.im-cap` (در موبایل `≤ 580px` برابر `26px`).
- **نشان حجمی زاویه‌دار (`18px`):** قاب `54px × 54px` با چرخش متناوب `-8deg` / `+7deg` داخل کپسول‌های امکانات که از ساقهٔ سفید و قوس نارنجی لوگو الهام گرفته است.
- **پنل شیشه‌ای بازشونده (`22px`):** پنل شناور منو با آیتم‌های داخلی `14px`.
- **پنجرهٔ گفت‌وگو (`24px`):** بزرگ‌ترین لایهٔ شناور صفحه.
- **اجزای استاندارد (`12px` / `10px`):** دکمه‌های کلاسیک و فیلدهای ورودی داخل دیالوگ.
- **دایره (`50%`):** دکمهٔ بستن دیالوگ (`37px × 37px`).

**The Shape-by-Layer Rule.** کنترل‌های شناور هم‌تراز همگی کپسولی (`999px`) هستند؛ با افزایش ابعاد لایهٔ بازشده، شعاع گوشه در بازهٔ `14px` تا `24px` هماهنگ باقی می‌ماند.

## Components

### 1. Liquid Glass Menu Trigger & Dropdown (`.mobile-menu`)
کپسول شفاف و منعطف که هم در دسکتاپ و هم در موبایل دسترس‌پذیر است.
- **Trigger:** ارتفاع `44px`، `padding-inline: 16px`، `border-radius: 999px`، پس‌زمینهٔ `rgba(255,255,255,.36)` با `backdrop-filter: blur(20px) saturate(190%)` و حاشیهٔ `1px solid rgba(255,255,255,.74)`.
- **Icon (`.menu-bars`):** دو خط افقی `18px` و `12px` که در حالت باز (`[open]`) به `×` می‌چرخند.
- **Open State:** رنگ متن و آیکون به `#f64403` تغییر می‌کند و حاشیه به `rgba(246,68,3,.36)`.
- **Dropdown Panel (`.mobile-menu-panel`):** عرض کمینهٔ `248px`، گوشهٔ `22px`، گرادیان شیشه‌ای با `blur(28px) saturate(210%)`، شامل گزینه‌های دارای آیکون SVG («ناحیهٔ کاربری»، «مقالات»، «ارتباط») و انیمیشن ورود `im-glass-in` (`0.24s`).

### 2. Smoked Navy Liquid Glass CTA (`.company-registration-cta`)
تنها اقدام اصلی سربرگ برای ثبت‌نام شرکت‌ها.
- **شکل و ابعاد:** کپسول `999px`، ارتفاع `46px` (موبایل `44px`، نمایشگرهای کوچک `42px`)، `min-width: 142px`، `padding-inline: 22px`.
- **رنگ و افکت:** گرادیان سرمه‌ای دودی نیمه‌شفاف با `backdrop-filter: blur(20px) saturate(185%)`، متن سفید و فلش نارنجی `#ff6a22`.
- **Hover:** پررنگ‌تر شدن گرادیان، جابه‌جایی عمودی `-1px` و تقویت درخشش داخلی لبهٔ بالا و پایین.

### 3. Frosted Spotlight Capsule Search (`.hero-search`)
نوار جست‌وجوی آرام و لمسی در مرکز توجه بخش متنی.
- **کپسول ورودی (`.hero-search-control`):** حداکثر عرض `540px`، `border-radius: 999px`، `padding: 7px 14px 7px 7px`، گرادیان سفید شفاف با `backdrop-filter: blur(26px) saturate(195%)`؛ کادر ورودی هیچ آیکونی درون خود ندارد و تنها متن راهنما (`#6b8096`) را نشان می‌دهد. فیلد `name="q"` از نوع `search` با `enterkeyhint="search"` و `autocomplete="off"`، متن `14.5px` با وزن `500` و رنگ `#13283f`.
- **Focus-Within:** افزایش شفافیت پس‌زمینه به `0.72` همراه با حلقهٔ ملایم `0 0 0 3px rgba(246,68,3,.14)`.
- **Submit Orb (`.lg-round-submit`):** دکمهٔ گرد `44px × 44px` سرمه‌ای دودی (`rgba(26,51,78,.86) → rgba(15,34,54,.76)` با `blur(16px)`) که تنها آیکون جست‌وجو را در خود دارد: ذره‌بین برداری `18px` (با خطوط سراسری `svg`: `stroke: currentColor` و ضخامت `1.9`) که با `scaleX(-1)` آینه شده است؛ در هاور با گرادیان `#f64403 → #d93800`، `color: #fff` و `scale(1.04)` فعال می‌شود.

### 4. Refined Two-Tone Brand Logo (`.brand svg`)
نشان برداری با نسبت `2.15em × 1.75em` (فقط در دسکتاپ بالای `940px` نمایش داده می‌شود).
- کمان اصلی (`.logo-arch`) به رنگ `#f64403` و پایه/نقطه (`.logo-accent`) به رنگ `#13283f`.

### 5. Tilted Volumetric Feature Capsules (`.im-capsules` / `.im-cap`)
چهار کپسول شیشه‌ای شناور Liquid Glass که مفهوم و هندسهٔ سه‌بعدی هیرو را به بخش امکانات منتقل می‌کنند.
- **کپسول (`.im-cap`):** `border-radius: 999px` (در عرض `≤ 580px` برابر `26px`)، `padding: 16px 18px 16px 16px`، گرادیان سفید شفاف با `backdrop-filter: blur(26px) saturate(210%)` و حاشیهٔ `1px solid rgba(255,255,255,.9)`.
- **نشان زاویه‌دار (`.im-tilt`):** مربع گرد `54px × 54px` با شعاع `18px`، به‌صورت متناوب سرمه‌ای (`#1a3654 → #11263c`, `rotate(-8deg)`) و نارنجی (`#ff6d24 → #e63f00`, `rotate(7deg)`)، با آیکون‌های برداری حجمی دو‌رنگ (`28px`).
- **برچسب و متن:** برچسب کوتاه موضوعی (`.im-cap-tag`, `10.5px`, `#f64403`)، عنوان ضخیم (`800`, `clamp(14px, 1.02vw, 16px)`) و توضیح فشرده (`11.8px`, `#52677d`).
- **Hover:** بالاآمدن `-4px` همراه با `scale(1.015)`، درخشش ملایم نارنجی از لبه و صاف‌شدن زاویهٔ نشان به `rotate(0deg) scale(1.06)`.

### 6. Dialog Modal (`dialog`)
پنجرهٔ گفت‌وگوی شناور برای کاتالوگ، فرم ارتباط و ثبت شرکت؛ عرض `min(92%, 560px)`، شعاع `24px`، پدینگ `36px` (`26px` در موبایل) و فیلدهای با شعاع `10px`.

## Do's and Don'ts

### Do:
- **Do** زبان بصری **Liquid Glass** (شفافیت، `backdrop-filter` و درخشش داخلی لبهٔ بالا) را روی کنترل‌های شناور سربرگ و جست‌وجو یکپارچه حفظ کنید.
- **Do** نشان و نام برند (`.site-header .brand`) را فقط در عرض بالای `940px` نشان دهید تا سربرگ موبایل خلوت بماند.
- **Do** نسبت آرام زمینهٔ مه‌آلود (`#dce8f2` → `#e4eff8`)، مرکب سرمه‌ای (`#13283f`) و تأکید محدود نارنجی مرجع (`#f64403`) را رعایت کنید.
- **Do** جهت راست‌به‌چپ (`dir="rtl"`) و خوانایی **Vazirmatn** را در تمام اجزای متنی حفظ کنید و `direction: ltr` را فقط به صحنهٔ سه‌بعدی محدود سازید.
- **Do** ادعاهای متن صفحه را با `PRODUCT.md` هماهنگ و بدون ادعای اثبات‌نشده نگه دارید.

### Don't:
- **Don't** نارنجی را به‌عنوان زمینهٔ گسترده یا روی چند عنصر هم‌تراز به کار نبرید؛ کپسول «ثبت شرکت» و دکمهٔ ارسال جست‌وجو باید در حالت عادی سرمه‌ای دودی بمانند.
- **Don't** به عناصر ثابت تزئینی یا متن اصلی سایه و حاشیهٔ ضخیم بدهید؛ برای بخش امکانات از همان کپسول‌های نیمه‌شفاف Liquid Glass (`.im-cap`) با نشان‌های زاویه‌دار استفاده کنید، نه کارت‌های مات سنگین.
- **Don't** ناوبری خطی تکراری و خط جداکنندهٔ عمودی را به سربرگ برگردانید؛ ساختار فعلی تک‌کپسول **منو** را حفظ کنید.
- **Don't** دکمه‌ها یا برچسب‌های فارسی را طوری فشرده کنید که خوانایی یا فضای لمس `44px` از بین برود.
