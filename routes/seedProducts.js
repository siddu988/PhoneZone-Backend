// backend/routes/seedProducts.js
const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

router.get("/seed", async (req, res) => {
  try {
    await Product.deleteMany();

    const products = [
      // ------------------ CHARGERS ------------------
      {
        name: "Fast Charger + Type-C Cable",
        price: 799,
        desc: "20W super-fast charging with durable cable.",
        image: "charger1.jpg",
        tag: "charger"
      },
      {
        name: "USB to Type-C Charger",
        price: 599,
        desc: "High-quality USB charger with Type-C support.",
        image: "ctype-charger-2.jpg",
        tag: "charger"
      },
      {
        name: "Premium 25W Adapter",
        price: 899,
        desc: "Fast charging adapter for all modern smartphones.",
        image: "adopter-2.jpg",
        tag: "charger"
      },

      // ------------------ AIRPODS & EARBUDS ------------------
      {
        name: "AirPods Pro",
        price: 19999,
        desc: "Active noise cancellation with premium sound.",
        image: "airpods_1.jpg",
        tag: "earbuds"
      },
      {
        name: "Samsung Galaxy Buds",
        price: 6999,
        desc: "Compact design with clear audio and deep bass.",
        image: "sumsung-buds.jpg",
        tag: "earbuds"
      },

      // ------------------ iPHONE SERIES ------------------
      {
        name: "iPhone 15 Pro Max",
        price: 134999,
        desc: "A17 Pro chip, titanium body, 5x zoom camera.",
        image: "apple-iphone-15-pro-max-1.jpg",
        tag: "iphone"
      },
      {
        name: "iPhone 16 Pro",
        price: 139999,
        desc: "Next-gen performance with improved cameras.",
        image: "apple-iphone-16-pro-2.jpg",
        tag: "iphone"
      },
      {
        name: "iPhone 16 Pro Colors",
        price: 139999,
        desc: "All premium colors available.",
        image: "apple-iphone-16-pro-3.jpg",
        tag: "iphone"
      },
      {
        name: "iPhone 17 Pro Max",
        price: 149999,
        desc: "Latest iPhone with stunning design.",
        image: "iphone-17-pro-max-1.jpg",
        tag: "iphone"
      },
      {
        name: "iPhone 17 Pro Max Colors",
        price: 149999,
        desc: "Full color lineup.",
        image: "iphone-17-pro-max-colours.jpg",
        tag: "iphone"
      },
      {
        name: "iPhone 17 Pro Max Case",
        price: 1499,
        desc: "Premium protective case.",
        image: "iphone-17-pro-max-case2.jpg",
        tag: "case"
      },

      // ------------------ GOOGLE PIXEL ------------------
      {
        name: "Google Pixel 10",
        price: 79999,
        desc: "Google Tensor G4 chip, best camera.",
        image: "google-pixel-10-1.jpg",
        tag: "pixel"
      },
      {
        name: "Google Pixel 10 Pro",
        price: 89999,
        desc: "Improved zoom & performance.",
        image: "google-pixel-10-2.jpg",
        tag: "pixel"
      },
      {
        name: "Google Pixel 10 Box Pack",
        price: 89999,
        desc: "Retail pack with charger cable.",
        image: "google-pixel-10-4.jpg",
        tag: "pixel"
      },

      // ------------------ ONEPLUS ------------------
      {
        name: "OnePlus 15",
        price: 49999,
        desc: "Amazing performance with premium build.",
        image: "oneplus-15-1.jpg",
        tag: "oneplus"
      },
      {
        name: "OnePlus 15 Colors",
        price: 49999,
        desc: "Color variants.",
        image: "oneplus-15-2.jpg",
        tag: "oneplus"
      },

      // ------------------ POCO ------------------
      {
        name: "Poco X7 Pro",
        price: 32999,
        desc: "Flagship performance at mid-range price.",
        image: "Poco-X7.jpg",
        tag: "poco"
      },

      // ------------------ REALME ------------------
      {
        name: "Realme GT 8 Pro",
        price: 42999,
        desc: "200MP camera & Snapdragon flagship performance.",
        image: "realme-gt8-pro-1.jpg",
        tag: "realme"
      },

      // ------------------ SAMSUNG ------------------
      {
        name: "Samsung S25 Ultra",
        price: 124999,
        desc: "S-Pen + 200MP camera.",
        image: "samsung-galaxy-s25.jpg",
        tag: "samsung"
      },
      {
        name: "Samsung S25",
        price: 89999,
        desc: "Premium display & smooth UI.",
        image: "samsung-galaxy-s25-1.jpg",
        tag: "samsung"
      },
      {
        name: "Samsung S25 Colors",
        price: 89999,
        desc: "Color variants.",
        image: "samsung-galaxy-s25-2.jpg",
        tag: "samsung"
      },

      // ------------------ IQOO ------------------
      {
        name: "iQOO 13",
        price: 44999,
        desc: "Gaming performance powerhouse.",
        image: "vivo-iqoo-13-1.jpg",
        tag: "iqoo"
      },
      {
        name: "iQOO 15",
        price: 49999,
        desc: "Latest iQOO smartphone.",
        image: "vivo-iqoo-15-1.jpg",
        tag: "iqoo"
      }
    ];

    await Product.insertMany(products);

    res.json({ message: "Products seeded successfully!", count: products.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Seeding error" });
  }
});

module.exports = router;
