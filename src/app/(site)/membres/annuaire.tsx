"use client";

import { useMemo, useState } from "react";
import { CarteMembre, type MembreAnnuaire } from "@/components/carte-membre";
import { PaginationListe, usePagination } from "@/components/pagination-liste";

const PAR_PAGE = 24;

function normaliser(texte: string) {
  return texte.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function AnnuaireMembres({ membres }: { membres: MembreAnnuaire[] }) {
  const [recherche, setRecherche] = useState("");
  const [specialite, setSpecialite] = useState("");

  const specialites = useMemo(
    () => [...new Set(membres.map((m) => m.specialite))].filter((s) => s && s !== "À compléter").sort(),
    [membres],
  );

  const q = normaliser(recherche.trim());
  const resultats = membres.filter((m) => {
    if (specialite && m.specialite !== specialite) return false;
    if (!q) return true;
    const texte = [m.nom, m.titre, m.organisation, m.specialite]
      .filter(Boolean)
      .join(" ");
    return normaliser(texte).includes(q);
  });
  const { visibles, page, pages, allerA, debut } = usePagination(resultats, PAR_PAGE, `${q}|${specialite}`);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">Rechercher un membre</span>
          <input
            type="search"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Nom, poste, entreprise…"
            className="w-full border-[1.5px] border-encre bg-papier px-4 py-3 placeholder:text-encre/60"
          />
        </label>
        <label>
          <span className="sr-only">Filtrer par spécialité</span>
          <select
            value={specialite}
            onChange={(e) => setSpecialite(e.target.value)}
            className="w-full border-[1.5px] border-encre bg-papier px-4 py-3 sm:w-60"
          >
            <option value="">Toutes les spécialités</option>
            {specialites.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>

      <p ref={debut} tabIndex={-1} className="mt-6 scroll-mt-28 font-bold outline-none" aria-live="polite">
        {resultats.length} membre{resultats.length > 1 ? "s" : ""}
        {pages > 1 && <span className="font-normal"> · page {page} sur {pages}</span>}
      </p>

      {resultats.length === 0 ? (
        <p className="mt-6 border border-dashed border-encre p-8 text-center">
          Aucun membre ne correspond à cette recherche. Essayez un autre nom ou retirez le filtre de
          spécialité.
        </p>
      ) : (
        <ul className="mt-6 grid gap-x-10 gap-y-10 md:grid-cols-2">
          {visibles.map((m) => (
            <li key={m.slug}>
              <CarteMembre membre={m} disposition="ligne" />
            </li>
          ))}
        </ul>
      )}
      <PaginationListe page={page} pages={pages} allerA={allerA} />
    </div>
  );
}
