import { asc, desc } from "drizzle-orm";
import { alumni } from "@/db/schema";
import type { Db } from "@/db/types";
import type { Alumni } from "@/lib/content/types";

// Un membre reste un alumni : ceux qui ont une fiche membre (bureau compris) figurent aussi sur cette liste.
export async function listerAlumni(db: Db): Promise<Alumni[]> {
  const lignes = await db
    .select()
    .from(alumni)
    .orderBy(desc(alumni.promotion), asc(alumni.nom), asc(alumni.prenom));
  return lignes.map((l) => ({
    numero: l.numero,
    nom: `${l.prenom} ${l.nom}`,
    promotion: l.promotion,
    promotionOrdre: l.promotionOrdre,
    structure: l.structure ?? undefined,
    poste: l.poste ?? undefined,
    domaines: l.domaines,
    decede: l.decede,
  }));
}
