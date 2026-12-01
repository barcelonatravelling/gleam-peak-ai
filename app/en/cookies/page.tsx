import { permanentRedirect } from "next/navigation";

// The cookie policy now lives as a section of the privacy policy.
export default function Page() {
  permanentRedirect("/en/privacy#cookies");
}
