/**
 * All site content lives here. Edit this file to change text, prices, partners
 * and dates; you never need to touch the design code.
 *
 * Search for "TODO" before launch. `npm run build` lists every TODO still left.
 * Every official fact must be re-checked monthly (PRD section 5); update
 * `facts.lastVerified` each time you check.
 */

export type SeasonStatus = "open" | "closing-soon" | "closed";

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
  /** Price per person in rupees, including GST. null shows "Price on request". */
  pricePerPerson: number | null;
  /** Replaces "per person, including GST" after the price, e.g. "per person, 4 sharing a car". */
  priceBasis?: string;
  dates?: string;
  featured?: boolean;
};

export const site = {
  name: "Visit VTR",
  // TODO: set your real domain once you buy it (used for share previews and links).
  url: "https://www.example.com",
  description:
    "Plan a 1–3 day trip to Valmiki Tiger Reserve, Bihar's only tiger reserve: Tharu homestays, Gandak boat rides, temple visits and jungle safaris booked for you, all on one WhatsApp number.",
  /** WhatsApp number for every "WhatsApp us" button, digits only with country code. */
  whatsapp: "919801280681",
  /** All numbers are primary. The first is used where there is room for only one. */
  phones: [
    { display: "+91 98012 80681", dial: "+919801280681" },
    { display: "+91 77820 82155", dial: "+917782082155" },
    { display: "+91 77649 41021", dial: "+917764941021" },
  ],
  phoneDisplay: "+91 98012 80681",
  phoneDial: "+919801280681",
  // TODO: your Instagram profile URL. The footer link stays hidden until it's set.
  instagram: "",
  supportHours: "7am to 10pm, every day",
  grievance: {
    // Required by consumer law (PRD section 11). Phones set by the owner on 14 Dec 2026.
    // TODO: the grievance officer's name and email.
    name: "TODO: your name",
    phones: [
      { display: "+91 98012 80681", dial: "+919801280681" },
      { display: "+91 77820 82155", dial: "+917782082155" },
    ],
    email: "hello@example.com",
  },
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

export const season = {
  status: "open" as SeasonStatus,
  message:
    "Open for the 2026–27 season. Last New Year, rooms were full until 5 Jan, so book early.",
  // Shown when status is "closed", e.g. "1 October 2027".
  reopens: "",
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
  slotsNote:
    "Slot times come from a third-party listing. We confirm the exact times when we book.",
  rules: [
    "A jeep holds 6 adults. Children above 5 count as adults.",
    "Missing your slot cancels the booking automatically.",
  ],
  gates: ["Valmiki Nagar", "Manguraha", "Naurangia", "Gobardhana", "Manpur"],
  officialRooms:
    "The forest department also has its own rooms and huts, booked on the official site.",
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
    link: { href: "#trip-jungle-weekend", label: "Part of our Jungle weekend" },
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
    link: { href: "#trip-tharu-village", label: "Part of our Tharu village stay" },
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
    link: { href: "#trip-tharu-village", label: "Part of our Tharu village stay" },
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
    link: { href: "#trip-vtr-day", label: "Part of Valmiki Nagar in a day" },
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
    link: { href: "#trip-temple-morning", label: "See our temple days" },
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
    link: { href: "#trip-birding", label: "Part of our Birding morning" },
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
    link: { href: "#trip-nepal-ashram", label: "Our one-day Ashram trip" },
    photo: photos.ashram,
    name: "Valmiki Ashram (Nepal side)",
    kind: "temples",
    summary:
      "The ashram is across the border inside Chitwan National Park, reached by the Gandak barrage crossing. There are digital ID checks at the crossing, so carry valid ID.",
    bestTime: "Daytime",
    duration: "Half a day",
    fromPrice: null,
    note: "Our one-day Valmiki Ashram and Triveni trip, under Nepal tours, takes you across and back.",
  },
];

