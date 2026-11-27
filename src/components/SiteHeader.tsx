import { useEffect, useRef, useState } from "react";
import { SoundButton } from "./SoundButton";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <header className="site-header" ref={header}>
      <a className="skip" href="#plantas">Ir para os ambientes</a>
      <a className="signature" href="#topo" onClick={() => setOpen(false)} aria-label="Palais Tower, início">
        <img src="/brand/assinatura.webp" alt="" />
        <span>Palais</span>
      </a>
      <button type="button" className="menu-toggle" ref={toggle} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>Menu <span aria-hidden="true">{open ? "−" : "+"}</span></button>
      <nav id="main-nav" data-open={open} aria-label="Menu principal" onClick={() => setOpen(false)}>
        <a href="#plantas">Ambientes</a>
        <a href="#localizacao">Localização</a>
        <a href="#pedido">Apresentação</a>
      </nav>
      <SoundButton />
    </header>
  );
}
