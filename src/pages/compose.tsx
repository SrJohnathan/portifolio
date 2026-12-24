import type { AdaptiveMetadata, AdaptiveMetadataContext } from "@adaptive-js/shared";
import { buildMetadata } from "../seo";

export function generateMetadata({ pathname }: AdaptiveMetadataContext): AdaptiveMetadata {
  return buildMetadata(pathname);
}

export default function ComposePage() {
  return (
    <main className="portfolioShell pageShell">
      <nav className="pageNav">
        <a href="/">Home</a>
        <a href="/compose">Compose UI</a>
        <a href="/hooks">Hooks Demo</a>
        <a href="/jsx-hooks">JSX Client Component</a>
      </nav>

      <section className="hookShowcase">
        <p className="sectionTag">Declarative authoring</p>
        <h1 className="hookTitle">This page is built with JSX and the AdaptiveJS runtime.</h1>
        <p className="hookIntro">
          The legacy compose API was replaced by JSX components, signals and server actions in the
          new AdaptiveJS. This form is rendered on the server and styled with the same portfolio
          design system.
        </p>

        <div className="hookComposer">
          <form className="composeForm">
            <div>
              <label className="hookFieldLabel" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                className="hookInput"
                placeholder="Adaptive builder"
              />
            </div>
            <button type="submit" className="hookButton">
              Compose Submit
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
