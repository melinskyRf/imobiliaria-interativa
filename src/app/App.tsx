import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SlideNav } from "./components/SlideNav";
import { Slide1Hero } from "./components/slides/Slide1Hero";
import { SlideHomepage } from "./components/slides/SlideHomepage";
import { Slide2Busca } from "./components/slides/Slide2Busca";
import { Slide3WhatsApp } from "./components/slides/Slide3WhatsApp";
import { Slide4Painel } from "./components/slides/Slide4Painel";
import { Slide5Corretores } from "./components/slides/Slide5Corretores";
import { Slide6SEO } from "./components/slides/Slide6SEO";
import { Slide7Investimento } from "./components/slides/Slide7Investimento";
import { Slide8Google } from "./components/slides/Slide8Google";
import { Slide9AreaCliente } from "./components/slides/Slide9AreaCliente";
import { Slide10Extras } from "./components/slides/Slide10Extras";
import { SlideDocumentacao } from "./components/slides/SlideDocumentacao";

const slides = [
  Slide1Hero,        // 01 — Capa
  SlideHomepage,     // 02 — Página inicial
  Slide2Busca,       // 03 — Busca de imóveis
  Slide3WhatsApp,    // 04 — Integração WhatsApp
  Slide9AreaCliente, // 05 — Área do cliente
  Slide4Painel,      // 06 — Painel administrativo
  Slide5Corretores,  // 07 — Portal dos corretores
  Slide6SEO,         // 08 — SEO & Google
  Slide10Extras,     // 09 — Funcionalidades extras
  Slide7Investimento,// 10 — Investimento
  Slide8Google,      // 11 — Primeiras posições
  SlideDocumentacao, // 12 — Documentação
];

const variants = {
  enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0 }),
};

export default function App() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (index: number) => {
      if (index === current) return;
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  const prev = useCallback(() => goTo(Math.max(0, current - 1)), [current, goTo]);
  const next = useCallback(() => goTo(Math.min(slides.length - 1, current + 1)), [current, goTo]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", "PageDown"].includes(e.key)) next();
      if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const CurrentSlide = slides[current];

  return (
    <div
      className="size-full overflow-hidden relative"
      style={{ background: "#0D2B4E", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          <CurrentSlide slideNum={current + 1} total={slides.length} />
        </motion.div>
      </AnimatePresence>
      <SlideNav current={current} total={slides.length} onPrev={prev} onNext={next} onGoTo={goTo} />
    </div>
  );
}
