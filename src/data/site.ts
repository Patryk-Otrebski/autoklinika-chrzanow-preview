export const company = {
  name: "AutoKlinika Chrzanów",
  shortName: "AutoKlinika",
  tagline: "Klinika dla Twojego samochodu",
  phone: "575 553 222",
  phoneHref: "+48575553222",
  email: "autoklinika.chrzanow@gmail.com",
  address: "ul. Śląska 64A, 32-500 Chrzanów",
  addressShort: "Chrzanów, ul. Śląska 64A",
  addressNote: "teren dawnej kopalni Matylda, 100 m za szlabanem",
  hours: "pon.–pt. 6:00–17:00, sobota 9:00–13:00",
  hoursNote: "W niektóre dni jesteśmy czynni dłużej — zadzwoń, aby sprawdzić."
};

// Zdjęcia lokalne w public/img (darmowe, Pexels). Ścieżka uwzględnia base z astro.config.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const img = (file: string) => `${base}/img/${file}`;

export const images = {
  hero: img("hero-vw.webp"),
  bmw: img("diagnostics.jpg"),
  geometry: img("geometry.jpg"),
  smoke: img("exhaust.jpg"),
  van: img("van.jpg"),
  tpms: img("wheel.jpg"),
  tires: img("tires-stack.jpg"),
  brakes: img("engine-repair.jpg"),
  seat: img("engine-bay.jpg"),
  balance: img("tire-change.jpg"),
  iveco: img("workshop.jpg"),
  clutch: img("parts.jpg"),
  waterPump: img("hood.jpg"),
  wheelDamage: img("flat-tire.jpg"),
  engine: img("mechanic.jpg")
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
    short: "Serwis eksploatacyjny, hamulce, zawieszenie, rozrządy i diagnostyka komputerowa.",
    href: "mechanika.html",
    image: images.bmw,
    stat: "fast-fit",
    tag: "Mechanika",
    heroLine: "Najpierw trafna diagnoza, potem naprawa.",
    intro: "Pracujemy w trybie fast-fit — stanowiska dostępne niemal od ręki, a doświadczenie zdobyte przy obsłudze flot pozwala nam szybko postawić trafną diagnozę. Wykonujemy naprawy w sposób profesjonalny i bezpieczny.",
    chips: ["oleje i filtry", "hamulce", "zawieszenie", "rozrząd", "geometria 3D", "diagnostyka"],
    scope: [
      "serwis eksploatacyjny — wymiana olejów, filtrów i płynów",
      "układ hamulcowy — klocki, tarcze, przewody, ABS",
      "zawieszenie — amortyzatory, sprężyny, wahacze",
      "układ kierowniczy — drążki i przekładnie",
      "wymiana rozrządu — paski, łańcuchy, rolki, pompa wody",
      "diagnostyka komputerowa — odczyt błędów i analiza systemów"
    ],
    symptoms: ["stuki na nierównościach", "piski przy hamowaniu", "kontrolka check engine", "ściąganie auta", "wycieki pod autem", "drgania kierownicy"],
    benefits: ["trafna diagnoza zamiast wymiany w ciemno", "jasny zakres przed naprawą", "krótkie terminy, fast-fit"],
    faq: [
      ["Czy muszę znać przyczynę usterki?", "Nie. Wystarczy, że opiszesz objaw — kontrolkę, dźwięk lub zachowanie auta. Diagnostyka wskaże przyczynę."],
      ["Robicie geometrię po naprawie zawieszenia?", "Tak. Wykonujemy pomiar geometrii 3D, co ma sens po wymianie elementów zawieszenia i układu kierowniczego."],
      ["Jak szybko mogę dostać termin?", "Pracujemy w trybie fast-fit, stanowiska są dostępne niemal od ręki. Najszybciej ustalisz termin telefonicznie: 575 553 222."]
    ]
  },
  tyres: {
    key: "tyres",
    navKey: "tyres",
    title: "Serwis opon i wulkanizacja",
    short: "Wymiana i wyważanie kół, naprawa przebić, zawory i obsługa czujników TPMS.",
    href: "serwis-opon.html",
    image: images.balance,
    stat: "od ręki",
    tag: "Opony",
    heroLine: "Koła wyważone, ciśnienie sprawdzone, auto gotowe na trasę.",
    intro: "Pełna wulkanizacja i serwis ogumienia — od sezonowej wymiany, przez wyważanie, po naprawę przebić. Przy okazji sprawdzamy stan opon, felg, zaworów i czujników ciśnienia.",
    chips: ["wymiana opon", "wyważanie", "naprawa przebić", "TPMS", "zawory", "przechowalnia"],
    scope: [
      "wymiana opon i kompletnych kół",
      "wyważanie kół stalowych i aluminiowych",
      "naprawa przebić i ubytków ciśnienia",
      "wymiana zaworów",
      "obsługa i programowanie czujników TPMS",
      "sezonowa przechowalnia opon"
    ],
    symptoms: ["ucieka powietrze", "bije kierownica", "kontrolka TPMS", "nierówny bieżnik", "auto pływa w zakrętach"],
    benefits: ["szybka wymiana sezonowa", "kontrola bezpieczeństwa kół", "łączymy z geometrią 3D"],
    faq: [
      ["Naprawiacie przebite opony?", "Tak, jeśli miejsce uszkodzenia i stan opony pozwalają na bezpieczną naprawę. W innym wypadku doradzimy wymianę."],
      ["Obsługujecie czujniki TPMS?", "Tak — obsługujemy i programujemy czujniki ciśnienia w kołach."],
      ["Trzeba umawiać wymianę opon?", "W sezonie warto — telefon skraca czas oczekiwania. Poza szczytem przyjmujemy często od ręki."]
    ]
  },
  storage: {
    key: "storage",
    navKey: "services",
    title: "Przechowalnia opon",
    short: "Zostaw komplet w warsztacie i wróć tylko na kolejną wymianę.",
    href: "przechowalnia-opon.html",
    image: images.tires,
    stat: "sezon",
    tag: "Przechowanie",
    heroLine: "Bez wożenia kół. Bez zajętego garażu.",
    intro: "Twój komplet opon lub kół opisujemy, przechowujemy w odpowiednich warunkach i przygotowujemy do montażu na kolejny sezon. Ty przyjeżdżasz tylko na wymianę.",
    chips: ["komplet kół", "same opony", "opis zestawu", "kontrola stanu"],
    scope: [
      "przyjęcie i opis kompletu",
      "kontrola bieżnika i uszkodzeń",
      "sezonowe przechowanie w odpowiednich warunkach",
      "przygotowanie kompletu do montażu",
      "połączenie z wyważaniem i wymianą"
    ],
    symptoms: ["brak miejsca w garażu", "brudny bagażnik", "kilka aut w rodzinie", "kolejki na początku sezonu"],
    benefits: ["mniej logistyki przy zmianie sezonu", "komplet zawsze pod ręką", "łatwiejsze planowanie wymiany"],
    faq: [
      ["Można przechować same opony bez felg?", "Tak. Szczegóły i koszt zależą od rozmiaru oraz dostępności miejsca."],
      ["Skąd wiadomo, że to mój komplet?", "Każdy zestaw opisujemy i przypisujemy do klienta oraz auta."],
      ["Sprawdzacie stan opon przed sezonem?", "Tak — przy wymianie oceniamy bieżnik, wiek i ewentualne uszkodzenia."]
    ]
  },
  vans: {
    key: "vans",
    navKey: "services",
    title: "Serwis pojazdów dostawczych",
    short: "Busy i auta firmowe do 3,2 m wysokości — z doświadczeniem przy flotach.",
    href: "serwis-samochodow-dostawczych.html",
    image: images.van,
    stat: "do 3,2 m",
    tag: "Dostawcze",
    heroLine: "Mniej postoju. Więcej pracy auta.",
    intro: "Obsługujemy pojazdy dostawcze do 3,2 m wysokości. Doświadczenie zdobyte przy naprawach flot pozwala nam sprawnie wrócić Twoje auto na trasę — bo busa, który stoi, nie zarabia.",
    chips: ["busy do 3,2 m", "hamulce", "zawieszenie", "diagnostyka", "opony", "floty"],
    scope: [
      "serwis okresowy aut dostawczych",
      "układ hamulcowy pod obciążeniem",
      "zawieszenie i układ napędowy",
      "diagnostyka komputerowa",
      "wymiana i naprawa opon dostawczych",
      "obsługa serwisowa flot"
    ],
    symptoms: ["dłuższa droga hamowania", "stuki przy obciążeniu", "wibracje", "spadek mocy", "auto stoi zamiast pracować"],
    benefits: ["wjazd pojazdów do 3,2 m", "doświadczenie z flotami", "mechanika i opony w jednym miejscu"],
    faq: [
      ["Jak wysoki bus przyjmiecie?", "Obsługujemy pojazdy do maksymalnej wysokości 3,2 m."],
      ["Obsługujecie auta firmowe i floty?", "Tak. Mamy doświadczenie przy naprawach flot — termin pod auta firmowe najlepiej ustalić telefonicznie."],
      ["Robicie też opony do dostawczych?", "Tak — wymiana, wyważanie i naprawa opon dostawczych są na miejscu."]
    ]
  },
  dpf: {
    key: "dpf",
    navKey: "dpf",
    title: "DPF — filtr cząstek stałych",
    short: "Diagnostyka, czyszczenie i regeneracja DPF oraz znalezienie przyczyny zapychania.",
    href: "dpf.html",
    image: images.smoke,
    stat: "diagnoza",
    tag: "DPF",
    heroLine: "Kontrolka DPF to objaw. My szukamy przyczyny.",
    intro: "Świecący filtr cząstek stałych to najczęściej skutek, nie przyczyna. Zanim cokolwiek zaproponujemy, sprawdzamy zapełnienie filtra, różnicę ciśnień, temperatury i błędy — a potem dobieramy czyszczenie lub regenerację i eliminujemy źródło problemu.",
    chips: ["kontrolka DPF", "spadek mocy", "częste wypalanie", "większe spalanie", "tryb awaryjny"],
    scope: [
      "diagnostyka poziomu zapełnienia DPF",
      "kontrola czujników ciśnienia i temperatury",
      "analiza warunków i przebiegu wypalania",
      "czyszczenie lub regeneracja filtra",
      "weryfikacja EGR, dolotu i wtrysków jako przyczyny sadzy",
      "kontrola parametrów po wykonanej usłudze"
    ],
    symptoms: ["kontrolka DPF", "check engine", "spadek mocy", "częste wypalanie", "większe spalanie", "wentylator pracuje po zgaszeniu"],
    benefits: ["diagnoza przed decyzją o kosztach", "mniejsze ryzyko drogiej wymiany filtra", "kontrola parametrów po usłudze"],
    faq: [
      ["Kiedy przyjechać z DPF?", "Gdy pojawia się kontrolka, spadek mocy, częste wypalanie, większe spalanie albo auto wpada w tryb awaryjny."],
      ["Samo czyszczenie wystarczy?", "Nie zawsze. Jeśli przyczyna leży w EGR, dolocie lub wtryskach, problem wróci — dlatego najpierw szukamy źródła."],
      ["Można jeździć z kontrolką DPF?", "Krótko i ostrożnie, ale nie warto zwlekać — zignorowany problem zwykle podnosi koszt naprawy."],
      ["Usuwacie DPF?", "Zajmujemy się diagnostyką, czyszczeniem i regeneracją filtra — nie usuwaniem elementów układu oczyszczania spalin."]
    ]
  }
};

