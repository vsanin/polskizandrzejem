import type { Locale } from "./locales";

type PrivacyContent = {
  title: string;
  description: string;
  sections: { title: string; paragraphs: string[] }[];
};

export const privacyContent: Record<Locale, PrivacyContent> = {
  uk: {
    title: "Дані та приватність",
    description:
      "Як працюють налаштування мови, зовнішні посилання та звернення щодо занять.",
    sections: [
      {
        title: "Налаштування мови",
        paragraphs: [
          "Після вибору мови сайт зберігає її код у localStorage вашого браузера під назвою preferred-language. На головній адресі / ця перевага або налаштування браузера допомагають вибрати мову. Прямі адреси /uk/, /pl/ та /ru/ не перемикаються автоматично.",
          "Це налаштування не містить вашого імені чи контактів. Його можна видалити в налаштуваннях даних сайту у браузері. Якщо збереження заблоковане, мовні посилання працюють і без нього.",
        ],
      },
      {
        title: "Відвідування сайту",
        paragraphs: [
          "Сайт не має форми реєстрації, оплати чи надсилання повідомлень і не підключає власних аналітичних або рекламних трекерів. Шрифти та зображення завантажуються із сайту, а не із соціальних мереж.",
          "Для отримання сторінки ваш браузер передає мережеві дані, зокрема IP-адресу, інфраструктурі хостингу. Її оператор може обробляти технічні журнали для доставки та захисту сайту. Уточніть у команди дані оператора, строки зберігання та повну інформацію про обробку персональних даних.",
        ],
      },
      {
        title: "Звернення та зовнішні сервіси",
        paragraphs: [
          "Кнопка Telegram відкриває зовнішній сервіс із чернеткою повідомлення. Повідомлення не надсилається автоматично. До надсилання ви можете змінити чи видалити текст. Звернення ще не означає бронювання заняття.",
          "Telegram, Instagram, Preply та інші зовнішні сайти мають власні умови й правила приватності. Перехід на них не є обов’язковим для читання цього сайту. Не додавайте до повідомлень документи чи інші дані, які не потрібні для обговорення навчання.",
        ],
      },
      {
        title: "Запитання про ваші дані",
        paragraphs: [
          "Зверніться до Андрія через наведені нижче контакти, щоб уточнити дані надавача послуг, обробку звернень або попросити доступ до ваших даних, їх виправлення чи видалення відповідно до застосовних правил. Перед оплатою уточніть повні дані надавача послуг та умови договору.",
          "Ця сторінка описує технічну роботу сайту. Вона не замінює повної інформації надавача послуг про обробку персональних даних.",
        ],
      },
    ],
  },
  pl: {
    title: "Dane i prywatność",
    description:
      "Jak działają ustawienia języka, linki zewnętrzne i kontakt w sprawie zajęć.",
    sections: [
      {
        title: "Ustawienia języka",
        paragraphs: [
          "Po wybraniu języka strona zapisuje jego kod w localStorage przeglądarki pod nazwą preferred-language. Pod adresem / ten wybór lub ustawienia przeglądarki pomagają wybrać język. Bezpośrednie adresy /uk/, /pl/ i /ru/ nie są automatycznie przełączane.",
          "Ustawienie nie zawiera imienia ani danych kontaktowych. Możesz je usunąć w ustawieniach danych witryny w przeglądarce. Gdy zapisywanie jest zablokowane, linki do wersji językowych nadal działają.",
        ],
      },
      {
        title: "Odwiedzanie strony",
        paragraphs: [
          "Strona nie ma formularza rejestracji, płatności ani wysyłania wiadomości i nie zawiera własnych narzędzi analitycznych ani pikseli reklamowych. Fonty i obrazy są pobierane ze strony, a nie z serwisów społecznościowych.",
          "Aby otrzymać stronę, przeglądarka przekazuje infrastrukturze hostingowej dane sieciowe, w tym adres IP. Operator może przetwarzać dzienniki techniczne w celu dostarczania i ochrony strony. Zapytaj zespół o dane operatora, okresy przechowywania i pełną informację o przetwarzaniu danych osobowych.",
        ],
      },
      {
        title: "Kontakt i zewnętrzne serwisy",
        paragraphs: [
          "Przycisk Telegram otwiera zewnętrzny serwis z wersją roboczą wiadomości. Wiadomość nie jest wysyłana automatycznie. Przed wysłaniem możesz zmienić lub usunąć tekst. Zapytanie nie oznacza jeszcze rezerwacji zajęć.",
          "Telegram, Instagram, Preply i inne zewnętrzne strony mają własne warunki i zasady prywatności. Nie musisz ich otwierać, aby czytać tę stronę. Nie przesyłaj dokumentów ani innych danych, które nie są potrzebne do ustalenia nauki.",
        ],
      },
      {
        title: "Pytania o Twoje dane",
        paragraphs: [
          "Skontaktuj się z Andrzejem przez poniższe kanały, aby ustalić dane usługodawcy, sposób obsługi zapytań lub poprosić o dostęp do danych, ich poprawienie albo usunięcie zgodnie z obowiązującymi przepisami. Przed płatnością ustal pełne dane usługodawcy i warunki umowy.",
          "Ta strona opisuje techniczne działanie witryny. Nie zastępuje pełnej informacji usługodawcy o przetwarzaniu danych osobowych.",
        ],
      },
    ],
  },
  ru: {
    title: "Данные и приватность",
    description:
      "Как работают настройки языка, внешние ссылки и обращения по поводу занятий.",
    sections: [
      {
        title: "Настройки языка",
        paragraphs: [
          "После выбора языка сайт сохраняет его код в localStorage браузера под именем preferred-language. На главном адресе / этот выбор или настройки браузера помогают выбрать язык. Прямые адреса /uk/, /pl/ и /ru/ автоматически не переключаются.",
          "Настройка не содержит вашего имени или контактов. Её можно удалить в настройках данных сайта в браузере. Если сохранение заблокировано, ссылки на языковые версии продолжают работать.",
        ],
      },
      {
        title: "Посещение сайта",
        paragraphs: [
          "На сайте нет формы регистрации, оплаты или отправки сообщений, собственных аналитических инструментов или рекламных пикселей. Шрифты и изображения загружаются с сайта, а не из социальных сетей.",
          "Чтобы получить страницу, браузер передаёт инфраструктуре хостинга сетевые данные, включая IP-адрес. Оператор может обрабатывать технические журналы для доставки и защиты сайта. Уточните у команды данные оператора, сроки хранения и полную информацию об обработке персональных данных.",
        ],
      },
      {
        title: "Обращения и внешние сервисы",
        paragraphs: [
          "Кнопка Telegram открывает внешний сервис с черновиком сообщения. Сообщение не отправляется автоматически. До отправки текст можно изменить или удалить. Обращение ещё не означает бронирование занятия.",
          "У Telegram, Instagram, Preply и других внешних сайтов свои условия и правила приватности. Их не обязательно открывать для чтения этого сайта. Не отправляйте документы и другие данные, которые не нужны для обсуждения обучения.",
        ],
      },
      {
        title: "Вопросы о ваших данных",
        paragraphs: [
          "Свяжитесь с Андреем по указанным ниже контактам, чтобы уточнить данные поставщика услуг, обработку обращений или запросить доступ к вашим данным, их исправление либо удаление в соответствии с применимыми правилами. До оплаты уточните полные данные поставщика услуг и условия договора.",
          "Эта страница описывает техническую работу сайта. Она не заменяет полной информации поставщика услуг об обработке персональных данных.",
        ],
      },
    ],
  },
};
