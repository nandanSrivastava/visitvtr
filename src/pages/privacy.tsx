import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy"
      description="What personal information Visit VTR collects, why, and how long we keep it."
      path="/privacy/"
      updated="14 Dec 2026"
    >
      <h2>This website stores nothing</h2>
      <p>
        This site has no accounts, no cookies and no forms that send data to a server. The trip planner only builds a message
        in your browser and opens WhatsApp; nothing is sent until you tap send in WhatsApp yourself.
      </p>
      <h2>What we collect when you message us</h2>
      <ul>
        <li>Your name and phone number, as shown in WhatsApp.</li>
        <li>Your travel dates, number of guests and preferences.</li>
        <li>
          For safari and forest room bookings, each visitor&rsquo;s name, age and photo ID details, because the official booking
          site requires them.
        </li>
        <li>Photo ID or passport details only when a booking needs them (for example, Form C for foreign guests).</li>
      </ul>
      <h2>Why we use it</h2>
      <p>
        Only to plan and confirm your trip, share the details partners need to host you, and support you during the trip. We
        don&rsquo;t sell your information or use it for advertising.
      </p>
      <h2>Who we share it with</h2>
      <p>
        Only the partners serving your booking (your stay, guide or driver). Our partner agreement requires them to keep guest
        details confidential.
      </p>
      <h2>How long we keep it</h2>
      <p>We delete copies of ID documents after your trip. Booking records are kept only as long as tax and accounting rules require.</p>
      <h2>Your choices</h2>
      <p>
        You can ask us to see, correct or delete your information at any time. Message us on WhatsApp or call us
        on{" "}
        {site.phones.map((p, i) => (
          <span key={p.dial}>
            {i === 0 ? "" : i === site.phones.length - 1 ? " or " : ", "}
            <a href={`tel:${p.dial}`}>{p.display}</a>
          </span>
        ))}.
      </p>
    </LegalPage>
  );
}
