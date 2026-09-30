// Jalaram Kathiyawadi Dhaba - Authentic Menu Dataset
// Extracted strictly from official restaurant menu cards

const RESTAURANT_DATA = {
    name: "Jalaram Kathiyawadi Dhaba",
    gujaratiName: "જલારામ કાઠીયાવાડી ઢાબા",
    tagline: "ટેસ્ટ ઓફ સૌરાષ્ટ્ર - જુના અને જાણીતા",
    blessing: "એકવાર પ્રેમથી બોલો જય જલારામ...",
    motto: "સારું લાગે તો સૌને કેહજો, ખરાબ લાગે તો અમને કહેજો",

    outlets: [
        {
            id: "shilp-arcade",
            isMain: true,
            tag: "MAIN / FLAGSHIP BRANCH",
            name: "Shilp Arcade, Bapunagar (Main Branch)",
            gujaratiName: "શિલ્પ આર્કેડ, બાપુનગર (મુખ્ય શાખા)",
            shortAddress: "Shilp Arcade, Hirawadi, Bapunagar, Ahmedabad",
            fullAddress: "Shilp Arcade, G/16 TO 20, near SAMIR-SITVAN SOCIETY, above Lal Bahadur Shastri Road, Samir Shitavan Society, Vimal Jyoti Society, Hirawadi, Bapunagar, Ahmedabad, Gujarat 382345",
            gujaratiAddress: "સહયોગી શાખા : ૧૬, શિલ્પ આર્કેડ, હીરાવાડી, બાપુનગર, અમદાવાદ - ૩૮૨૩૪૫",
            phone: "+91 9712397130",
            timing: "11:00 AM - 3:30 PM & 6:30 PM - 11:30 PM",
            features: ["Flagship Grand Dining", "Live  Rotla", "Spacious AC Family Hall", "Party & Event Bookings", "Valet Parking Available", "Instant Parcel Pickup"],
            mapQuery: "Shilp+Arcade+Bapunagar+Ahmedabad"
        },


        {
            id: "naroda",
            isMain: false,
            tag: "NARODA BRANCH",
            name: "Haridarshan Society, Naroda",
            gujaratiName: "હરિદર્શન સોસાયટી, નરોડા",
            shortAddress: "Laxmi Villa Complex, Opp. Shalby Hospital, Naroda",
            fullAddress: "Haridarshan Society, Laxmi Villa Complex, Char Rasta, Opp. Shalby Hospital, Naroda, Ahmedabad, Gujarat 382330",
            gujaratiAddress: "હરિદર્શન સોસાયટી, લક્ષ્મી વિલા કોમ્પ્લેક્સ, ચાર રસ્તા, શાલબી હોસ્પિટલ સામે, નરોડા, અમદાવાદ",
            phone: "+91 98250 12346",
            timing: "11:00 AM - 3:30 PM & 6:30 PM - 11:30 PM",
            features: ["Opp. Shalby Hospital Convenience", "Comfortable Family AC Seating", "Fast Takeaway Packing", "Digital Payment Ready"],
            mapQuery: "Laxmi+Villa+Complex+Naroda+Ahmedabad"
        },
        {
            id: "vastral",
            isMain: false,
            tag: "VASTRAL BRANCH",
            name: "Vastral Ring Road",
            gujaratiName: "વસ્ત્રાલ રીંગ રોડ",
            shortAddress: "Swayambhu Hospital Niche, Vastral Ring Road",
            fullAddress: "Under Swayambhu Hospital, Vastral Ring Road, Ahmedabad, Gujarat 382418",
            gujaratiAddress: "સ્વયંભુ હોસ્પિટલ નીચે, વસ્ત્રાલ રીંગ રોડ, અમદાવાદ - ૩૮૨૪૧૮",
            phone: "+91 98250 12347",
            timing: "11:00 AM - 3:30 PM & 6:30 PM - 11:30 PM",
            features: ["S.P. Ring Road Accessibility", "Authentic Kathiyawadi Vibe", "Fast Highway Parcel Hub", "Outdoor Family Tables"],
            mapQuery: "Swayambhu+Hospital+Vastral+Ahmedabad"
        }
    ],

    purityGuarantees: [
        {
            icon: "oil",
            title: "Double Filtered Singtel",
            gujTitle: "ડબલ ફિલ્ટર શુદ્ધ સીંગતેલ",
            desc: "અમારે ત્યાં ખાદ્ય પદાર્થ ડબલ ફિલ્ટર શુદ્ધ સીંગતેલમાં બનાવવામાં આવે છે."
        },
        {
            icon: "water",
            title: "Pure Mineral Water Cooking",
            gujTitle: "૧૦૦% શુદ્ધ મિનરલ વોટર",
            desc: "અમારે ત્યાં જમવાનું ફક્ત મિનરલ વોટરમાં જ બનાવવામાં આવે છે."
        },
        {
            icon: "veg",
            title: "100% Pure Vegetarian & Hygienic",
            gujTitle: "૧૦૦% શુદ્ધ શાકાહારી",
            desc: "Strictly vegetarian kitchen adhering to the highest hygienic Saurashtra culinary standards."
        },
        {
            icon: "fresh",
            title: "Freshly Cooked to Order",
            gujTitle: "તાજું રંધાતું ભોજન (૧૫-૨૦ મિનીટ)",
            desc: "જે વસ્તુ હાજર હશે તે મળશે. ઓર્ડર આપ્યા પછી ૧૫-૨૦ મિનીટ રાહ જોવી - ગરમાગરમ પીરસાય છે."
        }
    ],

    categories: [
        {
            "id": "all",
            "name": "All Dishes",
            "gujName": "બધી વાનગીઓ",
        },
        {
            "id": "today-specials",
            "name": "Today's Specials",
            "gujName": "ટુડે સ્પેશિયલ",
        },
        {
            "id": "paneer-ki-bahar",
            "name": "Paneer Ki Bahar",
            "gujName": "પનીર કી બહાર",
        },
        {
            "id": "kathiyawadi-shak",
            "name": "Kathiyawadi Shak",
            "gujName": "કાઠીયાવાડી શાક",
        },
        {
            "id": "jain-shak",
            "name": "Jain Shak",
            "gujName": "જૈન શાક",
        },
        {
            "id": "seasonal-shak",
            "name": "Seasonal Shak",
            "gujName": "સીઝનલ શાક",
        },
        {
            "id": "angaro-ki-mehfil",
            "name": "Roti & Rotla",
            "gujName": "અંગારો કી મહેફિલ",
        },
        {
            "id": "basmati-ki-bahar",
            "name": "Khichdi & Rice",
            "gujName": "બાસમતી કી બહાર",
        },
        {
            "id": "dal-kadhi",
            "name": "Dal & Kadhi",
            "gujName": "દાળ અને કઢી",
        },
        {
            "id": "sweets",
            "name": "Traditional Sweets",
            "gujName": "સ્વીટ / મિષ્ટાન",

        },
        {
            "id": "sides",
            "name": "Papad, Chhas & Dairy",
            "gujName": "પાપડ, છાસ, મિનરલ વોટર",
        }
    ],

    menuItems: [
        {
            "id": "ts-1",
            "category": "today-specials",
            "name": "Sp. Dudh-Sev Nu Shak",
            "gujName": "સ્પે. દૂધ-સેવ નું શાક",
            "price": 190,
            "qty": "350 Gram",
            "desc": "Rich Kathiyawadi delicacy prepared by simmering crispy  ratalami sev in spiced warm milk gravy.",
            "image": "assets/dhudh-sev.png",
            "isSpecial": true,
            "isBestSeller": true,
            "jainOption": true
        },
        {
            "id": "ts-2",
            "category": "today-specials",
            "name": "Sp. Sing Bhajiya Nu Shak",
            "gujName": "સ્પે. સિંગ ભજીયા નુ શાક",
            "price": 190,
            "qty": "350 Gram",
            "desc": "Crunchy seasoned peanut bhujiya  simmered in fiery Saurashtra garlic-tomato gravy.",
            "image": "assets/shing-bhujiya.png",
            "isSpecial": true
        },
        {
            "id": "ts-3",
            "category": "today-specials",
            "name": "Sp. Lasaniya Paneer",
            "gujName": "સ્પે. લસણીયા પનીર",
            "price": 280,
            "qty": "350 Gram",
            "desc": "Fresh cottage cheese cubes tossed in spicy roasted garlic chutney and red chili tikhari gravy.",
            "image": "assets/lasuni-paneer.png",
            "isSpecial": true,
            "isSpicy": true
        },
        {
            "id": "ts-4",
            "category": "today-specials",
            "name": "Sp. Cheese Lasan Nu Shak",
            "gujName": "સ્પે. ચીઝ લસન નુ શાક",
            "price": 280,
            "qty": "350 Gram",
            "desc": "Slow-steamed garlic cloves sautéed with melting dairy cheese in rich Kathiyawadi masala.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isSpecial": true
        },
        {
            "id": "ts-5",
            "category": "today-specials",
            "name": "Sp. Cheese Kaju Lasan Nu Shak",
            "gujName": "સ્પે. ચીઝ કાજુ લસણ નુ શાક",
            "price": 290,
            "qty": "350 Gram",
            "desc": "Royal fusion of roasted cashews, whole garlic cloves, and velvety molten cheese.",
            "image": "assets/original-thali.jpg",
            "isSpecial": true,
            "isBestSeller": true
        },
        {
            "id": "ts-6",
            "category": "today-specials",
            "name": "Sp. Paneer Pulav",
            "gujName": "સ્પે. પનીર પુલાવ",
            "price": 200,
            "qty": "400 Gram",
            "desc": "Fragrant long grain basmati rice tossed with fresh paneer cubes, whole cumin, and aromatic garden herbs.",
            "image": "assets/undhiyu-khichdi.jpg",
            "isSpecial": true,
            "jainOption": true
        },
        {
            "id": "pkb-1",
            "category": "paneer-ki-bahar",
            "name": "Sp. Kathiyawadi Paneer",
            "gujName": "સ્પે. કાઠીયાવાડી પનીર",
            "price": 230,
            "qty": "350 Gram",
            "desc": "Authentic Saurashtra dhaba style spicy paneer cooked in double-filtered peanut oil and secret spices.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isSpecial": true,
            "jainOption": true
        },
        {
            "id": "pkb-2",
            "category": "paneer-ki-bahar",
            "name": "Kaju Paneer",
            "gujName": "કાજુ પનીર",
            "price": 250,
            "qty": "350 Gram",
            "desc": "Crisp golden cashews and tender cottage cheese cubes simmered in velvety aromatic tomato gravy.",
            "image": "assets/original-thali.jpg",
            "isSpecial": true,
            "jainOption": true
        },
        {
            "id": "pkb-3",
            "category": "paneer-ki-bahar",
            "name": "Matar Paneer",
            "gujName": "મટર પનીર",
            "price": 230,
            "qty": "350 Gram",
            "desc": "Fresh sweet green peas and soft paneer simmered in homestyle spiced onion-tomato curry.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "jainOption": true
        },
        {
            "id": "pkb-4",
            "category": "paneer-ki-bahar",
            "name": "Paneer Butter Masala",
            "gujName": "પનીર બટર મસાલા",
            "price": 250,
            "qty": "350 Gram",
            "desc": "Silky creamy tomato-butter makhani gravy infused with succulent paneer cubes and kasturi methi.",
            "image": "assets/original-thali.jpg",
            "isBestSeller": true,
            "jainOption": true
        },
        {
            "id": "pkb-5",
            "category": "paneer-ki-bahar",
            "name": "Cheese Paneer Butter",
            "gujName": "ચીઝ પનીર બટર",
            "price": 280,
            "qty": "350 Gram",
            "desc": "Extra indulgent butter paneer masala blanketed under a generous layer of melting shredded cheese.",
            "image": "assets/original-thali.jpg",
            "isSpecial": true,
            "jainOption": true
        },
        {
            "id": "pkb-6",
            "category": "paneer-ki-bahar",
            "name": "Paneer Bhurji",
            "gujName": "પનીર ભુરજી",
            "price": 240,
            "qty": "350 Gram",
            "desc": "Freshly grated and crumbled paneer tossed with onions, tomatoes, green chillies and fresh coriander.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isBestSeller": true,
            "jainOption": true
        },
        {
            "id": "pkb-7",
            "category": "paneer-ki-bahar",
            "name": "Sp. Bhavnagari Paneer",
            "gujName": "સ્પે. ભાવનગરી પનીર",
            "price": 240,
            "qty": "350 Gram",
            "desc": "Paneer cubes tossed with mild green Bhavnagari chillies and roasted peanut-sesame masala.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isSpecial": true,
            "jainOption": true
        },
        {
            "id": "pkb-8",
            "category": "paneer-ki-bahar",
            "name": "Kaju Masala",
            "gujName": "કાજુ મસાલા",
            "price": 250,
            "qty": "350 Gram",
            "desc": "Roasted cashew nuts slow-cooked in rich spiced Kathiyawadi gravy with ground whole spices.",
            "image": "assets/original-thali.jpg",
            "isSpecial": true,
            "jainOption": true
        },
        {
            "id": "pkb-9",
            "category": "paneer-ki-bahar",
            "name": "Sp. Cheese Kaju Masala",
            "gujName": "સ્પે. ચીઝ કાજુ મસાલા",
            "price": 270,
            "qty": "350 Gram",
            "desc": "Crispy cashews cooked in rich dhaba gravy and enriched with grated creamy cheese.",
            "image": "assets/original-thali.jpg",
            "isSpecial": true,
            "jainOption": true
        },
        {
            "id": "pkb-10",
            "category": "paneer-ki-bahar",
            "name": "Palak Paneer",
            "gujName": "પાલક પનીર",
            "price": 230,
            "qty": "350 Gram",
            "desc": "Pure spinach puree tempered with garlic, cumin, green chillies and soft cottage cheese.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "jainOption": true
        },
        {
            "id": "pkb-11",
            "category": "paneer-ki-bahar",
            "name": "Cheese Paneer Gotalo",
            "gujName": "ચીઝ પનીર ગોટાળો",
            "price": 290,
            "qty": "350 Gram",
            "desc": "Dhaba specialty of scrambled paneer, minced peppers, and aromatic spices smothered in molten cheese.",
            "image": "assets/original-thali.jpg",
            "isSpecial": true,
            "isBestSeller": true,
            "jainOption": true
        },
        {
            "id": "pkb-12",
            "category": "paneer-ki-bahar",
            "name": "Cheese Lasan Kali Shak",
            "gujName": "ચીઝ લસણ કળીનું શાક",
            "price": 280,
            "qty": "350 Gram",
            "desc": "Whole peeled garlic cloves slow-simmered with dairy cheese in spiced red Kathiyawadi gravy.",
            "image": "assets/original-thali.jpg",
            "isSpecial": true
        },
        {
            "id": "pkb-13",
            "category": "paneer-ki-bahar",
            "name": "Cheese Kaju Lasan",
            "gujName": "ચીઝ કાજુ લસણ",
            "price": 290,
            "qty": "350 Gram",
            "desc": "Signature triple combination of cashews, garlic pods, and rich melting cheese in spicy gravy.",
            "image": "assets/original-thali.jpg",
            "isSpecial": true
        },
        {
            "id": "pkb-14",
            "category": "paneer-ki-bahar",
            "name": "Lasaniya Paneer",
            "gujName": "લસણીયા પનીર",
            "price": 280,
            "qty": "350 Gram",
            "desc": "Dhaba style fiery garlic-infused paneer curry simmered in pure double-filtered groundnut oil.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isSpecial": true,
            "isSpicy": true
        },
        {
            "id": "pkb-15",
            "category": "paneer-ki-bahar",
            "name": "Kathiyawadi Lasan Kali Shak",
            "gujName": "કાઠીયાવાડી લસણ કળીનું શાક",
            "price": 240,
            "qty": "350 Gram",
            "desc": "Whole desi garlic cloves braised in authentic Saurashtra red pepper tikhari masala.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isSpecial": true,
            "isSpicy": true
        },
        {
            "id": "pkb-16",
            "category": "paneer-ki-bahar",
            "name": "Kaju Lasan Kali Shak",
            "gujName": "કાજુ લસણ કળીનું શાક",
            "price": 270,
            "qty": "350 Gram",
            "desc": "Whole garlic cloves and roasted cashew nuts slow-simmered in aromatic Saurashtra gravy.",
            "image": "assets/original-thali.jpg",
            "isSpecial": true
        },
        {
            "id": "ks-1",
            "category": "kathiyawadi-shak",
            "name": "Kathol (Any One)",
            "gujName": "કઠોળ (કોઈપણ એક)",
            "price": 130,
            "qty": "350 Gram",
            "desc": "Traditional nutritious whole pulses (Moong/Chana/Chawli) cooked in homestyle Saurashtra spices.",
            "image": "assets/kathiyawadi-shak-trio.jpg"
        },
        {
            "id": "ks-2",
            "category": "kathiyawadi-shak",
            "name": "Sev Tomato",
            "gujName": "સેવ ટામેટા",
            "price": 140,
            "qty": "350 Gram",
            "desc": "Juicy ripe tomatoes simmered in sweet, sour and spicy Kathiyawadi gravy, garnished with crispy sev.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isBestSeller": true
        },
        {
            "id": "ks-3",
            "category": "kathiyawadi-shak",
            "name": "Sev Lili Dungli",
            "gujName": "સેવ લીલી ડુંગળી",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Tender scallions and crispy Bhavnagari sev sautéed in double-filtered peanut oil and spices.",
            "image": "assets/kathiyawadi-shak-trio.jpg"
        },
        {
            "id": "ks-4",
            "category": "kathiyawadi-shak",
            "name": "Ratlami Sev Tomato",
            "gujName": "રતલામી સેવ ટમેટા",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Fiery clove-infused Ratlami sev simmered in tangy Kathiyawadi tomato gravy.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isSpicy": true
        },
        {
            "id": "ks-5",
            "category": "kathiyawadi-shak",
            "name": "Cheese Sev Dungli",
            "gujName": "ચીઝ સેવ ડુંગળી",
            "price": 190,
            "qty": "350 Gram",
            "desc": "Spring onions and crunchy sev smothered under layer of grated melted cheese.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isSpecial": true
        },
        {
            "id": "ks-6",
            "category": "kathiyawadi-shak",
            "name": "Bhareli Dungli",
            "gujName": "ભરેલી ડુંગળી",
            "price": 180,
            "qty": "350 Gram",
            "desc": "Small whole onions stuffed with roasted peanut, sesame, besan and authentic dhaba masala.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isSpecial": true
        },
        {
            "id": "ks-7",
            "category": "kathiyawadi-shak",
            "name": "Lasaniya Bateta",
            "gujName": "લસણીયા બટેટા",
            "price": 160,
            "qty": "350 Gram",
            "desc": "Baby potato cubes simmered in fiery red garlic and chili Saurashtra paste.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isSpicy": true,
            "isSpecial": true
        },
        {
            "id": "ks-8",
            "category": "kathiyawadi-shak",
            "name": "Vatana Bateta",
            "gujName": "વટાણા બટેટા",
            "price": 160,
            "qty": "350 Gram",
            "desc": "Classic comfort combination of green peas and potato cubes in rich spiced curry.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "ks-9",
            "category": "kathiyawadi-shak",
            "name": "Dum Aloo",
            "gujName": "દમ આલુ",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Slow-cooked seasoned baby potatoes in rich spiced tomato-yogurt gravy.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "ks-10",
            "category": "kathiyawadi-shak",
            "name": "Jeera Aloo",
            "gujName": "જીરા આલુ",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Pan-roasted potatoes tempered with crackled cumin seeds, green chillies and fresh coriander.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "ks-11",
            "category": "kathiyawadi-shak",
            "name": "Bateta Suki Bhaji",
            "gujName": "બટેટા સુકી ભાજી",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Fasting-style dry spiced potatoes with cumin, roasted peanuts, green chillies and lemon juice.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "ks-12",
            "category": "kathiyawadi-shak",
            "name": "Ringan Nu Bharthu",
            "gujName": "રીંગણનું ભરથુ",
            "price": 180,
            "qty": "350 Gram",
            "desc": "Wood-fire roasted purple eggplant mashed with garlic, spring onions, tomatoes and pure oil.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isBestSeller": true,
            "isSpecial": true
        },
        {
            "id": "ks-13",
            "category": "kathiyawadi-shak",
            "name": "Bharela Ravaiya",
            "gujName": "ભરેલા રવૈયા",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Tender baby eggplants stuffed with savory roasted peanut and besan masala.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isSpecial": true
        },
        {
            "id": "ks-14",
            "category": "kathiyawadi-shak",
            "name": "Ravaiya Bateta",
            "gujName": "રવૈયા બટેટા",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Baby eggplants and potato wedges slow-cooked together in rustic Saurashtra gravy.",
            "image": "assets/kathiyawadi-shak-trio.jpg"
        },
        {
            "id": "ks-15",
            "category": "kathiyawadi-shak",
            "name": "Mix Lilotari",
            "gujName": "મીક્ષ લીલોતરી",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Wholesome medley of fresh green garden vegetables cooked with mild Kathiyawadi spices.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "ks-16",
            "category": "kathiyawadi-shak",
            "name": "Rajwadi Dhokli",
            "gujName": "રજવાડી ઢોકળી",
            "price": 180,
            "qty": "350 Gram",
            "desc": "Royal gram flour spiced diamond dumplings simmered in rich fragrant curry.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isSpecial": true
        },
        {
            "id": "ks-17",
            "category": "kathiyawadi-shak",
            "name": "Methi Dhokli",
            "gujName": "મેથી ઢોકળી",
            "price": 190,
            "qty": "350 Gram",
            "desc": "Fenugreek leaves kneaded into besan dumplings and slow-simmered in dhaba curry.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "ks-18",
            "category": "kathiyawadi-shak",
            "name": "Lasaniya Ganthiya",
            "gujName": "લસણીયા ગાંઠીયા",
            "price": 160,
            "qty": "350 Gram",
            "desc": "Crisp Bhavnagari ganthiya simmered in pungent roasted garlic gravy.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isSpicy": true
        },
        {
            "id": "ks-19",
            "category": "kathiyawadi-shak",
            "name": "Dahi ni Kadhi",
            "gujName": "દહીંની કઢી",
            "price": 150,
            "qty": "350 Gram",
            "desc": "Saurashtra buttermilk curry tempered with cloves, cinnamon, mustard seeds and curry leaves.",
            "image": "assets/undhiyu-khichdi.jpg"
        },
        {
            "id": "ks-20",
            "category": "kathiyawadi-shak",
            "name": "Dudh Sev",
            "gujName": "દૂધ સેવ",
            "price": 190,
            "qty": "350 Gram",
            "desc": "Crisp savory sev simmered gently in spiced milk gravy for rich soothing taste.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isSpecial": true
        },
        {
            "id": "ks-21",
            "category": "kathiyawadi-shak",
            "name": "Sing Bhajiya Shak",
            "gujName": "સીંગ ભજીયાનું શાક",
            "price": 190,
            "qty": "350 Gram",
            "desc": "Crunchy peanut bhajiya cooked in spicy garlic-infused tomato gravy.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isSpecial": true
        },
        {
            "id": "ks-22",
            "category": "kathiyawadi-shak",
            "name": "Kaju Ganthiya",
            "gujName": "કાજુ ગાંઠિયા",
            "price": 180,
            "qty": "350 Gram",
            "desc": "Rich Saurashtra style cashew nuts and crispy Bhavnagari ganthiya in aromatic spiced gravy.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isSpecial": true,
            "isBestSeller": true
        },
        {
            "id": "ks-23",
            "category": "kathiyawadi-shak",
            "name": "Lili Dungali Ganthiya",
            "gujName": "લીલી ડુંગળી ગાંઠિયા",
            "price": 160,
            "qty": "350 Gram",
            "desc": "Tender spring onions sauted with crunchy ganthiya and traditional desi spices.",
            "image": "assets/kathiyawadi-shak-trio.jpg"
        },
        {
            "id": "ks-24",
            "category": "kathiyawadi-shak",
            "name": "Dahi Tikhari",
            "gujName": "ઠંડુ વઘારેલું દહીં (તીખારી)",
            "price": 150,
            "qty": "350 Gram",
            "desc": "Iconic Kathiyawadi tempered curd infused with mustard seeds, garlic, red chillies and curry leaves.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isSpecial": true
        },
        {
            "id": "ks-25",
            "category": "kathiyawadi-shak",
            "name": "Sp. Jalaram Shak",
            "gujName": "સ્પે. જલારામ શાક",
            "price": 190,
            "qty": "350 Gram",
            "desc": "Our house specialty royal curry crafted with secret Dhaba masala blend, rich paneer & kaju.",
            "image": "assets/original-thali.jpg",
            "isSpecial": true,
            "isBestSeller": true
        },
        {
            "id": "ks-26",
            "category": "kathiyawadi-shak",
            "name": "Sp. Papad Tomato",
            "gujName": "સ્પે. પાપડ ટામેટા",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Sun-dried roasted papad simmered in rich sweet-and-sour Kathiyawadi tomato gravy.",
            "image": "assets/kathiyawadi-shak-trio.jpg"
        },
        {
            "id": "ks-27",
            "category": "kathiyawadi-shak",
            "name": "Rasawala Methi-Muthiya Shak",
            "gujName": "રસાવાળા મેથીના મુઠિયાનું શાક",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Handcrafted golden fenugreek muthiya dumplings cooked in authentic spiced Saurashtra rasa.",
            "image": "assets/undhiyu-khichdi.jpg",
            "isSpecial": true
        },
        {
            "id": "ks-28",
            "category": "kathiyawadi-shak",
            "name": "Sp. Bhindi Masala",
            "gujName": "સ્પે. ભીંડી મસાલા",
            "price": 160,
            "qty": "350 Gram",
            "desc": "Crisp pan-tossed okra coated with roasted peanut, sesame and traditional aromatic masala.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "ks-29",
            "category": "kathiyawadi-shak",
            "name": "Dahi Bhindi Masala",
            "gujName": "દહીં ભીંડી મસાલા",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Fresh bhindi simmered smoothly in tangy spiced beaten curd gravy.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "ks-30",
            "category": "kathiyawadi-shak",
            "name": "Sp. Lili Dungli Papad",
            "gujName": "સ્પે. લીલી ડુંગળી પાપડ",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Fresh scallions and crispy papad chunks tossed in double-filtered peanut oil gravy.",
            "image": "assets/kathiyawadi-shak-trio.jpg"
        },
        {
            "id": "ks-31",
            "category": "kathiyawadi-shak",
            "name": "Sp. Methi Papad",
            "gujName": "સ્પે. મેથી પાપડ",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Fresh aromatic green fenugreek leaves harmonized with roasted spiced urad papad.",
            "image": "assets/kathiyawadi-shak-trio.jpg"
        },
        {
            "id": "ks-32",
            "category": "kathiyawadi-shak",
            "name": "Methi Matar Malai",
            "gujName": "મેથી મટર મલાઈ",
            "price": 190,
            "qty": "350 Gram",
            "desc": "Rich creamy mild curry with sweet green peas and fragrant fresh fenugreek leaves.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "ks-33",
            "category": "kathiyawadi-shak",
            "name": "Methi Vatana Bateka",
            "gujName": "મેથી વટાણા બટેટા",
            "price": 160,
            "qty": "350 Gram",
            "desc": "Classic comfort curry of potato cubes, tender peas and fenugreek greens in dhaba style.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "ks-34",
            "category": "kathiyawadi-shak",
            "name": "Palak Vatana",
            "gujName": "પાલક વટાણા બટેકા",
            "price": 160,
            "qty": "350 Gram",
            "desc": "Nutrient-packed spinach puree simmered with potatoes and tender green peas.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "ks-35",
            "category": "kathiyawadi-shak",
            "name": "Kathiyawadi Bharela Marcha",
            "gujName": "કાઠીયાવાડી ભરેલા મરચા",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Plump green Bhavnagari chillies stuffed with seasoned besan, peanuts and ground spices.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isSpecial": true
        },
        {
            "id": "ks-36",
            "category": "kathiyawadi-shak",
            "name": "Chana Masala",
            "gujName": "ચણા મસાલા",
            "price": 160,
            "qty": "350 Gram",
            "desc": "Soft chickpeas slow-cooked in robust tomato and whole roasted Kathiyawadi masala.",
            "image": "assets/kathiyawadi-shak-trio.jpg"
        },
        {
            "id": "js-1",
            "category": "jain-shak",
            "name": "Sev Tomato",
            "gujName": "સેવ ટામેટા",
            "price": 140,
            "qty": "350 Gram",
            "desc": "Pure Jain preparation of juicy ripe tomatoes simmered with spices and garnished with crisp sev (No onion, no garlic).",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isJain": true,
            "isBestSeller": true
        },
        {
            "id": "js-2",
            "category": "jain-shak",
            "name": "Ringan Nu Bharthu",
            "gujName": "રીંગણનું ભરથું",
            "price": 180,
            "qty": "350 Gram",
            "desc": "Wood-fire roasted tender purple eggplant mashed with tomatoes, green chillies and pure filtered oil (Jain style).",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isJain": true,
            "isBestSeller": true
        },
        {
            "id": "js-3",
            "category": "jain-shak",
            "name": "Bharela Ravaiya",
            "gujName": "ભરેલા રવૈયા",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Baby brinjals stuffed with dry roast peanut, sesame and Jain-friendly fragrant spices.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isJain": true
        },
        {
            "id": "js-4",
            "category": "jain-shak",
            "name": "Rajwadi Dhokli",
            "gujName": "રજવાડી ઢોકળી",
            "price": 180,
            "qty": "350 Gram",
            "desc": "Steamed gram flour diamond dumplings simmered in regal Jain spiced curry.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isJain": true,
            "isSpecial": true
        },
        {
            "id": "js-5",
            "category": "jain-shak",
            "name": "Methi Dhokli",
            "gujName": "મેથી ઢોકળી",
            "price": 190,
            "qty": "350 Gram",
            "desc": "Fresh fenugreek leaves infused into besan dhoklis, simmered in thick Saurashtra Jain gravy.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isJain": true
        },
        {
            "id": "js-6",
            "category": "jain-shak",
            "name": "Kaju Ganthiya",
            "gujName": "કાજુ ગાંઠિયા",
            "price": 180,
            "qty": "350 Gram",
            "desc": "Rich cashew nuts and bhavnagari sev in completely onion-garlic free Jain masala gravy.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isJain": true
        },
        {
            "id": "js-7",
            "category": "jain-shak",
            "name": "Vagharelu Dahi",
            "gujName": "વઘારેલું દહીં",
            "price": 150,
            "qty": "350 Gram",
            "desc": "Fresh wholesome curd tempered with cumin, green chilies and pure filtered oil.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isJain": true
        },
        {
            "id": "js-8",
            "category": "jain-shak",
            "name": "Papad Tomato",
            "gujName": "પાપડ ટામેટા",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Tangy tomato base prepared with roasted papad as per strict Jain culinary principles.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isJain": true
        },
        {
            "id": "js-9",
            "category": "jain-shak",
            "name": "Bhindi Masala",
            "gujName": "ભીંડી મસાલા",
            "price": 160,
            "qty": "350 Gram",
            "desc": "Crispy fried okra gently seasoned with cumin, coriander and amchur (No onion, no garlic).",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isJain": true
        },
        {
            "id": "js-10",
            "category": "jain-shak",
            "name": "Bharela Marcha",
            "gujName": "ભરેલા મરચા",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Mild green peppers stuffed with sweet and savoury spiced gram flour mix.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isJain": true
        },
        {
            "id": "ss-1",
            "category": "seasonal-shak",
            "name": "Sp. Surti Undhiyu",
            "gujName": "સ્પે. સુરતી ઊંધિયું",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Grand winter royal delicacy of seasonal greens, purple yam, papdi, muthiya & freshly grated coconut.",
            "image": "assets/undhiyu-khichdi.jpg",
            "isSpecial": true,
            "isBestSeller": true
        },
        {
            "id": "ss-2",
            "category": "seasonal-shak",
            "name": "Sp. Lili Haldar Nu Shak",
            "gujName": "સ્પે. લીલી હળદરનું શાક",
            "price": 260,
            "qty": "350 Gram",
            "desc": "Exquisite raw golden turmeric roots sauteed slowly in pure ghee and winter spices. Immunity powerhouse.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isSpecial": true
        },
        {
            "id": "ss-3",
            "category": "seasonal-shak",
            "name": "Sp. Suki Tuver Totha",
            "gujName": "સ્પે. સુકી તુવેર ટોઠા",
            "price": 170,
            "qty": "350 Gram",
            "desc": "Authentic North Gujarat style spicy whole dry pigeon peas stew served with jalebi / rotla.",
            "image": "assets/kathiyawadi-shak-trio.jpg"
        },
        {
            "id": "ss-4",
            "category": "seasonal-shak",
            "name": "Sp. Sarso Nu Shak (Punjabi)",
            "gujName": "સ્પે. સરસોનું શાક (પંજાબી)",
            "price": 190,
            "qty": "350 Gram",
            "desc": "Slow-simmered winter mustard greens with makki rotlo compatibility.",
            "image": "assets/bajri-rotlo.jpg"
        },
        {
            "id": "bkb-1",
            "category": "basmati-ki-bahar",
            "name": "Jalaram Khichadi - Kadhi",
            "gujName": "જલારામ ખીચડી કઢી",
            "price": 140,
            "qty": "400 Gram",
            "desc": "Our legendary comforting yellow lentil khichdi accompanied with sweet and spicy Gujarati kadhi.",
            "image": "assets/undhiyu-khichdi.jpg",
            "isSpecial": true,
            "isBestSeller": true
        },
        {
            "id": "bkb-2",
            "category": "basmati-ki-bahar",
            "name": "Masala Khichadi - Kadhi",
            "gujName": "મસાલા ખીચડી કઢી",
            "price": 160,
            "qty": "400 Gram",
            "desc": "Spicy tempered vegetable khichdi paired with piping hot fragrant kadhi.",
            "image": "assets/undhiyu-khichdi.jpg",
            "isSpecial": true
        },
        {
            "id": "bkb-3",
            "category": "basmati-ki-bahar",
            "name": "Rajwadi Khichadi - Kadhi",
            "gujName": "રજવાડી ખીચડી કઢી",
            "price": 170,
            "qty": "400 Gram",
            "desc": "Royal khichdi prepared with pure ghee, whole spices, dry fruits and rich kadhi.",
            "image": "assets/undhiyu-khichdi.jpg",
            "isSpecial": true
        },
        {
            "id": "bkb-4",
            "category": "basmati-ki-bahar",
            "name": "Kadhi Bhat",
            "gujName": "કઢી ભાત",
            "price": 120,
            "qty": "400 Gram",
            "desc": "Steamed long grain basmati rice served with traditional buttermilk kadhi.",
            "image": "assets/undhiyu-khichdi.jpg"
        },
        {
            "id": "bkb-5",
            "category": "basmati-ki-bahar",
            "name": "Dal Bhat",
            "gujName": "દાળ ભાત",
            "price": 120,
            "qty": "400 Gram",
            "desc": "Aromatic basmati rice served with homestyle sweet and tangy Gujarati toor dal.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "bkb-6",
            "category": "basmati-ki-bahar",
            "name": "Plain Bhat",
            "gujName": "સાદા ભાત",
            "price": 80,
            "qty": "200 Gram",
            "desc": "Fluffy steamed long grain basmati rice.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "bkb-7",
            "category": "basmati-ki-bahar",
            "name": "Jeera Bhat",
            "gujName": "જીરા ભાત",
            "price": 130,
            "qty": "200 Gram",
            "desc": "Basmati rice fragrant with crackled cumin seeds and pure ghee.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "bkb-8",
            "category": "basmati-ki-bahar",
            "name": "Masala Bhat",
            "gujName": "મસાલા ભાત",
            "price": 150,
            "qty": "200 Gram",
            "desc": "Fragrant spiced rice tempered with whole cloves, cinnamon and curry leaves.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "bkb-9",
            "category": "basmati-ki-bahar",
            "name": "Veg. Pulav",
            "gujName": "વેજ. પુલાવ",
            "price": 150,
            "qty": "200 Gram",
            "desc": "Garden fresh vegetables simmered with premium long grain basmati rice.",
            "image": "assets/undhiyu-khichdi.jpg"
        },
        {
            "id": "bkb-10",
            "category": "basmati-ki-bahar",
            "name": "Kadhi Pulav",
            "gujName": "કઢી પુલાવ",
            "price": 170,
            "qty": "400 Gram",
            "desc": "Rich vegetable pulav served alongside authentic Gujarati kadhi.",
            "image": "assets/undhiyu-khichdi.jpg"
        },
        {
            "id": "bkb-11",
            "category": "basmati-ki-bahar",
            "name": "Paneer Pulav",
            "gujName": "પનીર પુલાવ",
            "price": 200,
            "qty": "400 Gram",
            "desc": "Aromatic basmati rice tossed with tender paneer cubes and mild spices.",
            "image": "assets/original-thali.jpg",
            "isSpecial": true
        },
        {
            "id": "dk-1",
            "category": "dal-kadhi",
            "name": "Dal Fry",
            "gujName": "દાલ ફ્રાય",
            "price": 140,
            "qty": "300 Gram",
            "desc": "Yellow lentils cooked with garlic, onions, tomatoes and fresh dhaba spices.",
            "image": "assets/kathiyawadi-shak-trio.jpg"
        },
        {
            "id": "dk-2",
            "category": "dal-kadhi",
            "name": "Dal Fry Butter",
            "gujName": "દાલ ફ્રાય બટર",
            "price": 160,
            "qty": "300 Gram",
            "desc": "Creamy dal fry topped with a generous melting slab of fresh dairy butter.",
            "image": "assets/kathiyawadi-shak-trio.jpg"
        },
        {
            "id": "dk-3",
            "category": "dal-kadhi",
            "name": "Dal Fry Tadaka",
            "gujName": "દાલ ફ્રાય તડકા",
            "price": 160,
            "qty": "300 Gram",
            "desc": "Double tempered with ghee, dry Kashmiri red chillies, mustard seeds and hing.",
            "image": "assets/kathiyawadi-shak-trio.jpg",
            "isSpecial": true
        },
        {
            "id": "dk-4",
            "category": "dal-kadhi",
            "name": "Gujarati Mithi Dal",
            "gujName": "ગુજરાતી મીઠી દાલ",
            "price": 60,
            "qty": "200 Gram",
            "desc": "Traditional sweet and sour toor dal simmered with kokum, jaggery and peanuts.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "dk-5",
            "category": "dal-kadhi",
            "name": "Kadhi",
            "gujName": "કઢી",
            "price": 60,
            "qty": "200 Gram",
            "desc": "Authentic Gujarati yogurt-besan broth tempered with cinnamon, cloves and curry leaves.",
            "image": "assets/undhiyu-khichdi.jpg"
        },
        {
            "id": "sw-1",
            "category": "sweets",
            "name": "Rajbhog Mattho",
            "gujName": "રાજભોગ મઠ્ઠો",
            "price": 60,
            "qty": "80 Gram.",
            "desc": "Silky strained shrikhand laced with saffron, green cardamom, almond and pistachio flakes.",
            "image": "assets/original-thali.jpg",
            "isBestSeller": true,
            "isJain": true
        },
        {
            "id": "sw-2",
            "category": "sweets",
            "name": "Sp. Gulab Jamun (3 Pcs)",
            "gujName": "સ્પે. ગુલાબ જાંબુ (૩ નંગ)",
            "price": 60,
            "qty": "3 Pcs",
            "desc": "Soft melt-in-mouth khoya balls soaked in warm rose and cardamom scented sugar syrup.",
            "image": "assets/original-thali.jpg",
            "isJain": true
        },
        {
            "id": "sw-3",
            "category": "sweets",
            "name": "Sp. Bhakhari Nu Churmu",
            "gujName": "સ્પે. ભાખરીનું ચુરમું",
            "price": 150,
            "qty": "200 Gram",
            "desc": "Crushed crispy whole wheat bhakhari blended with organic jaggery and generous pure desi ghee.",
            "image": "assets/original-thali.jpg",
            "isSpecial": true,
            "isBestSeller": true,
            "isJain": true
        },
        {
            "id": "sw-4",
            "category": "sweets",
            "name": "Sp. Bajri Na Rotla nu Churmu",
            "gujName": "સ્પે. બાજરીના રોટલાનું ચુરમું",
            "price": 150,
            "qty": "200 Gram",
            "desc": "Traditional village-style warm dessert of hand-crushed Bajri Rotla, jaggery and steaming hot ghee.",
            "image": "assets/bajri-rotlo.jpg",
            "isSpecial": true,
            "isJain": true
        },
        {
            "id": "akm-1",
            "category": "angaro-ki-mehfil",
            "name": "Plain Chapati",
            "gujName": "પ્લેન ચપાટી",
            "price": 16,
            "qty": "1 Pc",
            "desc": "Soft homestyle whole wheat phulka roasted on griddle.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "akm-2",
            "category": "angaro-ki-mehfil",
            "name": "Butter Chapati",
            "gujName": "બટર ચપાટી",
            "price": 18,
            "qty": "1 Pc",
            "desc": "Tender wheat roti brushed generously with fresh dairy butter.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "akm-3",
            "category": "angaro-ki-mehfil",
            "name": "Bajari no Rotlo",
            "gujName": "બાજરીનો રોટલો",
            "price": 35,
            "qty": "1 Pc",
            "desc": "Clay chulha tawa baked thick pearl millet bread served hot with dollop of pure desi makhan.",
            "image": "assets/bajri-rotlo.jpg",
            "isBestSeller": true
        },
        {
            "id": "akm-4",
            "category": "angaro-ki-mehfil",
            "name": "Tava Parotha",
            "gujName": "તવા પરોઠા",
            "price": 35,
            "qty": "1 Pc",
            "desc": "Flaky layered golden griddle paratha.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "akm-5",
            "category": "angaro-ki-mehfil",
            "name": "Tava Parotha Butter",
            "gujName": "તવા પરોઠા બટર",
            "price": 40,
            "qty": "1 Pc",
            "desc": "Golden crispy tawa paratha basted with rich fresh butter.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "akm-6",
            "category": "angaro-ki-mehfil",
            "name": "Sp. Bhakhari",
            "gujName": "સ્પે. ભાખરી",
            "price": 25,
            "qty": "1 Pc",
            "desc": "Crispy golden traditional Gujarati biscuit-like whole wheat flatbread.",
            "image": "assets/kathiyawadi-thali-hero.jpg"
        },
        {
            "id": "akm-7",
            "category": "angaro-ki-mehfil",
            "name": "Sp. Makaino Rotlo (Seasonal)",
            "gujName": "સ્પે. મકાઈનો રોટલો (સિઝનલ)",
            "price": 35,
            "qty": "1 Pc",
            "desc": "Seasonal sweet yellow cornmeal flatbread hand-flattened and roasted on chulha.",
            "image": "assets/bajri-rotlo.jpg"
        },
        {
            "id": "akm-8",
            "category": "angaro-ki-mehfil",
            "name": "Vagharelo Rotlo (Dahi)",
            "gujName": "વઘારેલો રોટલો (દહીંમાં)",
            "price": 150,
            "qty": "350 Gram",
            "desc": "Signature Kathiyawadi broken Bajri Rotla cooked in tempered spiced sour curd gravy.",
            "image": "assets/bajri-rotlo.jpg",
            "isSpecial": true,
            "isBestSeller": true
        },
        {
            "id": "sd-1",
            "category": "sides",
            "name": "Roasted Papad",
            "gujName": "રોસ્ટેડ પાપડ",
            "price": 25,
            "qty": "1 Pc",
            "desc": "Flame roasted crispy urad dal papad.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isJain": true
        },
        {
            "id": "sd-2",
            "category": "sides",
            "name": "Fry Papad",
            "gujName": "ફ્રાય પાપડ",
            "price": 35,
            "qty": "1 Pc",
            "desc": "Golden crispy fried papad in pure filtered groundnut oil.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isJain": true
        },
        {
            "id": "sd-3",
            "category": "sides",
            "name": "Masala Papad",
            "gujName": "મસાલા પાપડ",
            "price": 70,
            "qty": "1 Pc",
            "desc": "Crispy roasted papad loaded with finely diced onions, tomatoes, coriander and tangy chaat masala.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isJain": true
        },
        {
            "id": "sd-4",
            "category": "sides",
            "name": "Cheese Masala Papad",
            "gujName": "ચીઝ મસાલા પાપડ",
            "price": 90,
            "qty": "1 Pc",
            "desc": "Crisp papad loaded with spiced onion-tomato salad and generously smothered in grated cheese.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isSpecial": true
        },
        {
            "id": "sd-5",
            "category": "sides",
            "name": "Butter Milk",
            "gujName": "છાસ",
            "price": 30,
            "qty": "200 ML",
            "desc": "Fresh, chilled Saurashtra spiced buttermilk churned with roasted jeera and mint.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isBestSeller": true,
            "isJain": true
        },
        {
            "id": "sd-6",
            "category": "sides",
            "name": "Plain Dahi",
            "gujName": "પ્લેન દહીં",
            "price": 70,
            "qty": "350 Gram",
            "desc": "Fresh set thick earthen curd.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isJain": true
        },
        {
            "id": "sd-7",
            "category": "sides",
            "name": "Ghee",
            "gujName": "ઘી",
            "price": 40,
            "qty": "20 ML",
            "desc": "Pure golden clarified butter for rotla and khichdi.",
            "image": "assets/kathiyawadi-thali-hero.jpg",
            "isJain": true
        },
        {
            "id": "sd-8",
            "category": "sides",
            "name": "Mineral Water",
            "gujName": "મીનરલ વોટર",
            "price": 20,
            "qty": "1 Ltr",
            "desc": "Packaged sealed 1 Liter pure drinking mineral water.",
            "image": "assets/water-assurance.jpg",
            "isJain": true
        }
    ]
};

if (typeof window !== 'undefined') {
    window.RESTAURANT_DATA = RESTAURANT_DATA;
}
if (typeof module !== 'undefined') {
    module.exports = RESTAURANT_DATA;
}
