/**
 * All site content lives here. Edit this file to change text, prices, partners
 * and dates; you never need to touch the design code.
 *
 * Search for "TODO" before launch. `npm run build` lists every TODO still left.
 * Every official fact must be re-checked monthly (PRD section 5); update
 * `facts.lastVerified` each time you check.
 */

export type Experience = {
  id: string;
  name: string;
  kind: "wildlife" | "river" | "culture" | "temples" | "nature";
  summary: string;
  bestTime: string;
  duration: string;
  /** Price in rupees; null shows "Price on request". */
  fromPrice: number | null;
  priceUnit?: string;
  /** Shown instead of a price for things we arrange but don't price on the site (safari, boat). */
  priceLabel?: string;
  note?: string;
  /** Shown on the experience card; its caption says where it was really taken. */
  photo?: Photo;
  /** Where on the page to book it: the trip that includes it, or a section. */
  link?: { href: string; label: string };
};

export type Trip = {
  id: string;
  name: string;
  length: string;
  pitch: string;
  days: { title: string; items: string[] }[];
  includes: string[];
  excludes: string[];
  /** Price in rupees, including GST: per person unless priceBasis says otherwise. null shows "Price on request". */
  price: number | null;
  /** Replaces "per person, including GST" after the price, e.g. "for a group of up to 6, including GST". */
  priceBasis?: string;
  /** Short form shown in the closed row; defaults to "per person". */
  priceShort?: string;
  dates?: string;
  featured?: boolean;
};

export const site = {
  name: "Visit VTR",
  // The public address, set at build time in next.config.ts (SITE_URL, or the address Vercel provides).
  url: process.env.SITE_URL ?? "https://www.example.com",
  description:
    "Plan a one- or two-day trip to Valmiki Tiger Reserve, Bihar's only tiger reserve: Tharu homestays, Gandak boat rides, temple visits and jungle safaris booked for you, all on one WhatsApp number.",
  /** WhatsApp number for every "WhatsApp us" button, digits only with country code. */
  whatsapp: "919801280681",
  /** All numbers are primary. The first is used where there is room for only one. */
  phones: [
    { display: "+91 98012 80681", dial: "+919801280681" },
    { display: "+91 77820 82155", dial: "+917782082155" },
  ],
  phoneDisplay: "+91 98012 80681",
  phoneDial: "+919801280681",
  // TODO: your Instagram profile URL. The footer link stays hidden until it's set.
  instagram: "",
  supportHours: "7am to 10pm, every day",
  disclaimer:
    "Visit VTR is an independent local travel service. We are not part of the Forest Department, Government of Bihar or the Valmiki Tiger Reserve administration. We book safari permits for our guests on the official VTR website, in each guest's name.",
};

export type Photo = {
  /** Files are `${src}-${width}.webp` under /public, one per entry in `widths`. */
  src: string;
  widths: number[];
  /** The original's proportions, so the page doesn't jump while the photo loads. */
  width: number;
  height: number;
  alt: string;
  /** Short caption shown on the photo. Say only where it was really taken. */
  place: string;
  credit: {
    title: string;
    author: string;
    license: string;
    licenseUrl: string;
    source: string;
    changes: string;
  };
};

/**
 * TODO: these are freely licensed stand-in photos from Wikimedia Commons. Each caption says
 * where it was really taken (the hero is Nepal's Annapurna range; the sikki craft is Bihar). The PRD asks for your own
 * photos: replace each one as you shoot them, and remove its entry from the credits page.
 * Each photo is credited on /credits/ as its licence requires.
 */
