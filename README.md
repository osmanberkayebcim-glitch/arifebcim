# Arif Ebcim — Manevi Danışmanlık Web Sitesi

Astro + Tailwind CSS ile kurulmuş, statik çıktı veren, mobil öncelikli ve SEO uyumlu site.
Tüm dönüşüm WhatsApp'a (`wa.me/905519368343`) hazır mesajlarla yönlenir.

## Kurulum

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # dist/ klasörüne statik çıktı
npm run preview   # build çıktısını yerelde önizle
npm run icons     # logo/favicon/og-image dosyalarını yeniden üret
```

Node 20+ gerekir.

## İçerik güncelleme — tek dosya: `src/data/site.ts`

Tüm metinler, fiyatlar, linkler ve WhatsApp mesaj şablonları buradadır. Kod değiştirmeye gerek yoktur.

| Ne değişecek? | Nerede? |
|---|---|
| Seans fiyatı / indirimi | `SESSION.price` (`oldPrice`, `newPrice`, `discount`, `pricingText`) |
| Set fiyatları | `COMMON_PRICE` (üç set için ortak) veya her setin kendi `price` alanı |
| WhatsApp numarası | `WA_NUMBER` (ülke koduyla, `+` olmadan) |
| Hazır WhatsApp mesajları | `MSG` |
| SSS | `FAQ` |
| Instagram takipçi sayısı | `SITE.instagram.followers` / `posts` |
| TikTok adresi | `SITE.tiktok` |
| Biyografi (Arif Ebcim kimdir?) | `BIO` |
| Yasal uyarı | `LEGAL` (kelimesi kelimesine; yumuşatmayın) |
| Yeni set ekleme | `SETS` dizisine yeni bir nesne ekleyin → `/setler/<slug>` sayfası otomatik oluşur. Yeni bir `MSG` anahtarı da ekleyin. |

> Fiyat değiştirirken `pricingText` cümlesini de güncelleyin (ör. "5.000 lira yerine %40 indirimle 3.000 liradır.").

## Fotoğraflar ve görseller

Tüm görseller `src/assets/` altındadır ve **tek bir dosyadan** bağlanır: `src/data/images.ts`. Astro build sırasında AVIF/WebP ve farklı boyutlar (`srcset`) üretir.

| Görsel | Dosya | Nerede kullanılıyor |
|---|---|---|
| Portre | `src/assets/arif-ebcim.jpg` | Ana sayfa hero, mobil avatar |
| Ayakta / oturan fotoğraf | `src/assets/photos/arif-ayakta.jpg`, `arif-oturan.jpg` | Hakkımda bölümü, `/seans` hero |
| Online seans | `src/assets/photos/online-seans.jpg` | Hakkımda, `/seans` |
| Bilinçaltı görseli | `src/assets/photos/bilincalti.jpg` | Alıntı bölümlerinin arka planı |
| Set kapakları | `src/assets/sets/<slug>.jpg` | Set kartları ve set sayfası hero |
| Reels kapakları | `src/assets/reels/<reelId>.jpg` | Video kartları (tıklayınca Instagram yüklenir) |

Görseli değiştirmek için aynı isimle dosyanın üzerine kaydedin. Yeni reel eklerken `VIDEOS` (site.ts) ve `REEL_COVERS` (images.ts) birlikte güncellenir; kapak yoksa desenli yedek tasarım görünür.

## Renk paleti

Site tek bir temayla (gündüz paleti) çalışır: açık krem yüzeyler, lacivert vurgu bölümleri ve altın detaylar. Renkler `src/styles/global.css` → `@theme` bloğunda CSS değişkeni olarak tanımlıdır.

## Biyografi ve sosyal medya

- "Arif Ebcim kimdir?" metni `src/data/site.ts` → `BIO` içindedir (Canva sitesindeki metin, kelimesi kelimesine). Ana sayfadaki Hakkımda bölümünde (`#hakkimda`) gösterilir.
- Instagram ve TikTok adresleri `SITE.instagram` ve `SITE.tiktok` alanlarındadır; hero, mobil menü, Hakkımda bölümü, footer ve JSON-LD (`sameAs`) buradan beslenir.

## Logo ve ikonlar

`npm run icons` → `scripts/generate-icons.mjs` çalışır ve şunları üretir:

