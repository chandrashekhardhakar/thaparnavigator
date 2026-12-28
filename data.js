// Ye sab DUMMY locations hain. Campus jaake sahi karni hain.
const places = [
  { name: "Main Gate", lat: 30.3535, lng: 76.3630 },
  { name: "Library",   lat: 30.3560, lng: 76.3655 },
  { name: "Canteen",   lat: 30.3570, lng: 76.3670 },
  { name: "Hostel",    lat: 30.3545, lng: 76.3680 }
];
// Dummy mod/chauraahe
const junctions = [
  { name: "J1", lat: 30.3548, lng: 76.3643 },
  { name: "J2", lat: 30.3560, lng: 76.3670 }
];

// Kaunsa point kisse juda hai
const paths = [
  ["Main Gate", "J1"],
  ["J1", "Library"],
  ["J1", "J2"],
  ["Library", "Canteen"],
  ["J2", "Canteen"],
  ["J2", "Hostel"]
];