/* ==========================================================================
   THE TEUILA TABLES — SITE CONTENT
   --------------------------------------------------------------------------
   Everything the owner may want to change lives here: contact details,
   menu items, packages, policies, reviews and founder bio.
   Edit the values, commit, and Vercel redeploys automatically.

   RULES (from the project brief):
   - Do not invent contact details. Leave a field as "" to hide it.
   - Prices stay as "Request Pricing" until the owner approves real ones.
   - Never add a review that a real customer did not give.
   ========================================================================== */

window.TEUILA = {
  /* Shows a small "demonstration preview" ribbon at the top of the site.
     Set to false once the owner has approved content and email is set up. */
  demoMode: true,

  business: {
    name: "The Teuila Tables",
    nickname: "Teuilabits",
    instagram: "https://www.instagram.com/theteuila_tables",
    instagramHandle: "@theteuila_tables",
    instagramDM: "https://ig.me/m/theteuila_tables",
    serviceArea: "Serving Nevada",
    email: "",            // e.g. "hello@theteuilatables.com"  (leave "" until confirmed)
    phone: "",            // e.g. "(775) 555-0100"             (leave "" until confirmed)
    hours: [              // shown in the contact section; edit or replace
      ["Inquiries", "By appointment — DM or submit a request"],
      ["Events", "Days, evenings & weekends — by booking"],
    ],
    googleReviewUrl: "",  // add the verified Google Business Profile review link to show the button
  },

  founder: {
    name: "Meet the Founder",
    title: "Owner & Creative Director, Teuilabits",
    photo: "",            // e.g. "assets/img/founder.jpg" — leave "" to show the monogram placeholder
    bio: [
      "This space is reserved for the founder's story — how Teuilabits began, what inspires each table, and the love that goes into every handcrafted detail.",
      "Owner photo and biography will be added once provided and approved.",
    ],
  },

  /* ---------------- MENU ----------------
     category: candied | mini | dessert-tables | brunch | bouquets | custom
     unit: shown next to the quantity selector (set qty:false to hide it)   */
  menu: [
    { cat: "candied", name: "Chamoy & Tajín Pineapple", desc: "Juicy pineapple glazed in chamoy and finished with Tajín — sweet, tangy, a little spicy.", img: "assets/img/candied-fruit-platter", unit: "tray", qty: true, tag: "Fan favorite" },
    { cat: "candied", name: "Chamoy Mango", desc: "Fresh mango coated in chamoy and Tajín for that classic street-treat flavor.", img: "assets/video/candied-fruit-rings", unit: "tray", qty: true },
    { cat: "candied", name: "Jolly Rancher Strawberries & Grapes", desc: "Candy-shell fruit dusted in crushed Jolly Rancher for a glossy, crackly bite.", img: "assets/video/candied-fruit-cups", unit: "dozen", qty: true },
    { cat: "candied", name: "Themed Flavor Candied Fruit", desc: "Blue raspberry, cotton candy and more — colors matched to your party palette.", img: "assets/img/candied-fruit-platter", unit: "tray", qty: true, tag: "Customizable" },
    { cat: "candied", name: "Pretty in Pink Candied Bowl", desc: "Candied grapes and strawberries, dipped treats and sour candy, all in shades of pink and red.", img: "assets/img/pink-candied-fruit-bowl", unit: "bowl", qty: true },
    { cat: "candied", name: "Sweetheart Candied Tray", desc: "A heart-shaped tray of sugared peach rings, candied grapes and conversation hearts, finished with a topper.", img: "assets/img/valentine-candied-heart-tray", unit: "tray", qty: true, tag: "Seasonal" },

    { cat: "mini", name: "Chocolate-Covered Strawberries", desc: "Dipped and drizzled to match your theme — bows, pearls, gold leaf or monograms.", img: "assets/img/pink-strawberries-bouquet", unit: "dozen", qty: true, tag: "Signature" },
    { cat: "mini", name: "Cakesicles", desc: "Cake pops reimagined as elegant popsicles, finished with drizzle, pearls and bows.", img: "assets/img/pink-strawberries-bouquet", unit: "dozen", qty: true },
    { cat: "mini", name: "Strawberry-Crowned Mini Cheesecakes", desc: "Creamy mini cheesecakes with a colored drip, sprinkles and a hand-dipped strawberry on top.", img: "assets/img/strawberry-mini-cheesecakes", unit: "half dozen", qty: true, tag: "Signature" },
    { cat: "mini", name: "Assorted Mini Cheesecakes", desc: "Bite-size cheesecakes in mixed flavors: caramel crunch, strawberry pistachio, cookies & cream hazelnut and more.", img: "assets/img/assorted-mini-cheesecakes", unit: "dozen", qty: true },
    { cat: "mini", name: "Valentine's Dipped Treat Box", desc: "Glossy candy-coated treats with drizzle and candy hearts, topped with a Happy Valentine's Day topper.", img: "assets/img/valentine-dipped-treats", unit: "box", qty: true, tag: "Seasonal" },
    { cat: "mini", name: "Dessert Shooters", desc: "Layered cups — banana pudding, Biscoff, Oreo cream and strawberry shortcake.", img: "assets/img/mini-dessert-table-gold", unit: "dozen", qty: true },
    { cat: "mini", name: "Choco-Flan Bites", desc: "Rich chocolate cake and silky flan topped with cream and fresh berries.", img: "assets/img/mini-dessert-table-gold", unit: "dozen", qty: true },
    { cat: "mini", name: "Churro Cheesecake Cups", desc: "Cinnamon-sugar churro cheesecake layered with fresh strawberries.", img: "assets/img/mini-dessert-table-gold", unit: "dozen", qty: true },
    { cat: "mini", name: "Dressed Rice Krispie Treats", desc: "Dipped, decorated and finished with satin bows — party favors that look like gifts.", img: "assets/img/mini-dessert-table-gold", unit: "dozen", qty: true },
    { cat: "mini", name: "Chocolate-Dipped Pretzels", desc: "Pretzel rods and twists dipped in colored chocolate with drizzle and gold flakes.", img: "assets/video/princess-pink-gold-box", unit: "dozen", qty: true },
    { cat: "mini", name: "Mini Cupcakes & Brownies", desc: "Bite-size cupcakes with piped frosting and fudgy brownie squares.", img: "assets/video/mini-cupcakes", unit: "dozen", qty: true },
    { cat: "mini", name: "Custom Sugar Cookies", desc: "Hand-decorated cookies with initials, crests and bows — individually wrapped.", img: "assets/img/pink-strawberries-bouquet", unit: "dozen", qty: true },

    { cat: "dessert-tables", name: "Luxury Dessert Table", desc: "A fully styled spread of mini desserts on tiered stands, designed around your palette and theme.", img: "assets/img/mini-dessert-table-gold", qty: false, tag: "Most booked" },
    { cat: "dessert-tables", name: "Floral Celebration Table", desc: "Cake centerpiece, fresh florals and coordinated treats for showers and milestone birthdays.", img: "assets/img/pink-floral-dessert-table", qty: false },
    { cat: "dessert-tables", name: "Treat Box Collections", desc: "Curated boxes of strawberries, pretzels and mini sweets — perfect for gifting or favors.", img: "assets/video/princess-pink-gold-box", unit: "box", qty: true },

    { cat: "brunch", name: "Luxury Brunch Table", desc: "Sliders, pastries, fresh fruit, salads and sweets styled into one beautiful brunch spread.", img: "assets/img/brunch-celebration-table", qty: false, tag: "New" },
    { cat: "brunch", name: "Savory Bites & Skewers", desc: "Mini chicken & waffle skewers, charcuterie cups and party-ready savory pairings.", img: "assets/img/savory-brunch-bites", unit: "dozen", qty: true },
    { cat: "brunch", name: "Charcuterie Cups", desc: "Individual cups of cured meats, cheeses, fruit and crackers — easy for guests to grab.", img: "assets/img/savory-brunch-bites", unit: "dozen", qty: true },

    { cat: "bouquets", name: "Chocolate Strawberry Bouquet", desc: "Dipped strawberries arranged like a floral bouquet — a gift that's as sweet as it looks.", img: "assets/img/pink-strawberries-bouquet", unit: "bouquet", qty: true },
    { cat: "bouquets", name: "Candied Fruit Bouquet", desc: "A bright, colorful arrangement of candied fruit for birthdays and celebrations.", img: "assets/img/candied-fruit-platter", unit: "bouquet", qty: true },

    { cat: "custom", name: "Something Completely Custom", desc: "Have a vision in mind? Tell us your theme, colors and favorite flavors — we'll design it.", img: "assets/img/pink-floral-dessert-table", qty: false, tag: "Your idea" },
  ],

  /* ---------------- GALLERY ----------------
     src: path without extension for photos (".webp" + ".jpg" are used); for videos use type:"video" and the path to the .mp4 without extension.
     tags: dessert | brunch | candied | mini | bouquets | weddings | special   */
  gallery: [
    { src: "assets/img/pink-strawberries-bouquet", tags: ["dessert", "mini", "special"], alt: "Pink and white chocolate-covered strawberries, cakesicles and pretzel rods beside a blush peony arrangement", size: "tall" },
    { src: "assets/img/mini-dessert-table-gold", tags: ["dessert", "mini"], alt: "Dessert table with gold tiered stands of choco-flan, layered dessert shooters, churro cheesecake cups and bow-wrapped rice krispie treats" },
    { src: "assets/video/princess-pink-gold-box", type: "video", tags: ["mini", "special"], alt: "Princess pink and gold treat box with cream-topped strawberries and gold-flecked pretzels", size: "tall" },
    { src: "assets/img/strawberry-mini-cheesecakes", tags: ["mini", "special"], alt: "Mini cheesecakes with pink drip, heart sprinkles and striped dipped strawberries" },
    { src: "assets/img/pink-floral-dessert-table", tags: ["dessert", "special"], alt: "Blush dessert table with a floral-topped cake, cupcakes, macarons, brownies and cookies", size: "wide" },
    { src: "assets/img/pink-candied-fruit-bowl", tags: ["candied"], alt: "Bowl of candied grapes, strawberries and pink dipped treats with sour candy" },
    { src: "assets/video/candied-fruit-rings", type: "video", tags: ["candied"], alt: "Candied peach rings coated in rainbow candy" },
    { src: "assets/img/brunch-celebration-table", tags: ["brunch", "special"], alt: "Brunch celebration table with sliders, pasta salad cups, fruit, muffins and pink décor", size: "tall" },
    { src: "assets/img/assorted-mini-cheesecakes", tags: ["mini", "dessert"], alt: "Assorted mini cheesecakes topped with caramel, strawberry and pistachio, and cookies and cream" },
    { src: "assets/img/valentine-candied-heart-tray", tags: ["candied", "special"], alt: "Heart-shaped tray of sugared peach rings, candied grapes and conversation hearts" },
    { src: "assets/video/mini-cupcakes", type: "video", tags: ["mini"], alt: "Mini chocolate cupcakes with pink piped frosting" },
    { src: "assets/img/savory-brunch-bites", tags: ["brunch"], alt: "Savory brunch spread with chicken and waffle skewers and charcuterie cups" },
    { src: "assets/img/valentine-dipped-treats", tags: ["mini", "special"], alt: "Glossy pink candy-coated treats with a Happy Valentine's Day topper and candy hearts" },
    { src: "assets/video/candied-fruit-cups", type: "video", tags: ["candied"], alt: "Candied fruit cup with rainbow-crusted grapes and pink candied fruit" },
    { src: "assets/img/candied-fruit-platter", tags: ["candied"], alt: "Blue and green candied fruit platter with rainbow candy coating and sour straws" },
  ],

  /* ---------------- PACKAGES ----------------
     Sample concepts only — names, inclusions and capacity must be approved by the owner.
     Set price to a string like "Starting at $___" once approved; "" shows "Request a Custom Quote". */
  packages: [
    {
      name: "The Sweet Essentials",
      tagline: "Intimate gatherings",
      guests: "Up to 25 guests",
      price: "",
      featured: false,
      includes: ["Choice of 3 mini dessert varieties", "Coordinated colors to your theme", "Elegant serving trays & stands", "Pickup or local delivery"],
    },
    {
      name: "The Signature Experience",
      tagline: "Our most-loved table",
      guests: "25 – 60 guests",
      price: "",
      featured: true,
      includes: ["Choice of 5 dessert or brunch varieties", "Styled table with tiered stands", "Florals & signage accents", "Delivery, setup & styling"],
    },
    {
      name: "The Luxury Celebration",
      tagline: "Weddings & grand events",
      guests: "60+ guests",
      price: "",
      featured: false,
      includes: ["Full custom dessert + brunch menu", "Candied fruit & bouquet add-ons", "Premium décor, backdrop & florals", "Dedicated design consultation"],
    },
  ],

  /* ---------------- REVIEWS ----------------
     Only real reviews from real customers. Example shape (do not publish fake ones):
     { name: "First L.", rating: 5, event: "Baby Shower", text: "…", photo: "assets/img/…" } */
  reviews: [],

  /* ---------------- POLICIES ----------------
     Draft wording — the owner must review and approve before going live. */
  policies: [
    { q: "How far in advance should I book?", a: "We recommend booking 3–4 weeks ahead for dessert and brunch tables, and 6–8 weeks for weddings and large events. Smaller treat orders typically need about 1–2 weeks. Dates are reserved only after your booking is confirmed." },
    { q: "Do you require a deposit?", a: "Yes. A non-refundable deposit secures your date once your proposal is approved, with the remaining balance due before your event. Exact amounts and payment schedule are listed in your custom quote." },
    { q: "What is your cancellation policy?", a: "Deposits are non-refundable because ingredients, décor and your date are reserved for you. Please reach out as soon as possible if your plans change — we'll do our best to help." },
    { q: "Can I reschedule my event?", a: "Rescheduling is subject to availability. Contact us as early as possible and we'll work with you to find a new date; your deposit may be applied to the new date when rescheduled with reasonable notice." },
    { q: "Do you deliver and set up?", a: "Yes — delivery, setup and styling are available for tables and larger orders within our Nevada service area. Travel fees may apply depending on distance. Smaller orders may be available for pickup." },
    { q: "Can you create a custom order?", a: "Absolutely. Custom colors, themes, flavors, toppers and packaging are our favorite part. Share inspiration photos in your inquiry and we'll design around them." },
    { q: "What about allergies?", a: "Our treats are made in a kitchen that handles milk, eggs, wheat, soy, peanuts and tree nuts. Please list every allergy and dietary restriction in your inquiry — we cannot guarantee allergen-free products." },
    { q: "Do you do outdoor events?", a: "Yes, with planning. Chocolate and cream-based desserts are sensitive to heat and sun, so outdoor tables need shade or a covered area. Let us know if your event is outdoors and we'll recommend heat-friendly options." },
    { q: "Do you accept last-minute orders?", a: "When our calendar allows! Last-minute requests are accepted based on availability and may include a rush fee. Send a request or DM us on Instagram to check." },
  ],
};
