'use client';

import { useEffect, useState } from 'react';
import { formatEditorialLongDate } from '../lib/editorial-dates';

// As páginas ficam em cache por até um dia: a data vinda do servidor pode ser a de ontem.
// O navegador a corrige ao abrir a página e quando vira o dia, sempre no horário de Brasília.
export function TopbarDate({ initial }: { initial: string }) {
  const [text, setText] = useState(initial);
  useEffect(() => {
    const update = () => setText(formatEditorialLongDate(new Date()));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);
  return <span className="topbar-date"><span aria-hidden="true">📅 </span>{text}</span>;
}