/**
 * Prices: set on 14 Dec 2026 from a comparison with other VTR sellers. Per person, twin share,
 * GST included, starting in Valmiki Nagar unless the trip says otherwise.
 * TODO: check each one against your real partner costs before launch.
 *   Others charge: VTR's own bundles ₹1,200 (day) to ₹4,500 (3D/2N ex-Patna, shared rooms, min 6);
 *   private local sellers ₹1,800 (day) and about ₹4,000 (2D/1N); private ex-Patna 2N/3D ₹9,500–10,500.
 *   Nobody sells New Year trips, Tharu homestays or trips from Gorakhpur.
 */
/** One line shown above these trips in the Trips tabs. */
export const tripsShort = "Safari weekends, Tharu village stays and seasonal fairs, starting in Valmiki Nagar.";

export const trips: Trip[] = [
  {
    id: "new-year",
    name: "New Year at VTR",
    length: "2 days, 1 night",
    dates: "Fixed dates between 30 Dec and 2 Jan",
    pitch: "Spend New Year's Eve by a bonfire at a homestay, then take an early safari into the reserve.",
    featured: true,
    days: [
      {
        title: "Day 1",
        items: [
          "Pickup from Valmikinagar Road station or Bagaha",
          "Check in to your homestay",
          "Gandak boat ride and Barrage viewpoint at sunset",
          "Bonfire evening with a Tharu dinner (no alcohol: Bihar is a dry state)",
        ],
      },
      {
        title: "Day 2",
        items: ["Morning jungle safari (we book it for you)", "Breakfast and check-out", "Drop to station or Bagaha"],
      },
    ],
    includes: ["Homestay for 1 night", "Dinner and breakfast", "Boat ride", "Local transfers", "Safari booked by us"],
    excludes: ["Safari permit fee (shown separately in your quote)", "Travel to Valmiki Nagar", "Personal expenses"],
    pricePerPerson: 4499,
  },
  {
    id: "jungle-weekend",
    name: "Jungle weekend",
    length: "2 days, 1 night",
    pitch: "The simplest way to do VTR properly: the river at dusk, a Tharu dinner and a morning safari.",
    days: [
      {
        title: "Day 1",
        items: ["Pickup", "Homestay check-in", "Evening Gandak boat and Barrage viewpoint", "Tharu dinner"],
      },
      { title: "Day 2", items: ["Morning jungle safari (we book it for you)", "Drop"] },
    ],
    includes: ["Homestay for 1 night", "Dinner and breakfast", "Boat ride", "Local transfers", "Safari booked by us"],
    excludes: ["Safari permit fee (shown separately in your quote)", "Travel to Valmiki Nagar", "Personal expenses"],
    pricePerPerson: 2999,
  },
  {
    id: "tharu-village",
    name: "Tharu village stay",
    length: "3 days, 2 nights",
    pitch: "Two nights with a Tharu family: a cultural evening, a village walk, sikki craft, a safari and the temple circuit.",
    days: [
      { title: "Day 1", items: ["Pickup", "Homestay check-in", "Tharu cultural evening"] },
      { title: "Day 2", items: ["Village walk", "Sikki craft demo", "Afternoon jungle safari (we book it for you)"] },
      { title: "Day 3", items: ["Temple circuit", "Drop"] },
    ],
    includes: ["Homestay for 2 nights", "All meals at the homestay", "Cultural evening", "Village walk and craft demo", "Local transfers", "Safari booked by us"],
    excludes: ["Safari permit fee (shown separately in your quote)", "Travel to Valmiki Nagar", "Personal expenses"],
    pricePerPerson: 6499,
  },
  {
    id: "makar-sankranti",
    name: "Makar Sankranti fair",
    length: "1–2 days",
    dates: "Around 14 January",
    pitch: "The fair on the Gandak bank, a dahi-chura meal and a gift pack of Marcha chura to take home.",
    days: [{ title: "Fair day", items: ["Fair visit on the Gandak bank", "Dahi-chura meal", "Marcha chura gift pack"] }],
    includes: ["Dahi-chura meal", "Marcha chura gift pack", "Local transfers"],
    excludes: ["Stay (add one if you like)", "Travel to Valmiki Nagar"],
    pricePerPerson: 999,
  },
  {
    id: "birding",
    name: "Birding morning",
    length: "Half a day",
    pitch: "An early start with a certified guide, then tea and breakfast.",
    days: [{ title: "Morning", items: ["Early pickup", "Guided birding walk", "Tea and breakfast"] }],
    includes: ["Certified guide", "Tea and breakfast"],
    excludes: ["Binoculars and camera gear", "Stay"],
    pricePerPerson: 899,
  },
  {
    id: "vtr-day",
    name: "Valmiki Nagar in a day",
    length: "One day",
    pitch: "For a day visit: the Gandak by boat, the barrage and Triveni viewpoint, two temples and the Eco-Park, with lunch, and a safari slot if you want one.",
    days: [
      {
        title: "The day",
        items: [
          "Pickup from Valmikinagar Road station or Bagaha",
          "Gandak motor boat and Barrage viewpoint",
          "Jatashankar temple and Eco-Park",
          "Home-style lunch",
          "Afternoon jungle safari (optional, we book it for you)",
          "Drop by evening",
        ],
      },
    ],
    includes: ["Car for the day", "Boat ride", "Lunch", "Entry to Eco-Park", "Safari booked by us"],
    excludes: ["Safari permit fee (shown separately in your quote)", "Stay", "Personal expenses"],
    pricePerPerson: 1499,
  },
  {
    id: "gorakhpur",
    name: "From Gorakhpur, door to door",
    length: "3 days, 2 nights",
    pitch: "Fly or train into Gorakhpur and we drive you to Valmiki Nagar and back, with two nights at a homestay, a safari morning and the river.",
    days: [
      { title: "Day 1", items: ["Pickup at Gorakhpur airport or station", "Drive to Valmiki Nagar", "Homestay check-in and Tharu dinner"] },
      { title: "Day 2", items: ["Morning jungle safari (we book it for you)", "Village walk", "Gandak boat at sunset"] },
      { title: "Day 3", items: ["Temple circuit", "Drive back to Gorakhpur for your flight or train"] },
    ],
    includes: ["Private car with driver, Gorakhpur to Gorakhpur", "Homestay for 2 nights", "All meals at the homestay", "Boat ride", "Safari booked by us"],
    excludes: ["Safari permit fee (shown separately in your quote)", "Flights and trains", "Personal expenses"],
    pricePerPerson: 9999,
    priceBasis: "per person, 2 sharing a car and room; less per person for 4",
  },

];

