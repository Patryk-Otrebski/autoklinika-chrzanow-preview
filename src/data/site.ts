export const company = {
  name: "AutoKlinika Chrzanów",
  shortName: "AutoKlinika",
  phone: "575 553 222",
  phoneHref: "+48575553222",
  email: "autoklinika.chrzanow@gmail.com",
  address: "ul. Śląska 64A, 32-500 Chrzanów",
  addressShort: "Chrzanów, ul. Śląska 64A",
  addressNote: "teren dawnej kopalni Matylda, 100 m za szlabanem",
  hours: "pon.-pt. 6:00-17:00, sobota 9:00-13:00",
  rating: "4.8",
  reviews: "170 opinii Google"
};

export const images = {
  hero: "https://www.klinika.auto.pl/wp-content/uploads/2026/01/Volkwagen.png.webp",
  bmw: "https://www.klinika.auto.pl/wp-content/uploads/cache/2026/02/IMG_20260210_091858/2834583322.png",
  geometry: "https://www.klinika.auto.pl/wp-content/uploads/cache/2026/02/IMG_20260127_102357-scaled/1346556516.jpg",
  smoke: "https://www.klinika.auto.pl/wp-content/uploads/cache/2026/02/IMG20260129141918-scaled/1985342717.jpg",
  van: "https://www.klinika.auto.pl/wp-content/uploads/cache/2026/02/IMG_20260210_091808/2958967441.png",
  tpms: "https://www.klinika.auto.pl/wp-content/uploads/cache/2026/02/IMG20260107144744-scaled/1972328865.jpg",
  brakes: "https://www.klinika.auto.pl/wp-content/uploads/cache/2026/02/IMG20251230101328-scaled/2125434143.jpg",
  seat: "https://www.klinika.auto.pl/wp-content/uploads/cache/2026/02/IMG20260210100615-scaled/1499299694.jpg",
  balance: "https://www.klinika.auto.pl/wp-content/uploads/cache/2026/02/FB_IMG_1770737042913/500707821.jpg",
  iveco: "https://www.klinika.auto.pl/wp-content/uploads/cache/2026/02/IMG_20260210_091631/1137880566.png",
  clutch: "https://www.klinika.auto.pl/wp-content/uploads/cache/2026/02/IMG20260115185229-scaled/885135906.jpg",
  waterPump: "https://www.klinika.auto.pl/wp-content/uploads/cache/2026/02/Zrzut-ekranu-2026-01-15-103014/4024529317.png",
  wheelDamage: "https://www.klinika.auto.pl/wp-content/uploads/cache/2026/02/FB_IMG_1770737006454/4011318070.jpg",
  engine: "https://www.klinika.auto.pl/wp-content/uploads/cache/2026/02/FB_IMG_1770737016483/325272310.jpg"
};

export const nav = [
  { label: "Start", href: "index.html", key: "home" },
  { label: "Usługi", href: "uslugi.html", key: "services" },
  { label: "Mechanika", href: "mechanika.html", key: "mechanika" },
  { label: "Opony", href: "serwis-opon.html", key: "tyres" },
  { label: "DPF", href: "dpf.html", key: "dpf" },
  { label: "Cennik", href: "cennik.html", key: "pricing" },
  { label: "Galeria", href: "galeria.html", key: "gallery" },
  { label: "Kontakt", href: "kontakt.html", key: "contact" }
];

export type ServiceKey = "mechanika" | "tyres" | "storage" | "vans" | "dpf";

export type Service = {
  key: ServiceKey;
  navKey: string;
  title: string;
  short: string;
  href: string;
  image: string;
  stat: string;
  tag: string;
  heroLine: string;
  intro: string;
  chips: string[];
  scope: string[];
  symptoms: string[];
  benefits: string[];
  faq: Array<[string, string]>;
};

