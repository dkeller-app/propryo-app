/**
 * core/edl-garage-model.js — modèle d'état des lieux RÉDUIT pour un emplacement de droit
 * commun (garage / parking / box / local de stockage). Lot 2 du chantier bail garage.
 * CDC : docs/CDC-EDL-GARAGE.md.
 *
 * Module PUR (ni DOM ni DB). Il répond à « quels éléments constater ? » pour un EDL garage.
 * « Murs » (27/12) : l'article 9 du contrat dit que l'état des lieux porte sur « le sol, les murs, la porte et la serrure ».
 * La liste est la LISTE VALIDÉE par Didier, IDENTIQUE pour toutes les natures : l'utilisateur
 * ajoute (« + Élément ») ou retire (🗑) ce qui ne s'applique pas (moteur EDL existant).
 * « Clé et bip » n'y figure PAS : c'est l'étape « Moyens d'accès » qui les gère.
 */

/** Éléments du constat EDL garage — liste unique, ordre validé. */
export const EDL_GARAGE_ELEMENTS = Object.freeze([
  'Porte', 'Serrure', 'Huisserie', 'Sol', 'Murs', 'Plafond', 'Toiture', 'Éclairage', 'Prise électrique'
]);

/** Libellé du bloc EDL selon la nature (place/box/garage/stockage). Défaut : Box. */
export function garageEdlLabel(nature) {
  switch (nature) {
    case 'place':    return 'Place de stationnement';
    case 'garage':   return 'Garage';
    case 'stockage': return 'Local de stockage';
    case 'box':
    default:         return 'Box';
  }
}

/** Version des textes d'un EDL garage. Un EDL signé avant eux (sans version) garde les siens. */
export const EDL_GARAGE_TEXTES_V = 2;
/** Référence légale : la loi de 1989 et son décret ne visent que le logement. */
export const EDL_GARAGE_LEGAL = 'Location de droit commun — Code civil, art. 1730 et 1731';
/** Moyens d'accès proposés (pas de boîte aux lettres ni de parties communes d'habitation). */
export const EDL_GARAGE_CLES = Object.freeze(['Clés', 'Badge / télécommande']);

const PROBANT = "Les cosignataires conviennent du caractère probant et indiscutable des signatures recueillies par procédé informatique sécurisé au contradictoire des parties.";
/** Cadre d'engagement (écran + PDF) : ni chauffage, ni sanitaires, ni décret logement. */
export function garageEdlEngagement(isSortie) {
  return isSortie
    ? { titre: "Accord des parties sur l'état des lieux de sortie :",
      txt1: "Le présent état des lieux de sortie, établi contradictoirement, décrit l'état du bien loué au départ du locataire. Les parties reconnaissent les écarts constatés par rapport à l'état des lieux d'entrée. Ce qui a péri ou a été dégradé par vétusté ou force majeure n'est pas retenu (art. 1730 du Code civil).",
      txt2: PROBANT + " Le présent état des lieux de sortie est comparé à l'état des lieux d'entrée et fait partie intégrante du dossier de location dont il ne peut être dissocié. Aucun montant, ni retenue ou restitution de dépôt de garantie, ne figure dans le présent document." }
    : { titre: 'Engagement du ou des locataires :',
      txt1: "Le bien loué est rendu dans l'état décrit au présent état des lieux, excepté ce qui a péri ou a été dégradé par vétusté ou force majeure (art. 1730 du Code civil).",
      txt2: PROBANT + " Le présent état des lieux, établi contradictoirement entre les parties qui le reconnaissent exact, fait partie intégrante du contrat de location dont il ne peut être dissocié. Il sert de référence lors du départ du locataire." };
}

/** Un élément EDL vierge — MÊME forme que le moteur (entrée + sortie), cf edlAddElem. */
function blankElement(nom) {
  return { nom, etatE: '', obsE: '', photosE: [], etatS: '', obsS: '', photosS: [] };
}

/**
 * Construit les « pièces » d'un EDL garage : UN seul bloc, dont les éléments sont la liste
 * validée. Forme = celle attendue par `_edlP` (rendu/persistance inchangés).
 * @param {string} nature  place | box | garage | stockage
 * @returns {Array<{nom:string, elements:Array<object>}>}
 */
export function buildGarageEdlPieces(nature) {
  return [{
    nom: garageEdlLabel(nature),
    elements: EDL_GARAGE_ELEMENTS.map(blankElement)
  }];
}
