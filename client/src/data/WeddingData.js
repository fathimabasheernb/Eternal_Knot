
// ==========================================
// VENUE IMAGES
// ==========================================

import image1 from "../assets/ven.png";
import image2 from "../assets/ven1.png";
import image3 from "../assets/ven2.png";
import image4 from "../assets/ven3.png";
import image5 from "../assets/ven4.png";
import image6 from "../assets/ven5.png";
import image7 from "../assets/ven6.png";
import image8 from "../assets/ven7.png";

import image9 from "../assets/ven.png";
import image10 from "../assets/ven2.png";
import image11 from "../assets/ven4.png";
import image12 from "../assets/ven6.png";
import image13 from "../assets/ven7.png";

// ==========================================
// EXISTING VENDOR IMAGES
// ==========================================

import imgImage from "../assets/food.png";
import weddingImage from "../assets/cop.png";
import weddingImage3 from "../assets/food1.png";
import weddingImage5 from "../assets/decor1.png";

// ==========================================
// CATEGORY IMAGES
// ==========================================

import venueCategoryImage from "../assets/ven.png";
import decorationCategoryImage from "../assets/decor.png";
import cateringCategoryImage from "../assets/food.png";
import entertainmentCategoryImage from "../assets/cop2.png";
import floristCategoryImage from "../assets/decor4.png";
import giftsCategoryImage from "../assets/decor5.png";
import jewelleryCategoryImage from "../assets/cop4.png";
import makeupCategoryImage from "../assets/cop1.png";
import mehendiCategoryImage from "../assets/decor2.png";
import photographyCategoryImage from "../assets/cop3.png";
import plannerCategoryImage from "../assets/decor1.png";
import bridalWearCategoryImage from "../assets/ven7.png";

// ==========================================
// PACKAGE HELPER
// ==========================================

const createPackage = (name, price, description, features = []) => ({
  name,
  price,
  description,
  features,
});

// ==========================================
// VENUES
// ==========================================

