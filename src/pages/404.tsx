import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";

export default function NotFound() {
  return (
    <LegalPage title="Page not found" description="This page doesn't exist." path="/404/">
      <p>
        The link may be old or mistyped. Go to the <Link href="/">home page</Link> to plan your trip, or message us on WhatsApp.
      </p>
    </LegalPage>
  );
}
