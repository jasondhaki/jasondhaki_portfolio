import "@/app/globals.css";
import { metadataFor, RootDocument } from "@/lib/site";

export { viewport } from "@/lib/site";
export const metadata = metadataFor("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
