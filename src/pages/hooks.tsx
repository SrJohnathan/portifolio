import type { AdaptiveMetadata, AdaptiveMetadataContext } from "@adaptive-js/shared";
import HooksApp from "../components/HooksApp";
import { buildMetadata } from "../seo";

export function generateMetadata({ pathname }: AdaptiveMetadataContext): AdaptiveMetadata {
  return buildMetadata(pathname);
}

export default function HooksPage() {
  return (
    <main className="portfolioShell pageShell">
      <nav className="pageNav">
        <a href="/">Home</a>
        <a href="/compose">Compose UI</a>
        <a href="/hooks">Hooks Demo</a>
        <a href="/jsx-hooks">JSX Client Component</a>
      </nav>
      <HooksApp />
    </main>
  );
}
