import type { Locale } from "../i18n/locales";
import { content } from "../i18n/content";
import type { TutorId } from "./tutors";
import type { OfferId } from "./offers";

export const contactLinks = {
  telegram: "https://t.me/asanin93",
  instagram: "https://www.instagram.com/polski_z_andrzejem/",
  preply: "https://preply.com/pl/korepetytor/4219741",
};

const configuredEmail = import.meta.env.PUBLIC_CONTACT_EMAIL?.trim();
if (
  configuredEmail &&
  !/^[a-zA-Z0-9._+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(configuredEmail)
) {
  throw new Error("PUBLIC_CONTACT_EMAIL must be a plain email address.");
}

export const contactEmail = configuredEmail || undefined;
export const fallbackContact = contactEmail
  ? { href: `mailto:${contactEmail}`, label: contactEmail, external: false }
  : { href: contactLinks.instagram, label: "Instagram", external: true };

const enquiryText: Record<
  Locale,
  { greeting: string; teacher: string; goal: string; closing: string }
> = {
  uk: {
    greeting: "Вітаю! Хочу обговорити заняття з польської.",
    teacher: "Викладач",
    goal: "Напрям",
    closing: "Мій рівень: … Моя мета: … Зручний час: …",
  },
  pl: {
    greeting: "Dzień dobry! Chcę porozmawiać o lekcjach polskiego.",
    teacher: "Nauczyciel",
    goal: "Kierunek nauki",
    closing: "Mój poziom: … Mój cel: … Dogodne terminy: …",
  },
  ru: {
    greeting: "Здравствуйте! Хочу обсудить занятия польским.",
    teacher: "Преподаватель",
    goal: "Направление",
    closing: "Мой уровень: … Моя цель: … Удобное время: …",
  },
};

const offerNames: Record<Locale, Record<OfferId, string>> = {
  uk: {
    beginners: "Польська з нуля",
    conversation: "Розмовна практика",
    exams: "Підготовка до іспиту",
  },
  pl: {
    beginners: "Polski od podstaw",
    conversation: "Konwersacje",
    exams: "Przygotowanie do egzaminu",
  },
  ru: {
    beginners: "Польский с нуля",
    conversation: "Разговорная практика",
    exams: "Подготовка к экзамену",
  },
};

export function getEnquiryMessage(
  locale: Locale,
  options: { tutor?: TutorId; offer?: OfferId } = {},
): string {
  const copy = enquiryText[locale];
  return [
    copy.greeting,
    options.tutor &&
      `${copy.teacher}: ${content[locale].team.tutors[options.tutor].name}.`,
    options.offer && `${copy.goal}: ${offerNames[locale][options.offer]}.`,
    copy.closing,
  ]
    .filter(Boolean)
    .join("\n");
}

export function getTelegramLink(
  locale: Locale,
  options: { tutor?: TutorId; offer?: OfferId } = {},
): string {
  const url = new URL(contactLinks.telegram);
  url.searchParams.set("text", getEnquiryMessage(locale, options));
  return url.href;
}
