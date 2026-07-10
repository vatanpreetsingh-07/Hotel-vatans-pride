export const MENU_ITEMS = [
  { id: 1, name: "Paneer Tikka Masala", category: "Main Course", price: 280, veg: true, desc: "Cottage cheese in a smoky tomato-cashew gravy." },
  { id: 2, name: "Butter Chicken", category: "Main Course", price: 340, veg: false, desc: "Slow-simmered tomato butter curry, tandoor chicken." },
  { id: 3, name: "Dal Makhani", category: "Main Course", price: 220, veg: true, desc: "Black lentils, butter and cream, simmered overnight." },
  { id: 4, name: "Tandoori Roti", category: "Breads", price: 35, veg: true, desc: "Whole wheat bread from the clay oven." },
  { id: 5, name: "Garlic Naan", category: "Breads", price: 60, veg: true, desc: "Leavened flatbread, roasted garlic and butter." },
  { id: 6, name: "Veg Biryani", category: "Rice", price: 260, veg: true, desc: "Basmati layered with saffron and seasonal vegetables." },
  { id: 7, name: "Chicken Biryani", category: "Rice", price: 320, veg: false, desc: "Hyderabadi-style dum biryani, raita on the side." },
  { id: 8, name: "Cold Coffee", category: "Beverages", price: 120, veg: true, desc: "House blend, chilled and whipped." },
  { id: 9, name: "Masala Chai", category: "Beverages", price: 60, veg: true, desc: "Spiced Assam tea, hotel house blend." },
  { id: 10, name: "Gulab Jamun", category: "Desserts", price: 110, veg: true, desc: "Milk dumplings in cardamom syrup, two pieces." },
  { id: 11, name: "Continental Breakfast", category: "Breakfast", price: 250, veg: true, desc: "Toast, eggs to order, seasonal fruit, juice." },
  { id: 12, name: "Club Sandwich", category: "Snacks", price: 190, veg: false, desc: "Triple-decker, chicken and egg, served with fries." },
];

export const ROOM_TYPES = {
  Standard: { rate: 3500 },
  Deluxe: { rate: 5200 },
  Suite: { rate: 8800 },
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

