/**
 * The hotels behind the room types in Stays. NOT PUBLISHED: the site doesn't name hotels.
 *
 * Only build-time code may import this file (getStaticProps in pages/index.tsx, through
 * lib/stays.ts), so none of it reaches the browser. Don't import it from a component.
 * The build checks that no hotel name appears in the published site.
 *
 * To change a price, edit the hotel's published rate below; each room type's "from–to" range on
 * the site updates on the next build.
 */
import type { RoomCategoryId } from "./site";

export type StayRoom = {
  name: string;
  /** Which room type on the site this room counts towards. */
  category: RoomCategoryId;
  /** The stay's own published price for this room, per night, including GST. Our price is worked out from it. */
  published: number;
};

export type Stay = {
  id: string;
  name: string;
  kind: string;
  area: string;
  summary: string;
  amenities: string[];
  /** Rooms with known rates. Empty when the hotel hasn't published any. */
  rooms: StayRoom[];
  /** The room types the hotel offers. */
  roomsLine: string;
  /** What to search on Google Maps to find this stay, if the name and area alone aren't enough. */
  mapsQuery?: string;
  /** The stay's exact Google Maps listing, when known. */
  mapsUrl?: string;
};

/**
 * Our margin on top of each stay's published price (0.15 = 15%). Shown prices are rounded up
 * to end in 49 or 99. Change this one number to change every stay price on the site.
 */
export const stayMarkup = 0.15;

/**
 * Stays we book. Published prices checked 14 Dec 2026 from each stay's own site:
 * Valmiki Nagar only, as the owner asked.
 * VTR forest-department rooms from valmikitigerreserve.com/timing-teriff/ (5% GST included);
 * Mahavana from maurya.com/mahavana (taxes extra, so 5% GST is added below);
 * Private hotels from their own sites; where a hotel doesn't say whether GST is included, 5% is
 * added so our "including GST" price still covers it. Hotels with no published rates count
 * towards no range; we book them on request. Hotel Sky Blu is how the hotel spells its name ("Sky Blue" elsewhere).
 * TODO: confirm each rate and your booking arrangement with the stay before launch. The forest
 * department's portal ties each booking to the guest's phone and email; check with the DFO office
 * in Bettiah that you may book for guests.
 */
