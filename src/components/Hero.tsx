import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Flower2, Heart, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="pt-20 relative overflow-hidden">
      {/* Full Width Hero Image - No Text Overlay */}
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative w-full h-[65vh]"
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1712314947761-a8d718bd8c32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3ZWRkaW5nJTIwcmVjZXB0aW9ufGVufDF8fHx8MTc2MzU1MTM0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Elegant Wedding Design"
          className="w-full h-full object-cover"
        />
        {/* Subtle gradient overlay at bottom for smooth transition */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#faf7f2] to-transparent" />
      </motion.div>

      {/* Content Below Image */}
      <div className="px-6 py-20 bg-[#faf7f2] relative">
        {/* Decorative floral elements */}
        <div className="absolute top-10 left-10 opacity-10">
          <Flower2 className="w-32 h-32 text-gray-400" strokeWidth={0.5} />
        </div>
        <div className="absolute top-20 right-10 opacity-10">
          <Flower2 className="w-40 h-40 text-gray-400" strokeWidth={0.5} />
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Central Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center max-w-4xl mx-auto mb-20"
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Flower2 className="w-7 h-7 text-gray-600" strokeWidth={1.5} />
              </motion.div>
              <div className="h-px w-20 bg-gradient-to-r from-transparent via-gray-400 to-transparent" />
              <Heart className="w-6 h-6 text-gray-600" strokeWidth={1.5} />
              <div className="h-px w-20 bg-gradient-to-r from-transparent via-gray-400 to-transparent" />
              <motion.div
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              >
                <Flower2 className="w-7 h-7 text-gray-600" strokeWidth={1.5} />
              </motion.div>
            </div>
            
            <h1 className="text-5xl md:text-7xl mb-8 text-gray-900 tracking-tight" style={{ fontFamily: 'Georgia, serif', lineHeight: '1.2' }}>
              Creating Unforgettable
              <br />
              <span className="italic">Moments</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-4" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
              Where elegance meets imagination
            </p>
            
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gray-900 to-transparent mx-auto mb-10" />
            
            <p className="text-lg text-gray-700 leading-relaxed mb-12 max-w-2xl mx-auto">
              With over a decade of experience in event design, I specialize in creating elegant, 
              personalized celebrations that reflect your unique style and story. From intimate 
              gatherings to grand celebrations, every detail is thoughtfully crafted to perfection.
            </p>

            <div className="flex flex-wrap gap-5 justify-center">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="bg-gray-900 hover:bg-gray-800 text-white px-10 py-7 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 group"
              >
                <span className="flex items-center gap-3">
                  Start Planning Your Event
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
              <Button
                onClick={scrollToPortfolio}
                size="lg"
                variant="outline"
                className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-10 py-7 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                View Our Portfolio
              </Button>
            </div>
          </motion.div>

          {/* Example Images Grid - More Beautiful */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-gray-600" />
              </div>
              <h2 className="text-3xl md:text-4xl text-gray-900 mb-3" style={{ fontFamily: 'Georgia, serif' }}>
                Our Signature Styles
              </h2>
              <p className="text-gray-600">Each event uniquely crafted to your vision</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="group relative overflow-hidden shadow-2xl transition-all duration-500"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1752857015591-c1b85c01c461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2VkZGluZyUyMGRlY29yYXRpb258ZW58MXx8fHwxNzYzNDY2ODI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Romantic Weddings"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="inline-block px-4 py-1 bg-white/90 text-gray-900 text-xs tracking-widest mb-3 backdrop-blur-sm">
                      WEDDINGS
                    </div>
                    <h3 className="text-white text-2xl mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                      Romantic Elegance
                    </h3>
                    <p className="text-white/90 text-sm leading-relaxed">
                      Timeless wedding designs that capture the magic of your love story
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="group relative overflow-hidden shadow-2xl transition-all duration-500"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1758870041148-31d28fdf34d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiaXJ0aGRheSUyMHBhcnR5fGVufDF8fHx8MTc2MzQ4NTY4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Birthday Celebrations"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="inline-block px-4 py-1 bg-white/90 text-gray-900 text-xs tracking-widest mb-3 backdrop-blur-sm">
                      BIRTHDAYS
                    </div>
                    <h3 className="text-white text-2xl mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                      Celebration Dreams
                    </h3>
                    <p className="text-white/90 text-sm leading-relaxed">
                      Joyful celebrations designed to make milestone moments unforgettable
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="group relative overflow-hidden shadow-2xl transition-all duration-500"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1762765684810-b734486c5eda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBldmVudCUyMGRlc2lnbnxlbnwxfHx8fDE3NjM0ODU2ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Corporate Events"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="inline-block px-4 py-1 bg-white/90 text-gray-900 text-xs tracking-widest mb-3 backdrop-blur-sm">
                      CORPORATE
                    </div>
                    <h3 className="text-white text-2xl mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                      Professional Excellence
                    </h3>
                    <p className="text-white/90 text-sm leading-relaxed">
                      Sophisticated corporate events that reflect your brand's prestige
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}