export const photos = {
  annapurna: {
    src: "/photos/annapurna-sunrise",
    widths: [960, 1440, 1920, 2560],
    width: 5184,
    height: 3456,
    alt: "Snow peaks turning pink at sunrise above a sea of cloud and layered blue hills",
    place: "Annapurna range at sunrise, from Bandipur, Nepal",
    credit: {
      title: "Sunrise view of Annapurna Range from Bandipur",
      author: "Rajivkilanashrestha",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Sunrise_view_of_Annapurna_Range_from_Bandipur.jpg",
      changes: "Resized and compressed.",
    },
  },
  safariTrack: {
    src: "/photos/safari-jeep",
    widths: [560, 880, 1200],
    width: 1920,
    height: 2470,
    alt: "A dirt track through tall forest, seen over the bonnet of a safari jeep",
    place: "Safari track, Valmiki Tiger Reserve",
    credit: {
      title: "Valmiki biosphere Safari",
      author: "Indianroots5",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Valmiki_biosphere_Safari.jpg",
      changes: "Resized and compressed.",
    },
  },
  daruabariLake: {
    src: "/photos/daruabari-lake",
    widths: [800, 1400, 1920],
    width: 3306,
    height: 1980,
    alt: "A still lake with a small boat, ringed by grass and tall trees",
    place: "Lake at Darua Bari village, inside the reserve",
    credit: {
      title: "A lake in Darua Bari near Valmiki Tiger Researve",
      author: "Praanshu",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:A_lake_in_Darua_Bari_near_Valmiki_Tiger_Researve.jpg",
      changes: "Cropped, resized and compressed.",
    },
  },
  ropeBridge: {
    src: "/photos/rope-bridge",
    widths: [560, 840],
    width: 960,
    height: 1280,
    alt: "A netted rope bridge leading into green forest",
    place: "Rope bridge, Valmiki Tiger Reserve",
    credit: {
      title: "The roapway of Valmiki tiger reserve",
      author: "Aman8565",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:The_roapway_of_Valmiki_tiger_reserve.jpg",
      changes: "Resized and compressed.",
    },
  },
  barrage: {
    src: "/photos/barrage",
    widths: [640, 1024, 1440],
    width: 1920,
    height: 1440,
    alt: "White water rushing through the gates of a concrete river barrage",
    place: "Gandak barrage at Valmiki Nagar",
    credit: {
      title: "ValmikiNagar(Indo-Nepal) Barrage 04",
      author: "Saddam19",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:ValmikiNagar(Indo-Nepal)_Barrage_04.jpg",
      changes: "Resized and compressed.",
    },
  },
  ashram: {
    src: "/photos/valmiki-ashram",
    widths: [640, 977],
    width: 977,
    height: 549,
    alt: "Two small temples with red tiered roofs under tall trees",
    place: "Valmiki Ashram, across the border in Nepal",
    credit: {
      title: "Balmiki ashram 2",
      author: "Binod9041",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Balmiki_ashram_2.jpg",
      changes: "Resized and compressed.",
    },
  },
  sikki: {
    src: "/photos/sikki",
    widths: [640, 1024, 1600],
    width: 2880,
    height: 1382,
    alt: "A woman's hands binding dyed red and purple sikki grass",
    place: "Sikki grass weaving, a Bihar craft",
    credit: {
      title: "Sikki Grass Craft by artisan Nazda Khatun of Bihar 05",
      author: "Goutam1962",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Sikki_Grass_Craft_by_artisan_Nazda_Khatun_of_Bihar_05.jpg",
      changes: "Cropped to the hands and grass, resized and compressed.",
    },
  },
  foothills: {
    src: "/photos/foothills",
    widths: [640, 900],
    width: 900,
    height: 380,
    alt: "Low forested hills beyond a wide river bed in soft morning light",
    place: "Himalayan foothills from Valmiki Nagar",
    credit: {
      title: "Himalayan Foot Hills, Valmikinagar, Bihar, India",
      author: "Mywikieditbh",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Himalayan_Foot_Hills,_Valmikinagar,_Bihar,_India.jpg",
      changes: "Resized and compressed.",
    },
  },
  tiger: {
    src: "/photos/tiger-chitwan",
    widths: [640, 960, 1280],
    width: 1280,
    height: 960,
    alt: "A tiger walking straight towards the camera down a dirt forest track",
    place: "Tiger on a safari track in Chitwan National Park, Nepal, which borders VTR across the Gandak",
    credit: {
      title: "Tiger in chitwan",
      author: "Drashwingiri",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Tiger_in_chitwan.jpg",
      changes: "Cropped to 4:3, resized and compressed.",
    },
  },
  mugger: {
    src: "/photos/mugger-rapti",
    widths: [640, 960, 1280],
    width: 1280,
    height: 960,
    alt: "A mugger crocodile lying on a muddy bank at the water's edge below tall grass",
    place: "Mugger crocodile on the East Rapti river, Chitwan, Nepal",
    credit: {
      title: "Mugger crocodile on the opposite bank (49696606197)",
      author: "shankar s.",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Mugger_crocodile_on_the_opposite_bank_(49696606197).jpg",
      changes: "Cropped to 4:3, resized and compressed.",
    },
  },
  tharuDance: {
    src: "/photos/tharu-dance",
    widths: [640, 960, 1280],
    width: 1280,
    height: 960,
    alt: "Tharu men in pink vests and white dhotis dancing with raised sticks at night",
    place: "Tharu stick dance at Sauraha, Chitwan, Nepal",
    credit: {
      title: "Tharu Dance Sauraha Chitwan 2018",
      author: "Pratap Baniya",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Tharu_Dance_Sauraha_Chitwan_2018.jpg",
      changes: "Cropped to 4:3, resized and compressed.",
    },
  },
  gandakRiver: {
    src: "/photos/gandak-river",
    widths: [640, 960, 1280],
    width: 1280,
    height: 960,
    alt: "A wide, calm river curving towards a long barrage under a pale sky",
    place: "The Gandak from the Indian bank at Valmiki Nagar",
    credit: {
      title: "The Gandak River from Indian side",
      author: "Abkhanal",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:The_Gandak_River_from_Indian_side.jpg",
      changes: "Cropped to 4:3, resized and compressed.",
    },
  },
  roller: {
    src: "/photos/indian-roller",
    widths: [640, 960, 1280],
    width: 1280,
    height: 960,
    alt: "An Indian roller with turquoise wings and a lilac chest standing on dry ground",
    place: "Indian roller in Bandhavgarh National Park, Madhya Pradesh. The bird is common around VTR too",
    credit: {
      title: "Indian roller in Bandhavgarh National Park 02",
      author: "Bernard Gagnon",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Indian_roller_in_Bandhavgarh_National_Park_02.jpg",
      changes: "Cropped to 4:3, resized, slightly softened and compressed.",
    },
  },
  madanpur: {
    src: "/photos/madanpur-forest",
    widths: [640, 960, 1280],
    width: 1280,
    height: 960,
    alt: "Tall, bare forest trees against a deep blue sky",
    place: "Madanpur forest, Valmiki Tiger Reserve",
    credit: {
      title: "Madanpur Jungle Bagaha, Champaran",
      author: "Praanshu",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Madanpur_Jungle_Bagaha,_Champaran.jpg",
      changes: "Cropped to 4:3, resized, slightly softened and compressed.",
    },
  },
  triveniTemple: {
    src: "/photos/triveni-temple",
    widths: [640, 960, 1280],
    width: 1280,
    height: 960,
    alt: "A tiered red and gold temple glowing in low evening sun",
    place: "Temple at Gajendra Moksha Dham, Triveni, just across the border in Nepal",
    credit: {
      title: "Gajendramochha Dham Tribeni Nawalparasi Lumbini Nepal Rajesh Dhunjgana (18)",
      author: "Rajesh Dhungana",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Gajendramochha_Dham_Tribeni_Nawalparasi_Lumbini_Nepal_Rajesh_Dhunjgana_(18).jpg",
      changes: "Cropped to 4:3, resized and compressed.",
    },
  },
  triveniGhat: {
    src: "/photos/triveni-ghat",
    widths: [640, 960, 1280],
    width: 1280,
    height: 960,
    alt: "Steps leading down to a still river beside red temple walls, with forested hills across the water",
    place: "Riverside steps at Triveni, on the Nepal side of the confluence",
    credit: {
      title: "Gajendramochha Dham Tribeni Nawalparasi Lumbini Nepal Rajesh Dhunjgana (15)",
      author: "Rajesh Dhungana",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Gajendramochha_Dham_Tribeni_Nawalparasi_Lumbini_Nepal_Rajesh_Dhunjgana_(15).jpg",
      changes: "Cropped to 4:3, resized and compressed.",
    },
  },
  tharuhat: {
    src: "/photos/tharuhat-view",
    widths: [640, 1024],
    width: 1600,
    height: 1200,
    alt: "A braided river winding across a wide valley towards hazy hills, framed by trees",
    place: "The Shivalik hills from Sonfa Sthan, near the Tharu village of Domath, Champaran",
    credit: {
      title: "Sonfa Sthan near Domath village of Tharu tribe in Champaran",
      author: "Praanshu",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Sonfa_Sthan_near_Domath_village_of_Tharu_tribe_in_Champaran.jpg",
      changes: "Resized and compressed.",
    },
  },
} satisfies Record<string, Photo>;

