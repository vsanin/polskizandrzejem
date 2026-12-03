import andrzej from "../../1630520899860.jpeg";
import maria from "../assets/maria.png";
import iwona from "../assets/iwona.png";

export const tutorImages = { andrzej, maria, iwona };
export const tutorIds = ["andrzej", "maria", "iwona"] as const;
export type TutorId = (typeof tutorIds)[number];
