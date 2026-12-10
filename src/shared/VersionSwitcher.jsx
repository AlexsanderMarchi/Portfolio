import { useEffect, useState } from "react";
import "./versionSwitcher.css";

// Cada versão do portfólio é uma página própria (ver vite.config.js),
// então trocar de versão é uma navegação de verdade, não uma troca de rota.
const VERSIONS = [
  { id: "1.0", href: "/v1/", era: "2023" },
  { id: "2.0", href: "/", era: "hoje" },
];

const TRAVEL_MS = 900;

function VersionSwitcher({ current }) {
  const [target, setTarget] = useState(null);

  // Ao voltar pelo botão "voltar" do navegador a página pode vir do cache (bfcache)
  // ainda com a tela de transição aberta: fecha ela.
  useEffect(() => {
    const reset = (event) => event.persisted && setTarget(null);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  const travel = (event, version) => {
    if (version.id === current) {
      event.preventDefault();
      return;
    }
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    // Ctrl/Cmd+clique abre em outra aba normalmente, sem animação.
    if (reduceMotion || event.metaKey || event.ctrlKey || event.shiftKey)
      return;

    event.preventDefault();
    setTarget(version);
    setTimeout(() => window.location.assign(version.href), TRAVEL_MS);
  };

  return (
    <>
      <nav className="vs-switcher" aria-label="Versão do portfólio">
        <span className="vs-label">versão</span>
        <div className="vs-track" data-current={current}>
          <span className="vs-thumb" aria-hidden="true" />
          {VERSIONS.map((version) => (
            <a
              key={version.id}
              href={version.href}
              className="vs-option"
              aria-current={version.id === current ? "page" : undefined}
              onClick={(event) => travel(event, version)}
            >
              v{version.id}
            </a>
          ))}
        </div>
      </nav>

      {target && (
        <div className="vs-travel" role="status" aria-live="polite">
          <span className="vs-travel-from">v{current}</span>
          <span className="vs-travel-to">v{target.id}</span>
          <span className="vs-travel-era">{target.era}</span>
        </div>
      )}
    </>
  );
}

export default VersionSwitcher;