export const hero = {
  headline: "Bihar's only tiger reserve, planned by locals.",
  sub: "Tharu homestays, evenings on the Gandak, temple days and your jungle safari booked for you, all arranged on one WhatsApp number by people who live here.",
  /** Set to null to show the illustrated Terai landscape instead of a photo. */
  photo: photos.annapurna as Photo | null,
};

/** The photo section under the hero. The first photo is shown largest. */
export const place = {
  title: "Sal forest, a big river and the first hills of the Himalaya.",
  lede: "Valmiki Nagar sits where Bihar meets Nepal: the tiger reserve on one side, the Gandak on the other, and Tharu villages in between.",
  photos: [photos.daruabariLake, photos.ropeBridge, photos.barrage, photos.tharuhat, photos.gandakRiver] as Photo[],
};

export const facts = {
  /** ISO date you last checked the official facts below against official pages. */
  lastVerified: "2026-12-14", // TODO: change only after you re-check the official site.
  officialSite: "https://valmikitigerreserve.com/",
  officialSiteLabel: "valmikitigerreserve.com",
  bookingSteps: [
    "Tell us your dates and how many are coming. We suggest the gate and slot that suit your trip.",
    "Send each visitor's name, age and the photo ID they'll carry. The forest department needs these for the permit.",
    "We book it on the official VTR website in your name and send the e-ticket to you on WhatsApp.",
    "On the day, carry the same photo ID and reach the gate before your slot starts. Travelling with us? We'll drop you there.",
  ],
  slots: [
    { label: "Morning", times: ["6:00–8:00am", "8:00–10:00am"] },
    { label: "Evening", times: ["3:00–4:30pm", "4:30–6:00pm"] },
  ],
  rules: [
    "A jeep holds 6 adults. Children above 5 count as adults.",
    "Missing your slot cancels the booking automatically.",
  ],
  gates: ["Valmiki Nagar", "Manguraha", "Naurangia", "Gobardhana", "Manpur"],
};

