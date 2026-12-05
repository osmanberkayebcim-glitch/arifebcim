/**
 * ─────────────────────────────────────────────────────────────
 *  ARİF EBCİM — TÜM SİTE İÇERİĞİ
 *  Metinler, fiyatlar, linkler ve WhatsApp mesaj şablonları burada.
 *  Fiyat / indirim / metin değiştirmek için yalnızca bu dosyayı düzenleyin.
 *  Kaynak: arifebcim.my.canva.site + Instagram @arif_ebcim
 * ─────────────────────────────────────────────────────────────
 */

/* ───────────── WHATSAPP ───────────── */
export const WA_NUMBER = '905519368343';

export const MSG = {
  seans: 'Görüşme/seans talep oluşturmak istiyorum.',
  bilgi: 'Merhaba, seans hakkında bilgi almak istiyorum.',
  setEvlilik: 'Evlilik önündeki engelleri kaldır setini satın almak istiyorum. Teşekkür ederim.',
  setYuva: 'Mutlu bir yuva ve huzurlu yaşam setini satın almak istiyorum. Teşekkür ederim.',
  setBolluk: 'Para, bolluk, bereket setini satın almak istiyorum. Teşekkür ederim.',
  setKutsal: 'Kutsal Bilgelik içsel dönüşüm seti hakkında bilgi almak istiyorum.',
  genel: 'Merhaba Arif Bey, web sitenizden ulaşıyorum.',
} as const;

export type MsgKey = keyof typeof MSG;

