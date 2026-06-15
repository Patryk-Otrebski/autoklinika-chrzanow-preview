const company = {
  name: "AutoKlinika Chrzanów",
  phone: "575 553 222",
  phoneHref: "+48575553222",
  email: "autoklinika.chrzanow@gmail.com",
  address: "ul. Śląska 64A, 32-500 Chrzanów",
  addressShort: "Chrzanów, ul. Śląska 64A",
  addressNote: "teren dawnej kopalni Matylda, 100 m za szlabanem",
  hours: "pon.-pt. 6:00-17:00, sobota 9:00-13:00",
  rating: "4.8/5",
  reviews: "170 opinii Google"
};

const img = {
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

const nav = [
  ["home", "Strona główna", "index.html"],
  ["services", "Usługi", "uslugi.html"],
  ["mechanika", "Mechanika", "mechanika.html"],
  ["tyres", "Opony", "serwis-opon.html"],
  ["dpf", "DPF", "dpf.html"],
  ["pricing", "Cennik", "cennik.html"],
  ["gallery", "Galeria", "galeria.html"],
  ["contact", "Kontakt", "kontakt.html"]
];

const serviceCards = [
  {
    key: "mechanika",
    title: "Mechanika pojazdowa",
    text: "Serwis okresowy, hamulce, zawieszenie, układ kierowniczy, rozrządy, diagnostyka i naprawy bieżące.",
    href: "mechanika.html",
    icon: "wrench",
    image: img.bmw
  },
  {
    key: "tyres",
    title: "Serwis opon / wulkanizacja",
    text: "Wymiana opon i kół, wyważanie, naprawa przebić, zawory oraz obsługa czujników TPMS.",
    href: "serwis-opon.html",
    icon: "circle-dot",
    image: img.balance
  },
  {
    key: "storage",
    title: "Przechowalnia opon",
    text: "Sezonowe przechowywanie kompletu kół lub opon, opis zestawu i szybkie umawianie wymiany.",
    href: "przechowalnia-opon.html",
    icon: "archive",
    image: img.tpms
  },
  {
    key: "vans",
    title: "Samochody dostawcze",
    text: "Obsługa aut dostawczych do 3,2 m wysokości: serwis bieżący, hamulce, zawieszenie i diagnostyka.",
    href: "serwis-samochodow-dostawczych.html",
    icon: "truck",
    image: img.van
  },
  {
    key: "dpf",
    title: "DPF / filtr cząstek stałych",
    text: "Diagnostyka zapełnienia filtra, analiza parametrów pracy silnika, czyszczenie i regeneracja DPF.",
    href: "dpf.html",
    icon: "gauge",
    image: img.smoke
  },
  {
    key: "pricing",
    title: "Cennik i wycena",
    text: "Czytelne stawki orientacyjne dla usług oponiarskich i wybranych usług mechanicznych.",
    href: "cennik.html",
    icon: "receipt",
    image: img.seat
  }
];

const services = {
  mechanika: {
    title: "Mechanika pojazdowa w Chrzanowie",
    eyebrow: "Serwis i naprawy bieżące",
    href: "mechanika.html",
    image: img.bmw,
    icon: "wrench",
    lead: "Zajmujemy się serwisem okresowym samochodów osobowych i dostawczych oraz naprawami układu hamulcowego, kierowniczego, zawieszenia i podzespołów eksploatacyjnych.",
    intro: "AutoKlinika działa w modelu warsztatu nastawionego na sprawne naprawy bieżące. Przyjeżdżasz z konkretnym objawem, my zaczynamy od diagnozy, uzgadniamy zakres i dopiero wtedy przechodzimy do naprawy. To dobre miejsce na regularny serwis olejowy, hamulce, zawieszenie, rozrząd, drobne wycieki i diagnostykę komputerową.",
    scope: [
      ["Serwis eksploatacyjny", "Wymiana oleju, filtrów, płynów eksploatacyjnych, pasków osprzętu i podstawowych części zużywających się."],
      ["Hamulce", "Klocki, tarcze, bębny, szczęki, zaciski, przewody, odpowietrzanie układu i regulacja hamulca ręcznego."],
      ["Zawieszenie i układ napędowy", "Amortyzatory, sprężyny, wahacze, tuleje, sworznie, łożyska, przeguby, półosie i sprzęgła."],
      ["Układ kierowniczy", "Drążki, końcówki drążków, przekładnie kierownicze oraz kontrola luzów wpływających na prowadzenie auta."],
      ["Rozrządy", "Paski i łańcuchy rozrządu, rolki, napinacze oraz pompy wody zgodnie z technologią producenta."],
      ["Diagnostyka komputerowa", "Odczyt i kasowanie błędów, analiza parametrów pracy silnika, ABS, ESP, airbag i innych systemów."]
    ],
    symptoms: [
      ["Stuki na nierównościach", "Często wskazują na zużyte elementy zawieszenia lub luzy w układzie kierowniczym."],
      ["Ściąganie auta", "Może oznaczać problem z geometrią, oponami, hamulcami lub zawieszeniem."],
      ["Piski i drgania przy hamowaniu", "Warto sprawdzić stan tarcz, klocków, zacisków oraz prowadnic."],
      ["Kontrolka check engine", "Nie warto zgadywać. Diagnostyka komputerowa pokazuje, od czego zacząć sprawdzanie."],
      ["Wycieki pod samochodem", "Szybka kontrola ogranicza ryzyko droższej awarii silnika, skrzyni lub układu chłodzenia."]
    ],
    benefits: [
      "Trafna diagnoza przed wymianą części.",
      "Uzgodnienie kosztów przed rozpoczęciem naprawy.",
      "Nowoczesny sprzęt, w tym geometria 3D i diagnostyka komputerowa.",
      "Terminy dopasowane do napraw eksploatacyjnych i bieżącej obsługi auta."
    ],
    faq: [
      ["Czy muszę znać dokładną przyczynę usterki?", "Nie. Wystarczy opisać objawy, kiedy występują i jak długo. Na miejscu zaczniemy od diagnostyki."],
      ["Czy mogę przyjechać z własnymi częściami?", "Najlepiej ustalić to telefonicznie przed wizytą. Przy częściach dobieranych przez warsztat łatwiej kontrolować zgodność i odpowiedzialność za naprawę."],
      ["Czy robicie geometrię po naprawie zawieszenia?", "Tak, warsztat posiada urządzenie do pomiaru geometrii zawieszenia w technologii 3D."],
      ["Ile trwa typowy serwis olejowy?", "Najczęściej jest to krótka wizyta, ale termin i czas zależą od auta, dostępności filtrów oraz dodatkowych czynności."]
    ]
  },
  tyres: {
    title: "Serwis opon i wulkanizacja",
    eyebrow: "Opony bez kolejek",
    href: "serwis-opon.html",
    image: img.balance,
    icon: "circle-dot",
    lead: "Kompleksowo obsługujemy jeden z najważniejszych elementów bezpieczeństwa w samochodzie: opony. Wymieniamy, wyważamy, naprawiamy przebicia i diagnozujemy problemy z utratą ciśnienia.",
    intro: "Obecna strona podkreśla, że AutoKlinika to nie tylko mechanika, ale także serwis opon w Chrzanowie. W nowym układzie ta usługa dostaje własną podstronę z jasnym zakresem prac, objawami problemów i szybkim formularzem wyceny.",
    scope: [
      ["Wymiana opon", "Sezonowa wymiana opon na felgach stalowych i aluminiowych."],
      ["Przekładka kół", "Szybka wymiana kompletu kół z kontrolą stanu opon i ciśnienia."],
      ["Wyważanie", "Precyzyjne wyważanie kół, także z laserowym wskazaniem miejsc niewyważenia."],
      ["Naprawa przebić", "Usuwanie skutków przebicia, kontrola szczelności oraz stanu bieżnika."],
      ["Zawory i TPMS", "Wymiana zaworów, obsługa i programowanie czujników ciśnienia w kołach."],
      ["Kontrola zużycia", "Ocena głębokości bieżnika, wieku opon i nierównomiernego zużycia."]
    ],
    symptoms: [
      ["Ubytek ciśnienia", "Może wynikać z przebicia, nieszczelnego zaworu, uszkodzenia felgi albo błędu montażowego."],
      ["Bicie kierownicy", "Najczęściej wymaga kontroli wyważenia kół i stanu opon."],
      ["Nierówne zużycie bieżnika", "Może wskazywać na problem z geometrią lub zawieszeniem."],
      ["Kontrolka TPMS", "Warto sprawdzić ciśnienie, czujniki i ich zaprogramowanie."],
      ["Auto pływa w zakrętach", "Przyczyną może być zbyt niskie ciśnienie, uszkodzenie opony albo zużyte zawieszenie."]
    ],
    benefits: [
      "Wymiana i naprawa opon w jednym miejscu z mechaniką.",
      "Możliwość połączenia serwisu opon z geometrią 3D.",
      "Kontrola zaworów, felg i czujników TPMS podczas wizyty.",
      "Czytelna wycena przed usługą."
    ],
    faq: [
      ["Czy naprawiacie przebite opony?", "Tak, po sprawdzeniu miejsca uszkodzenia i stanu opony. Nie każda opona nadaje się do bezpiecznej naprawy."],
      ["Czy trzeba umawiać sezonową wymianę?", "Tak, szczególnie w sezonie. Telefon pozwala dobrać termin bez zbędnego czekania."],
      ["Czy sprawdzacie czujniki TPMS?", "Tak, warsztat obsługuje i programuje czujniki ciśnienia w kołach."],
      ["Czy po wymianie opon warto zrobić geometrię?", "Jeśli auto ściąga, bieżnik zużywa się nierówno albo kierownica jest krzywo, warto sprawdzić geometrię."]
    ]
  },
  storage: {
    title: "Przechowalnia opon",
    eyebrow: "Sezonowe przechowanie",
    href: "przechowalnia-opon.html",
    image: img.tpms,
    icon: "archive",
    lead: "Nie musisz wozić kompletu opon w bagażniku ani trzymać ich w piwnicy. Zostaw komplet po sezonowej wymianie, a przy kolejnej wizycie będzie gotowy do montażu.",
    intro: "Przechowalnia opon uzupełnia serwis wulkanizacyjny. To wygodne rozwiązanie dla kierowców, którzy chcą mieć w jednym miejscu wymianę, kontrolę stanu, przechowanie i przypomnienie o kolejnym sezonie.",
    scope: [
      ["Przyjęcie kompletu", "Opony lub koła są przypisywane do klienta i auta."],
      ["Kontrola stanu", "Przy przyjęciu można ocenić bieżnik, uszkodzenia i ewentualną potrzebę wymiany."],
      ["Przechowywanie sezonowe", "Komplet zostaje w warsztacie do kolejnej wymiany."],
      ["Szybki montaż", "Przy kolejnej wizycie komplet jest na miejscu, bez transportu po stronie klienta."],
      ["Łączenie z wyważaniem", "Przed montażem można wykonać wyważanie i kontrolę ciśnienia."],
      ["Obsługa flot i rodzinnych aut", "Wygodne przy kilku samochodach i ograniczonym miejscu do przechowywania."]
    ],
    symptoms: [
      ["Brak miejsca na komplet kół", "Koła zajmują dużo miejsca i łatwo je zabrudzić podczas transportu."],
      ["Ryzyko uszkodzeń w garażu", "Nieprawidłowe składowanie może przyspieszać odkształcenia i starzenie opon."],
      ["Sezonowe kolejki", "Komplet przechowywany w warsztacie skraca logistykę wizyty."],
      ["Niepewny stan opon", "Przy każdej wymianie można od razu sprawdzić bieżnik i wiek ogumienia."]
    ],
    benefits: [
      "Bez wożenia kół w samochodzie.",
      "Wymiana, wyważanie i przechowanie w jednym miejscu.",
      "Łatwiejsze planowanie sezonowej wizyty.",
      "Mniej ryzyka zabrudzenia wnętrza auta."
    ],
    faq: [
      ["Czy można przechować same opony bez felg?", "Tak, szczegóły najlepiej ustalić przy umawianiu wymiany."],
      ["Czy komplet jest opisany?", "Tak, komplet powinien być przypisany do klienta i samochodu."],
      ["Czy przed sezonem sprawdzacie stan opon?", "Tak, przy wymianie można ocenić bieżnik, uszkodzenia i wiek ogumienia."],
      ["Czy przechowalnia obejmuje auta dostawcze?", "Możliwość i cenę najlepiej potwierdzić telefonicznie, bo zależy to od rozmiaru kompletu."]
    ]
  },
  vans: {
    title: "Serwis samochodów dostawczych",
    eyebrow: "Busy i auta firmowe",
    href: "serwis-samochodow-dostawczych.html",
    image: img.van,
    icon: "truck",
    lead: "Obsługujemy samochody dostawcze o maksymalnej wysokości 3,2 m. To serwis bieżący dla firm, kierowców i flot, którym zależy na krótkim postoju auta.",
    intro: "Auta dostawcze pracują ciężej niż samochody osobowe: częste trasy, obciążenie, jazda miejska i presja czasu szybciej zużywają hamulce, zawieszenie oraz ogumienie. Podstrona dostawcza prowadzi klienta od objawów do szybkiego kontaktu.",
    scope: [
      ["Serwis okresowy", "Oleje, filtry, płyny, paski osprzętu i kontrola podstawowych punktów eksploatacyjnych."],
      ["Hamulce dostawcze", "Tarcze, klocki, przewody, zaciski i kontrola skuteczności hamowania pod obciążeniem."],
      ["Zawieszenie", "Elementy narażone na obciążenia: wahacze, tuleje, amortyzatory, sprężyny, łożyska."],
      ["Diagnostyka komputerowa", "Odczyt błędów, analiza parametrów i szybkie ustalenie kierunku naprawy."],
      ["Układ napędowy", "Przeguby, półosie, sprzęgła i elementy przeniesienia napędu."],
      ["Opony i koła", "Wymiana, naprawa oraz wyważanie kół w autach użytkowych."]
    ],
    symptoms: [
      ["Dłuższa droga hamowania", "W aucie dostawczym nie warto odkładać kontroli hamulców."],
      ["Stuki przy obciążeniu", "Często oznaczają zużyte elementy zawieszenia albo mocowania."],
      ["Wibracje przy prędkości", "Wymagają sprawdzenia kół, opon, wyważenia i układu napędowego."],
      ["Spadek mocy", "Może mieć związek z układem dolotowym, DPF, paliwem albo błędami sterownika."],
      ["Auto musi wrócić do pracy", "Szybka diagnostyka pomaga ograniczyć nieplanowany postój."]
    ],
    benefits: [
      "Wjazd dla samochodów dostawczych do 3,2 m wysokości.",
      "Zakres dopasowany do aut pracujących codziennie.",
      "Możliwość umówienia naprawy z wyprzedzeniem.",
      "Jedno miejsce na mechanikę, diagnostykę i opony."
    ],
    faq: [
      ["Czy obsługujecie długie busy?", "Tak, warsztat jest przygotowany do obsługi wysokich i długich aut dostawczych, z limitem wysokości około 3,2 m."],
      ["Czy można umówić auto firmowe na konkretną godzinę?", "Tak. Przy autach pracujących najlepiej zadzwonić i zarezerwować termin."],
      ["Czy diagnozujecie Iveco i podobne auta?", "Tak, aktualna galeria pokazuje m.in. diagnostykę oraz serwis pojazdów Iveco."],
      ["Czy robicie opony w dostawczakach?", "Tak, zakres i cenę warto potwierdzić po rozmiarze koła oraz typie pojazdu."]
    ]
  },
  dpf: {
    title: "DPF / filtr cząstek stałych",
    eyebrow: "Diagnostyka, czyszczenie, regeneracja",
    href: "dpf.html",
    image: img.smoke,
    icon: "gauge",
    lead: "Kontrolka DPF, spadek mocy, częste wypalanie albo wyższe spalanie to sygnały, że warto sprawdzić filtr cząstek stałych zanim problem unieruchomi samochód.",
    intro: "Filtr DPF nie działa osobno. Na jego stan wpływa styl jazdy, temperatura silnika, czujniki ciśnienia i temperatury, układ dolotowy, EGR, wtryski oraz jakość oleju. Dlatego zaczynamy od diagnostyki, a dopiero później dobieramy czyszczenie, regenerację albo naprawę przyczyny zapychania.",
    scope: [
      ["Diagnostyka DPF", "Odczyt zapełnienia filtra, różnicy ciśnień, temperatur i warunków potrzebnych do poprawnego wypalania."],
      ["Czyszczenie i regeneracja", "Dobór metody do stopnia zapełnienia oraz stanu filtra, bez obiecywania naprawy w ciemno."],
      ["Kontrola czujników", "Sprawdzenie czujników ciśnienia, temperatury oraz błędów zapisanych w sterowniku."],
      ["Analiza przyczyny", "Weryfikacja, czy filtr zapycha się przez jazdę miejską, usterkę silnika, EGR, dolot albo wtryski."],
      ["Kasowanie błędów po naprawie", "Po wykonanej usłudze kontrolujemy parametry i dopiero wtedy usuwamy błędy."],
      ["Porada eksploatacyjna", "Wyjaśniamy, jak rozpoznać wypalanie DPF i kiedy nie przerywać jazdy."]
    ],
    symptoms: [
      ["Kontrolka DPF lub check engine", "Sterownik wykrywa problem z filtrem, czujnikiem albo warunkami wypalania."],
      ["Spadek mocy", "Auto może przejść w tryb awaryjny, aby ograniczyć ryzyko uszkodzeń."],
      ["Częste wypalanie", "Jeśli wypalanie pojawia się bardzo często, filtr może być przepełniony albo silnik generuje zbyt dużo sadzy."],
      ["Większe spalanie", "Niedokończone regeneracje i podwyższona dawka paliwa potrafią wyraźnie zwiększyć zużycie."],
      ["Wentylator pracuje po zgaszeniu", "Może oznaczać przerwane wypalanie albo wysoką temperaturę układu wydechowego."],
      ["Zapach spalin i nierówna praca", "Warto sprawdzić dolot, EGR, wtryski i parametry pracy silnika."]
    ],
    benefits: [
      "Diagnoza przyczyny, nie tylko samego filtra.",
      "Mniejsze ryzyko wymiany DPF bez potrzeby.",
      "Kontrola parametrów przed i po usłudze.",
      "Jasna decyzja: czyszczenie, regeneracja, naprawa przyczyny albo dalsza diagnostyka."
    ],
    faq: [
      ["Kiedy przyjechać z DPF do warsztatu?", "Gdy zapala się kontrolka DPF lub check engine, auto słabnie, często wypala filtr, więcej pali albo regularnie wchodzi w tryb awaryjny."],
      ["Czy samo czyszczenie DPF wystarczy?", "Nie zawsze. Jeśli przyczyną jest usterka EGR, dolotu, wtrysków albo czujników, filtr zapełni się ponownie."],
      ["Czy można jeździć z kontrolką DPF?", "Krótko i ostrożnie, ale nie warto tego odkładać. Dalsza jazda może doprowadzić do trybu awaryjnego lub droższej naprawy."],
      ["Czy usuwacie DPF?", "Projekt strony promuje diagnostykę, czyszczenie i regenerację zgodną z eksploatacją auta, a nie usuwanie elementów układu emisji."],
      ["Co przygotować do wyceny DPF?", "Podaj markę, model, rocznik, silnik, przebieg oraz objawy: kontrolki, spadek mocy, spalanie i częstotliwość wypalania."]
    ]
  }
};

const reviews = [
  ["Patryk Habas", "Robiłem geometrię i jestem zadowolony."],
  ["Anna Ewa W.", "Super szybka i sprawna wymiana opon."],
  ["Maciej Filipek", "Fachowo i szybko."],
  ["Piotr Klakla", "Super obsługa, wszystko punktualnie i szybki termin."]
];

const gallery = [
  [img.bmw, "Naprawa BMW na kanale serwisowym"],
  [img.geometry, "Pomiar geometrii zawieszenia w technologii 3D"],
  [img.smoke, "Wykrywanie nieszczelności układu dolotowego"],
  [img.van, "Serwis dużego samochodu dostawczego"],
  [img.tpms, "Obsługa i programowanie czujników TPMS"],
  [img.brakes, "Czyszczenie jarzma hamulcowego"],
  [img.seat, "Wymiana oleju, filtrów i hamulców"],
  [img.balance, "Wyważanie koła z laserowym wskazaniem"],
  [img.iveco, "Serwis długiego busa Iveco"],
  [img.clutch, "Wymiana sprzęgła"],
  [img.waterPump, "Wymiana pompy wody"],
  [img.wheelDamage, "Uszkodzone koło po uderzeniu w krawężnik"]
];

const pageMeta = {
  home: ["AutoKlinika Chrzanów - warsztat samochodowy", "Mechanika pojazdowa, wulkanizacja, DPF, auta dostawcze i przechowalnia opon w Chrzanowie."],
  services: ["Usługi - AutoKlinika Chrzanów", "Zakres usług warsztatu AutoKlinika Chrzanów."],
  mechanika: ["Mechanika - AutoKlinika Chrzanów", "Mechanika pojazdowa w Chrzanowie."],
  tyres: ["Serwis opon - AutoKlinika Chrzanów", "Wulkanizacja i serwis opon w Chrzanowie."],
  storage: ["Przechowalnia opon - AutoKlinika Chrzanów", "Sezonowe przechowywanie opon i kół."],
  vans: ["Serwis samochodów dostawczych - AutoKlinika Chrzanów", "Naprawy i serwis aut dostawczych."],
  dpf: ["DPF / filtr cząstek stałych - AutoKlinika Chrzanów", "Diagnostyka DPF, czyszczenie i regeneracja filtra cząstek stałych."],
  pricing: ["Cennik - AutoKlinika Chrzanów", "Przykładowy cennik usług warsztatowych i wulkanizacji."],
  gallery: ["Galeria / realizacje - AutoKlinika Chrzanów", "Zdjęcia z realizacji AutoKlinika Chrzanów."],
  contact: ["Kontakt - AutoKlinika Chrzanów", "Dane kontaktowe, adres, godziny otwarcia i mapa."],
  quote: ["Uzyskaj wycenę - AutoKlinika Chrzanów", "Formularz szybkiej wyceny naprawy."]
};

function icon(name) {
  return `<i data-lucide="${name}" aria-hidden="true"></i>`;
}

function header(page) {
  const links = nav.map(([key, label, href]) => {
    const active = page === key || (["storage", "vans"].includes(page) && key === "services");
    return `<a class="nav-link${active ? " active" : ""}" href="${href}">${label}</a>`;
  }).join("");

  return `
    <div class="topbar">
      <div class="container topbar-inner">
        <div class="topbar-list">
          <a class="topbar-item" href="tel:${company.phoneHref}">${icon("phone")} ${company.phone}</a>
          <a class="topbar-item" href="mailto:${company.email}">${icon("mail")} ${company.email}</a>
          <span class="topbar-item">${icon("clock")} ${company.hours}</span>
        </div>
        <span class="topbar-item">${icon("map-pin")} ${company.addressShort}</span>
      </div>
    </div>
    <header class="header">
      <div class="container header-inner">
        <a class="brand" href="index.html" aria-label="AutoKlinika Chrzanów">
          <span class="brand-mark">AK</span>
          <span class="brand-copy">
            <span class="brand-name">AutoKlinika</span>
            <span class="brand-sub">Chrzanów</span>
          </span>
        </a>
        <nav class="nav" aria-label="Główna nawigacja">${links}</nav>
        <div class="header-actions">
          <a class="btn btn-outline" href="tel:${company.phoneHref}">${icon("phone")} Zadzwoń</a>
          <a class="btn btn-primary" href="uzyskaj-wycene.html">${icon("clipboard-list")} Wycena</a>
          <button class="menu-toggle" type="button" aria-label="Otwórz menu" data-menu-toggle>${icon("menu")}</button>
        </div>
      </div>
    </header>
  `;
}

function footer() {
  return `
    <section class="cta-band">
      <div class="container cta-inner">
        <div>
          <h2>Chcesz umówić wizytę?</h2>
          <p>Najkrótsza droga: zadzwoń, opisz auto i objawy. Przy formularzu oddzwonimy z propozycją terminu.</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-light" href="tel:${company.phoneHref}">${icon("phone-call")} Zadzwoń teraz</a>
          <a class="btn btn-primary" href="uzyskaj-wycene.html">${icon("clipboard-list")} Uzyskaj wycenę</a>
        </div>
      </div>
    </section>
    <footer class="footer">
      <div class="container footer-top">
        <div>
          <a class="footer-brand" href="index.html">
            <span class="brand-mark">AK</span>
            <span class="brand-copy">
              <span class="brand-name" style="color:#fff">AutoKlinika</span>
              <span class="brand-sub">Chrzanów</span>
            </span>
          </a>
          <p>Mechanika pojazdowa, wulkanizacja, geometria 3D, DPF i serwis samochodów dostawczych.</p>
        </div>
        <div>
          <h3>Usługi</h3>
          <ul>
            <li><a href="mechanika.html">Mechanika</a></li>
            <li><a href="serwis-opon.html">Serwis opon</a></li>
            <li><a href="przechowalnia-opon.html">Przechowalnia opon</a></li>
            <li><a href="serwis-samochodow-dostawczych.html">Auta dostawcze</a></li>
            <li><a href="dpf.html">DPF</a></li>
          </ul>
        </div>
        <div>
          <h3>Kontakt</h3>
          <ul>
            <li><a href="tel:${company.phoneHref}">${company.phone}</a></li>
            <li><a href="mailto:${company.email}">${company.email}</a></li>
            <li>${company.address}</li>
            <li>${company.addressNote}</li>
          </ul>
        </div>
        <div>
          <h3>Godziny</h3>
          <ul>
            <li>Pon.-pt.: 6:00-17:00</li>
            <li>Sobota: 9:00-13:00</li>
            <li>W niektóre dni warsztat działa dłużej - warto zadzwonić.</li>
          </ul>
        </div>
      </div>
      <div class="container footer-bottom">© 2026 AutoKlinika Chrzanów - projekt demonstracyjny wielopodstronowej strony warsztatu.</div>
    </footer>
    <a class="btn btn-primary mobile-call" href="tel:${company.phoneHref}">${icon("phone-call")} Zadzwoń teraz: ${company.phone}</a>
  `;
}

function quoteForm(service = "") {
  const formId = `quote-${quoteForm.counter = (quoteForm.counter || 0) + 1}`;
  const options = [
    ["", "Wybierz usługę"],
    ["Mechanika", "Mechanika pojazdowa"],
    ["Serwis opon", "Serwis opon / wulkanizacja"],
    ["Przechowalnia opon", "Przechowalnia opon"],
    ["Serwis dostawczy", "Serwis samochodu dostawczego"],
    ["DPF", "DPF / filtr cząstek stałych"],
    ["Inne", "Inne zapytanie"]
  ].map(([value, label]) => `<option value="${value}"${value === service ? " selected" : ""}>${label}</option>`).join("");

  return `
    <form class="form" data-form>
      <div class="form-status" data-form-status>Dziękujemy. To formularz demo - w realnym wdrożeniu zgłoszenie trafi do warsztatu.</div>
      <div class="form-row">
        <div class="field">
          <label for="${formId}-name">Imię</label>
          <input id="${formId}-name" name="name" autocomplete="name" required>
        </div>
        <div class="field">
          <label for="${formId}-phone">Telefon</label>
          <input id="${formId}-phone" name="phone" autocomplete="tel" required>
        </div>
      </div>
      <div class="form-row">
        <div class="field">
          <label for="${formId}-email">Email</label>
          <input id="${formId}-email" name="email" type="email" autocomplete="email">
        </div>
        <div class="field">
          <label for="${formId}-service">Usługa</label>
          <select id="${formId}-service" name="service">${options}</select>
        </div>
      </div>
      <div class="form-row">
        <div class="field">
          <label for="${formId}-car">Marka i model auta</label>
          <input id="${formId}-car" name="car" placeholder="np. VW Passat">
        </div>
        <div class="field">
          <label for="${formId}-engine">Rok / silnik</label>
          <input id="${formId}-engine" name="engine" placeholder="np. 2018, 2.0 TDI">
        </div>
      </div>
      <div class="field">
        <label for="${formId}-message">Opis problemu lub naprawy</label>
        <textarea id="${formId}-message" name="message" placeholder="Opisz objawy, kontrolki, termin i informacje, które mogą pomóc w wycenie."></textarea>
      </div>
      <div class="checkbox">
        <input id="${formId}-consent" type="checkbox" required>
        <label for="${formId}-consent">Wyrażam zgodę na kontakt w celu obsługi zapytania.</label>
      </div>
      <button class="btn btn-primary" type="submit">${icon("send")} Wyślij formularz, oddzwonimy</button>
    </form>
  `;
}

function sectionHead(kicker, title, copy = "", action = "") {
  return `
    <div class="section-head">
      <div>
        <span class="section-kicker">${icon("chevron-right")} ${kicker}</span>
        <h2 class="section-title">${title}</h2>
        ${copy ? `<p class="section-copy">${copy}</p>` : ""}
      </div>
      ${action}
    </div>
  `;
}

function serviceGrid() {
  return `
    <div class="grid grid-3">
      ${serviceCards.map(card => `
        <a class="service-card" href="${card.href}">
          <div class="service-image"><img src="${card.image}" alt="${card.title}" loading="lazy"></div>
          <div class="service-body">
            <span class="service-icon">${icon(card.icon)}</span>
            <h3>${card.title}</h3>
            <p>${card.text}</p>
            <span class="card-link">Zobacz zakres ${icon("arrow-right")}</span>
          </div>
        </a>
      `).join("")}
    </div>
  `;
}

function homePage() {
  return `
    <section class="hero" style="background-image:url('${img.hero}')">
      <div class="container hero-inner">
        <div class="hero-content">
          <span class="eyebrow">${icon("map-pin")} Chrzanów, ul. Śląska 64A</span>
          <h1>Mechanika i wulkanizacja bez zgadywania.</h1>
          <p class="lead">AutoKlinika Chrzanów obsługuje samochody osobowe i dostawcze: serwis okresowy, hamulce, zawieszenie, geometria 3D, opony, DPF i diagnostyka komputerowa.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="kontakt.html">${icon("calendar-check")} Umów wizytę</a>
            <a class="btn btn-light" href="uzyskaj-wycene.html">${icon("clipboard-list")} Uzyskaj wycenę</a>
            <a class="btn btn-outline" style="color:#fff;border-color:rgba(255,255,255,.45)" href="tel:${company.phoneHref}">${icon("phone-call")} Zadzwoń teraz</a>
          </div>
          <div class="hero-metrics" aria-label="Najważniejsze informacje">
            <div class="hero-metric"><strong>${company.rating}</strong><span>${company.reviews}</span></div>
            <div class="hero-metric"><strong>6:00-17:00</strong><span>poniedziałek-piątek</span></div>
            <div class="hero-metric"><strong>3D</strong><span>geometria zawieszenia</span></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${sectionHead("Zakres usług", "Najczęstsze naprawy i serwisy", "Na obecnej stronie usługi są opisane skrótowo. Tutaj każda ważna gałąź ma własną podstronę, zakres prac i szybki formularz wyceny.", `<a class="btn btn-outline" href="uslugi.html">${icon("layout-grid")} Wszystkie usługi</a>`)}
        ${serviceGrid()}
      </div>
    </section>

    <section class="section section-soft">
      <div class="container split">
        <div class="rich-text">
          <span class="section-kicker">${icon("clipboard-list")} Szybka wycena</span>
          <h2>Opisz auto i problem, oddzwonimy z dalszym krokiem</h2>
          <p>Formularz na stronie głównej skraca drogę dla klienta, który nie wie jeszcze, czy potrzebuje mechaniki, wulkanizacji, diagnostyki DPF czy serwisu auta dostawczego.</p>
          <div class="grid grid-2">
            <div class="benefit-item">${icon("check-circle-2")}<div><span class="item-title">Podaj objawy</span><span class="item-copy">Kontrolki, stuki, spadek mocy, ubytek ciśnienia lub planowany serwis.</span></div></div>
            <div class="benefit-item">${icon("check-circle-2")}<div><span class="item-title">Dostaniesz kontakt</span><span class="item-copy">W realnym wdrożeniu zgłoszenie trafia do warsztatu, a obsługa oddzwania.</span></div></div>
          </div>
        </div>
        <div class="quote-card">
          <h3>Uzyskaj wycenę</h3>
          <p>Najważniejsze dane: marka, model, rocznik, silnik i opis objawów.</p>
          ${quoteForm()}
        </div>
      </div>
    </section>

    <section class="section section-dark">
      <div class="container">
        ${sectionHead("Jak pracujemy", "Konkretnie: diagnoza, akceptacja, naprawa", "Układ strony prowadzi klienta tak, jak realna rozmowa z warsztatem: co się dzieje z autem, co sprawdzimy, jaki jest zakres i jak umówić termin.")}
        <div class="grid grid-4 process">
          <div class="process-step"><h3>Opis objawów</h3><p>Telefonicznie lub w formularzu klient podaje auto, silnik i objawy.</p></div>
          <div class="process-step"><h3>Diagnostyka</h3><p>Sprawdzamy źródło problemu zamiast wymieniać części w ciemno.</p></div>
          <div class="process-step"><h3>Wycena</h3><p>Ustalamy zakres, części i orientacyjny termin odbioru.</p></div>
          <div class="process-step"><h3>Naprawa</h3><p>Po akceptacji wykonujemy usługę i kontrolujemy efekt.</p></div>
        </div>
      </div>
    </section>

    <section class="section section-soft">
      <div class="container split">
        <div>
          ${sectionHead("Dlaczego AutoKlinika", "Warsztat lokalny, sprzęt nowoczesny", "Treści bazują na obecnej stronie: trafne diagnozy, krótkie terminy, doświadczenie oraz nowoczesne wyposażenie.")}
          <div class="grid grid-2">
            <div class="feature-card">${icon("scan-search")}<h3>Trafna diagnoza</h3><p>Najpierw ustalenie przyczyny, dopiero potem decyzja o częściach i naprawie.</p></div>
            <div class="feature-card">${icon("timer")}<h3>Krótkie terminy</h3><p>Model fast-fit dla napraw eksploatacyjnych pomaga ograniczyć czas postoju auta.</p></div>
            <div class="feature-card">${icon("settings")}<h3>Sprzęt warsztatowy</h3><p>Geometria 3D, diagnostyka komputerowa, obsługa TPMS i sprzęt do wulkanizacji.</p></div>
            <div class="feature-card">${icon("truck")}<h3>Auta dostawcze</h3><p>Warsztat obsługuje pojazdy dostawcze o maksymalnej wysokości 3,2 m.</p></div>
          </div>
        </div>
        <div class="media-panel">
          <img src="${img.geometry}" alt="Pomiar geometrii 3D zawieszenia w AutoKlinika Chrzanów" loading="lazy">
          <div class="media-caption">Geometria zawieszenia w technologii 3D</div>
        </div>
      </div>
    </section>

    <section class="section reviews-band">
      <div class="container">
        ${sectionHead("Opinie Google", "4.8/5 na podstawie 170 opinii", "Sekcja opinii jest przeniesiona z obecnej strony, ale pokazana czytelniej i bliżej decyzji o kontakcie.")}
        <div class="grid grid-4">
          <div class="review-score"><strong>4.8</strong><span>/5 Google</span><p style="color:rgba(255,255,255,.78);margin:10px 0 0">170 opinii klientów</p></div>
          ${reviews.slice(0, 3).map(([author, text]) => `
            <div class="review-card">
              <div class="review-top"><strong>${author}</strong><span class="stars">★★★★★</span></div>
              <p>${text}</p>
            </div>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${sectionHead("Adres i godziny", "Wizyta w AutoKlinice", "Warsztat znajduje się na terenie dawnej kopalni Matylda, około 100 m za szlabanem.")}
        <div class="info-strip">
          <div class="info-card">${icon("map-pin")}<h3>Adres</h3><p>${company.address}<br>${company.addressNote}</p></div>
          <div class="info-card">${icon("clock")}<h3>Godziny otwarcia</h3><p>Pon.-pt.: 6:00-17:00<br>Sobota: 9:00-13:00</p></div>
          <div class="info-card">${icon("phone")}<h3>Kontakt</h3><p><a href="tel:${company.phoneHref}">${company.phone}</a><br><a href="mailto:${company.email}">${company.email}</a></p></div>
        </div>
      </div>
    </section>
  `;
}

function servicesPage() {
  return `
    ${pageHero("Usługi", "Usługi AutoKlinika Chrzanów", "Mechanika, opony, przechowalnia, serwis aut dostawczych i DPF jako osobne, klikalne podstrony z własną treścią.", img.seat)}
    <section class="section">
      <div class="container">
        ${sectionHead("Struktura serwisu", "Każda usługa prowadzi do konkretów", "To nie jest one-page. Użytkownik może przejść do działu, który odpowiada jego problemowi, sprawdzić objawy, zakres prac, FAQ i wysłać zapytanie.")}
        ${serviceGrid()}
      </div>
    </section>
    <section class="section section-soft">
      <div class="container split">
        <div class="rich-text">
          <h2>Zakres z obecnej strony, uporządkowany pod sprzedaż lokalnego warsztatu</h2>
          <p>AutoKlinika zajmuje się serwisem okresowym pojazdów osobowych i dostawczych, wymianą rozrządów, filtrów, olejów i płynów, naprawami hamulców, zawieszenia, układu kierowniczego oraz wulkanizacją. Nowy szkic rozbija te informacje na podstrony, żeby klient szybciej znalazł właściwy kontakt.</p>
          <p>W projekcie dodana jest też osobna podstrona DPF, bo objawy filtra cząstek stałych często są mylone z ogólną awarią silnika. Taka sekcja dobrze pracuje w wyszukiwarce i w rozmowach z klientami.</p>
        </div>
        <div class="quote-card">
          <h3>Szybka wycena</h3>
          <p>Formularz jest dostępny z każdej podstrony usługowej.</p>
          ${quoteForm()}
        </div>
      </div>
    </section>
  `;
}

function pageHero(kicker, title, lead, image, badges = []) {
  const defaultBadges = [
    ["phone", company.phone],
    ["clock", company.hours],
    ["star", `${company.rating} Google`]
  ];
  const list = (badges.length ? badges : defaultBadges).map(([ico, text]) => `<span class="badge">${icon(ico)} ${text}</span>`).join("");
  return `
    <section class="page-hero" style="background-image:url('${image}')">
      <div class="container page-hero-inner">
        <div>
          <div class="breadcrumbs"><a href="index.html">Strona główna</a><span>/</span><span>${kicker}</span></div>
          <h1>${title}</h1>
          <p class="lead">${lead}</p>
          <div class="badge-row">${list}</div>
        </div>
      </div>
    </section>
  `;
}

function servicePage(key) {
  const s = services[key];
  const scope = s.scope.map(([title, copy]) => `<div class="check-item">${icon("check-circle-2")}<div><span class="item-title">${title}</span><span class="item-copy">${copy}</span></div></div>`).join("");
  const symptoms = s.symptoms.map(([title, copy]) => `<div class="symptom-item">${icon("triangle-alert")}<div><span class="item-title">${title}</span><span class="item-copy">${copy}</span></div></div>`).join("");
  const benefits = s.benefits.map(text => `<div class="benefit-item">${icon("shield-check")}<div><span class="item-title">${text}</span></div></div>`).join("");
  const faq = s.faq.map(([q, a]) => `<article class="faq-card"><h3>${q}</h3><p>${a}</p></article>`).join("");
  const serviceName = key === "tyres" ? "Serwis opon" : key === "dpf" ? "DPF" : key === "vans" ? "Serwis dostawczy" : key === "storage" ? "Przechowalnia opon" : "Mechanika";

  return `
    ${pageHero(s.eyebrow, s.title, s.lead, s.image, [["wrench", "Diagnoza i wycena"], ["phone", company.phone], ["map-pin", company.addressShort]])}
    <section class="section">
      <div class="container service-layout">
        <div class="content-block">
          <div class="rich-text">
            <h2>Co robimy w tym zakresie?</h2>
            <p>${s.intro}</p>
          </div>
          <div>
            ${sectionHead("Zakres prac", "Przykładowe usługi")}
            <div class="list-panel">${scope}</div>
          </div>
          <div>
            ${sectionHead("Objawy", "Kiedy warto przyjechać?")}
            <div class="list-panel">${symptoms}</div>
          </div>
          <div>
            ${sectionHead("Korzyści", "Dlaczego nie odkładać wizyty?")}
            <div class="grid grid-2">${benefits}</div>
          </div>
          <div>
            ${sectionHead("FAQ", "Najczęstsze pytania")}
            <div class="faq-list">${faq}</div>
          </div>
        </div>
        <aside class="sidebar">
          <div class="quote-card">
            <h3>Zapytaj o wycenę</h3>
            <p>Opisz auto i objawy. Przygotujemy wstępny zakres lub oddzwonimy po dodatkowe informacje.</p>
            ${quoteForm(serviceName)}
          </div>
          <div class="contact-mini">
            <h3>Kontakt bez formularza</h3>
            <a href="tel:${company.phoneHref}">${icon("phone-call")} ${company.phone}</a>
            <a href="mailto:${company.email}">${icon("mail")} ${company.email}</a>
            <span>${icon("clock")} ${company.hours}</span>
            <span>${icon("map-pin")} ${company.addressShort}</span>
          </div>
        </aside>
      </div>
    </section>
  `;
}

function pricingPage() {
  const tyreRows = [
    ["Wymiana kompletu kół 15-16 cali", "od 120 zł"],
    ["Wymiana kompletu kół 17-18 cali", "od 150 zł"],
    ["Wymiana kompletu kół 19 cali i większych", "od 180 zł"],
    ["SUV / samochód dostawczy", "od 200 zł"],
    ["Naprawa przebicia", "od 60 zł"],
    ["Wymiana zaworu", "od 20 zł"],
    ["Obsługa / programowanie TPMS", "od 60 zł"],
    ["Przechowalnia opon - sezon", "od 120 zł"]
  ];
  const mechRows = [
    ["Diagnostyka komputerowa", "od 120 zł"],
    ["Serwis olejowy", "od 100 zł + części"],
    ["Geometria zawieszenia 3D", "od 160 zł"],
    ["Wymiana klocków hamulcowych - oś", "od 180 zł + części"],
    ["Wymiana tarcz i klocków - oś", "od 280 zł + części"],
    ["Kontrola / diagnostyka DPF", "od 150 zł"],
    ["Serwis klimatyzacji R134a", "od 180 zł"],
    ["Wycena większej naprawy", "po oględzinach"]
  ];
  return `
    ${pageHero("Cennik", "Cennik usług warsztatowych", "Orientacyjne ceny pomagają klientowi podjąć decyzję, ale finalna wycena zależy od auta, rozmiaru kół, stanu części i zakresu prac.", img.balance)}
    <section class="section">
      <div class="container content-block">
        <div class="note-box">Ceny są przykładowe dla szkicu strony. W realnym wdrożeniu warto podmienić je na aktualny cennik AutoKliniki i dopisać warunki dla nietypowych rozmiarów kół.</div>
        <div class="price-grid">
          ${priceTable("Wulkanizacja", "Wymiana, naprawa i obsługa kół.", tyreRows)}
          ${priceTable("Mechanika", "Najczęstsze usługi serwisowe.", mechRows)}
        </div>
      </div>
    </section>
    <section class="section section-soft">
      <div class="container split">
        <div class="rich-text">
          <h2>Nie widzisz swojej naprawy?</h2>
          <p>Przy mechanice dokładna cena zależy od modelu auta, dostępu do części i czasu pracy. Najlepiej opisać objawy i podać markę, model, rocznik oraz silnik.</p>
        </div>
        <div class="quote-card">
          <h3>Zapytaj o koszt</h3>
          <p>Formularz zbiera dane potrzebne do szybkiego oddzwonienia.</p>
          ${quoteForm()}
        </div>
      </div>
    </section>
  `;
}

function priceTable(title, copy, rows) {
  return `
    <article class="price-card">
      <div class="price-head"><h2>${title}</h2><p>${copy}</p></div>
      <table class="price-table">
        <thead><tr><th>Usługa</th><th>Cena</th></tr></thead>
        <tbody>${rows.map(([name, price]) => `<tr><td>${name}</td><td>${price}</td></tr>`).join("")}</tbody>
      </table>
    </article>
  `;
}

function galleryPage() {
  return `
    ${pageHero("Galeria", "Realizacje i zaplecze warsztatu", "Zdjęcia z obecnej galerii pokazują realne auta, sprzęt i typowe prace wykonywane w AutoKlinice.", img.bmw)}
    <section class="section">
      <div class="container">
        ${sectionHead("Warsztat w praktyce", "Mechanika, opony, dostawcze i diagnostyka", "Galeria nie jest pustą ozdobą - pomaga klientowi zobaczyć, że warsztat realnie wykonuje opisane usługi.")}
        <div class="gallery-grid">
          ${gallery.map(([src, caption]) => `
            <figure class="gallery-item">
              <img src="${src}" alt="${caption}" loading="lazy">
              <figcaption class="gallery-caption">${caption}</figcaption>
            </figure>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function contactPage() {
  return `
    ${pageHero("Kontakt", "Skontaktuj się z AutoKliniką", "Zadzwoń, wyślij zapytanie albo przyjedź na ul. Śląską 64A w Chrzanowie. Najszybciej ustalisz termin telefonicznie.", img.hero)}
    <section class="section">
      <div class="container contact-layout">
        <div class="contact-grid">
          <div class="contact-card"><div class="contact-line">${icon("map-pin")}<div><strong>Adres</strong><span>${company.address}<br>${company.addressNote}</span></div></div></div>
          <div class="contact-card"><div class="contact-line">${icon("phone-call")}<div><strong>Telefon</strong><a href="tel:${company.phoneHref}">${company.phone}</a></div></div></div>
          <div class="contact-card"><div class="contact-line">${icon("mail")}<div><strong>Email</strong><a href="mailto:${company.email}">${company.email}</a></div></div></div>
          <div class="contact-card"><div class="contact-line">${icon("clock")}<div><strong>Godziny otwarcia</strong><span>Poniedziałek-piątek: 6:00-17:00<br>Sobota: 9:00-13:00<br>W niektóre dni warsztat działa dłużej - zadzwoń, aby sprawdzić.</span></div></div></div>
        </div>
        <div class="quote-card">
          <h3>Wyślij wiadomość</h3>
          <p>Krótko opisz auto i sprawę. Formularz w prototypie pokazuje docelowy układ, bez integracji backendowej.</p>
          ${quoteForm()}
        </div>
      </div>
    </section>
    <section class="section section-soft">
      <div class="container">
        ${sectionHead("Mapa", "Jak dojechać?")}
        <iframe class="map-frame" loading="lazy" allowfullscreen src="https://www.google.com/maps?q=Chrzan%C3%B3w%2C%20ul.%20%C5%9Al%C4%85ska%2064A&output=embed" title="Mapa dojazdu do AutoKlinika Chrzanów"></iframe>
      </div>
    </section>
  `;
}

function quotePage() {
  return `
    ${pageHero("Wycena", "Uzyskaj wycenę naprawy", "Podaj dane auta, objawy i preferowany kontakt. W realnym wdrożeniu formularz można podłączyć do maila, CRM albo systemu rezerwacji.", img.seat)}
    <section class="section">
      <div class="container split">
        <div class="quote-card">
          <h3>Formularz szybkiej wyceny</h3>
          <p>Im dokładniejszy opis, tym łatwiej przygotować sensowną odpowiedź przed wizytą.</p>
          ${quoteForm()}
        </div>
        <div class="content-block">
          <div class="info-card">${icon("clipboard-check")}<h3>Co dopisać w zgłoszeniu?</h3><p>Markę, model, rocznik, silnik, przebieg, objawy, kontrolki na desce oraz to, kiedy problem występuje.</p></div>
          <div class="info-card">${icon("phone")}<h3>Potrzebujesz szybciej?</h3><p>Zadzwoń pod <a href="tel:${company.phoneHref}">${company.phone}</a>. Telefon jest najlepszy, gdy auto nie powinno dalej jechać.</p></div>
          <div class="info-card">${icon("map-pin")}<h3>Adres warsztatu</h3><p>${company.address}<br>${company.addressNote}</p></div>
        </div>
      </div>
    </section>
  `;
}

function render(page) {
  const root = document.getElementById("site-root");
  const content = {
    home: homePage,
    services: servicesPage,
    mechanika: () => servicePage("mechanika"),
    tyres: () => servicePage("tyres"),
    storage: () => servicePage("storage"),
    vans: () => servicePage("vans"),
    dpf: () => servicePage("dpf"),
    pricing: pricingPage,
    gallery: galleryPage,
    contact: contactPage,
    quote: quotePage
  }[page] || homePage;

  const [title, description] = pageMeta[page] || pageMeta.home;
  document.title = title;
  const meta = document.querySelector("meta[name='description']");
  if (meta) meta.setAttribute("content", description);

  root.innerHTML = `
    <div class="site-shell">
      ${header(page)}
      <main>${content()}</main>
      ${footer()}
    </div>
  `;

  setupInteractions();
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function setupInteractions() {
  const toggle = document.querySelector("[data-menu-toggle]");
  if (toggle) {
    toggle.addEventListener("click", () => {
      document.body.classList.toggle("menu-open");
      const open = document.body.classList.contains("menu-open");
      toggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
    });
  }

  document.querySelectorAll("[data-form]").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const status = form.querySelector("[data-form-status]");
      if (status) status.classList.add("visible");
      form.reset();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  render(document.body.dataset.page || "home");
});
