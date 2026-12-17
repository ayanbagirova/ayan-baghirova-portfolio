import type { Dictionary } from "./types";

export const az: Dictionary = {
  skip: "Məzmuna keç",
  nav: {
    about: "Haqqımda",
    experience: "Təcrübə",
    projects: "Layihələr",
    contact: "Əlaqə",
    letsTalk: "Gəlin danışaq",
    primary: "Əsas naviqasiya",
    openMenu: "Menyunu aç",
    closeMenu: "Menyunu bağla",
  },
  lang: { label: "Dil" },
  hero: {
    titleBefore: "Mən {name}. Müasir",
    titleHighlight: "veb tətbiqlər",
    titleAfter: " yaradıram.",
    intro:
      "Frontend Proqramçı olaraq, UI/UX dizaynlarını sürətli, əlçatan və interaktiv rəqəmsal təcrübələrə çevirirəm.",
    cta: "Layihələrə bax",
    scroll: "Aşağı sürüşdür",
    scrollAria: "Haqqımda bölməsinə keç",
    jobTitle: "Frontend Proqramçı",
  },
  about: {
    eyebrow: "(01) Haqqımda",
    heading:
      "Dizaynları responsiv və interaktiv təcrübələrə çevirən frontend developer.",
    bio: [
      "Mən biznes informatika üzrə məzunu, frontend proqramlaşdırma və müasir, istifadəçi dostu veb tətbiqlərin yaradılmasına güclü marağım var. UI/UX dizaynlarını responsiv və interaktiv rəqəmsal təcrübələrə çevirməyi sevirəm.",
      "Texniki bacarıqlarımı davamlı olaraq inkişaf etdirir və yeni texnologiyaları araşdırıram.",
    ],
    stats: {
      projects: "Seçilmiş layihələr",
      tools: "Alətlər və texnologiyalar",
      experience: "Staj və təcrübə",
      degree: "Biznes informatika",
    },
  },
  tools: {
    eyebrow: "(02) Alətlər və texnologiyalar",
    heading: "Hər gün istifadə etdiyim alətlər.",
  },
  experience: {
    eyebrow: "(03) Təcrübə",
    heading: "Harada yaratmışam.",
    items: [
      {
        title: "Frontend Proqramçı",
        subtitle: "Webluna Software",
        period: "Təcrübə",
        points: [
          "Müasir frontend texnologiyaları ilə responsiv vebsaytlar hazırladım.",
          "Figma dizaynlarını işlək veb interfeyslərə çevirdim.",
          "Frontend və backend inteqrasiyası ilə işlədim.",
        ],
        tags: ["React", "TypeScript", "Figma"],
      },
      {
        title: "Frontend Proqramçı",
        subtitle: "Globalsfot",
        period: "Təcrübə",
        points: [
          "HTML, CSS, JavaScript, React və digər texnologiyalardan istifadə edərək veb tətbiqlər yaratdım.",
        ],
        tags: ["HTML", "CSS", "JavaScript", "React", "Next"],
      },
    ],
  },
  education: {
    eyebrow: "(04) Təhsil",
    heading: "Harada öyrənmişəm.",
    items: [
      {
        title: "Biznes informatika",
        subtitle: "ASOIU",
        period: "Universitet",
        points: [
          "Azərbaycan Dövlət Neft və Sənaye Universiteti. Biznes biliklərini informasiya texnologiyaları ilə birləşdirən ixtisas.",
        ],
        tags: ["Biznes informatika", "İnformasiya texnologiyaları"],
      },
      {
        title: "Frontend Proqramlaşdırma",
        subtitle: "Matrix Academy",
        period: "Kurs",
        points: [
          "Müasir, responsiv veb interfeyslərin yaradılmasına yönəlmiş frontend inkişaf təlimi.",
        ],
        tags: ["HTML", "CSS", "JavaScript", "React", "Next"],
      },
    ],
  },
  projects: {
    eyebrow: "/Layihələr",
    heading: "Seçilmiş işlər",
    view: "Layihəyə bax",
    techLabel: "İstifadə olunan texnologiyalar",
    bySlug: {
      marketo: {
        category: "Veb-sayt",
        description:
          "PHP MVC arxitekturası və əl ilə hazırlanmış responsiv interfeys üzərində qurulmuş çoxsəhifəli veb tətbiq.",
        overview:
          "Marketo MVC şablonu ətrafında qurulmuş veb tətbiqdir. Məqsəd ön tərəfdə sürətli və səliqəli interfeys, arxa tərəfdə isə layihənin asan genişlənməsi üçün model, görünüş və kontrollerlərin düzgün ayrılması idi.",
        features: [
          "Mobil cihazdan geniş ekranlara qədər uyğunlaşan responsiv dizaynlar",
          "Məlumat, məntiq və təqdimatı ayıran MVC strukturu",
          "HTML, CSS və JavaScript ilə yazılmış interaktiv interfeys davranışı",
          "Bütün səhifələrdə ardıcıl və təkrar istifadə olunan üslub",
        ],
        role: [
          "HTML, CSS və JavaScript ilə responsiv ön tərəfi hazırladım",
          "Görünüşləri real məlumatlarla əlaqələndirmək üçün PHP MVC arxa tərəfi ilə işlədim",
        ],
      },
      "uluturan-prime": {
        category: "Veb-sayt",
        description:
          "HTML, CSS, JavaScript və PHP MVC arxa tərəfi ilə hazırlanmış responsiv vebsayt.",
        overview:
          "Uluturan Prime responsiv interfeysi PHP MVC bazası ilə birləşdirən real vebsaytdır. Əsas diqqət dizaynı dəqiq və istifadəçi yönümlü interaksiyalara çevirməyə yönəldilib.",
        features: [
          "Dəqiq və tam responsiv interfeys",
          "Səhifə məntiqinin idarə olunması üçün PHP MVC arxitekturası",
          "Ağır asılılıqlar olmadan yüngül JavaScript interaksiyaları",
          "Təmiz, semantik markup",
        ],
        role: [
          "İnterfeysi dizayn əsasında hazırladım",
          "PHP tərəfində frontend və backend inteqrasiyasını həyata keçirdim",
        ],
      },
      "matrix-academy": {
        category: "Veb-sayt",
        description:
          "Frontend təcrübəm zamanı React və TypeScript ilə hazırladığım Matrix Academy vebsaytı.",
        overview:
          "React və TypeScript ilə hazırlanmış Matrix Academy üçün müasir vebsayt. Figma dizaynlarını təkrar istifadə olunan komponentlərə çevirdim və interfeysin backend məlumatları ilə inteqrasiyası üzərində işlədim.",
        features: [
          "React və TypeScript ilə komponent əsaslı arxitektura",
          "Figma dizaynları əsasında responsiv layoutlar",
          "Frontend və backend inteqrasiyası",
          "Çoxdilli dəstəyə hazır marşrutlaşdırma",
        ],
        role: [
          "Müasir frontend texnologiyaları ilə responsiv səhifələr hazırladım",
          "Figma dizaynlarını işlək veb interfeyslərə çevirdim",
          "Frontend və backend inteqrasiyası üzərində işlədim",
        ],
      },
      "decision-board": {
        category: "Veb tətbiq",
        description:
          "Gündəlik qərarları asanlaşdırmaq üçün hazırlanmış səliqəli, mobil uyğun veb tətbiq.",
        overview:
          "Decision Board qərarları asanlaşdırmaq ideyası üzərində qurulmuş veb tətbiqdir. İstifadəçilərə seçimləri aydın düşünməyə kömək edən sadə və diqqətli interfeys hazırladım və onun mobil və masaüstü ekranlarda hamar işləməsini təmin etdim.",
        features: [
          "Bir tapşırığa yönəlmiş sadə, diqqəti yayındırmayan interfeys",
          "Telefon, planşet və kompüterdə işləyən tam responsiv layout",
          "Komponent əsaslı arxitektura ilə sürətli, interaktiv UI",
          "Sürətli və etibarlı yüklənmə üçün Vercel-də yerləşdirilib",
        ],
        role: [
          "Bütün istifadəçi interfeysini dizayn edib hazırladım",
          "İnteraktiv davranışı və tətbiq məntiqini həyata keçirdim",
          "Layihəni Vercel-də yerləşdirdim",
        ],
      },
    },
  },
  footer: {
    contact: "Əlaqə",
    title: "İdeyanız var? Buyurun əlaqə saxlayın.",
    text: "Sualınız və ya layihəniz var? E-poçtla yazın və ya mesaj göndərin, ehtiyaclarınızı müzakirə edək.",
    button: "Gəlin danışaq",
    rights: "Bütün hüquqlar qorunur.",
  },
  contact: {
    eyebrow: "Əlaqə",
    title: "Gəlin birlikdə nəsə yaradaq.",
    text: "Layihəniz, təklifiniz var, yaxud sadəcə salam demək istəyirsiniz? Mənə yazın, mümkün qədər tez cavab verəcəyəm.",
  },
  form: {
    name: "Ad",
    email: "E-poçt",
    subject: "Mövzu",
    message: "Mesaj",
    phName: "Aysel Məmmədova",
    phEmail: "aysel@company.com",
    phSubject: "Layihə sorğusu",
    phMessage: "Layihəniz haqqında yazın...",
    send: "Mesaj göndər",
    sending: "Göndərilir…",
    success:
      "Təşəkkürlər! Mesajınız göndərildi. Tezliklə sizə cavab verəcəyəm.",
    error:
      "Mesajı göndərərkən xəta baş verdi. Yenidən cəhd edin və ya birbaşa e-poçt göndərin.",
    notConfigured:
      "E-poçt xidməti hələ konfiqurasiya olunmayıb. Zəhmət olmasa birbaşa e-poçt göndərin.",
    errors: {
      nameRequired: "Zəhmət olmasa adınızı daxil edin.",
      emailRequired: "Zəhmət olmasa e-poçtunuzu daxil edin.",
      emailInvalid: "Düzgün e-poçt ünvanı daxil edin.",
      subjectRequired: "Zəhmət olmasa mövzu əlavə edin.",
      messageRequired: "Zəhmət olmasa mesaj yazın.",
      messageShort: "Mesaj ən azı 10 simvol olmalıdır.",
    },
  },
  details: {
    work: "/İşlər",
    type: "Növ",
    year: "İl",
    technologies: "Texnologiyalar",
    links: "Keçidlər",
    live: "Canlı veb-sayt",
    repo: "Repozitoriya",
    overview: "İcmal",
    features: "Əsas xüsusiyyətlər",
    role: "Mənim rolum",
    back: "Layihələrə qayıt",
    next: "Növbəti",
    notFound: "Layihə tapılmadı.",
    notFoundBack: "Ana səhifəyə qayıt",
    previewAlt: "{title} önizləməsi",
  },
};
