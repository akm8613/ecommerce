import headphonesImg from "../assets/product-headphones.jpg";
import watchImg from "../assets/product-watch.jpg";
import sneakersImg from "../assets/product-sneakers.jpg";
import backpackImg from "../assets/product-backpack.jpg";
import sunglassesImg from "../assets/product-sunglasses.jpg";
import walletImg from "../assets/product-wallet.jpg";

const products = [
  {
    id: "1",
    name: "Wireless Headphones",
    price: 199.99,
    image: headphonesImg,
    category: "Electronics",
    description:
      "Premium wireless headphones with active noise cancellation and 30-hour battery life.",
  },
  {
    id: "2",
    name: "Classic Watch",
    price: 299.99,
    image: watchImg,
    category: "Accessories",
    description:
      "Elegant timepiece with genuine leather strap and precision quartz movement.",
  },
  {
    id: "3",
    name: "Sport Sneakers",
    price: 149.99,
    image: sneakersImg,
    category: "Footwear",
    description:
      "Lightweight running shoes with responsive cushioning and breathable mesh upper.",
  },
  {
    id: "4",
    name: "Minimalist Backpack",
    price: 89.99,
    image: backpackImg,
    category: "Bags",
    description:
      "Sleek laptop backpack with water-resistant coating and multiple compartments.",
  },
  {
    id: "5",
    name: "Designer Sunglasses",
    price: 179.99,
    image: sunglassesImg,
    category: "Accessories",
    description:
      "UV400 protection sunglasses with polarized lenses and stylish frames.",
  },
  {
    id: "6",
    name: "Leather Wallet",
    price: 79.99,
    image: walletImg,
    category: "Accessories",
    description:
      "Handcrafted genuine leather wallet with RFID blocking technology.",
  },
];

export default products;
