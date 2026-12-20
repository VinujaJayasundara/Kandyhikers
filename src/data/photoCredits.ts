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
  },
  "/images/commons/yala.jpg": {
    "title": "Sri-lankan-leopard-yala-casey-klebba",
    "author": "Casey Klebba",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Sri-lankan-leopard-yala-casey-klebba.jpg"
  },
  "/images/commons/wilpattu.jpg": {
    "title": "A Sri Lankan leopard (Panthera pardus kotiya) on a trail in Wilpattu National Park",
    "author": "W.Hasitha Gayal Welgama",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:A_Sri_Lankan_leopard_(Panthera_pardus_kotiya)_on_a_trail_in_Wilpattu_National_Park.jpg"
  },
  "/images/commons/minneriya.jpg": {
    "title": "Elephants of Minneriya National Park, Sri Lanka",
    "author": "Eli Solidum",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Elephants_of_Minneriya_National_Park,_Sri_Lanka.jpg"
  },
  "/images/commons/udawalawe.jpg": {
    "title": "Dead Wood in the Udawalawe National Park",
    "author": "Peter Addor",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Dead_Wood_in_the_Udawalawe_National_Park.jpg"
  },
  "/images/commons/wasgamuwa.jpg": {
    "title": "Elepahant at Wasgamuwa National Park, SriLanka",
    "author": "Chamrith",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Elepahant_at_Wasgamuwa_National_Park,_SriLanka.jpg"
  },
  "/images/commons/kumana.jpg": {
    "title": "Wet Lands of Kumana National Park",
    "author": "Dilanthaonline",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Wet_Lands_of_Kumana_National_Park.jpg"
  },
  "/images/commons/horton-plains-sambar.jpg": {
    "title": "Sambar Deer in Horton plains",
    "author": "Nalin.Adikaram",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Sambar_Deer_in_Horton_plains.jpg"
  },
  "/images/commons/sinharaja.jpg": {
    "title": "Sinharaja Forest Sri Lanka",
    "author": "Ruchira159",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Sinharaja_Forest_Sri_Lanka.jpg"
  },
  "/images/commons/st-clairs-devon.jpg": {
    "title": "St. Clair's Falls - panoramio",
    "author": "Pol van den Scheetek",
    "licence": "CC BY 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:St._Clair%27s_Falls_-_panoramio.jpg"
  },
  "/images/commons/peak-wilderness.jpg": {
    "title": "Adams Peak, Sri Buddha",
    "author": "CaCo789",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Adams_Peak,_Sri_Buddha.jpg"
  },
  "/images/commons/knuckles-caves.jpg": {
    "title": "Duwili Ella cave behind the waterfall",
    "author": "Gayan Rajapakshe",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Duwili_Ella_cave_behind_the_waterfall.jpg",
    "note": "Cave behind Duwili Ella, Knuckles range"
  },
  "/images/commons/kandy-nature.jpg": {
    "title": "Roystonea oleracea in Peradeniya Royal Botanic Gardens",
    "author": "Dudva",
    "licence": "CC0",
    "licenceUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Roystonea_oleracea_in_Peradeniya_Royal_Botanic_Gardens.jpg"
  },
  "/images/commons/heeloya-village.jpg": {
    "title": "Meemure Paddy Fields",
    "author": "Astronomyinertia",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Meemure_Paddy_Fields.JPG",
    "note": "Meemure, a neighbouring Knuckles village"
  },
  "/images/commons/snorkeling.jpg": {
    "title": "The Beauty of Pigeon Island - Beautiful Ocean",
    "author": "Mishen D.Perera",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:The_Beauty_of_Pigeon_Island_-_Beautiful_Ocean.jpg"
  },
  "/images/commons/hunasgiriya.jpg": {
    "title": "Landscape in hunnasgiriya",
    "author": "Yumeshan Lakshitha",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Landscape_in_hunnasgiriya.jpg"
  },
  "/images/commons/hunasgiriya-2.jpg": {
    "title": "Knuckels at Hunnasgiriya",
    "author": "Dhananjaya Bulathwatte",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Knuckels_at_Hunnasgiriya.jpg"
  },
  "/images/commons/pollebedda.jpg": {
    "title": "Tisahamy Aththo with Some Vedda Women",
    "author": "MediaJet (photo owned by P. Jayawardene)",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Tisahamy_Aththo_with_Some_Vedda_Women.jpg",
    "note": "Vedda chief Tisahamy Aththo with Vedda women"
  },
  "/images/commons/pollebedda-2.jpg": {
    "title": "Vedda stone tools",
    "author": "Frantishak",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Vedda_stone_tools.JPG"
  },
  "/images/commons/veddas.jpg": {
    "title": "Vedda Divination, the shaman holds a bow Wellcome M0005322",
    "author": "Wellcome Collection",
    "licence": "CC BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Vedda_Divination,_the_shaman_holds_a_bow_Wellcome_M0005322.jpg",
    "note": "Historical photo"
  },
  "/images/commons/veddas-2.jpg": {
    "title": "Tisahamy Aththo (Vedda Chief)",
    "author": "MediaJet (photo owned by P. Jayawardene)",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Tisahamy_Aththo_(Vedda_Chief).jpg"
  },
  "/images/commons/kataragama.jpg": {
    "title": "Kataragama temple entrance",
    "author": "Adbar",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Kataragama_temple_entrance.jpg"
  },
  "/images/commons/ravana-cave-2.jpg": {
    "title": "Ravana Cave 2023-05-04",
    "author": "Alexey Komarov",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Ravana_Cave_2023-05-04.jpg"
  },
  "/images/commons/kandy-perahera.jpg": {
    "title": "Elephants of Kandy Esala Perahera",
    "author": "Daniel Liabeuf",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Elephants_of_Kandy_Esala_Perahera.jpg"
  },
  "/images/commons/mirissa.jpg": {
    "title": "Mirissa-Plage (3)",
    "author": "Ji-Elle",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Mirissa-Plage_(3).jpg"
  },
  "/images/commons/knuckles-range.jpg": {
    "title": "The Knuckles Mountain Range",
    "author": "Nethupa Lekamge",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:The_Knuckles_Mountain_Range.jpg"
  },
  "/images/commons/little-adams-peak.jpg": {
    "title": "Little adams peak, Ella Sri Lanka",
    "author": "Gayan Perera",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Little_adams_peak,_Ella_Sri_Lanka.jpg"
  },
  "/images/commons/little-adams-peak-2.jpg": {
    "title": "View from little Adams peak",
    "author": "Piyamal",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:View_from_little_Adams_peak.jpg"
  },
  "/images/commons/little-adams-peak-3.jpg": {
    "title": "Little adams park sri lanka",
    "author": "Hs Lamahewage",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Little_adams_park_sri_lanka.jpg"
  },
  "/images/commons/kandyan-dance.jpg": {
    "title": "Kandyan Dance Kandy Sri Lanka 2",
    "author": "Philip Nalangan",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Kandyan_Dance_Kandy_Sri_Lanka_2.jpg"
  },
  "/images/commons/peradeniya.jpg": {
    "title": "Royal Botanic Gardens, Peradeniya",
    "author": "Dudva",
    "licence": "CC0",
    "licenceUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Royal_Botanic_Gardens,_Peradeniya.jpg"
  },
  "/images/commons/peradeniya-2.jpg": {
    "title": "Amherstia nobilis in Peradeniya Royal Botanic Gardens",
    "author": "Dudva",
    "licence": "CC0",
    "licenceUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Amherstia_nobilis_in_Peradeniya_Royal_Botanic_Gardens.jpg"
  },
  "/images/commons/udawattakele.jpg": {
    "title": "Udawattakele kandy (2)",
    "author": "Hasindu2008",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Udawattakele_kandy_(2).JPG"
  },
  "/images/commons/udawattakele-2.jpg": {
    "title": "Giant lianas Udawattakele Forest Reserve Kandy",
    "author": "Buddhika Tharanga",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Giant_lianas_Udawattakele_Forest_Reserve_Kandy.jpg"
  },
  "/images/commons/dunumadalawa.jpg": {
    "title": "Dunumadalawa Forest (25283494843)",
    "author": "Charith Gunarathna from Kandy, Sri Lanka",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Dunumadalawa_Forest_(25283494843).jpg"
  },
  "/images/commons/dunumadalawa-2.jpg": {
    "title": "Dunumadalawa Forest (25283234383)",
    "author": "Charith Gunarathna from Kandy, Sri Lanka",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Dunumadalawa_Forest_(25283234383).jpg"
  },
  "/images/commons/maha-oya-hot-springs.jpg": {
    "title": "Maha oya Hot water springs",
    "author": "L Manju",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Maha_oya_Hot_water_springs.jpg"
  },
  "/images/commons/rajagala.jpg": {
    "title": "Rajagala Archaeological Site 1",
    "author": "L Manju",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Rajagala_Archaeological_Site_1.jpg"
  },
  "/images/commons/rajagala-2.jpg": {
    "title": "Rajagala Archaeological Site 2",
    "author": "L Manju",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Rajagala_Archaeological_Site_2.jpg"
  },
  "/images/commons/knuckles-duwili-route.jpg": {
    "title": "En'route to Duwili ella in Knuckels Range",
    "author": "Dbulathwatta",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:En%27route_to_Duwili_ella_in_Knuckels_Range.jpg"
  },
  "/images/commons/sigiriya-boulder-garden.jpg": {
    "title": "Sigiriya boulder gardens 22",
    "author": "Cherubino",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Sigiriya_boulder_gardens_22.JPG"
  },
  "/images/commons/sigiriya-terrace-garden.jpg": {
    "title": "Sigiriya terraced gardens 01",
    "author": "Cherubino",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Sigiriya_terraced_gardens_01.JPG"
  },
  "/images/commons/sigiriya-mirror-wall.jpg": {
    "title": "Sigiriya mirror wall 02",
    "author": "Cherubino",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Sigiriya_mirror_wall_02.JPG"
  },
  "/images/commons/sigiriya-summit.jpg": {
    "title": "Sigiriya summit ruins1",
    "author": "Shoka at English Wikipedia",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Sigiriya_summit_ruins1.jpg"
  }
};
