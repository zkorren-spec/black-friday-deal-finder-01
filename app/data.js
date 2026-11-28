// DealForge — verified Black Friday 2026 deals.
// Every price was read 28 Nov 2026 at the store named, or in a deals source
// that names the store (S1 The Shortcut, S2 BeeBulletin, S3 TradingView /
// Benzinga, S4 9to5Toys). Discount = (usual - sale) / usual, recomputed.
// Links are plain store URLs, no affiliate wrapper.
export const CHECKED_DATE = "28 Nov 2026";
export const SOURCES = {
  S1: "The Shortcut",
  S2: "BeeBulletin",
  S3: "TradingView",
  S4: "9to5Toys",
};
export const DEALS = [
  { id: "airpods-pro-3-amazon", product: "Apple AirPods Pro 3", category: "Audio", store: "Amazon", price: 149.00, usual: 249.00, verdict: "NEW LOW", evidence: "Lowest price ever, per 9to5Toys", source: "S1,S2,S4", link: "https://www.amazon.com/dp/B0FQFB8FMG" },
  { id: "airpods-pro-3-bestbuy", product: "Apple AirPods Pro 3", category: "Audio", store: "Best Buy", price: 149.99, usual: 249.99, verdict: "NEW LOW", evidence: "Matches the Amazon low", source: "S1,S2", link: "https://www.bestbuy.com/black-friday" },
  { id: "airpods-pro-3-walmart", product: "Apple AirPods Pro 3", category: "Audio", store: "Walmart", price: 149.00, usual: 249.00, verdict: "NEW LOW", evidence: "Matches the Amazon low", source: "S1,S2", link: "https://www.walmart.com/ip/17835006350" },
  { id: "hisense-qd5-98", product: "Hisense 98-inch QD5 (2026)", category: "TV", store: "Best Buy", price: 799.99, usual: 2499.99, verdict: "STRONG", evidence: "$1,700 off", source: "S1", link: "https://www.bestbuy.com/site/6685580.p?skuId=6685580" },
  { id: "lg-c6-65", product: "LG 65-inch C6 OLED", category: "TV", store: "Best Buy", price: 1399.99, usual: 2699.99, verdict: "STRONG", evidence: "$1,300 off", source: "S1", link: "https://www.bestbuy.com/site/6673112.p?skuId=6673112" },
  { id: "tcl-65-fire", product: "TCL 65-inch 4K Fire TV (2026)", category: "TV", store: "Best Buy", price: 229.99, usual: 469.99, verdict: "STRONG", evidence: "$240 off", source: "S2", link: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV" },
  { id: "hisense-h5r1-65", product: "Hisense 65-inch H5R1 4K Roku TV", category: "TV", store: "Walmart", price: 228.00, usual: 398.00, verdict: "STRONG", evidence: "43% off a 65-inch 4K set", source: "S3", link: "https://www.walmart.com/search?q=Hisense+65-inch+H5R1" },
  { id: "onn-43", product: "onn. 43-inch 1080p Smart TV", category: "TV", store: "Walmart", price: 89.00, usual: 178.00, verdict: "STRONG", evidence: "Half price", source: "S1", link: "https://www.walmart.com/ip/20232568012" },
  { id: "sony-xm5", product: "Sony WH-1000XM5", category: "Audio", store: "Best Buy", price: 169.99, usual: 398.00, verdict: "STRONG", evidence: "$229 off", source: "S1,S2", link: "https://www.bestbuy.com/site/6505727.p?skuId=6505727" },
  { id: "beats-studio-pro", product: "Beats Studio Pro", category: "Audio", store: "Walmart", price: 99.00, usual: 299.00, verdict: "STRONG", evidence: "67% off", source: "S1", link: "https://www.walmart.com/search?q=Beats+Studio+Pro" },
  { id: "beats-solo-4", product: "Beats Solo 4", category: "Audio", store: "Target", price: 79.99, usual: 199.99, verdict: "STRONG", evidence: "60% off", source: "S3", link: "https://www.target.com/s?searchTerm=Beats+Solo+4" },
  { id: "switch-2-bundle", product: "Nintendo Switch 2 + Mario Kart World bundle", category: "Gaming", store: "Walmart", price: 499.00, usual: 549.99, verdict: "ROUTINE", evidence: "Only $50 off, but the only Switch 2 cut this year", source: "S1,S2", link: "https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029" },
  { id: "quest-3s", product: "Meta Quest 3S 128GB", category: "Gaming", store: "Walmart", price: 297.00, usual: 349.99, verdict: "ROUTINE", evidence: "Modest 15% cut", source: "S1", link: "https://www.walmart.com/ip/17134772732" },
  { id: "dualsense", product: "PlayStation DualSense controller", category: "Gaming", store: "Walmart", price: 54.00, usual: 74.99, verdict: "SOLID", evidence: "28% off the standard pad", source: "S1", link: "https://www.walmart.com/ip/18248000428" },
  { id: "dualsense-edge", product: "PlayStation DualSense Edge", category: "Gaming", store: "Amazon", price: 169.00, usual: 199.99, verdict: "ROUTINE", evidence: "Small cut on a premium pad", source: "S1", link: "https://www.amazon.com/dp/B0BSYFB99D" },
  { id: "macbook-air-m5", product: "Apple MacBook Air 13-inch (M5, 16GB/512GB)", category: "Laptops & Tablets", store: "Best Buy", price: 999.00, usual: 1299.00, verdict: "SOLID", evidence: "$300 off; $989 at Amazon per 9to5Toys", source: "S2,S4", link: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13-inch+M5" },
  { id: "hp-omnibook-5", product: "HP OmniBook 5 14-inch 2K OLED Touch", category: "Laptops & Tablets", store: "Best Buy", price: 449.99, usual: 799.99, verdict: "STRONG", evidence: "$350 off", source: "S2,S3", link: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch" },
  { id: "ipad-a16", product: "Apple iPad (A16)", category: "Laptops & Tablets", store: "Target", price: 379.99, usual: 449.99, verdict: "ROUTINE", evidence: "Small 16% cut", source: "S1", link: "https://www.target.com/s?searchTerm=iPad+A16" },
  { id: "macbook-neo", product: "Apple MacBook Neo", category: "Laptops & Tablets", store: "Target", price: 649.99, usual: 699.99, verdict: "ROUTINE", evidence: "Only $50 off, the weakest Apple cut", source: "S1", link: "https://www.target.com/s?searchTerm=MacBook+Neo" },
  { id: "galaxy-s26-ultra", product: "Samsung Galaxy S26 Ultra 256GB", category: "Phones & Wearables", store: "Amazon", price: 949.99, usual: 1399.99, verdict: "STRONG", evidence: "$450 off", source: "S1", link: "https://www.amazon.com/dp/B0G4SX6C1G" },
  { id: "iphone-air", product: "Apple iPhone Air", category: "Phones & Wearables", store: "Best Buy", price: 799.00, usual: 1099.00, verdict: "SOLID", evidence: "$300 off", source: "S1", link: "https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-space-black/JJGCQLRKC2" },
  { id: "watch-s12", product: "Apple Watch Series 12 (GPS, 42mm)", category: "Phones & Wearables", store: "Target", price: 299.99, usual: 399.99, verdict: "SOLID", evidence: "25% off", source: "S1", link: "https://www.target.com/s?searchTerm=Apple+Watch+Series+12" },
  { id: "echo-studio", product: "Amazon Echo Studio", category: "Smart Home", store: "Amazon", price: 159.99, usual: 219.99, verdict: "SOLID", evidence: "27% off", source: "S1", link: "https://www.amazon.com/dp/B0DMQ1QMVV" },
  { id: "echo-time", product: "Amazon Echo Time", category: "Smart Home", store: "Amazon", price: 99.99, usual: 199.99, verdict: "STRONG", evidence: "Half price", source: "S1", link: "https://www.amazon.com/dp/B0FRPDXJYC" },
  { id: "fire-stick-4k", product: "Amazon Fire TV Stick 4K", category: "Smart Home", store: "Amazon", price: 19.99, usual: 59.99, verdict: "STRONG", evidence: "67% off", source: "S1", link: "https://www.amazon.com/dp/B0G4XRP464" },
  { id: "shark-vacuum", product: "Shark PowerDetect Speed Cordless Stick Vacuum (IA1121)", category: "Home & Toys", store: "Best Buy", price: 199.99, usual: 499.99, verdict: "STRONG", evidence: "$300 off", source: "S2", link: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed" },
  { id: "lego-pokeball", product: "LEGO Pokemon Iconic Trainer Moments Poke Ball (2,386 pcs)", category: "Home & Toys", store: "Amazon", price: 225.00, usual: 300.00, verdict: "SOLID", evidence: "25% off", source: "S2", link: "https://www.amazon.com/s?k=LEGO+Pokemon+Poke+Ball" },
  { id: "kindle-paperwhite", product: "Amazon Kindle Paperwhite", category: "Home & Toys", store: "Target", price: 129.99, usual: 199.99, verdict: "STRONG", evidence: "$70 off", source: "S3", link: "https://www.target.com/s?searchTerm=Kindle+Paperwhite" },
];
export const CATEGORIES = ["TV", "Audio", "Gaming", "Laptops & Tablets", "Phones & Wearables", "Smart Home", "Home & Toys"];
export const STORES = ["Amazon", "Best Buy", "Walmart", "Target"];
export function discountOf(d) { return Math.round((1 - d.price / d.usual) * 100); }
export function savedOf(d) { return +(d.usual - d.price).toFixed(2); }
export function money(n) { return "$" + n.toFixed(2); }
export function verdictRank(v) { return { "NEW LOW": 0, "STRONG": 1, "SOLID": 2, "ROUTINE": 3 }[v] ?? 4; }
