// All resort content lives here — edit this file to update text, rooms, photos or contact details.

export const contact = {
  name: "Ocean Breeze Beach Resort",
  phones: [
    { label: "+91 94043 28158", tel: "+919404328158" },
    { label: "+91 92715 85970", tel: "+919271585970" },
  ],
  whatsapp: "919404328158",
  address: "Bhandrawada, Murud Road, Murud, Dapoli, Ratnagiri, Maharashtra 415713",
  mapsLink: "https://maps.app.goo.gl/5B4fQjnqsaBsxJTK7",
  mapsEmbed:
    "https://maps.google.com/maps?q=Ocean%20Breeze%20Beach%20Resort%2C%20Bhandrawada%2C%20Murud%2C%20Maharashtra%20415713&z=15&output=embed",
  checkIn: "1:00 PM",
  checkOut: "10:30 AM",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#amenities", label: "Amenities" },
  { href: "#rooms", label: "Rooms" },
  { href: "#gallery", label: "Gallery" },
  { href: "#location", label: "Location" },
];

export const heroSlides = [
  { src: "/images/IMG_9419.jpg", alt: "Rainbow-painted palms in front of Ocean Breeze Beach Resort" },
  { src: "/images/IMG_9385.jpg", alt: "Colourful two-storey cottages among coconut palms" },
  { src: "/images/IMG_9480.jpg", alt: "Graffiti mural lounge at the resort reception" },
];

export type IconName =
  | "pool" | "beach" | "food" | "leaf" | "home" | "car" | "clock" | "games" | "waves";

export const highlights: { icon: IconName; title: string; text: string; tone: Tone }[] = [
  { icon: "waves", title: "3 min", text: "to Murud Beach", tone: "lagoon" },
  { icon: "pool", title: "Swimming Pool", text: "for kids & adults", tone: "coral" },
  { icon: "home", title: "Sea View", text: "colourful cottages", tone: "sun" },
  { icon: "food", title: "Konkan Cuisine", text: "in-house restaurant", tone: "pink" },
];

export type Tone = "lagoon" | "coral" | "sun" | "pink" | "aqua";

export const amenities: { icon: IconName; title: string; text: string; tone: Tone }[] = [
  { icon: "pool", title: "Swimming Pool", text: "Cool off in our sparkling pool, surrounded by palms and loungers.", tone: "lagoon" },
  { icon: "beach", title: "Near the Beach", text: "Murud Beach is a 3-minute drive; Karde and Harnai are close by.", tone: "sun" },
  { icon: "food", title: "Restaurant", text: "Ukadiche modak, kombdi vade, fresh fish thalis and solkadhi.", tone: "coral" },
  { icon: "leaf", title: "Garden Lawns", text: "Lush lawns and murals — perfect for kids, photos and evening chai.", tone: "pink" },
  { icon: "home", title: "Sea View Rooms", text: "Bright, airy rooms for couples, friends and big families.", tone: "aqua" },
  { icon: "car", title: "Free Parking", text: "Spacious, secure on-site parking for cars and groups.", tone: "sun" },
  { icon: "clock", title: "24-Hour Desk", text: "Our friendly team is around the clock to help with anything.", tone: "coral" },
  { icon: "games", title: "Indoor Games Zone", text: "Chess, carrom and board games for rainy afternoons and family fun.", tone: "lagoon" },
];

export const rooms = [
  {
    name: "Deluxe Room",
    tag: "Couples",
    tone: "aqua" as Tone,
    img: "/images/IMG_9444.jpg",
    alt: "Deluxe room with double bed and air conditioning",
    text: "A cosy, bright air-conditioned room for two with a TV, kettle and complimentary tea & coffee.",
    features: ["2 Guests", "AC", "LED TV", "Tea & coffee"],
  },
  {
    name: "Superior Balcony Room",
    tag: "Most loved",
    tone: "sun" as Tone,
    img: "/images/IMG_9467.jpg",
    alt: "Superior room with stone-textured feature wall and king bed",
    text: "Our stylish stone-wall rooms with a private balcony looking out over the coconut palms.",
    features: ["Up to 5", "Private balcony", "AC", "Palm views"],
  },
  {
    name: "Family Room",
    tag: "Families",
    tone: "pink" as Tone,
    img: "/images/IMG_9449.jpg",
    alt: "Family room with extra bed",
    text: "Room to spread out for the whole family, steps from the garden lawn and pool.",
    features: ["4–5 Guests", "Extra bed", "AC", "Garden access"],
  },
];

