import andrzej from "../../1630520899860.jpeg";
import maria from "../../IMG_20261128_113413_716.jpg";
import iwona from "../assets/iwona-portrait.webp";

export const tutorImages = { andrzej, maria, iwona };
export const tutorIds = ["andrzej", "maria", "iwona"] as const;
export type TutorId = (typeof tutorIds)[number];
