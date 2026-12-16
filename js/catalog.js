/**
 * Site catalog. Edit this file to change store links, socials,
 * categories and featured products. No other file needs to change.
 *
 * links    - named store links used by tiles and buttons on the page (data-store-link="women").
 *            Products are /product/<id>; collections are /collection/<slug>.
 *            Any name left blank falls back to storeUrl.
 *
 * categories - drive BOTH the "Shop by category" tiles (and footer links) and the
 *   "Featured" section tabs, so the two always match.
 *   id       - short unique id
 *   name     - shown on the tile, the footer and the Featured tab
 *   url      - link to that category in the Printify store
 *   photo    - category tile photo (model or room shot); optional, shows the design if missing
 *   image    - design shown on the tile, or on hover when there is a photo
 *   products - featured products; each links to its own product page. `price` optional, e.g. "$32".
 */
const CATALOG = {
  storeUrl: "https://heart-and-sol.printify.me/",

  links: {
    women: "https://heart-and-sol.printify.me/collection/coastal-women-tee",
    men: "https://heart-and-sol.printify.me/collection/mens-club-t-shirts",
    beach: "https://heart-and-sol.printify.me/product/35475417",
    mountain: "https://heart-and-sol.printify.me/product/35789780",
    desert: "https://heart-and-sol.printify.me/product/35789968",
    coastal: "https://heart-and-sol.printify.me/collection/coastal-hoodie",
    adventure: "https://heart-and-sol.printify.me/collection/adventure-hoodie",
    outdoors: "https://heart-and-sol.printify.me/collection/outdoor-hoodie",
    vintage: "https://heart-and-sol.printify.me/collection/vintage-hoodie",
  },

  // Shown as icons in the header and footer. Leave a value as "" to hide that icon.
  social: {
    instagram: "https://www.instagram.com/shop.heartandsol/",
    facebook: "https://www.facebook.com/myHeartandSol/",
    pinterest: "https://www.pinterest.com/myHeartandSol/",
    tiktok: "https://www.tiktok.com/@shop.heartandsol",
  },

  categories: [
    {
      id: "tees",
      name: "Tees",
      url: "https://heart-and-sol.printify.me/collection/t-shirts",
      photo: "images/categories/tees.jpg",
      image: "images/designs/explore-more.jpg",
      products: [
        { name: "Desert Highway Sunset Tee", photo: "images/products/tee-desert-roads.jpg", image: "images/designs/desert-roads.jpg", url: "https://heart-and-sol.printify.me/product/35432285" },
        { name: "Twin Surfboards Sunset Tee", photo: "images/products/tee-ocean-state.jpg", image: "images/designs/ocean-state-of-mind.jpg", url: "https://heart-and-sol.printify.me/product/35432248" },
        { name: "Sunset Wave Crest Tee", photo: "images/products/tee-sunset-sessions.jpg", image: "images/designs/sunset-sessions.jpg", url: "https://heart-and-sol.printify.me/product/35432115" },
        { name: "Wave Peak Cactus Tiles Tee", photo: "images/products/tee-coast-mountain-desert.jpg", image: "images/designs/coast-mountain-desert.jpg", url: "https://heart-and-sol.printify.me/product/35431983" },
      ],
    },
    {
      id: "hoodies",
      name: "Hoodies",
      url: "https://heart-and-sol.printify.me/collection/hoodies",
      photo: "images/categories/hoodies.jpg",
      image: "images/designs/wild-at-heart.jpg",
      products: [
        { name: "Adventure More Worry Less Hoodie", photo: "images/products/hoodie-adventure-more.jpg", image: "images/designs/adventure-more.jpg", url: "https://heart-and-sol.printify.me/product/35789956" },
        { name: "Designed for the Wild Hoodie", photo: "images/products/hoodie-designed-for-the-wild.jpg", image: "images/designs/designed-for-the-wild.jpg", url: "https://heart-and-sol.printify.me/product/35789935" },
        { name: "Summit Hiker Hoodie", photo: "images/products/hoodie-mountain-expedition.jpg", image: "images/designs/mountain-expedition.jpg", url: "https://heart-and-sol.printify.me/product/35789780" },
        { name: "Beach Soul Mountain Heart Hoodies", photo: "images/products/hoodie-beach-soul.jpg", image: "images/designs/beach-soul.jpg", url: "https://heart-and-sol.printify.me/collection/adventure-hoodie" },
      ],
    },
    {
      id: "tanks",
      name: "Tanks",
      url: "https://heart-and-sol.printify.me/collection/women-tanks",
      photo: "images/categories/tanks.jpg",
      image: "images/designs/heart-and-sol-wave.jpg",
      products: [
        { name: "For the Girls Who Wander Tank", photo: "images/products/tank-girls-who-wander.jpg", image: "images/designs/girls-who-wander.jpg", url: "https://heart-and-sol.printify.me/product/35427242" },
        { name: "Wave Hibiscus Mountain Emblem Tank", photo: "images/products/tank-heart-and-sol-wave.jpg", image: "images/designs/heart-and-sol-wave.jpg", url: "https://heart-and-sol.printify.me/product/35427241" },
        { name: "High Tides Tan Lines Tank", photo: "images/products/tank-good-vibes.jpg", image: "images/designs/good-vibes.jpg", url: "https://heart-and-sol.printify.me/product/35427260" },
        { name: "Sun Salt Sand Tank", photo: "images/products/tank-sun-salt-sand.jpg", image: "images/designs/sun-salt-sand.jpg", url: "https://heart-and-sol.printify.me/product/35427337" },
      ],
    },
    {
      id: "hats",
      name: "Hats",
      url: "https://heart-and-sol.printify.me/collection/trucker-hats",
      photo: "images/categories/hats.jpg",
      image: "images/designs/california-republic.jpg",
      products: [
        { name: "Trucker Hats", photo: "images/products/cap-trail-and-peak.jpg", image: "images/designs/trail-and-peak.jpg", url: "https://heart-and-sol.printify.me/collection/trucker-hats" },
        { name: "Campfire Under the Stars Trucker Hat", photo: "images/products/cap-campfire-nights.jpg", image: "images/designs/campfire-nights.jpg", url: "https://heart-and-sol.printify.me/product/35797229" },
        { name: "California Bear Sunset Trucker Hat", photo: "images/products/cap-california-republic.jpg", image: "images/designs/california-republic.jpg", url: "https://heart-and-sol.printify.me/product/35797225" },
        { name: "Canyon River Badge Trucker Hat", photo: "images/products/cap-canyon-currents.jpg", image: "images/designs/canyon-currents.jpg", url: "https://heart-and-sol.printify.me/product/35797237" },
      ],
    },
    {
      id: "bags",
      name: "Bags",
      url: "https://heart-and-sol.printify.me/collection/coastal-tote",
      photo: "images/categories/bags.jpg",
      image: "images/designs/wild-and-free.jpg",
      products: [
        { name: "For the Girls Who Wander Tote", photo: "images/products/tote-girls-who-wander.jpg", image: "images/designs/girls-who-wander.jpg", url: "https://heart-and-sol.printify.me/product/35950720" },
        { name: "Sun Salt Sand Tote", photo: "images/products/tote-sun-salt-sand.jpg", image: "images/designs/sun-salt-sand.jpg", url: "https://heart-and-sol.printify.me/product/35950736" },
        { name: "Wild and Free California Born Tote", photo: "images/categories/bags.jpg", image: "images/designs/wild-and-free.jpg", url: "https://heart-and-sol.printify.me/product/35950725" },
        { name: "Adventure Totes", photo: "images/story/lifestyle.jpg", image: "images/designs/girls-who-wander.jpg", url: "https://heart-and-sol.printify.me/collection/adventure-tote" },
      ],
    },
    {
      id: "stickers",
      name: "Stickers",
      url: "https://heart-and-sol.printify.me/",
      image: "images/states/arizona/arizona-01.webp",
      products: [
        { name: "Arizona Stickers", image: "images/states/arizona/arizona-01.webp", url: "https://heart-and-sol.printify.me/collection/arizona-stickers" },
        { name: "Utah Stickers", image: "images/states/utah/utah-01.webp", url: "https://heart-and-sol.printify.me/collection/utah-stickers" },
        { name: "Nevada Stickers", image: "images/states/nevada/nevada-01.webp", url: "https://heart-and-sol.printify.me/collection/nevada-stickers" },
        { name: "New Mexico Stickers", image: "images/states/new-mexico/new-mexico-01.webp", url: "https://heart-and-sol.printify.me/collection/new-mexico-stickers" },
      ],
    },
    {
      id: "art",
      name: "Art",
      hidden: true,
      url: "https://YOUR-STORE.printify.me/category/art",
      photo: "images/categories/home.jpg",
      image: "images/california/california-05.jpg",
      products: [
        { name: "State of Mind Canvas", photo: "images/products/canvas-state-of-mind.jpg", image: "images/designs/state-of-mind.jpg", url: "https://YOUR-STORE.printify.me/product/state-canvas" },
        { name: "That's California Pillow", photo: "images/products/pillow-thats-california.jpg", image: "images/designs/thats-california.jpg", url: "https://YOUR-STORE.printify.me/product/thats-california-pillow" },
        { name: "Stargazer Canvas", photo: "images/products/canvas-stargazer.jpg", image: "images/designs/stargazer.jpg", url: "https://YOUR-STORE.printify.me/product/stargazer-canvas" },
        { name: "Coastal Drive Canvas", photo: "images/products/canvas-coastal-drive.jpg", image: "images/designs/coastal-drive.jpg", url: "https://YOUR-STORE.printify.me/product/coastal-drive-canvas" },
      ],
    },
  ],

  // States Collection. Each state shows a resting design; hovering cycles its designs.
  states: [
    {
      name: "California", url: "https://heart-and-sol.printify.me/collection/california-stickers",
      designs: [
        "images/california/california-01.jpg", "images/california/california-02.jpg",
        "images/california/california-03.jpg", "images/california/california-04.jpg",
        "images/california/california-05.jpg", "images/california/california-06.jpg",
      ],
    },
    {
      name: "Arizona", url: "https://heart-and-sol.printify.me/collection/arizona-stickers",
      designs: [
        "images/states/arizona/arizona-01.webp", "images/states/arizona/arizona-02.webp",
        "images/states/arizona/arizona-03.webp", "images/states/arizona/arizona-04.webp",
        "images/states/arizona/arizona-05.webp", "images/states/arizona/arizona-06.webp",
      ],
    },
    {
      name: "Utah", url: "https://heart-and-sol.printify.me/collection/utah-stickers",
      designs: [
        "images/states/utah/utah-01.webp", "images/states/utah/utah-02.webp",
        "images/states/utah/utah-03.webp", "images/states/utah/utah-04.webp",
        "images/states/utah/utah-05.webp", "images/states/utah/utah-06.webp",
      ],
    },
    {
      name: "New Mexico", url: "https://heart-and-sol.printify.me/collection/new-mexico-stickers",
      designs: [
        "images/states/new-mexico/new-mexico-01.webp", "images/states/new-mexico/new-mexico-02.webp",
        "images/states/new-mexico/new-mexico-03.webp", "images/states/new-mexico/new-mexico-04.webp",
        "images/states/new-mexico/new-mexico-05.webp", "images/states/new-mexico/new-mexico-06.webp",
      ],
    },
    {
      name: "Nevada", url: "https://heart-and-sol.printify.me/collection/nevada-stickers",
      designs: [
        "images/states/nevada/nevada-01.webp", "images/states/nevada/nevada-02.webp",
        "images/states/nevada/nevada-03.webp", "images/states/nevada/nevada-04.webp",
        "images/states/nevada/nevada-05.webp", "images/states/nevada/nevada-06.webp",
      ],
    },
    {
      name: "Colorado", url: "https://heart-and-sol.printify.me/collection/colorado-stickers",
      designs: [
        "images/states/colorado/colorado-01.webp", "images/states/colorado/colorado-02.webp",
        "images/states/colorado/colorado-03.webp", "images/states/colorado/colorado-04.webp",
        "images/states/colorado/colorado-05.webp", "images/states/colorado/colorado-06.webp",
      ],
    },
  ],
};
