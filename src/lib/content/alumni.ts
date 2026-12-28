import { unstable_cache } from "next/cache";
import { db } from "@/db";
import { listerAlumni } from "@/db/requetes/alumni";
import { TAGS } from "./tags";

// La clé change avec la règle d'affichage : une liste mise en cache avant un déploiement n'est pas resservie.
export const getAlumni = unstable_cache(() => listerAlumni(db), ["alumni-avec-membres"], { tags: [TAGS.alumni] });