export const experiences: Experience[] = [
  {
    id: "safari",
    link: { href: "#safari", label: "How we book your safari" },
    photo: photos.tiger,
    name: "Jungle safari",
    kind: "wildlife",
    summary:
      "An open gypsy or canter through sal forest and grassland, from one of five gates. We book it for you and pick the gate and slot that suit your trip.",
    bestTime: "Early morning or late afternoon",
    duration: "Up to 2 hours",
    fromPrice: null,
    priceLabel: "We book it for you",
  },
  {
    id: "boat",
    link: { href: "#plan", label: "Add it to your trip" },
    photo: photos.mugger,
    name: "Gandak motor boat",
    kind: "river",
    summary:
      "A ride on the wide, slow Gandak near the barrage. Look for crocodiles on the sandbanks and river birds along the edges.",
    bestTime: "Late afternoon, before sunset",
    duration: "Short ride",
    fromPrice: null,
    priceLabel: "We arrange it",
  },
  {
    id: "tharu-evening",
    link: { href: "#plan", label: "Add it to your trip" },
    photo: photos.tharuDance,
    name: "Tharu cultural evening",
    kind: "culture",
    summary:
      "Dinner in a Tharu village with music and dance by a local group. We design it with the community and pay performers fairly.",
    bestTime: "Evening",
    duration: "Dinner and performance",
    fromPrice: null, // TODO: set once the performer fee is agreed.
  },
  {
    id: "village-walk",
    link: { href: "#plan", label: "Add it to your trip" },
    photo: photos.sikki,
    name: "Village walk and sikki craft",
    kind: "culture",
    summary:
      "Walk through a Tharu village with your host, then watch sikki grass woven into baskets and figures. You can buy straight from the maker.",
    bestTime: "Morning",
    duration: "Half a morning",
    fromPrice: null, // TODO
  },
  {
    id: "triveni",
    link: { href: "#trip-vtr-one-day", label: "Part of our one-day package" },
    photo: photos.triveniGhat,
    name: "Triveni viewpoint and barrage walk",
    kind: "river",
    summary:
      "The viewpoint by the Gandak Barrage looks over the Triveni confluence. The riverfront is good for an easy walk and for spotting crocodiles.",
    bestTime: "Sunset",
    duration: "An hour or two",
    fromPrice: null, // TODO: price for a guided walk, if offered.
  },
  {
    id: "temples",
    link: { href: "#trip-vtr-one-day", label: "Part of our one-day package" },
    photo: photos.triveniTemple,
    name: "Temple circuit by e-rickshaw",
    kind: "temples",
    summary:
      "Jatashankar, Nar Devi and Kauleshwar temples with a local driver who knows the timings. We add the Triveni viewpoint on the way back.",
    bestTime: "Morning",
    duration: "Half a day",
    fromPrice: null, // TODO
  },
  {
    id: "nature-walk",
    link: { href: "#trip-safari-zones", label: "Part of our Safari zones package" },
    photo: photos.roller,
    name: "Nature walk and birding",
    kind: "nature",
    summary:
      "An early walk with a certified local guide along forest edges and the river. Bring binoculars if you have them.",
    bestTime: "Early morning",
    duration: "2–3 hours",
    fromPrice: null, // TODO
  },
  {
    id: "cycle",
    link: { href: "#plan", label: "Add it to your trip" },
    photo: photos.madanpur,
    name: "Cycle safari and Eco-Park",
    kind: "nature",
    summary:
      "The forest department's cycle safari and the Eco-Park near Valmiki Nagar. It's a relaxed half-day for families and young groups.",
    bestTime: "Morning",
    duration: "Half a day",
    fromPrice: null, // TODO
  },
  {
    id: "ashram",
    link: { href: "#trip-nepal-one-day", label: "Part of our Nepal one-day package" },
    photo: photos.ashram,
    name: "Valmiki Ashram (Nepal side)",
    kind: "temples",
    summary:
      "The ashram is across the border inside Chitwan National Park, reached by the Gandak barrage crossing. There are digital ID checks at the crossing, so carry valid ID.",
    bestTime: "Daytime",
    duration: "Half a day",
    fromPrice: null,
    note: "Our Nepal one-day package takes you across and back.",
  },
];