/**
 * The temple itineraries. Facts checked 14 Dec 2026 against valmikitigerreserve.com, the West
 * Champaran and Bihar Tourism sites and news reports. Temple timings aren't published for the
 * local temples. TODO: confirm timings, the Valmiki Ashram crossing and the Someshwar trek locally.
 */
export const temples = {
  title: "Temple days on both banks of the Gandak.",
  /** One line shown above the temple itineraries in the Trips tabs. */
  short: "Shiv temples, a Durga shrine in the forest and Gajendra Moksha across the border, with a car and a local guide.",
  lede: "Shiv temples where the rivers meet, a Durga shrine deep in the forest, Gajendra Moksha across the border, and the old shrines and stupas of Champaran. Each day is planned around darshan and the crowds, with a car and a local guide.",
  notes: [
    {
      title: "When it gets busy",
      text: "Shiv temples fill up in Shravan (July to August). Nar Devi and Madanpur are busiest in both Navratris, and Triveni's big fair falls in Magh (January to February). We plan around the crowds, or into them if that's why you're coming.",
    },
    {
      title: "Forest temples",
      text: "Jatashankar and Nar Devi are inside the tiger reserve, so we visit in daylight only. The reserve charges a vehicle fee at the gate, which we pay.",
    },
    {
      title: "Crossing to Triveni",
      text: "Gajendra Moksha and Valmiki Ashram are in Nepal. Indian citizens need a passport or an original voter ID card; Aadhaar isn't accepted.",
    },
    {
      title: "At the temples",
      text: "Wear modest clothes that cover shoulders and knees. Shoes come off at every shrine, so slip-ons help. Ask before photographing inside.",
    },
  ],
};