export const stays: Stay[] = [
  {
    id: "mahavana",
    name: "Mahavana Resort, by The Maurya",
    kind: "Resort",
    area: "Valmiki Nagar, by the Gandak barrage",
    summary:
      "The only full-service hotel at Valmiki Nagar, run by Patna's Hotel Maurya. A short walk to the barrage, 3 km to Triveni.",
    amenities: ["AC", "Pool", "Restaurant", "Wi-Fi", "Power backup"],
    rooms: [
      { name: "Club Room, for two", category: "resort", published: 5775 }, // ₹5,500 + 5% GST, room only
      { name: "Club Room with breakfast, for two", category: "resort", published: 6300 }, // ₹6,000 + 5% GST
      { name: "Club Premiere with breakfast, for two", category: "resort", published: 7350 }, // ₹7,000 + 5% GST
      { name: "Mithila or Svasara Suite with breakfast", category: "suite", published: 11800 }, // ₹10,000 + 18% GST
    ],
    roomsLine: "Club rooms and suites, with meal plans",
  },
  {
    id: "saptashringa",
    name: "Saptashringa Holiday Home",
    kind: "Holiday home",
    area: "Piprakutti, Valmiki Nagar",
    summary: "A new holiday home with Himalaya and pool views, a swimming pool and local Tharu food. They can tie in your safari.",
    amenities: ["Pool", "AC and heating", "Free Wi-Fi", "Local food"],
    rooms: [
      { name: "Luxury room, 2–3 guests", category: "resort", published: 3675 }, // ₹3,500 on the hotel's site, GST not stated, so 5% is added
      { name: "Presidential suite, 2–3 guests", category: "suite", published: 4200 }, // ₹4,000 on the hotel's site, GST not stated, so 5% is added
    ],
    roomsLine: "Luxury rooms and presidential suites",
    mapsUrl: "https://maps.app.goo.gl/EwscaVcJ4pguiCcSA",
  },
  {
    id: "rs-resort",
    name: "R S Resort",
    kind: "Resort",
    area: "Laxmipur, Valmiki Nagar",
    summary: "A resort with a swimming pool, restaurant and café, about 10 minutes' drive from the market.",
    amenities: ["Pool", "AC", "Restaurant", "Parking"],
    rooms: [],
    roomsLine: "VIP, deluxe and super deluxe rooms, and suites",
    mapsUrl: "https://maps.google.com/?cid=18126911680290952184",
  },
  {
    id: "royal-valmiki",
    name: "Royal Valmiki Resort",
    kind: "Resort",
    area: "Near the Power House, Valmiki Nagar",
    summary: "A resort with suite rooms and its own restaurant.",
    amenities: ["Restaurant", "Suite rooms"],
    rooms: [],
    roomsLine: "Suite rooms",
    mapsQuery: "Royal Valmiki Resort, Balmiki Nagar",
  },
  {
    id: "hotel-sky-blu",
    name: "Hotel Sky Blu",
    kind: "Hotel",
    area: "Near the petrol pump, Valmiki Nagar",
    summary: "A town hotel with a restaurant, from dormitory beds to suites.",
    amenities: ["Restaurant", "24x7 desk"],
    rooms: [
      { name: "Dormitory bed", category: "budget", published: 1049 }, // ₹999 on the hotel's site, GST not stated, so 5% is added
      { name: "Deluxe room", category: "ac", published: 2625 }, // ₹2,500 on the hotel's site, GST not stated, so 5% is added
      { name: "Suite", category: "suite", published: 4200 }, // ₹4,000 on the hotel's site, GST not stated, so 5% is added
    ],
    roomsLine: "Dormitory, deluxe rooms and suites",
    mapsQuery: "Hotel Sky Blue, Balmiki Nagar, West Champaran",
  },
  {
    id: "hotel-evergreen",
    name: "Hotel Evergreen",
    kind: "Hotel",
    area: "Main Road, Valmiki Nagar",
    summary: "A friendly guest house on the main road with a restaurant and room service.",
    amenities: ["Restaurant", "Room service", "Parking"],
    rooms: [
      { name: "Non-AC room", category: "budget", published: 1575 }, // ₹1,500 on the hotel's site, GST not stated, so 5% is added
      { name: "Deluxe AC room", category: "ac", published: 2625 }, // ₹2,500 on the hotel's site, GST not stated, so 5% is added
      { name: "Family suite, 2–3 guests", category: "family", published: 3150 }, // ₹3,000 on the hotel's site, GST not stated, so 5% is added
      { name: "Family suite, 4–5 guests", category: "family", published: 3675 }, // ₹3,500 on the hotel's site, GST not stated, so 5% is added
    ],
    roomsLine: "Non-AC and AC rooms, family suites",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ever+Green+Guest+House&query_place_id=ChIJK1KqWNo_lDkRvEf8GvTSQ9Q",
  },
  {
    id: "hotel-purva",
    name: "Hotel Purva",
    kind: "Hotel",
    area: "Main Road, Valmiki Nagar",
    summary: "A hotel on the main road with a restaurant and room service.",
    amenities: ["Restaurant", "Room service"],
    rooms: [],
    roomsLine: "Rooms on request",
    mapsQuery: "Hotel Purva, Balmiki Nagar",
  },
  {
    id: "valmiki-palace",
    name: "Hotel Valmiki Palace",
    kind: "Hotel",
    area: "3rd Chowk, Valmiki Nagar",
    summary: "A budget hotel at the market, with family rooms.",
    amenities: [],
    rooms: [],
    roomsLine: "Budget rooms and a family dormitory",
    mapsQuery: "Hotel Valmiki Palace, Balmiki Nagar",
  },
  {
    id: "prakash-guest-house",
    name: "Prakash Guest House",
    kind: "Guest house",
    area: "Central Valmiki Nagar",
    summary: "A well-reviewed guest house in the middle of town.",
    amenities: [],
    rooms: [],
    roomsLine: "AC and non-AC rooms",
    mapsQuery: "Prakash Guest House, Balmiki Nagar",
  },
  {
    id: "valmiki-vihar",
    name: "Valmiki Vihar",
    kind: "Hotel",
    area: "Valmiki Nagar, by the Gandak",
    summary: "AC rooms a few steps from the river and close to the forest, with tea and snacks included.",
    amenities: ["AC", "Restaurant", "River close by"],
    rooms: [{ name: "AC Deluxe or Premium room", category: "ac", published: 2100 }],
    roomsLine: "AC deluxe and premium rooms",
  },
  {
    id: "jungle-camp",
    name: "VTR Jungle Camp",
    kind: "Forest stay",
    area: "Valmiki Nagar, at the safari start",
    summary:
      "The forest department's camp near the hills and the river, a few minutes from the Valmiki Nagar safari gate. AC suites and huts.",
    amenities: ["Inside the reserve", "Safari gate nearby", "No internet"],
    rooms: [
      { name: "Tent hut", category: "forest", published: 1050 },
      { name: "Bamboo hut or tree hut", category: "forest", published: 1575 },
      { name: "AC suite", category: "forest", published: 2625 },
    ],
    roomsLine: "Tent huts, bamboo and tree huts, AC suites",
  },
];
