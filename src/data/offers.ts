import type { Locale } from "../i18n/locales";
import type { TutorId } from "./tutors";

export const offerIds = ["beginners", "conversation", "exams"] as const;
export type OfferId = (typeof offerIds)[number];

export type Offer = {
  title: string;
  navLabel: string;
  description: string;
  heading: string;
  intro: string;
  fit: string[];
  learningSteps: { title: string; text: string }[];
  teacherIds: TutorId[];
  enquiry: string;
  faq: { question: string; answer: string }[];
};

type OfferLabels = {
  fit: string;
  learningSteps: string;
  teachers: string;
  effectiveLesson: string;
  enquire: string;
  related: string;
};

export const offerLabels: Record<Locale, OfferLabels> = {
  uk: {
    fit: "Кому підійдуть заняття",
    learningSteps: "Над чим працюємо",
    teachers: "Викладачі та вартість",
    effectiveLesson: "за заняття в пакеті",
    enquire: "Обговорити заняття",
    related: "Інші напрями навчання",
  },
  pl: {
    fit: "Dla kogo są te zajęcia",
    learningSteps: "Nad czym pracujemy",
    teachers: "Lektorzy i ceny",
    effectiveLesson: "za lekcję w pakiecie",
    enquire: "Zapytaj o zajęcia",
    related: "Inne kierunki nauki",
  },
  ru: {
    fit: "Кому подойдут занятия",
    learningSteps: "Над чем работаем",
    teachers: "Преподаватели и стоимость",
    effectiveLesson: "за занятие в пакете",
    enquire: "Обсудить занятия",
    related: "Другие направления обучения",
  },
};