/**
 * Prices set 14 Dec 2026: per person, 4 sharing a car, costed for car, driver, local guide and
 * the reserve's vehicle fee. TODO: confirm against your real costs.
 */
const templeBasis = "per person, 4 sharing a car";
export const templeTrips: Trip[] = [
  {
    id: "temple-morning",
    name: "Valmiki Nagar temple morning",
    length: "Half a day",
    pitch: "The three temples locals visit most, in one unhurried morning: Kauleshwar where the Gandak meets the Panchnad, Jatashankar and the forest shrine of Nar Devi.",
    days: [
      {
        title: "Morning",
        items: [
          "Early pickup in Valmiki Nagar",
          "Gandak barrage at first light",
          "Kauleshwar Mahadev at the river confluence",
          "Jatashankar Shiv temple",
          "Nar Devi temple in the forest",
          "Back by late morning",
        ],
      },
    ],
    includes: ["Car with driver", "Local guide", "Reserve vehicle fee", "Tea and water"],
    excludes: ["Offerings and puja", "Meals", "Personal expenses"],
    pricePerPerson: 799,
    priceBasis: templeBasis,
  },
  {
    id: "temple-two-banks",
    name: "Both banks of the Gandak",
    length: "One day",
    pitch: "Morning at the Indian temples, then across the barrage to Triveni for Gajendra Moksha Dham, where Vishnu is said to have saved the elephant, and a boat to Valmiki Ashram.",
    days: [
      {
        title: "Morning",
        items: ["Kauleshwar Mahadev at the confluence", "Jatashankar Shiv temple", "Nar Devi temple"],
      },
      {
        title: "Afternoon",
        items: [
          "Cross the barrage to Triveni, Nepal",
          "Gajendra Moksha Dham and the Triveni ghats",
          "Boat across the river to Valmiki Ashram, if the crossing is open (otherwise more time at Triveni)",
          "Back in Valmiki Nagar by evening",
        ],
      },
    ],
    includes: ["Car with driver", "Local guide on both sides", "Reserve vehicle fee", "Boat crossing", "Vegetarian lunch"],
    excludes: ["Offerings and puja", "Any park fees on the Nepal side", "Personal expenses"],
    pricePerPerson: 1999,
    priceBasis: templeBasis,
  },
  {
    id: "pilgrim",
    name: "Pilgrim stay",
    length: "2 days, 1 night",
    pitch: "The local temples at an easy pace with a night in between: Jatashankar, Nar Devi and Kauleshwar, sunset at the Triveni viewpoint, and a simple, clean stay with vegetarian meals.",
    days: [
      { title: "Day 1", items: ["Pickup", "Jatashankar and Nar Devi temples", "Triveni viewpoint at sunset"] },
      { title: "Day 2", items: ["Kauleshwar", "Valmiki Ashram guidance (Nepal side, carry ID)", "Drop"] },
    ],
    includes: ["Simple stay for 1 night", "Vegetarian meals", "E-rickshaw or car for the circuit"],
    excludes: ["Temple offerings", "Travel to Valmiki Nagar", "Anything on the Nepal side"],
    pricePerPerson: 2799,
  },
  {
    id: "temple-champaran",
    name: "Champaran temples and stupas",
    length: "2 days, 1 night",
    pitch: "South through Champaran: the forest goddess at Madanpur, Ashoka's pillar at Lauriya Nandangarh, Bettiah's Kali and Durga temples, then Areraj and the great stupa at Kesariya.",
    days: [
      {
        title: "Day 1",
        items: [
          "Madanpur Devi Sthan, the Durga shrine in the Madanpur forest",
          "Lauriya Nandangarh: Ashoka's pillar and the Nandangarh stupa",
          "Kali Bagh and Durga Bagh temples, Bettiah",
          "Night in Bettiah",
        ],
      },
      {
        title: "Day 2",
        items: ["Someshwar Nath Mahadev, Areraj", "Kesariya Stupa", "Drive back to Valmiki Nagar (a long day), or drop at Bettiah or Motihari station"],
      },
    ],
    includes: ["Car with driver for both days", "1 night in a clean Bettiah hotel, twin share, with breakfast", "Local guide", "Vegetarian lunch both days"],
    excludes: ["Offerings and puja", "Dinner", "Personal expenses"],
    pricePerPerson: 6999,
    priceBasis: templeBasis,
  },
  {
    id: "temple-gorakhpur",
    name: "Gorakhpur to Valmiki Nagar by the temples",
    length: "One day, on your way in",
    pitch: "Arriving in Gorakhpur? Make the drive part of the trip: darshan at Gorakhnath temple, the Mahaparinirvana temple at Kushinagar, and Valmiki Nagar by evening.",
    days: [
      {
        title: "The day",
        items: [
          "Pickup at Gorakhpur airport or station",
          "Gorakhnath temple",
          "Mahaparinirvana temple and stupa, Kushinagar",
          "Vegetarian lunch on the way",
          "Arrive in Valmiki Nagar by evening",
        ],
      },
    ],
    includes: ["Private car with driver, Gorakhpur to Valmiki Nagar", "Vegetarian lunch"],
    excludes: ["Offerings and puja", "Stay", "Personal expenses"],
    pricePerPerson: 1999,
    priceBasis: templeBasis,
  },
  {
    id: "temple-navratri",
    name: "Chaitra Navratri: Nar Devi and Someshwar",
    length: "2 days, 1 night",
    dates: "Chaitra Navratri, March to April",
    pitch: "For the spring Navratri: darshan at Nar Devi in the forest, then the climb to the Kalika temple on Someshwar, Bihar's highest point, with a local guide.",
    days: [
      { title: "Day 1", items: ["Nar Devi temple darshan", "Kauleshwar and Jatashankar", "Simple stay, vegetarian meals"] },
      {
        title: "Day 2",
        items: [
          "Drive to the Someshwar foothills",
          "Climb to the Someshwar Kalika temple with a local guide (a steep walk; we confirm the route and forest permission before every group)",
          "Drive back to Valmiki Nagar",
        ],
      },
    ],
    includes: ["Car with driver", "1 night simple stay, vegetarian meals", "Local guide for the climb"],
    excludes: ["Offerings and puja", "Personal expenses"],
    pricePerPerson: null,
  },
];

