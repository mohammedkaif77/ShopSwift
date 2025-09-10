import React from "react";
import ProductCard from "./ProductCard";

// Paste your 50+ products here:
const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    description: "Apple's latest flagship smartphone.",
    price: "₹129,900",
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-model-unselect-gallery-1-202309?wid=5120&hei=2880&fmt=jpeg&qlt=80&.v=1692923778669",
    category: "Electronics"
  },
  // ...add all your other products here...
 

  // Add more products as needed
  {
    id: 2,
    name: "Samsung Galaxy S23",
    description: "Latest Samsung smartphone with advanced features.",
    price: "₹84,999",
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/sm-s911bzgdinu/gallery/in-galaxy-s23-234688-sm-s911bzgdinu-530204626?$720_576_PNG$",
    category: "Electronics"
  },

  {    id: 3,
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise-canceling headphones.",
    price: "₹34,990", 
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {  id: 4, 
    name: "Dell XPS 13",
    description: "Premium ultrabook with stunning display.",
    price: "₹1,29,990",
    image: "https://i.dell.com/sites/csimages/Video_Imagery/all/xps-13-9315-laptop.png",
    category: "Electronics"
  },
  {
    id: 5,
    name: "MacBook Air M2",
    description: "Apple's lightweight laptop with M2 chip.",
    price: "₹1,19,900",
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mb-air-m2-select-gallery-202207?wid=5120&hei=2880&fmt=jpeg&qlt=80&.v=1657023600000",
    category: "Electronics"
  },
  {
    id: 6,
    name: "Canon EOS R6",
    description: "Full-frame mirrorless camera with advanced features.",
    price: "₹1,39,990",
    image: "https://www.canon.co.in/images/canon-eos-r6-hero.jpg",
    category: "Electronics"
  },
  {
    id: 7,
    name: "Bose QuietComfort 45",
    description: "Premium noise-canceling headphones.",
    price: "₹32,500",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 8,
    name: "Apple Watch Series 8",
    description: "Smartwatch with health and fitness tracking.",
    price: "₹41,900",
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MY4H3?wid=5120&hei=2880&fmt=jpeg&qlt=80&.v=1662033600000",
    category: "Electronics"
  },
  {
    id: 9,
    name: "Samsung Galaxy Tab S8",
    description: "Premium Android tablet with S Pen support.",
    price: "₹69,999",
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/sm-x700nzkainu/gallery/in-galaxy-tab-s8-256gb-wi-fi-sm-x700nzkainu-530204626?$720_576_PNG$",
    category: "Electronics"
  },
  {
    id: 10,
    name: "LG OLED TV C1",
    description: "55-inch OLED TV with stunning picture quality.",
    price: "₹1,49,990",
    image: "https://www.lg.com/in/images/tvs/md07500001/gallery/desktop-01.jpg",
    category: "Electronics"
  },
  {
    id: 11,
    name: "Sony PlayStation 5",
    description: "Next-gen gaming console with exclusive games.",
    price: "₹49,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 12,
    name: "Microsoft Surface Pro 8",
    description: "2-in-1 laptop with detachable keyboard.",
    price: "₹1,09,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 13,
    name: "Google Pixel 6a",
    description: "Affordable smartphone with Google's software.",
    price: "₹43,999",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 14,
    name: "OnePlus Nord CE 2",
    description: "Mid-range smartphone with great performance.",
    price: "₹27,999",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 15,
    name: "Xiaomi Mi Band 6",
    description: "Affordable fitness tracker with AMOLED display.",
    price: "₹2,499",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 16,
    name: "Apple AirPods Pro",
    description: "Premium wireless earbuds with noise cancellation.",
    price: "₹24,900",
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MWP22?wid=5120&hei=2880&fmt=jpeg&qlt=80&.v=1662033600000",
    category: "Electronics" 
  },
  {
    id: 17,
    name: "Samsung Galaxy Buds Pro",
    description: "Premium wireless earbuds with active noise cancellation.",
    price: "₹15,990",
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/sm-r190nzkainu/gallery/in-galaxy-buds-pro-sm-r190nzkainu-530204626?$720_576_PNG$",
    category: "Electronics"
  },
  { id: 18,
    name: "Fitbit Charge 5",    
    description: "Advanced fitness tracker with built-in GPS.",
    price: "₹14,999",
    image: "https://th.bing.com/th?id=OPAC.vOQE9pwAkwu%2fOg474C474&w=592&h=550&o=5&dpr=1.3&pid=21.1",
    category: "Electronics"
  },
  {
    id: 19,
    name: "Amazon Echo Dot (4th Gen)",
    description: "Smart speaker with Alexa voice assistant.",
    price: "₹4,499",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 20,
    name: "Google Nest Hub",
    description: "Smart display with Google Assistant.",
    price: "₹7,999",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 21,
    name: "Apple iPad Air (5th Gen)",
    description: "Powerful tablet with M1 chip.",
    price: "₹54,900",
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-air-5th-gen-select-gallery-202203?wid=5120&hei=2880&fmt=jpeg&qlt=80&.v=1646140800000",
    category: "Electronics"
  },
  {
    id: 22,
    name: "Samsung Galaxy Watch 4",
    description: "Smartwatch with health and fitness tracking.",
    price: "₹26,999",
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/sm-r860nzkainu/gallery/in-galaxy-watch4-sm-r860nzkainu-530204626?$720_576_PNG$",
    category: "Electronics"
  },
  {
    id: 23,
    name: "HP Spectre x360",
    description: "Premium convertible laptop with stunning design.",
    price: "₹1,39,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 24,
    name: "Lenovo ThinkPad X1 Carbon",
    description: "Business laptop with exceptional build quality.",
    price: "₹1,49,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics" 
  },
  {
    id: 25,
    name: "Asus ROG Zephyrus G14",
    description: "Gaming laptop with powerful performance.",
    price: "₹1,29,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 26,
    name: "Dell Inspiron 15",
    description: "Affordable laptop for everyday use.",
    price: "₹54,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 27,
    name: "Acer Aspire 5",
    description: "Budget-friendly laptop with good performance.",
    price: "₹39,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 28,
    name: "Microsoft Xbox Series X",
    description: "Next-gen gaming console with powerful hardware.",
    price: "₹49,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 29,
    name: "Nintendo Switch OLED",
    description: "Hybrid gaming console with vibrant OLED display.",
    price: "₹34,999",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 30,
    name: "Apple Mac Mini M1",
    description: "Compact desktop computer with M1 chip.",
    price: "₹69,900",
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mac-mini-m1-select-gallery-202011?wid=5120&hei=2880&fmt=jpeg&qlt=80&.v=1604390400000",
    category: "Electronics"
  },
  {
    id: 31,
    name: "Samsung Galaxy A53",
    description: "Mid-range smartphone with great features.",
    price: "₹34,999",
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/sm-a536ezkainu/gallery/in-galaxy-a53-5g-sm-a536ezkainu-530204626?$720_576_PNG$",
    category: "Electronics"
  },
  {
    id: 32,
    name: "Realme GT Master Edition",
    description: "Affordable smartphone with flagship performance.",
    price: "₹27,999",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 33,
    name: "Vivo V21e",
    description: "Stylish smartphone with great camera features.",
    price: "₹24,999",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 34,
    name: "Oppo Reno6 Pro",
    description: "Premium smartphone with sleek design.",
    price: "₹39,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 35,
    name: "Xiaomi Redmi Note 10 Pro",
    description: "Budget-friendly smartphone with AMOLED display.",
    price: "₹18,999",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 36,
    name: "Huawei P50 Pro",
    description: "Flagship smartphone with advanced camera system.",
    price: "₹69,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 37,
    name: "Motorola Edge 20",
    description: "Mid-range smartphone with high refresh rate display.",
    price: "₹29,999",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 38,
    name: "Nokia G50",
    description: "Affordable smartphone with 5G support.",
    price: "₹19,999",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 39,
    name: "Sony Xperia 5 III",
    description: "Premium smartphone with advanced camera features.",
    price: "₹79,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 40,
    name: "LG Velvet",
    description: "Stylish smartphone with unique design.",
    price: "₹36,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 41,
    name: "Apple iPhone SE (2022)",
    description: "Compact smartphone with powerful A15 chip.",
    price: "₹43,900",
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MY4H3?wid=5120&hei=2880&fmt=jpeg&qlt=80&.v=1662033600000",
    category: "Electronics"
  },
  {
    id: 42,
    name: "Samsung Galaxy Z Flip3",
    description: "Foldable smartphone with unique design.",
    price: "₹84,999",
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/sm-f711bzgdinu/gallery/in-galaxy-z-flip3-256gb-sm-f711bzgdinu-530204626?$720_576_PNG$",
    category: "Electronics"   
  },
  {
    id: 43,
    name: "Google Pixel 5a",
    description: "Affordable smartphone with Google's software.",
    price: "₹43,999",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 44,
    name: "OnePlus 9R",
    description: "Mid-range smartphone with great performance.",
    price: "₹39,999",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 45,
    name: "Xiaomi Poco X3 Pro",
    description: "Budget-friendly smartphone with powerful hardware.",
    price: "₹18,999",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 46,
    name: "Huawei MatePad Pro",
    description: "Premium Android tablet with stylus support.",
    price: "₹69,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 47,
    name: "Lenovo Yoga Tab 13",
    description: "Versatile Android tablet with kickstand.",
    price: "₹59,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 48,
    name: "Acer Chromebook Spin 713",
    description: "Convertible Chromebook with great performance.",
    price: "₹69,990",
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"
  },
  {
    id: 49,
    name: "Dell G15 Gaming Laptop",
    description: "Affordable gaming laptop with good performance.",
    price: "₹74,990",                       
    image: "https://m.media-amazon.com/images/I/61b1+8k2J6L._AC_SL1500_.jpg",
    category: "Electronics"   
  },
  {
    id: 50,
    name: "Nike Air Max",
    description: "Stylish and comfortable running shoes.",
    price: "₹12,999",
    image: "https://static.nike.com/a/images/t_default/3f8b1c4c-2d0e-4f5a-9b6d-7f8e1b2c5a3c/air-max-270-mens-shoes.png",
    category: "Footwear"  
  },
  // Add more products as needed
  // Ensure you have at least 50 products for the demo
  {
    id: 51,
    name: "Adidas Ultraboost",
    description: "High-performance running shoes with Boost technology.",
    price: "₹14,999",
    image: "https://assets.adidas.com/images/w_600,f_auto,q_auto,fl_lossy,pg_1/5c0f4b3d6b2e4a7f8c8c9d1e00000000_9366/Ultraboost_21_Shoes_Black_GZ5550_01_standard.jpg",
    category: "Footwear"
  },
  {
    id: 52,
    name: "Puma RS-X",
    description: "Retro-inspired sneakers with bold design.",
    price: "₹9,999",
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa/global/374930/01/mod01/fnd/IND/fmt/png/PNA",
    category: "Footwear"
  },
  {
    id: 53,
    name: "Reebok Classic Leather",
    description: "Timeless sneakers with classic leather upper.",
    price: "₹6,999",
    image: "https://assets.reebok.com/images/w_600,f_auto,q_auto,fl_lossy,pg_1/3c8f4b3d6b2e4a7f8c8c9d1e00000000_9366/Classic_Leather_Shoes_White_FX5570_01_standard.jpg",
    category: "Footwear"
  },
  {
    id: 54,
    name: "New Balance 574",
    description: "Iconic sneakers with retro style and comfort.",
    price: "₹7,499",
    image: "https://nb.scene7.com/is/image/NB/m574v2_nb_02_nb?wid=600&hei=600&fmt=png-alpha&qlt=80&resMode=sharp2&op_usm=1.75,0.3,0.5,0&fit=constrain",
    category: "Footwear"
  },
  {
    id: 55,
    name: "Vans Old Skool",
    description: "Classic skate shoes with signature side stripe.",
    price: "₹4,999",
    image: "https://www.vans.in/on/demandware.static/-/Sites-vans-master-catalog/default/dw5f5b5c1a/images/VN000D3H2W8/VN000D3H2W8_HERO.jpg",
    category: "Footwear"
  },
  {
    id: 56,
    name: "Converse Chuck Taylor All Star",
    description: "Iconic canvas sneakers with timeless design.",
    price: "₹3,999",
    image: "https://www.converse.com/on/demandware.static/-/Sites-converse-master-catalog/default/dw5f5b5c1a/images/165068C/165068C_HERO.jpg",
    category: "Footwear"
  },
  {
    id: 57,
    name: "Hoka One One Bondi 7",
    description: "Maximum cushioning running shoes for comfort.",
    price: "₹15,999",
    image: "https://www.hokaoneone.com/on/demandware.static/-/Sites-hoka-master-catalog/default/dw5f5b5c1a/images/1110510/1110510_HERO.jpg",
    category: "Footwear"
  },
  {
    id: 58,
    name: "Asics Gel-Kayano 28",
    description: "Stability running shoes with Gel cushioning.",
    price: "₹12,499",
    image: "https://www.asics.com/on/demandware.static/-/Sites-asics-master-catalog/default/dw5f5b5c1a/images/1011B004_001/1011B004_001_HERO.jpg",
    category: "Footwear"
  },
  {
    id: 59,
    name: "Saucony Endorphin Pro",
    description: "High-performance racing shoes for speed.",
    price: "₹19,999",
    image: "https://www.saucony.com/on/demandware.static/-/Sites-saucony-master-catalog/default/dw5f5b5c1a/images/S20427-35/S20427-35_HERO.jpg",
    category: "Footwear"
  },
  {
    id: 60,
    name: "Brooks Ghost 14",
    description: "Versatile running shoes with soft cushioning.",
    price: "₹10,499",
    image: "https://www.brooksrunning.com/on/demandware.static/-/Sites-brooks-master-catalog/default/dw5f5b5c1a/images/120349_1D_001/120349_1D_001_HERO.jpg",
    category: "Footwear"
  },


];