/**
 * Our five packages. Plans follow Valmiki Vihar's published packages (valmikivihar.com,
 * checked 16 Dec 2026); the day plans and wording are our own. Prices set 16 Dec 2026, approved
 * by the owner and costed on our estimates. Per-person prices need 2 or more people: the jeep,
 * car and guide cost the same for one person as for six, so quote solo travellers on WhatsApp.
 * No crossed-out "original" prices: we show only the price we charge.
 * TODO: check each price against your real costs, above all today's jeep safari rate.
 */
export const trips: Trip[] = [
  {
    id: "vtr-one-day",
    name: "Valmikinagar one-day package",
    length: "One day",
    pitch: "A full day in and around the reserve: a jungle safari, the Gandak barrage and Triveni viewpoint, and the forest temples, with all meals, a car and a guide.",
    days: [
      {
        title: "The day",
        items: [
          "Morning pickup from Valmikinagar Road station or Bagaha",
          "Jungle safari",
          "Lunch",
          "Gandak barrage and the Triveni viewpoint",
          "Jatashankar and Kauleshwar temples",
          "Evening tea, then drop",
        ],
      },
    ],
    includes: ["All meals", "Transport for the day", "Sightseeing", "Guide", "Jungle safari"],
    excludes: ["Stay (add one if you like)", "Travel to Valmiki Nagar", "Personal expenses"],
    price: 2199,
    priceBasis: "per person, for 2 or more, including GST",
  },
  {
    id: "vtr-two-day",
    name: "Valmikinagar two-day package",
    length: "2 days, 1 night",
    pitch: "Our full trip: Valmikinagar's river and temples on day one, a morning jungle safari on day two, then across the barrage into Nepal, with your stay, all meals and all tickets.",
    days: [
      {
        title: "Day 1",
        items: [
          "Pickup from Valmikinagar Road station or Bagaha",
          "Check in to your stay",
          "Gandak barrage and the Triveni viewpoint",
          "Jatashankar and Kauleshwar temples",
          "Dinner",
        ],
      },
      {
        title: "Day 2",
        items: [
          "Early morning jungle safari",
          "Breakfast",
          "Cross the barrage to Tribeni, Nepal (carry your ID)",
          "Triveni Dham and Gajendra Moksha temples",
          "Valmiki Ashram, if the river crossing is open",
          "Lunch, then drop",
        ],
      },
    ],
    includes: ["Stay for 1 night", "All meals", "Jungle safari", "Transport", "Guide", "Sightseeing in India and Nepal", "All tickets"],
    excludes: ["Travel to Valmiki Nagar", "Personal expenses"],
    price: 4999,
    priceBasis: "per person, twin share, for 2 or more, including GST",
  },
  {
    id: "safari-zones",
    name: "Safari zones package",
    length: "Three safari zones",
    pitch: "For wildlife lovers: safaris in three zones of the reserve, Valmikinagar, Manguraha and Gobardhana, and a guided nature trail. One price for a group of up to 6.",
    days: [
      {
        title: "The safaris",
        items: ["Valmikinagar zone safari", "Manguraha zone safari", "Gobardhana zone safari", "Guided nature trail", "Meals between safaris"],
      },
    ],
    includes: ["Meals", "Transport", "Guide", "All tickets", "Nature trail"],
    excludes: ["Stay (add one if you like)", "Travel to Valmiki Nagar", "Personal expenses"],
    price: 24999,
    priceBasis: "for a group of up to 6 (about ₹4,170 each for 6), including GST",
    priceShort: "for up to 6",
  },
  {
    id: "nepal-one-day",
    name: "Nepal one-day package",
    length: "One day",
    pitch: "Across the Gandak barrage into Nepal for the old temples at Tribeni, a boat to Valmiki Ashram and the hanging bridge, with lunch, a car and a local guide.",
    days: [
      {
        title: "The day",
        items: [
          "Morning pickup in Valmiki Nagar",
          "Cross the barrage to Tribeni, Nepal",
          "Triveni Dham and Gajendra Moksha temples",
          "Boat across the river and forest walk to Valmiki Ashram, if the crossing is open",
          "Lunch",
          "The hanging bridge",
          "Back in Valmiki Nagar by evening",
        ],
      },
    ],
    includes: ["Transport", "Guide", "Sightseeing", "Boat to Valmiki Ashram", "Lunch"],
    excludes: ["Breakfast and dinner", "Temple offerings", "Personal expenses"],
    price: 1799,
    priceBasis: "per person, for 2 or more, including GST",
  },
  {
    id: "students",
    name: "Students' educational package",
    length: "One day",
    pitch: "For school and college groups of 20 or more: a guided educational trail on the forest, its wildlife and conservation, then a jungle safari, with meals. Students only; please carry your student ID.",
    days: [
      {
        title: "The day",
        items: ["Pickup", "Guided educational trail in the reserve", "Jungle safari", "Lunch", "Drop by evening"],
      },
    ],
    includes: ["Guided educational tour", "Jungle safari", "Meals", "1 teacher free for every 10 students"],
    excludes: ["Stay", "Travel to Valmiki Nagar", "Personal expenses"],
    price: 1299,
    priceBasis: "per student, for groups of 20 or more, including GST",
    priceShort: "per student",
  },
];