/** The "Nepal by car" section. Valmiki Nagar is on the border, across the Gandak barrage from Tribeni. */
export const nepal = {
  title: "Nepal by car, from our doorstep.",
  /** One line shown above the Nepal tours in the Trips tabs. */
  short: "We drive you across in a private car with a driver and sort out the vehicle permit at the border.",
  lede: "Valmiki Nagar sits on the border. We drive you across in a private car with a driver, sort out the vehicle permit and plan every stay: a day at Valmiki Ashram, or a week through Chitwan, Pokhara and Kathmandu.",
  /**
   * Checked 14 Dec 2026 (Embassy of India, Kathmandu; Nepal Rastra Bank notice, Jul 2026;
   * Chitwan National Park tariff). TODO: re-check before each season.
   */
  notes: [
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
    {
      title: "Park fees",
      text: "Chitwan National Park charges an entry fee per person per day, paid at the park. Children under 10 enter free.",
    },
  ],
};

/**
 * Nepal tours by car. Prices set on 14 Dec 2026 against Nepal-by-car packages sold from
 * Gorakhpur, Raxaul and Sunauli (budget ₹10,000–18,000 per person; 3-star 6–8 days
 * ₹25,000–45,000 per person), costed for a private car, fuel, tolls, the Nepal vehicle
 * permit (NPR 600 a day), twin rooms and the activities listed.
 * TODO: confirm with your real car and hotel costs, and confirm with Tribeni customs which
 * crossing issues multi-day permits for your vehicles.
 */