export const services: Record<ServiceKey, Service> = {
  mechanika: {
    key: "mechanika",
    navKey: "mechanika",
    title: "Mechanika pojazdowa",
    short: "Serwis okresowy, hamulce, zawieszenie, rozrządy i diagnostyka.",
    href: "mechanika.html",
    image: images.bmw,
    stat: "fast-fit",
    tag: "Naprawy bieżące",
    heroLine: "Diagnoza przed wymianą części.",
    intro: "Przyjeżdżasz z objawem, my sprawdzamy przyczynę i dopiero wtedy uzgadniamy zakres naprawy.",
    chips: ["olej i filtry", "hamulce", "zawieszenie", "rozrząd", "diagnostyka"],
    scope: [
      "serwis olejowy i eksploatacyjny",
      "klocki, tarcze, zaciski i przewody hamulcowe",
      "wahacze, tuleje, amortyzatory i łożyska",
      "paski, łańcuchy rozrządu, rolki i pompy wody",
      "odczyt błędów i analiza parametrów pracy"
    ],
    symptoms: ["stuki na nierównościach", "piski przy hamowaniu", "check engine", "ściąganie auta", "wycieki pod autem"],
    benefits: ["mniej zgadywania", "jasny zakres przed naprawą", "krótszy postój auta"],
    faq: [
      ["Czy muszę znać przyczynę usterki?", "Nie. Wystarczy opis objawów, a diagnostyka wskaże kierunek naprawy."],
      ["Czy robicie geometrię po zawieszeniu?", "Tak, warsztat posiada urządzenie do geometrii 3D."],
      ["Czy można umówić konkretną godzinę?", "Tak. Najszybciej telefonicznie pod numerem 575 553 222."]
    ]
  },
  tyres: {
    key: "tyres",
    navKey: "tyres",
    title: "Serwis opon / wulkanizacja",
    short: "Wymiana opon, wyważanie, naprawa przebić, zawory i TPMS.",
    href: "serwis-opon.html",
    image: images.balance,
    stat: "bez kolejek",
    tag: "Opony",
    heroLine: "Koła wyważone. Ciśnienie sprawdzone. Auto gotowe.",
    intro: "Szybka obsługa ogumienia z kontrolą stanu opon, felg, zaworów i czujników ciśnienia.",
    chips: ["wymiana opon", "wyważanie", "naprawa przebić", "TPMS", "zawory"],
    scope: [
      "wymiana opon i kompletnych kół",
      "wyważanie kół stalowych i aluminiowych",
      "naprawa ubytku ciśnienia i przebić",
      "wymiana zaworów",
      "obsługa i programowanie czujników TPMS"
    ],
    symptoms: ["ucieka powietrze", "bije kierownica", "kontrolka TPMS", "nierówny bieżnik", "auto pływa w zakrętach"],
    benefits: ["szybka sezonowa wymiana", "kontrola bezpieczeństwa", "możliwość połączenia z geometrią"],
    faq: [
      ["Czy naprawiacie przebite opony?", "Tak, jeśli miejsce uszkodzenia i stan opony pozwalają na bezpieczną naprawę."],
      ["Czy obsługujecie TPMS?", "Tak, warsztat obsługuje i programuje czujniki ciśnienia w kołach."],
      ["Czy trzeba umawiać wymianę?", "Tak, szczególnie w sezonie. Telefon skraca czas oczekiwania."]
    ]
  },
  storage: {
    key: "storage",
    navKey: "services",
    title: "Przechowalnia opon",
    short: "Zostaw komplet w warsztacie i wróć tylko na kolejną wymianę.",
    href: "przechowalnia-opon.html",
    image: images.tpms,
    stat: "sezon",
    tag: "Przechowanie",
    heroLine: "Bez wożenia kół. Bez zajętego garażu.",
    intro: "Komplet opon lub kół zostaje opisany, przechowany i gotowy do montażu przy kolejnej wizycie.",
    chips: ["komplet kół", "same opony", "opis zestawu", "kontrola stanu"],
    scope: [
      "przyjęcie i opis kompletu",
      "kontrola bieżnika i uszkodzeń",
      "sezonowe przechowanie",
      "przygotowanie kompletu do montażu",
      "połączenie z wyważaniem i wymianą"
    ],
    symptoms: ["brak miejsca", "brudny bagażnik", "kilka aut w rodzinie", "sezonowe kolejki"],
    benefits: ["mniej logistyki", "komplet zawsze na miejscu", "łatwiejsze planowanie sezonu"],
    faq: [
      ["Czy można przechować same opony?", "Tak, szczegóły zależą od rozmiaru i dostępności miejsca."],
      ["Czy komplet jest opisany?", "Tak, komplet jest przypisywany do klienta i auta."],
      ["Czy sprawdzacie stan opon?", "Tak, przy wymianie można ocenić bieżnik, wiek i uszkodzenia."]
    ]
  },
  vans: {
    key: "vans",
    navKey: "services",
    title: "Serwis samochodów dostawczych",
    short: "Busy i auta firmowe do 3,2 m wysokości.",
    href: "serwis-samochodow-dostawczych.html",
    image: images.van,
    stat: "do 3,2 m",
    tag: "Dostawcze",
    heroLine: "Mniej postoju. Więcej pracy auta.",
    intro: "Obsługa aut dostawczych, które codziennie pracują i muszą szybko wrócić na trasę.",
    chips: ["busy", "hamulce", "zawieszenie", "diagnostyka", "opony"],
    scope: [
      "serwis okresowy aut dostawczych",
      "hamulce pod obciążeniem",
      "zawieszenie i układ napędowy",
      "diagnostyka komputerowa",
      "wymiana i naprawa opon"
    ],
    symptoms: ["dłuższe hamowanie", "stuki przy obciążeniu", "wibracje", "spadek mocy", "auto stoi zamiast pracować"],
    benefits: ["wjazd do 3,2 m", "zakres pod auta firmowe", "jedno miejsce na mechanikę i opony"],
    faq: [
      ["Czy obsługujecie wysokie busy?", "Tak, do maksymalnej wysokości około 3,2 m."],
      ["Czy można ustalić termin pod flotę?", "Tak. Przy autach firmowych najlepiej zarezerwować termin telefonicznie."],
      ["Czy robicie diagnostykę Iveco?", "Tak, warsztat wykonuje diagnostykę i serwis pojazdów dostawczych."]
    ]
  },
  dpf: {
    key: "dpf",
    navKey: "dpf",
    title: "DPF / filtr cząstek stałych",
    short: "Diagnostyka DPF, czyszczenie, regeneracja i kontrola przyczyny zapychania.",
    href: "dpf.html",
    image: images.smoke,
    stat: "diagnoza",
    tag: "DPF",
    heroLine: "Kontrolka DPF to objaw. Trzeba znaleźć przyczynę.",
    intro: "Sprawdzamy zapełnienie filtra, różnicę ciśnień, temperatury i błędy zanim zaproponujemy czyszczenie lub regenerację.",
    chips: ["kontrolka DPF", "spadek mocy", "częste wypalanie", "większe spalanie", "tryb awaryjny"],
    scope: [
      "diagnostyka poziomu zapełnienia DPF",
      "kontrola czujników ciśnienia i temperatury",
      "analiza warunków wypalania",
      "czyszczenie lub regeneracja filtra",
      "weryfikacja EGR, dolotu, wtrysków i przyczyny sadzy"
    ],
    symptoms: ["kontrolka DPF", "check engine", "spadek mocy", "częste wypalanie", "większe spalanie", "wentylator po zgaszeniu"],
    benefits: ["diagnoza przed decyzją", "mniejsze ryzyko drogiej wymiany", "kontrola parametrów po usłudze"],
    faq: [
      ["Kiedy przyjechać z DPF?", "Gdy pojawia się kontrolka, spadek mocy, częste wypalanie, większe spalanie albo tryb awaryjny."],
      ["Czy samo czyszczenie wystarczy?", "Nie zawsze. Jeśli przyczyna leży w EGR, dolocie lub wtryskach, problem wróci."],
      ["Czy można jeździć z kontrolką DPF?", "Krótko i ostrożnie, ale nie warto odkładać diagnostyki."],
      ["Czy usuwacie DPF?", "Strona promuje diagnostykę, czyszczenie i regenerację, nie usuwanie elementów układu emisji."]
    ]
  }
};

export const gallery = [
  [images.bmw, "BMW na kanale"],
  [images.geometry, "Geometria 3D"],
  [images.smoke, "Test szczelności dolotu"],
  [images.van, "Bus w serwisie"],
  [images.tpms, "TPMS"],
  [images.brakes, "Hamulce"],
  [images.seat, "Serwis okresowy"],
  [images.balance, "Wyważanie"],
  [images.iveco, "Iveco"],
  [images.clutch, "Sprzęgło"],
  [images.waterPump, "Pompa wody"],
  [images.wheelDamage, "Uszkodzone koło"]
] as const;