export const venues = [
  {
    id: "1",
    name: "Grand Palace Auditorium",
    location: "Thrissur, Kerala",
    category: "Auditorium",
    rating: 4.9,
    reviews: 128,
    price: 85000,
    capacity: "1000 Guests",
    featured: true,
    image: image1,
    gallery: [image1, image2, image3],
    description:
      "A spacious and elegant wedding destination designed to host unforgettable celebrations. Enjoy beautiful interiors, excellent facilities and a comfortable experience for your guests.",
    facilities: [
      "Air Conditioning",
      "Parking",
      "Bridal Room",
      "Dining Hall",
      "Stage Decoration",
      "Power Backup",
    ],
    eventTypes: ["Wedding", "Reception", "Engagement", "Birthday"],
    address: "Thrissur, Kerala",
    phone: "+91 98765 43210",
    email: "grandpalace@example.com",
  },

  {
    id: "2",
    name: "Royal Orchid Convention Centre",
    location: "Kochi, Kerala",
    category: "Convention Centre",
    rating: 4.8,
    reviews: 96,
    price: 120000,
    capacity: "1500 Guests",
    featured: true,
    image: image2,
    gallery: [image2, image4, image5],
    description:
      "An elegant convention destination offering sophisticated spaces for grand weddings and memorable celebrations.",
    facilities: [
      "Air Conditioning",
      "Valet Parking",
      "Luxury Suites",
      "Dining Hall",
      "Generator",
      "Decoration",
    ],
    eventTypes: ["Wedding", "Reception", "Engagement"],
    address: "Kochi, Kerala",
    phone: "+91 98765 43211",
    email: "royalorchid@example.com",
  },

  {
    id: "3",
    name: "The Heritage Wedding Hall",
    location: "Calicut, Kerala",
    category: "Wedding Hall",
    rating: 4.7,
    reviews: 84,
    price: 65000,
    capacity: "800 Guests",
    featured: false,
    image: image3,
    gallery: [image3, image6, image7],
    description:
      "A charming wedding hall combining traditional elegance with modern amenities for beautiful celebrations.",
    facilities: [
      "Air Conditioning",
      "Parking",
      "Dining Area",
      "Bridal Room",
      "Stage",
    ],
    eventTypes: ["Wedding", "Reception", "Engagement"],
    address: "Calicut, Kerala",
    phone: "+91 98765 43212",
    email: "heritage@example.com",
  },

  {
    id: "4",
    name: "Blossom Garden Resort",
    location: "Palakkad, Kerala",
    category: "Resort",
    rating: 4.9,
    reviews: 112,
    price: 150000,
    capacity: "600 Guests",
    featured: true,
    image: image4,
    gallery: [image4, image8, image9],
    description:
      "Celebrate your special day surrounded by beautiful landscapes and peaceful outdoor spaces.",
    facilities: [
      "Garden Venue",
      "Guest Rooms",
      "Swimming Pool",
      "Parking",
      "Catering",
      "Photography Space",
    ],
    eventTypes: ["Outdoor Wedding", "Reception", "Engagement"],
    address: "Palakkad, Kerala",
    phone: "+91 98765 43213",
    email: "blossom@example.com",
  },

  {
    id: "5",
    name: "Crystal Grand Convention",
    location: "Trivandrum, Kerala",
    category: "Convention Centre",
    rating: 4.8,
    reviews: 75,
    price: 95000,
    capacity: "1200 Guests",
    featured: false,
    image: image5,
    gallery: [image5, image10, image11],
    description:
      "A contemporary venue with spacious interiors and flexible event spaces for celebrations of every size.",
    facilities: [
      "Air Conditioning",
      "Parking",
      "Dining Hall",
      "Bridal Suite",
      "Sound System",
    ],
    eventTypes: ["Wedding", "Reception", "Corporate Events"],
    address: "Trivandrum, Kerala",
    phone: "+91 98765 43214",
    email: "crystalgrand@example.com",
  },

  {
    id: "6",
    name: "Lakeview Palace Resort",
    location: "Alappuzha, Kerala",
    category: "Resort",
    rating: 4.9,
    reviews: 103,
    price: 180000,
    capacity: "500 Guests",
    featured: true,
    image: image6,
    gallery: [image6, image12, image13],
    description:
      "A picturesque celebration destination offering scenic surroundings and a peaceful atmosphere.",
    facilities: [
      "Lake View",
      "Guest Accommodation",
      "Garden",
      "Parking",
      "Catering",
    ],
    eventTypes: [
      "Destination Wedding",
      "Outdoor Wedding",
      "Reception",
    ],
    address: "Alappuzha, Kerala",
    phone: "+91 98765 43215",
    email: "lakeview@example.com",
  },

  {
    id: "7",
    name: "Imperial Wedding Auditorium",
    location: "Malappuram, Kerala",
    category: "Auditorium",
    rating: 4.6,
    reviews: 67,
    price: 55000,
    capacity: "700 Guests",
    featured: false,
    image: image7,
    gallery: [image7, image1, image9],
    description:
      "A comfortable and spacious auditorium suitable for traditional weddings and family celebrations.",
    facilities: [
      "Air Conditioning",
      "Parking",
      "Dining Hall",
      "Stage",
      "Generator",
    ],
    eventTypes: ["Wedding", "Reception", "Engagement"],
    address: "Malappuram, Kerala",
    phone: "+91 98765 43216",
    email: "imperial@example.com",
  },

  {
    id: "8",
    name: "Golden Crown Wedding Centre",
    location: "Kottayam, Kerala",
    category: "Wedding Hall",
    rating: 4.8,
    reviews: 89,
    price: 78000,
    capacity: "900 Guests",
    featured: false,
    image: image8,
    gallery: [image8, image2, image10],
    description:
      "A refined wedding venue offering beautiful spaces and practical amenities for your special occasion.",
    facilities: [
      "Air Conditioning",
      "Parking",
      "Bridal Room",
      "Dining",
      "Decoration",
    ],
    eventTypes: ["Wedding", "Reception", "Engagement"],
    address: "Kottayam, Kerala",
    phone: "+91 98765 43217",
    email: "goldencrown@example.com",
  },

  {
    id: "9",
    name: "Palm Grove Celebration Resort",
    location: "Kannur, Kerala",
    category: "Resort",
    rating: 4.7,
    reviews: 59,
    price: 110000,
    capacity: "450 Guests",
    featured: true,
    image: image9,
    gallery: [image9, image3, image11],
    description:
      "A beautiful resort setting for intimate weddings and relaxed celebrations with family and friends.",
    facilities: [
      "Garden",
      "Guest Rooms",
      "Parking",
      "Catering",
      "Outdoor Stage",
    ],
    eventTypes: [
      "Outdoor Wedding",
      "Destination Wedding",
      "Reception",
    ],
    address: "Kannur, Kerala",
    phone: "+91 98765 43218",
    email: "palmgrove@example.com",
  },

  {
    id: "10",
    name: "Majestic Diamond Auditorium",
    location: "Ernakulam, Kerala",
    category: "Auditorium",
    rating: 4.8,
    reviews: 92,
    price: 90000,
    capacity: "1100 Guests",
    featured: false,
    image: image10,
    gallery: [image10, image4, image12],
    description:
      "A modern auditorium with versatile event spaces and comfortable arrangements for large gatherings.",
    facilities: [
      "Air Conditioning",
      "Parking",
      "Dining Hall",
      "Bridal Room",
      "Sound System",
    ],
    eventTypes: ["Wedding", "Reception", "Engagement"],
    address: "Ernakulam, Kerala",
    phone: "+91 98765 43219",
    email: "majestic@example.com",
  },

  {
    id: "11",
    name: "Silver Oak Convention Hall",
    location: "Kozhikode, Kerala",
    category: "Convention Centre",
    rating: 4.7,
    reviews: 71,
    price: 70000,
    capacity: "850 Guests",
    featured: false,
    image: image11,
    gallery: [image11, image5, image13],
    description:
      "A welcoming venue offering flexible arrangements for traditional and contemporary wedding celebrations.",
    facilities: [
      "Air Conditioning",
      "Parking",
      "Dining Hall",
      "Stage",
      "Power Backup",
    ],
    eventTypes: ["Wedding", "Reception", "Engagement"],
    address: "Kozhikode, Kerala",
    phone: "+91 98765 43220",
    email: "silveroak@example.com",
  },

  {
    id: "12",
    name: "Serenity Garden Wedding Venue",
    location: "Wayanad, Kerala",
    category: "Garden Venue",
    rating: 4.9,
    reviews: 64,
    price: 135000,
    capacity: "400 Guests",
    featured: true,
    image: image12,
    gallery: [image12, image6, image8],
    description:
      "An intimate garden destination surrounded by natural beauty, perfect for unforgettable outdoor weddings.",
    facilities: [
      "Garden",
      "Outdoor Stage",
      "Guest Rooms",
      "Parking",
      "Photography Space",
    ],
    eventTypes: [
      "Outdoor Wedding",
      "Destination Wedding",
      "Engagement",
    ],
    address: "Wayanad, Kerala",
    phone: "+91 98765 43221",
    email: "serenity@example.com",
  },
];

