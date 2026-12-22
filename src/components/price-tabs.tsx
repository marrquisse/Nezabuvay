'use client';

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';

/* Tabs for the two price lists; both panels are rendered on the server, so the prices are readable without scripts */
export function PriceTabs({ tabs, className, listClass, tabClass }: {
  tabs: { label: string; note: ReactNode; panel: ReactNode }[];
  className?: string; listClass?: string; tabClass?: string;
}) {
  const [active, setActive] = useState(0);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function keys(event: KeyboardEvent<HTMLButtonElement>) {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    const edge = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : -1;
    if (!step && edge < 0) return;
    event.preventDefault();
    const next = edge >= 0 ? edge : (active + step + tabs.length) % tabs.length;
    setActive(next);
    buttons.current[next]?.focus();
  }

  return <div className={className}>
    <div role="tablist" aria-label="Вид прощання" className={listClass} style={{ '--active': active, '--count': tabs.length } as CSSProperties}>
      {tabs.map((tab, index) => <button key={tab.label} ref={node => { buttons.current[index] = node; }} type="button" role="tab" className={tabClass}
        id={id + 'tab' + index} aria-controls={id + 'panel' + index} aria-selected={active === index} tabIndex={active === index ? 0 : -1}
        onClick={() => setActive(index)} onKeyDown={keys}>
        <span>{tab.label}</span><small>{tab.note}</small>
      </button>)}
    </div>
    {tabs.map((tab, index) => <div key={tab.label} role="tabpanel" id={id + 'panel' + index} aria-labelledby={id + 'tab' + index} hidden={active !== index} tabIndex={0}>
      {tab.panel}
    </div>)}
  </div>;
}
