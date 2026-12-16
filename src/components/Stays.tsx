import { houseRulesLine } from "@/content/site";
import { inr } from "@/lib/format";
import type { RoomRange } from "@/lib/stays";
import { roomMessage, waLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";
import styles from "./Stays.module.css";

const askStays = "Hi Visit VTR, please suggest a room for my trip.\nDates: \nPeople: \nBudget per night: ";

/** "₹1,249 – ₹1,849", or one price when the range is a single rate. */
function priceRange(min: number, max: number) {
  return min === max ? inr(min) : `${inr(min)} – ${inr(max)}`;
}

/** Room types and price ranges only. Hotel names stay private; we pick the hotel for the guest. */
export function Stays({ ranges }: { ranges: RoomRange[] }) {
  return (
    <section id="stays" className="section" aria-labelledby="stays-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="stays-title" className="section-title">
            Rooms we book for you
          </h2>
          <p className="section-lede">
            Our two-day package already includes a stay. For a different kind of room, or a room on a day visit, pick a
            type below. We find one that&rsquo;s free for your dates and confirm it before you pay. Prices are per night,
            including GST.
          </p>
        </div>

        <ul role="list" className={styles.list}>
          {ranges.map((r) => (
            <li key={r.id} className={styles.row}>
              <div>
                <h3 className={styles.name}>{r.name}</h3>
                <p className={styles.text}>{r.text}</p>
              </div>
              <div className={styles.side}>
                {r.min !== null && r.max !== null ? (
                  <p className={`${styles.price} figures`}>{priceRange(r.min, r.max)}</p>
                ) : (
                  <p className={styles.onRequest}>Price on request</p>
                )}
                <a className={styles.book} href={waLink(roomMessage(r.name))} target="_blank" rel="noopener noreferrer">
                  Book
                  <span className="visually-hidden"> {r.name}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.foot}>
          <a className="btn btn--dark" href={waLink(askStays)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />
            Help me choose a room
          </a>
          <p className={styles.note}>{houseRulesLine}</p>
        </div>
      </div>
    </section>
  );
}