const nepalBasis = "per person, 4 sharing a car and twin rooms";
const nepalCar = "Private car with driver for the whole trip, with fuel, tolls and the Nepal vehicle permit";
export const nepalTours: Trip[] = [
  {
    id: "nepal-ashram",
    name: "Valmiki Ashram and Triveni",
    length: "One day",
    pitch: "Cross the barrage into Nepal for the Triveni temples where three rivers meet, then a short boat ride and a forest walk to the ashram where Valmiki is said to have written the Ramayana.",
    days: [
      {
        title: "The day",
        items: [
          "Morning pickup in Valmiki Nagar",
          "Drive across the Gandak barrage to Tribeni, Nepal",
          "Triveni Dham and Gajendra Moksha temples",
          "Boat across the river and forest walk to Valmiki Ashram",
          "Lunch, and back in Valmiki Nagar by evening",
        ],
      },
    ],
    includes: [nepalCar, "Boat crossing", "Lunch", "A local guide"],
    excludes: ["Temple offerings", "Any park fees on the Nepal side", "Personal expenses"],
    pricePerPerson: 1499,
    priceBasis: nepalBasis,
  },
  {
    id: "nepal-chitwan",
    name: "Chitwan by car",
    length: "3 days, 2 nights",
    pitch: "The same forest as VTR, across the border: rhinos in the grasslands, a dawn canoe on the Rapti and a jeep safari, with two nights at a riverside resort.",
    days: [
      { title: "Day 1", items: ["Drive from Valmiki Nagar to Sauraha, Chitwan", "Sunset on the Rapti riverbank", "Tharu cultural show"] },
      { title: "Day 2", items: ["Dawn canoe on the Rapti", "Guided jungle walk", "Afternoon jeep safari"] },
      { title: "Day 3", items: ["Tharu village or elephant breeding centre", "Drive back to Valmiki Nagar"] },
    ],
    includes: [nepalCar, "2 nights at a Chitwan resort, all meals", "Canoe, jungle walk and jeep safari with a licensed guide", "Tharu cultural show"],
    excludes: ["Chitwan park entry fees", "Personal expenses"],
    pricePerPerson: 15999,
    priceBasis: nepalBasis,
  },
  {
    id: "nepal-lumbini-chitwan",
    name: "Lumbini and Chitwan",
    length: "4 days, 3 nights",
    pitch: "The Buddha's birthplace and its monasteries, then two nights in Chitwan for the river, the grasslands and a jeep safari.",
    days: [
      { title: "Day 1", items: ["Drive to Lumbini", "Maya Devi Temple and the sacred garden", "World Peace Pagoda at sunset"] },
      { title: "Day 2", items: ["Monastic zone by e-rickshaw", "Drive to Chitwan", "Tharu cultural show"] },
      { title: "Day 3", items: ["Dawn canoe on the Rapti", "Guided jungle walk", "Afternoon jeep safari"] },
      { title: "Day 4", items: ["Drive back to Valmiki Nagar"] },
    ],
    includes: [
      nepalCar,
      "1 night in Lumbini with breakfast",
      "2 nights at a Chitwan resort, all meals",
      "Canoe, jungle walk and jeep safari with a licensed guide",
    ],
    excludes: ["Chitwan park entry fees", "Lunch and dinner in Lumbini", "Personal expenses"],
    pricePerPerson: 21999,
    priceBasis: nepalBasis,
  },
  {
    id: "nepal-pokhara",
    name: "Chitwan and Pokhara",
    length: "5 days, 4 nights",
    pitch: "Two nights in the jungle, then up into the hills for Phewa Lake and a sunrise over the Annapurna range from Sarangkot.",
    days: [
      { title: "Day 1", items: ["Drive to Chitwan", "Sunset on the Rapti", "Tharu cultural show"] },
      { title: "Day 2", items: ["Dawn canoe", "Guided jungle walk", "Afternoon jeep safari"] },
      { title: "Day 3", items: ["Drive to Pokhara", "Evening boat on Phewa Lake"] },
      { title: "Day 4", items: ["Sunrise over the Annapurna range from Sarangkot", "Davis Falls and Gupteshwor Cave", "Evening at Lakeside"] },
      { title: "Day 5", items: ["Drive back to Valmiki Nagar (a long day)"] },
    ],
    includes: [
      nepalCar,
      "2 nights at a Chitwan resort, all meals",
      "2 nights at a lakeside hotel in Pokhara with breakfast",
      "Canoe, jungle walk and jeep safari with a licensed guide",
      "Phewa Lake boat",
    ],
    excludes: ["Chitwan park entry fees", "Lunch and dinner in Pokhara", "Paragliding and other extras", "Personal expenses"],
    pricePerPerson: 29999,
    priceBasis: nepalBasis,
  },
  {
    id: "nepal-week",
    name: "Nepal in a week",
    length: "7 days, 6 nights",
    pitch: "Chitwan, Pokhara and Kathmandu in one unhurried loop: the jungle, the lakes and mountains, then the temples and old squares of the valley.",
    days: [
      { title: "Day 1", items: ["Drive to Chitwan", "Tharu cultural show"] },
      { title: "Day 2", items: ["Dawn canoe, jungle walk and jeep safari"] },
      { title: "Day 3", items: ["Drive to Pokhara", "Evening boat on Phewa Lake"] },
      { title: "Day 4", items: ["Sarangkot sunrise", "Davis Falls and Gupteshwor Cave"] },
      { title: "Day 5", items: ["Drive to Kathmandu"] },
      { title: "Day 6", items: ["Pashupatinath and Boudhanath", "Swayambhunath and Kathmandu Durbar Square"] },
      { title: "Day 7", items: ["Drive back to Valmiki Nagar (a long day)"] },
    ],
    includes: [
      nepalCar,
      "2 nights at a Chitwan resort, all meals",
      "2 nights in Pokhara and 2 in Kathmandu, 3-star or boutique, with breakfast",
      "Canoe, jungle walk and jeep safari with a licensed guide",
      "A local guide for the Kathmandu day",
    ],
    excludes: ["Chitwan park entry fees", "Temple and heritage-site entry fees", "Lunch and dinner outside Chitwan", "Personal expenses"],
    pricePerPerson: 42999,
    priceBasis: nepalBasis,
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

export const houseRules = [
  { title: "No alcohol", text: "Bihar has total prohibition. Guests and hosts can't drink, serve or carry alcohol." },
  {
    title: "Forest manners",
    text: "Stay quiet, keep your distance from animals, don't feed wildlife or litter, don't fly drones without permission, and follow forest staff.",
  },
  {
    title: "Foreign guests",
    text: "Your host must report your stay to the immigration authorities (Form C). Please share your passport details when you book.",
  },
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
  "New Year",
  "Makar Sankranti fair",
  "Nepal tour by car",
];

export const faqs = [
  {
    q: "When is the reserve open?",
    a: "Tourist activity usually stops from late June for about three months, for the monsoon and wildlife breeding. Reopening can slip after heavy rain: in 2025 it moved back by at least 20 days. The banner at the top of this page always shows the current status.",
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
    a: "Overnight trips include a homestay with meals. Want a hotel instead, or a room on a day trip? Pick a room type under Stays and we add it to your quote.",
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
