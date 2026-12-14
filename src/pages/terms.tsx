import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";

export default function Terms() {
  return (
    <LegalPage title="Terms" description="The terms for booking trips with Visit VTR." path="/terms/" updated="14 Dec 2026">
      <h2>Who we are</h2>
      <p>{site.disclaimer}</p>
      <h2>What we do</h2>
      <p>
        We book rooms at hotels and forest stays, arrange activities and local transport with independent local partners, and
        book safari permits for you on the official VTR website. The stay or operator provides the service itself.
      </p>
      <h2>Quotes and payment</h2>
      <ul>
        <li>Every quote shows the full price including GST, what&rsquo;s included and what isn&rsquo;t.</li>
        <li>A booking is confirmed when you pay the advance stated in your quote and receive our confirmation voucher.</li>
        <li>The balance is due as stated in your quote.</li>
      </ul>
      <h2>Safaris</h2>
      <p>
        We book forest department safari permits on the official VTR website in your name, using the names, ages and photo ID
        details you give us. A slot is confirmed only when the e-ticket is issued, and nobody can guarantee a tiger sighting.
        Safari slots, fees and rules are set by the forest department and can change.
      </p>
      <h2>Rooms</h2>
      <p>
        Room prices on our website include GST and our booking and support. A room is confirmed only when the stay confirms it
        to us and we send you the voucher. Forest department rooms are booked on the official VTR website in a guest&rsquo;s
        name.
      </p>
      <h2>Your responsibilities</h2>
      <ul>
        <li>Carry valid photo ID, and the same ID used for any safari booking.</li>
        <li>Bihar has total prohibition: don&rsquo;t carry, serve or drink alcohol.</li>
        <li>Follow forest rules and the instructions of guides and forest staff.</li>
        <li>Foreign nationals must share passport details so the host can file Form C.</li>
      </ul>
      <h2>Cancellations</h2>
      <p>
        See our <Link href="/cancellation/">cancellation and refund policy</Link>.
      </p>
      <h2>Complaints</h2>
      <p>
        Call our grievance officer, {site.grievance.name}, on{" "}
        {site.grievance.phones.map((p, i) => (
          <span key={p.dial}>
            {i > 0 ? " or " : ""}
            <a href={`tel:${p.dial}`}>{p.display}</a>
          </span>
        ))}
        , or message us on WhatsApp. We acknowledge every complaint within 48 hours and
        aim to resolve it within a month.
      </p>
    </LegalPage>
  );
}