// ==========================================
// WEDDING CATEGORIES
// ==========================================

export const categories = [
  {
    id: "venues",
    name: "Venues",
    description:
      "Discover beautiful wedding venues for your special day.",
    image: venueCategoryImage,
    subcategories: [
      "Auditoriums",
      "Convention Centres",
      "Wedding Halls",
      "Resorts",
      "Garden Venues",
      "Beach Venues",
    ],
  },

  {
    id: "decoration",
    name: "Decoration",
    description:
      "Transform your wedding into a beautiful celebration.",
    image: decorationCategoryImage,
    subcategories: [
      "Stage Decoration",
      "Floral Decoration",
      "Mandap Decoration",
      "Entrance Decoration",
      "Lighting Decoration",
      "Table Decoration",
    ],
  },

  {
    id: "catering",
    name: "Catering",
    description:
      "Explore delicious wedding menus and catering services.",
    image: cateringCategoryImage,
    subcategories: [
      "Kerala Sadhya",
      "Traditional Catering",
      "Buffet Catering",
      "Live Food Counters",
      "Dessert Counters",
      "Wedding Cakes",
    ],
  },

  {
    id: "photography",
    name: "Photography",
    description:
      "Find professionals to capture your beautiful memories.",
    image: photographyCategoryImage,
    subcategories: [
      "Wedding Photography",
      "Candid Photography",
      "Cinematic Videography",
      "Pre-Wedding Shoots",
      "Drone Photography",
      "Traditional Photography",
    ],
  },

  {
    id: "makeup",
    name: "Makeup",
    description:
      "Discover talented bridal makeup artists.",
    image: makeupCategoryImage,
    subcategories: [
      "Bridal Makeup",
      "HD Makeup",
      "Airbrush Makeup",
      "Engagement Makeup",
      "Reception Makeup",
      "Party Makeup",
    ],
  },

  {
    id: "mehendi",
    name: "Mehendi",
    description:
      "Find beautiful mehendi designs and artists.",
    image: mehendiCategoryImage,
    subcategories: [
      "Bridal Mehendi",
      "Arabic Mehendi",
      "Traditional Mehendi",
      "Minimal Mehendi",
      "Engagement Mehendi",
    ],
  },

  {
    id: "bridal-wear",
    name: "Bridal Wear",
    description:
      "Explore beautiful bridal outfits and wedding collections.",
    image: bridalWearCategoryImage,
    subcategories: [
      "Bridal Lehengas",
      "Wedding Sarees",
      "Reception Gowns",
      "Engagement Dresses",
      "Groom Wear",
      "Custom Bridal Outfits",
    ],
  },

  {
    id: "jewellery",
    name: "Jewellery",
    description:
      "Discover elegant bridal jewellery collections.",
    image: jewelleryCategoryImage,
    subcategories: [
      "Bridal Jewellery",
      "Gold Jewellery",
      "Diamond Jewellery",
      "Temple Jewellery",
      "Artificial Jewellery",
      "Jewellery Rental",
    ],
  },

  {
    id: "entertainment",
    name: "Entertainment",
    description:
      "Make your wedding celebrations unforgettable.",
    image: entertainmentCategoryImage,
    subcategories: [
      "DJ Services",
      "Live Music",
      "Dance Performances",
      "Traditional Music",
      "Wedding Anchors",
      "Celebrity Performances",
    ],
  },

  {
    id: "florists",
    name: "Florists",
    description:
      "Beautiful floral arrangements for every wedding detail.",
    image: floristCategoryImage,
    subcategories: [
      "Bridal Bouquets",
      "Wedding Garlands",
      "Floral Installations",
      "Flower Jewellery",
      "Table Flowers",
    ],
  },

  {
    id: "event-planners",
    name: "Event Planners",
    description:
      "Professional planners for stress-free wedding celebrations.",
    image: plannerCategoryImage,
    subcategories: [
      "Full Wedding Planning",
      "Destination Wedding Planning",
      "Wedding Coordination",
      "Engagement Planning",
      "Reception Planning",
    ],
  },

  {
    id: "wedding-gifts",
    name: "Wedding Gifts",
    description:
      "Discover personalised gifts and wedding favours.",
    image: giftsCategoryImage,
    subcategories: [
      "Personalised Gifts",
      "Wedding Hampers",
      "Return Gifts",
      "Bridal Gifts",
      "Gift Boxes",
      "Custom Invitations",
    ],
  },
];

// ==========================================
// WEDDING VENDORS
// ==========================================

