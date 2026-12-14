import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";

export default function Cancellation() {
  return (
    <LegalPage
      title="Cancellation and refunds"
      description="How cancellations and refunds work for trips booked with Visit VTR."
      path="/cancellation/"
      updated="14 Dec 2026"
    >
      <p>This policy covers stays, activities and transport you book through us. Your quote repeats these terms before you pay.</p>
      <h2>If you cancel</h2>
      <ul>
        <li>More than 7 days before arrival: full refund, minus payment-gateway fees.</li>
        <li>3 to 7 days before arrival: 50% refund.</li>
        <li>Less than 3 days before arrival, or a no-show: no refund.</li>
      </ul>
      <h2>If the forest, a safari or the weather stops your trip</h2>
      <p>
        If the reserve closes, a safari is cancelled or the weather makes part of your trip impossible, you get a full refund or
        a free date change for the parts affected.
      </p>
      <h2>Safari tickets</h2>
      <p>
        We book safari permits on the official VTR website in your name, so their refunds follow the forest department&rsquo;s
        rules, not ours. Whatever the forest department refunds, we pass on to you.
      </p>
      <h2>Rooms</h2>
      <p>
        Room refunds follow each stay&rsquo;s own cancellation rules, which we tell you in your quote. Whatever the stay
        refunds, we pass on to you.
      </p>
      <h2>How refunds are paid</h2>
      <p>We refund to the account you paid from, by UPI or bank transfer.</p>
      <h2>Questions</h2>
      <p>
        Message us on WhatsApp or call our grievance officer, {site.grievance.name}, on{" "}
        {site.grievance.phones.map((p, i) => (
          <span key={p.dial}>
            {i > 0 ? " or " : ""}
            <a href={`tel:${p.dial}`}>{p.display}</a>
          </span>
        ))}.
      </p>
    </LegalPage>
  );
}