export const offers: Record<Locale, Record<OfferId, Offer>> = {
  uk: {
    beginners: {
      title: "Польська з нуля онлайн з Марією або Андрієм",
      navLabel: "Польська з нуля",
      description:
        "Індивідуальні онлайн-заняття з польської для початківців із Марією або Андрієм: зрозуміла граматика, словниковий запас і перші розмови. Формат та ціни.",
      heading: "Польська з нуля: почнімо з основ",
      intro:
        "Не знаєте, з чого почати? З Марією або Андрієм ви поступово розбиратиметеся в польській: від перших слів і простих речень до зрозумілої граматики та спілкування в повсякденних ситуаціях.",
      fit: [
        "Ви ще не вивчали польську й хочете почати без попередньої підготовки.",
        "Знаєте окремі слова, але поки складно побудувати речення чи зрозуміти відповідь.",
        "Потрібна послідовна робота над основами, а не лише розмовна практика.",
      ],
      learningSteps: [
        {
          title: "Зрозуміти, з чого починати",
          text: "Обговорюємо ваш досвід, цілі та труднощі, щоб врахувати їх у навчанні.",
        },
        {
          title: "Поєднати слова й граматику",
          text: "Пояснюємо правила на прикладах і застосовуємо їх на практиці. Марія працює за спільною програмою команди з авторськими матеріалами Андрія.",
        },
        {
          title: "Поступово використовувати мову",
          text: "Розвиваємо словниковий запас, розуміння мовлення й навички розмови. Повертаємося до того, що потребує додаткового пояснення.",
        },
      ],
      teacherIds: ["maria", "andrzej"],
      enquiry:
        "Напишіть Андрію, чи вивчали ви польську раніше та для чого вона вам потрібна. Обговоріть вибір між Марією та Андрієм і подальші кроки.",
      faq: [
        {
          question: "Чи можна прийти зовсім без знання польської?",
          answer:
            "Так. І Марія, і Андрій працюють із початківцями з нуля. Якщо ви вже щось вивчали самостійно, розкажіть про це: так буде простіше зрозуміти, які основи потребують уваги.",
        },
        {
          question: "Чим відрізняються заняття з Марією та Андрієм?",
          answer:
            "Марія допомагає опанувати основи й поступово рухатися до B1+, використовуючи програму та матеріали Андрія. Андрій працює від нуля до просунутих рівнів і також готує до іспитів. Безкоштовне пробне заняття тривалістю 25 хвилин є лише в Марії.",
        },
        {
          question: "Коли я зможу перейти до розмовної практики з Івоною?",
          answer:
            "Рекомендований мінімальний рівень для занять з Івоною — B1. Якщо ви ще опановуєте основи, варто розглянути розмовну практику з Марією або Андрієм. Тривалість цього етапу залежить від початкових знань, темпу та регулярності роботи — фіксованого строку немає.",
        },
      ],
    },
    conversation: {
      title: "Розмовна польська онлайн з Івоною",
      navLabel: "Розмовна польська",
      description:
        "Розмовна практика польської з носійкою мови Івоною: живе спілкування, вимова та інтонація. Індивідуально онлайн; рекомендований мінімальний рівень — B1.",
      heading: "Розмовна польська: більше живого спілкування",
      intro:
        "Знаєте польську, але під час розмови бракує впевненості? На заняттях з Івоною, носійкою польської мови, увага зосереджена на спілкуванні, вимові та природному звучанні. Рекомендований мінімальний рівень для цього напряму — B1.",
      fit: [
        "У вас рівень B1 або вище, і ви хочете більше говорити польською.",
        "Ви розумієте співрозмовника, але вам складно вільно висловлювати власні думки.",
        "Хочете попрацювати над вимовою, інтонацією та нюансами повсякденної мови.",
      ],
      learningSteps: [
        {
          title: "Практикувати живу розмову",
          text: "Зосереджуємося на спілкуванні польською та навичці висловлювати свої думки, а не на вивченні мови з нуля.",
        },
        {
          title: "Працювати над звучанням",
          text: "Приділяємо увагу вимові, акценту й інтонації, щоб мовлення ставало природнішим.",
        },
        {
          title: "Помічати нюанси",
          text: "Розбираємо особливості повсякденної польської та поступово долаємо мовний бар’єр через практику.",
        },
      ],
      teacherIds: ["iwona"],
      enquiry:
        "Напишіть Андрію, який у вас рівень і що саме складно в розмові. Якщо рівень нижчий за рекомендований B1 або ви його не знаєте, обговоріть, який формат вам підійде, зокрема заняття з Марією чи Андрієм.",
      faq: [
        {
          question: "Чи підійдуть заняття з Івоною, якщо я початківець?",
          answer:
            "Рекомендований мінімальний рівень для занять з Івоною — B1, адже основна увага тут — живому спілкуванню. Якщо ви початківець, обговоріть свій рівень з Андрієм. Для старту з нуля та роботи над основами варто розглянути Марію або Андрія: з ними можна розвивати й розмовні навички.",
        },
        {
          question: "Це курс граматики чи розмовна практика?",
          answer:
            "Основна увага — живому спілкуванню, вимові, інтонації та природності мовлення. Якщо потрібне системне пояснення граматики, обговоріть заняття з Андрієм або Марією.",
        },
        {
          question: "Чи є безкоштовне пробне заняття з Івоною?",
          answer:
            "Безкоштовне пробне заняття не передбачене для Івони. У команді безкоштовне пробне тривалістю 25 хвилин пропонує лише Марія; її заняття — окремий варіант для роботи над основами та розвитку мови.",
        },
      ],
    },
    exams: {
      title: "Підготовка до державних іспитів B1, B2, C1 і TELC",
      navLabel: "Підготовка до іспитів",
      description:
        "Індивідуальна підготовка з Андрієм онлайн: державні іспити з польської B1, B2, C1 та окремий напрям TELC. Підхід до навчання, формат і ціни.",
      heading: "Підготовка до іспиту з польської з Андрієм",
      intro:
        "Андрій готує до державних іспитів з польської на рівнях B1, B2 та C1, а також окремо до іспиту TELC. Починаємо з уточнення вашого іспиту, поточного рівня та того, над чим потрібно попрацювати.",
      fit: [
        "Ви плануєте складати державний іспит із польської на рівень B1, B2 або C1.",
        "Вам потрібна підготовка саме до TELC — це окремий напрям, а не інша назва державного іспиту.",
        "Хочете системно розібрати мовні труднощі з викладачем, який займається підготовкою до іспитів.",
      ],
      learningSteps: [
        {
          title: "Уточнити мету",
          text: "Розкажіть, який саме іспит і рівень ви обрали, та повідомте заплановану дату, якщо вона вже відома.",
        },
        {
          title: "Працювати системно",
          text: "Андрій поєднує власну програму й навчальні матеріали зі зрозумілим поясненням граматики та практикою, враховуючи ваш рівень і мету.",
        },
        {
          title: "Розібрати складне",
          text: "Приділяємо увагу темам і мовним навичкам, які потребують роботи. Обсяг та темп підготовки обговорюємо індивідуально.",
        },
      ],
      teacherIds: ["andrzej"],
      enquiry:
        "Напишіть Андрію назву іспиту — державний B1, B2, C1 чи TELC — ваш поточний рівень і бажану дату складання. Це допоможе предметно обговорити підготовку.",
      faq: [
        {
          question: "Державний іспит і TELC — це одна й та сама підготовка?",
          answer:
            "Ні. Це окремі іспити, тому перед початком потрібно уточнити, до якого саме ви готуєтеся. Андрій працює з державними іспитами B1, B2, C1 та з TELC; конкретний варіант TELC обговоріть із ним.",
        },
        {
          question:
            "Чи можна почати підготовку, якщо мій рівень ще недостатній?",
          answer:
            "Андрій також навчає польської з нуля. Розкажіть про свої знання та мету: спочатку може знадобитися робота над загальною мовною базою. Фіксованої кількості занять до готовності до іспиту немає.",
        },
        {
          question:
            "Чи гарантують заняття складання іспиту або дозвіл на проживання?",
          answer:
            "Ні. Навчання не гарантує результату іспиту чи адміністративного рішення. Якщо сертифікат потрібен для конкретної процедури, актуальні вимоги до документа слід перевірити у відповідній установі до вибору іспиту.",
        },
      ],
    },
  },
  pl: {
    beginners: {
      title: "Polski od zera online z Marią lub Andrzejem",
      navLabel: "Polski od zera",
      description:
        "Indywidualne lekcje polskiego online dla początkujących z Marią lub Andrzejem: zrozumiała gramatyka, słownictwo i pierwsze rozmowy. Forma zajęć i ceny.",
      heading: "Polski od zera: zacznijmy od podstaw",
      intro:
        "Nie wiesz, od czego zacząć? Z Marią lub Andrzejem stopniowo poznasz podstawy polskiego: od pierwszych słów i prostych zdań po zrozumienie gramatyki i rozmowy w codziennych sytuacjach.",
      fit: [
        "Jeszcze nie uczysz się polskiego i chcesz zacząć bez wcześniejszego przygotowania.",
        "Znasz pojedyncze słowa, ale trudno Ci zbudować zdanie lub zrozumieć odpowiedź.",
        "Potrzebujesz uporządkowanej pracy nad podstawami, a nie samych konwersacji.",
      ],
      learningSteps: [
        {
          title: "Ustalić punkt wyjścia",
          text: "Rozmawiamy o Twoich dotychczasowych doświadczeniach, celach i trudnościach, żeby uwzględnić je w nauce.",
        },
        {
          title: "Połączyć słowa z gramatyką",
          text: "Wyjaśniamy zasady na przykładach i stosujemy je w praktyce. Maria korzysta ze wspólnego programu zespołu i autorskich materiałów Andrzeja.",
        },
        {
          title: "Stopniowo używać języka",
          text: "Rozwijamy słownictwo, rozumienie ze słuchu i mówienie. Wracamy do zagadnień, które wymagają dodatkowego wyjaśnienia.",
        },
      ],
      teacherIds: ["maria", "andrzej"],
      enquiry:
        "Napisz do Andrzeja, czy masz już za sobą naukę polskiego i do czego potrzebujesz języka. Porozmawiajcie o wyborze Marii lub Andrzeja oraz o kolejnych krokach.",
      faq: [
        {
          question: "Czy mogę zacząć bez żadnej znajomości polskiego?",
          answer:
            "Tak. Zarówno Maria, jak i Andrzej pracują z osobami zaczynającymi od zera. Jeśli uczysz się już samodzielnie, opowiedz o tym — łatwiej będzie ustalić, które podstawy wymagają uwagi.",
        },
        {
          question: "Czym różnią się zajęcia z Marią i Andrzejem?",
          answer:
            "Maria pomaga opanować podstawy i stopniowo rozwijać język w kierunku B1+, korzystając z programu i materiałów Andrzeja. Andrzej uczy od zera do poziomów zaawansowanych i przygotowuje też do egzaminów. Bezpłatną, 25-minutową lekcję próbną oferuje tylko Maria.",
        },
        {
          question: "Kiedy mogę przejść na konwersacje z Iwoną?",
          answer:
            "Zalecany minimalny poziom do zajęć z Iwoną to B1. Jeśli nadal budujesz podstawy, warto rozważyć ćwiczenie mówienia z Marią lub Andrzejem. Czas potrzebny na ten etap zależy od wiedzy wyjściowej, tempa i regularności nauki — nie ma jednej ustalonej daty.",
        },
      ],
    },
    conversation: {
      title: "Konwersacje po polsku online z Iwoną",
      navLabel: "Konwersacje po polsku",
      description:
        "Konwersacje po polsku z Iwoną, native speakerką: żywa rozmowa, wymowa i intonacja. Indywidualne zajęcia online; zalecany minimalny poziom to B1.",
      heading: "Konwersacje po polsku: więcej żywej rozmowy",
      intro:
        "Znasz polski, ale w rozmowie brakuje Ci pewności? Zajęcia z Iwoną, dla której polski jest językiem ojczystym, skupiają się na komunikacji, wymowie i naturalnym brzmieniu. Zalecany minimalny poziom dla tego kierunku to B1.",
      fit: [
        "Masz poziom B1 lub wyższy i chcesz więcej mówić po polsku.",
        "Rozumiesz rozmówcę, ale trudno Ci swobodnie wyrażać własne myśli.",
        "Chcesz popracować nad wymową, intonacją i niuansami codziennego języka.",
      ],
      learningSteps: [
        {
          title: "Ćwiczyć żywą rozmowę",
          text: "Skupiamy się na komunikacji po polsku i wyrażaniu własnych myśli, a nie na nauce języka od zera.",
        },
        {
          title: "Pracować nad brzmieniem",
          text: "Poświęcamy uwagę wymowie, akcentowi i intonacji, aby wypowiedzi brzmiały naturalniej.",
        },
        {
          title: "Dostrzegać niuanse",
          text: "Przyglądamy się codziennej polszczyźnie i stopniowo przełamujemy barierę językową poprzez praktykę.",
        },
      ],
      teacherIds: ["iwona"],
      enquiry:
        "Napisz do Andrzeja, jaki masz poziom i co sprawia Ci trudność w rozmowie. Jeśli Twój poziom jest niższy niż zalecane B1 albo go nie znasz, omówcie wybór odpowiedniej formy nauki, w tym zajęcia z Marią lub Andrzejem.",
      faq: [
        {
          question: "Czy zajęcia z Iwoną są odpowiednie dla początkujących?",
          answer:
            "Zalecany minimalny poziom do zajęć z Iwoną to B1, ponieważ skupiają się one na żywej komunikacji. Jeśli zaczynasz naukę, omów swój poziom z Andrzejem. Do nauki od zera i pracy nad podstawami warto rozważyć Marię albo Andrzeja — z nimi również możesz rozwijać mówienie.",
        },
        {
          question: "Czy to kurs gramatyki, czy konwersacje?",
          answer:
            "Najważniejsze są żywa komunikacja, wymowa, intonacja i naturalne brzmienie wypowiedzi. Jeśli potrzebujesz systematycznych wyjaśnień gramatycznych, porozmawiaj o zajęciach z Andrzejem lub Marią.",
        },
        {
          question: "Czy Iwona oferuje bezpłatną lekcję próbną?",
          answer:
            "Nie oferujemy bezpłatnej lekcji próbnej z Iwoną. W zespole taką lekcję, trwającą 25 minut, prowadzi tylko Maria. Jej zajęcia to osobna propozycja pracy nad podstawami i rozwijania znajomości języka.",
        },
      ],
    },
    exams: {
      title: "Przygotowanie do egzaminów państwowych B1, B2, C1 i TELC",
      navLabel: "Przygotowanie do egzaminów",
      description:
        "Indywidualne przygotowanie online z Andrzejem: egzaminy państwowe z polskiego B1, B2, C1 oraz osobny kierunek TELC. Podejście, forma zajęć i ceny.",
      heading: "Przygotowanie do egzaminu z polskiego z Andrzejem",
      intro:
        "Andrzej przygotowuje do egzaminów państwowych z języka polskiego na poziomach B1, B2 i C1, a także osobno do egzaminu TELC. Zaczynamy od ustalenia, jaki egzamin wybierasz, jaki masz poziom i nad czym potrzebujesz popracować.",
      fit: [
        "Planujesz przystąpić do egzaminu państwowego z polskiego na poziomie B1, B2 lub C1.",
        "Potrzebujesz przygotowania do TELC — to osobny kierunek, nie inna nazwa egzaminu państwowego.",
        "Chcesz uporządkować wiedzę i pracować nad trudnościami z lektorem zajmującym się przygotowaniem do egzaminów.",
      ],
      learningSteps: [
        {
          title: "Sprecyzować cel",
          text: "Powiedz, jaki egzamin i poziom wybierasz, oraz podaj planowany termin, jeśli jest już znany.",
        },
        {
          title: "Pracować systematycznie",
          text: "Andrzej łączy własny program i materiały ze zrozumiałym wyjaśnianiem gramatyki oraz praktyką, uwzględniając Twój poziom i cel.",
        },
        {
          title: "Wyjaśnić trudne zagadnienia",
          text: "Poświęcamy uwagę tematom i umiejętnościom językowym, które wymagają pracy. Zakres i tempo przygotowania omawiamy indywidualnie.",
        },
      ],
      teacherIds: ["andrzej"],
      enquiry:
        "Napisz Andrzejowi, jaki egzamin wybierasz — państwowy B1, B2, C1 czy TELC — jaki masz obecnie poziom i kiedy chcesz podejść do egzaminu. To ułatwi konkretną rozmowę o przygotowaniu.",
      faq: [
        {
          question:
            "Czy egzamin państwowy i TELC oznaczają to samo przygotowanie?",
          answer:
            "Nie. To odrębne egzaminy, więc przed rozpoczęciem zajęć trzeba ustalić, do którego się przygotowujesz. Andrzej pracuje z egzaminami państwowymi B1, B2, C1 oraz z TELC; konkretny wariant TELC omów z nim bezpośrednio.",
        },
        {
          question: "Czy mogę zacząć, jeśli mój poziom jest jeszcze za niski?",
          answer:
            "Andrzej uczy również od zera. Opowiedz o swojej znajomości języka i celu — najpierw może być potrzebna praca nad ogólnymi podstawami. Nie ma stałej liczby lekcji, po której każda osoba będzie gotowa do egzaminu.",
        },
        {
          question: "Czy zajęcia gwarantują zdany egzamin lub prawo pobytu?",
          answer:
            "Nie. Nauka nie gwarantuje wyniku egzaminu ani decyzji administracyjnej. Jeśli certyfikat jest potrzebny do konkretnej procedury, przed wyborem egzaminu sprawdź aktualne wymagania dotyczące dokumentu we właściwej instytucji.",
        },
      ],
    },
  },
  ru: {
    beginners: {
      title: "Польский с нуля онлайн с Марией или Андреем",
      navLabel: "Польский с нуля",
      description:
        "Индивидуальные онлайн-занятия польским для начинающих с Марией или Андреем: понятная грамматика, словарный запас и первые разговоры. Формат и цены.",
      heading: "Польский с нуля: начнём с основ",
      intro:
        "Не знаете, с чего начать? С Марией или Андреем вы постепенно разберётесь в польском: от первых слов и простых предложений до понятной грамматики и общения в повседневных ситуациях.",
      fit: [
        "Вы ещё не изучали польский и хотите начать без предварительной подготовки.",
        "Знаете отдельные слова, но пока сложно построить предложение или понять ответ.",
        "Вам нужна последовательная работа над основами, а не только разговорная практика.",
      ],
      learningSteps: [
        {
          title: "Понять, с чего начинать",
          text: "Обсуждаем ваш опыт, цели и трудности, чтобы учитывать их в обучении.",
        },
        {
          title: "Соединить слова и грамматику",
          text: "Объясняем правила на примерах и применяем их на практике. Мария работает по общей программе команды с авторскими материалами Андрея.",
        },
        {
          title: "Постепенно использовать язык",
          text: "Развиваем словарный запас, понимание речи на слух и разговорные навыки. Возвращаемся к тому, что требует дополнительных объяснений.",
        },
      ],
      teacherIds: ["maria", "andrzej"],
      enquiry:
        "Напишите Андрею, изучали ли вы польский раньше и для чего он вам нужен. Обсудите выбор между Марией и Андреем и дальнейшие шаги.",
      faq: [
        {
          question: "Можно ли прийти совсем без знания польского?",
          answer:
            "Да. И Мария, и Андрей работают с начинающими с нуля. Если вы уже что-то изучали самостоятельно, расскажите об этом: так будет проще понять, какие основы требуют внимания.",
        },
        {
          question: "Чем отличаются занятия с Марией и Андреем?",
          answer:
            "Мария помогает освоить основы и постепенно двигаться к B1+, используя программу и материалы Андрея. Андрей работает от нуля до продвинутых уровней и также готовит к экзаменам. Бесплатное пробное занятие длительностью 25 минут есть только у Марии.",
        },
        {
          question: "Когда можно перейти к разговорной практике с Ивоной?",
          answer:
            "Рекомендуемый минимальный уровень для занятий с Ивоной — B1. Если вы ещё осваиваете основы, стоит рассмотреть разговорную практику с Марией или Андреем. Продолжительность этого этапа зависит от начальных знаний, темпа и регулярности работы — фиксированного срока нет.",
        },
      ],
    },
    conversation: {
      title: "Разговорный польский онлайн с Ивоной",
      navLabel: "Разговорный польский",
      description:
        "Разговорная практика польского с носителем языка Ивоной: живое общение, произношение и интонация. Индивидуально онлайн; рекомендуемый минимальный уровень — B1.",
      heading: "Разговорный польский: больше живого общения",
      intro:
        "Знаете польский, но во время разговора не хватает уверенности? На занятиях с Ивоной, носителем польского языка, внимание сосредоточено на общении, произношении и естественном звучании. Рекомендуемый минимальный уровень для этого направления — B1.",
      fit: [
        "У вас уровень B1 или выше, и вы хотите больше говорить по-польски.",
        "Вы понимаете собеседника, но вам сложно свободно выражать свои мысли.",
        "Хотите поработать над произношением, интонацией и нюансами повседневной речи.",
      ],
      learningSteps: [
        {
          title: "Практиковать живой разговор",
          text: "Сосредоточиваемся на общении по-польски и умении выражать свои мысли, а не на изучении языка с нуля.",
        },
        {
          title: "Работать над звучанием",
          text: "Уделяем внимание произношению, акценту и интонации, чтобы речь становилась естественнее.",
        },
        {
          title: "Замечать нюансы",
          text: "Разбираем особенности повседневного польского и постепенно преодолеваем языковой барьер через практику.",
        },
      ],
      teacherIds: ["iwona"],
      enquiry:
        "Напишите Андрею, какой у вас уровень и что именно сложно в разговоре. Если уровень ниже рекомендуемого B1 или вы его не знаете, обсудите, какой формат вам подойдёт, в том числе занятия с Марией или Андреем.",
      faq: [
        {
          question: "Подойдут ли занятия с Ивоной, если я начинающий?",
          answer:
            "Рекомендуемый минимальный уровень для занятий с Ивоной — B1, поскольку основное внимание здесь — живому общению. Если вы начинающий, обсудите свой уровень с Андреем. Для старта с нуля и работы над основами стоит рассмотреть Марию или Андрея: с ними можно развивать и разговорные навыки.",
        },
        {
          question: "Это курс грамматики или разговорная практика?",
          answer:
            "Основное внимание — живому общению, произношению, интонации и естественности речи. Если нужны системные объяснения грамматики, обсудите занятия с Андреем или Марией.",
        },
        {
          question: "Есть ли бесплатное пробное занятие с Ивоной?",
          answer:
            "Бесплатное пробное занятие для Ивоны не предусмотрено. В команде бесплатное пробное длительностью 25 минут предлагает только Мария; её занятия — отдельный вариант для работы над основами и развития языка.",
        },
      ],
    },
    exams: {
      title: "Подготовка к государственным экзаменам B1, B2, C1 и TELC",
      navLabel: "Подготовка к экзаменам",
      description:
        "Индивидуальная подготовка с Андреем онлайн: государственные экзамены по польскому B1, B2, C1 и отдельное направление TELC. Подход, формат и цены.",
      heading: "Подготовка к экзамену по польскому с Андреем",
      intro:
        "Андрей готовит к государственным экзаменам по польскому на уровнях B1, B2 и C1, а также отдельно к экзамену TELC. Начинаем с уточнения вашего экзамена, текущего уровня и того, над чем нужно поработать.",
      fit: [
        "Вы планируете сдавать государственный экзамен по польскому на уровень B1, B2 или C1.",
        "Вам нужна подготовка именно к TELC — это отдельное направление, а не другое название государственного экзамена.",
        "Хотите системно разобрать языковые трудности с преподавателем, который занимается подготовкой к экзаменам.",
      ],
      learningSteps: [
        {
          title: "Уточнить цель",
          text: "Расскажите, какой именно экзамен и уровень вы выбрали, и сообщите планируемую дату, если она уже известна.",
        },
        {
          title: "Работать системно",
          text: "Андрей сочетает собственную программу и учебные материалы с понятным объяснением грамматики и практикой, учитывая ваш уровень и цель.",
        },
        {
          title: "Разобрать сложное",
          text: "Уделяем внимание темам и языковым навыкам, которые требуют работы. Объём и темп подготовки обсуждаем индивидуально.",
        },
      ],
      teacherIds: ["andrzej"],
      enquiry:
        "Напишите Андрею название экзамена — государственный B1, B2, C1 или TELC — ваш текущий уровень и желаемую дату сдачи. Это поможет предметно обсудить подготовку.",
      faq: [
        {
          question:
            "Государственный экзамен и TELC — это одна и та же подготовка?",
          answer:
            "Нет. Это отдельные экзамены, поэтому до начала занятий нужно уточнить, к какому именно вы готовитесь. Андрей работает с государственными экзаменами B1, B2, C1 и с TELC; конкретный вариант TELC обсудите с ним.",
        },
        {
          question:
            "Можно ли начать подготовку, если моего уровня пока недостаточно?",
          answer:
            "Андрей также обучает польскому с нуля. Расскажите о своих знаниях и цели: сначала может понадобиться работа над общей языковой базой. Фиксированного количества занятий до готовности к экзамену нет.",
        },
        {
          question:
            "Гарантируют ли занятия сдачу экзамена или вид на жительство?",
          answer:
            "Нет. Обучение не гарантирует результата экзамена или административного решения. Если сертификат нужен для конкретной процедуры, актуальные требования к документу следует проверить в соответствующем учреждении до выбора экзамена.",
        },
      ],
    },
  },
};
