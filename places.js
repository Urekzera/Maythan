// All of the site's content lives here, separate from the code.
// To add a place, copy one block, paste it, and change the values.
// (These three are just EXAMPLES — replace them with your real trips.)
//
// To find lat/lng: right-click a spot in Google Maps and click the numbers.
//
// "spots" are the places we went inside a city (they show up when you zoom in).
// Put photos in the photos/ folder, e.g. "photos/osaka/aquarium-1.jpg".
// A city without spots shows its "itinerary" list instead.
// Add  type: "food"  to a spot to make it a restaurant (yellow pin, 🍴 in the list).

const places = [
  {
    name: "Osaka, Japan",
    lat: 34.6937,
    lng: 135.5023,
    visited: true,
    dates: "1/31/2025 - 2/8/2025",
    notes: "Our first overseas trip together!",
    photos: [],                      // e.g. ["photos/tokyo/1.jpg", "photos/tokyo/2.jpg"]
    spots: [
      {
        name: "Kinmugi Ramen, Kitahorie (金麥 北堀江)",
        lat: 34.6745,
        lng: 135.493,
        date: "2025/02/01",
        notes: "Super good ramen! 🍜",
        type: "food",
        photos: []
      },
      {
        name: "Nishi-Shinsaibashi (西心齋橋)",
        lat: 34.6735,
        lng: 135.4975,
        date: "2025/02/01",
        notes: "",
        photos: []
      },
      {
        name: "Osaka Aquarium Kaiyukan",
        lat: 34.6545,
        lng: 135.429,
        date: "2025/02/01",
        notes: "Dinner: Japanese McDonald's near our place, first milkshake, so good!",
        photos: []
      },
      {
        name: "Dotonbori",
        lat: 34.6687,
        lng: 135.5013,
        date: "2025/02/02",
        notes: "The Glico running man! Okonomiyaki for lunch, wandered around, then an izakaya near our place (the staff were shocked we couldn't speak Japanese and used phone translation 😂)",
        photos: []
      },
      {
        name: "Universal Studios Japan",
        lat: 34.6654,
        lng: 135.4323,
        date: "2025/02/03",
        notes: "",
        photos: []
      },
      {
        name: "teamLab Botanical Garden",
        lat: 34.6115,
        lng: 135.5178,
        date: "2025/02/04",
        notes: "Cold and hungry after, almost everything was closed, but one sashimi place was open. No salmon left, but our first really good tuna!",
        photos: []
      },
      {
        name: "Nara Deer Park",
        lat: 34.6851,
        lng: 135.843,
        date: "2025/02/05",
        notes: "It started snowing and Nathan said it wasn't snow, just stuff from the trees XDD",
        photos: []
      },
      {
        name: "Wakakusa Curry Honpo, Nara (若草咖哩本舖)",
        lat: 34.68,
        lng: 135.829,
        date: "2025/02/05",
        notes: "Curry rice for lunch",
        type: "food",
        photos: []
      },
      {
        name: "Pokémon Center Osaka (寶可夢中心)",
        lat: 34.7025,
        lng: 135.496,
        date: "2025/02/06",
        notes: "",
        photos: []
      },
      {
        name: "Shinsaibashi (心齋橋)",
        lat: 34.674,
        lng: 135.501,
        date: "2025/02/07",
        notes: "Shopping again 🛍️ Flew home 2/8",
        photos: []
      }
    ]
  },
  {
    name: "San Francisco Bay Area, USA",
    lat: 37.4419,
    lng: -122.1430,
    visited: true,
    dates: "7/26/2025 - 8/15/2025",
    notes: "",
    photos: [],
    spots: [
      {
        name: "San Francisco International Airport (SFO)",
        lat: 37.6213,
        lng: -122.3790,
        date: "2025/07/26",
        notes: "Landed from Taoyuan ✈️",
        photos: []
      },
      {
        name: "Costco, Rengstorff Center (Mountain View)",
        lat: 37.4213,
        lng: -122.096,
        date: "2025/07/26",
        notes: "",
        photos: []
      },
      {
        name: "In-N-Out Burger, Mountain View",
        lat: 37.4206,
        lng: -122.0935,
        date: "2025/07/26",
        notes: "",
        type: "food",
        photos: []
      },
      {
        name: "Evvia Estiatorio (Palo Alto)",
        lat: 37.4449,
        lng: -122.1616,
        date: "2025/07/30",
        notes: "",
        type: "food",
        photos: []
      },
      {
        name: "Stanford Shopping Center",
        lat: 37.4434,
        lng: -122.1716,
        date: "2025/08/01",
        notes: "",
        photos: []
      },
      {
        name: "Lazy Dog Restaurant & Bar (Cupertino)",
        lat: 37.3234,
        lng: -122.0087,
        date: "2025/08/02",
        notes: "",
        type: "food",
        photos: []
      },
      {
        name: "Lombard Street (朗伯德街)",
        lat: 37.8021,
        lng: -122.4187,
        date: "2025/08/15",
        notes: "",
        photos: []
      },
      {
        name: "Aquarium of the Bay",
        lat: 37.8084,
        lng: -122.4092,
        date: "2025/08/15",
        notes: "Walked past",
        photos: []
      },
      {
        name: "Pier 39",
        lat: 37.8087,
        lng: -122.4098,
        date: "2025/08/15",
        notes: "",
        photos: []
      },
      {
        name: "Sea Lions at Pier 39 (看海獅)",
        lat: 37.8095,
        lng: -122.4105,
        date: "2025/08/15",
        notes: "🦭",
        photos: []
      },
      {
        name: "Chinatown, San Francisco",
        lat: 37.7941,
        lng: -122.4065,
        date: "2025/08/15",
        notes: "",
        photos: []
      },
      {
        name: "Kuomintang Headquarters in America (中國國民黨駐美國總支部)",
        lat: 37.7938,
        lng: -122.4077,
        date: "2025/08/15",
        notes: "Walked past",
        photos: []
      }
    ]
  },
  {
    name: "Seattle, USA",
    lat: 47.6105,
    lng: -122.3408,
    visited: true,
    dates: "8/8/2025 - 8/12/2025",
    notes: "Visiting Nathan's family and friends in Seattle",
    photos: [],
    spots: [
      {
        name: "The Westin Seattle",
        lat: 47.6135,
        lng: -122.3381,
        date: "2025/08/08",
        notes: "Flew in from the Bay Area and stayed here ✈️",
        photos: []
      },
      {
        name: "Pike Place Market",
        lat: 47.6097,
        lng: -122.3422,
        date: "2025/08/09",
        notes: "",
        photos: []
      },
      {
        name: "Pier 58",
        lat: 47.607,
        lng: -122.3428,
        date: "2025/08/09",
        notes: "",
        photos: []
      },
      {
        name: "The Dish Cafe",
        lat: 47.6603,
        lng: -122.3657,
        date: "2025/08/10",
        notes: "",
        type: "food",
        photos: []
      },
      {
        name: "Deception Pass State Park Tidelands",
        lat: 48.4064,
        lng: -122.6449,
        date: "2025/08/10",
        notes: "",
        photos: []
      },
      {
        name: "Samish TDSA",
        lat: 48.4983,
        lng: -122.6131,
        date: "2025/08/10",
        notes: "",
        photos: []
      },
      {
        name: "Oak Harbor (橡樹港)",
        lat: 48.2932,
        lng: -122.6432,
        date: "2025/08/10",
        notes: "",
        photos: []
      },
      {
        name: "Fort Ebey State Park",
        lat: 48.2229,
        lng: -122.7656,
        date: "2025/08/10",
        notes: "",
        photos: []
      },
      {
        name: "Fort Casey Historical State Park (凱西堡州立歷史公園)",
        lat: 48.1601,
        lng: -122.6772,
        date: "2025/08/10",
        notes: "",
        photos: []
      },
      {
        name: "Clinton Ferry Terminal",
        lat: 47.975,
        lng: -122.3496,
        date: "2025/08/10",
        notes: "Drove onto the ferry ⛴️",
        photos: []
      },
      {
        name: "Issaquah",
        lat: 47.5301,
        lng: -122.0326,
        date: "2025/08/11",
        notes: "",
        photos: []
      },
      {
        name: "Issaquah Salmon Hatchery (鮭魚復育所)",
        lat: 47.5292,
        lng: -122.0393,
        date: "2025/08/11",
        notes: "",
        photos: []
      },
      {
        name: "Blue Origin Headquarters (Kent)",
        lat: 47.4082,
        lng: -122.2395,
        date: "2025/08/12",
        notes: "",
        photos: []
      }
    ]
  },
  {
    name: "New York, USA",
    lat: 40.8265,
    lng: -73.9440,
    visited: true,                  
    dates: "6/10/2026 - 7/3/2026",
    notes: "Exploring NYC and World Cup 2026!",
    photos: [],
    itinerary: []
  },
  {
    name: "Washington D.C., USA",
    lat: 38.9072,
    lng: -77.0369,
    visited: true,
    dates: "7/2/2026 - 7/5/2026",
    notes: "Visiting May's friend and exploring the capitol",
    photos: [],
    spots: [
      {
        name: "National Air and Space Museum",
        lat: 38.8882,
        lng: -77.0199,
        date: "Day 1",
        notes: "",
        photos: []
      },
      {
        name: "Planet Word",
        lat: 38.9017,
        lng: -77.0297,
        date: "Day 2",
        notes: "",
        photos: []
      },
      {
        name: "The People's House: A White House Experience",
        lat: 38.8990,
        lng: -77.0394,
        date: "Day 2",
        notes: "",
        photos: []
      },
      {
        name: "White House",
        lat: 38.8977,
        lng: -77.0365,
        date: "Day 2",
        notes: "",
        photos: []
      },
      {
        name: "Milken Center for Advancing the American Dream (MCAAD)",
        lat: 38.8984,
        lng: -77.0337,
        date: "Day 2",
        notes: "",
        photos: []
      },
      {
        name: "Capitol Hill",
        lat: 38.8899,
        lng: -77.0091,
        date: "Day 2",
        notes: "Concert celebrating the Fourth of July",
        photos: []
      },
      {
        name: "National Museum of Natural History",
        lat: 38.8913,
        lng: -77.0261,
        date: "Day 3",
        notes: "",
        photos: []
      },
      {
        name: "Glover Park Hotel Georgetown",
        lat: 38.9213,
        lng: -77.0727,
        date: "Day 3",
        notes: "Watched the Fourth of July fireworks from the hotel at night",
        photos: []
      },
      {
        name: "Lincoln Memorial",
        lat: 38.8893,
        lng: -77.0502,
        date: "Day 4",
        notes: "",
        photos: []
      },
      {
        name: "Washington Monument",
        lat: 38.8895,
        lng: -77.0353,
        date: "Day 4",
        notes: "",
        photos: []
      },
      {
        name: "World War II Memorial",
        lat: 38.8894,
        lng: -77.0405,
        date: "Day 4",
        notes: "",
        photos: []
      }
    ]
  },
  {
    name: "Hsinchu, Taiwan",
    lat: 24.8138,
    lng: 120.9675,
    visited: true,
    dates: "",
    notes: "",
    photos: [],
    spots: [
      {
        name: "Vieshow Cinemas, FE21 Hsinchu (大遠百威秀影城)",
        lat: 24.8013,
        lng: 120.9650,
        date: "2023/08/06",
        notes: "Our first movie together – Oppenheimer",
        photos: []
      },
      {
        name: "Hsinchu City Art Gallery (新竹市美術館)",
        lat: 24.8040,
        lng: 120.9700,
        date: "2023/08/12",
        notes: "",
        photos: []
      },
      {
        name: "Nanliao (南寮)",
        lat: 24.8483,
        lng: 120.9254,
        date: "2023/08/12",
        notes: "Riding bikes",
        photos: []
      },
      {
        name: "Hanlin Tea House, Big City (翰林茶館 巨城店)",
        lat: 24.8093,
        lng: 120.9748,
        date: "2023/08/12",
        notes: "Lunch",
        type: "food",
        photos: []
      },
      {
        name: "Jin Fu Vietnamese Pho (金福越南河粉)",
        lat: 24.8085,
        lng: 120.9655,
        date: "2023/08/12",
        notes: "Dinner",
        type: "food",
        photos: []
      },
      {
        name: "THSR Hsinchu Station (新竹高鐵站)",
        lat: 24.8081,
        lng: 121.0403,
        date: "2023/08/13",
        notes: "Picking Nathan up",
        photos: []
      },
      {
        name: "My DIY Baking Club (自己做烘焙聚樂部 新竹文化店)",
        lat: 24.8045,
        lng: 120.9678,
        date: "2023/08/13",
        notes: "Made a cake together!",
        photos: []
      },
      {
        name: "Taco House",
        lat: 24.8040,
        lng: 120.9708,
        date: "2023/08/19",
        notes: "Lunch",
        type: "food",
        photos: []
      },
      {
        name: "The Secret 謐謐 x Cat Island (貓嶼)",
        lat: 24.8125,
        lng: 120.9620,
        date: "2023/08/19",
        notes: "Watched and played with the cats",
        photos: []
      },
      {
        name: "J.Piin Mall (晶品城)",
        lat: 24.8005,
        lng: 120.9688,
        date: "2023/08/29",
        notes: "Escape room with May's friends 芳琦 and 舒羚",
        photos: []
      },
      {
        name: "Lavender Cottage, Jianshi (尖石薰衣草森林)",
        lat: 24.7180,
        lng: 121.1970,
        date: "2023/10/14",
        notes: "With 芳琦 (it's closed now)",
        photos: []
      },
      {
        name: "Matai Historic Trail (馬胎古道)",
        lat: 24.7200,
        lng: 121.1700,
        date: "2023/10/14",
        notes: "Went for a walk",
        photos: []
      },
      {
        name: "Leofoo Village Theme Park (六福村)",
        lat: 24.7876,
        lng: 121.1745,
        date: "2023/10/21",
        notes: "",
        photos: []
      },
      {
        name: "Oia Greek Taverna (伊亞希臘小館)",
        lat: 24.8253,
        lng: 121.0145,
        date: "2023/10/21",
        notes: "Dinner",
        type: "food",
        photos: []
      },
      {
        name: "Eighter Food, Sanmin (八二親食 三民店)",
        lat: 24.8045,
        lng: 120.9795,
        date: "2023/11/11",
        notes: "Lunch",
        type: "food",
        photos: []
      },
      {
        name: "Fu Tang Stone Spa (福湯岩盤浴)",
        lat: 24.8180,
        lng: 120.9730,
        date: "2023/11/11",
        notes: "Stone spa in the late afternoon",
        photos: []
      },
      {
        name: "Jolly Brewery, Big City (金色三麥 巨城店)",
        lat: 24.8091,
        lng: 120.9744,
        date: "2023/11/11",
        notes: "Dinner",
        type: "food",
        photos: []
      },
      {
        name: "My DIY Baking Club (自己做烘焙聚樂部 新竹文化店)",
        lat: 24.8045,
        lng: 120.9678,
        date: "2023/11/17",
        notes: "Made cream puffs!",
        photos: []
      },
      {
        name: "Lady Nara, SOGO Hsinchu",
        lat: 24.8097,
        lng: 120.9755,
        date: "2023/11/18",
        notes: "Dinner",
        type: "food",
        photos: []
      },
      {
        name: "Big City (巨城購物中心)",
        lat: 24.8095,
        lng: 120.975,
        date: "2024/03/16",
        notes: "",
        photos: []
      },
      {
        name: "Huan Ju Tang Rotating Skewers (歡聚堂 / 旋轉串燒 / 清酒)",
        lat: 24.8301,
        lng: 121.0271,
        date: "2024/12/06",
        notes: "Dinner",
        type: "food",
        photos: []
      },
      {
        name: "Waste Mother Farm (廢物媽媽農場)",
        lat: 24.77,
        lng: 120.913,
        date: "2024/12/08",
        notes: "",
        photos: []
      },
      {
        name: "Piccola Enoteca (彼刻義式餐酒館)",
        lat: 24.8195,
        lng: 121.0245,
        date: "2025/05/15",
        notes: "",
        type: "food",
        photos: []
      },
      {
        name: "Takiwa Ramen, Zhuangjing (滝禾製麵所 竹北莊敬店)",
        lat: 24.8256,
        lng: 121.0295,
        date: "2025/06/04",
        notes: "",
        type: "food",
        photos: []
      },
      {
        name: "GBA Brewery Restaurant, Zhubei (吉比鮮釀餐廳 竹北店)",
        lat: 24.8381,
        lng: 121.0194,
        date: "2025/06/06",
        notes: "",
        type: "food",
        photos: []
      },
      {
        name: "ABV Caribbean Bar & Kitchen, Zhubei (ABV加勒比海餐酒館 竹北旗艦店)",
        lat: 24.8207,
        lng: 121.0267,
        date: "2025/06/16",
        notes: "",
        type: "food",
        photos: []
      },
      {
        name: "Hsinchu County Gymnasium (新竹縣體育館)",
        lat: 24.8199,
        lng: 121.02,
        date: "2025/06/22",
        notes: "Played squash 🎾",
        photos: []
      },
      {
        name: "HOLI Indian Restaurant, Chenggong (活力印度餐廳 竹北成功店)",
        lat: 24.8189,
        lng: 121.0259,
        date: "2025/06/24",
        notes: "",
        type: "food",
        photos: []
      }
    ]
  },
  {
    name: "Taipei, Taiwan",
    lat: 25.0330,
    lng: 121.5654,
    visited: true,
    dates: "",
    notes: "",
    photos: [],
    spots: [
      {
        name: "Lazertreks (六度空間)",
        lat: 25.0631,
        lng: 121.5226,
        date: "2023/07/29",
        notes: "Laser tag with May's lab members, plus an escape room (forgot where!)",
        photos: []
      },
      {
        name: "Hooters Taipei",
        lat: 25.0365,
        lng: 121.5677,
        date: "2023/07/29",
        notes: "Dinner",
        type: "food",
        photos: []
      },
      {
        name: "Taipei 101",
        lat: 25.0340,
        lng: 121.5645,
        date: "2023/08/05",
        notes: "",
        photos: []
      },
      {
        name: "Miacucina, Nanxi (Miacucina 南西店)",
        lat: 25.0523,
        lng: 121.5207,
        date: "2023/08/17",
        notes: "Lunch",
        type: "food",
        photos: []
      },
      {
        name: "Potions Magic Bar (魔藥學餐酒館)",
        lat: 25.0390,
        lng: 121.5522,
        date: "2023/08/17",
        notes: "Dinner",
        type: "food",
        photos: []
      },
      {
        name: "Taipei Zoo (台北市立動物園)",
        lat: 24.9983,
        lng: 121.5810,
        date: "2023/11/03",
        notes: "",
        photos: []
      },
      {
        name: "MixGene Jewelry Studio (混合基因)",
        lat: 25.0555,
        lng: 121.5108,
        date: "2023/11/25",
        notes: "Made rings!",
        photos: []
      },
      {
        name: "To Infinity and Beyond (酒吧)",
        lat: 25.043,
        lng: 121.5497,
        date: "2023/12/30",
        notes: "Bar",
        type: "food",
        photos: []
      },
      {
        name: "Potions Magic Bar (魔藥學餐酒館)",
        lat: 25.0392,
        lng: 121.5525,
        date: "2024/11/22",
        notes: "May's birthday 🎂",
        type: "food",
        photos: []
      },
      {
        name: "Taipei City Hall Bus Station (市府轉運站)",
        lat: 25.041,
        lng: 121.565,
        date: "2024/11/23",
        notes: "",
        photos: []
      },
      {
        name: "Second Floor Cafe, NTNU (貳樓 師大店)",
        lat: 25.0254,
        lng: 121.5291,
        date: "2025/02/28",
        notes: "",
        type: "food",
        photos: []
      }
    ]
  },
  {
    name: "New Taipei, Taiwan",
    lat: 25.0120,
    lng: 121.4655,
    visited: true,
    dates: "",
    notes: "",
    photos: [],
    spots: [
      {
        name: "Christmasland in New Taipei (板橋耶誕城)",
        lat: 25.0127,
        lng: 121.4636,
        date: "2023/11/29",
        notes: "",
        photos: []
      },
      {
        name: "New Taipei Metropolitan Park (新北大都會公園)",
        lat: 25.0600,
        lng: 121.4750,
        date: "2023/12/03",
        notes: "Kanahei fun run (卡納赫拉路跑)",
        photos: []
      },
      {
        name: "Miacucina, Yulon Xindian (Miacucina 新店裕隆城)",
        lat: 24.979,
        lng: 121.541,
        date: "2023/12/31",
        notes: "",
        type: "food",
        photos: []
      },
      {
        name: "TOK, Yulon Xindian (TOK 新店裕隆城)",
        lat: 24.9792,
        lng: 121.5412,
        date: "2024/02/18",
        notes: "",
        type: "food",
        photos: []
      },
      {
        name: "New Taipei Metropolitan Park (新北大都會公園)",
        lat: 25.0605,
        lng: 121.4758,
        date: "2024/11/17",
        notes: "Pokémon fun run (寶可夢路跑)",
        photos: []
      }
    ]
  },
  {
    name: "Miaoli, Taiwan",
    lat: 24.5602,
    lng: 120.8214,
    visited: true,
    dates: "",
    notes: "",
    photos: [],
    spots: [
      {
        name: "Fugui Strawberry Farm, Dahu (大湖富興村 富貴草莓園)",
        lat: 24.437,
        lng: 120.866,
        date: "2024/01/20",
        notes: "Strawberry picking! 🍓",
        photos: []
      },
      {
        name: "Nanjiang Village, Nanzhuang (南庄鄉南江村)",
        lat: 24.585,
        lng: 121.01,
        date: "2024/01/20",
        notes: "",
        photos: []
      }
    ]
  },
  {
    name: "Taitung, Taiwan",
    lat: 22.7583,
    lng: 121.1444,
    visited: true,
    dates: "",
    notes: "",
    photos: [],
    spots: [
      {
        name: "Xinfu Village, Guanshan (關山鎮新福里)",
        lat: 23.043,
        lng: 121.163,
        date: "2024/01/26",
        notes: "",
        photos: []
      },
      {
        name: "Guanshan Station (關山車站)",
        lat: 23.0466,
        lng: 121.1638,
        date: "2024/01/26",
        notes: "",
        photos: []
      },
      {
        name: "Chulu Ranch (初鹿牧場)",
        lat: 22.802,
        lng: 121.07,
        date: "2024/01/27",
        notes: "",
        photos: []
      },
      {
        name: "Dulan Sea-View Platform (都蘭觀海平台)",
        lat: 22.873,
        lng: 121.237,
        date: "2024/01/27",
        notes: "",
        photos: []
      }
    ]
  },
  {
    name: "Taichung, Taiwan",
    lat: 24.1477,
    lng: 120.6736,
    visited: true,
    dates: "",
    notes: "",
    photos: [],
    spots: [
      {
        name: "National Museum of Natural Science (國立自然科學博物館)",
        lat: 24.1574,
        lng: 120.666,
        date: "2024/11/09",
        notes: "",
        photos: []
      },
      {
        name: "Miyahara (宮原眼科)",
        lat: 24.1377,
        lng: 120.6835,
        date: "2024/11/09",
        notes: "",
        type: "food",
        photos: []
      }
    ]
  },
  {
    name: "Tainan, Taiwan",
    lat: 22.9999,
    lng: 120.2270,
    visited: true,
    dates: "",
    notes: "",
    photos: [],
    spots: [
      {
        name: "Chimei Museum (奇美博物館)",
        lat: 22.9347,
        lng: 120.2264,
        date: "2023/10/29",
        notes: "",
        photos: []
      },
      {
        name: "2024 Taiwan Lantern Festival, Guiren (台灣燈會 歸仁)",
        lat: 22.925,
        lng: 120.286,
        date: "2024/03/02",
        notes: "Next to THSR Tainan Station",
        photos: []
      },
      {
        name: "Yanhang, Yongkang (鹽行)",
        lat: 23.0347,
        lng: 120.2368,
        date: "2025/05/17",
        notes: "",
        photos: []
      },
      {
        name: "Daisy Garden, Ambassador Tainan (雛菊見 台南國賓店)",
        lat: 22.9955,
        lng: 120.2341,
        date: "2025/05/17",
        notes: "",
        type: "food",
        photos: []
      }
    ]
  },
  {
    name: "Taoyuan, Taiwan",
    lat: 24.9937,
    lng: 121.3010,
    visited: true,
    dates: "",
    notes: "",
    photos: [],
    spots: [
      {
        name: "Xpark Aquarium, Qingpu (Xpark 青埔)",
        lat: 25.0145,
        lng: 121.215,
        date: "2024/04/20",
        notes: "",
        photos: []
      },
      {
        name: "Gonna Eat, Qingpu (青埔)",
        lat: 25.0165,
        lng: 121.216,
        date: "2024/04/20",
        notes: "",
        type: "food",
        photos: []
      },
      {
        name: "Taoyuan International Airport (桃園國際機場)",
        lat: 25.0797,
        lng: 121.2342,
        date: "2025/01/31",
        notes: "Our first trip abroad together! ✈️",
        photos: []
      },
      {
        name: "Taoyuan International Airport (桃園國際機場)",
        lat: 25.0787,
        lng: 121.2332,
        date: "2025/07/26",
        notes: "Flying to San Francisco ✈️",
        photos: []
      }
    ]
  }
];
