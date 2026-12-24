"hydrate";

import { createContext, init, signal, useContext } from "@adaptive-js/web";
import { subscribe } from "../actions";

const CounterContext = createContext({ label: "Adaptive hooks demo" });

function ContextBadge() {
  const ctx = useContext(CounterContext);
  return <p className="hookMirror">{() => `Context value: ${ctx.label}`}</p>;
}

export default function HooksApp() {
  const [count, setCount] = signal(0);
  const [status, setStatus] = signal("booting");
  const [email, setEmail] = signal("hello@adaptive.dev");
  const [serverMessage, setServerMessage] = signal("No server action called yet.");
  const [selectedFile, setSelectedFile] = signal<File | null>(null);

  init(() => {
    setStatus("mounted");
    return () => {
      setStatus("disposed");
    };
  });

  async function callSubscribe() {
    try {
      const result = await subscribe({ email: email(), attachment: selectedFile() });
      setServerMessage(result.message);
    } catch (error) {
      setServerMessage(error instanceof Error ? error.message : "Server action failed.");
    }
  }

  return (
    <CounterContext.Provider value={{ label: "shared through createContext()" }}>
      <section className="hookShowcase">
        <div className="hookShowcaseTop">
          <div>
            <p className="sectionTag">Hooks Demo</p>
            <h1 className="hookTitle">signal, useContext and init in the browser.</h1>
            <p className="hookIntro">
              Esta tela exercita o runtime reativo do AdaptiveJS: estado local com{" "}
              <code>signal</code>, contexto com <code>createContext</code>/<code>useContext</code>,
              ciclo de vida com <code>init</code> e uma Server Action com envio de arquivo.
            </p>
          </div>

          <div className="hookMetaPanel">
            <ContextBadge />
            <div className="hookStatus">
              <span className="hookStatusLabel">Status do init</span>
              <strong>{() => status()}</strong>
              <small>{() => `Server action: ${serverMessage()}`}</small>
              <small>{() => `Selected file: ${selectedFile()?.name ?? "none"}`}</small>
            </div>
          </div>
        </div>

        <div className="hookComposer">
          <label className="hookFieldLabel" htmlFor="hooks-email">
            Email
          </label>
          <input
            id="hooks-email"
            className="hookInput"
            value={() => email()}
            onInput={(event) => setEmail(event.currentTarget.value)}
            placeholder="email@example.com"
          />

          <label className="hookFieldLabel hookFieldSpaced" htmlFor="hooks-file">
            Attachment
          </label>
          <input
            id="hooks-file"
            className="hookInput"
            type="file"
            onChange={(event) => setSelectedFile(event.currentTarget.files?.[0] ?? null)}
          />

          <button type="button" className="hookButton hookActionButton" onClick={callSubscribe}>
            Call server action
          </button>
        </div>

        <div className="hookGrid">
          <article className="hookCard">
            <p className="hookCardEyebrow">Reactive state</p>
            <h3>Counter</h3>
            <div className="hookMetricRow">
              <strong className="hookMetricValue">{() => count()}</strong>
              <span className="hookMetricLabel">updates</span>
            </div>
            <button
              type="button"
              className="hookButton"
              onClick={() => setCount((value) => value + 1)}
            >
              Increment
            </button>
          </article>

          <article className="hookCard">
            <p className="hookCardEyebrow">What this checks</p>
            <h3>Runtime checks</h3>
            <p className="hookCardText">State updates</p>
            <p className="hookCardText">Context propagation</p>
            <p className="hookCardText">Lifecycle execution</p>
            <p className="hookCardText">Server action with multipart payload</p>
          </article>
        </div>
      </section>
    </CounterContext.Provider>
  );
}
