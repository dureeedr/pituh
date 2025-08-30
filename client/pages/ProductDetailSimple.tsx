import { RawImg } from "@/components";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

const productData = {
  "refined-granite-fish": {
    name: "Refined Granite Fish",
    price: "$ 13.23 USD",
    image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3ca24723b22d_m1.png",
    description: "A sophisticated wine with complex mineral notes and a refined finish. This exceptional bottle features granite-like characteristics that enhance its natural flavors. Perfect for special occasions and fine dining experiences.",
    longDescription: "Eaque dolores natus quisquam autem magni neque. Aut repudiandae beatae quos. Accusamus tempora tenetur iste cum. Et eos quod maxime ducimus mollitia rerum et. Animi modi libero suscipit et eos et. This exceptional wine offers a unique tasting experience with layers of complexity that unfold with each sip."
  },
  "pinot-noir-rose": {
    name: "Pinot Noir Rose",
    price: "$ 18.54 USD",
    image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3cba7923b22a_m2.png",
    description: "A delicate and refreshing rose wine with vibrant fruit flavors and elegant acidity. This beautiful pink wine showcases the best qualities of Pinot Noir grapes in a lighter, more accessible style.",
    longDescription: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque suscipit vitae quam quis sagittis. Praesent tempus odio elit, id mollis nunc sodales in. This rose wine delivers exceptional balance between fruitiness and minerality, making it perfect for summer evenings or light cuisine pairings."
  },
  "savignon-blanc": {
    name: "Savignon Blanc",
    price: "$ 32.59 USD",
    image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c1f5b23b227_m3.png",
    description: "A crisp and vibrant white wine with tropical fruit notes and herbaceous undertones. This Sauvignon Blanc offers excellent acidity and a clean, refreshing finish that pairs beautifully with seafood and light dishes.",
    longDescription: "Eaque dolores natus quisquam autem magni neque. Aut repudiandae beatae quos. Accusamus tempora tenetur iste cum. Et eos quod maxime ducimus mollitia rerum et. The wine exhibits classic Sauvignon Blanc characteristics with passion fruit, citrus, and grass notes."
  },
  "cabernet-savignon": {
    name: "Cabernet Savignon",
    price: "$ 49.92 USD",
    image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3bbb23b228_m4.png",
    description: "A full-bodied red wine with rich tannins and deep berry flavors. This Cabernet Sauvignon showcases dark fruit notes complemented by hints of oak and spice, creating a wine perfect for red meat dishes and aged cheeses.",
    longDescription: "Premium Cabernet Savignon with rich, bold flavors and elegant tannins. Perfect for special occasions and fine dining experiences. The wine displays excellent structure with blackcurrant, cedar, and vanilla notes that develop beautifully with proper aging."
  },
  "cabernet-savignon-black": {
    name: "Cabernet Savignon Black",
    price: "$ 22.70 USD",
    image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c654723b22f_m5.png",
    description: "A bold and intense red wine with deep color and concentrated flavors. This special black label Cabernet Sauvignon offers powerful fruit expression with robust tannins and a long, satisfying finish.",
    longDescription: "Dark and mysterious Cabernet Savignon with deep, complex flavors. A limited edition wine with exceptional character. Features intense blackberry and plum notes with subtle hints of chocolate and tobacco leaf."
  },
  "cabernet-savignon-gren": {
    name: "Cabernet Savignon Gren",
    price: "$ 91.28 USD",
    image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3cd1fa23b230_m6.png",
    description: "The finest Cabernet Sauvignon from our premium collection. This exceptional wine represents the pinnacle of winemaking artistry with unparalleled complexity, elegance, and aging potential.",
    longDescription: "The finest Cabernet Savignon from our premium Gren collection. Aged to perfection with exceptional complexity and depth. This wine showcases remarkable concentration with layers of dark fruit, spice, and mineral notes that evolve beautifully in the glass."
  },
  "pinot-noir-rose-red": {
    name: "Pinot Noir Rose Red",
    price: "$ 17.86 USD",
    image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c2b6623b231_m8.png",
    description: "A vibrant and refreshing rose wine with bright red fruit flavors and elegant acidity. This beautiful wine combines the best characteristics of Pinot Noir with a lighter, more approachable style.",
    longDescription: "A vibrant and refreshing Pinot Noir Rose with bright red fruit flavors and elegant acidity. Perfect for summer evenings and light cuisine. The wine displays beautiful salmon-pink color with aromas of strawberry, raspberry, and delicate floral notes."
  }
};

