import type { Locale } from "./locales";
import type { TutorId } from "../data/tutors";

type Tutor = {
  name: string;
  role: string;
  summary: string;
  specialties: string[];
  details: string[];
  imageAlt: string;
};

type Content = {
  title: string;
  description: string;
  skip: string;
  nav: {
    main: string;
    goals: string;
    approach: string;
    team: string;
    contact: string;
    languages: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    description: string;
    cta: string;
    secondary: string;
    caption: string;
    captionRole: string;
    highlights: string[];
  };
  goals: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { number: string; title: string; text: string }[];
  };
  approach: {
    eyebrow: string;
    title: string;
    text: string;
    items: { title: string; text: string }[];
    quote: string;
  };
  team: {
    eyebrow: string;
    title: string;
    intro: string;
    more: string;
    tutors: Record<TutorId, Tutor>;
  };
  pricing: {
    title: string;
    intro: string;
    lessonLabel: string;
    packageLabel: string;
    savingsLabel: string;
    tutors: Record<
      TutorId,
      {
        title: string;
        trial?: string;
        description: string;
        note?: string;
      }
    >;
    closing: string;
  };
  social: { eyebrow: string; title: string; intro: string; newTab: string };
  start: { eyebrow: string; title: string; steps: string[] };
  faq: {
    eyebrow: string;
    title: string;
    intro: string;
    items: {
      question: string;
      answer: string;
      link?: { href: string; text: string };
    }[];
    termsLink: string;
  };
  contact: { eyebrow: string; title: string; text: string; cta: string };
  footer: {
    tagline: string;
    navigation: string;
    terms: string;
    rights: string;
  };
  terms: {
    title: string;
    intro: string;
    back: string;
    headings: string[];
    clauses: string[][];
  };
};

