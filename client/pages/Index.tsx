import { RawImg } from "@/components";
import { useCart } from "@/context/CartContext";

export default function Index() {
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
      <div className="min-h-full bg-white">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 md:p-8 bg-black/80 backdrop-blur-sm">
          <a href="#" className="z-50">
            <RawImg
              image="https://cdn.prod.website-files.com/5f88225b697f3c2ab623b070/5f88225b697f3c6b2f23b0a9_logow.svg"
              css={{ width: "80px", cursor: "pointer" }}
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
            <a href="#" className="flex items-center justify-center w-16 h-16 rounded-full border border-white/20 text-white">
              <RawImg
                image="https://cdn.prod.website-files.com/5f88225b697f3c2ab623b070/5f88225b697f3cd61723b14e_5f511047bd85af4421e483d4_bag.svg"
                css={{ width: "20px" }}
                alt="Cart"
              />
              <span className="ml-1 text-sm font-medium">1</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex flex-col justify-center items-center cursor-pointer">
            <div className="w-6 h-0.5 bg-white mb-1"></div>
            <div className="w-6 h-0.5 bg-white mb-1"></div>
            <div className="w-6 h-0.5 bg-white"></div>
          </div>
        </header>

        <main className="bg-black">
          {/* Hero Section */}
          <div className="relative h-screen">
            <div className="h-full bg-white text-center">
              <div className="relative h-full">
                <div 
                  className="flex flex-col items-center justify-center h-full text-center px-4 md:px-20 py-32 md:py-40"
                  style={{
                    backgroundImage: 'url("https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3cdd1a23b24f_wine.jpg")',
                    backgroundPosition: "center 45%",
                    backgroundSize: "cover"
                  }}
                >
                  <div className="text-gray-400 uppercase text-sm md:text-lg font-light tracking-wide mb-4 md:mb-5">
                    Wine
                  </div>
                  <h1 className="text-white text-center uppercase text-4xl md:text-7xl leading-tight font-light mb-4 md:mb-5">
                    <span>Lose yourself and</span>
                    <br />
                    <span>the wine will find you</span>
                  </h1>
                  <a
                    href="/wine"
                    className="border border-gray-600 text-white text-center uppercase px-8 md:px-10 py-4 md:py-5 text-sm tracking-wide hover:bg-white hover:text-black transition-colors duration-400"
                  >
                    view more
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Free Tasting Concept Section */}
          <div className="bg-black py-20 md:py-32 relative z-10">
            <div className="max-w-6xl mx-auto px-4 md:px-8">
              <div className="text-center mb-16">
                <div className="text-red-700 uppercase text-sm tracking-wider mb-4">
                  Complimentary Tasting Experience
                </div>
                <h2 className="text-white text-4xl md:text-6xl font-light uppercase leading-tight mb-6">
                  Try One Bottle
                  <br />
                  Absolutely Free
                </h2>
                <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                  Experience true luxury with our complimentary wine tasting program.
                  Discover exceptional wines with no commitment - these are specially selected
                  test bottles designed for you to explore our premium collection.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full border-2 border-red-700 flex items-center justify-center mx-auto mb-6">
                    <span className="text-red-700 text-2xl font-light">1</span>
                  </div>
                  <h3 className="text-white text-xl uppercase tracking-wider mb-4">Choose Your Bottle</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Browse our curated selection of premium wines and select the bottle
                    that speaks to your taste preferences.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 rounded-full border-2 border-red-700 flex items-center justify-center mx-auto mb-6">
                    <span className="text-red-700 text-2xl font-light">2</span>
                  </div>
                  <h3 className="text-white text-xl uppercase tracking-wider mb-4">Add to Cart</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Add your selected test bottle to your cart. No payment required -
                    this is our gift to introduce you to exceptional wine.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 rounded-full border-2 border-red-700 flex items-center justify-center mx-auto mb-6">
                    <span className="text-red-700 text-2xl font-light">3</span>
                  </div>
                  <h3 className="text-white text-xl uppercase tracking-wider mb-4">Complete Order</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Provide your delivery details and we will send your complimentary
                    tasting bottle directly to your door.
                  </p>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-red-700/10 border border-red-700/30 rounded-lg p-8 mb-8 max-w-4xl mx-auto">
                  <p className="text-red-700 uppercase text-sm tracking-wider mb-3">
                    Exclusive Tasting Program
                  </p>
                  <p className="text-white text-lg leading-relaxed">
                    These are specially curated test bottles from our premium collection,
                    designed to introduce discerning wine enthusiasts to the exceptional
                    quality and craftsmanship that defines our vineyard. Each bottle
                    represents our commitment to excellence and your journey into luxury wine tasting.
                  </p>
                </div>

                <a
                  href="/wine"
                  className="inline-block bg-red-700 hover:bg-red-800 text-white px-12 py-4 uppercase tracking-wider font-medium transition-colors duration-300"
                >
                  Start Your Free Tasting
                </a>
              </div>
            </div>
          </div>

          {/* Products Section */}
          <div className="bg-black flex flex-col justify-center items-center relative z-10 py-20 md:py-32">
            <div className="relative w-full">
              <div className="flex justify-center relative">
                <div className="flex flex-col md:flex-row justify-center">
                  <a className="relative px-4 md:px-8 py-2 md:py-4 text-center cursor-pointer">
                    <div className="text-white uppercase tracking-widest text-lg md:text-2xl font-light">
                      wine
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-white w-full"></div>
                  </a>
                  <a className="relative px-4 md:px-8 py-2 md:py-4 text-center cursor-pointer">
                    <div className="text-white uppercase tracking-widest text-lg md:text-2xl font-light">
                      tasting
                    </div>
                    <div className="absolute bottom-0 left-0 w-0 h-px bg-white"></div>
                  </a>
                </div>
              </div>

              <div className="overflow-hidden relative">
                <div className="pt-16 md:pt-25 relative">
                  <div className="flex justify-center w-full max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-16 lg:gap-20 max-w-6xl w-full">
                      {[
                        {
                          name: "Refined Granite Fish",
                          image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3ca24723b22d_m1.png"
                        },
                        {
                          name: "Pinot Noir Rose",
                          image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3cba7923b22a_m2.png"
                        },
                        {
                          name: "Savignon Blanc",
                          image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c1f5b23b227_m3.png"
                        },
                        {
                          name: "Cabernet Savignon",
                          image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3bbb23b228_m4.png"
                        },
                        {
                          name: "Cabernet Savignon Black",
                          image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c654723b22f_m5.png"
                        },
                        {
                          name: "Cabernet Savignon Gren",
                          image: "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3cd1fa23b230_m6.png"
                        }
                      ].map((product, index) => (
                        <div key={index} className="relative">
                          <div className="flex flex-col items-center h-96 md:h-[500px] justify-start relative w-full cursor-pointer">
                            <a href={`/product/${product.name.toLowerCase().replace(/\s+/g, '-')}`}>
                              <RawImg
                                image={product.image}
                                css={{
                                  height: "90%",
                                  objectFit: "cover",
                                  cursor: "pointer",
                                  margin: "auto 9px auto 0"
                                }}
                                alt={product.name}
                              />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-center w-full max-w-7xl mx-auto px-4">
                    <div>
                      <a
                        href="/wine"
                        className="border border-gray-600 text-white text-center uppercase px-8 md:px-10 py-4 md:py-5 text-sm tracking-wide hover:bg-white hover:text-black transition-colors duration-400 relative block mt-16 md:mt-25 mx-auto"
                      >
                        View More
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-gray-400 mb-5 uppercase text-lg tracking-wide">
              Best sellers
            </div>
          </div>

          {/* Video Background Section */}
          <div className="h-screen md:h-[1044px] overflow-hidden relative">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              src="https://cdn.builder.io/o/assets%2F4a82adcf45c742b3b60e11856af24493%2F8ddc360f3d544700986433f2151278ec?alt=media&token=0d6dd577-e3c1-43e4-ad30-2fdb53152e22&apiKey=4a82adcf45c742b3b60e11856af24493"
            />
            <div className="absolute bottom-0 left-0 right-0 top-0 z-3 bg-black/40"></div>
          </div>

          {/* About/Shop/News Section */}
          <div className="bg-black/95 flex flex-col items-center relative z-2 py-20 md:py-32">
            <a href="/about" className="flex items-center justify-center relative mb-8">
              <h1 className="text-gray-600 relative text-center uppercase z-2 text-6xl md:text-9xl lg:text-[192px] leading-tight font-light cursor-pointer">
                About Us
              </h1>
            </a>
            
            <div className="flex justify-center">
              <h1 className="text-white relative text-center uppercase z-2 text-8xl md:text-[150px] lg:text-[282px] leading-tight font-light">
                Shop
              </h1>
            </div>
            
            <a href="/news" className="flex items-center justify-center relative mt-8">
              <h1 className="text-gray-600 relative text-center uppercase z-2 text-6xl md:text-9xl lg:text-[192px] leading-tight font-light cursor-pointer">
                News
              </h1>
            </a>
          </div>

          {/* Newsletter Section */}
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
                  {[
                    { name: "about", href: "/about" },
                    { name: "news", href: "/news" },
                    { name: "shop", href: "/wine" },
                    { name: "faq", href: "#" },
                    { name: "contact", href: "#" }
                  ].map((link) => (
                    <a key={link.name} href={link.href} className="inline-block mr-4 md:mr-8">
                      <p className="text-white uppercase transition-colors duration-400 text-sm md:text-base font-light">
                        {link.name}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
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
        </main>

      </div>
    </div>
  );
}
