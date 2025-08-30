import { RawImg, CustomCode } from "@/components";
import { useCart } from "@/context/CartContext";

export default function WineCategory() {
  const { addItem, openCart } = useCart();

  const handleQuickAddToCart = (product: any, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const productId = product.name.toLowerCase().replace(/\s+/g, '-');
    addItem({
      id: productId,
      name: product.name,
      price: "FREE",
      image: product.image,
      quantity: 1
    });

    openCart();
  };
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <title className="hidden">
        Barrique - Webflow Ecommerce Template
      </title>
      
      <div className="min-h-full bg-white">
        <div className="bg-black">
          <div className="flex items-center px-10 md:px-20 pt-32 md:pt-36">
            <h1 className="text-white font-bold text-3xl md:text-4xl leading-tight mb-2 text-center px-10 md:px-20">
              Wine
            </h1>
            <a
              href="/"
              className="fixed bottom-5 left-3 z-10 bg-red-700/80 hover:bg-red-700 text-white px-6 py-3 text-sm font-medium transition-all duration-300 uppercase tracking-wider rounded"
            >
              Back to shop
            </a>
          </div>
          
          {/* Free Tasting Banner */}
          <div className="bg-red-700 text-white py-3 text-center relative z-40">
            <p className="text-sm uppercase tracking-wider">
              Free Tasting Program - Try Any Bottle Absolutely Free - No Payment Required
            </p>
          </div>

          {/* Header */}
          <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 md:p-8" style={{ top: "48px" }}>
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


            {/* Mobile Menu */}
            <div className="md:hidden flex flex-col justify-center items-center cursor-pointer">
              <div className="w-4 h-0.5 bg-white mb-1"></div>
              <div className="w-6 h-0.5 bg-white mb-1"></div>
              <div className="w-4 h-0.5 bg-white"></div>
            </div>
          </header>

          {/* Products Grid */}
          <div className="w-full max-w-6xl mx-auto px-4 py-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-16 lg:gap-20 max-w-5xl w-full mx-auto">
              {[
                {
                  name: "Refined Granite Fish",
                  image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3ca24723b22d_m1.png",
                  href: "/product/refined-granite-fish"
                },
                {
                  name: "Pinot Noir Rose",
                  image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3cba7923b22a_m2.png",
                  href: "/product/pinot-noir-rose"
                },
                {
                  name: "Savignon Blanc",
                  image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c1f5b23b227_m3.png",
                  href: "/product/savignon-blanc"
                },
                {
                  name: "Cabernet Savignon",
                  image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3bbb23b228_m4.png",
                  href: "/product/cabernet-savignon"
                },
                {
                  name: "Cabernet Savignon Black",
                  image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c654723b22f_m5.png",
                  href: "/product/cabernet-savignon-black"
                },
                {
                  name: "Cabernet Savignon Gren",
                  image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3cd1fa23b230_m6.png",
                  href: "/product/cabernet-savignon-gren"
                },
                {
                  name: "Pinot Noir Rose Red",
                  image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c2b6623b231_m8.png",
                  href: "/product/pinot-noir-rose-red"
                }
              ].map((product, index) => (
                <div key={index} className="relative">
                  <div className="flex flex-col items-center h-[600px] justify-start relative w-full cursor-pointer">
                    <a href={product.href} className="flex flex-col items-center h-full justify-center absolute w-full pt-5">
                      <div className="text-white tracking-wider mt-auto font-bold text-xl">
                        {product.name}
                      </div>
                      <div className="text-red-700 mt-2 uppercase text-lg font-bold">
                        FREE
                      </div>
                      <div
                        className="flex items-center justify-center w-30 h-30 rounded-full bg-red-700/60 opacity-0 absolute transform scale-20 transition-all duration-300 hover:opacity-100 hover:scale-100 cursor-pointer"
                        onClick={(e) => handleQuickAddToCart(product, e)}
                      >
                        <div className="text-white uppercase text-xl">
                          Buy
                        </div>
                      </div>
                    </a>
                    <RawImg
                      image={product.image}
                      css={{ 
                        height: "85%", 
                        objectFit: "cover", 
                        cursor: "pointer"
                      }}
                      alt={product.name}
                    />
                  </div>
                </div>
              ))}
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
                      value="���"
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