/**
 * Shown under the packages, for the Nepal days. Checked 14 Dec 2026 (Embassy of India,
 * Kathmandu; Nepal Rastra Bank notice, Jul 2026). TODO: re-check before each season.
 */
export const nepalNotes = [
  {
    title: "ID",
    text: "Indian citizens need a valid passport or an original voter ID card. Aadhaar, PAN and driving licences aren't accepted for adults. Ask us what children should carry.",
  },
  {
    title: "The car",
    text: "We arrange the Nepal customs permit for our car and handle the paperwork at the border. You just carry your ID.",
  },
  {
    title: "Money",
    text: "You can carry Indian notes of ₹500 and below, up to ₹25,000 per person. Old ₹500 and ₹1,000 notes aren't accepted.",
  },
];

/**
 * Room types shown in Stays, cheapest first. Hotel names are not published, as the owner asked:
 * guests pick a kind of room and we choose the hotel. Each type's price range is worked out at
 * build time from the hotels in stays-data.ts, which never ships to the browser.
 */
export type RoomCategoryId = "budget" | "forest" | "ac" | "family" | "resort" | "suite";

export type RoomCategory = { id: RoomCategoryId; name: string; text: string };

export const roomCategories: RoomCategory[] = [
  { id: "budget", name: "Budget rooms", text: "Dormitory beds and simple non-AC rooms in town." },
  {
    id: "forest",
    name: "Forest huts",
    text: "Tent, bamboo and tree huts, and AC suites, at the forest department’s camp near the safari gate.",
  },
  { id: "ac", name: "AC rooms", text: "Clean AC rooms in town, some a short walk from the Gandak." },
  { id: "family", name: "Family suites", text: "Bigger rooms for 2 to 5 guests." },
  { id: "resort", name: "Resort rooms", text: "Rooms with a pool and restaurant, some with Himalaya views or breakfast." },
  { id: "suite", name: "Suites", text: "The best rooms in Valmiki Nagar, for a special trip." },
];

