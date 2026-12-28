import { describe, expect, it } from "vitest";
import { pagesAffichees } from "./pagination";

describe("pagesAffichees", () => {
  it("montre tout quand il y a peu de pages", () => {
    expect(pagesAffichees(1, 1)).toEqual([1]);
    expect(pagesAffichees(2, 4)).toEqual([1, 2, 3, 4]);
  });

  it("abrège autour de la page courante", () => {
    expect(pagesAffichees(1, 13)).toEqual([1, 2, null, 13]);
    expect(pagesAffichees(7, 13)).toEqual([1, null, 6, 7, 8, null, 13]);
    expect(pagesAffichees(13, 13)).toEqual([1, null, 12, 13]);
  });

  it("ne remplace pas un seul numéro par des points", () => {
    expect(pagesAffichees(4, 13)).toEqual([1, 2, 3, 4, 5, null, 13]);
  });
});
