// Photos with past guests, shown in the "Travellers we've guided" wall (home + About).
// Files live in public/images/guests. Only add photos the guests are happy to have online.

export interface GuestPhoto {
  src: string;
  width: number;
  height: number;
  caption: string;
}

const g = (n: number, width: number, height: number, caption: string): GuestPhoto => ({
  src: `/images/guests/guests-${String(n).padStart(2, "0")}.jpg`,
  width,
  height,
  caption,
});

const L = [1400, 1050] as const; // landscape 4:3
const P = [1050, 1400] as const; // portrait 3:4

export const guestPhotos: GuestPhoto[] = [
  g(5, 1400, 1131, "Sigiriya at golden hour"),
  g(20, ...L, "Labookellie tea estate"),
  g(25, 1400, 1176, "Relaxing between adventures"),
  g(4, ...L, "Up close with the elephants"),
  g(9, ...L, "Waterfall selfie stop"),
  g(12, ...L, "Dambulla cave temple"),
  g(21, ...L, "Morning hike in the hills"),
  g(6, 1400, 933, "Sigiriya water gardens"),
  g(23, ...P, "Chasing waterfalls"),
  g(2, ...L, "Tea and cake with a view"),
  g(19, ...L, "Walking the paddy fields"),
  g(10, ...L, "Tea country viewpoint"),
  g(1, 1400, 934, "Spotting wildlife on safari"),
  g(8, ...P, "Waterfall in the hill country"),
  g(14, ...L, "Above the tea terraces"),
  g(3, ...L, "Views across the valley"),
  g(22, ...L, "Dinner after a big day"),
  g(13, ...P, "At the Dambulla rock"),
  g(15, ...L, "King coconut by the roadside"),
  g(11, ...L, "Under the falls"),
  g(24, ...P, "Tea estate stop"),
  g(18, ...L, "Welcome to Sri Lanka"),
  g(16, ...P, "First king coconut"),
  g(7, 1400, 933, "Smiles on the temple trail"),
  g(17, ...L, "Start of the trip"),
];
