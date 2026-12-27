import { projects } from "@/content/site";

// The moving photo wall behind the Showreel button: one array per row, no photo used twice.
// Each project also gets different photos in each row, so nothing repeats on screen.
type Shot = [slug: string, file: string];
const rows: Shot[][] = [
  [
    ["apt-symposium-2026", "apt/main-stage"], ["bat-for-a-chance", "bat-chance/batting-2"], ["unops-female-police", "unops-police/hero-drill"], ["pakistan-policy-film", "ppf/islamabad-faisal-mosque-wide"],
    ["haidri-beverages", "haidri/sw-torch"], ["connecting-pakistan", "connecting-pakistan/village-aerial"], ["werise", "werise/speaker-at-podium-stage"], ["emirates", "emirates/touchdown"],
    ["ccc-sargodha-workshop", "sargodha/group-work-laptop-01"], ["disability-policy-exchange", "disability-exchange/adaptive-cycling-path"], ["pta-annual-report", "pta/stack"], ["ix-technical-workshop", "ix-workshop/rpki-auditorium-wide"],
  ],
  [
    ["ccc-policy-dialogue", "ccc/hall-full"], ["unops-pakistan-floods", "unops-floods/film-flooded-road-aerial"], ["universal-acceptance-day-2025", "ua-day/stage-wide-speaker-interpreter"], ["emirates", "emirates/crew-pair"],
    ["pakistan-peering-roadshow", "peering-roadshow/panel-front"], ["pakistan-policy-film", "ppf/digital-dera-elder"], ["bat-for-a-chance", "bat-chance/bowling-2"], ["ccc-training-workshop", "ccc-pta/chart-writing-01"],
    ["haidri-beverages", "haidri/team-smiling"], ["disability-policy-exchange", "disability-exchange/golden-gate-group"], ["apt-symposium-2026", "apt/registration-desk"], ["unops-female-police", "unops-police/film-parade-salute"],
  ],
  [
    ["connecting-pakistan", "connecting-pakistan/podcast-recording"], ["ix-technical-workshop", "ix-workshop/dinner-badshahi-mosque"], ["emirates", "emirates/golf-tee-shot"], ["ccc-sargodha-workshop", "sargodha/participants-making-cables"],
    ["werise", "werise/group-on-stage"], ["unops-pakistan-floods", "unops-floods/tents-on-embankment"], ["pta-annual-report", "pta/open1"], ["apt-symposium-2026", "apt/arch-corridor"],
    ["bat-for-a-chance", "bat-chance/stumps-detail"], ["lasoona-brave", "lasoona-clean"], ["pakistan-peering-roadshow", "peering-roadshow/audience-question"], ["haidri-beverages", "haidri/meeting-room-conversation"],
  ],
  [
    ["unops-female-police", "unops-police/film-driving-training"], ["universal-acceptance-day-2025", "ua-day/audience-from-stage"], ["disability-policy-exchange", "disability-exchange/office-group"], ["haidri-beverages", "haidri/sw-feeding-furnace"],
    ["ccc-policy-dialogue", "ccc/panel-wide"], ["emirates", "emirates/water-salute-wide"], ["ccc-training-workshop", "ccc-pta/hall-wide-01"], ["pakistan-policy-film", "ppf/digital-dera-wheel"],
    ["ix-technical-workshop", "ix-workshop/trainer-and-table"], ["connecting-pakistan", "connecting-pakistan/centre-solar-aerial"], ["werise", "werise/media-wall-and-tables"], ["bat-for-a-chance", "bat-chance/coach-from-behind-team"],
  ],
];

export const wall = rows.map((row) =>
  row.map(([slug, file]) => ({ src: `/images/work/${file}.jpg`, label: projects.find((p) => p.slug === slug)?.name ?? "" })),
);