- `public/logo/monogram-{gold,dark,white}.svg` — rub el hizb + iç içe "AE"
- `public/logo/logo-horizontal-gold-on-dark.svg`, `-dark-on-light.svg`, `-white.svg` (yazılar path'e çevrilmiştir; font gerekmez)
- `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`
- `public/og-image.jpg` (1200×630)

## Deploy

**Vercel:** Repoyu Vercel'e bağlayın; `vercel.json` hazırdır (framework: astro, `dist`). Ya da `npx vercel --prod`.

**Netlify:** Repoyu bağlayın; `netlify.toml` hazırdır (build: `npm run build`, publish: `dist`). Ya da `npx netlify deploy --prod --dir=dist`.

Yayından önce alan adını iki yerde güncelleyin: `astro.config.mjs` → `site` ve `src/data/site.ts` → `SITE.url`.

## Teknik notlar

- **Animasyonlar:** Hero ve beliren öğeler saf CSS + IntersectionObserver ile çalışır. GSAP/ScrollTrigger (zaman çizelgesi, kelime kelime alıntı, paralaks), Lenis (yalnızca masaüstü) ve altın toz parçacıkları `requestIdleCallback` ile tembel yüklenir. Parçacıklar `hardwareConcurrency <= 4` olan cihazlarda kapalıdır.
- **`prefers-reduced-motion`:** Tüm hareketli animasyonlar kapanır, yalnızca opaklık geçişleri kalır; GSAP/Lenis/parçacıklar hiç yüklenmez.
- **Açılış animasyonu:** Logo çizimi + perde, oturumdaki ilk ziyarette (sessionStorage) yalnızca ana sayfada, toplam ~1,8 sn.
- **Sayfa geçişleri:** Tarayıcının yerel çapraz belge View Transitions'ı (`@view-transition`) — JS yükü yok.
- **Instagram videoları:** Tıkla-yükle (facade); Instagram iframe'i yalnızca oynat'a basılınca yüklenir.
- **Dönüşüm takibi:** Her WhatsApp tıklaması `dataLayer.push({ event: 'whatsapp_click', source, message_key })` gönderir. GTM/GA eklendiğinde hazırdır. Analitik eklerseniz `SITE.analyticsEnabled = true` yapın → eşit ağırlıklı "Reddet / Kabul et" çerez bandı görünür.
- **Hızlı İletişim formu:** Sunucuya veri göndermez; alanları birleştirip WhatsApp mesajı oluşturur.
- **SEO:** Sayfa başına benzersiz title/description, canonical, Open Graph/Twitter, JSON-LD (`WebSite`, `Person`, `ProfessionalService`, `Service`+`Offer`, set başına `Product`+`Offer`, `FAQPage`, `BreadcrumbList`), `sitemap-index.xml`, `robots.txt`.

## Yapılacaklar (TODO)

- [ ] **Alan adı:** `astro.config.mjs` → `site` ve `src/data/site.ts` → `SITE.url` (şu an `https://www.arifebcim.com` varsayıldı).
- [ ] **Fotoğraf kalitesi:** Görseller Arif Bey'in mevcut Canva sitesinden ve Instagram reels kapaklarından alındı. Mümkünse orijinal yüksek çözünürlüklü dosyalarla değiştirin (aynı dosya adlarıyla).
- [ ] **Kutsal Bilgelik seti:** açıklama metinleri, blokaj listesi, fiyat ve tanıtım videosu (`SETS` içindeki `kutsal-bilgelik` kaydı). Şu an sayfa kapak görselindeki bilgilerle ("19 bölüm, 40 ses kaydı") ve "Bilgi Al" butonuyla yayında; fiyat girilince `Product` şeması otomatik eklenir.
- [ ] **Setlerin teslim şekli** (SSS'deki "Setler nasıl teslim ediliyor?" cevabı) — Arif Bey'e sorulacak.
- [ ] **KVKK veri sorumlusu bilgileri:** açık adres (`KVKK.controller.address`). Sitede şu an "TODO" yazısı görünüyor. (E-posta `arifebcim@hotmail.com` olarak eklendi; `SITE.email`.) KVKK metni bir şablondur; yayın öncesi hukuki kontrol önerilir.
- [ ] Yayından sonra JSON-LD'yi [Google Rich Results Test](https://search.google.com/test/rich-results) ile kontrol edin ve sitemap'i Search Console'a gönderin.
