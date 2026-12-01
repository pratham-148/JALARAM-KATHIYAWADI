import { Outlet, PurityGuarantee, Category, Review } from '../types';

export const RESTAURANT_INFO = {
  "name": "Jalaram Kathiyawadi Dhaba",
  "gujaratiName": "જલારામ કાઠીયાવાડી ઢાબા",
  "tagline": "ટેસ્ટ ઓફ સૌરાષ્ટ્ર - જુના અને જાણીતા",
  "blessing": "એકવાર પ્રેમથી બોલો જય જલારામ...",
  "motto": "સારું લાગે તો સૌને કેહજો, ખરાબ લાગે તો અમને કહેજો"
};

export const OUTLETS: Outlet[] = [
  {
    "id": "shilp-arcade",
    "isMain": true,
    "tag": "MAIN / FLAGSHIP BRANCH",
    "name": "Shilp Arcade, Bapunagar (Main Branch)",
    "gujaratiName": "શિલ્પ આર્કેડ, બાપુનગર (મુખ્ય શાખા)",
    "shortAddress": "Shilp Arcade, Hirawadi, Bapunagar, Ahmedabad",
    "fullAddress": "Shilp Arcade, G/16 TO 20, near SAMIR-SITVAN SOCIETY, above Lal Bahadur Shastri Road, Samir Shitavan Society, Vimal Jyoti Society, Hirawadi, Bapunagar, Ahmedabad, Gujarat 382345",
    "gujaratiAddress": "સહયોગી શાખા : ૧૬, શિલ્પ આર્કેડ, હીરાવાડી, બાપુનગર, અમદાવાદ - ૩૮૨૩૪૫",
    "phone": "+91 9712397130",
    "timing": "11:00 AM - 3:30 PM & 6:30 PM - 11:30 PM",
    "features": [
      "Flagship Grand Dining",
      "Live  Rotla",
      "Spacious AC Family Hall",
      "Party & Event Bookings",
      "Valet Parking Available",
      "Instant Parcel Pickup"
    ],
    "mapQuery": "Shilp+Arcade+Bapunagar+Ahmedabad",
    "instagram": "https://www.instagram.com/jalaramkathiyawadidhaba/",
    "instagramHandle": "@jalaramkathiyawadidhaba"
  },
  {
    "id": "naroda",
    "isMain": false,
    "tag": "NARODA BRANCH",
    "name": "Haridarshan Society, Naroda",
    "gujaratiName": "હરિદર્શન સોસાયટી, નરોડા",
    "shortAddress": "Laxmi Villa Complex, Opp. Shalby Hospital, Naroda",
    "fullAddress": "Haridarshan Society, Laxmi Villa Complex, Char Rasta, Opp. Shalby Hospital, Naroda, Ahmedabad, Gujarat 382330",
    "gujaratiAddress": "હરિદર્શન સોસાયટી, લક્ષ્મી વિલા કોમ્પ્લેક્સ, ચાર રસ્તા, શાલબી હોસ્પિટલ સામે, નરોડા, અમદાવાદ",
    "phone": "+91 98250 12346",
    "timing": "11:00 AM - 3:30 PM & 6:30 PM - 11:30 PM",
    "features": [
      "Opp. Shalby Hospital Convenience",
      "Comfortable Family AC Seating",
      "Fast Takeaway Packing",
      "Digital Payment Ready"
    ],
    "mapQuery": "Laxmi+Villa+Complex+Naroda+Ahmedabad",
    "instagram": "http://instagram.com/jkd_nikolnaroda/",
    "instagramHandle": "@jkd_nikolnaroda"
  },
  {
    "id": "vastral",
    "isMain": false,
    "tag": "VASTRAL BRANCH",
    "name": "Vastral Ring Road",
    "gujaratiName": "વસ્ત્રાલ રીંગ રોડ",
    "shortAddress": "Swayambhu Hospital Niche, Vastral Ring Road",
    "fullAddress": "Under Swayambhu Hospital, Vastral Ring Road, Ahmedabad, Gujarat 382418",
    "gujaratiAddress": "સ્વયંભુ હોસ્પિટલ નીચે, વસ્ત્રાલ રીંગ રોડ, અમદાવાદ - ૩૮૨૪૧૮",
    "phone": "+91 98250 12347",
    "timing": "11:00 AM - 3:30 PM & 6:30 PM - 11:30 PM",
    "features": [
      "S.P. Ring Road Accessibility",
      "Authentic Kathiyawadi Vibe",
      "Fast Highway Parcel Hub",
      "Outdoor Family Tables"
    ],
    "mapQuery": "Swayambhu+Hospital+Vastral+Ahmedabad",
    "instagram": "https://www.instagram.com/jkd_vastral/",
    "instagramHandle": "@jkd_vastral"
  }
];

