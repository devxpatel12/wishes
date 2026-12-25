import { Experience } from "@/components/experience";
import { findAvailableAssets } from "@/lib/assets";

export default function Home() {
  return <Experience availableAssets={findAvailableAssets()} />;
}
