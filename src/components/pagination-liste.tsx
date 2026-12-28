"use client";

import { useRef, useState } from "react";
import { pagesAffichees } from "@/lib/pagination";

const BOUTON =
  "inline-flex min-h-11 min-w-11 items-center justify-center border-[1.5px] border-encre px-3 font-bold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-moutarde";

// Découpe une liste déjà filtrée. `cle` décrit les filtres : dès qu'elle change, on revient à la page 1.
export function usePagination<T>(elements: T[], parPage: number, cle: string) {
  const [choix, setChoix] = useState({ cle, page: 1 });
  const debut = useRef<HTMLParagraphElement>(null);
  const pages = Math.max(1, Math.ceil(elements.length / parPage));
  const page = choix.cle === cle ? Math.min(choix.page, pages) : 1;

  const allerA = (n: number) => {
    setChoix({ cle, page: n });
    // Retour en haut de la liste, focus compris pour le clavier et les lecteurs d'écran.
    debut.current?.focus({ preventScroll: true });
    debut.current?.scrollIntoView({ block: "start" });
  };

  return { visibles: elements.slice((page - 1) * parPage, page * parPage), page, pages, allerA, debut };
}

export function PaginationListe({ page, pages, allerA }: { page: number; pages: number; allerA: (n: number) => void }) {
  if (pages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2">
      <button type="button" disabled={page === 1} onClick={() => allerA(page - 1)} className={`${BOUTON} disabled:opacity-40`}>
        <span aria-hidden>←</span>
        <span className="sr-only sm:not-sr-only sm:ml-2">Précédent</span>
      </button>
      {pagesAffichees(page, pages).map((n, i) =>
        n === null ? (
          <span key={`saut-${i}`} aria-hidden className="px-1">
            …
          </span>
        ) : (
          <button
            key={n}
            type="button"
            aria-label={`Page ${n}`}
            aria-current={n === page ? "page" : undefined}
            onClick={() => allerA(n)}
            className={`${BOUTON} ${n === page ? "bg-encre text-papier" : "hover:bg-sable"}`}
          >
            {n}
          </button>
        ),
      )}
      <button type="button" disabled={page === pages} onClick={() => allerA(page + 1)} className={`${BOUTON} disabled:opacity-40`}>
        <span className="sr-only sm:not-sr-only sm:mr-2">Suivant</span>
        <span aria-hidden>→</span>
      </button>
    </nav>
  );
}
