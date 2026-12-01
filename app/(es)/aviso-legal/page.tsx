import { LegalPage } from "@/components/site/LegalPage";
import { pageMetadata } from "@/components/site/seo";

export const metadata = pageMetadata("es", "legalNotice");

export default function Page() {
  return <LegalPage kind="legalNotice" />;
}
