/* ===== EDIT THIS FILE: business settings ===== */
window.KS = {
  ownerEmail: "YOUR-EMAIL@example.com", // owner receives a copy of every quote
  phone: "+14075920250",
  whatsapp: "14075920250",
  // EmailJS (free): see README.md step 2. Leave blank to use the email-app fallback.
  emailjs: {
    publicKey: "",
    serviceId: "",
    clientTemplate: "",
    ownerTemplate: "",
  },
  tiktok: [
    // video gallery: paste real TikTok / Reel links; poster = image shown before play
    {
      url: "https://www.tiktok.com/@.carolis.herrera/video/7699932317296381197?is_from_webapp=1&sender_device=pc&web_id=7712474820051633682",
      poster: "images/room-2.jpeg",
      label: "Studio tour",
    },
    {
      url: "https://www.tiktok.com/@.carolis.herrera/video/7704374571578707214?is_from_webapp=1&sender_device=pc&web_id=7712474820051633682",
      poster: "images/studio-1.jpeg",
      label: "Relaxing massage",
    },
    {
      url: "https://www.tiktok.com/@.carolis.herrera/video/7691731821364579598?is_from_webapp=1&sender_device=pc&web_id=7712474820051633682",
      poster: "images/flyer-facial.jpeg",
      label: "Dermapen facial",
    },
  ],
  // Quote calculator prices (from the Booksy listing). Edit freely.
  services: [
    {
      id: "relax",
      name: "Relaxing massage",
      es: "Masaje relajante",
      opts: [
        ["30 min", 90],
        ["1 hour", 120],
      ],
    },
    {
      id: "swedish",
      name: "Swedish massage",
      es: "Masaje sueco",
      opts: [["45 min", 100]],
    },
    {
      id: "aroma",
      name: "Aromatherapy massage",
      es: "Masaje de aromaterapia",
      opts: [["1 hour", 120]],
    },
    {
      id: "lomi",
      name: "Lomi lomi massage",
      es: "Masaje lomi lomi",
      opts: [
        ["30 min", 90],
        ["1 hour", 200],
        ["1 h 30 min", 240],
      ],
    },
    {
      id: "deep",
      name: "Deep tissue massage",
      es: "Masaje de tejido profundo",
      opts: [["1 hour", 130]],
    },
    {
      id: "therapy",
      name: "Massage therapy",
      es: "Terapia de masaje",
      opts: [["1 hour", 150]],
    },
    {
      id: "lymph",
      name: "Lymphatic massage",
      es: "Masaje linfático",
      opts: [["1 h 5 min", 150]],
    },
    {
      id: "postop",
      name: "Post-op massage package",
      es: "Paquete post-operatorio",
      opts: [["Package (from)", 600]],
    },
    {
      id: "facial",
      name: "Facial cleansing",
      es: "Limpieza facial",
      opts: [["45 min", 100]],
    },
    {
      id: "derma",
      name: "Dermapen facial",
      es: "Dermapen",
      opts: [["45 min", 120]],
    },
    {
      id: "lash",
      name: "Eyelash extensions (full set)",
      es: "Extensiones de pestañas",
      opts: [["Full set", 100]],
    },
  ],
  addons: [
    ["Eyebrow shaping", "Diseño de cejas", 25],
    ["Eyebrow waxing", "Depilación de cejas", 35],
    ["Exfoliation", "Exfoliación", 90],
    ["Waxing", "Depilación", 80],
  ],
};
