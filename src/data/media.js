// Cloudinary helpers: auto format/quality, plus a width for smaller files
export const img = (url, w = 800) =>
  url.replace("/upload/", `/upload/f_auto,q_auto,w_${w}/`);

// Still frame from a video, used as its thumbnail
export const poster = (url, w = 800) =>
  url
    .replace("/upload/", `/upload/so_0,f_auto,q_auto,w_${w}/`)
    .replace(/\.[^/.]+$/, ".jpg");

const B = "https://res.cloudinary.com/kalowxni";

export const photos = [
  // Speaker quote cards
  { type: "image", src: `${B}/image/upload/v1797560381/FABS_Quote_-_Willy_Andje.jpg`, alt: "Quote card: Willy Andje" },
  { type: "image", src: `${B}/image/upload/v1797560287/FABS_Quote_-_Stephen_Amangbo.jpg`, alt: "Quote card: Stephen Amangbo" },
  { type: "image", src: `${B}/image/upload/v1797560263/FABS_Quote_-_Raimatou_Fagbemi.jpg`, alt: "Quote card: Raimatou Fagbemi" },
  { type: "image", src: `${B}/image/upload/v1797560254/FABS_Quote_-_Moustapha_I._Malloum.jpg`, alt: "Quote card: Moustapha I. Malloum" },
  { type: "image", src: `${B}/image/upload/v1797560235/FABS_Quote_-_Abiodun_Aina.jpg`, alt: "Quote card: Abiodun Aina" },

  // Summit photos
  { type: "image", src: `${B}/image/upload/v1797560163/DV9A9983.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797560146/DV9A9965.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559999/DV9A0909.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559983/DV9A0973.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559977/DV9A0902.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559972/DV9A0897.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559972/DV9A0163.jpg`, alt: "Summit moment" },

  // Panels
  { type: "image", src: `${B}/image/upload/v1797559891/Panel_I.jpg`, alt: "Panel I" },
  { type: "image", src: `${B}/image/upload/v1797559892/Panel_II.jpg`, alt: "Panel II" },
  { type: "image", src: `${B}/image/upload/v1797559891/Panel_III.jpg`, alt: "Panel III" },
  { type: "image", src: `${B}/image/upload/v1797559891/Panel_IV.jpg`, alt: "Panel IV" },
  { type: "image", src: `${B}/image/upload/v1797559889/Panel_V.jpg`, alt: "Panel V" },
  { type: "image", src: `${B}/image/upload/v1797559891/Panel_VI.jpg`, alt: "Panel VI" },
  { type: "image", src: `${B}/image/upload/v1797559899/Panel_VII.jpg`, alt: "Panel VII" },

  // Sponsors
  { type: "image", src: `${B}/image/upload/v1797559893/Sponosor_I.jpg`, alt: "Sponsor I" },
  { type: "image", src: `${B}/image/upload/v1797559897/Sponsor_II.jpg`, alt: "Sponsor II" },
  { type: "image", src: `${B}/image/upload/v1797559894/Sponsor_III.jpg`, alt: "Sponsor III" },
  { type: "image", src: `${B}/image/upload/v1797559896/Sponsor_IV.jpg`, alt: "Sponsor IV" },
  { type: "image", src: `${B}/image/upload/v1797559895/Sponsor_V.jpg`, alt: "Sponsor V" },

  // More summit photos
  { type: "image", src: `${B}/image/upload/v1797559883/DV9A9755.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559883/DV9A9834.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559881/DV9A9753.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559880/DV9A9897.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559878/DV9A0065.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559878/DV9A9710.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559877/DV9A9696.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559873/DV9A9752.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559870/DV9A9721.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559868/DV9A0039.jpg`, alt: "Summit moment" },
  { type: "image", src: `${B}/image/upload/v1797559869/DV9A9859.jpg`, alt: "Summit moment" },
];

export const videos = [
  // Keep this first: heroVideo uses videos[0]
  {
    type: "video",
    src: `${B}/video/upload/v1797557225/FABS_2025_HIGHLIGHTS_SHORTENED_NO_AUDIO_1_1_1.mp4`,
    alt: "FABS 2025 highlights",
  },
  // {
  //   type: "video",
  //   src: `${B}/video/upload/v1798022383/FABS_2025_HIGHLIGHTS_SHORTENED_NO_AUDIO_2.mp4`,
  //   alt: "FABS 2025 short highlights, part 2",
  // },
  {
    type: "video",
    src: `${B}/video/upload/v1798021251/FABS_2025_HIGHLIGHTS_1_1.mp4`,
    alt: "FABS 2025 extended highlights",
  },
  {
    type: "video",
    src: `${B}/video/upload/v1798021699/BTS_SETUP_2025_1.mp4`,
    alt: "FABS 2025 behind-the-scenes setup",
  },
  {
    type: "video",
    src: `${B}/video/upload/v1798021400/INTERVIEW_LINEUPS_2025_1.mp4`,
    alt: "FABS 2025 interviews",
  },
  {
    type: "video",
    src: `${B}/video/upload/v1798021347/EXHIBITION_BOOTH_2025.mp4`,
    alt: "FABS 2025 exhibition booths",
  },
];

// For the home page hero video
export const heroVideo = videos[0].src;