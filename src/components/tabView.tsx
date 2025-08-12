import React, { useEffect, useRef, useState } from "react";


type TabViewProps = {
  id: string;
  title: string;
  content: React.ReactNode;
};

export default function TabView( { tabs }: { tabs: TabViewProps[] }) {
  const [active, setActive] = useState(0);
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tablistRef = useRef<HTMLDivElement | null>(null);

  // Atualiza posição do indicador quando muda a aba ou o tamanho
  useEffect(() => {
    const el = tabRefs.current[active];
    const container = tablistRef.current;
    if (!el || !container) return;
    const left = el.offsetLeft - container.offsetLeft;
    setIndicatorStyle({ left, width: el.offsetWidth });
  }, [active]);

  useEffect(() => {
    const onResize = () => {
      const el = tabRefs.current[active];
      const container = tablistRef.current;
      if (!el || !container) return;
      const left = el.offsetLeft - container.offsetLeft;
      setIndicatorStyle({ left, width: el.offsetWidth });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active]);

  // Keyboard navigation (Left / Right / Home / End)
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      setActive((s) => Math.min(s + 1, tabs.length - 1));
    } else if (e.key === "ArrowLeft") {
      setActive((s) => Math.max(s - 1, 0));
    } else if (e.key === "Home") {
      setActive(0);
    } else if (e.key === "End") {
      setActive(tabs.length - 1);
    }
  };

  return (
    <div className="w-full h-full">
      {/* Tab headers */}
      <div className="relative border-b border-gray-200">
        <div
          ref={tablistRef}
          role="tablist"
          aria-label="Exemplo de tabs"
          className="flex gap-2 px-2"
          onKeyDown={onKeyDown}
        >
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => { tabRefs.current[i] = el }}
              role="tab"
              aria-selected={active === i}
              aria-controls={`panel-${i}`}
              id={`tab-${i}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative z-10 px-4 py-3 rounded-md transition-colors duration-200
                ${
                  active === i
                    ? "text-indigo-700"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
            >
              {t.title}
            </button>
          ))}
        </div>

        {/* Indicador deslizante */}
        <span
          aria-hidden
          style={{ transform: `translateX(${indicatorStyle.left}px)`, width: indicatorStyle.width }}
          className="absolute bottom-0 h-1 bg-indigo-600 rounded transition-all duration-300 ease-in-out"
        />
      </div>

      {/* Conteúdo das tabs (slider) */}
      <div className="relative overflow-hidden">
        <div
          className="flex h-full w-[200%] transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${active * 50}%)` }}
        >
          {tabs.map((t, i) => (
            <section
              key={t.id}
              id={`panel-${i}`}
              role="tabpanel"
              aria-labelledby={`tab-${i}`}
              className="w-1/2 h-full flex-shrink-0"
            >
              {/* Use opacity transition para um leve fade quando a aba vira ativa */}
              <div
                className={`h-full w-full transition-opacity duration-300 ease-in-out p-4 ${
                  active === i ? "opacity-100" : "opacity-60"
                }`}
              >
                {t.content}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Pequeno footer com instrução */}
      <div className="px-4 py-3 text-xs text-gray-500">Use as setas ← → para navegar pelas tabs.</div>
    </div>
  );
}
