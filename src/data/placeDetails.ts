// Detail pages for places that don't have a full trip page of their own (/experiences/place/<id>).
// Keyed by place id (see exploreDefaults.ts). An admin can override any of this at /admin/catalog.
// DRAFT COPY: drive times are rough estimates from Kandy and seasons are general guidance.
// Check every entry with the guide before launch.

import type { PlaceDetails } from "./explore";

export const placeDetails: Record<string, PlaceDetails> = {
  /* ───────── Cultural ───────── */
  "dambulla-cave-temple": {
    overview:
      "The Dambulla cave temple (also called the Golden Temple) is a UNESCO World Heritage Site carved into a huge granite outcrop. Five caves hold around 150 Buddha statues and walls and ceilings covered in paintings, some going back more than 2,000 years. The short climb up the rock also gives wide views over the forest towards Sigiriya.",
    highlights: [
      "Five painted cave shrines under one overhanging rock",
      "A 14 m reclining Buddha carved from the rock",
      "Ceiling murals that cover almost every surface",
      "Views towards Sigiriya from the terrace",
    ],
    bestTime: "All year. Early morning is cooler and quieter.",
    fromKandy: "About 2 hours by road",
    tips: [
      "Cover shoulders and knees, and take shoes and hats off at the caves",
      "The climb takes 15–20 minutes on steps; bring water",
      "Combines well with Sigiriya on the same day",
    ],
  },
  polonnaruwa: {
    overview:
      "Polonnaruwa was the royal capital of Sri Lanka from the 11th to the 13th century, and its ruins are some of the best preserved on the island. Palaces, temples and stupas are spread out over a large park beside the Parakrama Samudra reservoir, with short drives between the main sites.",
    highlights: [
      "Gal Vihara: four great Buddha figures carved from one granite rock",
      "The round Vatadage relic house in the Sacred Quadrangle",
      "The Royal Palace of King Parakramabahu",
      "The huge Parakrama Samudra reservoir",
    ],
    bestTime: "January to September is usually the driest.",
    fromKandy: "About 3 hours by road",
    tips: [
      "Start early: the site is large and gets hot by midday",
      "Shoes off and modest clothing at the temples",
      "Pairs well with an elephant safari at Minneriya in the afternoon",
    ],
  },
  anuradhapura: {
    overview:
      "Anuradhapura was Sri Lanka's first great capital and stayed a centre of Buddhism for over a thousand years. It is still a living pilgrimage city: white-clad pilgrims gather at the sacred Bodhi tree, grown from a cutting of the tree under which the Buddha found enlightenment, and at giant stupas that rank among the largest brick structures of the ancient world.",
    highlights: [
      "Jaya Sri Maha Bodhi, the sacred Bodhi tree",
      "The great white Ruwanwelisaya stupa",
      "Jetavanaramaya and Abhayagiri, massive brick stupas",
      "Isurumuniya rock temple and its carvings",
    ],
    bestTime: "January to September is usually the driest. Poya (full-moon) days are busy with pilgrims.",
    fromKandy: "About 3–3.5 hours by road",
    tips: [
      "Wear white or light, modest clothing for the sacred sites",
      "Bring socks: the stone floors get very hot",
      "A full day is best; it can also be split over two",
    ],
  },

  /* ───────── Eco ───────── */
  "kandy-nature": {
    overview:
      "Kandy sits in a bowl of green hills, and some of its best nature is a few minutes from the city centre. Walk the forest trails of Udawattakele reserve above the Temple of the Tooth, spend a morning in the Royal Botanic Gardens at Peradeniya, and finish with a stroll around Kandy Lake.",
    highlights: [
      "Royal Botanic Gardens, Peradeniya: orchids, giant bamboo and a fig avenue",
      "Udawattakele forest reserve, a royal forest right behind the temple",
      "Birds, monkeys and giant squirrels close to town",
      "An easy walk around Kandy Lake",
    ],
    bestTime: "All year. Mornings are best for birds.",
    fromKandy: "In and around the city (up to 30 minutes)",
    tips: ["Good for a first or last day, or a rest day between hikes", "Light rain jacket: showers are common in the afternoon"],
  },
  "peak-wilderness": {
    overview:
      "Peak Wilderness Sanctuary is the protected montane forest around Adam's Peak (Sri Pada, 2,243 m), part of the Central Highlands UNESCO World Heritage Site. Most visitors know it for the night climb up the pilgrim steps to watch sunrise from the summit, but its forests are also home to many of Sri Lanka's endemic birds, plants and streams.",
    highlights: [
      "Sunrise from the summit of Adam's Peak, with the peak's shadow over the hills",
      "Thousands of lantern-lit pilgrim steps",
      "Misty montane forest and endemic birds",
      "Quiet streams and tea country around the base",
    ],
    bestTime: "December to May, the pilgrimage season, when the path is lit and tea stalls are open.",
    fromKandy: "About 3–4 hours by road to the base",
    tips: [
      "The climb usually starts around 2 am to reach the top by sunrise",
      "It is cold at the top: bring a warm layer",
      "Weekends and Poya days are very crowded; weekdays are calmer",
    ],
  },
  sinharaja: {
    overview:
      "Sinharaja is Sri Lanka's last large stretch of lowland rainforest and a UNESCO World Heritage Site. Walking its trails with a licensed park guide, you'll hear and see mixed flocks of birds moving through the canopy, along with endemic lizards, frogs and butterflies. It's one of the best birdwatching spots in South Asia.",
    highlights: [
      "Mixed-species bird flocks, including the Sri Lanka blue magpie",
      "Many of the island's endemic birds in one forest",
      "Streams and swimming spots inside the reserve",
      "Huge rainforest trees and rare plants",
    ],
    bestTime: "January to April and August to September are usually drier.",
    fromKandy: "About 4 hours by road",
    tips: [
      "Leech socks help a lot, especially after rain",
      "Start early for the best birding",
      "Visits are led by licensed park guides",
    ],
  },
  "horton-plains-eco": {
    overview:
      "Horton Plains National Park is a high plateau of grassland and cloud forest at around 2,000 m, part of the Central Highlands UNESCO World Heritage Site. A walking loop of about 9 km leads past Baker's Falls to World's End, where the land drops away in a sheer cliff of several hundred metres.",
    highlights: [
      "World's End and Mini World's End cliffs",
      "Baker's Falls on the walking loop",
      "Sambar deer grazing on the plains",
      "Cloud forest full of endemic plants and birds",
    ],
    bestTime: "January to March for the clearest mornings. Mist often rolls in by mid-morning.",
    fromKandy: "About 3.5–4 hours by road (often combined with a night in Nuwara Eliya)",
    tips: [
      "Arrive as early as possible for views before the mist",
      "Bags are checked at the gate: single-use plastic isn't allowed",
      "It is cold in the early morning: bring warm layers",
    ],
  },

  /* ───────── Community ───────── */
  "heeloya-village": {
    overview:
      "Spend time with a farming community in a village of the Knuckles mountain range. Your hosts show you their daily life: working in the paddy fields, cooking village dishes over a wood fire, walking to the river and through their home gardens. It is a slow, simple and personal way to see rural Sri Lanka.",
    highlights: [
      "Home-cooked village meals with your hosts",
      "Paddy fields and home gardens",
      "River walks and swims in mountain streams",
      "A homestay night in the valley (optional)",
    ],
    bestTime: "All year. January to April is often the driest in the Knuckles.",
    fromKandy: "About 2–2.5 hours by road",
    tips: [
      "Part of what you pay goes directly to the host families",
      "Facilities are simple; it's a village home, not a hotel",
      "Please ask before taking photos of people",
    ],
  },
  "sigiriya-village": {
    overview:
      "A half day with a farming family in a village near Sigiriya. Ride a bullock cart along the village track, cross a lake in a small canoe, walk through the fields and home gardens, then cook a traditional rice and curry lunch with your hosts in clay pots and eat it from a lotus leaf.",
    highlights: [
      "Bullock-cart ride through the village",
      "Canoe crossing on a village lake",
      "Farm-to-table cooking class in a village kitchen",
      "Lunch served on a lotus leaf",
    ],
    bestTime: "All year. Mornings are cooler.",
    fromKandy: "About 2.5 hours by road",
    tips: ["Easy to combine with Sigiriya or Dambulla", "Tell us about any dietary needs; meals are vegetarian-friendly"],
  },

  /* ───────── Cycling ───────── */
  "tea-plantation-bike-ride": {
    overview:
      "A guided mountain-bike ride through the tea estates in the hills around Kandy. The route follows estate roads and red-earth tracks between the tea bushes, past a quiet lake ringed with pine and forest, and up to viewpoints over the valleys. You ride at your own pace, with plenty of stops for photos, water and a chat with the people working on the estates.",
    highlights: [
      "Estate roads and dirt tracks through the tea",
      "A quiet lake among pine trees",
      "Viewpoints over the hills and valleys",
      "Stops at villages along the way",
    ],
    bestTime: "All year. Early mornings are cooler and clearer.",
    fromKandy: "Starts in the hills close to Kandy",
    tips: [
      "Some cycling experience helps; there are climbs and loose surfaces",
      "Bikes and helmets can be arranged; tell us your height when you book",
      "Bring sunscreen, sunglasses and a water bottle",
    ],
  },

  /* ───────── Water adventures ───────── */
  "white-water-rafting": {
    overview:
      "Kitulgala, on the Kelani River, is Sri Lanka's best-known rafting spot. A typical run covers about 5 km of grade 2–3 rapids through forest, with calm stretches in between for a swim. Trained rafting crews give a safety briefing first, with helmets and life jackets for everyone.",
    highlights: [
      "Several grade 2–3 rapids on the Kelani River",
      "Rainforest on both banks",
      "Calm stretches to float and swim",
      "Optional jungle walks and canyoning nearby",
    ],
    bestTime: "Most of the year. Water levels change with the rain.",
    fromKandy: "About 2–2.5 hours by road",
    tips: [
      "No experience needed, but you should be comfortable in water",
      "Operators set minimum age limits",
      "Wear clothes you don't mind getting wet, and bring a change",
    ],
  },
  "boat-safaris": {
    overview:
      "Slow boat trips on the south-coast rivers and lagoons, such as the Madu Ganga and the Bentota River. You glide through mangrove tunnels and past small islands, looking out for water monitors, crocodiles, kingfishers and herons, with stops at a cinnamon island or a small temple.",
    highlights: [
      "Mangrove tunnels and quiet backwaters",
      "Water monitors, crocodiles and water birds",
      "A cinnamon-peeling demonstration on an island",
      "Easy and relaxing, good for all ages",
    ],
    bestTime: "All year. Mornings and late afternoons are best for wildlife.",
    fromKandy: "About 3–3.5 hours by road (easy to add to a beach stay)",
    tips: ["Bring a hat and sun cream", "Combines well with Bentota beach or Galle"],
  },
  snorkeling: {
    overview:
      "Shallow reefs close to shore make Sri Lanka a good place to snorkel. On the east coast, Pigeon Island National Park near Trincomalee has clear water, reef fish and often blacktip reef sharks. On the south-west coast, Hikkaduwa's reef is known for sea turtles feeding close to the beach.",
    highlights: [
      "Pigeon Island's coral and blacktip reef sharks (east coast)",
      "Sea turtles at Hikkaduwa (south coast)",
      "Colourful reef fish in shallow water",
      "Boat trips out to the reef",
    ],
    bestTime: "East coast: May to September. South coast: November to April.",
    fromKandy: "About 4 hours to Trincomalee, or 3.5–4 hours to Hikkaduwa",
    tips: ["Please don't touch or stand on the coral", "Use reef-safe sun cream", "Masks and fins can be rented on site"],
  },

  /* ───────── Gems ───────── */
  "kandy-gems": {
    overview:
      "Kandy has several gem museums, most of them attached to gem and jewellery shops. A short film and displays show how Sri Lanka's gems are mined from river gravels, and you can watch craftsmen cut and polish rough stones. Then see the finished gems up close: blue and star sapphires, rubies, cat's eyes, alexandrite and the moonstones Sri Lanka is known for.",
    highlights: [
      "Displays of rough and cut Sri Lankan gems",
      "Blue sapphires, star sapphires, rubies, cat's eyes and moonstones",
      "Gem cutting and polishing demonstrations",
      "Gem and jewellery shops to browse",
    ],
    bestTime: "All year. Easy to fit in on a rainy afternoon.",
    fromKandy: "In and around Kandy town",
    tips: [
      "There's no need to buy anything",
      "If you do buy, use a dealer licensed by the National Gem & Jewellery Authority and ask for a certificate",
      "Avoid street sellers offering 'special' stones",
    ],
  },
  "gem-cutting": {
    overview:
      "See the whole path of a gemstone: miners washing gravel by hand in woven baskets, then craftsmen cutting and polishing the rough stones on traditional hand-turned lathes. It is a quiet, skilled craft that has been passed down in families for generations.",
    highlights: [
      "Gravel washing in traditional baskets",
      "Gem cutting on hand-turned lathes",
      "How a rough stone becomes a polished gem",
      "Questions answered by the craftsmen",
    ],
    bestTime: "All year.",
    fromKandy: "About 3 hours to Ratnapura (gem workshops are also found near Kandy)",
    tips: ["No obligation to buy", "Photos are usually welcome, but ask first"],
  },

  /* ───────── Spices ───────── */
  "matale-spice-gardens": {
    overview:
      "The Matale valley, just north of Kandy, is full of spice gardens. A guide walks you through the plants and explains how each spice is grown, harvested and used in cooking and Ayurvedic medicine. Many gardens finish with a short cooking demonstration or tea.",
    highlights: [
      "Pepper vines, cardamom, cloves, nutmeg and cinnamon",
      "Vanilla, cocoa and Ayurvedic herbs",
      "How spices are used in Sri Lankan cooking and Ayurveda",
      "A cooking demonstration (in many gardens)",
    ],
    bestTime: "All year.",
    fromKandy: "About 30–45 minutes by road",
    tips: ["Easy to add on the way to Dambulla or Sigiriya", "Garden shops can be pricey; there's no need to buy"],
  },
  "cinnamon-plantations": {
    overview:
      "True Ceylon cinnamon comes from the inner bark of a tree native to Sri Lanka. On a south-coast estate you can watch skilled peelers strip the thin bark by hand and roll it into the long quills sold around the world, then taste fresh cinnamon tea.",
    highlights: [
      "Cinnamon peeled and rolled by hand",
      "The difference between Ceylon and cassia cinnamon",
      "Fresh cinnamon tea",
      "Cinnamon oil and products made on the estate",
    ],
    bestTime: "All year. Peeling is busiest after rain, when the bark comes away easily.",
    fromKandy: "About 3.5 hours by road (easy to add to a south-coast stay)",
    tips: ["Can be combined with a Madu Ganga boat safari", "A nice stop on the way between beaches"],
  },

  /* ───────── Handicrafts ───────── */
  "ambalangoda-masks": {
    overview:
      "Ambalangoda on the south-west coast is the home of Sri Lanka's traditional mask carving. Families of carvers make masks from light kaduru wood for kolam folk theatre and sanni healing rituals, then paint them by hand in bright natural colours. A small museum explains what each mask means.",
    highlights: [
      "Watch masks being carved and painted",
      "The 18 sanni masks of the old healing rituals",
      "Raksha (demon) and kolam (theatre) masks",
      "A small mask museum",
    ],
    bestTime: "All year.",
    fromKandy: "About 3.5 hours by road (on the coast road between Bentota and Galle)",
    tips: ["Easy to visit on the way to Galle or Hikkaduwa", "Masks of every size are on sale if you'd like one"],
  },
  "dumbara-mats": {
    overview:
      "In the villages of the Dumbara valley near Kandy, families weave colourful mats with geometric patterns of animals, birds and flowers. The fibre comes from the hana plant (a type of agave) and is dyed before being woven on simple hand looms, a craft that goes back to the Kandyan kings.",
    highlights: [
      "Hand-loom weaving in a village workshop",
      "Traditional patterns with old meanings",
      "From plant fibre to finished mat",
      "Meet the weaving families",
    ],
    bestTime: "All year.",
    fromKandy: "About 30–45 minutes by road",
    tips: ["Mats, bags and wall hangings make light souvenirs", "A good half day to pair with a Kandy city tour"],
  },
  "pilimathalawa-brass": {
    overview:
      "Pilimathalawa, just outside Kandy, is a village of metalworkers known for brass. Craftsmen cast, emboss and engrave oil lamps, trays and ornaments using methods handed down for generations. Nearby Embekke Devalaya, famous for its carved wooden pillars, makes a good second stop.",
    highlights: [
      "Brass casting and hand engraving",
      "Traditional oil lamps and embossed trays",
      "Family workshops in a craft village",
      "Embekke Devalaya's carved wooden pillars nearby",
    ],
    bestTime: "All year.",
    fromKandy: "About 30 minutes by road",
    tips: ["No obligation to buy", "Combine with Embekke and Lankatilaka temples for a half-day loop"],
  },
  "beeralu-lace": {
    overview:
      "Beeralu lace is made by twisting fine threads wound on wooden bobbins (beeralu) around pins on a cushion, a craft brought to the south coast by the Portuguese in the 16th century. Today it is kept alive by women lace-makers around Galle, who work patterns from memory.",
    highlights: [
      "Watch bobbin lace being made by hand",
      "Patterns passed down through families",
      "A craft with 500 years of history",
      "Fine lace pieces made in the area",
    ],
    bestTime: "All year.",
    fromKandy: "About 3.5–4 hours by road (easy to combine with Galle Fort)",
    tips: ["Lace pieces are light and easy to pack", "Pairs well with a Galle Fort walk"],
  },
  "batik-workshops": {
    overview:
      "Batik is a wax-and-dye technique used to make colourful cloth, and Sri Lankan batik is known for bold designs. In a workshop you see each step, from drawing the pattern and applying hot wax to dyeing and boiling, then make a small piece of your own to take home.",
    highlights: [
      "Each step of batik, from wax to dye",
      "Make your own batik piece",
      "Bright Sri Lankan designs",
      "Fun for families and groups",
    ],
    bestTime: "All year (good on a rainy day).",
    fromKandy: "In and around Kandy and Matale",
    tips: ["Wear clothes you don't mind getting dye on", "Allow 2–3 hours to make your own piece"],
  },

  /* ───────── Waterfalls ───────── */
  "ravana-falls": {
    overview:
      "Ravana Falls tumbles down a wide rock face right beside the Ella–Wellawaya road, a few kilometres below Ella. It's linked to the Ramayana legend: the story says King Ravana hid Sita in the caves behind the falls. It's at its most powerful during and after the rains.",
    highlights: [
      "A wide, tiered waterfall right by the road",
      "Linked to the Ramayana legend",
      "Easy to reach: no long walk",
      "Combines with Ravana Cave and Ella",
    ],
    bestTime: "Fullest during and after the rains. In the dry months the flow is smaller.",
    fromKandy: "About 4–4.5 hours by road (a few minutes from Ella)",
    tips: ["The rocks are slippery: swimming at the base isn't safe after rain", "Watch your belongings around the monkeys"],
  },
  "ramboda-falls": {
    overview:
      "Ramboda Falls is one of Sri Lanka's tallest waterfalls, at about 109 m, on the road from Kandy up to Nuwara Eliya near Pussellawa. A short path and steps lead down from the roadside to a viewpoint close to the base, where you feel the spray. It's an easy and popular stop on the drive into tea country.",
    highlights: [
      "One of the tallest waterfalls on the island",
      "A short walk to a viewpoint near the base",
      "Tea-country views on the drive up from Kandy",
      "Easy to combine with Nuwara Eliya or a tea factory visit",
    ],
    bestTime: "All year. The falls are fullest after rain.",
    fromKandy: "About 1.5–2 hours by road, on the way to Nuwara Eliya",
    tips: ["The rocks near the water are slippery, so stay behind the barriers", "Wear shoes with good grip for the steps"],
  },
  "peradeniya": {
    overview:
      "The Royal Botanic Gardens at Peradeniya, about 6 km from Kandy, are the oldest and largest botanic gardens in Sri Lanka. Around 60 hectares beside the Mahaweli river hold more than 4,000 kinds of plants: an orchid house, a spice garden, giant bamboo, avenues of royal palms and enormous old trees, with fruit bats hanging in the branches.",
    highlights: [
      "The orchid house and spice garden",
      "Royal palm and cabbage palm avenues",
      "The giant Javan fig tree on the great lawn",
      "Giant bamboo by the Mahaweli river",
    ],
    bestTime: "All year. Mornings are cooler and quieter.",
    fromKandy: "About 20 minutes by road",
    tips: ["Allow two to three hours to walk around", "Bring a hat and water; the gardens are big"],
  },
  "udawattakele": {
    overview:
      "Udawatta Kele, the 'garden above the royal palace', was once the private forest of the kings of Kandy. Today it is a protected reserve of about 100 hectares right behind the Temple of the Tooth, with shady walking trails, huge lianas, a small pond and Buddhist hermitages, and plenty of monkeys and birds.",
    highlights: [
      "Forest trails a few minutes from the city centre",
      "Giant lianas and old forest trees",
      "Toque macaques, purple-faced langurs and many birds",
      "Quiet forest hermitages",
    ],
    bestTime: "All year. Early morning is best for birds and cooler walking.",
    fromKandy: "In Kandy, about 10 minutes from the Temple of the Tooth",
    tips: ["Keep food out of sight, as the monkeys are bold", "Wear closed shoes; the paths can be muddy after rain"],
  },
  "dunumadalawa": {
    overview:
      "Dunumadalawa is a forest reserve on the hills just above Kandy, protecting the catchment of the old Wakarawatta reservoir that once supplied the city with water. Walking trails lead through tall, vine-covered forest to viewpoints, with a nature centre at the entrance. It is far quieter than the reserves in town.",
    highlights: [
      "Quiet forest trails close to Kandy",
      "Vine-covered trees and the Wakarawatta reservoir",
      "Birds, butterflies and small wildlife",
      "Views over Kandy from the higher paths",
    ],
    bestTime: "All year. Mornings are cooler and best for birds.",
    fromKandy: "About 15–20 minutes by road",
    tips: ["Wear leech socks in the wet season", "Go with a guide for the longer trails"],
  },
  "ambuluwawa": {
    overview:
      "Ambuluwawa is a forested mountain above Gampola, about an hour from Kandy, protected as a biodiversity complex. At the summit, around 1,000 m up, stands a tall white tower with a spiral stairway winding up its spire, and a centre where Buddhist, Hindu, Muslim and Christian places of worship stand side by side. From the top you look out over layer after layer of green hills and mountain ranges.",
    highlights: [
      "Climbing the spiral stairway of the tower",
      "Wide views over the central hills and mountain ranges",
      "Forest and flowering trees on the road up",
      "Places of worship of four faiths at the summit",
    ],
    bestTime: "All year. Go in the morning, before clouds and haze roll in.",
    fromKandy: "About 1 hour by road, via Gampola",
    tips: [
      "The top of the stairway is very narrow and open, so skip the last part if you don't like heights",
      "Wear shoes with good grip and dress modestly for the places of worship",
    ],
  },
  "maha-oya-hot-springs": {
    overview:
      "Near the town of Maha Oya, on the road towards the east coast, seven natural hot springs rise into small stone-lined wells. Each well has a slightly different temperature, and local people come to bathe in the warm water, which is believed to ease aches and pains. It is a short, unusual stop on the way to Ampara or the Vedda village at Pollebedda.",
    highlights: [
      "Seven hot springs, each a different temperature",
      "A local bathing place, not a tourist site",
      "Easy to combine with Pollebedda or Nuwaragala",
    ],
    bestTime: "All year. Mornings and late afternoons are cooler.",
    fromKandy: "About 3 hours by road, via Mahiyanganaya",
    tips: ["Bring a towel and a change of clothes", "Dress modestly, as it is used by local families"],
  },
  "rajagala": {
    overview:
      "Rajagala, also called Rajagala Tenna, is the ruin of a large ancient Buddhist monastery on a rocky, forested hill near Ampara. Archaeologists have found stupas, stone pillars of image houses, drip-ledge caves where monks lived and Brahmi inscriptions, some more than 2,000 years old. A walk up the hill passes through the ruins to views over the eastern plains and lakes.",
    highlights: [
      "Ruins of an ancient forest monastery",
      "Stone pillars, stupas and monks' caves",
      "Old Brahmi rock inscriptions",
      "Views over the eastern plains from the top",
    ],
    bestTime: "All year; the east is driest from May to September. Walk early, before the heat.",
    fromKandy: "About 4 hours by road, via Mahiyanganaya and Maha Oya",
    tips: ["Wear good shoes for the rocky path", "Bring plenty of water and a hat"],
  },
  "kandyan-dance": {
    overview:
      "The Kandyan cultural show brings together Sri Lanka's best-known traditional dance, once performed for the kings of Kandy, with drumming and folk performances. In an evening show in the city you see drummers, dancers in silver headdresses and beaded costumes, acrobatic leaps, masked dances and, to finish, fire walking and fire eating.",
    highlights: [
      "Traditional Kandyan drumming",
      "Dancers in the silver ves costume",
      "Masked and folk dances",
      "Fire-walking finale",
    ],
    bestTime: "All year. Shows are usually in the early evening.",
    fromKandy: "In Kandy, a few minutes from the Temple of the Tooth",
    tips: ["Arrive a little early for a good seat", "Easy to combine with the evening puja at the Temple of the Tooth"],
  },
  "esala-perahera": {
    overview:
      "The Esala Perahera is one of the oldest and grandest festivals in Asia, held in Kandy every year in July or August to honour the Sacred Tooth Relic. For ten nights, processions of decorated elephants, Kandyan dancers, drummers, whip crackers and fire performers move through the streets around the Temple of the Tooth, growing larger each night.",
    highlights: [
      "Decorated elephants, led by the tusker carrying the relic casket",
      "Hundreds of Kandyan dancers and drummers",
      "Fire dancers and whip crackers",
      "The final, biggest procession on the full-moon night",
    ],
    bestTime: "July or August, following the lunar calendar. Ask us for this year's dates.",
    fromKandy: "In the centre of Kandy",
    tips: ["Book seats and hotels well ahead, as Kandy fills up", "Expect big crowds and long evenings"],
  },
  "sera-ella": {
    overview:
      "Sera Ella is a wide, curtain-shaped waterfall in the Matale district, on the edge of the Knuckles mountain range. The river spills over a broad rock ledge into a large pool ringed by forest, which makes it one of the prettiest waterfalls in the area. A short walk from the road leads down to the pool.",
    highlights: [
      "A wide, curtain-like waterfall",
      "A large pool surrounded by forest",
      "Scenic drive through the Knuckles foothills",
      "Easy to combine with a Knuckles hike or village visit",
    ],
    bestTime: "All year. The falls are fullest after rain; take care when the river is high.",
    fromKandy: "About 2–2.5 hours by road, via Matale",
    tips: ["The rocks are slippery, so wear shoes with good grip", "Only swim when your guide says the water is calm"],
  },
  "diyaluma-falls": {
    overview:
      "Diyaluma is one of Sri Lanka's highest waterfalls, dropping about 220 m off a cliff near Koslanda. The view from the bottom is impressive, but the real treat is the hike to the top, where the river forms natural rock pools with views over the plains far below.",
    highlights: [
      "One of the highest falls on the island",
      "Natural infinity pools at the top",
      "A short, steep hike through forest",
      "Views over the lowlands",
    ],
    bestTime: "Drier months for the upper pools. After heavy rain the pools aren't safe.",
    fromKandy: "About 5 hours by road (often combined with Ella or Haputale)",
    tips: ["Go with a guide to the upper pools", "Never swim near the edge or when the river is high", "Bring good shoes for the steep path"],
  },
  "bambarakanda-falls": {
    overview:
      "Bambarakanda Falls is the tallest waterfall in Sri Lanka at about 263 m. It falls in a thin ribbon through pine forest near Kalupahana, in the hills between Belihuloya and Haputale. A short walk leads to the base, and a longer trail climbs higher for views.",
    highlights: [
      "Sri Lanka's tallest waterfall",
      "Pine forest walk to the base",
      "Quieter than the famous falls",
      "Cool, misty hill-country air",
    ],
    bestTime: "Fullest after the rains. In the driest months the flow can be thin.",
    fromKandy: "About 4.5–5 hours by road",
    tips: ["Pairs well with a night in Haputale or Belihuloya", "Paths can be slippery after rain"],
  },
  "st-clairs-devon": {
    overview:
      "St. Clair's and Devon are two of the most famous falls in tea country, close to each other near Talawakelle on the road to Nuwara Eliya. St. Clair's is one of the widest on the island, often called the 'Little Niagara of Sri Lanka', while Devon drops in a single tall plunge.",
    highlights: [
      "St. Clair's, one of Sri Lanka's widest waterfalls",
      "Devon Falls' tall single drop",
      "Viewpoints with tea estates all around",
      "A tea stop with a view",
    ],
    bestTime: "All year. Fullest in the rainy months.",
    fromKandy: "About 2.5–3 hours by road",
    tips: ["Easy stop on the way to Nuwara Eliya or Horton Plains", "Viewpoints are by the road; no long walk needed"],
  },
  "bakers-falls": {
    overview:
      "Baker's Falls is on the walking loop at Horton Plains National Park, named after Samuel Baker, a British explorer who lived in Nuwara Eliya. The Belihul Oya river drops about 20 m over the rocks in a misty cloud-forest setting.",
    highlights: [
      "A pretty waterfall in cloud forest",
      "Part of the Horton Plains walking loop",
      "Rhododendron trees and ferns",
      "Often seen with World's End on the same walk",
    ],
    bestTime: "All year. Clear mornings from January to March.",
    fromKandy: "About 3.5–4 hours by road (inside Horton Plains National Park)",
    tips: ["Swimming isn't allowed", "The steps down to the falls are steep and slippery"],
  },
  "dunhinda-falls": {
    overview:
      "Dunhinda Falls is near Badulla, its name coming from the fine spray that hangs in the air like smoke. A walk of about 1 km along a forest path brings you to a viewing point facing the falls as they drop about 60 m into a pool.",
    highlights: [
      "A misty, veil-like waterfall",
      "A short forest walk to the viewpoint",
      "Monkeys and birds along the path",
      "Close to Badulla town",
    ],
    bestTime: "Fullest in the rainy months.",
    fromKandy: "About 4 hours by road",
    tips: ["The path has steps and can be slippery", "Combines with Ella in a day"],
  },

  /* ───────── Caves ───────── */
  "nuwaragala-cave": {
    overview:
      "Nuwaragala is a huge rock and cave complex in the forests of the east, near Maha Oya. Ancient rock shelters, old Brahmi inscriptions and ruins show that monks lived here long ago. A jungle hike leads to the top of the rock for wide views over the forest.",
    highlights: [
      "Ancient cave shelters and inscriptions",
      "A jungle hike to the summit",
      "Wide views over the eastern forests",
      "Very few visitors",
    ],
    bestTime: "Drier months (roughly March to September).",
    fromKandy: "About 3.5–4 hours by road",
    tips: ["This is wild elephant country: always go with a guide", "Start early to avoid the midday heat"],
  },
  "knuckles-caves": {
    overview:
      "Along the trails of the Knuckles Mountain Range are rock shelters and caves that villagers, monks and travellers have used for centuries. Two stand out: the cave hidden behind Duwili Ella waterfall, which you reach by walking behind the falling water, and Nitro Cave, a large bat cave where nitre (saltpetre) was once collected to make gunpowder. On a guided day hike, we visit these caves along with forest, streams and ridge-top views.",
    highlights: [
      "Duwili Ella waterfall and the cave behind it",
      "Nitro Cave, home to a big bat colony",
      "Rock shelters along the Knuckles trails",
      "Cloud forest, streams and waterfalls",
      "Village paths and local stories",
      "Ridge-top views on clear days",
    ],
    bestTime: "January to April is usually the driest.",
    fromKandy: "About 1.5–2 hours by road to the trailhead",
    tips: ["Leech socks are useful after rain", "Good hiking shoes are a must"],
    parts: {
      title: "Caves you can visit",
      items: [
        {
          name: "Duwili Ella Cave",
          blurb:
            "Duwili Ella, the 'dust waterfall', is named for the fine spray it throws up. Behind the falling water is a wide cave you can walk into, reached by a forest trail through the Knuckles range.",
          image: "/images/commons/knuckles-caves.jpg",
        },
        {
          name: "Nitro Cave",
          blurb:
            "A large cave in the Knuckles forest that is home to a huge colony of bats. Nitre (saltpetre) from the bat droppings was once collected here to make gunpowder, which gave the cave its name.",
        },
      ],
    },
  },

  /* ───────── Safaris ───────── */
  yala: {
    overview:
      "Yala National Park on the south-east coast is Sri Lanka's most famous safari park, with one of the highest densities of leopards in the world. Jeep safaris cross scrub jungle, lagoons and rocky outcrops, with good chances of elephants, sloth bears, crocodiles and many birds too.",
    highlights: [
      "Leopards in their natural habitat",
      "Elephants, sloth bears and crocodiles",
      "Lagoons full of water birds",
      "Coastal scenery inside the park",
    ],
    bestTime: "February to July. The park usually closes for part of September and October.",
    fromKandy: "About 5–6 hours by road (stay nearby the night before)",
    tips: ["Morning safaris start at dawn, when animals are most active", "Bring binoculars, a hat and sun cream", "Choose responsible jeep drivers who keep a distance"],
  },
  wilpattu: {
    overview:
      "Wilpattu is Sri Lanka's largest national park, on the north-west coast. Its forest tracks lead between natural lakes called villus, and because it is less crowded than Yala, sightings of leopards and sloth bears feel calm and unhurried.",
    highlights: [
      "Leopards and sloth bears",
      "Natural lakes (villus) full of birds",
      "Quiet forest tracks with few jeeps",
      "Elephants, deer and crocodiles",
    ],
    bestTime: "February to October.",
    fromKandy: "About 3.5–4 hours by road",
    tips: ["A full-day safari gives the best chances", "The park is big and sightings take patience"],
  },
  minneriya: {
    overview:
      "Minneriya National Park, close to Sigiriya, is famous for 'The Gathering': in the dry season, hundreds of elephants come to graze on the grass around the ancient Minneriya reservoir. It is one of the biggest elephant gatherings in Asia.",
    highlights: [
      "Large elephant herds, often with calves",
      "The ancient Minneriya reservoir",
      "Water birds and eagles",
      "Easy to combine with Sigiriya and Polonnaruwa",
    ],
    bestTime: "July to October for The Gathering. Herds move between Minneriya and nearby Kaudulla.",
    fromKandy: "About 2.5–3 hours by road",
    tips: ["Afternoon safaris are best for elephants", "We choose the park where the herds are that week"],
  },
  udawalawe: {
    overview:
      "Udawalawe National Park is open grassland and scrub around a large reservoir, and it's one of the best places in Asia to see wild elephants, almost all year round. Nearby, the Elephant Transit Home cares for orphaned calves until they can return to the wild.",
    highlights: [
      "Wild elephant herds almost year-round",
      "Open landscape, easy for spotting",
      "Water buffalo, crocodiles and birds of prey",
      "The Elephant Transit Home at feeding time",
    ],
    bestTime: "All year.",
    fromKandy: "About 4.5 hours by road",
    tips: ["Combine with the south coast or Ella", "Check feeding times at the Elephant Transit Home"],
  },
  wasgamuwa: {
    overview:
      "Wasgamuwa is a wild, little-visited park between the Mahaweli and Amban rivers. It is known for large elephant herds and sloth bears, with very few jeeps, so it feels like real wilderness.",
    highlights: [
      "Large elephant herds",
      "Sloth bears and many birds",
      "Very few other visitors",
      "River and forest scenery",
    ],
    bestTime: "June to September (dry season).",
    fromKandy: "About 3 hours by road",
    tips: ["Good for travellers who want a quieter safari", "Facilities are basic: bring water and snacks"],
  },
  kumana: {
    overview:
      "Kumana National Park, next to Yala on the east coast, is a paradise for birdwatchers. Its mangrove lagoon, Kumana Villu, hosts huge nesting colonies of storks, herons, ibises and pelicans. Leopards, elephants and crocodiles live here too, with far fewer jeeps than Yala.",
    highlights: [
      "Huge nesting colonies of water birds",
      "Mangrove lagoons and coastline",
      "Leopards, elephants and crocodiles",
      "Close to Arugam Bay",
    ],
    bestTime: "April to July for nesting birds.",
    fromKandy: "About 6 hours by road (easy from Arugam Bay, about 1 hour)",
    tips: ["Bring binoculars", "Combine with a stay in Arugam Bay"],
  },
  "horton-plains": {
    overview:
      "Horton Plains isn't a jeep safari but a highland walk through cloud forest and grassland at around 2,000 m. The 9 km loop passes Baker's Falls and ends at World's End, a cliff dropping several hundred metres, with sambar deer and endemic birds on the way.",
    highlights: [
      "World's End cliff",
      "Baker's Falls",
      "Sambar deer and endemic birds",
      "Cloud forest and highland grassland",
    ],
    bestTime: "January to March for the clearest mornings.",
    fromKandy: "About 3.5–4 hours by road",
    tips: ["Start at dawn to beat the mist", "Bring warm layers", "Single-use plastic isn't allowed in the park"],
  },

  /* ───────── Beaches ───────── */
  weligama: {
    overview:
      "Weligama is a wide, sandy bay on the south coast with gentle, rolling waves, which makes it one of the best places in Sri Lanka to take your first surf lesson. Surf schools line the beach, and Mirissa's whale-watching boats are just next door.",
    highlights: [
      "Beginner-friendly surf",
      "Surf schools and board rental",
      "A long, sandy bay",
      "Close to Mirissa and Galle",
    ],
    bestTime: "November to April.",
    fromKandy: "About 4 hours by road (via the expressway)",
    tips: ["Lessons are best in the morning", "Use reef-safe sun cream"],
  },
  "arugam-bay": {
    overview:
      "Arugam Bay on the east coast is a world-famous surf point with a laid-back village feel. Outside the surf, you can go on safari at Kumana, see elephants at the lagoons, or visit quiet temples in the jungle.",
    highlights: [
      "One of Asia's best-known surf points",
      "Relaxed village with cafés",
      "Kumana and Lahugala parks nearby",
      "Lagoon safaris and elephant spotting",
    ],
    bestTime: "May to October.",
    fromKandy: "About 5–6 hours by road",
    tips: ["Surf breaks suit all levels, from beginners to experts", "Combine with a Kumana safari"],
  },
  unawatuna: {
    overview:
      "Unawatuna is a sheltered, curved bay a few minutes from Galle Fort. The calm water is good for swimming and snorkelling, and the Japanese Peace Pagoda and Jungle Beach are a short walk away.",
    highlights: [
      "Calm water for swimming",
      "Snorkelling on the reef",
      "Jungle Beach and the Peace Pagoda",
      "Close to Galle Fort",
    ],
    bestTime: "November to April.",
    fromKandy: "About 3.5–4 hours by road",
    tips: ["Good base for visiting Galle", "Sunset from the Peace Pagoda is lovely"],
  },
  mirissa: {
    overview:
      "Mirissa is a palm-backed beach on the south coast and Sri Lanka's best-known spot for whale watching. Morning boat trips go out to look for blue whales and dolphins in season, and Coconut Tree Hill gives a classic view over the bay.",
    highlights: [
      "Blue whale and dolphin watching",
      "Coconut Tree Hill viewpoint",
      "Palm-lined beach with cafés",
      "Close to Weligama surf",
    ],
    bestTime: "November to April (whale season is roughly December to April).",
    fromKandy: "About 4 hours by road",
    tips: ["Choose a responsible whale-watching operator", "Seasickness tablets help on the boat"],
  },
  nilaveli: {
    overview:
      "Nilaveli is a long, quiet stretch of white sand north of Trincomalee. Boats run from the beach to Pigeon Island National Park, one of the best places in Sri Lanka to snorkel among coral, reef fish and blacktip reef sharks.",
    highlights: [
      "Long, quiet white-sand beach",
      "Snorkelling at Pigeon Island",
      "Calm, clear water in season",
      "Close to Trincomalee's temples",
    ],
    bestTime: "May to September.",
    fromKandy: "About 4 hours by road",
    tips: ["Pigeon Island trips are best in the morning", "Please don't touch the coral"],
  },
  hikkaduwa: {
    overview:
      "Hikkaduwa is a lively beach town on the south-west coast with a shallow reef just offshore. Sea turtles often feed close to the beach, and there are glass-bottom boats, snorkelling and beginner surf.",
    highlights: [
      "Sea turtles close to shore",
      "Coral reef for snorkelling",
      "Lively beach town",
      "Beginner surf breaks",
    ],
    bestTime: "November to April.",
    fromKandy: "About 3.5–4 hours by road",
    tips: ["Watch turtles from a distance and don't feed them", "Combine with Galle and Ambalangoda masks"],
  },
  bentota: {
    overview:
      "Bentota has golden sand where the Bentota river meets the sea. It's a relaxed resort area with river safaris, water sports and nearby gardens designed by Sri Lanka's famous architects Geoffrey Bawa (Lunuganga) and his brother Bevis Bawa (Brief Garden).",
    highlights: [
      "Wide, golden beach",
      "Bentota river and Madu Ganga boat safaris",
      "Water sports",
      "Lunuganga and Brief Garden",
    ],
    bestTime: "November to April.",
    fromKandy: "About 3–3.5 hours by road",
    tips: ["A good first or last beach stop, close to the airport", "Book garden visits ahead"],
  },
  pasikudah: {
    overview:
      "Pasikudah on the east coast is a huge, shallow bay protected by a reef, where you can wade far out into calm, clear water. It's one of the safest places in Sri Lanka for families and less confident swimmers.",
    highlights: [
      "Calm, shallow water far from shore",
      "Great for families",
      "Clear water in season",
      "Quiet resort area",
    ],
    bestTime: "May to September.",
    fromKandy: "About 4 hours by road",
    tips: ["Bring water shoes for the reef areas", "Combine with Batticaloa's lagoon and fort"],
  },
  tangalle: {
    overview:
      "Tangalle on the deep south coast has quiet, wide beaches and small coves. Nearby, the Rekawa beach is a nesting site for sea turtles, and the Mulkirigala rock temple has cave shrines high up on a rock.",
    highlights: [
      "Quiet, wide beaches",
      "Turtle nesting at Rekawa (night watch)",
      "Mulkirigala rock temple",
      "Fewer crowds than the south-west",
    ],
    bestTime: "November to April.",
    fromKandy: "About 4.5 hours by road",
    tips: ["Some beaches have strong currents: swim only where it's safe", "Turtle watching is at night with a conservation group"],
  },
  uppuveli: {
    overview:
      "Uppuveli is a relaxed beach close to Trincomalee town, with its old harbour, Fort Frederick and the clifftop Koneswaram Hindu temple. In season, boats go out from Trincomalee to look for whales and dolphins.",
    highlights: [
      "Relaxed beach near town",
      "Koneswaram temple on Swami Rock",
      "Fort Frederick and the harbour",
      "Whale and dolphin watching in season",
    ],
    bestTime: "May to September (whale watching roughly March to August).",
    fromKandy: "About 4 hours by road",
    tips: ["Dress modestly for the temple visit", "Combine with Pigeon Island at Nilaveli"],
  },
};