/** The house rules in one line, shown under Stays. The full text is in the FAQ. */
export const houseRulesLine =
  "House rules at every stay: no alcohol (Bihar is a dry state), quiet forest manners, and passport details from foreign guests for Form C.";

export const tharuShare = {
  // TODO: e.g. 600. Shown as "₹600 of every cultural evening goes directly to the performing group".
  amount: null as number | null,
};

export const reach = [
  {
    mode: "rail" as const,
    title: "By train",
    text: "Valmikinagar Road station (VKNR) is on the Muzaffarpur–Gorakhpur main line. We can pick you up from the station.",
  },
  {
    mode: "road" as const,
    title: "By road",
    text: "Valmiki Nagar is 42 km north-west of Bagaha on a paved road. Pickups from Bagaha and Bettiah can be arranged.",
  },
  {
    mode: "air" as const,
    title: "By air",
    text: "Fly to Gorakhpur (daily flights from Delhi, Mumbai, Bengaluru, Hyderabad and Kolkata), then drive. Valmikinagar airport isn't open to commercial flights yet.",
  },
  {
    mode: "border" as const,
    title: "Crossing to Nepal",
    text: "The SSB runs digital ID checks at the Valmikinagar crossing by the Gandak Barrage. Carry valid ID if you plan to visit Valmiki Ashram.",
  },
];