export const PURITY_GUARANTEES: PurityGuarantee[] = [
  {
    "icon": "oil",
    "title": "Double Filtered Singtel",
    "gujTitle": "ડબલ ફિલ્ટર શુદ્ધ સીંગતેલ",
    "desc": "અમારે ત્યાં ખાદ્ય પદાર્થ ડબલ ફિલ્ટર શુદ્ધ સીંગતેલમાં બનાવવામાં આવે છે."
  },
  {
    "icon": "water",
    "title": "Pure Mineral Water Cooking",
    "gujTitle": "૧૦૦% શુદ્ધ મિનરલ વોટર",
    "desc": "અમારે ત્યાં જમવાનું ફક્ત મિનરલ વોટરમાં જ બનાવવામાં આવે છે."
  },
  {
    "icon": "veg",
    "title": "100% Pure Vegetarian & Hygienic",
    "gujTitle": "૧૦૦% શુદ્ધ શાકાહારી",
    "desc": "Strictly vegetarian kitchen adhering to the highest hygienic Saurashtra culinary standards."
  },
  {
    "icon": "fresh",
    "title": "Freshly Cooked to Order",
    "gujTitle": "તાજું રંધાતું ભોજન (૧૫-૨૦ મિનીટ)",
    "desc": "જે વસ્તુ હાજર હશે તે મળશે. ઓર્ડર આપ્યા પછી ૧૫-૨૦ મિનીટ રાહ જોવી - ગરમાગરમ પીરસાય છે."
  }
];

export const CATEGORIES: Category[] = [
  {
    "id": "all",
    "name": "All Dishes",
    "gujName": "બધી વાનગીઓ"
  },
  {
    "id": "today-specials",
    "name": "Today's Specials",
    "gujName": "ટુડે સ્પેશિયલ"
  },
  {
    "id": "paneer-ki-bahar",
    "name": "Paneer Ki Bahar",
    "gujName": "પનીર કી બહાર"
  },
  {
    "id": "kathiyawadi-shak",
    "name": "Kathiyawadi Shak",
    "gujName": "કાઠીયાવાડી શાક"
  },
  {
    "id": "jain-shak",
    "name": "Jain Shak",
    "gujName": "જૈન શાક"
  },
  {
    "id": "seasonal-shak",
    "name": "Seasonal Shak",
    "gujName": "સીઝનલ શાક"
  },
  {
    "id": "angaro-ki-mehfil",
    "name": "Roti & Rotla",
    "gujName": "અંગારો કી મહેફિલ"
  },
  {
    "id": "basmati-ki-bahar",
    "name": "Khichdi & Rice",
    "gujName": "બાસમતી કી બહાર"
  },
  {
    "id": "dal-kadhi",
    "name": "Dal & Kadhi",
    "gujName": "દાળ અને કઢી"
  },
  {
    "id": "sweets",
    "name": "Traditional Sweets",
    "gujName": "સ્વીટ / મિષ્ટાન"
  },
  {
    "id": "sides",
    "name": "Papad, Chhas & Dairy",
    "gujName": "પાપડ, છાસ, મિનરલ વોટર"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Pritesh Raval",
    city: "Bapunagar, Ahmedabad",
    rating: 5,
    comment: "Best Ringan Bharthu and Bajri Rotla in Ahmedabad! The taste takes you straight to a village in Saurashtra. The Shilp Arcade main branch has plenty of family seating and the food is cooked in genuine groundnut oil.",
    date: "2 days ago",
    favoriteDish: "Ringna No Olo and Bajri Rotlo"
  },
  {
    id: "rev-2",
    author: "Sheetal Shah",
    city: "Naroda, Ahmedabad",
    rating: 5,
    comment: "As a Jain family, getting authentic Jain Sev Tameta and Kaju Ganthiya that does not compromise on flavor is rare. Jalaram Dhaba does it with utmost purity and their Kadhi Khichdi is comforting bliss.",
    date: "1 week ago",
    favoriteDish: "Jain Kaju Ganthiya and Kadhi Khichdi"
  },
  {
    id: "rev-3",
    author: "Dharmesh Patel",
    city: "Vastral, Ahmedabad",
    rating: 5,
    comment: "We ordered catering for a 150-guest family engagement. They brought the live tawa rotla setup and served hot food with so much love. Everyone praised the Undhiyu and Bajri Churmu!",
    date: "2 weeks ago",
    favoriteDish: "Bajri Churmu Ladoo and Undhiyu"
  }
];
