import { RawImg } from "@/components";

export default function AboutUs() {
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
          <a href="/news" className="text-white hover:text-red-700 transition-colors">
            News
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
            About Barrique
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Crafting Exceptional Wines Since 1892 - Where Tradition Meets Innovation
          </p>
        </div>
      </div>

      {/* Our Story Section */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-light uppercase tracking-wide mb-8 text-red-700">
                Our Story
              </h2>
              <div className="space-y-6 text-lg leading-relaxed text-gray-300">
                <p>
                  Founded in 1892 by Master Vintner Alessandro Barrique, our family winery has been 
                  dedicated to producing exceptional wines for over 130 years. What started as a small 
                  vineyard in the rolling hills of Tuscany has evolved into one of the world's most 
                  respected wine estates.
                </p>
                <p>
                  Our commitment to excellence is rooted in the perfect marriage of time-honored 
                  traditions and cutting-edge winemaking techniques. Every bottle tells a story of 
                  passion, craftsmanship, and the unique terroir that makes our wines truly extraordinary.
                </p>
                <p>
                  Today, we remain a family-owned enterprise, with fourth-generation vintner Sofia 
                  Barrique leading our team of master winemakers, each bringing decades of experience 
                  and an unwavering dedication to quality.
                </p>
              </div>
            </div>
            <div className="relative">
              <RawImg
                image="https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c1f5b23b227_m3.png"
                css={{ width: "100%", height: "600px", objectFit: "cover" }}
                alt="Wine Estate"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Free Tasting Program Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light uppercase tracking-wide mb-8 text-red-700">
              Free Tasting Program
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Discover Why We Offer Complimentary Wine Tastings
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-black/50 p-8 rounded-lg">
              <h3 className="text-xl font-medium mb-4 text-red-700">Why Free Tastings?</h3>
              <p className="text-gray-300 leading-relaxed">
                We believe exceptional wine should be accessible to everyone. Our free tasting program 
                allows wine enthusiasts to experience our premium collection without financial barriers, 
                building trust and genuine appreciation for our craftsmanship.
              </p>
            </div>
            
            <div className="bg-black/50 p-8 rounded-lg">
              <h3 className="text-xl font-medium mb-4 text-red-700">Quality Assurance</h3>
              <p className="text-gray-300 leading-relaxed">
                Every free tasting bottle undergoes the same rigorous quality control as our premium 
                sales inventory. These are not seconds or inferior products - they are specially 
                allocated bottles from our main production runs.
              </p>
            </div>
            
            <div className="bg-black/50 p-8 rounded-lg">
              <h3 className="text-xl font-medium mb-4 text-red-700">Building Relationships</h3>
              <p className="text-gray-300 leading-relaxed">
                Wine is about connection and experience. By offering free tastings, we build lasting 
                relationships with wine lovers who appreciate quality and craftsmanship, creating a 
                community of discerning enthusiasts.
              </p>
            </div>
          </div>

          <div className="bg-red-700/10 border border-red-700/30 rounded-lg p-8">
            <h3 className="text-2xl font-medium mb-6 text-red-700">Frequently Asked Questions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2 text-white">Is there really no catch?</h4>
                <p className="text-gray-300 text-sm">
                  Absolutely none. No hidden fees, no subscription requirements, no credit card needed. 
                  Simply choose your bottle and provide delivery information.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-white">How many bottles can I get?</h4>
                <p className="text-gray-300 text-sm">
                  One complimentary bottle per household to ensure fair distribution and allow 
                  more people to experience our wines.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-white">What about shipping costs?</h4>
                <p className="text-gray-300 text-sm">
                  Completely free worldwide shipping. We handle all logistics costs as part of 
                  our commitment to making wine accessible.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-white">Are these full-size bottles?</h4>
                <p className="text-gray-300 text-sm">
                  Yes, every complimentary bottle is a standard 750ml bottle, identical to our 
                  retail products in every way.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Winemaking Process Section */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light uppercase tracking-wide mb-8 text-red-700">
              Our Winemaking Process
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              From Vine to Bottle: The Art and Science of Premium Wine Production
            </p>
          </div>

          <div className="space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-medium mb-6 text-red-700">Vineyard Management</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Our 450-acre estate features carefully selected vineyard blocks, each chosen for 
                  optimal soil composition, drainage, and microclimate. We practice sustainable 
                  viticulture, using organic farming methods that have been refined over generations.
                </p>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Hand-harvesting occurs at precise moments determined by daily sugar, acid, and 
                  tannin analysis. Our harvest team works in small groups to ensure only the finest 
                  grapes reach our cellars.
                </p>
                <ul className="text-gray-300 space-y-2">
                  <li>• Organic and biodynamic farming practices</li>
                  <li>• Hand-harvested at optimal ripeness</li>
                  <li>• Yield limitation for concentration</li>
                  <li>• Selective grape sorting process</li>
                </ul>
              </div>
              <div>
                <RawImg
                  image="https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3cba7923b22a_m2.png"
                  css={{ width: "100%", height: "400px", objectFit: "cover" }}
                  alt="Vineyard"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <RawImg
                  image="https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3bbb23b228_m4.png"
                  css={{ width: "100%", height: "400px", objectFit: "cover" }}
                  alt="Fermentation"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h3 className="text-2xl font-medium mb-6 text-red-700">Fermentation Excellence</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Our state-of-the-art fermentation facility combines traditional techniques with 
                  modern precision. Temperature-controlled stainless steel tanks and French oak 
                  fermenters allow us to optimize extraction and flavor development.
                </p>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Wild and cultured yeast fermentations are carefully monitored 24/7. Our master 
                  winemakers make crucial decisions about punch-downs, pump-overs, and extraction 
                  timing to achieve optimal tannin structure and flavor complexity.
                </p>
                <ul className="text-gray-300 space-y-2">
                  <li>• Temperature-controlled fermentation</li>
                  <li>• Traditional and modern techniques</li>
                  <li>• Daily monitoring and adjustment</li>
                  <li>• Extended maceration for premium wines</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-medium mb-6 text-red-700">Aging and Maturation</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Our underground cellars maintain perfect conditions for aging: consistent 
                  temperature, optimal humidity, and complete darkness. We use only the finest 
                  French oak barrels, sourced from centuries-old forests and cooperaged by master craftsmen.
                </p>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Aging periods range from 12 to 36 months, depending on the wine style. Regular 
                  tastings and careful monitoring ensure each wine reaches its optimal potential 
                  before bottling.
                </p>
                <ul className="text-gray-300 space-y-2">
                  <li>• French oak barrel aging</li>
                  <li>• Climate-controlled cellars</li>
                  <li>• Regular quality assessments</li>
                  <li>• Extended aging for premium selections</li>
                </ul>
              </div>
              <div>
                <RawImg
                  image="https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c654723b22f_m5.png"
                  css={{ width: "100%", height: "400px", objectFit: "cover" }}
                  alt="Aging Cellars"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Standards Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light uppercase tracking-wide mb-8 text-red-700">
              Quality Standards
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Every Bottle Meets Our Uncompromising Standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-red-700/20 border-2 border-red-700 flex items-center justify-center mx-auto mb-6">
                <span className="text-red-700 text-2xl font-bold">ISO</span>
              </div>
              <h3 className="text-xl font-medium mb-4 text-white">Certified Quality</h3>
              <p className="text-gray-300 leading-relaxed">
                ISO 9001 certified production facility ensuring consistent quality management 
                and continuous improvement in all processes.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-red-700/20 border-2 border-red-700 flex items-center justify-center mx-auto mb-6">
                <span className="text-red-700 text-2xl font-bold">95+</span>
              </div>
              <h3 className="text-xl font-medium mb-4 text-white">Expert Ratings</h3>
              <p className="text-gray-300 leading-relaxed">
                Consistently rated 95+ points by Wine Spectator, Robert Parker, and other 
                prestigious wine publications worldwide.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-red-700/20 border-2 border-red-700 flex items-center justify-center mx-auto mb-6">
                <span className="text-red-700 text-2xl font-bold">🏆</span>
              </div>
              <h3 className="text-xl font-medium mb-4 text-white">Award Winning</h3>
              <p className="text-gray-300 leading-relaxed">
                Over 200 international awards including Best in Show at major wine competitions 
                across Europe, Asia, and the Americas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Commitment Section */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light uppercase tracking-wide mb-8 text-red-700">
              Environmental Commitment
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Sustainable Practices for Future Generations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-medium text-red-700">Carbon Neutral Production</h3>
              <p className="text-gray-300 leading-relaxed">
                We achieved carbon neutrality in 2018 through renewable energy adoption, 
                sustainable packaging, and comprehensive recycling programs. Our solar farm 
                generates 110% of our energy needs, with excess power returned to the grid.
              </p>
              
              <h3 className="text-2xl font-medium text-red-700">Water Conservation</h3>
              <p className="text-gray-300 leading-relaxed">
                Advanced irrigation systems reduce water usage by 40% while maintaining 
                optimal vine health. Rainwater harvesting and wastewater treatment ensure 
                responsible water management throughout our operations.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-medium text-red-700">Biodiversity Protection</h3>
              <p className="text-gray-300 leading-relaxed">
                Our estate includes 150 acres of protected habitat supporting native flora 
                and fauna. Cover crops, beneficial insect habitats, and organic practices 
                maintain ecological balance within our vineyard ecosystem.
              </p>
              
              <h3 className="text-2xl font-medium text-red-700">Packaging Innovation</h3>
              <p className="text-gray-300 leading-relaxed">
                Lightweight glass bottles reduce shipping emissions by 25%. Recycled materials 
                comprise 70% of our packaging, and all labels use vegetable-based inks and 
                sustainably sourced paper.
              </p>
            </div>
          </div>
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
                Crafting exceptional wines since 1892
              </p>
            </div>
            <div className="flex space-x-8">
              <a href="/" className="text-gray-400 hover:text-white transition-colors">
                Home
              </a>
              <a href="/wine" className="text-gray-400 hover:text-white transition-colors">
                Wines
              </a>
              <a href="/news" className="text-gray-400 hover:text-white transition-colors">
                News
              </a>
              <a href="/about" className="text-gray-400 hover:text-white transition-colors">
                About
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