export const pickupPoints = [
  "Valmikinagar Road station",
  "Bagaha",
  "Bettiah",
  "Gorakhpur airport",
  "I'll come in my own vehicle",
  "Not sure yet",
];

export const budgets = ["Under ₹3,000", "₹3,000–6,000", "₹6,000–10,000", "Above ₹10,000", "Not sure yet"];

export const interests = [
  "Jungle safari",
  "Gandak boat",
  "Tharu culture",
  "Temples",
  "Birding and nature walks",
  "Valmiki Ashram (Nepal side)",
  "Safari in all three zones",
  "Nepal day trip",
  "Student group",
];

export const faqs = [
  {
    q: "When is the reserve open?",
    a: "Tourist activity usually stops from late June for about three months, for the monsoon and wildlife breeding. Reopening can slip after heavy rain: in 2025 it moved back by at least 20 days. Message us before you book and we’ll confirm it’s open for your dates.",
  },
  {
    q: "Can I drink alcohol at my stay?",
    a: "No. Bihar has total prohibition, and that includes homestays, hotels and the forest. Hosts and guests can face serious legal trouble, so please don't carry any.",
  },
  {
    q: "Are there rules in the forest?",
    a: "Stay quiet, keep your distance from animals, don't feed wildlife or litter, don't fly drones without permission, and follow forest staff.",
  },
  {
    q: "Will my phone work?",
    a: "Coverage is patchy in parts of the forest and some villages. Tell us your network when you book and we'll tell you how it does at your stay.",
  },
  {
    q: "Should I carry cash or use UPI?",
    a: "Carry some cash. UPI works where the network does, which isn't everywhere. You can pay your advance to us by UPI or a card payment link.",
  },
  {
    q: "What food is available?",
    a: "Mostly simple, home-cooked Bihari and Tharu meals at homestays. Vegetarian food is easy everywhere. Tell us about allergies or dietary needs when you book.",
  },
  {
    q: "Do your trips include a stay?",
    a: "Our two-day package includes a stay for one night with all meals. Want a different kind of room, or a room with a one-day package? Pick a room type under Stays and we add it to your quote.",
  },
  {
    q: "Is it safe for families and children?",
    a: "Yes, with sensible care. Stay inside vehicles on safari, follow your guide and forest staff, and keep children close near the river. Our support line is open 7am to 10pm during your trip.",
  },
  {
    q: "Can you book my safari?",
    a: "Yes. Send each visitor's name, age and the photo ID they'll carry, and we book it on the official VTR website in your name and send you the e-ticket on WhatsApp. Weekend and holiday slots fill fast, so tell us early.",
  },
  {
    q: "Do children need a safari seat?",
    a: "Children above 5 count as adults for the six-person jeep limit, so include them in your headcount when you book.",
  },
  {
    q: "Can foreign nationals visit?",
    a: "Yes. Your host has to file Form C with the immigration authorities, so send your passport details when you book. Rules for crossing to the Nepal side change, so check with us before you plan it.",
  },
  {
    q: "What if I need to cancel?",
    a: "More than 7 days before arrival: full refund minus payment fees. 3–7 days: 50% refund. Less than 3 days or a no-show: no refund. If the forest closes, a safari is cancelled or the weather stops a trip, you get a full refund or a free date change for that part. Safari refunds follow the forest department's rules, and room refunds follow each stay's own rules.",
  },
];
