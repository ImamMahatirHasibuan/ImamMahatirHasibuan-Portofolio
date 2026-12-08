import { useCallback, useEffect, useState } from "react";
import MinecraftCursor from "./components/MinecraftCursor";
import { LanguageProvider } from "./context/LanguageContext";
import AssetPreviewPage from "./pages/AssetPreviewPage";
import PortfolioPage from "./pages/PortfolioPage";
import "./styles/portfolio.css";

function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => setPathname(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const next = normalizePath(to);
    if (window.location.pathname !== next) {
      window.history.pushState({}, "", next);
    }
    setPathname(next);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const isAssetPreview = import.meta.env.DEV && pathname === "/asset-preview";

  return (
    <LanguageProvider>
      <MinecraftCursor />
      {isAssetPreview ? (
        <AssetPreviewPage onNavigate={navigate} />
      ) : (
        <PortfolioPage onNavigate={navigate} />
      )}
    </LanguageProvider>
  );
}