const categories = [
  "All",
  "Electronics",
  "Clothing",
  "Kids",
  "Home Appliances",
  "Accessories",
  "Footwear",
  "Books",
  "Beauty",
  "Sports",
  "Toys",
];

const categoryIcons = [
  {
    name: "Electronics",
    image: "https://img.icons8.com/ios-filled/50/electronics.png",
  },
  {
    name: "Clothing",
    image: "https://img.icons8.com/ios-filled/50/clothes.png",
  },
  {
    name: "Kids",
    image: "https://img.icons8.com/ios-filled/50/toy.png",
  },
  {
    name: "Home Appliances",
    image: "https://img.icons8.com/ios-filled/50/home-appliance.png",
  },
  {
    name: "Accessories",
    image: "https://img.icons8.com/ios-filled/50/accessories.png",
  },
  {
    name: "Footwear",
    image: "https://img.icons8.com/ios-filled/50/sneaker.png",
  },
  {
    name: "Books",
    image: "https://img.icons8.com/ios-filled/50/book.png",
  },
  {
    name: "Beauty",
    image: "https://img.icons8.com/ios-filled/50/lipstick.png",
  },
  {
    name: "Sports",
    image: "https://img.icons8.com/ios-filled/50/soccer-ball.png",
  },
  {
    name: "Toys",
    image: "https://img.icons8.com/ios-filled/50/teddy-bear.png",
  },
];

const ProductList = ({ searchTerm }) => {
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="px-4 py-10 bg-gray-50">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-6">
        Our Products
      </h2>

      {/* Category Filter Section */}
      <div className="flex justify-center gap-4 flex-wrap mb-10">
        {categories.map((category) => (
          <button
            key={category}
            className={`px-4 py-2 rounded-full border ${
              selectedCategory === category
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-800 border-gray-300"
            } hover:bg-blue-500 hover:text-white transition`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 container mx-auto">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
