  export const defaultPackages = [
    {
      name: "Silver Play Package",
      subtitle: "Casual Birthdays & Friends",
      price: "120,000 RWF",
      badge: "Great Value",
      badgeBg: "bg-slate-200 text-slate-800",
      featured: false,
      features: [
        "Up to 10 Children included",
        "2 Hours unlimited Soft Play access",
        "10 Arcade simulator tokens per child",
        "Kids fruit juice & popcorn service",
        "Dedicated celebration table reserved",
        "Digital invitation templates",
      ],
    },
    {
      name: "Superhero Gold Package",
      subtitle: "Our Most Popular Celebration",
      price: "250,000 RWF",
      badge: "Most Requested",
      badgeBg: "bg-[#3460f0] text-white",
      featured: true,
      features: [
        "Up to 20 Children included",
        "3 Hours unlimited play (Soft Play + Simulators)",
        "30-Minute Live Spiderman Character appearance",
        "Custom handcrafted Spiderman theme cake (2kg)",
        "Pizza slice + french fries combo per child",
        "Full superhero balloon & table decoration",
        "Complimentary coffee & tea for parents",
      ],
    },
    {
      name: "VIP Platinum Extravaganza",
      subtitle: "Ultimate Private Sanctuary",
      price: "450,000 RWF",
      badge: "VIP Luxury",
      badgeBg: "bg-[#ffb703] text-slate-950 font-bold",
      featured: false,
      features: [
        "Up to 35 Children included",
        "Full afternoon exclusive VIP lounge access",
        "Live Spiderman, Friendly Mascot & Clown animator",
        "Grand 3-tier custom birthday cake + Cupcakes",
        "Full buffet: Pizzas, Sliders, Crepes & Juices",
        "Unlimited arcade simulator turns",
        "Professional digital photo album keepsake",
        "Personal party coordinator throughout",
      ],
    },
  ];

  export const defaultEvents = [
    {
      title: "Summer Kids Festival 2026",
      date: "July - August",
      desc: "Kigali’s grandest outdoor & indoor family festival featuring obstacle courses, water splash fun, and daily talent stages.",
      image: "/Images/Summer Kids Festival 2026.PNG",
      tag: "Annual Flagship",
    },
    {
      title: "Christmas & End-of-Year Gala",
      date: "December Season",
      desc: "Festive wonderland with Santa meet & greets, superhero holiday gifts, gingerbread workshops, and carol celebrations.",
      image: "/Images/christmas-and-end-of-year-gala.webp",
      tag: "Holiday Magic",
    },
    {
      title: "School Retreats & Team Building",
      date: "Year-Round Bookings",
      desc: "Structured educational play, physical agility challenges, and catered lunch packages for Rwandan schools & academies.",
      image: "/Images/school-retreats-and-team-building.webp",
      tag: "Educational Group",
    },
  ];


export type PartyPackage = (typeof defaultPackages)[number];
export type SeasonalEvent = (typeof defaultEvents)[number];
