import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import logoIcon from "@/assets/branding/kvantcode-icon-512.png";
import "@/panel.css";

type PanelTheme = "light" | "dark";
const ThemeContext = createContext<{ theme: PanelTheme; toggle: () => void }>({ theme: "light", toggle: () => {} });

export function PanelAppearance({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<PanelTheme>(() => {
    try { return typeof window !== "undefined" && localStorage.getItem("kvant-panel-theme") === "dark" ? "dark" : "light"; }
    catch { return "light"; }
  });
  useEffect(() => { try { localStorage.setItem("kvant-panel-theme", theme); } catch { /* La preferencia es opcional. */ } }, [theme]);
  return <ThemeContext.Provider value={{ theme, toggle: () => setTheme(current => current === "light" ? "dark" : "light") }}>
    <div className={"panel-workspace" + (theme === "dark" ? " dark" : "")} data-theme={theme}>{children}</div>
  </ThemeContext.Provider>;
}

export function PanelThemeToggle() {
  const { theme, toggle } = useContext(ThemeContext);
  const Icon = theme === "light" ? Moon : Sun;
  return <button type="button" className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-muted-foreground hover:border-accent hover:text-accent"
    onClick={toggle} aria-label={theme === "light" ? "Cambiar a tema oscuro" : "Cambiar a tema claro"}>
    <Icon size={16} aria-hidden="true" />{theme === "light" ? "Tema oscuro" : "Tema claro"}
  </button>;
}

export function PanelBrand({ reseller = false, subtitle }: { reseller?: boolean; subtitle?: string }) {
  return <div className="flex items-center gap-3">
    <span className="panel-brand-icon"><img src={logoIcon} alt="" className="h-9 w-9 object-contain" /></span>
    <div><span className="block text-xl font-semibold tracking-tight">kvant<span className="text-accent">code</span></span>
      <span className="block text-xs text-muted-foreground">{subtitle ?? (reseller ? "Portal de revendedores" : "Espacio de trabajo")}</span>
    </div>
  </div>;
}

