import { RawImg } from "@/components";

export default function News() {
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
          <a href="/about" className="text-white hover:text-red-700 transition-colors">
            About
          </a>
          <a href="/" className="text-white hover:text-red-700 transition-colors">
            Home
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <div className="pt-24 pb-16 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-light uppercase tracking-wider mb-8">
            Latest News
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Stay Updated with Barrique Winery News and Industry Insights
          </p>
        </div>
      </div>

      {/* Featured News */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-gradient-to-r from-red-700/20 to-black/50 rounded-lg p-8 mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-red-700 text-sm uppercase tracking-wider">Featured News</span>
                <h2 className="text-3xl font-light mb-6 mt-4">
                  Revolutionary Free Tasting Program Launches Worldwide
                </h2>
                <p className="text-gray-300 leading-relaxed mb-6">
                  Barrique Winery becomes the first premium wine estate to offer completely free wine 
                  tastings worldwide, disrupting traditional wine industry practices and making luxury 
                  wines accessible to everyone. This groundbreaking initiative reflects our commitment 
                  to building genuine relationships with wine enthusiasts.
                </p>
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <span>December 15, 2024</span>
                  <span>•</span>
                  <span>Press Release</span>
                </div>
              </div>
              <div>
                <RawImg
                  image="https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c1f5b23b227_m3.png"
                  css={{ width: "100%", height: "300px", objectFit: "cover" }}
                  alt="Free Tasting Program"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Articles Grid */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-light uppercase tracking-wide mb-16 text-center text-red-700">
            Recent Updates
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Article 1 */}
            <article className="bg-black/50 rounded-lg overflow-hidden">
              <RawImg
                image="https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3cba7923b22a_m2.png"
                css={{ width: "100%", height: "200px", objectFit: "cover" }}
                alt="Harvest 2024"
              />
              <div className="p-6">
                <span className="text-red-700 text-xs uppercase tracking-wider">Harvest News</span>
                <h3 className="text-xl font-medium mt-2 mb-4">
                  Record-Breaking 2024 Harvest Yields Exceptional Quality
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Our 2024 harvest season concluded with unprecedented grape quality, setting new 
                  standards for our premium wine collection. Ideal weather conditions and sustainable 
                  farming practices resulted in perfect grape maturation.
                </p>
                <div className="text-xs text-gray-400">
                  November 28, 2024
                </div>
              </div>
            </article>

            {/* Article 2 */}
            <article className="bg-black/50 rounded-lg overflow-hidden">
              <RawImg
                image="https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3bbb23b228_m4.png"
                css={{ width: "100%", height: "200px", objectFit: "cover" }}
                alt="Sustainability Award"
              />
              <div className="p-6">
                <span className="text-red-700 text-xs uppercase tracking-wider">Awards</span>
                <h3 className="text-xl font-medium mt-2 mb-4">
                  Barrique Wins Global Sustainability Excellence Award
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  International Wine Sustainability Council recognizes Barrique's leadership in 
                  environmental conservation, carbon neutrality, and biodiversity protection 
                  initiatives across our 450-acre estate.
                </p>
                <div className="text-xs text-gray-400">
                  November 15, 2024
                </div>
              </div>
            </article>

            {/* Article 3 */}
            <article className="bg-black/50 rounded-lg overflow-hidden">
              <RawImg
                image="https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c654723b22f_m5.png"
                css={{ width: "100%", height: "200px", objectFit: "cover" }}
                alt="New Release"
              />
              <div className="p-6">
                <span className="text-red-700 text-xs uppercase tracking-wider">New Release</span>
                <h3 className="text-xl font-medium mt-2 mb-4">
                  Limited Edition Reserve Collection Now Available
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Our master winemakers unveil an exclusive Reserve Collection featuring rare 
                  varietals aged for 36 months in French oak. Only 500 bottles produced worldwide, 
                  each individually numbered and certified.
                </p>
                <div className="text-xs text-gray-400">
                  October 30, 2024
                </div>
              </div>
            </article>

            {/* Article 4 */}
            <article className="bg-black/50 rounded-lg overflow-hidden">
              <RawImg
                image="https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3cd1fa23b230_m6.png"
                css={{ width: "100%", height: "200px", objectFit: "cover" }}
                alt="Technology Innovation"
              />
              <div className="p-6">
                <span className="text-red-700 text-xs uppercase tracking-wider">Innovation</span>
                <h3 className="text-xl font-medium mt-2 mb-4">
                  AI-Powered Quality Control System Revolutionizes Production
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Barrique introduces cutting-edge artificial intelligence technology to monitor 
                  fermentation processes in real-time, ensuring optimal quality control and 
                  consistency across all wine varieties.
                </p>
                <div className="text-xs text-gray-400">
                  October 12, 2024
                </div>
              </div>
            </article>

            {/* Article 5 */}
            <article className="bg-black/50 rounded-lg overflow-hidden">
              <RawImg
                image="https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c2b6623b231_m8.png"
                css={{ width: "100%", height: "200px", objectFit: "cover" }}
                alt="Partnership"
              />
              <div className="p-6">
                <span className="text-red-700 text-xs uppercase tracking-wider">Partnership</span>
                <h3 className="text-xl font-medium mt-2 mb-4">
                  Strategic Partnership with Michelin-Starred Restaurants
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Exclusive collaboration with 50 Michelin-starred restaurants worldwide to feature 
                  Barrique wines in their sommelier-curated collections, elevating our brand presence 
                  in fine dining establishments.
                </p>
                <div className="text-xs text-gray-400">
                  September 25, 2024
                </div>
              </div>
            </article>

            {/* Article 6 */}
            <article className="bg-black/50 rounded-lg overflow-hidden">
              <RawImg
                image="https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3ca24723b22d_m1.png"
                css={{ width: "100%", height: "200px", objectFit: "cover" }}
                alt="Education Program"
              />
              <div className="p-6">
                <span className="text-red-700 text-xs uppercase tracking-wider">Education</span>
                <h3 className="text-xl font-medium mt-2 mb-4">
                  Master Class Series Launches for Wine Enthusiasts
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  New educational program offers virtual and in-person masterclasses led by our 
                  expert sommeliers, covering everything from wine tasting fundamentals to advanced 
                  viticulture techniques.
                </p>
                <div className="text-xs text-gray-400">
                  September 10, 2024
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Free Tasting Program Deep Dive */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light uppercase tracking-wide mb-8 text-red-700">
              Free Tasting Program: The Complete Story
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Everything You Need to Know About Our Revolutionary Initiative
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h3 className="text-2xl font-medium mb-6 text-red-700">The Vision Behind Free Tastings</h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  In 2024, Barrique Winery made the unprecedented decision to offer complimentary wine 
                  tastings worldwide. This initiative represents a fundamental shift in how premium 
                  wineries engage with consumers, prioritizing accessibility and genuine appreciation 
                  over traditional sales models.
                </p>
                <p>
                  Our market research revealed that 67% of potential wine enthusiasts never explore 
                  premium wines due to cost barriers and uncertainty about quality. By removing the 
                  financial risk, we enable genuine discovery and build authentic relationships with 
                  wine lovers.
                </p>
                <p>
                  The program allocates 15% of our annual production specifically for complimentary 
                  tastings, representing an investment of over $2 million annually in customer experience 
                  and brand building.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-medium mb-6 text-red-700">Global Impact and Reach</h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  Since launching in January 2024, our free tasting program has reached wine enthusiasts 
                  in 47 countries across 6 continents. We've distributed over 125,000 complimentary 
                  bottles, introducing premium wine culture to diverse global markets.
                </p>
                <p>
                  Logistics partnerships with DHL, FedEx, and regional carriers ensure reliable delivery 
                  worldwide. Advanced packaging technology maintains optimal wine storage conditions 
                  during international shipping, preserving quality and taste integrity.
                </p>
                <p>
                  Customer feedback indicates 94% satisfaction rates, with 78% of recipients expressing 
                  interest in purchasing additional bottles. This demonstrates the program's effectiveness 
                  in building genuine brand loyalty and appreciation.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 bg-red-700/10 border border-red-700/30 rounded-lg p-8">
            <h3 className="text-2xl font-medium mb-8 text-red-700 text-center">
              Comprehensive FAQ: Free Tasting Program
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-2 text-white">How do you afford free shipping worldwide?</h4>
                  <p className="text-gray-300 text-sm">
                    We've negotiated volume shipping contracts with major carriers and factor shipping 
                    costs into our overall marketing budget. The investment builds long-term customer 
                    relationships worth significantly more than shipping expenses.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2 text-white">What prevents abuse of the system?</h4>
                  <p className="text-gray-300 text-sm">
                    Advanced verification systems check addresses, payment methods, and shipping 
                    histories to ensure one bottle per household. Our fraud detection algorithms 
                    prevent exploitation while maintaining program accessibility.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2 text-white">Are these the same wines you sell commercially?</h4>
                  <p className="text-gray-300 text-sm">
                    Absolutely identical. Free tasting bottles come from the same production runs, 
                    undergo identical quality control, and are bottled using the same processes as 
                    our commercial inventory. No compromises on quality whatsoever.
                  </p>
                </div>

                <div>
                  <h4 className="font-medium mb-2 text-white">How do you handle customs and import duties?</h4>
                  <p className="text-gray-300 text-sm">
                    We manage all customs documentation and pay applicable duties on behalf of 
                    recipients. Our legal team ensures compliance with international wine shipping 
                    regulations in all destination countries.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-2 text-white">What's the environmental impact?</h4>
                  <p className="text-gray-300 text-sm">
                    Carbon-neutral shipping through verified offset programs. Lightweight packaging 
                    reduces emissions, and our renewable energy production creates net-positive 
                    environmental impact despite increased shipping volume.
                  </p>
                </div>

                <div>
                  <h4 className="font-medium mb-2 text-white">How long does delivery typically take?</h4>
                  <p className="text-gray-300 text-sm">
                    Domestic deliveries: 3-5 business days. International: 7-14 business days 
                    depending on destination and customs processing. Expedited options available 
                    for time-sensitive requests at no additional cost.
                  </p>
                </div>

                <div>
                  <h4 className="font-medium mb-2 text-white">Can I choose specific wine varieties?</h4>
                  <p className="text-gray-300 text-sm">
                    Yes, our selection includes all major varieties from our premium collection. 
                    Availability varies by season and production cycles, with detailed descriptions 
                    and tasting notes provided for each option.
                  </p>
                </div>

                <div>
                  <h4 className="font-medium mb-2 text-white">What happens after I receive my bottle?</h4>
                  <p className="text-gray-300 text-sm">
                    No obligations whatsoever. Optional follow-up communications include tasting 
                    notes, food pairing suggestions, and information about our full collection. 
                    All communications are opt-in and easily unsubscribed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Recognition */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light uppercase tracking-wide mb-8 text-red-700">
              Industry Recognition
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Awards and Accolades from Wine Industry Leaders
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center bg-black/50 p-8 rounded-lg">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-medium mb-4 text-red-700">Wine Spectator</h3>
              <p className="text-gray-300 mb-4">
                "Revolutionary approach to wine accessibility"
              </p>
              <div className="text-yellow-400 text-lg">★★★★★</div>
              <p className="text-sm text-gray-400 mt-2">95+ Points Average Rating</p>
            </div>

            <div className="text-center bg-black/50 p-8 rounded-lg">
              <div className="text-4xl mb-4">🥇</div>
              <h3 className="text-xl font-medium mb-4 text-red-700">Robert Parker</h3>
              <p className="text-gray-300 mb-4">
                "Exceptional quality meets innovative distribution"
              </p>
              <div className="text-yellow-400 text-lg">★★★★★</div>
              <p className="text-sm text-gray-400 mt-2">96 Points Premium Selection</p>
            </div>

            <div className="text-center bg-black/50 p-8 rounded-lg">
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="text-xl font-medium mb-4 text-red-700">Decanter Magazine</h3>
              <p className="text-gray-300 mb-4">
                "Setting new standards for industry innovation"
              </p>
              <div className="text-yellow-400 text-lg">★★★★★</div>
              <p className="text-sm text-gray-400 mt-2">Best Innovation Award 2024</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-light uppercase tracking-wide mb-8 text-red-700">
            Stay Informed
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Subscribe to receive the latest news, updates, and exclusive insights from Barrique Winery
          </p>
          
          <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-3 bg-gray-800 text-white border border-gray-600 rounded focus:outline-none focus:border-red-700"
              required
            />
            <button
              type="submit"
              className="px-8 py-3 bg-red-700 text-white font-medium uppercase tracking-wider rounded hover:bg-red-800 transition-colors"
            >
              Subscribe
            </button>
          </form>
          
          <p className="text-sm text-gray-400 mt-4">
            No spam, unsubscribe at any time. Your privacy is important to us.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-8 md:mb-0">
              <RawImg
                image="https://cdn.prod.website-files.com/5f88225b697f3c2ab623b070/5f88225b697f3c6b2f23b0a9_logow.svg"
                css={{ width: "120px" }}
                alt="Barrique Logo"
              />
              <p className="text-gray-400 mt-4">
                Stay connected with the latest wine industry news
              </p>
            </div>
            <div className="flex space-x-8">
              <a href="/" className="text-gray-400 hover:text-white transition-colors">
                Home
              </a>
              <a href="/wine" className="text-gray-400 hover:text-white transition-colors">
                Wines
              </a>
              <a href="/about" className="text-gray-400 hover:text-white transition-colors">
                About
              </a>
              <a href="/news" className="text-gray-400 hover:text-white transition-colors">
                News
              </a>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 Barrique Winery. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
