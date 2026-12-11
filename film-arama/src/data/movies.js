// Öğrenme amaçlı sahte film veritabanı — 100 film, hepsi uydurma.
// genre değerleri: action, romance, comedy, horror, scifi, drama

export const movies = [
  // ---------- ACTION (17) ----------
  {
    id: 1,
    title: 'Steel Horizon',
    genre: 'action',
    description:
      'A retired pilot is pulled back for one last mission over a hostile desert.',
    releaseDate: '2018-06-14',
    rating: 7.2,
  },
  {
    id: 2,
    title: 'Midnight Protocol',
    genre: 'action',
    description:
      'An undercover agent has twelve hours to stop a stolen satellite code from being sold.',
    releaseDate: '2021-03-05',
    rating: 6.8,
  },
  {
    id: 3,
    title: 'Iron Harbor',
    genre: 'action',
    description:
      'Dock workers fight back when a smuggling ring takes over their port.',
    releaseDate: '2015-09-22',
    rating: 6.4,
  },
  {
    id: 4,
    title: 'Last Train to Ankara',
    genre: 'action',
    description:
      'A conductor must protect a witness on an overnight train full of hired guns.',
    releaseDate: '2019-11-08',
    rating: 7.6,
  },
  {
    id: 5,
    title: 'Red Line Pursuit',
    genre: 'action',
    description:
      'A street racer becomes the getaway driver for the wrong crew.',
    releaseDate: '2016-07-01',
    rating: 6.1,
  },
  {
    id: 6,
    title: 'Shadow Battalion',
    genre: 'action',
    description:
      'Five soldiers left behind enemy lines plan their own way home.',
    releaseDate: '2020-02-28',
    rating: 7.9,
  },
  {
    id: 7,
    title: 'The Bosphorus Job',
    genre: 'action',
    description:
      'A crew of thieves plans a heist on a yacht crossing the strait at night.',
    releaseDate: '2022-08-19',
    rating: 7.4,
  },
  {
    id: 8,
    title: 'Thunder Valley',
    genre: 'action',
    description:
      'A small-town sheriff faces a biker gang that takes over the only road out.',
    releaseDate: '2014-05-16',
    rating: 5.9,
  },
  {
    id: 9,
    title: 'Zero Hour Strike',
    genre: 'action',
    description:
      'A bomb disposal expert races across the city to defuse a chain of devices.',
    releaseDate: '2023-01-20',
    rating: 6.9,
  },
  {
    id: 10,
    title: 'Blackout City',
    genre: 'action',
    description:
      'When the power grid fails, a paramedic must cross a lawless city to save her son.',
    releaseDate: '2017-10-13',
    rating: 7.0,
  },
  {
    id: 11,
    title: 'Falcon Down',
    genre: 'action',
    description:
      'A rescue team enters a mountain range to recover a downed helicopter crew.',
    releaseDate: '2012-04-06',
    rating: 6.6,
  },
  {
    id: 12,
    title: 'Concrete Kings',
    genre: 'action',
    description:
      'Two rival gang leaders form an uneasy truce against a corrupt police chief.',
    releaseDate: '2019-03-29',
    rating: 6.3,
  },
  {
    id: 13,
    title: 'Vertical Limit Zero',
    genre: 'action',
    description:
      "Climbers trapped on a skyscraper's construction crane fight their way down.",
    releaseDate: '2024-06-07',
    rating: 5.8,
  },
  {
    id: 14,
    title: 'The Courier',
    genre: 'action',
    description:
      'A motorbike courier discovers the package she carries is worth killing for.',
    releaseDate: '2020-09-11',
    rating: 7.1,
  },
  {
    id: 15,
    title: 'Ghost Convoy',
    genre: 'action',
    description:
      'A truck driver hauling medical supplies is hunted across the border.',
    releaseDate: '2013-08-23',
    rating: 6.0,
  },
  {
    id: 16,
    title: 'Final Round',
    genre: 'action',
    description:
      "An aging boxer agrees to one illegal fight to pay off his brother's debt.",
    releaseDate: '2022-02-18',
    rating: 7.7,
  },
  {
    id: 17,
    title: 'Operation Nightfall',
    genre: 'action',
    description:
      'A special unit storms an island fortress to rescue kidnapped scientists.',
    releaseDate: '2025-04-04',
    rating: 6.5,
  },

  // ---------- ROMANCE (17) ----------
  {
    id: 18,
    title: 'Letters from Galata',
    genre: 'romance',
    description:
      'A bookshop owner finds old love letters and searches for the couple who wrote them.',
    releaseDate: '2018-02-09',
    rating: 7.8,
  },
  {
    id: 19,
    title: 'Summer in Lisbon',
    genre: 'romance',
    description:
      'Two strangers share a rented flat by mistake and slowly fall for each other.',
    releaseDate: '2016-06-24',
    rating: 6.9,
  },
  {
    id: 20,
    title: 'The Last Ferry',
    genre: 'romance',
    description:
      'Every evening a man and a woman miss the same ferry, until one night they talk.',
    releaseDate: '2020-05-15',
    rating: 7.5,
  },
  {
    id: 21,
    title: 'Coffee for Two',
    genre: 'romance',
    description:
      "A barista remembers every customer's order except the one she likes.",
    releaseDate: '2014-11-14',
    rating: 6.2,
  },
  {
    id: 22,
    title: 'Rain Over Paris',
    genre: 'romance',
    description:
      'A photographer and a translator spend one rainy weekend together before parting.',
    releaseDate: '2012-10-05',
    rating: 7.0,
  },
  {
    id: 23,
    title: 'Second Chance Café',
    genre: 'romance',
    description:
      'Divorced high school sweethearts reopen the café where they first met.',
    releaseDate: '2021-02-12',
    rating: 6.6,
  },
  {
    id: 24,
    title: 'Stars Above Cappadocia',
    genre: 'romance',
    description:
      'A balloon pilot and a tourist meet every sunrise for one magical week.',
    releaseDate: '2023-07-21',
    rating: 7.3,
  },
  {
    id: 25,
    title: "The Wedding Planner's Secret",
    genre: 'romance',
    description:
      "A wedding planner falls for the groom's brother while organizing the big day.",
    releaseDate: '2017-04-28',
    rating: 5.7,
  },
  {
    id: 26,
    title: 'Autumn Promise',
    genre: 'romance',
    description:
      'Two friends promise to marry each other if they are both single at forty.',
    releaseDate: '2019-09-20',
    rating: 6.8,
  },
  {
    id: 27,
    title: 'Moonlight Melody',
    genre: 'romance',
    description:
      'A street musician and a classical pianist compose a song across a city.',
    releaseDate: '2015-03-13',
    rating: 7.2,
  },
  {
    id: 28,
    title: 'Love in Transit',
    genre: 'romance',
    description:
      'Two travelers stranded at an airport during a snowstorm share their life stories.',
    releaseDate: '2022-12-09',
    rating: 6.4,
  },
  {
    id: 29,
    title: 'The Garden Next Door',
    genre: 'romance',
    description:
      'Neighbors who hate each other must save the shared garden from developers.',
    releaseDate: '2024-05-03',
    rating: 7.1,
  },
  {
    id: 30,
    title: 'Sea Glass Hearts',
    genre: 'romance',
    description:
      'A marine biologist returns to her hometown and meets her childhood friend again.',
    releaseDate: '2013-07-19',
    rating: 6.0,
  },
  {
    id: 31,
    title: 'Dear Stranger',
    genre: 'romance',
    description:
      'Pen pals who never met discover they have lived on the same street for years.',
    releaseDate: '2020-11-27',
    rating: 7.6,
  },
  {
    id: 32,
    title: 'Under the Same Sky',
    genre: 'romance',
    description:
      'A long-distance couple tries to make it work across three time zones.',
    releaseDate: '2018-08-17',
    rating: 6.5,
  },
  {
    id: 33,
    title: 'Paper Roses',
    genre: 'romance',
    description:
      "A florist who can't grow real flowers makes paper ones for a lonely writer.",
    releaseDate: '2016-01-29',
    rating: 6.7,
  },
  {
    id: 34,
    title: 'One Day in Istanbul',
    genre: 'romance',
    description:
      'A tour guide shows a grumpy architect the city in a single unforgettable day.',
    releaseDate: '2025-02-14',
    rating: 7.4,
  },

  // ---------- COMEDY (17) ----------
  {
    id: 35,
    title: 'The Accidental Chef',
    genre: 'comedy',
    description:
      'An accountant is mistaken for a famous chef and must cook at a royal dinner.',
    releaseDate: '2017-07-07',
    rating: 6.9,
  },
  {
    id: 36,
    title: 'My Neighbor the Spy',
    genre: 'comedy',
    description:
      'A bored retiree becomes convinced the quiet family next door are secret agents.',
    releaseDate: '2019-05-24',
    rating: 6.3,
  },
  {
    id: 37,
    title: 'Holiday Disaster',
    genre: 'comedy',
    description:
      'A family vacation goes wrong in every possible way, starting at the airport.',
    releaseDate: '2014-12-19',
    rating: 5.8,
  },
  {
    id: 38,
    title: 'Office Wars',
    genre: 'comedy',
    description:
      'Two departments compete in a ridiculous contest for the last parking spot.',
    releaseDate: '2021-09-17',
    rating: 6.6,
  },
  {
    id: 39,
    title: 'Grandma Goes Viral',
    genre: 'comedy',
    description:
      "A grandmother's cooking videos make her an internet star overnight.",
    releaseDate: '2022-04-22',
    rating: 7.2,
  },
  {
    id: 40,
    title: 'The Wrong Hotel',
    genre: 'comedy',
    description:
      'A businessman checks into a hotel where every guest thinks he is someone else.',
    releaseDate: '2016-10-21',
    rating: 6.5,
  },
  {
    id: 41,
    title: 'Lost in Kadıköy',
    genre: 'comedy',
    description:
      'Three friends lose their phones and must find each other without maps.',
    releaseDate: '2023-03-10',
    rating: 7.0,
  },
  {
    id: 42,
    title: 'Dog Days Off',
    genre: 'comedy',
    description:
      'A dog sitter loses five dogs on her first day and has until evening to find them.',
    releaseDate: '2015-08-14',
    rating: 6.1,
  },
  {
    id: 43,
    title: 'The Best Worst Wedding',
    genre: 'comedy',
    description:
      "Two families who can't stand each other must plan one wedding together.",
    releaseDate: '2018-06-01',
    rating: 6.4,
  },
  {
    id: 44,
    title: 'Robot Roommate',
    genre: 'comedy',
    description:
      'A lazy student wins a household robot that takes cleaning far too seriously.',
    releaseDate: '2024-01-26',
    rating: 6.8,
  },
  {
    id: 45,
    title: 'Undercover Uncle',
    genre: 'comedy',
    description:
      'A clumsy uncle pretends to be a teacher to keep an eye on his nephew.',
    releaseDate: '2012-09-14',
    rating: 5.5,
  },
  {
    id: 46,
    title: 'The Great Kebab Contest',
    genre: 'comedy',
    description:
      'Rival restaurant owners on the same street compete in a national cooking show.',
    releaseDate: '2020-07-10',
    rating: 7.3,
  },
  {
    id: 47,
    title: 'Mondays Are Forever',
    genre: 'comedy',
    description:
      'An office worker relives the same Monday until he gets one meeting right.',
    releaseDate: '2017-02-03',
    rating: 7.1,
  },
  {
    id: 48,
    title: 'Band of Dads',
    genre: 'comedy',
    description:
      'Four fathers start a rock band to embarrass their teenage kids.',
    releaseDate: '2019-10-04',
    rating: 6.2,
  },
  {
    id: 49,
    title: 'Too Many Cats',
    genre: 'comedy',
    description:
      'A man inherits a house on one condition: he must care for thirty cats.',
    releaseDate: '2013-04-19',
    rating: 6.0,
  },
  {
    id: 50,
    title: 'Fake It Till Friday',
    genre: 'comedy',
    description:
      'A job seeker lies on his CV and has one week to learn everything he claimed.',
    releaseDate: '2022-11-04',
    rating: 6.7,
  },
  {
    id: 51,
    title: 'The Karaoke King',
    genre: 'comedy',
    description:
      "A shy tax inspector secretly rules the city's karaoke bars at night.",
    releaseDate: '2025-06-20',
    rating: 6.9,
  },

  // ---------- HORROR (16) ----------
  {
    id: 52,
    title: 'The Silent House',
    genre: 'horror',
    description:
      'A family moves into a house where every sound disappears after midnight.',
    releaseDate: '2016-10-28',
    rating: 6.5,
  },
  {
    id: 53,
    title: 'Whispers in the Well',
    genre: 'horror',
    description:
      'Children in a village hear voices from an old well that was sealed decades ago.',
    releaseDate: '2019-10-25',
    rating: 6.9,
  },
  {
    id: 54,
    title: 'Room 404',
    genre: 'horror',
    description:
      "A hotel night clerk is told never to give out the key to a room that doesn't exist.",
    releaseDate: '2021-10-29',
    rating: 7.2,
  },
  {
    id: 55,
    title: 'The Hollow Forest',
    genre: 'horror',
    description:
      'Campers realize the trail they follow keeps leading them back to the same tree.',
    releaseDate: '2014-09-12',
    rating: 5.9,
  },
  {
    id: 56,
    title: 'Mirror Mirror',
    genre: 'horror',
    description:
      'A woman notices her reflection moves a second later than she does.',
    releaseDate: '2018-03-16',
    rating: 6.3,
  },
  {
    id: 57,
    title: 'Night Shift',
    genre: 'horror',
    description:
      'A hospital nurse discovers a patient who was discharged years ago is still on her ward.',
    releaseDate: '2022-10-14',
    rating: 6.7,
  },
  {
    id: 58,
    title: 'The Doll Maker',
    genre: 'horror',
    description:
      'An antique shop owner buys a collection of dolls that rearrange themselves.',
    releaseDate: '2013-11-01',
    rating: 5.6,
  },
  {
    id: 59,
    title: 'Dead Signal',
    genre: 'horror',
    description:
      'A radio host keeps receiving calls from listeners who died the night before.',
    releaseDate: '2020-08-28',
    rating: 7.0,
  },
  {
    id: 60,
    title: 'Below the Ice',
    genre: 'horror',
    description:
      'Researchers at a polar station drill into something that should have stayed frozen.',
    releaseDate: '2017-01-13',
    rating: 6.8,
  },
  {
    id: 61,
    title: 'The Neighbors Upstairs',
    genre: 'horror',
    description:
      'A tenant hears footsteps from the empty flat above every night at 3 a.m.',
    releaseDate: '2023-09-29',
    rating: 6.4,
  },
  {
    id: 62,
    title: 'Lullaby',
    genre: 'horror',
    description:
      'New parents find that their baby monitor picks up a song no one is singing.',
    releaseDate: '2015-05-08',
    rating: 6.2,
  },
  {
    id: 63,
    title: 'Asylum Road',
    genre: 'horror',
    description:
      'Urban explorers spend a night in an abandoned asylum to film a documentary.',
    releaseDate: '2012-10-19',
    rating: 5.4,
  },
  {
    id: 64,
    title: 'The Last Visitor',
    genre: 'horror',
    description:
      'An old man living alone gets a knock on the door every night at the same time.',
    releaseDate: '2024-10-31',
    rating: 7.4,
  },
  {
    id: 65,
    title: 'Crimson Lake',
    genre: 'horror',
    description:
      'Friends on a lake holiday find the water turns red whenever someone lies.',
    releaseDate: '2019-07-12',
    rating: 6.0,
  },
  {
    id: 66,
    title: 'Behind the Wallpaper',
    genre: 'horror',
    description:
      'Renovating an old flat, a couple uncovers messages written by the previous owner.',
    releaseDate: '2021-04-23',
    rating: 6.6,
  },
  {
    id: 67,
    title: 'Echo Village',
    genre: 'horror',
    description:
      'A journalist visits a village where everyone repeats her words a moment later.',
    releaseDate: '2025-10-17',
    rating: 6.9,
  },

  // ---------- SCI-FI (17) ----------
  {
    id: 68,
    title: 'Orbit Zero',
    genre: 'scifi',
    description:
      'The last crew of a space station must decide whether to return to a silent Earth.',
    releaseDate: '2019-04-19',
    rating: 7.8,
  },
  {
    id: 69,
    title: 'Neon Genesis City',
    genre: 'scifi',
    description:
      'In a city run by an AI mayor, a detective investigates the first crime in ten years.',
    releaseDate: '2022-06-03',
    rating: 7.3,
  },
  {
    id: 70,
    title: 'The Time Clerk',
    genre: 'scifi',
    description:
      'A bureaucrat files paperwork for time travelers until he finds his own name.',
    releaseDate: '2016-09-09',
    rating: 7.5,
  },
  {
    id: 71,
    title: 'Red Planet Diaries',
    genre: 'scifi',
    description:
      'The first family on Mars records a video diary for the people back home.',
    releaseDate: '2020-03-13',
    rating: 6.9,
  },
  {
    id: 72,
    title: 'Memory Market',
    genre: 'scifi',
    description:
      'In a future where memories can be sold, a woman buys back her own childhood.',
    releaseDate: '2018-11-16',
    rating: 7.6,
  },
  {
    id: 73,
    title: 'Quantum Lane',
    genre: 'scifi',
    description:
      "A physicist's car accident splits her life into two parallel timelines.",
    releaseDate: '2014-02-21',
    rating: 6.4,
  },
  {
    id: 74,
    title: 'Signal from Proxima',
    genre: 'scifi',
    description:
      'A radio telescope picks up a message that seems to answer a question asked in 1977.',
    releaseDate: '2023-05-26',
    rating: 7.1,
  },
  {
    id: 75,
    title: 'Clone Club',
    genre: 'scifi',
    description:
      'A man discovers he is one of seven copies living in different cities.',
    releaseDate: '2017-08-25',
    rating: 6.6,
  },
  {
    id: 76,
    title: 'The Glass Dome',
    genre: 'scifi',
    description:
      'Citizens of a sealed city start to question what lies beyond the dome.',
    releaseDate: '2012-06-29',
    rating: 6.0,
  },
  {
    id: 77,
    title: 'Starfall',
    genre: 'scifi',
    description:
      'A meteor shower brings something that begins to rebuild a small town overnight.',
    releaseDate: '2021-07-30',
    rating: 6.8,
  },
  {
    id: 78,
    title: 'Deep Code',
    genre: 'scifi',
    description:
      "A programmer finds a hidden message in her company's oldest software.",
    releaseDate: '2024-03-08',
    rating: 7.0,
  },
  {
    id: 79,
    title: 'Gravity Falls Down',
    genre: 'scifi',
    description:
      'When gravity weakens across the planet, a teenager must get her family to safety.',
    releaseDate: '2015-12-11',
    rating: 5.9,
  },
  {
    id: 80,
    title: "The Android's Garden",
    genre: 'scifi',
    description:
      'A caretaker android keeps a greenhouse alive long after humans have left.',
    releaseDate: '2019-01-25',
    rating: 8.1,
  },
  {
    id: 81,
    title: 'Hyperloop Heist',
    genre: 'scifi',
    description:
      'Thieves plan to rob a high-speed capsule traveling between two megacities.',
    releaseDate: '2022-09-23',
    rating: 6.5,
  },
  {
    id: 82,
    title: "Tomorrow's Witness",
    genre: 'scifi',
    description:
      'A woman receives a phone call from her future self warning about a crime.',
    releaseDate: '2016-04-15',
    rating: 7.2,
  },
  {
    id: 83,
    title: 'Lunar Base Seven',
    genre: 'scifi',
    description:
      'A maintenance worker on the Moon notices the base has one more room than the plans show.',
    releaseDate: '2020-12-04',
    rating: 6.7,
  },
  {
    id: 84,
    title: 'Pixel Planet',
    genre: 'scifi',
    description:
      'Gamers wake up inside the virtual world they have been building for years.',
    releaseDate: '2025-07-25',
    rating: 6.3,
  },

  // ---------- DRAMA (16) ----------
  {
    id: 85,
    title: 'The Weight of Silence',
    genre: 'drama',
    description:
      "A deaf father and his hearing daughter struggle to understand each other's world.",
    releaseDate: '2018-09-28',
    rating: 8.0,
  },
  {
    id: 86,
    title: 'Bread and Salt',
    genre: 'drama',
    description:
      'A family bakery in Istanbul fights to survive three generations of change.',
    releaseDate: '2021-01-15',
    rating: 7.7,
  },
  {
    id: 87,
    title: 'The Long Road Home',
    genre: 'drama',
    description:
      'A soldier returns from war and finds his village no longer recognizes him.',
    releaseDate: '2015-11-06',
    rating: 7.4,
  },
  {
    id: 88,
    title: 'Chalk Dust',
    genre: 'drama',
    description:
      'A young teacher is assigned to a mountain school with only six students.',
    releaseDate: '2019-09-06',
    rating: 7.9,
  },
  {
    id: 89,
    title: 'The Night Porter',
    genre: 'drama',
    description:
      'A hotel night porter quietly changes the lives of the guests he meets.',
    releaseDate: '2023-02-24',
    rating: 7.5,
  },
  {
    id: 90,
    title: 'Broken Strings',
    genre: 'drama',
    description:
      'A violinist who lost the use of her hand teaches a gifted but angry student.',
    releaseDate: '2016-03-18',
    rating: 7.0,
  },
  {
    id: 91,
    title: "Fisherman's Son",
    genre: 'drama',
    description:
      "A boy must choose between his father's fishing boat and a scholarship abroad.",
    releaseDate: '2013-05-31',
    rating: 6.8,
  },
  {
    id: 92,
    title: 'Empty Chairs',
    genre: 'drama',
    description:
      "Five siblings reunite to sell their late mother's house and reopen old wounds.",
    releaseDate: '2020-10-09',
    rating: 7.3,
  },
  {
    id: 93,
    title: "The Interpreter's Daughter",
    genre: 'drama',
    description:
      'A girl translates for her immigrant parents in every difficult conversation.',
    releaseDate: '2022-03-25',
    rating: 7.8,
  },
  {
    id: 94,
    title: 'Factory Lights',
    genre: 'drama',
    description:
      'Workers at a closing textile factory decide to run it themselves.',
    releaseDate: '2014-06-20',
    rating: 6.9,
  },
  {
    id: 95,
    title: 'The Last Lesson',
    genre: 'drama',
    description:
      'A retiring professor spends his final semester with one stubborn student.',
    releaseDate: '2017-09-15',
    rating: 7.2,
  },
  {
    id: 96,
    title: 'Salt Water',
    genre: 'drama',
    description:
      "Two sisters run their family's seaside pension through a difficult summer.",
    releaseDate: '2024-07-12',
    rating: 7.1,
  },
  {
    id: 97,
    title: 'Ninety Days',
    genre: 'drama',
    description:
      'A man given three months to live sets out to repair every friendship he broke.',
    releaseDate: '2012-01-27',
    rating: 7.6,
  },
  {
    id: 98,
    title: 'Concrete Garden',
    genre: 'drama',
    description:
      'Residents of a run-down apartment block build a garden on the roof.',
    releaseDate: '2019-06-28',
    rating: 6.6,
  },
  {
    id: 99,
    title: 'A Quiet Harbor',
    genre: 'drama',
    description:
      'A lighthouse keeper takes in a runaway teenager during a long winter.',
    releaseDate: '2021-11-19',
    rating: 7.4,
  },
  {
    id: 100,
    title: 'The Tailor of Beyoğlu',
    genre: 'drama',
    description:
      'An old tailor shares the stories behind every suit he has made in fifty years.',
    releaseDate: '2025-03-21',
    rating: 8.2,
  },
];