export default function ProductDetailSimple() {
  const { productName } = useParams();
  const product = productData[productName as keyof typeof productData];
  const [quantity, setQuantity] = useState(1);
  const { addItem, openCart } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <a href="/wine" className="text-red-700 hover:text-red-500">
            Back to Wine Collection
          </a>
        </div>
      </div>
    );
  }

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault();
    
    addItem({
      id: `${productName}-750ml`,
      name: product.name,
      price: "FREE",
      image: product.image,
      option: "750ml",
      quantity: quantity
    });
    
    openCart();
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 md:p-8 bg-black/90 backdrop-blur-sm">
        <a href="/" className="z-50">
          <RawImg
            image="https://cdn.prod.website-files.com/5f88225b697f3c2ab623b070/5f88225b697f3c6b2f23b0a9_logow.svg"
            css={{ width: "100px", cursor: "pointer" }}
            alt="Barrique Logo"
          />
        </a>
        
        <div className="flex items-center space-x-6">
          <a href="/wine" className="text-white hover:text-red-700 transition-colors">
            Wine Collection
          </a>
          <a href="/" className="text-white hover:text-red-700 transition-colors">
            Home
          </a>
        </div>
      </header>

      {/* Main Content */}
      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Product Details - LEFT SIDE */}
            <div className="space-y-8">
              <div>
                <div className="bg-red-700/20 border border-red-700 rounded px-4 py-2 mb-6 inline-block">
                  <span className="text-red-700 text-sm uppercase tracking-wider font-medium">
                    Free Tasting Bottle
                  </span>
                </div>
                <h1 className="text-3xl lg:text-4xl font-light uppercase tracking-wider text-white mb-4">
                  {product.name}
                </h1>
                <div className="text-3xl lg:text-4xl text-red-700 font-medium uppercase">
                  FREE
                </div>
              </div>

              <div className="border-t border-gray-600 pt-8">
                <h3 className="text-lg font-medium text-white mb-4 uppercase tracking-wider">
                  Description
                </h3>
                <div className="bg-red-700/10 border border-red-700/30 rounded-lg p-6 mb-6">
                  <p className="text-red-700 text-sm uppercase tracking-wider mb-2">Complimentary Tasting Experience</p>
                  <p className="text-white leading-relaxed">
                    This is a specially selected test bottle from our premium collection,
                    offered absolutely free to introduce you to exceptional wine quality.
                    Experience true luxury with no commitment required.
                  </p>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  {product.description}
                </p>
                <p className="text-gray-400 text-base leading-relaxed">
                  {product.longDescription}
                </p>
              </div>

              <div className="border-t border-gray-600 pt-8">
                <h3 className="text-lg font-medium text-white mb-4 uppercase tracking-wider">
                  Product Details
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Volume:</span>
                    <span className="text-white">750ml</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Type:</span>
                    <span className="text-white">Wine</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Origin:</span>
                    <span className="text-white">Premium Collection</span>
                  </div>
                </div>
              </div>

              {/* Add to Cart Form */}
              <div className="border-t border-gray-600 pt-8">
                <form onSubmit={handleAddToCart} className="space-y-6">
                  <div>
                    <label className="block text-white text-sm font-medium mb-2 uppercase tracking-wider">
                      Quantity:
                    </label>
                    <div className="flex items-center space-x-4">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 rounded-full border border-gray-600 text-white hover:bg-gray-700 transition-colors flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="text-white text-lg font-medium w-8 text-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 rounded-full border border-gray-600 text-white hover:bg-gray-700 transition-colors flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-700 hover:bg-red-800 text-white font-medium py-4 px-8 uppercase tracking-wider transition-colors duration-300 rounded"
                  >
                    Get Free Tasting Bottle
                  </button>
                </form>
              </div>
            </div>

            {/* Product Image - RIGHT SIDE */}
            <div className="flex items-center justify-center">
              <div className="w-full max-w-md">
                <RawImg
                  image={product.image}
                  css={{ 
                    width: "100%", 
                    height: "auto",
                    objectFit: "contain"
                  }}
                  alt={product.name}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-400 text-sm">
                Premium Wine Collection
              </p>
            </div>
            <div className="flex space-x-6">
              <a href="/" className="text-gray-400 hover:text-white transition-colors text-sm">
                Home
              </a>
              <a href="/wine" className="text-gray-400 hover:text-white transition-colors text-sm">
                Wine Collection
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
