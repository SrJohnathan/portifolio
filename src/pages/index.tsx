import type { AdaptiveMetadata, AdaptiveMetadataContext } from "@adaptive-js/shared";
import PortfolioApp from "../components/PortfolioApp";
import { buildMetadata } from "../seo";

export function generateMetadata({ pathname }: AdaptiveMetadataContext): AdaptiveMetadata {
  return buildMetadata(pathname);
}

export default function HomePage() {
  return <PortfolioApp />;
}
