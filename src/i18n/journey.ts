import type { Locale } from "./locales";

type JourneyContent = {
  prices: string;
  faq: string;
  privacy: string;
  perLesson: string;
  savingsComparison: string;
  seeOffer: string;
  teacherProfile: string;
  proofIntro: string;
  enquiryNote: string;
  fallback: string;
  starterMessage: string;
  plainTelegram: string;
  timeZone: string;
  sampleTitle: string;
  sampleIntro: string;
  samplePrompt: string;
  sampleExplanation: string;
  sampleAnswer: string;
  sampleAnswerLabel: string;
};

export const journeyContent: Record<Locale, JourneyContent> = {
  uk: {
    prices: "Ціни",
    faq: "Запитання",
    privacy: "Дані та приватність",
    perLesson: "за заняття в пакеті",
    savingsComparison: "порівняно з 10 окремими заняттями",
    seeOffer: "Докладніше про навчання",
    teacherProfile: "Профіль Андрія та відгуки на Preply",
    proofIntro: "Реальна команда. Власні матеріали. Зрозумілий наступний крок.",
    enquiryNote:
      "Андрій відповідає на запити для всієї команди. Повідомлення ще не бронює час: викладача, розклад і умови ви узгодите разом до оплати.",
    fallback: "Не користуєтеся Telegram? Зверніться через",
    starterMessage: "Що написати? Відкрийте приклад повідомлення",
    plainTelegram: "Відкрити профіль без готового повідомлення",
    timeZone:
      "Узгоджуючи час, уточніть свій часовий пояс. Орієнтир команди — час Варшави (Europe/Warsaw), з урахуванням сезонного переведення годинника.",
    sampleTitle: "Спробуйте маленький крок уже зараз",
    sampleIntro:
      "Так правило перетворюється на розмову: розберіть коротку ситуацію та спробуйте власну відповідь.",
    samplePrompt:
      "Ви хочете домовитися про зустріч. Як чемно запитати польською: «Чи можемо зустрітися завтра?»",
    sampleExplanation:
      "Почніть із «Czy możemy…?» — «Чи можемо ми…?». Далі додайте дію та час. На занятті можна змінювати ситуацію й тренувати власні відповіді.",
    sampleAnswer: "Czy możemy spotkać się jutro?",
    sampleAnswerLabel: "Перевірити приклад відповіді",
  },
  pl: {
    prices: "Cennik",
    faq: "Pytania",
    privacy: "Dane i prywatność",
    perLesson: "za lekcję w pakiecie",
    savingsComparison: "w porównaniu z 10 pojedynczymi lekcjami",
    seeOffer: "Więcej o zajęciach",
    teacherProfile: "Profil Andrzeja i opinie na Preply",
    proofIntro:
      "Prawdziwy zespół. Własne materiały. Jasny sposób rozpoczęcia nauki.",
    enquiryNote:
      "Andrzej odpowiada na zapytania do całego zespołu. Wiadomość nie rezerwuje terminu: nauczyciela, harmonogram i warunki ustalicie wspólnie przed płatnością.",
    fallback: "Nie korzystasz z Telegrama? Skontaktuj się przez",
    starterMessage: "Co napisać? Zobacz przykładową wiadomość",
    plainTelegram: "Otwórz profil bez gotowej wiadomości",
    timeZone:
      "Ustalając termin, podaj swoją strefę czasową. Punktem odniesienia zespołu jest czas warszawski (Europe/Warsaw), z uwzględnieniem zmiany czasu.",
    sampleTitle: "Zrób mały krok już teraz",
    sampleIntro:
      "Tak reguła staje się rozmową: poznaj krótką sytuację i spróbuj ułożyć własną odpowiedź.",
    samplePrompt:
      "Chcesz umówić spotkanie. Jak uprzejmie zapytasz o możliwość spotkania jutro?",
    sampleExplanation:
      "Zacznij od „Czy możemy…?”, a potem dodaj czynność i termin. Na zajęciach można zmieniać sytuację i ćwiczyć własne odpowiedzi.",
    sampleAnswer: "Czy możemy spotkać się jutro?",
    sampleAnswerLabel: "Sprawdź przykładową odpowiedź",
  },
  ru: {
    prices: "Цены",
    faq: "Вопросы",
    privacy: "Данные и приватность",
    perLesson: "за занятие в пакете",
    savingsComparison: "по сравнению с 10 отдельными занятиями",
    seeOffer: "Подробнее о занятиях",
    teacherProfile: "Профиль Андрея и отзывы на Preply",
    proofIntro:
      "Настоящая команда. Свои материалы. Понятный первый шаг к занятиям.",
    enquiryNote:
      "Андрей отвечает на запросы для всей команды. Сообщение ещё не бронирует время: преподавателя, расписание и условия вы согласуете вместе до оплаты.",
    fallback: "Не пользуетесь Telegram? Свяжитесь через",
    starterMessage: "Что написать? Посмотрите пример сообщения",
    plainTelegram: "Открыть профиль без готового сообщения",
    timeZone:
      "Согласовывая время, уточните свой часовой пояс. Ориентир команды — время Варшавы (Europe/Warsaw), с учётом сезонного перевода часов.",
    sampleTitle: "Сделайте маленький шаг уже сейчас",
    sampleIntro:
      "Так правило превращается в разговор: разберите короткую ситуацию и попробуйте свой ответ.",
    samplePrompt:
      "Вы хотите договориться о встрече. Как вежливо спросить по-польски: «Можем ли мы встретиться завтра?»",
    sampleExplanation:
      "Начните с «Czy możemy…?» — «Можем ли мы…?». Затем добавьте действие и время. На занятии можно менять ситуацию и тренировать свои ответы.",
    sampleAnswer: "Czy możemy spotkać się jutro?",
    sampleAnswerLabel: "Проверить пример ответа",
  },
};
