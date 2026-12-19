// Credits for photos from Wikimedia Commons (free licences: CC BY, CC BY-SA, CC0 or public domain).
// CC BY / CC BY-SA require crediting the author and licence: shown under the photo on place pages
// and on /photo-credits. Keep this list in step with public/images/commons/.

export interface PhotoCredit {
  title: string;
  author: string;
  licence: string;
  licenceUrl: string | null;
  source: string;
  /** Shown with the credit, e.g. when the photo is illustrative and not taken at the place itself. */
  note?: string;
}

export const photoCredits: Record<string, PhotoCredit> = {
  "/images/commons/dambulla-cave-temple.jpg": {
    "title": "Dambulla Cave 1",
    "author": "Philip Nalangan",
    "licence": "CC BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Dambulla_Cave_1.jpg"
  },
  "/images/commons/polonnaruwa.jpg": {
    "title": "Polonnaruwa 01",
    "author": "Bernard Gagnon",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Polonnaruwa_01.jpg"
  },
  "/images/commons/anuradhapura.jpg": {
    "title": "Ruwanwelisaya Stupa Anuradhapura 2017-10-15 (1)",
    "author": "Z thomas",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Ruwanwelisaya_Stupa_Anuradhapura_2017-10-15_(1).jpg"
  },
  "/images/commons/sigiriya-village.jpg": {
    "title": "Bullock cart used for transporting good and people in rural Sri Lanka",
    "author": "Dileep Kaluaratchie",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Bullock_cart_used_for_transporting_good_and_people_in_rural_Sri_Lanka.jpg"
  },
  "/images/commons/white-water-rafting.jpg": {
    "title": "Kelani Ganga Rafting - panoramio",
    "author": "Pol van den Scheetek (Panoramio)",
    "licence": "CC BY 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Kelani_Ganga_Rafting_-_panoramio.jpg"
  },
  "/images/commons/boat-safaris.jpg": {
    "title": "Madu Ganga, Sri Lanka",
    "author": "briandemel",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Madu_Ganga,_Sri_Lanka.jpg"
  },
  "/images/commons/paragliding.jpg": {
    "title": "Paragliding with a child, Haute-Savoie, France",
    "author": "Yann Forget",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Paragliding_with_a_child,_Haute-Savoie,_France.jpg",
    "note": "Illustrative photo, taken in France"
  },
  "/images/commons/hot-air-ballooning.jpg": {
    "title": "Hot air balloon at sunrise over Cappadocia, Turkey",
    "author": "MusikAnimal",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Hot_air_balloon_at_sunrise_over_Cappadocia,_Turkey.JPG",
    "note": "Illustrative photo, taken in Cappadocia, Turkey"
  },
  "/images/commons/paramotoring.jpg": {
    "title": "Paramotor - Dudek Paragliders",
    "author": "Radoslaw Ziomber",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Paramotor_-_Dudek_Paragliders.jpg",
    "note": "Illustrative photo"
  },
  "/images/commons/skydiving.jpg": {
    "title": "Skydive Tandem jump",
    "author": "SkydivePhoto",
    "licence": "CC0",
    "licenceUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Skydive_Tandem_jump.jpg",
    "note": "Illustrative photo"
  },
  "/images/commons/ratnapura-gems.jpg": {
    "title": "Hand-sorting washed gem gravel, Pelmadulla, Sri Lanka (2026)",
    "author": "Ilyes Makria / Joalys",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Hand-sorting_washed_gem_gravel,_Pelmadulla,_Sri_Lanka_(2026).jpg",
    "note": "Washed gem gravel, Pelmadulla (Ratnapura district)"
  },
  "/images/commons/gem-cutting.jpg": {
    "title": "Zafirs-treball2",
    "author": "J. Ollé",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Zafirs-treball2.jpg"
  },
  "/images/commons/matale-spice-gardens.jpg": {
    "title": "Matale herbal & Spice Garden.- en2015 (7)",
    "author": "Pierre André Leclercq",
    "licence": "CC BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Matale_herbal_%26_Spice_Garden.-_en2015_(7).jpg"
  },
  "/images/commons/cinnamon-plantations.jpg": {
    "title": "Cinnamon farmers",
    "author": "Salix Oculus",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Cinnamon_farmers.jpg"
  },
  "/images/commons/ambalangoda-masks.jpg": {
    "title": "Traditional masks - Ambalangoda 03",
    "author": "Dan arndt",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Traditional_masks_-_Ambalangoda_03.jpg"
  },
  "/images/commons/pilimathalawa-brass.jpg": {
    "title": "View of a Hindu brass lamp topped by a rooster at the Grand Oriental Hotel in Colombo 03",
    "author": "Levi Clancy",
    "licence": "CC0",
    "licenceUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:View_of_a_Hindu_brass_lamp_topped_by_a_rooster_at_the_Grand_Oriental_Hotel_in_Colombo_03.jpg",
    "note": "Brass lamp in Colombo"
  },
  "/images/commons/beeralu-lace.jpg": {
    "title": "Drie jonge vrouwen weven kant, RP-F-F80083",
    "author": "W.L.H. Skeen & Co. (Rijksmuseum)",
    "licence": "Public domain",
    "licenceUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Drie_jonge_vrouwen_weven_kant,_RP-F-F80083.jpg",
    "note": "Lace makers in Sri Lanka, about 1870–1904"
  },
  "/images/commons/batik-workshops.jpg": {
    "title": "Using batik inkt Sri Lanka",
    "author": "Peter van der Sluijs",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Using_batik_inkt_Sri_Lanka.JPG"
  },
  "/images/commons/diyaluma-falls.jpg": {
    "title": "Diyaluma Waterfall",
    "author": "Mahesh Malaka Udawatta",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Diyaluma_Waterfall.jpg"
  },
  "/images/commons/bambarakanda-falls.jpg": {
    "title": "Bambarakanda Waterfall",
    "author": "Kiriwattuduwa",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Bambarakanda_Waterfall.jpg"
  },
  "/images/commons/bakers-falls.jpg": {
    "title": "Baker's Falls Horton Plains",
    "author": "Sameera Madusanka",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Baker%27s_Falls_Horton_Plains.jpg"
  },
  "/images/commons/dunhinda-falls.jpg": {
    "title": "Dunhinda waterfall Sri Lanka",
    "author": "Dinushan w77",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Dunhinda_waterfall_Sri_Lanka.jpg"
  },
  "/images/commons/dumbara-mats.jpg": {
    "title": "Hemp Work at the Kandyan Art Association",
    "author": "Jayaratnekandy",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Hemp_Work_at_the_Kandyan_Art_Association.jpg",
    "note": "Dumbara weaving loom, Kandyan Art Association"
  }
};
