import type { AdaptiveMetadata, AdaptiveMetadataContext } from "@adaptive-js/shared";
import JsxHooksApp from "../components/JsxHooksApp";
import { buildMetadata } from "../seo";

export function generateMetadata({ pathname }: AdaptiveMetadataContext): AdaptiveMetadata {
  return buildMetadata(pathname);
}

export default function JsxHooksPage() {
  return (
    <main className="portfolioShell pageShell">
      <nav className="pageNav">
        <a href="/">Home</a>
        <a href="/compose">Compose UI</a>
        <a href="/hooks">Hooks Demo</a>
        <a href="/jsx-hooks">JSX Client Component</a>
      </nav>
      <JsxHooksApp />
    </main>
  );
}