export const waLink = (key: MsgKey) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(MSG[key])}`;

export const waLinkText = (text: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

/* ───────────── GENEL ───────────── */
export const SITE = {
  name: 'Arif Ebcim',
  tagline: 'Manevi Danışmanlık',
  // TODO: gerçek alan adı (astro.config.mjs içindeki `site` ile aynı olmalı)
  url: 'https://www.arifebcim.com',
  description:
    'Hayatınızdaki tekrar eden tıkanıklıkların manevi ve atasal köklerini bulun. WhatsApp üzerinden görüntülü manevi danışmanlık seansı.',
  shortAbout:
    'Hayatınızda tekrar eden, çözemediğiniz tıkanıklıkların manevi ve atasal köklerini buluyoruz.',
  phoneDisplay: '0551 936 83 43',
  phoneTel: '+905519368343',
  email: 'arifebcim@hotmail.com',
  instagram: {
    handle: '@arif_ebcim',
    url: 'https://www.instagram.com/arif_ebcim/',
    followers: '16 B+',
    posts: '230+',
  },
  tiktok: {
    handle: '@arif_ebcim',
    url: 'https://www.tiktok.com/@arif_ebcim',
  },
  ogImage: '/og-image.jpg',
  locale: 'tr_TR',
  // Analitik eklenirse true yapın: çerez bandı otomatik görünür.
  analyticsEnabled: false,
} as const;

/* ───────────── NAVİGASYON ───────────── */
export const NAV = [
  { label: 'Ana Sayfa', href: '/' },
  { label: 'Seans', href: '/seans' },
] as const;

/* ───────────── ANA SAYFA ───────────── */
export const HERO = {
  eyebrow: 'Manevi Danışmanlık',
  title: 'Arif Ebcim',
  subtitle:
    'Hayatınızda tekrar eden, çözemediğiniz tıkanıklıkların manevi ve atasal köklerini buluyoruz',
  primaryCta: 'Direkt Benimle İletişime Geç',
  secondaryCta: 'Seans Hakkında Bilgi Al',
  portraitAlt: 'Manevi danışman Arif Ebcim portresi',
};

export const PROBLEMS = {
  title: 'Ne yapsan olmuyor mu?',
  questions: [
    'Ne yapsan işler yolunda gitmiyor mu?',
    'Evliliğinde problemler bitmiyor mu?',
    'Ne yapsan evlenemiyor musun?',
    'Maddi konuda problemler mi yaşıyorsun?',
    'Ruhi sıkıntılar mı yaşıyorsun?',
  ],
  paragraph:
    'Genelde bunların altında şirk, beddua, kadına zulüm, haksız kazanç, büyü, nazar, yerine getirilmemiş adak veya buna benzer manevi konular çıkabiliyor. Bunlar atalardan da aktarılabiliyor. Allah’ın izniyle bu kaynakları tespit edip, bunları manevi çalışmalarla dönüştürmenize rehberlik ediyorum.',
};

export const FOCUS_AREAS = {
  eyebrow: 'Çalışma Alanları',
  title: 'Hangi konularda rehberlik ediyorum?',
  items: [
    { icon: 'roots', title: 'Manevi Kökenler' },
    { icon: 'lineage', title: 'Atasal Aktarımlar' },
    { icon: 'cycle', title: 'Kısır Döngüler' },
    { icon: 'eye', title: 'Büyü veya Nazardan Kaynaklı Sıkıntılar' },
    { icon: 'scale', title: 'Büyük Günahlardan Kaynaklı Problemler' },
  ],
} as const;

/* ───────────── SEANS ───────────── */
export const SESSION = {
  title: 'Görüntülü Görüşme / Seans',
  question: 'Bir görüşmede neler yapıyoruz?',
  stepsTitle: '1 Saatlik Görüşmede / Seansta Neler Var?',
  steps: [
    'Sizinle WhatsApp üzerinden görüntülü bir araya geliyoruz.',
    'Siz bana hayatınızda bir türlü aşamadığınız, ‘Ne yapsam olmuyor’ dediğiniz tıkanıklığı (maddi sorunlar, evlilik problemleri, işlerin ters gitmesi vb.) anlatıyorsunuz.',
    'Ardından bana 20 dakika kadar müsaade ediyorsunuz. Ben de kalp gözüyle bu problemin arkasındaki manevi blokajları, atasal bağları inceliyorum.',
    'Engelleri tespit ettikten sonra, çözümü için hayatınıza dahil etmeniz gereken manevi adımları (istiğfar, sadaka, özel okumalar) size tek tek izah ediyorum.',
    'Aklınızdaki tüm soruları cevaplayıp, birlikte teslimiyetle bir niyet duası ederek görüşmemizi huzurla tamamlıyoruz.',
  ],
  price: {
    label: '1 Saatlik Görüşme / Seans',
    oldPrice: 5000,
    newPrice: 3000,
    discount: '%40 İndirim · Sınırlı Süre',
    pricingText: 'Ücretlendirme: Sınırlı süre için geçerli: 5.000 lira yerine %40 indirimle 3.000 liradır.',
    note: 'Görüşmeden hemen önce ödeme alınmaktadır.',
    cta: 'Görüşme Talep Et',
  },
  seo: {
    title: 'Görüntülü Manevi Danışmanlık Seansı | Arif Ebcim',
    description:
      'WhatsApp üzerinden 1 saatlik görüntülü manevi danışmanlık seansı: manevi blokajlar ve atasal bağlar kalp gözüyle incelenir. Seans ücreti 3.000 ₺.',
  },
};

export const IMPORTANT_NOTE =
  'Çalışmalarımda biyoenerji ve benzeri enerjisel teknikler kullanmıyorum; tamamen dua, manevi farkındalık ve kalp gözü ile ilerliyorum.';

/* ───────────── VİDEOLAR (Instagram Reels) ───────────── */
export const VIDEOS = {
  title: 'Birkaç dakikanı ayırıp videoları izleyebilirsin',
  items: [
    {
      id: 'DXurh2VjZvV',
      url: 'https://www.instagram.com/reel/DXurh2VjZvV/',
      title: 'Bir görüşmede neler yapıyoruz?',
      description:
        'WhatsApp üzerinden görüntülü yapılan 1 saatlik seansın adım adım nasıl ilerlediğini anlatıyorum.',
    },
    {
      id: 'DWv5a0lDcJE',
      url: 'https://www.instagram.com/reel/DWv5a0lDcJE/',
      title: 'Atalardan aktarım ne demek?',
      description:
        'Manevi konuların ve tıkanıklıkların atalardan nasıl aktarılabildiğini anlatıyorum.',
    },
  ],
};

/* ───────────── FELSEFE ───────────── */
export const PHILOSOPHY = {
  short:
    'Biz sadece maddi bir bedenden ibaret değiliz. Manevi bir bedenimiz de var ve frekansımız da var. … İçimizde ne varsa dış dünyamız ona göre şekil alıyor.',
  full: 'Biz sadece maddi bir bedenden ibaret değiliz. Manevi bir bedenimiz de var ve frekansımız da var. Duygularımız, düşüncelerimiz, kelimelerimiz, hal ve hareketlerimiz bu frekansımızı oluşturuyor. Duygu, düşünce ve kelimeler diyorum ya, bunların da belki büyük bir kısmını bilincimizden ziyade bilinçaltımız oluşturuyor. Eğer biz bilinç ve bilinçaltımızı, yani kendi iç dünyamızı dönüştürürsek, duygu, düşünce ve kelimeler değişmeye başlıyor ve biz kendi seçimimizle de bunu desteklersek, inanın ki dış dünyamız da değişmeye, dönüşmeye başlıyor. İçimizde ne varsa dış dünyamız ona göre şekil alıyor.',
};

/* ───────────── SSS ───────────── */
export const FAQ = [
  {
    q: 'Görüşme nasıl yapılıyor?',
    a: 'Görüşmeler WhatsApp üzerinden görüntülü olarak yapılıyor.',
  },
  { q: 'Görüşme ne kadar sürüyor?', a: 'Bir görüşme / seans 1 saat sürüyor.' },
  {
    q: 'Ödeme ne zaman alınıyor?',
    a: 'Ödeme, görüşmeden hemen önce alınmaktadır.',
  },
  {
    q: 'Biyoenerji kullanıyor musunuz?',
    a: 'Hayır. Çalışmalarımda biyoenerji ve benzeri enerjisel teknikler kullanmıyorum; tamamen dua, manevi farkındalık ve kalp gözü ile ilerliyorum.',
  },
  {
    q: 'Setler nasıl teslim ediliyor?',
    // TODO: Arif Bey'e sorulacak — setlerin teslim şekli (ör. WhatsApp üzerinden link, dosya vb.)
    a: 'Set teslimatıyla ilgili ayrıntılar için WhatsApp üzerinden yazabilirsiniz; satın alma sonrasında süreç size ayrıca iletilir.',
  },
  {
    q: 'Hizmet tıbbi tedavi yerine geçer mi?',
    a: 'Hayır. Sunulan danışmanlıklar ve içerikler herhangi bir tıbbi tedavi, klinik psikolojik terapi, teşhis veya dini fetva niteliği taşımaz. Ayrıntılar için Yasal Uyarı sayfasını okuyabilirsiniz.',
    link: { href: '/yasal-uyari', label: 'Yasal Uyarı ve Sorumluluk Reddi' },
  },
];

/* ───────────── SETLER ───────────── */
export interface SetFeature {
  title: string;
  text: string;
  items?: string[];
}

export interface DigitalSet {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  question: string;
  subtitle: string;
  intro: string;
  blockagesIntro: string;
  blockages: string[];
  twoSteps: { lead: string; audio: string; meditation: string; closing: string };
  features: SetFeature[];
  price: { oldPrice: number; newPrice: number; discount: string; pricingText: string } | null;
  video: { id: string; url: string; title: string } | null;
  msgKey: MsgKey;
  ctaLabel: string;
  placeholder?: boolean;
  seo: { title: string; description: string };
}

const TWO_STEPS_LEAD = 'Bu set iki güçlü adımı birleştiriyor';
const COMMON_PRICE = {
  oldPrice: 3000,
  newPrice: 2000,
  discount: '%33 İndirim · Sınırlı Süre',
  pricingText: 'Ücretlendirme: Sınırlı süre için geçerli: 3.000 lira yerine %33 indirimle 2.000 liradır.',
};

export const SETS: DigitalSet[] = [
  {
    slug: 'evlilik',
    name: 'Evlilik Önündeki Engelleri Kaldır Seti',
    shortName: 'Evlilik',
    summary:
      'Evliliğe giden yolu tıkayan görünmez blokajları fark edip çözmen ve ruh eşine alan açman için hazırlanmış set.',
    question:
      'Evlenmek istiyor ama bir türlü o adımı atamıyor ya da hep aynı döngülerin içinde mi kalıyorsun?',
    subtitle: 'Sorun dışarıda değil, bilinçaltında taşıdığın görünmez engellerde olabilir.',
    intro:
      'Tamamen profesyonel bir ortamda, özel olarak hazırlanan bu set; herhangi bir seminer ya da eğitim kaydı değildir. Doğrudan senin içsel dönüşümüne odaklanan, özenle kurgulanmış bir rehberdir.',
    blockagesIntro: 'Evliliğe giden yolunu tıkayan o derin blokajlar aslında çok tanıdık:',
    blockages: [
      'Aile bağlarının görünmez etkileri',
      'Kendini tam olarak tanıyamamak ve kabul edememek',
      'Evlilik kavramını zihninde netleştirememek',
      'Geçmişi ve bazı insanları hâlâ affedememek',
      'İçindeki çocuğu şifalandıramamak',
      'Teslimiyet frekansına geçememek',
      'Allah’ın evrendeki sistemi ile uyumlanamamak',
    ],
    twoSteps: {
      lead: TWO_STEPS_LEAD,
      audio: 'Önce bu blokajları fark edip çözmeni sağlayacak derinlikli sesli anlatımlar.',
      meditation: 'Ardından tüm bu farkındalıkları ruhuna ve bilinçaltına işleyeceğin uygulamalı meditasyonlar.',
      closing:
        'İç dünyanı arındırmak ve ruh eşini hayatına çekmek için ihtiyacın olan her şey bu sette seni bekliyor.',
    },
    features: [
      {
        title: 'Stüdyo Kalitesinde Profesyonel Üretim',
        text: 'Herhangi bir seminer veya canlı eğitim kaydı olmayıp, tamamen profesyonel bir ortamda bu sete özel olarak hazırlanmıştır.',
      },
      {
        title: 'Derinlemesine İçsel Dönüşüm Rehberi',
        text: 'Kişinin evlilik yolundaki görünmez engellerini ve zihinsel kalıplarını doğrudan hedef alan özel bir kurguya sahiptir.',
      },
      {
        title: 'Kapsamlı Blokaj Temizliği',
        text: 'Aşağıdaki alanlarda derin farkındalık sunar:',
        items: [
          'Aile bağlarının bilinçaltındaki etkilerini çözme',
          'Kendini tam tanıma ve öz kabulü sağlama',
          'Evlilik kavramını zihinde netleştirme',
          'Geçmişi ve affedilemeyenleri serbest bırakma',
          'İçindeki çocuğu şifalandırma',
          'Teslimiyet frekansına geçebilme',
          'Allah’ın evrendeki sistemiyle uyumlanabilme',
        ],
      },
      {
        title: 'İki Güçlü Adımdan Oluşan Hibrit Yapı',
        text: '',
        items: [
          'Blokajları fark edip çözmeni sağlayan derinlikli sesli anlatımlar (sesli kitap)',
          'Kazanılan farkındalıkları ruhuna ve bilinçaltına derinlemesine işleyen uygulamalı meditasyonlar',
        ],
      },
      {
        title: 'Hedefe Yönelik Sonuç',
        text: 'İç dünyayı arındırarak doğru ve uyumlu bir ilişkiye (ruh eşine) alan açmayı hedefler.',
      },
    ],
    price: COMMON_PRICE,
    video: {
      id: 'DgGJKt7AT1u',
      url: 'https://www.instagram.com/reel/DgGJKt7AT1u/',
      title: 'Evlilik seti hakkında ayrıntılı bilgi',
    },
    msgKey: 'setEvlilik',
    ctaLabel: 'Seti Satın Al',
    seo: {
      title: 'Evlilik Önündeki Engelleri Kaldır Seti | Arif Ebcim',
      description:
        'Evlilik engeli ve kısmet açılması için sesli anlatımlar ve uygulamalı meditasyonlardan oluşan dijital set. Görünmez blokajları fark et, dönüştür.',
    },
  },
  {
    slug: 'mutlu-yuva',
    name: 'Mutlu Bir Yuva ve Huzurlu Yaşam Seti',
    shortName: 'Mutlu Yuva',
    summary:
      'Huzursuz döngülerden özgürleşmek, mutlu bir yuvayı ve huzurlu bir yaşamı hayatına çekmek için hazırlanmış set.',
    question:
      'Hayatında mutlu bir yuva ve huzurlu bir yaşamın özlemini çekiyor ama bir türlü o dinginliğe ulaşamıyor ya da hep aynı karmaşaların ve huzursuz döngülerin içinde mi kalıyorsun?',
    subtitle:
      'Sorun dışarıda, çevrende ya da şartlarda değil; bilinçaltında huzura ve mutlu bir yuvaya karşı taşıdığın görünmez engellerde olabilir.',
    intro:
      'Tamamen profesyonel bir ortamda, özel olarak hazırlanan bu set; herhangi bir seminer ya da eğitim kaydı değildir. Doğrudan senin içsel dinginliğine ve mutlu yaşam dönüşümüne odaklanan, özenle kurgulanmış bir rehberdir.',
    blockagesIntro:
      'Mutlu bir yuvaya ve huzurlu bir hayata giden yolunu tıkayan o derin blokajlar aslında çok tanıdık:',
    blockages: [
      'Aile köklerinden gelen çatışma kalıpları ve huzursuzluk kodları',
      'Kendini gerçekten mutlu olmayı hak etmiyor gibi hissetmek',
      'Huzurlu bir yaşamın ne olup ne olmadığını zihinde netleştirememek',
      'Geçmişteki kırgınlıklar yüzünden hâlâ duyulan öfke veya mutsuzluk duyguları',
      'İçindeki çocuğun şifalanma ihtiyacı',
      'Teslimiyet frekansına geçememek',
      'Allah’ın evrendeki kusursuz huzur sistemi ile uyumlanamamak',
    ],
    twoSteps: {
      lead: TWO_STEPS_LEAD,
      audio: 'Önce bu huzursuzluk blokajlarını fark edip kökten çözmeni sağlayacak derinlikli sesli anlatımlar.',
      meditation:
        'Ardından tüm bu farkındalıkları ruhuna, hücrelerine ve bilinçaltına işleyeceğin uygulamalı meditasyonlar.',
      closing:
        'İç dünyanı huzur bilinciyle arındırmak, huzursuzluk kalıplarından özgürleşmek ve mutlu bir yuvayı, huzurlu bir yaşamı hayatına çekmek için ihtiyacın olan her şey bu sette seni bekliyor.',
    },
    features: [
      {
        title: 'Mutlu ve Huzurlu Bir Yaşam Özlemi',
        text: 'Hayatında dinginlik ve huzur arayan ancak sürekli karmaşa ve huzursuz döngülerin içinde kalanlar için tasarlanmıştır.',
      },
      {
        title: 'İçsel Engellerin Farkındalığı',
        text: 'Yaşanan sorunların dışsal faktörler değil, bilinçaltında taşınan görünmez engellerden kaynaklanabileceği bilincini uyandırır.',
      },
      {
        title: 'Profesyonel ve Özel Hazırlanmış Rehber',
        text: 'Tamamen profesyonel bir ortamda, doğrudan kişinin içsel dinginliğine ve mutlu yaşam dönüşümüne odaklanan, özenle kurgulanmış bir rehber sunar.',
      },
      {
        title: 'Derin Blokajların Şifalandırılması',
        text: 'Mutlu ve huzurlu bir hayata giden yolu tıkayan derin blokajları (aile köklerinden gelen çatışma kalıpları, değersizlik hissi, huzur kavramının net olmaması, geçmişteki kırgınlıklar, içindeki çocuğun şifalanması, teslimiyet frekansı) ele alır.',
      },
      {
        title: 'Evrensel Huzur Sistemi ile Uyumlanma',
        text: 'Allah’ın evrendeki kusursuz huzur sistemi ile uyumlanma farkındalığına erişimi sağlar.',
      },
      {
        title: 'Derinlikli Sesli Anlatımlar',
        text: 'Huzursuzluk blokajlarını fark edip kökten çözmeyi sağlayacak derinlikli sesli anlatımları içerir.',
      },
      {
        title: 'Uygulamalı Meditasyonlar',
        text: 'Kazanılan farkındalıkları ruha, hücrelere ve bilinçaltına işleyecek uygulamalı meditasyonlar barındırır.',
      },
      {
        title: 'İç Dünya Arınması ve Dönüşüm',
        text: 'İç dünyayı huzur bilinciyle arındırmayı, huzursuzluk kalıplarından özgürleşmeyi ve mutlu bir yuvayı, huzurlu bir yaşamı hayata çekmeyi hedefler.',
      },
    ],
    price: COMMON_PRICE,
    video: {
      id: 'DgHRD0EIWcT',
      url: 'https://www.instagram.com/reel/DgHRD0EIWcT/',
      title: 'Mutlu yuva seti hakkında ayrıntılı bilgi',
    },
    msgKey: 'setYuva',
    ctaLabel: 'Seti Satın Al',
    seo: {
      title: 'Mutlu Bir Yuva ve Huzurlu Yaşam Seti | Arif Ebcim',
      description:
        'Aile köklerinden gelen huzursuzluk kalıplarını fark et ve dönüştür. Sesli anlatımlar ve uygulamalı meditasyonlarla mutlu bir yuva için dijital set.',
    },
  },
  {
    slug: 'bolluk-bereket',
    name: 'Para, Bolluk, Bereket Seti',
    shortName: 'Para, Bolluk, Bereket',
    summary:
      'Kıtlık kalıplarından özgürleşmek, rızık ve bereketi hayatına çekmek için hazırlanmış içsel finansal dönüşüm seti.',
    question:
      'Hayatında bolluk ve bereketi deneyimlemek istiyor ama bir türlü o finansal sıçramayı yapamıyor ya da hep aynı kıtlık döngülerinin içinde mi kalıyorsun?',
    subtitle:
      'Sorun dışarıda, piyasalarda veya ekonomide değil; bilinçaltında paraya ve berekete karşı taşıdığın görünmez engellerde olabilir.',
    intro:
      'Tamamen profesyonel bir ortamda, özel olarak hazırlanan bu set; herhangi bir seminer ya da eğitim kaydı değildir. Doğrudan senin içsel finansal dönüşümüne odaklanan, özenle kurgulanmış bir rehberdir.',
    blockagesIntro: 'Bolluk ve berekete giden yolunu tıkayan o derin blokajlar aslında çok tanıdık:',
    blockages: [
      'Aile köklerinden gelen kıtlık bilinci ve para kodları',
      'Kendini parayı hak etmiyor gibi hissetmek',
      'Paranın ne olup ne olmadığını zihinde netleştirememek',
      'Geçmişte para kayıpları yüzünden hâlâ duyulan pişmanlıklar veya suçluluk duyguları',
      'İçindeki çocuğun güven ihtiyacı',
      'Teslimiyet frekansına geçememek',
      'Allah’ın evrendeki kusursuz rızık sistemi ile uyumlanamamak',
    ],
    twoSteps: {
      lead: TWO_STEPS_LEAD,
      audio: 'Önce bu finansal blokajları fark edip kökten çözmeni sağlayacak derinlikli sesli anlatımlar.',
      meditation:
        'Ardından tüm bu farkındalıkları ruhuna, hücrelerine ve bilinçaltına işleyeceğin uygulamalı meditasyonlar.',
      closing:
        'İç dünyanı para bilinciyle arındırmak, kıtlık kalıplarından özgürleşmek ve bolluğu hayatına çekmek için ihtiyacın olan her şey bu sette seni bekliyor.',
    },
    features: [
      {
        title: 'Bilinçaltı Odaklı Yaklaşım',
        text: 'Finansal sorunların kaynağının dış faktörler (piyasa, ekonomi) değil, bilinçaltındaki görünmez engeller olduğu prensibine dayanır.',
      },
      {
        title: 'İçsel Finansal Dönüşüm',
        text: 'Katılımcının paraya ve berekete karşı taşıdığı köklü blokajları fark edip çözmesini hedefleyen, kişisel bir içsel dönüşüm sürecine odaklanır.',
      },
      {
        title: 'Tamamen Profesyonel ve Özgün Hazırlık',
        text: 'Herhangi bir seminer veya eğitim kaydı olmayıp, doğrudan bu set için stüdyo ortamında özel olarak kurgulanmış ve hazırlanmıştır.',
      },
      {
        title: 'Kapsamlı Blokaj Temizliği',
        text: 'Aşağıdaki temel finansal engelleri hedefler:',
        items: [
          'Aile köklerinden gelen kıtlık bilinci ve para kodları',
          'Değersizlik duygusu ve parayı hak etmeme inancı',
          'Zihindeki para tanımının netleştirilememesi',
          'Geçmişteki para kayıplarına dair pişmanlık ve suçluluk duyguları',
          'İçindeki çocuğun güven ihtiyacının karşılanması',
          'Teslimiyet frekansına geçememe',
          'Allah’ın evrendeki kusursuz rızık sistemi ile uyumlanamama',
        ],
      },
      {
        title: 'İki Güçlü Adım / Metot Birleşimi',
        text: '',
        items: [
          'Derinlikli Sesli Anlatımlar: Finansal blokajları fark ettirip kökten çözmeyi sağlar.',
          'Uygulamalı Meditasyonlar: Edinilen farkındalıkları ruha, hücrelere ve bilinçaltına derinlemesine işler.',
        ],
      },
      {
        title: 'Derin Arınma ve Dönüşüm Hedefi',
        text: 'İç dünyayı para bilinciyle arındırmayı, kıtlık kalıplarından özgürleştirmeyi ve bolluğu hayatın içine çekmeyi mümkün kılacak tüm araçları sunar.',
      },
    ],
    price: COMMON_PRICE,
    video: {
      id: 'DgFx1w9oifP',
      url: 'https://www.instagram.com/reel/DgFx1w9oifP/',
      title: 'Para, bolluk, bereket seti hakkında ayrıntılı bilgi',
    },
    msgKey: 'setBolluk',
    ctaLabel: 'Seti Satın Al',
    seo: {
      title: 'Para, Bolluk, Bereket Seti | Arif Ebcim',
      description:
        'Rızık ve bereketin önündeki manevi blokajları fark et. Kıtlık bilincini dönüştüren sesli anlatımlar ve uygulamalı meditasyonlardan oluşan dijital set.',
    },
  },
  {
    slug: 'kutsal-bilgelik',
    name: 'Kutsal Bilgelik — İçsel Dönüşüm Seti',
    shortName: 'Kutsal Bilgelik',
    summary: 'Bilinçaltını temizle, hayatını yeniden inşa et! 19 bölüm, 40 ses kaydından oluşan içsel dönüşüm seti.',
    // TODO: Kutsal Bilgelik seti — başlık sorusu, alt başlık ve detay metinleri Arif Bey'den alınacak
    question: 'Hayatını dönüştür! Bu set senin için.',
    subtitle: 'Bilinçaltını temizle, hayatını yeniden inşa et! 19 bölüm ve 40 ses kaydından oluşan Kutsal Bilgelik — İçsel Dönüşüm Seti.',
    intro:
      'Setin ayrıntılı içeriği çok yakında bu sayfada olacak. Şimdiden bilgi almak için WhatsApp üzerinden yazabilirsin.',
    blockagesIntro: '',
    blockages: [],
    twoSteps: { lead: '', audio: '', meditation: '', closing: '' },
    features: [
      { title: '40 Ses Kaydı', text: 'Set, 40 ses kaydından oluşmaktadır.' },
      { title: '19 Bölüm', text: 'Ses kayıtları 19 bölüm halinde düzenlenmiştir.' },
      { title: 'Bilinçaltını Temizle', text: 'Bilinçaltını temizle, hayatını yeniden inşa et!' },
      // TODO: diğer özellikler
    ],
    price: null, // TODO: fiyat bilgisi
    video: null, // TODO: tanıtım videosu (Instagram reel linki)
    msgKey: 'setKutsal',
    ctaLabel: 'Bilgi Al',
    placeholder: true,
    seo: {
      title: 'Kutsal Bilgelik — İçsel Dönüşüm Seti | Arif Ebcim',
      description:
        'Kutsal Bilgelik — İçsel Dönüşüm Seti: 40 ses kayıtlık manevi dönüşüm yolculuğu. Ayrıntılar ve bilgi için WhatsApp üzerinden ulaşın.',
    },
  },
];

export const SETS_SECTION = {
  eyebrow: 'Dijital Setler',
  title: 'Kendi iç dünyanı dönüştürmen için hazırlanan setler',
};

/* ───────────── HIZLI İLETİŞİM ───────────── */
export const QUICK_CONTACT = {
  title: 'Hızlı İletişim',
  text: 'Adını ve konunu seç, mesajın WhatsApp’ta hazır gelsin. Bilgileriniz hiçbir sunucuya gönderilmez.',
  subjects: ['Seans', 'Evlilik', 'Mutlu Yuva', 'Bolluk-Bereket', 'Kutsal Bilgelik', 'Diğer'],
};

export const FINAL_CTA = {
  title: 'Hayatını dönüştürmeye bugün başla',
  text: 'Tıkanıklıklarının manevi köklerini birlikte bulalım.',
  cta: 'WhatsApp’tan Yaz',
};

/* ───────────── YASAL UYARI (kelimesi kelimesine) ───────────── */
export const LEGAL = {
  title: 'Yasal Uyarı ve Sorumluluk Reddi Beyanı',
  intro: [
    'Arif Ebcim tarafından sunulan tüm bireysel danışmanlıklar, farkındalık çalışmaları, görüşmeler, meditasyonlar ve dijital/yazılı içerikler; herhangi bir tıbbi tedavi, klinik psikolojik terapi, teşhis veya dini fetva niteliği taşımamaktadır.',
    'Burada paylaşılan bilgiler ve uygulanan yöntemler, tamamen kişisel gelişim, içsel dönüşüm, motivasyon ve yaşam kalitesini artırma amaçlı rehberlik hizmetleridir.',
    'Hizmetlerimizden yararlanan veya içeriklerimizi takip eden kişiler, aşağıdaki şartları peşinen kabul etmiş sayılırlar:',
  ],
  sections: [
    {
      title: 'Sağlık Durumu',
      text: 'Fiziksel veya ruhsal bir rahatsızlığınız, teşhis edilmiş bir psikolojik probleminiz varsa, lütfen öncelikle uzman bir hekime, psikiyatri uzmanına veya klinik psikoloğa başvurunuz. Tıbbi tedavilerinizi aksatmayınız.',
    },
    {
      title: 'Kişisel Sorumluluk',
      text: 'Sunulan seanslar ve bilgiler ışığında hayatınızda alacağınız kararlar, yapacağınız tercihler ve bunların sonuçları tamamen kişinin kendi özgür iradesi ve sorumluluğundadır. Arif Ebcim, bu süreçteki kararlardan veya kişisel algılardan doğabilecek durumlardan hukuki ve cezai olarak sorumlu tutulamaz.',
    },
    {
      title: 'Yaş Sınırı',
      text: 'Sunulan bireysel danışmanlık hizmetleri, aksi özel olarak belirtilmedikçe 18 yaş ve üzeri bireylerin kullanımına uygundur.',
    },
  ],
  summary:
    'Sunulan danışmanlıklar, görüşmeler, meditasyonlar ve dijital içerikler tıbbi tedavi, klinik psikolojik terapi, teşhis veya dini fetva niteliği taşımaz; kişisel gelişim ve içsel dönüşüm amaçlı rehberlik hizmetleridir. Hizmetler 18 yaş ve üzeri bireyler içindir.',
};

/* ───────────── KVKK ───────────── */
export const KVKK = {
  // TODO: veri sorumlusu açık adresi
  controller: {
    name: 'Arif Ebcim',
    address: 'TODO: Açık adres',
    email: 'arifebcim@hotmail.com',
    phone: '0551 936 83 43',
  },
  updated: '2026-12-06',
};

/* ───────── Arif Ebcim kimdir? (Canva sitesindeki biyografi — kelimesi kelimesine) ───────── */
export const BIO = {
  eyebrow: 'Hakkımda',
  title: 'Arif Ebcim kimdir?',
  intro:
    "Arif Ebcim, 1983 Denizli doğumlu, İngilizce Öğretmeni, İngilizce ve İspanyolca dilinde Profesyonel Turist Rehberidir. Hayatını iman ve Kur'an hizmetine adamış, özellikle Risale-i Nur Külliyatı'nın uluslararası alanda tanınması ve tercüme edilmesi faaliyetleriyle bilinen bir isimdir.",
  sections: [
    {
      title: 'Uluslararası Çalışmaları',
      badge: '2002 · 2011',
      text: "2002 yılından bu yana bu alanda hizmet veren Ebcim, 2011 yılında Güney Amerika'ya gitmiş ve orada yaklaşık 5 yıl kadar kalmıştır.",
    },
    {
      title: 'Tercüme ve Neşir Faaliyetleri',
      badge: "2014'ten beri",
      text: "2014 yılından itibaren Risale-i Nur Külliyatı'nın İspanyolca tercümesi, editörlüğü ve neşredilmesi (yayımlanması) süreçleriyle aktif olarak ilgilenmektedir. Bu kapsamda pek çok eserin İspanyolca diline kazandırılmasında emeği geçmiştir.",
    },
  ],
  closing:
    'Son birkaç senedir kendi tecrübe etmiş olduğu bazı manevi tekniklerle insanların hayatlarını daha iyiye dönüştürmelerine rehberlik etmektedir.',
} as const;
