import React from "react";
import Image from "next/image";

const products = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
    title: "Artisan Elegance",
    description: "Discover exquisite, handcrafted pottery that brings timeless beauty to your home.",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400",
    title: "Woven with Love",
    description: "Adorn your space with vibrant, handmade textiles—each piece tells a unique story.",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400",
    title: "Nature's Touch",
    description: "Eco-friendly bamboo and jute creations, crafted sustainably for modern living.",
  },
];

const FeaturedProduct = () => {
  return (
    <div className="mt-14">
      <div className="flex flex-col items-center">
        <p className="text-3xl font-medium">Featured Products</p>
        <div className="w-28 h-0.5 bg-orange-600 mt-2"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-14 mt-12 md:px-14 px-4">
        {products.map((product) => (
          <div key={product.id} className="flex flex-col items-center text-center">
            <div className="relative w-full h-64 rounded-lg overflow-hidden mb-4">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover"
              />
            </div>
            <h3 className="text-xl font-medium mb-2">{product.title}</h3>
            <p className="text-gray-600 text-sm">{product.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProduct;

