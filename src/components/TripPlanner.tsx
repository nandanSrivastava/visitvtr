import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { budgets, interests, pickupPoints, roomCategories, site } from "@/content/site";
import { formatInputDate } from "@/lib/format";
import { cleanText, makeRef, waLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";
import styles from "./TripPlanner.module.css";

type Errors = Partial<Record<"arrival" | "departure" | "adults", string>>;
type Sent = { ref: string; url: string; message: string };

/** Where they'd like to sleep, matching the room types in Stays. */
const stayOptions = ["Homestay (as in our trips)", ...roomCategories.map((c) => c.name), "No room needed", "Not sure yet"];

const nextSteps = [
  "WhatsApp opens with your trip details filled in. Tap send.",
  "We reply within 15 minutes, 7am to 10pm, after checking availability with our partners.",
  "You get a quote with the full price, what's included and the cancellation terms.",
  "Pay a 30–50% advance by UPI or a card link, and we send your confirmation voucher.",
];

function todayISO(): string {
  const d = new Date();
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

const noopSubscribe = () => () => {};

function nightsBetween(a: string, b: string): number {
  const ms = Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`);
  return Math.round(ms / 86400000);
}

function Stepper(props: {
  id: string;
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
  error?: string;
}) {
  const { id, label, hint, value, min, max, onChange, error } = props;
  const clamp = (n: number) => Math.min(max, Math.max(min, Number.isFinite(n) ? n : min));
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <div className={styles.stepper} data-invalid={error ? true : undefined}>
        <button type="button" onClick={() => onChange(clamp(value - 1))} disabled={value <= min} aria-label={`Fewer ${label.toLowerCase()}`}>
          <Icon name="minus" size={20} />
        </button>
        <input
          id={id}
          name={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(clamp(parseInt(e.target.value, 10)))}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className="figures"
        />
        <button type="button" onClick={() => onChange(clamp(value + 1))} disabled={value >= max} aria-label={`More ${label.toLowerCase()}`}>
          <Icon name="plus" size={20} />
        </button>
      </div>
      {hint ? (
        <p id={`${id}-hint`} className={styles.hint}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TripPlanner() {
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  // Empty on the server, today's date in the browser: the static HTML and first render still match.
  const today = useSyncExternalStore(noopSubscribe, todayISO, () => "");
  const [arrival, setArrival] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Sent | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (sent) doneRef.current?.focus();
  }, [sent]);

  function validate(data: FormData): Errors {
    const e: Errors = {};
    const a = String(data.get("arrival") ?? "");
    const d = String(data.get("departure") ?? "");
    const now = todayISO();
    if (!a) e.arrival = "Choose the day you arrive.";
    else if (a < now) e.arrival = "Arrival can't be in the past. Choose today or a later date.";
    if (!d) e.departure = "Choose the day you leave.";
    else if (a && d < a) e.departure = "Departure must be on or after your arrival date.";
    if (adults < 1) e.adults = "Add at least 1 adult.";
    return e;
  }

  function buildMessage(data: FormData, ref: string): string {
    const a = String(data.get("arrival"));
    const d = String(data.get("departure"));
    const nights = nightsBetween(a, d);
    const picked = data.getAll("interests").map(String).filter((x) => interests.includes(x));
    const budget = String(data.get("budget") ?? "");
    const pickup = String(data.get("pickup") ?? "");
    const stay = String(data.get("stay") ?? "");
    const name = cleanText(String(data.get("name") ?? "").trim(), 60);
    const notes = cleanText(String(data.get("notes") ?? "").trim(), 400);
    const people = [`${adults} adult${adults === 1 ? "" : "s"}`, children ? `${children} child${children === 1 ? "" : "ren"}` : ""]
      .filter(Boolean)
      .join(", ");

    const lines = [
      `Hi ${site.name}, I'd like to plan a trip.`,
      `Ref: ${ref}`,
      `Dates: ${formatInputDate(a)} to ${formatInputDate(d)} (${nights === 0 ? "day trip" : `${nights} night${nights === 1 ? "" : "s"}`})`,
      `People: ${people}`,
      stayOptions.includes(stay) ? `Stay: ${stay}` : "",
      budgets.includes(budget) ? `Budget per person: ${budget}` : "",
      picked.length ? `Interested in: ${picked.join(", ")}` : "",
      pickupPoints.includes(pickup) ? `Pickup: ${pickup}` : "",
      name ? `Name: ${name}` : "",
      notes ? `Notes: ${notes}` : "",
    ];
    return lines.filter(Boolean).join("\n");
  }

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    const first = (["arrival", "departure", "adults"] as const).find((k) => found[k]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const ref = makeRef();
    const message = buildMessage(data, ref);
    const url = waLink(message);
    window.open(url, "_blank", "noopener,noreferrer");
    setCopied(false);
    setSent({ ref, url, message });
  }

  function editDetails() {
    setSent(null);
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[name="arrival"]')?.focus());
  }

  async function copyMessage() {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(sent.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const err = (k: keyof Errors) => (errors[k] ? `${uid}-${k}-error` : undefined);

  return (
    <section id="plan" className={`section ${styles.section}`} aria-labelledby="plan-title">
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.intro}>
          <h2 id="plan-title" className="section-title">
            Plan your trip in a minute
          </h2>
          <p className="section-lede">
            Fill in what you know. WhatsApp opens with your trip details ready, so you don&rsquo;t have to type it all out.
          </p>
        </div>

        <div className={styles.card}>
          {sent ? (
            <div ref={doneRef} tabIndex={-1} className={styles.done} role="status" aria-live="polite">
              <span className={styles.doneIcon} aria-hidden="true">
                <Icon name="check" size={28} />
              </span>
              <h3 className={styles.doneTitle}>Your trip details are ready in WhatsApp</h3>
              <p>
                Tap send in WhatsApp to reach us. Your reference is{" "}
                <strong className={styles.ref} translate="no">
                  {sent.ref}
                </strong>
                ; mention it if you call.
              </p>
              <div className={styles.doneActions}>
                <a className="btn" href={sent.url} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" />
                  Open WhatsApp again
                </a>
                <button type="button" className="btn btn--ghost" onClick={copyMessage}>
                  <Icon name="copy" />
                  {copied ? "Message copied" : "Copy message"}
                </button>
              </div>
              <button type="button" className={styles.edit} onClick={editDetails}>
                Change trip details
              </button>
            </div>
          ) : null}
          {/* Stays mounted while the confirmation shows, so "Change trip details" keeps what they typed. */}
          <form
            ref={formRef}
            className={styles.form}
            onSubmit={onSubmit}
            noValidate
            aria-describedby={`${uid}-privacy`}
            hidden={sent !== null}
          >
            <div className={`${styles.row2} ${styles.pair} ${styles.dates}`}>
              <div className={styles.field}>
                <label htmlFor={`${uid}-arrival`} className={styles.label}>
                  Arriving
                </label>
                <input
                  id={`${uid}-arrival`}
                  name="arrival"
                  type="date"
                  min={today || undefined}
                  required
                  autoComplete="off"
                  onChange={(e) => setArrival(e.target.value)}
                  aria-invalid={errors.arrival ? true : undefined}
                  aria-describedby={err("arrival")}
                  className={styles.input}
                />
                {errors.arrival ? (
                  <p id={`${uid}-arrival-error`} className={styles.error}>
                    {errors.arrival}
                  </p>
                ) : null}
              </div>
              <div className={styles.field}>
                <label htmlFor={`${uid}-departure`} className={styles.label}>
                  Leaving
                </label>
                <input
                  id={`${uid}-departure`}
                  name="departure"
                  type="date"
                  min={arrival || today || undefined}
                  required
                  autoComplete="off"
                  aria-invalid={errors.departure ? true : undefined}
                  aria-describedby={err("departure")}
                  className={styles.input}
                />
                {errors.departure ? (
                  <p id={`${uid}-departure-error`} className={styles.error}>
                    {errors.departure}
                  </p>
                ) : null}
              </div>
            </div>

            <div className={`${styles.row2} ${styles.pair}`}>
              <Stepper id="adults" label="Adults" value={adults} min={1} max={30} onChange={setAdults} error={errors.adults} />
              <Stepper
                id="children"
                label="Children"
                hint="Children above 5 count as adults in safari jeeps."
                value={children}
                min={0}
                max={20}
                onChange={setChildren}
              />
            </div>

            <fieldset className={styles.fieldset}>
              <legend className={styles.label}>What interests you?</legend>
              <div className={styles.chips}>
                {interests.map((x) => (
                  <label key={x} className={styles.chip}>
                    <input type="checkbox" name="interests" value={x} />
                    <span>
                      <Icon name="check" size={16} />
                      {x}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <details className={styles.more}>
              <summary>Add stay, budget, pickup point and notes (optional)</summary>
              <div className={styles.moreBody}>
                <div className={styles.field}>
                  <label htmlFor={`${uid}-stay`} className={styles.label}>
                    Where would you like to stay?
                  </label>
                  <select id={`${uid}-stay`} name="stay" className={styles.input} defaultValue="">
                    <option value="" disabled>
                      Choose a kind of stay
                    </option>
                    {stayOptions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label htmlFor={`${uid}-budget`} className={styles.label}>
                      Budget per person
                    </label>
                    <select id={`${uid}-budget`} name="budget" className={styles.input} defaultValue="">
                      <option value="" disabled>
                        Choose a range
                      </option>
                      {budgets.map((b) => (
                        <option key={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label htmlFor={`${uid}-pickup`} className={styles.label}>
                      Pickup point
                    </label>
                    <select id={`${uid}-pickup`} name="pickup" className={styles.input} defaultValue="">
                      <option value="" disabled>
                        Choose a pickup point
                      </option>
                      {pickupPoints.map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor={`${uid}-name`} className={styles.label}>
                    Your name <span className={styles.optional}>(optional)</span>
                  </label>
                  <input
                    id={`${uid}-name`}
                    name="name"
                    type="text"
                    autoComplete="given-name"
                    maxLength={60}
                    placeholder="e.g. Asha…"
                    className={styles.input}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor={`${uid}-notes`} className={styles.label}>
                    Anything else? <span className={styles.optional}>(optional)</span>
                  </label>
                  <textarea
                    id={`${uid}-notes`}
                    name="notes"
                    rows={3}
                    maxLength={400}
                    autoComplete="off"
                    placeholder="Celebrating a birthday, travelling with grandparents, vegetarian meals…"
                    className={styles.input}
                  />
                </div>
              </div>
            </details>

            <div className={styles.submitRow}>
              <button type="submit" className="btn">
                <Icon name="whatsapp" />
                Send on WhatsApp
              </button>
              <p id={`${uid}-privacy`} className={styles.privacy}>
                This opens WhatsApp with your message. Nothing is stored on this website, and nothing is sent until you
                tap send.
              </p>
            </div>
          </form>
        </div>

        {/* After the form on phones, so the form is the first thing under the heading. */}
        <div className={styles.nextBlock}>
          <h3 className={styles.nextTitle}>What happens next</h3>
          <ol role="list" className={styles.next}>
            {nextSteps.map((s, i) => (
              <li key={s}>
                <span className={styles.nextNo} aria-hidden="true">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
