import "@/app/globals.css";
import { metadataFor, RootDocument } from "@/lib/site";

export { viewport } from "@/lib/site";
export const metadata = metadataFor("fr");

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="fr">{children}</RootDocument>;
}
