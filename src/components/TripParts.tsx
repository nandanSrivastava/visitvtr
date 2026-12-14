import { useEffect, useState } from "react";
import type { Trip } from "@/content/site";
import { inr } from "@/lib/format";
import { tripMessage, waLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";
import styles from "./Trips.module.css";

export function Price({ trip }: { trip: Trip }) {
  return trip.pricePerPerson !== null ? (
    <span>
      <span className="figures">{inr(trip.pricePerPerson)}</span> {trip.priceBasis ?? "per person, including GST"}
    </span>
  ) : (
    <span className="price-request">Price on request</span>
  );
}

export function Itinerary({ trip }: { trip: Trip }) {
  return (
    <ol role="list" className={styles.days}>
      {trip.days.map((day) => (
        <li key={day.title}>
          <h4 className={styles.dayTitle}>{day.title}</h4>
          <ul role="list" className={styles.dayItems}>
            {day.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

/**
 * Ties trips to Stays: overnight trips come with a homestay that can be swapped for a room type,
 * and trips without a stay can add one.
 */
function stayNote(trip: Trip): string | null {
  if (trip.includes.some((x) => /^Homestay/.test(x))) return "Prefer a hotel? Swap the homestay for any of our room types.";
  if (trip.excludes.some((x) => /^Stay\b/.test(x))) return "Staying the night? Add a room from our room types.";
  return null;
}

export function Inclusions({ trip }: { trip: Trip }) {
  const note = stayNote(trip);
  return (
    <div className={styles.inclusions}>
      <div>
        <h4 className={styles.listTitle}>Included</h4>
        <ul role="list" className={styles.ticks}>
          {trip.includes.map((x) => (
            <li key={x}>
              <Icon name="check" size={18} />
              {x}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className={styles.listTitle}>Not included</h4>
        <ul role="list" className={styles.dashes}>
          {trip.excludes.map((x) => (
            <li key={x}>
              <Icon name="minus" size={18} />
              {x}
            </li>
          ))}
        </ul>
      </div>
      {note ? (
        <p className={styles.stayNote}>
          {note}{" "}
          <a className="link" href="#stays">
            See rooms and prices
          </a>
        </p>
      ) : null}
    </div>
  );
}

export function QuoteLink({ trip, dark = false }: { trip: Trip; dark?: boolean }) {
  return (
    <a
      className={`btn ${dark ? "" : "btn--dark"}`}
      href={waLink(tripMessage(trip.name, trip.length))}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name="whatsapp" />
      Ask for a quote
    </a>
  );
}

/** Collapsible list of trips. Deep links such as /#trip-pilgrim open that trip. */
export function TripAccordion({ trips }: { trips: Trip[] }) {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.replace("#trip-", "");
      if (trips.some((t) => t.id === id)) setOpen(id);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
    // Runs once: the trip list is static content.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = (id: string) => {
    const next = open === id ? null : id;
    setOpen(next);
    const url = next ? `#trip-${next}` : window.location.pathname;
    window.history.replaceState(null, "", url);
  };

  return (
    <ul role="list" className={styles.accordion}>
      {trips.map((trip) => {
        const isOpen = open === trip.id;
        return (
          <li key={trip.id} id={`trip-${trip.id}`} className={styles.row} data-open={isOpen || undefined}>
            <h3 className={styles.rowHeading}>
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={`trip-panel-${trip.id}`}
                onClick={() => toggle(trip.id)}
              >
                <span className={styles.triggerName}>
                  {trip.name}
                  {trip.featured ? <span className={styles.badge}>Limited dates</span> : null}
                </span>
                <span className={styles.triggerMeta}>
                  <span className={styles.length}>{trip.length}</span>
                  {trip.dates ? `, ${trip.dates.charAt(0).toLowerCase()}${trip.dates.slice(1)}` : ""}
                  {trip.pricePerPerson !== null ? (
                    <span className={styles.triggerPrice}>
                      <span className="figures">{inr(trip.pricePerPerson)}</span>
                      <span className={styles.perPerson}> per person</span>
                    </span>
                  ) : null}
                </span>
                <span className={styles.chevron}>
                  <Icon name="chevron" />
                </span>
              </button>
            </h3>
            <div id={`trip-panel-${trip.id}`} className={styles.panel} inert={!isOpen}>
              <div className={styles.panelInner}>
                <div className={styles.panelGrid}>
                  <div>
                    <p className={styles.pitch}>{trip.pitch}</p>
                    <Itinerary trip={trip} />
                  </div>
                  <div>
                    <Inclusions trip={trip} />
                    <div className={styles.panelFoot}>
                      <Price trip={trip} />
                      <QuoteLink trip={trip} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