export type Extra = { title: string; desc: string };

export const extras: Extra[] = [
  { title: "Geometria 3D", desc: "Pomiar i ustawienie geometrii zawieszenia na sprzęcie 3D." },
  { title: "Diagnostyka komputerowa", desc: "Odczyt błędów i analiza systemów sterowania pojazdu." },
  { title: "Klimatyzacja R134a", desc: "Serwis i napełnianie układu klimatyzacji czynnikiem R134a." },
  { title: "Ozonowanie wnętrza", desc: "Dezynfekcja i usuwanie zapachów urządzeniem TEXA." },
  { title: "Haki holownicze", desc: "Dobór i montaż haków holowniczych." },
  { title: "Wypożyczalnia przyczep", desc: "Przyczepy towarowe z plandeką oraz odkryte." }
];

export const gallery = [
  [images.bmw, "Diagnostyka silnika"],
  [images.geometry, "Geometria 3D"],
  [images.smoke, "Układ wydechowy i DPF"],
  [images.van, "Auto dostawcze"],
  [images.tpms, "Serwis opon i TPMS"],
  [images.brakes, "Naprawa mechaniczna"],
  [images.seat, "Serwis okresowy"],
  [images.balance, "Wymiana i wyważanie"],
  [images.iveco, "Nowoczesny warsztat"],
  [images.clutch, "Naprawa podzespołów"],
  [images.waterPump, "Pod maską"],
  [images.wheelDamage, "Uszkodzone koło"]
] as const;