export const explore = [
  { dist: "3", title: "Murud Beach", text: "Long, clean golden sands and calm waters — ideal for sunset walks.", tone: "lagoon" as Tone },
  { dist: "9", title: "Karde Beach", text: "Famous for dolphin-spotting boat rides and water sports.", tone: "coral" as Tone },
  { dist: "15", title: "Harnai & Suvarnadurg", text: "Bustling fish market and a sea fort rising straight from the waves.", tone: "sun" as Tone },
  { dist: "2", title: "Shriram Temple", text: "A peaceful village temple right by the resort, in the heart of old Murud.", tone: "pink" as Tone },
];

export type GalleryCat = "resort" | "rooms" | "garden" | "dining";

export const galleryFilters: { key: "all" | GalleryCat; label: string }[] = [
  { key: "all", label: "All" },
  { key: "resort", label: "Resort" },
  { key: "rooms", label: "Rooms" },
  { key: "garden", label: "Garden & Art" },
  { key: "dining", label: "Lounge & Dining" },
];

// Order = display order; the first 16 show before "Show all photos".
export const gallery: { src: string; cat: GalleryCat; alt: string }[] = [
  { src: "IMG_9419.jpg", cat: "resort", alt: "Rainbow-painted coconut palms in front of the resort blocks" },
  { src: "IMG_9480.jpg", cat: "dining", alt: "Graffiti mural lounge with blue sofas at reception" },
  { src: "IMG_9467.jpg", cat: "rooms", alt: "Superior room with stone-textured feature wall" },
  { src: "IMG_9385.jpg", cat: "resort", alt: "Orange and pink two-storey cottages with painted palm trunks" },
  { src: "IMG_9394.jpg", cat: "garden", alt: "Cottage with a hand-painted bird mural" },
  { src: "IMG_9455.jpg", cat: "rooms", alt: "Purple balcony with chairs overlooking coconut palms" },
  { src: "IMG_9610.jpg", cat: "dining", alt: "Open-air restaurant lit up in the evening" },
  { src: "IMG_9397.jpg", cat: "resort", alt: "Turquoise and lime green room block with balconies" },
  { src: "IMG_9412.jpg", cat: "garden", alt: "Rock garden with Buddha statue and parrot mural" },
  { src: "IMG_9376.jpg", cat: "resort", alt: "Colourful resort building framed by palms" },
  { src: "IMG_9470.jpg", cat: "rooms", alt: "Bright room with balcony door and palm view" },
  { src: "IMG_9396.jpg", cat: "garden", alt: "Jungle-themed mural on a ground-floor verandah" },
  { src: "IMG_9420.jpg", cat: "resort", alt: "Striped garden planters and rainbow palms" },
  { src: "IMG_9432.jpg", cat: "dining", alt: "Indoor games zone with chess and carrom" },
  { src: "IMG_9393.jpg", cat: "garden", alt: "Stone pathway through the palm garden" },
  { src: "IMG_9370.jpg", cat: "resort", alt: "Ocean Breeze Beach Resort signboard at reception" },
  { src: "IMG_9413.jpg", cat: "resort", alt: "Resort courtyard with colourful flower beds" },
  { src: "IMG_9444.jpg", cat: "rooms", alt: "Deluxe room with double bed and air conditioning" },
  { src: "IMG_9406.jpg", cat: "garden", alt: "Wildcat mural beside a room entrance" },
  { src: "IMG_9481.jpg", cat: "dining", alt: "Reception lounge with Konkan menu board" },
  { src: "IMG_9418.jpg", cat: "resort", alt: "Paved walkway past painted palms" },
  { src: "IMG_9395.jpg", cat: "garden", alt: "Green lawn and garden cottages" },
  { src: "IMG_9468.jpg", cat: "rooms", alt: "King bed with wardrobe and mirror" },
  { src: "IMG_9483.jpg", cat: "resort", alt: "Signpost to the cottages, rooms and beach" },
  { src: "IMG_9611.jpg", cat: "dining", alt: "Restaurant tables at night" },
  { src: "IMG_9380.jpg", cat: "resort", alt: "Resort building with multi-coloured balconies" },
  { src: "IMG_9398.jpg", cat: "garden", alt: "Garden cottages beneath tall coconut palms" },
  { src: "IMG_9447.jpg", cat: "rooms", alt: "Room with golden curtains and tea station" },
  { src: "IMG_9421.jpg", cat: "resort", alt: "Geometric-painted cottage with garden bed" },
  { src: "IMG_9484.jpg", cat: "garden", alt: "Sunny palm-lined garden walkway" },
  { src: "IMG_9466.jpg", cat: "rooms", alt: "Spacious room with stone wall and balcony" },
  { src: "IMG_9375.jpg", cat: "resort", alt: "Palm-shaded resort lane" },
  { src: "IMG_9407.jpg", cat: "garden", alt: "Red-leaf hedges in the garden" },
  { src: "IMG_9612.jpg", cat: "dining", alt: "Evening ambience in the restaurant" },
  { src: "IMG_9392.jpg", cat: "resort", alt: "Corner cottage with painted planter" },
  { src: "IMG_9471.jpg", cat: "rooms", alt: "Room with window onto palm trees" },
  { src: "IMG_9411.jpg", cat: "garden", alt: "Buddha statue on a rock garden" },
  { src: "IMG_9416.jpg", cat: "resort", alt: "Mosaic-painted cottage under palms" },
  { src: "IMG_9445.jpg", cat: "rooms", alt: "Double bed with navy cushions" },
  { src: "IMG_9410.jpg", cat: "garden", alt: "Rock feature in front of the room block" },
  { src: "IMG_9405.jpg", cat: "resort", alt: "Yellow and purple room facade" },
  { src: "IMG_9472.jpg", cat: "rooms", alt: "Room with ceiling fan and balcony access" },
  { src: "IMG_9360.jpg", cat: "resort", alt: "Reception building amid palms" },
  { src: "IMG_9446.jpg", cat: "rooms", alt: "Cosy room with curtains and AC" },
  { src: "IMG_9361.jpg", cat: "resort", alt: "Reception steps and signboard" },
  { src: "IMG_9469.jpg", cat: "rooms", alt: "Bedside tea and coffee set-up" },
  { src: "IMG_9349.jpg", cat: "resort", alt: "Striped colourful cottage by the entrance drive" },
  { src: "IMG_9448.jpg", cat: "rooms", alt: "Room with large window and curtains" },
  { src: "IMG_9350.jpg", cat: "resort", alt: "Entrance drive with painted palm trunks" },
  { src: "IMG_9452.jpg", cat: "rooms", alt: "Bright room with microwave and AC" },
  { src: "IMG_9342.jpg", cat: "resort", alt: "Ocean Breeze roadside signboard" },
  { src: "IMG_9449.jpg", cat: "rooms", alt: "Room with extra bed and welcome tray" },
  { src: "IMG_9351.jpg", cat: "resort", alt: "Parking area under coconut palms" },
  { src: "IMG_9451.jpg", cat: "rooms", alt: "Kettle and complimentary tea tray" },
  { src: "IMG_9473.jpg", cat: "rooms", alt: "Room wardrobe and mirror" },
];

// Tailwind classes per colour tone (kept as full strings so Tailwind can detect them)
export const toneSoft: Record<Tone, string> = {
  lagoon: "bg-[#d6f6f4] text-sea",
  coral: "bg-[#ffe1db] text-coral",
  sun: "bg-[#fff0c7] text-[#c98a00]",
  pink: "bg-[#ffe3ea] text-[#e0557a]",
  aqua: "bg-[#dbfaf7] text-sea",
};
export const toneSolid: Record<Tone, string> = {
  lagoon: "bg-lagoon",
  coral: "bg-coral",
  sun: "bg-sun",
  pink: "bg-pink",
  aqua: "bg-aqua",
};
export const toneText: Record<Tone, string> = {
  lagoon: "text-lagoon",
  coral: "text-coral",
  sun: "text-[#e0a400]",
  pink: "text-[#e0557a]",
  aqua: "text-sea",
};
export const toneBorder: Record<Tone, string> = {
  lagoon: "border-lagoon",
  coral: "border-coral",
  sun: "border-sun",
  pink: "border-pink",
  aqua: "border-aqua",
};
