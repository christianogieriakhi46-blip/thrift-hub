/* =========================================================
   THRIFTHUB PRODUCT LIST  (shared by the Shop page and the Cart page)
   - edit PRODUCTS here to add / change items, in ONE place
   - image paths are relative to the html pages
   - BUNDLE_ITEMS are the Bundle Deals cards, so they can sit in the cart too
   ========================================================= */

const IMG = './thrifthub-images/3-products/';

/*  fit: 'contain' is used for very tall photos so nothing gets cut off (bg fills the gap)
    sizes: [] means "not applicable" (shoes / caps) - label is shown instead            */
const PRODUCTS = [
    // ---------- page 1: most popular ----------
    { id: 1,  name: 'Colorblock Football Tee',   category: "Men's Fashion",   price: 7500,  old: 10000, condition: 'Excellent', sizes: ['M','L','XL'],  img: IMG + 'tees-and-polos/tee-brown.webp' },
    { id: 2,  name: 'Varsity Jacket',            category: "Men's Fashion",   price: 14000, old: 18000, condition: 'Excellent', sizes: ['M','L','XL'],  img: IMG + 'jackets/varsity-black-white.webp' },
    { id: 3,  name: 'Essentials Hoodie',         category: "Men's Fashion",   price: 16000, old: 20000, condition: 'Excellent', sizes: ['M','L','XL'],  img: IMG + 'hoodies/hoodie-cream.webp' },
    { id: 4,  name: 'NY Cap',                    category: 'Caps & Hats',     price: 6000,  old: 8000,  condition: 'Excellent', sizes: [], label: 'One size', img: IMG + 'caps-and-hats/cap-washed-gray.webp' },
    { id: 5,  name: 'Classic White Sneakers',    category: 'Shoes',           price: 22000, old: 30000, condition: 'Very Good', sizes: [], label: 'EU 42',    img: IMG + 'shoes/sneakers-white.webp' },
    { id: 6,  name: 'Burgundy Zip Hoodie',       category: "Men's Fashion",   price: 18000, old: 24000, condition: 'Excellent', sizes: ['S','M','L'],   img: IMG + 'hoodies/hoodie-burgundy-zip.webp' },
    { id: 7,  name: 'Leather Bomber Jacket',     category: "Men's Fashion",   price: 24000, old: 32000, condition: 'Very Good', sizes: ['L','XL'],      img: IMG + 'jackets/jacket-leather-bomber.webp' },
    { id: 8,  name: 'White Utility Shirt',       category: "Men's Fashion",   price: 7500,  old: 10000, condition: 'Excellent', sizes: ['M','L','XL'],  img: IMG + 'shirts-and-tops/shirt-white-utility.webp' },
    { id: 9,  name: 'Washed Cargo Jeans',        category: "Men's Fashion",   price: 13500, old: 18000, condition: 'Excellent', sizes: ['M','L','XL'],  img: IMG + 'jeans/jeans-cargo-blue.webp' },
    { id: 10, name: 'Chunky Black & White Sneakers', category: 'Shoes',       price: 19500, old: 26000, condition: 'Very Good', sizes: [], label: 'EU 43',    img: IMG + 'shoes/sneakers-bw-chunky.webp' },
    { id: 11, name: 'Graphic Cap',               category: 'Caps & Hats',     price: 6000,  old: 8000,  condition: 'Very Good', sizes: [], label: 'One size', img: IMG + 'caps-and-hats/cap-black-graphic.webp' },
    { id: 12, name: 'Brown Knit Polo',           category: "Men's Fashion",   price: 8000,  old: 10500, condition: 'Excellent', sizes: ['M','L'],       img: IMG + 'tees-and-polos/polo-brown.webp' },

    // ---------- page 2 ----------
    { id: 13, name: 'Hooded Utility Jacket',     category: "Men's Fashion",   price: 19000, old: 25000, condition: 'Excellent', sizes: ['M','L','XL'],  img: IMG + 'jackets/jacket-hooded-utility.webp' },
    { id: 14, name: 'Beige Plaid Shirt',         category: "Men's Fashion",   price: 8500,  old: 11000, condition: 'Very Good', sizes: ['M','L'],       img: IMG + 'shirts-and-tops/shirt-plaid-beige.webp' },
    { id: 15, name: 'Straight Leg Blue Jeans',   category: "Men's Fashion",   price: 9500,  old: 12500, condition: 'Very Good', sizes: ['S','M','L'],   img: IMG + 'jeans/jeans-blue-dark.webp',  fit: 'contain', bg: '#f5f5f5' },
    { id: 16, name: 'Black Leather Derby Shoes', category: 'Shoes',           price: 16500, old: 22000, condition: 'Excellent', sizes: [], label: 'EU 42',    img: IMG + 'shoes/shoes-derby-black.webp' },
    { id: 17, name: 'Navy Suede Cap',            category: 'Caps & Hats',     price: 6500,  old: 8500,  condition: 'Excellent', sizes: [], label: 'One size', img: IMG + 'caps-and-hats/cap-navy-suede.webp' },
    { id: 18, name: 'Charcoal Pullover Hoodie',  category: "Men's Fashion",   price: 13500, old: 17000, condition: 'Very Good', sizes: ['L','XL','XXL'], img: IMG + 'hoodies/hoodie-gray.webp' },
    { id: 19, name: 'Green Varsity Jacket',      category: "Men's Fashion",   price: 15500, old: 20000, condition: 'Very Good', sizes: ['M','L'],       img: IMG + 'jackets/varsity-green.webp' },
    { id: 20, name: 'White & Navy Chunky Sneakers', category: 'Shoes',        price: 21000, old: 28000, condition: 'Very Good', sizes: [], label: 'EU 41',    img: IMG + 'shoes/sneakers-white-navy.webp' },
    { id: 21, name: 'Graphic Street Shirt',      category: "Men's Fashion",   price: 7000,  old: 9500,  condition: 'Excellent', sizes: ['M','L','XL'],  img: IMG + 'tees-and-polos/shirt-graphic-white.webp' },
    { id: 22, name: 'Black Wide Leg Jeans',      category: "Men's Fashion",   price: 11000, old: 14500, condition: 'Very Good', sizes: ['M','L','XL'],  img: IMG + 'jeans/jeans-black-wide.webp' },
    { id: 23, name: 'Cream & Brown Baseball Cap', category: 'Caps & Hats',    price: 6500,  old: 8500,  condition: 'Very Good', sizes: [], label: 'One size', img: IMG + 'caps-and-hats/cap-yankees.webp' },
    { id: 24, name: 'Checked Crop Top',          category: "Women's Fashion", price: 5500,  old: 7500,  condition: 'Very Good', sizes: ['S','M'],       img: IMG + 'shirts-and-tops/top-crop-check.webp' },

    // ---------- page 3 ----------
    { id: 25, name: 'Black Platform Loafers',    category: 'Shoes',           price: 15000, old: 20000, condition: 'Excellent', sizes: [], label: 'EU 39',    img: IMG + 'shoes/loafers-black.webp' },
    { id: 26, name: 'Faded Wide Leg Jeans',      category: "Men's Fashion",   price: 10500, old: 14000, condition: 'Good',      sizes: ['M','L'],       img: IMG + 'jeans/jeans-blue-faded.webp', fit: 'contain', bg: '#494542' },
    { id: 27, name: 'Brown Leather Derby Shoes', category: 'Shoes',           price: 17500, old: 23000, condition: 'Excellent', sizes: [], label: 'EU 43',    img: IMG + 'shoes/shoes-derby-brown.webp' },
    { id: 28, name: 'Floral Embroidered Cap',    category: 'Caps & Hats',     price: 7000,  old: 9500,  condition: 'Excellent', sizes: [], label: 'One size', img: IMG + 'caps-and-hats/cap-dodgers.webp', fit: 'contain', bg: '#e5e5e5' },
    { id: 29, name: 'Printed Resort Shirt',      category: "Men's Fashion",   price: 6500,  old: 9000,  condition: 'Good',      sizes: ['M','L','XL'],  img: IMG + 'shirts-and-tops/shirt-patterned.webp' },
    { id: 30, name: 'Royal Blue Hoodie',         category: "Men's Fashion",   price: 12500, old: 16000, condition: 'Good',      sizes: ['M','L'],       img: IMG + 'hoodies/hoodie-blue.webp' },
    { id: 31, name: 'Graphic Black Jeans',       category: "Men's Fashion",   price: 12000, old: 16000, condition: 'Very Good', sizes: ['M','L','XL'],  img: IMG + 'jeans/jeans-black-red.webp' },
    { id: 32, name: 'Mint Green Tee',            category: "Men's Fashion",   price: 4500,  old: 6000,  condition: 'Excellent', sizes: ['S','M','L'],   img: IMG + 'tees-and-polos/tee-mint.webp' },
    { id: 33, name: 'Black Canvas Skate Shoes',  category: 'Shoes',           price: 14000, old: 18500, condition: 'Very Good', sizes: [], label: 'EU 42',    img: IMG + 'shoes/sneakers-vans.webp' },
    { id: 34, name: 'Embroidered Script Jeans',  category: "Men's Fashion",   price: 14500, old: 19000, condition: 'Very Good', sizes: ['M','L'],       img: IMG + 'jeans/jeans-embroidered-script.webp' },
    { id: 35, name: 'Star Patch Cargo Jeans',    category: "Men's Fashion",   price: 15000, old: 20000, condition: 'Good',      sizes: ['L','XL'],      img: IMG + 'jeans/jeans-star-patch.webp', fit: 'contain', bg: '#ffffff' },
    { id: 36, name: 'Black Crew Neck Tee',       category: "Men's Fashion",   price: 5000,  old: 7000,  condition: 'Excellent', sizes: ['S','M','L','XL'], img: IMG + 'tees-and-polos/tee-black.webp' },

    // ---------- page 4 ----------
    { id: 37, name: 'Gray Running Sneakers',     category: 'Shoes',           price: 9500,  old: 13000, condition: 'Good',      sizes: [], label: 'EU 41',    img: IMG + 'shoes/sneakers-running-gray.webp', fit: 'contain', bg: '#f2f2f2' },
    { id: 38, name: 'Black Knit Beanie',         category: 'Caps & Hats',     price: 3500,  old: 5000,  condition: 'Excellent', sizes: [], label: 'One size', img: IMG + 'caps-and-hats/beanie-black.webp' }
];

/* Bundle Deals (ids match bundles.js). price = original price after the % discount */
const BUNDLE_ITEMS = [
    { id: 1001, name: 'T-Shirt Bundle',      category: 'Bundle', price: 12600, old: 14000, condition: 'Any 2 T-Shirts', sizes: [], label: 'Bundle', img: IMG + 'tees-and-polos/tee-brown.webp' },
    { id: 1002, name: 'Hoodie Bundle',       category: 'Bundle', price: 38250, old: 45000, condition: 'Any 3 Hoodies',  sizes: [], label: 'Bundle', img: IMG + 'hoodies/hoodie-cream.webp' },
    { id: 1003, name: 'Denim Bundle',        category: 'Bundle', price: 25600, old: 32000, condition: 'Any 2 Jeans',    sizes: [], label: 'Bundle', img: IMG + 'jeans/jeans-cargo-blue.webp' },
    { id: 1004, name: 'Mixed Style Bundle',  category: 'Bundle', price: 45000, old: 60000, condition: 'Any 4 Items',    sizes: [], label: 'Bundle', img: IMG + 'shirts-and-tops/shirt-white-utility.webp' }
];