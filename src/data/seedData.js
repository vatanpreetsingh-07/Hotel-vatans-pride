export const MENU_ITEMS = [
  { id: 1, name: "Classic Crewneck Tee", category: "T-Shirts", price: 499, veg: true, desc: "100% combed cotton, breathable, pre-shrunk daily wear crewneck t-shirt." },
  { id: 2, name: "Heavyweight Oversized Tee", category: "Oversized", price: 699, veg: true, desc: "240 GSM heavy cotton loop knit, relaxed loose fit for streetwear fashion." },
  { id: 3, name: "Cozy Premium Hoodie", category: "Hoodies", price: 1299, veg: true, desc: "320 GSM fleece lined hoodie, soft inner feel, spacious double-lined hood." },
  { id: 4, name: "Vintage Wash Tee", category: "T-Shirts", price: 599, veg: true, desc: "Mineral acid-washed finish giving a retro distressed look. Ultra soft fabric." },
  { id: 5, name: "Classic Sweatshirt", category: "Hoodies", price: 999, veg: true, desc: "Ribbed crewneck sweater, relaxed sleeves, versatile and warm fleece blend." },
  { id: 6, name: "Drop Shoulder Crop Tee", category: "Oversized", price: 450, veg: true, desc: "Trendy cropped design with drop shoulder silhouette, premium cotton blend." },
  { id: 7, name: "Full Sleeve Henley Tee", category: "T-Shirts", price: 650, veg: true, desc: "Three-button neckline, comfortable full sleeves, ideal for layering." },
  { id: 8, name: "Premium Canvas Tote", category: "Accessories", price: 290, veg: true, desc: "Durable canvas shopper bag, perfect for prints and everyday carrying." },
  { id: 9, name: "Classic Snapback Cap", category: "Accessories", price: 390, veg: false, desc: "Structured 6-panel dome, adjustable snap back closure, premium quality mesh." },
  { id: 10, name: "Reflective Joggers", category: "Bottoms", price: 890, veg: true, desc: "Cotton fleece sweatpants with custom print-ready leg panels and pocket details." }
];

export const ROOM_TYPES = {
  Standard: { rate: 1499 }, // Pricing for standard drops
  Deluxe: { rate: 2499 },   // Pricing for deluxe drops
  Suite: { rate: 4999 },    // Pricing for suite/hoodie drops
};

export function seedRooms() {
  const layout = [
    { floor: 1, type: "Standard", nums: [101, 102, 103, 104] },
    { floor: 2, type: "Deluxe", nums: [201, 202, 203, 204] },
    { floor: 3, type: "Suite", nums: [301, 302, 303, 304] },
  ];
  const bookedSeed = {};
  const rooms = [];
  layout.forEach((f) => {
    f.nums.forEach((n) => {
      rooms.push({
        number: n,
        floor: f.floor,
        type: f.type,
        rate: ROOM_TYPES[f.type].rate,
        status: bookedSeed[n] ? "booked" : "empty",
        guest: bookedSeed[n] || null,
      });
    });
  });
  return rooms;
}

export const EMPLOYEES = [
  { id: "OWNER", name: "Vatan Preet Singh", role: "Owner & Manager", password: "VatanPride@2026" },
];
