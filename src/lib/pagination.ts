// Numéros à proposer : première, dernière et voisines de la page courante ; null marque un saut (« … »).
export function pagesAffichees(page: number, total: number): (number | null)[] {
  const pages: (number | null)[] = [];
  let precedente = 0;
  for (let n = 1; n <= total; n++) {
    if (n !== 1 && n !== total && Math.abs(n - page) > 1) continue;
    // Un seul numéro manquant : on l'affiche plutôt que « … ».
    if (n - precedente === 2) pages.push(n - 1);
    else if (n - precedente > 2) pages.push(null);
    pages.push(n);
    precedente = n;
  }
  return pages;
}
