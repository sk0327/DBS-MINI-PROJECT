// Curated luxury India travel packages
const packages = [
  {
    id: 1,
    title: "Royal Rajasthan Heritage",
    subtitle: "Palaces, Forts & Desert Sunsets",
    destination: "Rajasthan",
    region: "North India",
    duration: "7 Days / 6 Nights",
    durationDays: 7,
    price: 85000,
    rating: 4.9,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80",
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80",
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80",
    ],
    description: "Immerse yourself in the grandeur of Rajasthan's royal heritage. From the pink walls of Jaipur to the golden sands of Jaisalmer, experience a land where every palace tells a story of valor, romance, and timeless elegance.",
    highlights: [
      "Stay in restored heritage palace hotels",
      "Private sunset camel safari in Thar Desert",
      "Exclusive dinner at Mehrangarh Fort",
      "Hot air balloon ride over Jaipur",
      "Traditional Rajasthani cooking class",
      "Private guided tour of Amber Fort"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Jaipur — The Pink City",
        description: "Arrive at Jaipur International Airport. Private transfer to your heritage palace hotel. Evening welcome dinner with live folk music and traditional Rajasthani cuisine under the stars.",
        accommodation: "Rambagh Palace, Jaipur",
        transport: "Private luxury sedan with chauffeur",
        meals: "Welcome Dinner"
      },
      {
        day: 2,
        title: "Jaipur — Forts & Culture",
        description: "Morning visit to the magnificent Amber Fort with an elephant ride. Afternoon exploration of City Palace and Hawa Mahal. Optional hot air balloon ride at sunset over the Pink City.",
        accommodation: "Rambagh Palace, Jaipur",
        transport: "Private luxury vehicle",
        meals: "Breakfast, Lunch"
      },
      {
        day: 3,
        title: "Jaipur to Jodhpur — The Blue City",
        description: "Drive through the Aravalli Hills to Jodhpur. Visit the imposing Mehrangarh Fort with private guide. Evening walk through the blue-painted old city streets and spice markets.",
        accommodation: "Umaid Bhawan Palace, Jodhpur",
        transport: "Private luxury vehicle (5 hrs)",
        meals: "Breakfast, Dinner"
      },
      {
        day: 4,
        title: "Jodhpur to Jaisalmer — Golden Desert",
        description: "Journey to the golden city of Jaisalmer. Explore the living fort — one of the world's largest fully preserved fortified cities. Evening at your luxury desert camp.",
        accommodation: "Suryagarh Desert Camp, Jaisalmer",
        transport: "Private luxury vehicle (5 hrs)",
        meals: "Breakfast, Lunch, Dinner"
      },
      {
        day: 5,
        title: "Jaisalmer — Desert Experience",
        description: "Morning visit to Patwon Ki Haveli and Gadisar Lake. Afternoon private camel safari through the Sam Sand Dunes. Sunset champagne service atop the dunes with panoramic desert views.",
        accommodation: "Suryagarh Desert Camp, Jaisalmer",
        transport: "Camel & 4x4 vehicle",
        meals: "Breakfast, Lunch, Dinner"
      },
      {
        day: 6,
        title: "Jaisalmer to Udaipur — City of Lakes",
        description: "Fly to the romantic city of Udaipur. Afternoon boat ride on Lake Pichola with views of the City Palace and Jag Mandir. Evening Mewar Sound & Light show.",
        accommodation: "Taj Lake Palace, Udaipur",
        transport: "Domestic flight + private transfer",
        meals: "Breakfast, Dinner"
      },
      {
        day: 7,
        title: "Udaipur & Departure",
        description: "Morning visit to the City Palace Museum and Saheliyon Ki Bari garden. Farewell brunch at the iconic Lake Palace. Private transfer to airport for departure.",
        accommodation: "—",
        transport: "Private transfer to airport",
        meals: "Breakfast, Farewell Brunch"
      }
    ],
    accommodation: "5-Star Heritage Palaces & Luxury Camps",
    transport: "Private Chauffeur + Domestic Flight",
    meals: "Breakfast Daily + Select Meals",
    groupSize: "2–12 Travellers",
    difficulty: "Easy",
    bestSeason: "October – March",
    included: [
      "All accommodation in luxury heritage hotels",
      "Private chauffeur-driven luxury vehicle",
      "English-speaking expert guide",
      "All monument entry fees",
      "Daily breakfast + select meals",
      "Domestic flight (Jaisalmer–Udaipur)",
      "Camel safari & desert experience",
      "Airport transfers"
    ],
    excluded: [
      "International airfare",
      "Travel insurance",
      "Personal expenses & tips",
      "Optional hot air balloon ride",
      "Meals not mentioned in itinerary"
    ]
  },
  {
    id: 2,
    title: "Kerala — God's Own Country",
    subtitle: "Backwaters, Spice Gardens & Ayurveda",
    destination: "Kerala",
    region: "South India",
    duration: "6 Days / 5 Nights",
    durationDays: 6,
    price: 72000,
    rating: 4.8,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800&q=80",
    ],
    description: "Drift through emerald backwaters on a luxury houseboat, rejuvenate with authentic Ayurvedic treatments, and explore misty tea plantations in the Western Ghats. Kerala offers a serene escape into nature's finest canvas.",
    highlights: [
      "Overnight luxury houseboat cruise on Alleppey backwaters",
      "Private Ayurvedic spa treatment",
      "Tea plantation tour in Munnar",
      "Periyar Wildlife Sanctuary visit",
      "Traditional Kathakali dance performance",
      "Spice garden walk with expert botanist"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Kochi — Queen of the Arabian Sea",
        description: "Arrive at Cochin International Airport. Visit Fort Kochi, Chinese fishing nets, and St. Francis Church. Evening Kathakali performance at a heritage theater.",
        accommodation: "Brunton Boatyard, Fort Kochi",
        transport: "Private vehicle",
        meals: "Welcome Dinner"
      },
      {
        day: 2,
        title: "Kochi to Munnar — Tea Country",
        description: "Scenic drive through winding mountain roads to Munnar. Stop at Cheeyappara waterfalls. Afternoon visit to tea museum and plantation walk. Evening at your hillside resort.",
        accommodation: "Windermere Estate, Munnar",
        transport: "Private vehicle (4 hrs)",
        meals: "Breakfast, Lunch"
      },
      {
        day: 3,
        title: "Munnar — Misty Mountains",
        description: "Morning trek through Eravikulam National Park to see Nilgiri Tahr. Visit Mattupetty Dam and Top Station for panoramic views. Afternoon spice garden tour.",
        accommodation: "Windermere Estate, Munnar",
        transport: "Private vehicle",
        meals: "Breakfast, Dinner"
      },
      {
        day: 4,
        title: "Munnar to Thekkady — Wildlife & Spices",
        description: "Drive to Thekkady and Periyar Wildlife Sanctuary. Afternoon boat safari on Periyar Lake spotting elephants and exotic birds. Evening spice plantation tour.",
        accommodation: "Spice Village, Thekkady",
        transport: "Private vehicle (4 hrs)",
        meals: "Breakfast, Lunch, Dinner"
      },
      {
        day: 5,
        title: "Thekkady to Alleppey — Backwaters",
        description: "Morning drive to Alleppey. Board your private luxury houseboat for an overnight cruise through the serene Kerala backwaters, passing rice paddies and coconut groves.",
        accommodation: "Premium Houseboat, Alleppey Backwaters",
        transport: "Private vehicle + Houseboat",
        meals: "Breakfast, Lunch, Dinner"
      },
      {
        day: 6,
        title: "Alleppey & Departure",
        description: "Wake up to the tranquil sounds of the backwaters. Disembark after breakfast. Optional Ayurvedic massage before private transfer to Cochin Airport.",
        accommodation: "—",
        transport: "Private transfer to airport",
        meals: "Breakfast"
      }
    ],
    accommodation: "Boutique Resorts & Premium Houseboat",
    transport: "Private Chauffeur Throughout",
    meals: "Breakfast Daily + Select Meals",
    groupSize: "2–10 Travellers",
    difficulty: "Easy",
    bestSeason: "September – March",
    included: [
      "All accommodation in boutique properties",
      "Private luxury houseboat (overnight)",
      "Private chauffeur-driven vehicle",
      "English-speaking naturalist guide",
      "All entry fees & boat safaris",
      "Daily breakfast + select meals",
      "Kathakali performance tickets",
      "Airport transfers"
    ],
    excluded: [
      "International airfare",
      "Travel insurance",
      "Personal expenses & tips",
      "Optional Ayurvedic treatments",
      "Meals not mentioned"
    ]
  },
  {
    id: 3,
    title: "Enchanting Kashmir Valley",
    subtitle: "Houseboats, Meadows & Himalayan Serenity",
    destination: "Kashmir",
    region: "North India",
    duration: "5 Days / 4 Nights",
    durationDays: 5,
    price: 65000,
    rating: 4.9,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
    ],
    description: "Discover paradise on earth in the Kashmir Valley. Float on the mirror-like Dal Lake in a luxury houseboat, trek through alpine meadows of Gulmarg, and experience the warm hospitality of Kashmir's rich cultural heritage.",
    highlights: [
      "Luxury houseboat stay on Dal Lake",
      "Shikara ride at sunset on Dal Lake",
      "Gondola ride to Apharwat Peak, Gulmarg",
      "Saffron fields visit in Pampore",
      "Mughal Gardens tour — Shalimar & Nishat",
      "Traditional Wazwan feast"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Srinagar",
        description: "Arrive at Srinagar Airport amidst breathtaking mountain views. Transfer to your luxury houseboat on Dal Lake. Evening Shikara ride through floating gardens and lotus blooms.",
        accommodation: "Sukoon Houseboat, Dal Lake",
        transport: "Private vehicle + Shikara",
        meals: "Welcome Dinner (Wazwan)"
      },
      {
        day: 2,
        title: "Srinagar — Gardens & Heritage",
        description: "Visit the stunning Mughal Gardens — Shalimar Bagh, Nishat Bagh, and Chashme Shahi. Afternoon explore the old city, Jamia Masjid, and local handicraft markets for Pashmina shawls.",
        accommodation: "Sukoon Houseboat, Dal Lake",
        transport: "Private vehicle + Shikara",
        meals: "Breakfast, Lunch"
      },
      {
        day: 3,
        title: "Gulmarg — Meadow of Flowers",
        description: "Day excursion to Gulmarg (2,650m). Ride the Gulmarg Gondola — one of the world's highest cable cars — for panoramic Himalayan views. Optional pony ride through meadows.",
        accommodation: "Sukoon Houseboat, Dal Lake",
        transport: "Private vehicle (2 hrs each way)",
        meals: "Breakfast, Dinner"
      },
      {
        day: 4,
        title: "Pahalgam — Valley of Shepherds",
        description: "Drive to Pahalgam through saffron fields and pine forests. Visit Betaab Valley and Aru Valley. Riverside lunch with mountain views. Return to Srinagar for sunset Shikara ride.",
        accommodation: "The Lalit Grand Palace, Srinagar",
        transport: "Private vehicle (3 hrs each way)",
        meals: "Breakfast, Lunch, Dinner"
      },
      {
        day: 5,
        title: "Srinagar & Departure",
        description: "Morning visit to the famous floating vegetable market on Dal Lake (seasonal). Last-minute shopping for saffron, dry fruits, and Kashmiri crafts. Transfer to airport.",
        accommodation: "—",
        transport: "Private transfer to airport",
        meals: "Breakfast"
      }
    ],
    accommodation: "Luxury Houseboat & Heritage Hotel",
    transport: "Private Chauffeur + Shikara",
    meals: "Breakfast Daily + Select Meals",
    groupSize: "2–8 Travellers",
    difficulty: "Easy–Moderate",
    bestSeason: "March – October",
    included: [
      "Luxury houseboat on Dal Lake (3 nights)",
      "Heritage hotel (1 night)",
      "Private chauffeur-driven vehicle",
      "Expert local guide",
      "Gulmarg Gondola tickets",
      "Shikara rides",
      "Daily breakfast + select meals",
      "Airport transfers"
    ],
    excluded: [
      "Airfare to/from Srinagar",
      "Travel insurance",
      "Personal expenses & tips",
      "Pony rides in Gulmarg/Pahalgam",
      "Meals not mentioned"
    ]
  },
  {
    id: 4,
    title: "Golden Triangle & Varanasi",
    subtitle: "Mughal Marvels & Sacred Ghats",
    destination: "Delhi–Agra–Varanasi",
    region: "North India",
    duration: "6 Days / 5 Nights",
    durationDays: 6,
    price: 78000,
    rating: 4.7,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&q=80",
      "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?w=800&q=80",
    ],
    description: "Witness the eternal beauty of the Taj Mahal at sunrise, explore Delhi's Mughal grandeur, and experience the spiritual intensity of Varanasi's ancient ghats on the banks of the holy Ganges.",
    highlights: [
      "Sunrise visit to the Taj Mahal",
      "Private rickshaw tour of Old Delhi",
      "Evening Ganga Aarti ceremony at Dashashwamedh Ghat",
      "Morning boat ride on the Ganges",
      "Qutub Minar & Humayun's Tomb visits",
      "Agra Fort private guided tour"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Delhi",
        description: "Arrive in New Delhi. Afternoon heritage walk through Lutyens' Delhi — India Gate, Rashtrapati Bhavan, and Parliament House. Evening dinner at a rooftop restaurant overlooking the city.",
        accommodation: "The Imperial, New Delhi",
        transport: "Private luxury vehicle",
        meals: "Welcome Dinner"
      },
      {
        day: 2,
        title: "Delhi — Old & New",
        description: "Morning explore Old Delhi — Jama Masjid, Chandni Chowk by rickshaw, Red Fort. Afternoon visit Humayun's Tomb, Qutub Minar. Evening at Dilli Haat crafts bazaar.",
        accommodation: "The Imperial, New Delhi",
        transport: "Private vehicle + rickshaw",
        meals: "Breakfast, Lunch"
      },
      {
        day: 3,
        title: "Delhi to Agra — City of Love",
        description: "Drive to Agra on the Yamuna Expressway. Afternoon visit Agra Fort. Sunset views of the Taj Mahal from Mehtab Bagh across the river.",
        accommodation: "The Oberoi Amarvilas, Agra",
        transport: "Private vehicle (4 hrs)",
        meals: "Breakfast, Dinner"
      },
      {
        day: 4,
        title: "Agra — Taj Mahal & Flight to Varanasi",
        description: "Sunrise visit to the Taj Mahal — witness marble change color with the rising sun. Visit Itimad-ud-Daulah (Baby Taj). Afternoon flight to Varanasi.",
        accommodation: "BrijRama Palace, Varanasi",
        transport: "Private vehicle + domestic flight",
        meals: "Breakfast, Dinner"
      },
      {
        day: 5,
        title: "Varanasi — The Eternal City",
        description: "Pre-dawn boat ride on the Ganges to witness the sunrise and morning rituals. Walk through ancient lanes to Kashi Vishwanath Temple. Evening attend the mesmerizing Ganga Aarti ceremony.",
        accommodation: "BrijRama Palace, Varanasi",
        transport: "Boat + walking + private vehicle",
        meals: "Breakfast, Lunch, Dinner"
      },
      {
        day: 6,
        title: "Varanasi & Departure",
        description: "Optional morning silk weaving workshop. Visit Sarnath — where Buddha gave his first sermon. Transfer to Varanasi airport for departure.",
        accommodation: "—",
        transport: "Private transfer to airport",
        meals: "Breakfast"
      }
    ],
    accommodation: "5-Star Luxury Hotels & Heritage Properties",
    transport: "Private Chauffeur + Domestic Flight",
    meals: "Breakfast Daily + Select Meals",
    groupSize: "2–14 Travellers",
    difficulty: "Easy",
    bestSeason: "October – March",
    included: [
      "5-star hotel accommodation throughout",
      "Private chauffeur-driven vehicle",
      "Expert historian guide",
      "Domestic flight (Agra–Varanasi)",
      "All monument entry fees",
      "Boat ride on the Ganges",
      "Daily breakfast + select meals",
      "Airport transfers"
    ],
    excluded: [
      "International airfare",
      "Travel insurance",
      "Personal expenses & tips",
      "Camera fees at monuments",
      "Meals not mentioned"
    ]
  },
  {
    id: 5,
    title: "Serene Goa Retreat",
    subtitle: "Beaches, Heritage & Tropical Bliss",
    destination: "Goa",
    region: "West India",
    duration: "5 Days / 4 Nights",
    durationDays: 5,
    price: 55000,
    rating: 4.6,
    reviews: 278,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
      "https://images.unsplash.com/photo-1587922546307-776227941871?w=800&q=80",
    ],
    description: "Beyond the beaches lies a Goa of Portuguese cathedrals, spice plantations, and secluded luxury. Experience the perfect blend of laid-back coastal charm and refined elegance in India's sunshine state.",
    highlights: [
      "Private sunset cruise on the Mandovi River",
      "Old Goa UNESCO World Heritage churches",
      "Luxury beachfront villa stay",
      "Spice plantation tour with traditional lunch",
      "Private yoga & wellness sessions",
      "Dudhsagar Waterfalls excursion"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Goa",
        description: "Arrive at Goa's Dabolim Airport. Transfer to your luxury beachfront resort. Settle in and enjoy a sunset cocktail session on the private beach.",
        accommodation: "Taj Exotica Resort, South Goa",
        transport: "Private vehicle",
        meals: "Welcome Dinner"
      },
      {
        day: 2,
        title: "South Goa — Serenity & Nature",
        description: "Morning private yoga session on the beach. Visit Cabo de Rama Fort and pristine Butterfly Beach. Afternoon at leisure by the infinity pool or spa.",
        accommodation: "Taj Exotica Resort, South Goa",
        transport: "Private vehicle",
        meals: "Breakfast, Lunch"
      },
      {
        day: 3,
        title: "Old Goa & Spice Country",
        description: "Explore UNESCO-listed Basilica of Bom Jesus and Se Cathedral. Visit a spice plantation with guided walk and traditional Goan lunch. Evening Mandovi River sunset cruise.",
        accommodation: "Taj Exotica Resort, South Goa",
        transport: "Private vehicle + cruise",
        meals: "Breakfast, Lunch, Dinner"
      },
      {
        day: 4,
        title: "Dudhsagar & Culture",
        description: "Full-day excursion to the magnificent Dudhsagar Waterfalls by 4x4 jeep through the jungle. Stop at a local village. Evening farewell dinner on the beach with seafood.",
        accommodation: "Taj Exotica Resort, South Goa",
        transport: "4x4 jeep excursion",
        meals: "Breakfast, Lunch, Farewell Dinner"
      },
      {
        day: 5,
        title: "Goa & Departure",
        description: "Morning at leisure — optional Ayurvedic spa treatment or beach walk. Brunch at resort. Private transfer to airport for departure.",
        accommodation: "—",
        transport: "Private transfer to airport",
        meals: "Breakfast, Brunch"
      }
    ],
    accommodation: "5-Star Beachfront Resort",
    transport: "Private Chauffeur + Boat Cruise",
    meals: "Breakfast Daily + Select Meals",
    groupSize: "2–10 Travellers",
    difficulty: "Easy",
    bestSeason: "November – February",
    included: [
      "Luxury beachfront resort (4 nights)",
      "Private chauffeur-driven vehicle",
      "Expert guide for heritage tours",
      "Mandovi River sunset cruise",
      "Dudhsagar jeep excursion",
      "Spice plantation entry & lunch",
      "Daily breakfast + select meals",
      "Airport transfers"
    ],
    excluded: [
      "Airfare to/from Goa",
      "Travel insurance",
      "Personal expenses & tips",
      "Water sports & spa treatments",
      "Meals not mentioned"
    ]
  },
  {
    id: 6,
    title: "Ladakh — Roof of the World",
    subtitle: "Monasteries, Passes & Pangong Lake",
    destination: "Ladakh",
    region: "North India",
    duration: "7 Days / 6 Nights",
    durationDays: 7,
    price: 95000,
    rating: 4.9,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
    ],
    description: "Traverse the world's highest motorable passes, camp beside the surreal blue waters of Pangong Lake, and explore ancient Buddhist monasteries perched on barren Himalayan cliffs. Ladakh is adventure and serenity in equal measure.",
    highlights: [
      "Camping beside Pangong Tso Lake",
      "Khardung La — world's highest motorable pass",
      "Ancient Thiksey & Hemis monasteries",
      "Nubra Valley & Hunder sand dunes",
      "Double-humped Bactrian camel ride",
      "Magnetic Hill & Sangam confluence"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Leh — Acclimatization",
        description: "Arrive at Kushok Bakula Airport, Leh. Rest and acclimatize to the high altitude (3,500m). Gentle evening walk through Leh Market and visit Leh Palace.",
        accommodation: "The Grand Dragon, Leh",
        transport: "Private vehicle",
        meals: "Dinner"
      },
      {
        day: 2,
        title: "Leh — Monasteries & Heritage",
        description: "Visit Thiksey Monastery (Little Lhasa), Hemis Monastery, and Shey Palace. Afternoon visit Sangam — the confluence of Indus and Zanskar rivers. See Magnetic Hill.",
        accommodation: "The Grand Dragon, Leh",
        transport: "Private vehicle",
        meals: "Breakfast, Lunch"
      },
      {
        day: 3,
        title: "Leh to Nubra Valley via Khardung La",
        description: "Drive over Khardung La pass (5,359m) to Nubra Valley. Visit Diskit Monastery and the giant Maitreya Buddha statue. Bactrian camel ride on Hunder sand dunes at sunset.",
        accommodation: "Luxury Camp, Hunder, Nubra Valley",
        transport: "Private vehicle (5 hrs)",
        meals: "Breakfast, Lunch, Dinner"
      },
      {
        day: 4,
        title: "Nubra Valley to Pangong Lake",
        description: "Drive through the stunning Shyok route to Pangong Tso — the legendary lake that changes colors. Watch sunset paint the lake in shades of blue, turquoise, and emerald.",
        accommodation: "Luxury Camp, Pangong Lake",
        transport: "Private vehicle (6 hrs)",
        meals: "Breakfast, Lunch, Dinner"
      },
      {
        day: 5,
        title: "Pangong Lake — Day at Leisure",
        description: "Wake up to the spectacular sunrise over Pangong Lake. Full day to explore the lake shores, photograph the ever-changing colors, and soak in the pristine Himalayan silence.",
        accommodation: "Luxury Camp, Pangong Lake",
        transport: "On foot / at camp",
        meals: "Breakfast, Lunch, Dinner"
      },
      {
        day: 6,
        title: "Pangong to Leh via Chang La",
        description: "Return to Leh via Chang La pass (5,360m). En route visit Tangtse village and the ancient Chemrey Monastery. Afternoon at leisure in Leh for shopping.",
        accommodation: "The Grand Dragon, Leh",
        transport: "Private vehicle (5 hrs)",
        meals: "Breakfast, Farewell Dinner"
      },
      {
        day: 7,
        title: "Leh & Departure",
        description: "Early morning transfer to Leh Airport. Depart with memories of the most spectacular landscapes on earth.",
        accommodation: "—",
        transport: "Private transfer to airport",
        meals: "Breakfast"
      }
    ],
    accommodation: "Boutique Hotel & Premium Camps",
    transport: "Private 4x4 Toyota Fortuner",
    meals: "All Meals Included",
    groupSize: "2–8 Travellers",
    difficulty: "Moderate–Challenging",
    bestSeason: "June – September",
    included: [
      "All accommodation (hotel + luxury camps)",
      "Private 4x4 vehicle with experienced driver",
      "Inner Line Permits",
      "Expert local guide",
      "All meals included",
      "Bactrian camel ride, Nubra",
      "Oxygen cylinder in vehicle",
      "Airport transfers"
    ],
    excluded: [
      "Airfare to/from Leh",
      "Travel insurance (mandatory recommended)",
      "Personal expenses & tips",
      "AMS medication",
      "Any adventure activities"
    ]
  },
  {
    id: 7,
    title: "Andaman Islands Escape",
    subtitle: "Pristine Beaches & Coral Reefs",
    destination: "Andaman Islands",
    region: "Islands",
    duration: "6 Days / 5 Nights",
    durationDays: 6,
    price: 82000,
    rating: 4.8,
    reviews: 198,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    ],
    description: "Discover India's best-kept secret. The Andaman Islands offer untouched white-sand beaches, vibrant coral reefs, and luxury resorts hidden amidst tropical rainforests. Perfect for diving enthusiasts and honeymooners alike.",
    highlights: [
      "Stay in a luxury beachfront resort on Havelock Island",
      "Private scuba diving or snorkeling session",
      "Sunset cruise in the Andaman Sea",
      "Visit to historic Cellular Jail",
      "Radhanagar Beach — Asia's best beach",
      "Glass-bottom boat ride"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Port Blair",
        description: "Arrive at Veer Savarkar Airport. Transfer to your luxury hotel. Afternoon visit to the historic Cellular Jail followed by the stirring Light and Sound Show.",
        accommodation: "Taj Exotica Resort, Port Blair",
        transport: "Private AC Vehicle",
        meals: "Dinner"
      },
      {
        day: 2,
        title: "Ferry to Havelock Island",
        description: "Morning luxury catamaran ferry to Havelock Island. Check-in to your beachfront villa. Evening at leisure to enjoy the pristine shores.",
        accommodation: "Barefoot at Havelock",
        transport: "Catamaran & Private transfer",
        meals: "Breakfast, Dinner"
      },
      {
        day: 3,
        title: "Havelock — Radhanagar Beach",
        description: "Spend the day at Radhanagar Beach, famous for its white sands and turquoise waters. Enjoy a private sunset dinner on the beach.",
        accommodation: "Barefoot at Havelock",
        transport: "Private AC Vehicle",
        meals: "Breakfast, Lunch, Dinner"
      },
      {
        day: 4,
        title: "Elephant Beach & Water Sports",
        description: "Morning boat ride to Elephant Beach. Engage in private snorkeling or scuba diving with certified PADI instructors. Explore vibrant untouched coral reefs.",
        accommodation: "Barefoot at Havelock",
        transport: "Motorboat",
        meals: "Breakfast, Lunch"
      },
      {
        day: 5,
        title: "Return to Port Blair",
        description: "Morning ferry back to Port Blair. Afternoon visit to Chidiya Tapu for bird watching and a breathtaking sunset view.",
        accommodation: "Taj Exotica Resort, Port Blair",
        transport: "Catamaran & Private transfer",
        meals: "Breakfast, Farewell Dinner"
      },
      {
        day: 6,
        title: "Departure",
        description: "Morning at leisure. Private transfer to the airport for your onward journey with tropical memories.",
        accommodation: "—",
        transport: "Private transfer",
        meals: "Breakfast"
      }
    ],
    accommodation: "5-Star Beach Resorts",
    transport: "Private Vehicle & Luxury Catamaran",
    meals: "Breakfast + Select Meals",
    groupSize: "2–6 Travellers",
    difficulty: "Easy",
    bestSeason: "October – May",
    included: [
      "Luxury beachfront accommodation",
      "Private airport and ferry transfers",
      "Premium catamaran tickets",
      "Scuba/snorkeling session with gear",
      "Entry permits to all islands"
    ],
    excluded: [
      "Flights to Port Blair",
      "Travel Insurance",
      "Personal expenses",
      "Alcoholic beverages"
    ]
  },
  {
    id: 8,
    title: "Darjeeling & Sikkim Heritage",
    subtitle: "Tea Estates & Himalayan Khangchendzonga",
    destination: "Darjeeling",
    region: "North East India",
    duration: "7 Days / 6 Nights",
    durationDays: 7,
    price: 68000,
    rating: 4.7,
    reviews: 215,
    image: "https://images.unsplash.com/photo-1544253163-fbdab23ff7ce?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544253163-fbdab23ff7ce?w=800&q=80",
    ],
    description: "Experience the old-world colonial charm of Darjeeling's tea estates and the spiritual serenity of Sikkim's ancient monasteries against the majestic backdrop of Mt. Khangchendzonga.",
    highlights: [
      "Stay in a heritage British-era tea estate",
      "Sunrise over Mt. Khangchendzonga at Tiger Hill",
      "Ride the UNESCO Darjeeling Himalayan Railway",
      "Visit Rumtek Monastery in Gangtok",
      "Tea tasting experience with a master blender",
      "Scenic drive through the Teesta River valley"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Bagdogra & Transfer to Darjeeling",
        description: "Arrive at Bagdogra Airport. Scenic mountain drive to Darjeeling. Check-in to your colonial heritage tea estate resort.",
        accommodation: "Glenburn Tea Estate, Darjeeling",
        transport: "Private SUV",
        meals: "Dinner"
      },
      {
        day: 2,
        title: "Darjeeling — Sunrise & Heritage",
        description: "Early morning trip to Tiger Hill for sunrise over the Himalayas. Later, ride the iconic Toy Train and visit the Himalayan Mountaineering Institute.",
        accommodation: "Glenburn Tea Estate, Darjeeling",
        transport: "Private SUV & Toy Train",
        meals: "Breakfast, Lunch"
      },
      {
        day: 3,
        title: "The Tea Experience",
        description: "Full day dedicated to the art of tea. Walk through the lush estates, see the plucking process, and enjoy an exclusive tasting session with a tea master.",
        accommodation: "Glenburn Tea Estate, Darjeeling",
        transport: "Walking / Private vehicle",
        meals: "Breakfast, Lunch, Dinner"
      },
      {
        day: 4,
        title: "Darjeeling to Gangtok",
        description: "Drive to Gangtok via the lush Teesta Valley. Afternoon visit to the Enchey Monastery and the local handicraft center.",
        accommodation: "Mayfair Spa Resort, Gangtok",
        transport: "Private SUV (4 hrs)",
        meals: "Breakfast, Dinner"
      },
      {
        day: 5,
        title: "Gangtok — Monasteries & Culture",
        description: "Visit the magnificent Rumtek Monastery. Afternoon drive to the breathtaking Tsomgo Lake situated at 12,400 ft.",
        accommodation: "Mayfair Spa Resort, Gangtok",
        transport: "Private SUV",
        meals: "Breakfast, Lunch"
      },
      {
        day: 6,
        title: "Gangtok at Leisure",
        description: "A relaxed day to explore MG Marg, indulge in a luxury spa treatment at the resort, and enjoy a traditional Sikkimese farewell dinner.",
        accommodation: "Mayfair Spa Resort, Gangtok",
        transport: "Private vehicle",
        meals: "Breakfast, Farewell Dinner"
      },
      {
        day: 7,
        title: "Departure",
        description: "Morning drive down to Bagdogra airport for your flight home.",
        accommodation: "—",
        transport: "Private SUV",
        meals: "Breakfast"
      }
    ],
    accommodation: "Heritage Estates & Luxury Resorts",
    transport: "Private Premium SUV",
    meals: "Breakfast + Select Meals",
    groupSize: "2–8 Travellers",
    difficulty: "Moderate",
    bestSeason: "March – May & September – December",
    included: [
      "Heritage Tea Estate accommodation",
      "Private premium SUV transport",
      "Darjeeling Toy Train tickets",
      "Tea tasting experience",
      "All permits for Sikkim and Tsomgo Lake"
    ],
    excluded: [
      "Flights to Bagdogra",
      "Travel Insurance",
      "Personal expenses",
      "Spa treatments"
    ]
  },
  {
    id: 9,
    title: "Mysore & Hampi Ruins",
    subtitle: "Palaces & Ancient Empires",
    destination: "Mysore–Hampi",
    region: "South India",
    duration: "6 Days / 5 Nights",
    durationDays: 6,
    price: 62000,
    rating: 4.9,
    reviews: 145,
    image: "https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?w=800&q=80",
    ],
    description: "Step back in time. From the opulent royal grandeur of Mysore Palace to the mystical, boulder-strewn landscape marking the ruins of the Vijayanagara Empire in Hampi.",
    highlights: [
      "Exclusive guided tour of Mysore Palace",
      "Stay in a royal heritage hotel in Mysore",
      "Sunset view over the boulder landscapes of Hampi",
      "Guided archaeological tour of Vijayanagara ruins",
      "Coracle boat ride on the Tungabhadra River",
      "Visit the intricate Vittala Temple"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Bangalore & Drive to Mysore",
        description: "Arrive in Bangalore and drive to the heritage city of Mysore. Check into your royal palace hotel. Evening visit to the illuminated Brindavan Gardens.",
        accommodation: "Lalitha Mahal Palace, Mysore",
        transport: "Private Luxury Sedan",
        meals: "Dinner"
      },
      {
        day: 2,
        title: "Mysore — Royal Grandeur",
        description: "Morning exclusive tour of the magnificent Amba Vilas Palace. Afternoon visit to Chamundi Hill and the colorful Devaraja local market.",
        accommodation: "Lalitha Mahal Palace, Mysore",
        transport: "Private Sedan",
        meals: "Breakfast, Lunch"
      },
      {
        day: 3,
        title: "Journey to Hampi",
        description: "Drive northwards through the Deccan Plateau to Hospet / Hampi. Check into an eco-luxury resort blending with the boulder landscape.",
        accommodation: "Evolve Back, Kamalapura Palace",
        transport: "Private AC Vehicle (6-7 hrs)",
        meals: "Breakfast, Dinner"
      },
      {
        day: 4,
        title: "Hampi — The Vijayanagara Ruins",
        description: "Full day exploration of the UNESCO World Heritage ruins. Visit the Virupaksha Temple, Lotus Mahal, and the Elephant Stables.",
        accommodation: "Evolve Back, Kamalapura Palace",
        transport: "Private Vehicle & Walking",
        meals: "Breakfast, Lunch"
      },
      {
        day: 5,
        title: "Hampi — Stone Chariot & Sunset",
        description: "Visit the iconic Stone Chariot in the Vittala Temple complex. Afternoon traditional Coracle boat ride. Sunset hike up Matanga Hill for panoramic views.",
        accommodation: "Evolve Back, Kamalapura Palace",
        transport: "Private Vehicle",
        meals: "Breakfast, Farewell Dinner"
      },
      {
        day: 6,
        title: "Departure",
        description: "Morning drive to Hubli Airport or back to Bangalore for your onward journey.",
        accommodation: "—",
        transport: "Private AC Vehicle",
        meals: "Breakfast"
      }
    ],
    accommodation: "Palace Hotels & Eco-Luxury Resorts",
    transport: "Private Chauffeur Driven Vehicle",
    meals: "Breakfast + Select Meals",
    groupSize: "2–10 Travellers",
    difficulty: "Moderate",
    bestSeason: "October – March",
    included: [
      "Royal palace & luxury resort accommodation",
      "Private chauffeur-driven vehicle",
      "Expert archaeological guide in Hampi",
      "Coracle boat ride",
      "Monument entry fees"
    ],
    excluded: [
      "Flights",
      "Travel Insurance",
      "Personal expenses",
      "Camera fees"
    ]
  }
];

export const destinations = [
  "All Destinations",
  "Rajasthan",
  "Kerala",
  "Kashmir",
  "Delhi–Agra–Varanasi",
  "Goa",
  "Ladakh",
  "Andaman Islands",
  "Darjeeling",
  "Mysore–Hampi"
];

export const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under ₹60,000", min: 0, max: 60000 },
  { label: "₹60,000 – ₹80,000", min: 60000, max: 80000 },
  { label: "Above ₹80,000", min: 80000, max: Infinity },
];

export const durations = [
  { label: "All Durations", min: 0, max: Infinity },
  { label: "Up to 5 Days", min: 0, max: 5 },
  { label: "6–7 Days", min: 6, max: 7 },
  { label: "8+ Days", min: 8, max: Infinity },
];

export default packages;
