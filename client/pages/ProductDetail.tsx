import { RawImg, CustomCode } from "@/components";
import { useParams } from "react-router-dom";

const productData = {
  "refined-granite-fish": {
    name: "Refined Granite Fish",
    price: "$ 13.23 USD",
    images: [
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3ca24723b22d_m1.png",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3ed223b234_m3p.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3f6e23b23e_p2.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3d1d23b241_p3.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3e0a23b244_p4.jpg"
    ],
    description: "Eaque dolores natus quisquam autem magni neque. Aut repudiandae beatae quos. Accusamus tempora tenetur iste cum. Et eos quod maxime ducimus mollitia rerum et. Animi modi libero suscipit et eos et."
  },
  "pinot-noir-rose": {
    name: "Pinot Noir Rose",
    price: "$ 18.54 USD",
    images: [
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3cba7923b22a_m2.png",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3ed223b234_m3p.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3f6e23b23e_p2.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3d1d23b241_p3.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3e0a23b244_p4.jpg"
    ],
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque suscipit vitae quam quis sagittis. Praesent tempus odio elit, id mollis nunc sodales in."
  },
  "savignon-blanc": {
    name: "Savignon Blanc",
    price: "$ 32.59 USD",
    images: [
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c1f5b23b227_m3.png",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3ed223b234_m3p.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3f6e23b23e_p2.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3d1d23b241_p3.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3e0a23b244_p4.jpg"
    ],
    description: "Eaque dolores natus quisquam autem magni neque. Aut repudiandae beatae quos. Accusamus tempora tenetur iste cum. Et eos quod maxime ducimus mollitia rerum et. Animi modi libero suscipit et eos et. Quas nihil deserunt voluptas et ipsum dolores quis."
  },
  "cabernet-savignon": {
    name: "Cabernet Savignon",
    price: "$ 49.92 USD", 
    images: [
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3bbb23b228_m4.png",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3ed223b234_m3p.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3f6e23b23e_p2.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3d1d23b241_p3.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3e0a23b244_p4.jpg"
    ],
    description: "Premium Cabernet Savignon with rich, bold flavors and elegant tannins. Perfect for special occasions and fine dining experiences."
  },
  "cabernet-savignon-black": {
    name: "Cabernet Savignon Black",
    price: "$ 22.70 USD",
    images: [
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c654723b22f_m5.png",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3ed223b234_m3p.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3f6e23b23e_p2.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3d1d23b241_p3.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3e0a23b244_p4.jpg"
    ],
    description: "Dark and mysterious Cabernet Savignon with deep, complex flavors. A limited edition wine with exceptional character."
  },
  "cabernet-savignon-gren": {
    name: "Cabernet Savignon Gren",
    price: "$ 91.28 USD",
    images: [
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3cd1fa23b230_m6.png",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3ed223b234_m3p.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3f6e23b23e_p2.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3d1d23b241_p3.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3e0a23b244_p4.jpg"
    ],
    description: "The finest Cabernet Savignon from our premium Gren collection. Aged to perfection with exceptional complexity and depth."
  },
  "pinot-noir-rose-red": {
    name: "Pinot Noir Rose Red",
    price: "$ 17.86 USD",
    images: [
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c2b6623b231_m8.png",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3ed223b234_m3p.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3f6e23b23e_p2.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3d1d23b241_p3.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3e0a23b244_p4.jpg"
    ],
    description: "A vibrant and refreshing Pinot Noir Rose with bright red fruit flavors and elegant acidity. Perfect for summer evenings."
  }
};

