/**
 * Static imports give next/image the dimensions and a blur placeholder for
 * free. To swap a photo, replace the file in /public and keep the name.
 */
import heroMentorship from "@/public/hero-mentorship.jpg";
import statParticipants from "@/public/stat-participants.jpg";
import statMentored from "@/public/stat-mentored.jpg";
import statParticipantsBg from "@/public/stat-participants-bg.jpg";
import statMentoredBg from "@/public/stat-mentored-bg.jpg";

import odunayo from "@/public/mentor-odunayo-eweniyi.jpg";
import sandra from "@/public/mentor-sandra-nwoso.jpeg";
import rosemary from "@/public/mentor-rosemary.jpeg";
import chioma from "@/public/mentor-chioma-ifeanyi-eze.jpg";
import yemi from "@/public/mentor-yemi-keri.jpg";
import peace from "@/public/mentor-peace-itimi.jpg";
import fara from "@/public/mentor-fara-ashiru-jituboh.jpg";
import omolara from "@/public/mentor-omolara-adejuwon.jpg";
import ada from "@/public/mentor-ada-oyom.jpg";
import adora from "@/public/mentor-adora-nwodo.jpg";

import baobabMfb from "@/public/partner-baobab-microfinance.png";
import sterling from "@/public/partner-sterling-bank.jpg";
import dangote from "@/public/partner-dangote-foundation.jpg";
import boi from "@/public/partner-bank-of-industry.jpg";
import pod from "@/public/partner-pod-digital-media.jpg";
import ait from "@/public/partner-ait.jpg";
import radioNigeria from "@/public/partner-radio-nigeria.jpg";
import communityRadio from "@/public/partner-nigeria-community-radio.png";

export const photos = {
  heroMentorship,
  statParticipants,
  statMentored,
  statParticipantsBg,
  statMentoredBg,
};

export const mentorImages = { odunayo, sandra, rosemary, chioma, yemi, peace, fara, omolara, ada, adora };

export const partnerImages = { baobabMfb, sterling, dangote, boi, pod, ait, radioNigeria, communityRadio };

/* ------------------------------------------------------------------
   Hero backgrounds — one file per slot in /public/hero.
   To change a hero, overwrite the file and keep the same name.
   Prompts for each slot are in HERO-IMAGE-PROMPTS.md.
   ------------------------------------------------------------------ */
import home1 from "@/public/hero/home-1.jpg";
import home2 from "@/public/hero/home-2.jpg";
import home3 from "@/public/hero/home-3.jpg";
import home4 from "@/public/hero/home-4.jpg";
import heroAbout from "@/public/hero/about.jpg";
import heroProgrammes from "@/public/hero/programmes.jpg";
import heroMentors from "@/public/hero/mentors.jpg";
import heroGetInvolved from "@/public/hero/get-involved.jpg";
import heroContact from "@/public/hero/contact.jpg";
import heroJoin from "@/public/hero/join.jpg";
import heroNotFound from "@/public/hero/not-found.jpg";

export const heroes = {
  home: [home1, home2, home3, home4],
  about: heroAbout,
  programmes: heroProgrammes,
  mentors: heroMentors,
  getInvolved: heroGetInvolved,
  contact: heroContact,
  join: heroJoin,
  notFound: heroNotFound,
};
