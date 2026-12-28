import { unstable_cache } from "next/cache";
import { db } from "@/db";
import { listerMembres } from "@/db/requetes/membres";
import { TAGS } from "./tags";

// La fonction d'un membre dépend du bureau en place.
const options = { tags: [TAGS.membres, TAGS.bureau, TAGS.media] };

// Clé datée : changée après un ajout fait directement en base, pour que la liste en cache ne soit pas resservie.
export const getMembres = unstable_cache(() => listerMembres(db), ["membres-2026-12-28"], options);
