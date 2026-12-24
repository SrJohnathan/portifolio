import type { AdaptiveMetadata } from "@adaptive-js/shared";

const ORIGIN = "https://portifolio-johnathan.netlify.app";

const TITLE = "Antonio Johnathan Galdino Boto | Engenheiro de Software Full-Stack";
const DESCRIPTION =
  "Portfolio de Antonio Johnathan Galdino Boto com foco em Rust, Node.js, React, IA aplicada, sistemas distribuidos e arquitetura de produto.";
const SHARE_DESCRIPTION =
  "Backend, full-stack e IA aplicada com foco em performance, arquitetura e sistemas distribuidos.";
const IMAGE = `${ORIGIN}/avatar.jpeg`;

export function buildMetadata(pathname: string): AdaptiveMetadata {
  const canonical = `${ORIGIN}${pathname === "/" ? "" : pathname}`;

  return {
    title: TITLE,
    description: DESCRIPTION,
    canonical,
    url: canonical,
    image: IMAGE,
    siteName: "Portifolio Johnathan",
    locale: "pt_BR",
    type: "website",
    themeColor: "#efe4cf",
    keywords: [
      "Rust",
      "Node.js",
      "React",
      "TypeScript",
      "IA",
      "LLMs",
      "Portfolio",
      "Backend",
      "Full-stack",
    ],
    openGraph: {
      title: TITLE,
      description: SHARE_DESCRIPTION,
      image: IMAGE,
      url: canonical,
      siteName: "Portifolio Johnathan",
      locale: "pt_BR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description:
        "Portfolio com projetos, experiencia e foco em Rust, Node.js, React e IA aplicada.",
      image: IMAGE,
    },
  };
}