export const content: Record<Locale, Content> = {
  uk: {
    title: "Польська онлайн з викладачем | Polski z Andrzejem",
    description:
      "Уроки польської онлайн з Андрієм, Марією та Івоною: для початківців, розмовна практика та підготовка до іспитів B1, B2, C1 і TELC.",
    skip: "Перейти до основного вмісту",
    nav: {
      main: "Головна навігація",
      goals: "Напрями",
      approach: "Підхід",
      team: "Викладачі",
      contact: "Зв’язатися",
      languages: "Мова сайту",
    },
    hero: {
      eyebrow: "Уроки польської онлайн з турботою про вас",
      title: "Польська, якою ви",
      accent: "заговорите.",
      description:
        "Я Андрій. Разом із Марією та Івоною допомагаю почати з нуля, розговоритися й підготуватися до іспитів.",
      cta: "Написати Андрію в Telegram",
      secondary: "Знайомтеся з командою",
      caption: "Андрій",
      captionRole: "Засновник та викладач",
      highlights: ["Онлайн-заняття", "Від початкового рівня", "Жива практика"],
    },
    goals: {
      eyebrow: "Ваш шлях у польській",
      title: "Для чого вам польська?",
      intro:
        "Для розмов, роботи чи іспиту? Розкажіть нам про свою мету — і почнемо з того, що важливо саме вам.",
      items: [
        {
          number: "01",
          title: "Почати з нуля",
          text: "Почніть із перших слів і поступово розберіться з основами граматики.",
        },
        {
          number: "02",
          title: "Розвивати мову",
          text: "Розширюйте словниковий запас і впевнено використовуйте польську в повсякденному житті.",
        },
        {
          number: "03",
          title: "Підготуватися до іспиту",
          text: "Системна підготовка з Андрієм до державних іспитів B1, B2, C1, а також до іспиту TELC.",
        },
        {
          number: "04",
          title: "Говорити природно",
          text: "Практикуйте живе спілкування, вимову та інтонацію разом із носійкою мови Івоною.",
        },
      ],
    },
    approach: {
      eyebrow: "Як ми навчаємо",
      title: "Менше зубріння.\nБільше розуміння.",
      text: "Граматика потрібна не для того, щоб завчити правило, а щоб скористатися ним у розмові. Тому на заняттях ми пояснюємо, розбираємо приклади й практикуємося.",
      items: [
        {
          title: "Зрозуміла система",
          text: "Послідовна програма та пояснення, які допомагають справді зрозуміти граматику.",
        },
        {
          title: "Практика, що має сенс",
          text: "Працюємо над навичками, які знадобляться в реальному житті.",
        },
        {
          title: "Уважність до вас",
          text: "На заняттях враховуємо ваш рівень, цілі та те, що дається найскладніше.",
        },
      ],
      quote: "Не просто вивчати правила, а розуміти мову і користуватися нею.",
    },
    team: {
      eyebrow: "Люди поруч",
      title: "Познайомтеся з командою.",
      intro:
        "У кожного з нас свій досвід і своя сильна сторона. Познайомтеся з нами та оберіть, що вам ближче.",
      more: "Про підхід до навчання",
      tutors: {
        andrzej: {
          name: "Андрій",
          role: "Засновник · викладач польської",
          summary:
            "Я пояснюю граматику, допомагаю заговорити та готую до іспитів B1–C1 і TELC.",
          specialties: ["Від нуля до C1", "Іспити B1–C1", "TELC"],
          details: [
            "Я допомагаю учням опанувати польську з нуля до просунутих рівнів, а також готую до державних іспитів B1, B2, C1 та до іспиту TELC.",
            "У роботі я поєдную системний підхід, зрозуміле пояснення граматики та багато практики. Важливо не просто заучувати правила, а розуміти мову й вільно використовувати її в повсякденному житті.",
            "Я розробив власні навчальні матеріали та програму, розвиваю команду, підтримую викладачів і контролюю якість навчання.",
          ],
          imageAlt: "Андрій, засновник команди та викладач польської",
        },
        maria: {
          name: "Марія",
          role: "Викладачка польської",
          summary:
            "Я допоможу розібратися з основами й поступово дійти до рівня B1+.",
          specialties: ["Від нуля до B1+", "Граматика", "Розмовна практика"],
          details: [
            "Я допомагаю учням почати вивчення польської з нуля та поступово досягти рівня B1+. На заняттях ми працюємо над граматикою, словниковим запасом, розумінням мовлення та розмовними навичками.",
            "Для мене важлива комфортна атмосфера, у якій складні теми стають зрозумілими. Я пояснюю просто, приділяю увагу труднощам кожного учня та допомагаю подолати мовний бар’єр.",
            "Я використовую авторські матеріали Андрія та отримую від нього постійну методичну підтримку. Мої заняття побудовані за спільною програмою команди.",
          ],
          imageAlt: "Марія, викладачка польської",
        },
        iwona: {
          name: "Івона",
          role: "Носійка польської мови",
          summary:
            "Я допоможу вам практикувати розмову, вимову та природне звучання польської.",
          specialties: ["Носійка мови", "Розмова", "Вимова"],
          details: [
            "Я носійка польської мови та допомагаю учням розвивати розмовні навички, покращувати вимову та працювати над польським акцентом.",
            "На заняттях ми зосереджуємося на живому спілкуванні, правильній вимові, інтонації та природному звучанні мовлення. Я допомагаю подолати мовний бар’єр і краще розуміти нюанси повсякденної польської.",
            "Моя мета — допомогти вам говорити польською природно, вільно та впевнено.",
          ],
          imageAlt: "Івона, носійка польської мови",
        },
      },
    },
    pricing: {
      title: "Формат занять та ціни",
      intro:
        "Усі заняття проходять онлайн в індивідуальному форматі. Тривалість одного заняття — 50 хвилин.",
      lessonLabel: "1 індивідуальне заняття",
      packageLabel: "Пакет із 10 занять",
      savingsLabel: "Економія",
      tutors: {
        andrzej: {
          title: "Заняття з Андрієм",
          description: "Працюю з усіма рівнями — від повного нуля до C1+.",
        },
        maria: {
          title: "Заняття з Марією",
          trial: "Безкоштовне пробне заняття — 25 хвилин",
          description:
            "Марія допоможе вам вивчити польську мову з нуля та поступово досягти рівня B1+.",
        },
        iwona: {
          title: "Розмовна практика з Івоною — носійкою польської мови",
          description:
            "Заняття спрямовані на розвиток розмовних навичок, покращення вимови, роботу над акцентом і подолання мовного бар'єра.",
          note: "Важливо: рекомендований мінімальний рівень для занять з Івоною — B1.",
        },
      },
      closing:
        "Обирайте зручний для себе формат, а ми допоможемо підібрати викладача відповідно до вашого рівня та цілей!",
    },
    social: {
      eyebrow: "Залишаймося на зв’язку",
      title: "Знайдіть нас онлайн.",
      intro: "Знайдіть нас у соцмережах або перегляньте сторінку на Preply.",
      newTab: "Відкривається в новій вкладці",
    },
    start: {
      eyebrow: "Усе починається з розмови",
      title: "Ваш наступний крок — простий.",
      steps: [
        "Напишіть Андрію в Telegram.",
        "Розкажіть про свої цілі та рівень польської.",
        "Разом оберіть викладача й домовтеся про умови занять.",
      ],
    },
    faq: {
      eyebrow: "Корисно знати",
      title: "Залишилися запитання?",
      intro: "Зібрали відповіді, які допоможуть зробити перший крок.",
      items: [
        {
          question: "Чи можна почати вивчати польську з нуля?",
          answer:
            "Так. Андрій і Марія допомагають почати навчання з нуля. Напишіть Андрію, щоб обговорити ваші цілі та обрати викладача.",
        },
        {
          question: "Чи можна підготуватися до іспиту?",
          answer:
            "Андрій готує до державних іспитів B1, B2 і C1, а також до іспиту TELC. Напишіть йому, щоб обговорити вашу мету.",
        },
        {
          question: "Яка вартість занять?",
          answer: "Доступний розклад можна обговорити з Андрієм у Telegram.",
          link: { href: "#pricing", text: "Переглянути ціни" },
        },
        {
          question: "У кого можна пройти безкоштовне пробне заняття?",
          answer:
            "Марія пропонує безкоштовне пробне заняття тривалістю 25 хвилин. Ця пропозиція стосується лише занять із Марією. Звичайне індивідуальне заняття з будь-яким викладачем триває 50 хвилин.",
        },
        {
          question: "Як узгодити розклад і платформу для занять?",
          answer:
            "Напишіть свій рівень, мету та зручні години із часовим поясом. До оплати узгодьте з Андрієм доступного викладача, час, платформу та спосіб оплати, що підходить для вашої країни. Повідомлення саме по собі не бронює заняття.",
        },
        {
          question: "Чи підійде розмовна практика з Івоною початківцям?",
          answer:
            "Для занять з Івоною рекомендований рівень від B1. Якщо ви тільки починаєте, обговоріть заняття з Марією або Андрієм: спочатку важливо опанувати основи.",
        },
        {
          question: "Як перенести заняття?",
          answer:
            "Повідомте викладача не пізніше ніж за 12 годин до початку заняття. Перенесення можливе за наявності вільного часу в розкладі. Повні умови наведені в правилах співпраці.",
        },
      ],
      termsLink: "Переглянути правила співпраці",
    },
    contact: {
      eyebrow: "Почнімо знайомство",
      title: "Готові сказати\n«Cześć»?",
      text: "Розкажіть Андрію, для чого вам польська, і разом обговоріть наступні кроки.",
      cta: "Написати в Telegram",
    },
    footer: {
      tagline: "Польська мова з розумінням та підтримкою.",
      navigation: "Навігація внизу сторінки",
      terms: "Правила співпраці",
      rights: "Навчайтеся у своєму темпі.",
    },
    terms: {
      title: "Правила співпраці та проведення занять",
      intro: "Умови оплати, перенесення та організації занять.",
      back: "На головну",
      headings: [
        "Оплата занять",
        "Перенесення та скасування",
        "Запізнення та відсутність на занятті",
        "Організація занять",
        "Зміна розкладу",
        "Прикінцеві положення",
      ],
      clauses: [
        [
          "1.1. Оплата занять здійснюється заздалегідь, до початку навчання, за обраний пакет занять або окремі заняття.",
          "1.2. Після внесення оплати за учнем закріплюється місце в розкладі викладача.",
          "1.3. Оплата означає підтвердження згоди з цими правилами співпраці.",
          "1.4. Якщо учень розпочав навчання та скористався принаймні одним заняттям, оплачений пакет вважається розпочатим і кошти за нього не повертаються.",
          "1.5. У разі відмови від подальшого навчання після початку занять невикористані заняття не підлягають поверненню або грошовій компенсації.",
        ],
        [
          "2.1. Учень може перенести заняття, попередивши викладача не пізніше ніж за 12 годин до початку запланованого заняття.",
          "2.2. У разі скасування або перенесення заняття менш ніж за 12 годин до його початку заняття вважається проведеним і оплачується повністю.",
          "2.3. Якщо учень не може бути присутнім на занятті, він зобов’язаний заздалегідь повідомити про це викладача.",
          "2.4. Перенесення заняття можливе лише за наявності вільних місць у розкладі викладача.",
        ],
        [
          "3.1. Час заняття визначається згідно з попередньо узгодженим розкладом.",
          "3.2. Якщо учень не приєднався до заняття протягом 10 хвилин від його початку та не повідомив про причину відсутності, заняття вважається проведеним і оплачується повністю.",
          "3.3. Запізнення учня не продовжує час заняття. Урок закінчується в раніше встановлений час.",
        ],
        [
          "4.1. Учень самостійно відповідає за наявність стабільного інтернет-з’єднання, справної техніки та необхідних умов для участі в онлайн-заняттях.",
          "4.2. Викладач надає послуги з навчання польської мови в узгоджений час та відповідно до обраної програми навчання.",
          "4.3. Навчальні матеріали, підготовлені викладачем для занять, призначені для особистого використання учнем і не можуть передаватися третім особам без згоди викладача.",
        ],
        [
          "5.1. У разі необхідності зміни постійного розкладу сторони заздалегідь узгоджують нові дати та час занять.",
          "5.2. Викладач залишає за собою право змінити час заняття за умови попереднього повідомлення учня та запропонувати інший доступний час.",
        ],
        [
          "6.1. Оплата заняття або пакета занять означає, що учень ознайомився з цими правилами та приймає їхні умови.",
          "6.2. Ці правила спрямовані на комфортну організацію навчання та збереження заброньованого часу викладача.",
        ],
      ],
    },
  },
  pl: {
    title: "Lekcje polskiego online | Polski z Andrzejem",
    description:
      "Lekcje polskiego online z Andrzejem, Marią i Iwoną: nauka od podstaw, konwersacje oraz przygotowanie do egzaminów B1, B2, C1 i TELC.",
    skip: "Przejdź do treści",
    nav: {
      main: "Nawigacja główna",
      goals: "Kierunki nauki",
      approach: "Podejście",
      team: "Nauczyciele",
      contact: "Kontakt",
      languages: "Język strony",
    },
    hero: {
      eyebrow: "Lekcje polskiego online z troską o Ciebie",
      title: "Mów po polsku",
      accent: "swobodniej.",
      description:
        "Jestem Andrzej. Razem z Marią i Iwoną pomagamy zacząć od podstaw, ćwiczyć rozmowę i przygotować się do egzaminu.",
      cta: "Napisz do Andrzeja na Telegramie",
      secondary: "Poznaj nasz zespół",
      caption: "Andrzej",
      captionRole: "Założyciel i lektor",
      highlights: ["Zajęcia online", "Od podstaw", "Praktyka mówienia"],
    },
    goals: {
      eyebrow: "Twoja droga do polskiego",
      title: "Po co Ci polski?",
      intro:
        "Do rozmów, pracy czy egzaminu? Opowiedz nam o swoim celu, a zaczniemy od tego, co jest dla Ciebie ważne.",
      items: [
        {
          number: "01",
          title: "Zacznij od podstaw",
          text: "Zacznij od pierwszych słów i stopniowo poznawaj podstawy gramatyki.",
        },
        {
          number: "02",
          title: "Rozwijaj znajomość języka",
          text: "Poszerzaj słownictwo i używaj polskiego pewniej na co dzień.",
        },
        {
          number: "03",
          title: "Przygotuj się do egzaminu",
          text: "Systematyczne przygotowanie z Andrzejem do egzaminów państwowych B1, B2, C1 oraz do egzaminu TELC.",
        },
        {
          number: "04",
          title: "Mów naturalnie",
          text: "Ćwicz rozmowę, wymowę i intonację z Iwoną, dla której polski jest językiem ojczystym.",
        },
      ],
    },
    approach: {
      eyebrow: "Jak uczymy",
      title: "Mniej wkuwania.\nWięcej rozumienia.",
      text: "Gramatyki uczymy się nie po to, by zapamiętać regułę, lecz by użyć jej w rozmowie. Dlatego na zajęciach wyjaśniamy, omawiamy przykłady i ćwiczymy.",
      items: [
        {
          title: "Jasny plan",
          text: "Spójny program i wyjaśnienia, które pomagają naprawdę zrozumieć gramatykę.",
        },
        {
          title: "Praktyka z sensem",
          text: "Pracujemy nad umiejętnościami przydatnymi w prawdziwym życiu.",
        },
        {
          title: "Uważność na Ciebie",
          text: "Na zajęciach uwzględniamy Twój poziom, cele i to, co sprawia Ci najwięcej trudności.",
        },
      ],
      quote:
        "Nie tylko poznawać zasady, ale rozumieć język i z niego korzystać.",
    },
    team: {
      eyebrow: "Ludzie, którzy Ci towarzyszą",
      title: "Poznaj nasz zespół.",
      intro:
        "Każde z nas ma inne doświadczenie i mocne strony. Poznaj nas i sprawdź, czego możesz się z nami nauczyć.",
      more: "O podejściu do nauki",
      tutors: {
        andrzej: {
          name: "Andrzej",
          role: "Założyciel · lektor języka polskiego",
          summary:
            "Wyjaśniam gramatykę, pomagam zacząć mówić i przygotowuję do egzaminów B1–C1 i TELC.",
          specialties: ["Od podstaw do C1", "Egzaminy B1–C1", "TELC"],
          details: [
            "Pomagam uczniom opanować język polski od podstaw do poziomów zaawansowanych oraz przygotowuję do egzaminów państwowych B1, B2, C1 i do egzaminu TELC.",
            "W pracy stawiam na systematyczne podejście, zrozumiałe wyjaśnienia gramatyki i dużo praktyki. Ważne jest dla mnie, aby uczniowie rozumieli język i swobodnie używali go na co dzień, a nie tylko zapamiętywali reguły.",
            "Opracowałem własne materiały i program nauczania. Rozwijam także zespół, wspieram nauczycieli i dbam o jakość nauki.",
          ],
          imageAlt: "Andrzej, założyciel zespołu i lektor języka polskiego",
        },
        maria: {
          name: "Maria",
          role: "Lektorka języka polskiego",
          summary:
            "Pomogę Ci zrozumieć podstawy i stopniowo dojść do poziomu B1+.",
          specialties: ["Od podstaw do B1+", "Gramatyka", "Konwersacje"],
          details: [
            "Pomagam uczniom rozpocząć naukę polskiego od zera i stopniowo osiągnąć poziom B1+. Na zajęciach pracujemy nad gramatyką, słownictwem, rozumieniem ze słuchu i mówieniem.",
            "Zależy mi na komfortowej atmosferze, w której trudne tematy stają się zrozumiałe. Wyjaśniam prosto, poświęcam uwagę trudnościom każdego ucznia i pomagam przełamać barierę językową.",
            "Korzystam z autorskich materiałów Andrzeja i jego stałego wsparcia metodycznego. Moje zajęcia opierają się na wspólnym programie zespołu.",
          ],
          imageAlt: "Maria, lektorka języka polskiego",
        },
        iwona: {
          name: "Iwona",
          role: "Native speakerka języka polskiego",
          summary:
            "Pomogę Ci ćwiczyć rozmowę, wymowę i naturalne brzmienie polskiego.",
          specialties: ["Native speakerka", "Konwersacje", "Wymowa"],
          details: [
            "Jestem native speakerką języka polskiego i pomagam uczniom rozwijać umiejętność rozmowy, poprawiać wymowę i pracować nad polskim akcentem.",
            "Na zajęciach skupiamy się na żywej komunikacji, prawidłowej wymowie, intonacji i naturalnym brzmieniu. Pomagam przełamać barierę językową i lepiej rozumieć niuanse codziennego polskiego.",
            "Moim celem jest pomóc Ci mówić po polsku naturalnie, swobodnie i z pewnością siebie.",
          ],
          imageAlt: "Iwona, native speakerka języka polskiego",
        },
      },
    },
    pricing: {
      title: "Forma zajęć i cennik",
      intro:
        "Wszystkie zajęcia odbywają się online w formie indywidualnej. Czas trwania jednej lekcji to 50 minut.",
      lessonLabel: "1 lekcja indywidualna",
      packageLabel: "Pakiet 10 lekcji",
      savingsLabel: "Oszczędzasz",
      tutors: {
        andrzej: {
          title: "Zajęcia z Andrzejem",
          description:
            "Prowadzę zajęcia na wszystkich poziomach zaawansowania — od całkowitych podstaw aż do C1+.",
        },
        maria: {
          title: "Zajęcia z Marią",
          trial: "Bezpłatna lekcja próbna — 25 minut",
          description:
            "Maria pomoże Ci rozpocząć naukę języka polskiego od podstaw i stopniowo osiągnąć poziom B1+.",
        },
        iwona: {
          title: "Konwersacje z Iwoną — native speakerką języka polskiego",
          description:
            "Zajęcia koncentrują się wyłącznie na rozwijaniu umiejętności mówienia, poprawie wymowy, pracy nad akcentem oraz przełamywaniu bariery językowej.",
          note: "Ważne: zalecany minimalny poziom znajomości języka polskiego to B1.",
        },
      },
      closing:
        "Wybierz odpowiednią formę nauki, a pomożemy Ci dobrać nauczyciela do Twojego poziomu i celów!",
    },
    social: {
      eyebrow: "Bądźmy w kontakcie",
      title: "Znajdź nas online.",
      intro:
        "Znajdź nas w mediach społecznościowych lub odwiedź naszą stronę na Preply.",
      newTab: "Otwiera się w nowej karcie",
    },
    start: {
      eyebrow: "Wszystko zaczyna się od rozmowy",
      title: "Twój następny krok jest prosty.",
      steps: [
        "Napisz do Andrzeja na Telegramie.",
        "Opowiedz o swoich celach i poziomie polskiego.",
        "Wspólnie wybierzecie nauczyciela i ustalicie warunki zajęć.",
      ],
    },
    faq: {
      eyebrow: "Warto wiedzieć",
      title: "Masz pytania?",
      intro: "Zebraliśmy odpowiedzi, które pomogą Ci zrobić pierwszy krok.",
      items: [
        {
          question: "Czy mogę zacząć naukę polskiego od zera?",
          answer:
            "Tak. Andrzej i Maria pomagają rozpocząć naukę od podstaw. Napisz do Andrzeja, aby porozmawiać o swoich celach i wyborze nauczyciela.",
        },
        {
          question: "Czy mogę przygotować się do egzaminu?",
          answer:
            "Andrzej przygotowuje do egzaminów państwowych B1, B2 i C1 oraz do egzaminu TELC. Napisz do niego, aby omówić swój cel.",
        },
        {
          question: "Ile kosztują zajęcia?",
          answer: "Dostępne terminy możesz omówić z Andrzejem na Telegramie.",
          link: { href: "#pricing", text: "Zobacz cennik" },
        },
        {
          question: "Kto oferuje bezpłatną lekcję próbną?",
          answer:
            "Maria oferuje bezpłatną lekcję próbną trwającą 25 minut. Ta propozycja dotyczy wyłącznie zajęć z Marią. Standardowa lekcja indywidualna z każdym nauczycielem trwa 50 minut.",
        },
        {
          question: "Jak ustalić terminy i platformę do zajęć?",
          answer:
            "Napisz, jaki masz poziom i cel oraz jakie terminy Ci odpowiadają, podając strefę czasową. Przed płatnością ustal z Andrzejem dostępnego nauczyciela, termin, platformę i sposób płatności obsługiwany w Twoim kraju. Samo zapytanie nie rezerwuje lekcji.",
        },
        {
          question: "Czy konwersacje z Iwoną są dla początkujących?",
          answer:
            "Zalecany poziom do zajęć z Iwoną to co najmniej B1. Jeśli zaczynasz od zera, zapytaj o zajęcia z Marią lub Andrzejem, aby najpierw opanować podstawy.",
        },
        {
          question: "Jak przełożyć zajęcia?",
          answer:
            "Poinformuj lektora najpóźniej 12 godzin przed rozpoczęciem zajęć. Przełożenie jest możliwe w zależności od dostępności terminów. Pełne warunki znajdują się w regulaminie.",
        },
      ],
      termsLink: "Zobacz regulamin współpracy",
    },
    contact: {
      eyebrow: "Poznajmy się",
      title: "Gotowi powiedzieć\n„Cześć”?",
      text: "Napisz do Andrzeja, do czego potrzebujesz polskiego, i wspólnie omówcie kolejne kroki.",
      cta: "Napisz na Telegramie",
    },
    footer: {
      tagline: "Polski ze zrozumieniem i wsparciem.",
      navigation: "Nawigacja w stopce",
      terms: "Regulamin współpracy",
      rights: "Ucz się we własnym tempie.",
    },
    terms: {
      title: "Regulamin współpracy i zasady realizacji zajęć",
      intro: "Zasady płatności, przekładania i organizacji zajęć.",
      back: "Na stronę główną",
      headings: [
        "Płatność za zajęcia",
        "Przekładanie i odwoływanie zajęć",
        "Spóźnienie i nieobecność na zajęciach",
        "Organizacja zajęć",
        "Zmiana harmonogramu",
        "Postanowienia końcowe",
      ],
      clauses: [
        [
          "1.1. Opłata za zajęcia jest dokonywana z góry, za wybrany pakiet zajęć lub pojedyncze lekcje.",
          "1.2. Po dokonaniu płatności miejsce Ucznia w harmonogramie lektora zostaje zarezerwowane.",
          "1.3. Dokonanie płatności oznacza akceptację niniejszego regulaminu współpracy.",
          "1.4. Jeżeli Uczeń rozpoczął naukę i skorzystał z co najmniej jednej lekcji, opłacony pakiet uznaje się za rozpoczęty, a wpłacone środki nie podlegają zwrotowi.",
          "1.5. Rezygnacja z dalszej nauki po rozpoczęciu zajęć nie uprawnia do zwrotu środków za niewykorzystane lekcje ani do rekompensaty.",
        ],
        [
          "2.1. Uczeń może przełożyć termin zajęć, informując lektora najpóźniej 12 godzin przed rozpoczęciem zaplanowanej lekcji.",
          "2.2. Odwołanie lub przełożenie zajęć na mniej niż 12 godzin przed ich rozpoczęciem oznacza, że lekcja jest traktowana jako zrealizowana i podlega pełnej opłacie.",
          "2.3. W przypadku braku możliwości uczestnictwa w zajęciach Uczeń zobowiązany jest poinformować o tym lektora z odpowiednim wyprzedzeniem.",
          "2.4. Przełożenie zajęć jest możliwe wyłącznie w zależności od dostępności wolnych terminów w harmonogramie lektora.",
        ],
        [
          "3.1. Zajęcia odbywają się w ustalonym wcześniej terminie.",
          "3.2. Jeżeli Uczeń nie dołączy do zajęć w ciągu 10 minut od ich rozpoczęcia i nie poinformuje lektora o przyczynie nieobecności, lekcja zostaje uznana za zrealizowaną i podlega pełnej opłacie.",
          "3.3. Spóźnienie Ucznia nie powoduje przedłużenia czasu trwania lekcji. Zajęcia kończą się o ustalonej wcześniej godzinie.",
        ],
        [
          "4.1. Uczeń odpowiada za zapewnienie odpowiedniego sprzętu, dostępu do internetu oraz warunków technicznych niezbędnych do udziału w zajęciach online.",
          "4.2. Lektor świadczy usługi nauki języka polskiego w ustalonym czasie oraz zgodnie z wybranym programem nauczania.",
          "4.3. Materiały przygotowane przez lektora przeznaczone są do indywidualnego użytku Ucznia i nie mogą być przekazywane osobom trzecim bez zgody lektora.",
        ],
        [
          "5.1. W przypadku konieczności zmiany stałego harmonogramu strony ustalają nowe terminy zajęć w uzgodnieniu między sobą.",
          "5.2. Lektor ma prawo do zmiany terminu zajęć po wcześniejszym poinformowaniu Ucznia oraz zaproponowaniu innego dostępnego terminu.",
        ],
        [
          "6.1. Dokonanie płatności za zajęcia lub pakiet zajęć oznacza zapoznanie się z regulaminem i akceptację jego warunków.",
          "6.2. Niniejszy regulamin służy zapewnieniu sprawnej organizacji nauki oraz ochronie zarezerwowanego czasu lektora.",
        ],
      ],
    },
  },
  ru: {
    title: "Польский онлайн с преподавателем | Polski z Andrzejem",
    description:
      "Уроки польского онлайн с Андреем, Марией и Ивоной: для начинающих, разговорная практика и подготовка к экзаменам B1, B2, C1 и TELC.",
    skip: "Перейти к основному содержимому",
    nav: {
      main: "Основная навигация",
      goals: "Направления",
      approach: "Подход",
      team: "Преподаватели",
      contact: "Связаться",
      languages: "Язык сайта",
    },
    hero: {
      eyebrow: "Уроки польского онлайн с заботой о вас",
      title: "Польский, на котором вы",
      accent: "заговорите.",
      description:
        "Я Андрей. Вместе с Марией и Ивоной помогаю начать с нуля, разговориться и подготовиться к экзаменам.",
      cta: "Написать Андрею в Telegram",
      secondary: "Познакомиться с командой",
      caption: "Андрей",
      captionRole: "Основатель и преподаватель",
      highlights: ["Занятия онлайн", "С начального уровня", "Живая практика"],
    },
    goals: {
      eyebrow: "Ваш путь в польском",
      title: "Для чего вам польский?",
      intro:
        "Для общения, работы или экзамена? Расскажите нам о своей цели — и начнём с того, что важно именно вам.",
      items: [
        {
          number: "01",
          title: "Начать с нуля",
          text: "Начните с первых слов и постепенно разберитесь в основах грамматики.",
        },
        {
          number: "02",
          title: "Улучшить польский",
          text: "Пополняйте словарный запас и уверенно используйте польский в повседневной жизни.",
        },
        {
          number: "03",
          title: "Подготовиться к экзамену",
          text: "Системная подготовка с Андреем к государственным экзаменам B1, B2, C1, а также к экзамену TELC.",
        },
        {
          number: "04",
          title: "Говорить естественно",
          text: "Практикуйте живое общение, произношение и интонацию с носителем языка Ивоной.",
        },
      ],
    },
    approach: {
      eyebrow: "Как мы учим",
      title: "Меньше зубрёжки.\nБольше понимания.",
      text: "Грамматика нужна не для того, чтобы заучить правило, а чтобы использовать его в разговоре. Поэтому на занятиях мы объясняем, разбираем примеры и практикуемся.",
      items: [
        {
          title: "Понятная система",
          text: "Последовательная программа и объяснения, которые помогают действительно понять грамматику.",
        },
        {
          title: "Практика со смыслом",
          text: "Работаем над навыками, которые пригодятся в реальной жизни.",
        },
        {
          title: "Внимание к вам",
          text: "На занятиях мы учитываем ваш уровень, цели и то, что даётся сложнее всего.",
        },
      ],
      quote: "Не просто учить правила, а понимать язык и пользоваться им.",
    },
    team: {
      eyebrow: "Люди рядом",
      title: "Познакомьтесь с командой.",
      intro:
        "У каждого из нас свой опыт и свои сильные стороны. Познакомьтесь с нами и выберите то, что ближе вам.",
      more: "О подходе к обучению",
      tutors: {
        andrzej: {
          name: "Андрей",
          role: "Основатель · преподаватель польского",
          summary:
            "Я объясняю грамматику, помогаю заговорить и готовлю к экзаменам B1–C1 и TELC.",
          specialties: ["С нуля до C1", "Экзамены B1–C1", "TELC"],
          details: [
            "Я помогаю ученикам освоить польский язык с нуля до продвинутых уровней, а также готовлю к государственным экзаменам B1, B2, C1 и к экзамену TELC.",
            "В работе я делаю ставку на системный подход, понятное объяснение грамматики и большое количество практики. Мне важно, чтобы ученики не просто заучивали правила, а понимали язык и свободно использовали его в повседневной жизни.",
            "Я разработал собственные учебные материалы и программу обучения, развиваю команду, поддерживаю преподавателей и контролирую качество обучения.",
          ],
          imageAlt: "Андрей, основатель команды и преподаватель польского",
        },
        maria: {
          name: "Мария",
          role: "Преподаватель польского",
          summary:
            "Я помогу разобраться в основах и постепенно дойти до уровня B1+.",
          specialties: ["С нуля до B1+", "Грамматика", "Разговорная практика"],
          details: [
            "Я помогаю ученикам начать изучение польского с нуля и постепенно достичь уровня B1+. На занятиях мы работаем над грамматикой, словарным запасом, пониманием речи и разговорными навыками.",
            "Мне важно, чтобы обучение проходило в комфортной атмосфере, а сложные темы становились понятными. Я объясняю простым языком, уделяю внимание трудностям каждого ученика и помогаю преодолевать языковой барьер.",
            "Я использую авторские материалы Андрея и получаю от него постоянную методическую поддержку. Мои занятия строятся по общей программе команды.",
          ],
          imageAlt: "Мария, преподаватель польского",
        },
        iwona: {
          name: "Ивона",
          role: "Носитель польского языка",
          summary:
            "Я помогу вам практиковать разговор, произношение и естественное звучание польского.",
          specialties: ["Носитель языка", "Общение", "Произношение"],
          details: [
            "Я носитель польского языка и помогаю ученикам развивать разговорные навыки, улучшать произношение и работать над польским акцентом.",
            "На занятиях мы сосредоточиваемся на живом общении, правильном произношении, интонации и естественном звучании речи. Я помогаю преодолеть языковой барьер и лучше понимать нюансы повседневного польского языка.",
            "Моя цель — помочь вам говорить по-польски естественно, свободно и с уверенностью в своих знаниях.",
          ],
          imageAlt: "Ивона, носитель польского языка",
        },
      },
    },
    pricing: {
      title: "Формат занятий и цены",
      intro:
        "Все занятия проходят онлайн в индивидуальном формате. Продолжительность одного занятия — 50 минут.",
      lessonLabel: "1 индивидуальное занятие",
      packageLabel: "Пакет из 10 занятий",
      savingsLabel: "Выгоднее на",
      tutors: {
        andrzej: {
          title: "Занятия с Андреем",
          description: "Работаю со всеми уровнями — от полного нуля до C1+.",
        },
        maria: {
          title: "Занятия с Марией",
          trial: "Бесплатное пробное занятие — 25 минут",
          description:
            "Мария поможет вам освоить польский язык с нуля и постепенно достичь уровня B1+.",
        },
        iwona: {
          title: "Разговорная практика с Ивоной — носителем польского языка",
          description:
            "Занятия направлены на развитие разговорных навыков, улучшение произношения, работу над акцентом и преодоление языкового барьера.",
          note: "Важно: рекомендуемый минимальный уровень для занятий с Ивоной — B1.",
        },
      },
      closing:
        "Выбирайте подходящий формат, а мы поможем подобрать преподавателя с учётом вашего уровня и целей!",
    },
    social: {
      eyebrow: "Остаёмся на связи",
      title: "Найдите нас онлайн.",
      intro: "Найдите нас в соцсетях или посетите страницу на Preply.",
      newTab: "Открывается в новой вкладке",
    },
    start: {
      eyebrow: "Всё начинается с разговора",
      title: "Ваш следующий шаг — простой.",
      steps: [
        "Напишите Андрею в Telegram.",
        "Расскажите о своих целях и уровне польского.",
        "Вместе выберите преподавателя и договоритесь об условиях занятий.",
      ],
    },
    faq: {
      eyebrow: "Полезно знать",
      title: "Остались вопросы?",
      intro: "Собрали ответы, которые помогут сделать первый шаг.",
      items: [
        {
          question: "Можно ли начать изучать польский с нуля?",
          answer:
            "Да. Андрей и Мария помогают начать обучение с нуля. Напишите Андрею, чтобы обсудить ваши цели и выбор преподавателя.",
        },
        {
          question: "Можно ли подготовиться к экзамену?",
          answer:
            "Андрей готовит к государственным экзаменам B1, B2 и C1, а также к экзамену TELC. Напишите ему, чтобы обсудить вашу цель.",
        },
        {
          question: "Сколько стоят занятия?",
          answer: "Доступное расписание можно обсудить с Андреем в Telegram.",
          link: { href: "#pricing", text: "Посмотреть цены" },
        },
        {
          question: "У кого можно пройти бесплатное пробное занятие?",
          answer:
            "Мария предлагает бесплатное пробное занятие продолжительностью 25 минут. Это предложение относится только к занятиям с Марией. Обычное индивидуальное занятие с любым преподавателем длится 50 минут.",
        },
        {
          question: "Как согласовать расписание и платформу для занятий?",
          answer:
            "Напишите свой уровень, цель и удобное время с часовым поясом. До оплаты согласуйте с Андреем доступного преподавателя, время, платформу и способ оплаты, подходящий для вашей страны. Само сообщение ещё не бронирует занятие.",
        },
        {
          question: "Подойдёт ли разговорная практика с Ивоной начинающим?",
          answer:
            "Для занятий с Ивоной рекомендован уровень от B1. Если вы только начинаете, обсудите занятия с Марией или Андреем, чтобы сначала освоить основы.",
        },
        {
          question: "Как перенести занятие?",
          answer:
            "Предупредите преподавателя не позднее чем за 12 часов до начала занятия. Перенос возможен при наличии свободного времени в расписании. Полные условия приведены в правилах сотрудничества.",
        },
      ],
      termsLink: "Посмотреть правила сотрудничества",
    },
    contact: {
      eyebrow: "Давайте познакомимся",
      title: "Готовы сказать\n«Cześć»?",
      text: "Расскажите Андрею, для чего вам польский, и вместе обсудите следующие шаги.",
      cta: "Написать в Telegram",
    },
    footer: {
      tagline: "Польский язык с пониманием и поддержкой.",
      navigation: "Навигация внизу страницы",
      terms: "Правила сотрудничества",
      rights: "Учитесь в своём темпе.",
    },
    terms: {
      title: "Правила сотрудничества и условия проведения занятий",
      intro: "Условия оплаты, переноса и организации занятий.",
      back: "На главную",
      headings: [
        "Оплата занятий",
        "Перенос и отмена занятий",
        "Опоздание и отсутствие на занятии",
        "Организация занятий",
        "Изменение расписания",
        "Заключительные положения",
      ],
      clauses: [
        [
          "1.1. Оплата занятий производится заранее, до начала обучения, за выбранный пакет занятий или отдельные занятия.",
          "1.2. После внесения оплаты за учеником закрепляется место в расписании преподавателя.",
          "1.3. Оплата означает подтверждение согласия с настоящими правилами сотрудничества.",
          "1.4. Если ученик приступил к обучению и воспользовался хотя бы одним занятием, оплаченный пакет считается начатым и возврат денежных средств за него не производится.",
          "1.5. В случае отказа от дальнейшего обучения после начала занятий неиспользованные занятия не подлежат возврату или денежной компенсации.",
        ],
        [
          "2.1. Ученик может перенести занятие, предупредив преподавателя не позднее чем за 12 часов до начала запланированного занятия.",
          "2.2. При отмене или переносе занятия менее чем за 12 часов до его начала занятие считается проведенным и оплачивается полностью.",
          "2.3. Если ученик не может присутствовать на занятии, он обязан заранее сообщить об этом преподавателю.",
          "2.4. Перенос занятия возможен только при наличии свободных мест в расписании преподавателя.",
        ],
        [
          "3.1. Время занятия рассчитывается согласно предварительно согласованному расписанию.",
          "3.2. Если ученик не подключился к занятию в течение 10 минут от его начала и не сообщил о причине отсутствия, занятие считается состоявшимся и оплачивается полностью.",
          "3.3. Опоздание ученика не продлевает время занятия. Урок заканчивается в установленное ранее время.",
        ],
        [
          "4.1. Ученик самостоятельно отвечает за наличие стабильного интернет-соединения, исправной техники и необходимых условий для участия в онлайн-занятиях.",
          "4.2. Преподаватель предоставляет услуги обучения польскому языку в согласованное время и в соответствии с выбранной программой обучения.",
          "4.3. Учебные материалы, подготовленные преподавателем для занятий, предназначены для личного использования учеником и не могут передаваться третьим лицам без согласия преподавателя.",
        ],
        [
          "5.1. В случае необходимости изменения постоянного расписания стороны заранее согласовывают новые даты и время занятий.",
          "5.2. Преподаватель оставляет за собой право изменить время занятия по предварительному уведомлению ученика и предложить альтернативный доступный срок.",
        ],
        [
          "6.1. Оплата занятия или пакета занятий означает, что ученик ознакомился с настоящими правилами и принимает их условия.",
          "6.2. Настоящие правила направлены на комфортную организацию обучения и сохранение забронированного времени преподавателя.",
        ],
      ],
    },
  },
};