export const vendors = [
  // ------------------------------------------
  // 1. EVENT PLANNERS
  // ------------------------------------------

  {
    id: "1",
    name: "Elegant Moments Events",
    category: "Event Planner",
    location: "Kochi, Kerala",
    rating: 4.9,
    reviews: 84,
    price: 45000,
    featured: true,
    image: image13,
    gallery: [image13, image7, image9],
    description:
      "A creative wedding planning team bringing beautiful concepts and seamless coordination to your celebrations.",
    services: [
      "Full Wedding Planning",
      "Event Coordination",
      "Stage Design",
      "Wedding Management",
    ],
    packages: [
      createPackage(
        "Essential Planning",
        45000,
        "Planning assistance and wedding day coordination.",
        ["Initial consultation", "Event timeline", "Wedding day coordination"]
      ),
      createPackage(
        "Complete Planning",
        85000,
        "Complete wedding planning and vendor coordination.",
        ["Venue coordination", "Vendor management", "Guest coordination"]
      ),
      createPackage(
        "Luxury Planning",
        140000,
        "A complete premium wedding planning experience.",
        ["Full wedding planning", "Luxury styling", "Complete event management"]
      ),
    ],
    phone: "+91 98765 43230",
    email: "elegantmoments@example.com",
  },

  // ------------------------------------------
  // 2. DECORATORS
  // ------------------------------------------

  {
    id: "2",
    name: "Blossom Wedding Decor",
    category: "Decorator",
    location: "Thrissur, Kerala",
    rating: 4.8,
    reviews: 76,
    price: 35000,
    featured: true,
    image: image9,
    gallery: [image9, image8, image10],
    description:
      "Specialists in elegant floral arrangements, beautiful mandap designs and personalised wedding decoration.",
    services: [
      "Floral Decoration",
      "Stage Decoration",
      "Mandap Design",
      "Lighting",
    ],
    packages: [
      createPackage(
        "Classic Decor",
        35000,
        "Beautiful stage and entrance decoration.",
        ["Stage decoration", "Basic floral styling", "Entrance decoration"]
      ),
      createPackage(
        "Premium Decor",
        65000,
        "A complete decorative setup for your wedding venue.",
        ["Premium stage design", "Floral decoration", "Lighting arrangements"]
      ),
      createPackage(
        "Luxury Decor",
        110000,
        "Custom wedding themes with premium floral installations.",
        ["Custom theme design", "Premium mandap", "Complete venue styling"]
      ),
    ],
    phone: "+91 98765 43231",
    email: "blossomdecor@example.com",
  },

  // ------------------------------------------
  // 3. CATERING
  // ------------------------------------------

  {
    id: "3",
    name: "The Royal Feast",
    category: "Catering",
    location: "Calicut, Kerala",
    rating: 4.8,
    reviews: 110,
    price: 650,
    featured: true,
    image: imgImage,
    gallery: [imgImage, image6, image11],
    description:
      "A professional catering team offering traditional Kerala cuisine and customised wedding menus.",
    services: [
      "Kerala Sadhya",
      "Buffet Catering",
      "Live Food Counters",
      "Custom Menus",
      "Traditional Catering",
    ],
    packages: [
      createPackage(
        "Traditional Sadhya",
        650,
        "Traditional Kerala vegetarian wedding feast per guest.",
        ["Traditional Kerala menu", "Banana leaf service", "Dessert"]
      ),
      createPackage(
        "Premium Buffet",
        950,
        "A wider selection of dishes with buffet service per guest.",
        ["Welcome drinks", "Main course buffet", "Dessert counter"]
      ),
      createPackage(
        "Royal Feast",
        1400,
        "An elaborate wedding menu with premium food arrangements per guest.",
        ["Premium menu", "Live food counters", "Special desserts"]
      ),
    ],
    phone: "+91 98765 43232",
    email: "royalfeast@example.com",
  },

  // ------------------------------------------
  // 4. PHOTOGRAPHY
  // ------------------------------------------

  {
    id: "4",
    name: "Dream Frame Photography",
    category: "Photography",
    location: "Kottayam, Kerala",
    rating: 4.9,
    reviews: 95,
    price: 40000,
    featured: false,
    image: weddingImage,
    gallery: [weddingImage, image1, image12],
    description:
      "Capturing genuine emotions and beautiful wedding memories through creative photography and cinematic films.",
    services: [
      "Wedding Photography",
      "Candid Photography",
      "Cinematic Videography",
      "Pre-Wedding Shoots",
    ],
    packages: [
      createPackage(
        "Silver Moments",
        40000,
        "Traditional wedding photography and edited photographs.",
        ["Traditional photography", "Edited photographs", "Digital album"]
      ),
      createPackage(
        "Golden Memories",
        70000,
        "Candid photography with cinematic wedding coverage.",
        ["Candid photography", "Wedding videography", "Photo album"]
      ),
      createPackage(
        "Royal Cinematic",
        110000,
        "Complete premium wedding photography and cinematic coverage.",
        ["Multiple photographers", "Cinematic film", "Premium album"]
      ),
    ],
    phone: "+91 98765 43233",
    email: "dreamframe@example.com",
  },

  // ------------------------------------------
  // 5. CATERING
  // ------------------------------------------

  {
    id: "5",
    name: "Flavours of Kerala",
    category: "Catering",
    location: "Ernakulam, Kerala",
    rating: 4.9,
    reviews: 91,
    price: 550,
    featured: false,
    image: weddingImage3,
    gallery: [weddingImage3, image5, image13],
    description:
      "Serving delicious traditional and contemporary wedding menus with a focus on quality and presentation.",
    services: [
      "Traditional Meals",
      "Buffet Catering",
      "Dessert Counters",
      "Custom Menus",
      "Kerala Sadhya",
    ],
    packages: [
      createPackage(
        "Classic Menu",
        550,
        "A traditional wedding menu per guest.",
        ["Traditional meals", "Standard service", "Dessert"]
      ),
      createPackage(
        "Signature Menu",
        850,
        "A premium menu with additional food choices per guest.",
        ["Welcome drinks", "Extended buffet", "Dessert counter"]
      ),
      createPackage(
        "Grand Menu",
        1200,
        "An elaborate wedding dining experience per guest.",
        ["Premium menu", "Live food counters", "Special dessert selection"]
      ),
    ],
    phone: "+91 98765 43234",
    email: "flavours@example.com",
  },

  // ------------------------------------------
  // 6. FLORISTS
  // ------------------------------------------

  {
    id: "6",
    name: "Golden Petals Florals",
    category: "Florist",
    location: "Trivandrum, Kerala",
    rating: 4.7,
    reviews: 62,
    price: 15000,
    featured: false,
    image: weddingImage5,
    gallery: [weddingImage5, image2, image4],
    description:
      "Creating beautiful floral experiences with fresh flowers, thoughtful arrangements and personalised designs.",
    services: [
      "Bridal Bouquets",
      "Floral Installations",
      "Table Flowers",
      "Wedding Garlands",
    ],
    packages: [
      createPackage(
        "Petal Basic",
        15000,
        "Simple floral arrangements for wedding celebrations.",
        ["Bridal bouquet", "Wedding garlands", "Basic flower arrangements"]
      ),
      createPackage(
        "Petal Premium",
        30000,
        "Elegant floral arrangements for the wedding venue.",
        ["Premium bouquets", "Table flowers", "Floral entrance"]
      ),
      createPackage(
        "Petal Luxury",
        55000,
        "Complete floral styling with premium arrangements.",
        ["Luxury floral styling", "Premium installations", "Custom arrangements"]
      ),
    ],
    phone: "+91 98765 43235",
    email: "goldenpetals@example.com",
  },

  // ------------------------------------------
  // 7. DECORATORS
  // ------------------------------------------

  {
    id: "7",
    name: "Royal Touch Decorators",
    category: "Decorator",
    location: "Kochi, Kerala",
    rating: 4.8,
    reviews: 72,
    price: 40000,
    featured: true,
    image: decorationCategoryImage,
    gallery: [decorationCategoryImage, image8, image9],
    description:
      "Creative wedding decorators specialising in elegant stage designs, floral arrangements and personalised wedding themes.",
    services: [
      "Stage Decoration",
      "Floral Decoration",
      "Mandap Decoration",
      "Lighting",
      "Entrance Decoration",
    ],
    packages: [
      createPackage("Classic Package", 40000, "Elegant stage and entrance decoration.", [
        "Stage decoration",
        "Entrance styling",
        "Basic floral arrangements",
      ]),
      createPackage("Premium Package", 75000, "Complete wedding venue decoration.", [
        "Premium stage design",
        "Mandap decoration",
        "Lighting arrangements",
      ]),
      createPackage("Luxury Package", 120000, "Premium floral installations and customised themes.", [
        "Custom wedding theme",
        "Luxury floral installations",
        "Complete venue styling",
      ]),
    ],
    phone: "+91 98765 43236",
    email: "royaltouch@example.com",
  },

  // ------------------------------------------
  // 8. PHOTOGRAPHY
  // ------------------------------------------

  {
    id: "8",
    name: "Moments Photography Studio",
    category: "Photography",
    location: "Thrissur, Kerala",
    rating: 4.8,
    reviews: 88,
    price: 35000,
    featured: true,
    image: photographyCategoryImage,
    gallery: [photographyCategoryImage, weddingImage, image5],
    description:
      "A passionate photography team capturing wedding stories through candid photographs and cinematic films.",
    services: [
      "Candid Photography",
      "Wedding Photography",
      "Videography",
      "Pre-Wedding Shoots",
      "Cinematic Videography",
    ],
    packages: [
      createPackage("Silver Package", 35000, "Traditional photography and edited photographs.", [
        "Traditional photography",
        "Edited photographs",
        "Digital delivery",
      ]),
      createPackage("Gold Package", 65000, "Candid photography and wedding video.", [
        "Candid photography",
        "Wedding video",
        "Photo album",
      ]),
      createPackage("Platinum Package", 95000, "Complete photography and cinematic coverage.", [
        "Complete wedding coverage",
        "Cinematic film",
        "Premium album",
      ]),
    ],
    phone: "+91 98765 43237",
    email: "moments@example.com",
  },

  // ------------------------------------------
  // 9. EVENT PLANNERS
  // ------------------------------------------

  {
    id: "9",
    name: "Perfect Day Wedding Planners",
    category: "Event Planner",
    location: "Calicut, Kerala",
    rating: 4.9,
    reviews: 93,
    price: 50000,
    featured: true,
    image: plannerCategoryImage,
    gallery: [plannerCategoryImage, image7, image8],
    description:
      "A professional wedding planning team managing every detail from initial planning to the final celebration.",
    services: [
      "Full Wedding Planning",
      "Budget Planning",
      "Guest Management",
      "Wedding Coordination",
      "Destination Wedding Planning",
    ],
    packages: [
      createPackage("Essential Planning", 50000, "Planning assistance and event coordination.", [
        "Initial consultation",
        "Budget planning",
        "Event timeline",
      ]),
      createPackage("Complete Planning", 85000, "Complete wedding planning and management.", [
        "Venue coordination",
        "Vendor management",
        "Guest coordination",
      ]),
      createPackage("Luxury Planning", 150000, "Premium end-to-end wedding planning.", [
        "Full wedding planning",
        "Luxury styling",
        "Complete event management",
      ]),
    ],
    phone: "+91 98765 43238",
    email: "perfectday@example.com",
  },

  // ------------------------------------------
  // 10. FLORISTS
  // ------------------------------------------

  {
    id: "10",
    name: "Petal Paradise Florists",
    category: "Florist",
    location: "Kochi, Kerala",
    rating: 4.8,
    reviews: 69,
    price: 18000,
    featured: false,
    image: floristCategoryImage,
    gallery: [floristCategoryImage, image3, image4],
    description:
      "Beautiful floral arrangements and personalised flower designs for weddings and special occasions.",
    services: [
      "Bridal Bouquets",
      "Wedding Garlands",
      "Flower Jewellery",
      "Table Flowers",
      "Floral Installations",
    ],
    packages: [
      createPackage("Basic Flowers", 18000, "Bouquets and simple floral arrangements.", [
        "Bridal bouquet",
        "Wedding garlands",
        "Simple flower arrangements",
      ]),
      createPackage("Wedding Flowers", 35000, "Garlands, bouquets and table flowers.", [
        "Premium bouquets",
        "Table flowers",
        "Floral entrance",
      ]),
      createPackage("Premium Florals", 60000, "Complete floral styling for the celebration.", [
        "Complete floral styling",
        "Floral installations",
        "Custom arrangements",
      ]),
    ],
    phone: "+91 98765 43239",
    email: "petalparadise@example.com",
  },

  // ------------------------------------------
  // 11. MAKEUP
  // ------------------------------------------

  {
    id: "11",
    name: "Blush Bridal Studio",
    category: "Makeup",
    location: "Kochi, Kerala",
    rating: 4.9,
    reviews: 126,
    price: 18000,
    featured: true,
    image: makeupCategoryImage,
    gallery: [makeupCategoryImage, weddingImage, image4],
    description:
      "Professional bridal makeup services offering elegant looks tailored to each bride's preferences.",
    services: [
      "Bridal Makeup",
      "HD Makeup",
      "Reception Makeup",
      "Engagement Makeup",
      "Airbrush Makeup",
    ],
    packages: [
      createPackage("Classic Bridal", 18000, "Traditional bridal makeup and hairstyling.", [
        "Bridal makeup",
        "Hairstyling",
        "Basic draping",
      ]),
      createPackage("HD Bridal", 25000, "HD makeup with premium products.", [
        "HD bridal makeup",
        "Premium products",
        "Hairstyling",
      ]),
      createPackage("Luxury Bridal", 35000, "HD makeup, hairstyling and draping.", [
        "Premium HD makeup",
        "Professional hairstyling",
        "Saree draping",
      ]),
    ],
    phone: "+91 98765 43240",
    email: "blushbridal@example.com",
  },

  // ------------------------------------------
  // 12. MAKEUP
  // ------------------------------------------

  {
    id: "12",
    name: "Glamour Bride Makeup",
    category: "Makeup",
    location: "Thrissur, Kerala",
    rating: 4.8,
    reviews: 94,
    price: 15000,
    featured: false,
    image: weddingImage,
    gallery: [weddingImage, makeupCategoryImage, image6],
    description:
      "A bridal beauty studio creating timeless makeup looks for weddings and celebrations.",
    services: [
      "Bridal Makeup",
      "Airbrush Makeup",
      "Party Makeup",
      "Reception Makeup",
      "Engagement Makeup",
    ],
    packages: [
      createPackage("Signature", 15000, "Bridal makeup and basic hairstyling.", [
        "Bridal makeup",
        "Basic hairstyling",
        "Basic draping",
      ]),
      createPackage("Premium", 22000, "Airbrush makeup and hairstyling.", [
        "Airbrush makeup",
        "Professional hairstyling",
        "Premium products",
      ]),
      createPackage("Complete Bride", 30000, "Makeup, hairstyling and saree draping.", [
        "Complete bridal makeup",
        "Hairstyling",
        "Saree draping",
      ]),
    ],
    phone: "+91 98765 43241",
    email: "glamourbride@example.com",
  },

  // ------------------------------------------
  // 13. MEHENDI
  // ------------------------------------------

  {
    id: "13",
    name: "Henna Artistry by Aisha",
    category: "Mehendi",
    location: "Malappuram, Kerala",
    rating: 4.9,
    reviews: 105,
    price: 8000,
    featured: true,
    image: mehendiCategoryImage,
    gallery: [mehendiCategoryImage, image3, image4],
    description:
      "Creative mehendi artistry specialising in detailed bridal designs and traditional patterns.",
    services: [
      "Bridal Mehendi",
      "Arabic Mehendi",
      "Traditional Mehendi",
      "Engagement Mehendi",
    ],
    packages: [
      createPackage("Simple Design", 8000, "Elegant minimal bridal mehendi.", [
        "Minimal bridal design",
        "Natural henna",
      ]),
      createPackage("Bridal Special", 15000, "Detailed bridal mehendi designs.", [
        "Detailed bridal mehendi",
        "Custom patterns",
      ]),
      createPackage("Royal Bridal", 25000, "Detailed designs for bride and family.", [
        "Full bridal mehendi",
        "Customised design",
        "Family mehendi",
      ]),
    ],
    phone: "+91 98765 43242",
    email: "hennaartistry@example.com",
  },

  // ------------------------------------------
  // 14. MEHENDI
  // ------------------------------------------

  {
    id: "14",
    name: "Traditional Henna Studio",
    category: "Mehendi",
    location: "Kozhikode, Kerala",
    rating: 4.7,
    reviews: 78,
    price: 6000,
    featured: false,
    image: image4,
    gallery: [image4, mehendiCategoryImage, image5],
    description:
      "A mehendi studio offering traditional, Arabic and contemporary designs for wedding celebrations.",
    services: [
      "Arabic Mehendi",
      "Minimal Mehendi",
      "Bridal Mehendi",
      "Family Mehendi",
      "Traditional Mehendi",
    ],
    packages: [
      createPackage("Basic", 6000, "Simple mehendi designs.", [
        "Simple patterns",
        "Natural henna",
      ]),
      createPackage("Bridal", 12000, "Detailed bridal mehendi.", [
        "Bridal mehendi",
        "Traditional patterns",
      ]),
      createPackage("Family Celebration", 20000, "Mehendi for bride and family members.", [
        "Bridal design",
        "Family mehendi",
        "Custom patterns",
      ]),
    ],
    phone: "+91 98765 43243",
    email: "traditionalhenna@example.com",
  },

  // ------------------------------------------
  // 15. BRIDAL WEAR
  // ------------------------------------------

  {
    id: "15",
    name: "The Bridal Closet",
    category: "Bridal Wear",
    location: "Kochi, Kerala",
    rating: 4.9,
    reviews: 116,
    price: 25000,
    featured: true,
    image: bridalWearCategoryImage,
    gallery: [bridalWearCategoryImage, image5, image7],
    description:
      "A bridal fashion boutique featuring elegant wedding sarees, lehengas and customised bridal outfits.",
    services: [
      "Bridal Lehengas",
      "Wedding Sarees",
      "Reception Gowns",
      "Custom Bridal Outfits",
    ],
    packages: [
      createPackage("Classic Collection", 25000, "Elegant bridal outfit collection.", [
        "Classic bridal outfit",
        "Basic fitting",
      ]),
      createPackage("Premium Collection", 45000, "Designer bridal outfits.", [
        "Designer outfit",
        "Custom fitting",
        "Styling assistance",
      ]),
      createPackage("Luxury Collection", 75000, "Premium customised bridal styling.", [
        "Custom-designed outfit",
        "Premium fabric selection",
        "Personal styling",
      ]),
    ],
    phone: "+91 98765 43244",
    email: "bridalcloset@example.com",
  },

  // ------------------------------------------
  // 16. BRIDAL WEAR
  // ------------------------------------------

  {
    id: "16",
    name: "Elegance Bridal Boutique",
    category: "Bridal Wear",
    location: "Calicut, Kerala",
    rating: 4.8,
    reviews: 82,
    price: 20000,
    featured: false,
    image: image5,
    gallery: [image5, bridalWearCategoryImage, image8],
    description:
      "A boutique offering contemporary and traditional outfits for brides and grooms.",
    services: [
      "Wedding Sarees",
      "Groom Wear",
      "Reception Dresses",
      "Custom Outfits",
    ],
    packages: [
      createPackage("Essential", 20000, "Classic wedding outfit selection.", [
        "Wedding outfit",
        "Basic fitting",
      ]),
      createPackage("Designer", 40000, "Designer bridal and groom outfits.", [
        "Designer outfit",
        "Custom fitting",
      ]),
      createPackage("Custom Luxury", 65000, "Custom-designed wedding outfits.", [
        "Custom design",
        "Premium fabric",
        "Styling consultation",
      ]),
    ],
    phone: "+91 98765 43245",
    email: "eleganceboutique@example.com",
  },

  // ------------------------------------------
  // 17. JEWELLERY
  // ------------------------------------------

  {
    id: "17",
    name: "Aurum Bridal Jewellery",
    category: "Jewellery",
    location: "Thrissur, Kerala",
    rating: 4.9,
    reviews: 135,
    price: 12000,
    featured: true,
    image: jewelleryCategoryImage,
    gallery: [jewelleryCategoryImage, image7, image8],
    description:
      "A bridal jewellery collection featuring traditional and contemporary designs for special occasions.",
    services: [
      "Bridal Jewellery",
      "Temple Jewellery",
      "Gold Jewellery",
      "Jewellery Rental",
    ],
    packages: [
      createPackage("Classic Set", 12000, "Elegant bridal jewellery selection.", [
        "Bridal necklace",
        "Matching earrings",
      ]),
      createPackage("Royal Set", 25000, "Complete traditional bridal jewellery.", [
        "Traditional necklace",
        "Earrings",
        "Matching accessories",
      ]),
      createPackage("Luxury Set", 45000, "Premium jewellery collection.", [
        "Premium bridal set",
        "Temple jewellery",
        "Complete accessories",
      ]),
    ],
    phone: "+91 98765 43246",
    email: "aurumjewellery@example.com",
  },

  // ------------------------------------------
  // 18. JEWELLERY
  // ------------------------------------------

  {
    id: "18",
    name: "The Jewel Gallery",
    category: "Jewellery",
    location: "Kochi, Kerala",
    rating: 4.8,
    reviews: 91,
    price: 10000,
    featured: false,
    image: image8,
    gallery: [image8, jewelleryCategoryImage, image6],
    description:
      "Beautiful jewellery collections for brides, bridesmaids and wedding celebrations.",
    services: [
      "Diamond Jewellery",
      "Artificial Jewellery",
      "Bridal Sets",
      "Jewellery Rental",
    ],
    packages: [
      createPackage("Essential Collection", 10000, "Simple bridal jewellery sets.", [
        "Basic bridal set",
        "Matching earrings",
      ]),
      createPackage("Signature Collection", 20000, "Premium wedding jewellery.", [
        "Premium bridal set",
        "Matching accessories",
      ]),
      createPackage("Grand Collection", 35000, "Complete luxury bridal sets.", [
        "Luxury jewellery",
        "Complete bridal accessories",
      ]),
    ],
    phone: "+91 98765 43247",
    email: "jewelgallery@example.com",
  },

  // ------------------------------------------
  // 19. ENTERTAINMENT
  // ------------------------------------------

  {
    id: "19",
    name: "Celebration Beats Entertainment",
    category: "Entertainment",
    location: "Kochi, Kerala",
    rating: 4.9,
    reviews: 88,
    price: 30000,
    featured: true,
    image: entertainmentCategoryImage,
    gallery: [entertainmentCategoryImage, image9, image10],
    description:
      "Wedding entertainment professionals creating memorable celebrations through music and performances.",
    services: [
      "DJ Services",
      "Live Music",
      "Wedding Anchors",
      "Dance Performances",
    ],
    packages: [
      createPackage("Essential Beats", 30000, "DJ and sound setup.", [
        "DJ service",
        "Sound system",
      ]),
      createPackage("Celebration", 55000, "DJ, sound and live entertainment.", [
        "Professional DJ",
        "Sound and lighting",
        "Live performance",
      ]),
      createPackage("Grand Celebration", 85000, "Complete entertainment arrangements.", [
        "Complete entertainment",
        "Live music",
        "Dance performances",
        "Event hosting",
      ]),
    ],
    phone: "+91 98765 43248",
    email: "celebrationbeats@example.com",
  },

  // ------------------------------------------
  // 20. ENTERTAINMENT
  // ------------------------------------------

  {
    id: "20",
    name: "Melody Wedding Events",
    category: "Entertainment",
    location: "Kottayam, Kerala",
    rating: 4.7,
    reviews: 67,
    price: 25000,
    featured: false,
    image: image10,
    gallery: [image10, entertainmentCategoryImage, image11],
    description:
      "A wedding entertainment team offering music, cultural performances and event hosting.",
    services: [
      "Live Music",
      "Traditional Music",
      "Wedding Anchors",
      "Dance Shows",
    ],
    packages: [
      createPackage("Melody Basic", 25000, "Music and event hosting.", [
        "Music arrangements",
        "Event hosting",
      ]),
      createPackage("Melody Plus", 45000, "Live music and anchoring.", [
        "Live music",
        "Professional anchor",
        "Sound system",
      ]),
      createPackage("Grand Melody", 70000, "Complete entertainment programme.", [
        "Live music",
        "Traditional performances",
        "Event hosting",
      ]),
    ],
    phone: "+91 98765 43249",
    email: "melodyevents@example.com",
  },

  // ------------------------------------------
  // 21. WEDDING GIFTS
  // ------------------------------------------

  {
    id: "21",
    name: "The Wedding Gift Studio",
    category: "Wedding Gifts",
    location: "Ernakulam, Kerala",
    rating: 4.9,
    reviews: 102,
    price: 5000,
    featured: true,
    image: giftsCategoryImage,
    gallery: [giftsCategoryImage, image3, image4],
    description:
      "A creative gift studio offering personalised wedding favours, gift hampers and customised invitations.",
    services: [
      "Personalised Gifts",
      "Wedding Hampers",
      "Return Gifts",
      "Gift Boxes",
    ],
    packages: [
      createPackage("Mini Collection", 5000, "Simple personalised wedding favours.", [
        "Basic gift boxes",
        "Personalised labels",
      ]),
      createPackage("Signature Collection", 12000, "Customised gift boxes and hampers.", [
        "Custom gift boxes",
        "Personalised packaging",
        "Wedding favours",
      ]),
      createPackage("Premium Collection", 25000, "Luxury wedding gift arrangements.", [
        "Luxury hampers",
        "Premium packaging",
        "Custom gift selection",
      ]),
    ],
    phone: "+91 98765 43250",
    email: "giftstudio@example.com",
  },

  // ------------------------------------------
  // 22. WEDDING GIFTS
  // ------------------------------------------

  {
    id: "22",
    name: "Memories & More Gifts",
    category: "Wedding Gifts",
    location: "Thrissur, Kerala",
    rating: 4.8,
    reviews: 73,
    price: 4000,
    featured: false,
    image: image3,
    gallery: [image3, giftsCategoryImage, image5],
    description:
      "Personalised wedding gifts and thoughtful return gifts designed to make celebrations memorable.",
    services: [
      "Return Gifts",
      "Bridal Gifts",
      "Custom Invitations",
      "Personalised Hampers",
    ],
    packages: [
      createPackage("Basic Favours", 4000, "Simple customised return gifts.", [
        "Basic return gifts",
        "Simple packaging",
      ]),
      createPackage("Wedding Special", 10000, "Personalised wedding gift sets.", [
        "Personalised gifts",
        "Custom packaging",
      ]),
      createPackage("Luxury Hampers", 20000, "Premium customised gift hampers.", [
        "Premium hampers",
        "Luxury packaging",
        "Custom gift selection",
      ]),
    ],
    phone: "+91 98765 43251",
    email: "memoriesmore@example.com",
  },

  // ------------------------------------------
  // 23. CATERING
  // ------------------------------------------

  {
    id: "23",
    name: "Malabar Wedding Catering",
    category: "Catering",
    location: "Malappuram, Kerala",
    rating: 4.8,
    reviews: 97,
    price: 600,
    featured: true,
    image: weddingImage3,
    gallery: [weddingImage3, imgImage, image11],
    description:
      "Wedding catering specialists offering traditional Malabar cuisine and customised celebration menus.",
    services: [
      "Malabar Cuisine",
      "Kerala Sadhya",
      "Buffet Catering",
      "Dessert Counters",
      "Traditional Catering",
    ],
    packages: [
      createPackage("Classic Menu", 600, "Traditional menu per guest.", [
        "Traditional Malabar dishes",
        "Standard service",
      ]),
      createPackage("Premium Menu", 850, "Extended menu with dessert options per guest.", [
        "Extended menu",
        "Dessert selection",
        "Buffet service",
      ]),
      createPackage("Grand Menu", 1200, "Premium wedding menu per guest.", [
        "Premium Malabar cuisine",
        "Live food counters",
        "Special desserts",
      ]),
    ],
    phone: "+91 98765 43252",
    email: "malabarcatering@example.com",
  },
];