export default function ProductDetail() {
  const { productName } = useParams();
  const product = productData[productName as keyof typeof productData];

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <title className="hidden">
        Barrique - Webflow Ecommerce Template
      </title>
      
      <div className="min-h-full bg-white">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 md:p-8">
          <a href="/" className="z-50">
            <RawImg
              image="https://cdn.prod.website-files.com/5f88225b697f3c2ab623b070/5f88225b697f3c6b2f23b0a9_logow.svg"
              css={{ width: "100px", cursor: "none", display: "inline-block", maxWidth: "100%" }}
              alt="Logo"
            />
          </a>
          
          <form className="hidden md:flex items-center justify-end w-64 ml-auto mr-4">
            <input
              type="search"
              placeholder="Search…"
              className="w-0 opacity-0 transition-all duration-300 focus:w-full focus:opacity-100 text-white bg-transparent border-b border-red-700 px-2 py-1 outline-none"
            />
            <RawImg
              image="https://cdn.prod.website-files.com/5f88225b697f3c2ab623b070/5f88225b697f3c941123b14a_search.svg"
              css={{ width: "20px", cursor: "pointer" }}
              alt="Search"
            />
          </form>

          <div className="relative z-50">
            <a href="#" className="flex items-center justify-center w-16 h-16 rounded-full text-white">
              <RawImg
                image="https://cdn.prod.website-files.com/5f88225b697f3c2ab623b070/5f88225b697f3cd61723b14e_5f511047bd85af4421e483d4_bag.svg"
                css={{ width: "20px" }}
                alt="Cart"
              />
              <span className="ml-1 text-sm font-medium">1</span>
            </a>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden flex flex-col justify-center items-center cursor-pointer">
            <div className="w-4 h-0.5 bg-white mb-1"></div>
            <div className="w-6 h-0.5 bg-white mb-1"></div>
            <div className="w-4 h-0.5 bg-white"></div>
          </div>
        </header>

        <div className="bg-black">
          <div className="flex items-center pt-20 md:pt-24 relative">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-16 max-w-6xl w-full mx-auto px-4">
              
              {/* Product Images Column */}
              <div className="lg:col-span-1 flex flex-col items-center self-stretch h-full pb-80">
                {product.images.map((image, index) => (
                  <RawImg
                    key={index}
                    image={image}
                    css={{ 
                      maxWidth: "100%", 
                      marginTop: index > 0 ? "40px" : "0",
                      width: "100%"
                    }}
                    alt={`${product.name} ${index + 1}`}
                  />
                ))}
                
                {/* Image Navigation Dots */}
                <div className="sticky bottom-12 left-10 mt-auto -mt-1/2 transition-opacity duration-200">
                  <div className="grid grid-cols-1 gap-4 h-25 w-20">
                    {product.images.map((_, index) => (
                      <a
                        key={index}
                        href={`#Image-${index + 1}`}
                        className="self-center bg-gray-300 rounded-full h-1 w-1 justify-self-center max-w-full"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Product Details Column */}
              <div className="lg:col-span-2 self-start pr-0 lg:pr-15 sticky top-2">
                <div className="border-b border-gray-600 mb-6 pb-6">
                  <h1 className="text-white text-xl md:text-2xl font-light leading-tight mb-2 uppercase">
                    {product.name}
                  </h1>
                  <div className="text-red-700 mt-2 uppercase text-lg">
                    {product.price}
                  </div>
                </div>

                <div className="mb-6 pb-6">
                  <p className="text-white text-lg font-light leading-relaxed mb-10">
                    {product.description}
                  </p>
                  <p className="text-white text-lg font-light leading-relaxed mb-10">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque suscipit vitae quam quis sagittis. Praesent tempus odio elit, id mollis nunc sodales in. Sed nec felis vel leo accumsan laoreet. Ut a nibh iaculis, sollicitudin magna vitae, sagittis est. Nullam a justo sit amet neque elementum vulputate. Vestibulum a dui eros.
                  </p>
                  
                  <div>
                    <form className="mb-4">
                      <div role="group">
                        <div role="group">
                          <label className="text-white cursor-default text-sm leading-7 mb-0 uppercase">
                            Option:
                          </label>
                          <select 
                            required 
                            className="flex items-center bg-black border-b border-gray-600 text-white cursor-default text-sm mb-5 py-2 px-3 text-left whitespace-nowrap w-35"
                          >
                            <option value="" selected>Select Option</option>
                            <option value="1d67352cac15007dc3e9e3af31006fed">0.75 l</option>
                            <option value="a496040e5efeb537496382ad5c46d1bd">1.5 l</option>
                          </select>
                        </div>
                      </div>
                      
                      <label className="text-white cursor-default text-sm leading-7 mb-0 uppercase">
                        Quantity:
                      </label>
                      <input 
                        type="number" 
                        pattern="^[0-9]+$" 
                        inputMode="numeric" 
                        name="commerce-add-to-cart-quantity-input" 
                        min="1" 
                        defaultValue="1"
                        className="bg-black border-b border-gray-600 text-white cursor-text text-sm mb-5 py-2 px-3 text-center w-35"
                      />
                      
                      <input 
                        type="submit" 
                        value="Add to Cart"
                        className="flex items-center justify-center border border-gray-600 text-white cursor-pointer text-sm leading-4 mt-2 py-5 px-4 text-left uppercase transition-colors duration-400 hover:bg-white hover:text-black w-full"
                      />
                      
                      <a 
                        href="/checkout"
                        className="hidden flex items-center justify-center border border-gray-600 text-white cursor-pointer text-sm leading-4 mt-2 py-5 px-4 text-left uppercase transition-colors duration-400 hover:bg-white hover:text-black w-full"
                      >
                        Buy now
                      </a>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products Section */}
          <div className="flex flex-col justify-center items-stretch overflow-hidden pt-55">
            <h1 className="text-white text-3xl md:text-4xl leading-tight mb-15 mt-5 text-center">
              YOU MIGHT ALSO BE INTERESTED IN
            </h1>
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-16 lg:gap-20 max-w-5xl w-full mx-auto px-4">
                {Object.entries(productData)
                  .filter(([key]) => key !== productName)
                  .slice(0, 3)
                  .map(([key, relatedProduct]) => (
                    <div key={key} className="relative">
                      <div className="flex flex-col items-center h-[600px] justify-start relative w-full cursor-pointer">
                        <a href={`/product/${key}`} className="flex flex-col items-center h-full justify-center absolute w-full pt-5">
                          <div className="text-white tracking-wider mt-auto font-bold text-xl">
                            {relatedProduct.name}
                          </div>
                          <div className="text-red-700 mt-2 uppercase text-lg">
                            {relatedProduct.price}
                          </div>
                          <div className="flex items-center justify-center w-30 h-30 rounded-full bg-red-700/60 opacity-0 absolute transform scale-20 transition-all duration-300 hover:opacity-100 hover:scale-100">
                            <div className="text-white uppercase text-xl">
                              Buy
                            </div>
                          </div>
                        </a>
                        <RawImg
                          image={relatedProduct.images[0]}
                          css={{ 
                            height: "90%", 
                            objectFit: "cover", 
                            cursor: "pointer",
                            margin: "auto 9px auto 0"
                          }}
                          alt={relatedProduct.name}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Footer Section */}
          <div className="bg-black border-gray-600 flex flex-col justify-around relative z-2 px-4 md:px-25 pb-15">
            <div className="bg-black flex flex-col items-center justify-center pt-32 md:pt-52">
              <div className="max-w-3xl w-full px-4 md:px-18 py-20 md:py-32">
                <form className="flex flex-col">
                  <div className="flex flex-col md:flex-row items-start border-b border-gray-600">
                    <div className="flex-grow w-full">
                      <h3 className="text-white tracking-wider mb-14 uppercase text-3xl md:text-6xl leading-tight font-light">
                        <span>Subscribe to</span>
                        <br />
                        <span>the newsletter</span>
                      </h3>
                      <input
                        type="email"
                        placeholder="Your Email"
                        required
                        className="flex-grow w-full h-10 bg-transparent text-white border-0 outline-none px-0 py-2"
                      />
                    </div>
                    <input
                      type="submit"
                      value="﹥"
                      className="w-25 h-25 rounded-full border border-white text-white text-5xl cursor-pointer bg-transparent mt-4 md:mt-0 md:mb-auto"
                    />
                  </div>
                  <label className="cursor-default font-bold pl-5 mt-5 mb-1">
                    <div className="float-left w-4 h-4 rounded-full border border-gray-300 mt-1 -ml-5"></div>
                    <input
                      type="checkbox"
                      className="opacity-0 absolute -z-1"
                    />
                    <span className="text-gray-400 text-xs tracking-wider cursor-pointer">
                      I accept the site's Privacy Policy
                    </span>
                  </label>
                </form>
              </div>

              <div className="flex items-center justify-between mt-auto w-full px-4 md:px-25">
                <div className="justify-between py-10 flex flex-wrap gap-4">
                  {["about", "news", "shop", "faq", "contact"].map((link) => (
                    <a key={link} href="#" className="inline-block mr-4 md:mr-8">
                      <p className="text-white uppercase transition-colors duration-400 text-sm md:text-base font-light">
                        {link}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 justify-items-start ml-4 md:ml-10">
              <div className="md:justify-self-start">
                <div className="text-gray-600">
                  <strong className="text-xs font-bold">
                    ©COPYRIGHT 2020 - UDESLY.COM
                  </strong>
                </div>
              </div>
              <div className="flex items-center md:justify-self-end md:ml-auto">
                <p className="text-gray-400 uppercase mr-4 md:mr-10 text-xs font-light">
                  <span>Powered by </span>
                  <a href="#" className="text-red-700 uppercase font-black">
                    Webflow
                  </a>
                </p>
                <p className="text-gray-400 uppercase text-xs font-light">
                  <span>Created by </span>
                  <a href="#" className="text-red-700 uppercase font-black">
                    Eclipse
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
