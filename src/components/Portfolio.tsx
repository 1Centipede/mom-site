import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";
import { Flower2 } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Romantic Garden Wedding",
    category: "Wedding",
    description: "Enchanting outdoor ceremony with lush florals and elegant white decor",
    image: "https://images.unsplash.com/photo-1752857015591-c1b85c01c461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2VkZGluZyUyMGRlY29yYXRpb258ZW58MXx8fHwxNzYzNDY2ODI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    title: "Luxury Birthday Celebration",
    category: "Birthday",
    description: "Sophisticated birthday party with custom decor and elegant theme",
    image: "https://images.unsplash.com/photo-1758870041148-31d28fdf34d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiaXJ0aGRheSUyMHBhcnR5fGVufDF8fHx8MTc2MzQ4NTY4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    title: "Corporate Gala Evening",
    category: "Corporate",
    description: "Professional corporate event with branded elements and refined styling",
    image: "https://images.unsplash.com/photo-1762765684810-b734486c5eda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBldmVudCUyMGRlc2lnbnxlbnwxfHx8fDE3NjM0ODU2ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 4,
    title: "Floral Reception Design",
    category: "Wedding",
    description: "Dreamy wedding reception featuring abundant blooms and romantic lighting",
    image: "https://images.unsplash.com/photo-1677768062605-d0af60fa8aa7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmVjZXB0aW9uJTIwZmxvd2Vyc3xlbnwxfHx8fDE3NjM0ODU2ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 5,
    title: "Elegant Table Settings",
    category: "Wedding",
    description: "Refined table design with crystal accents and floral centerpieces",
    image: "https://images.unsplash.com/photo-1698280954292-c955f882486f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwdGFibGUlMjBzZXR0aW5nfGVufDF8fHx8MTc2MzM3ODUzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 6,
    title: "Outdoor Ceremony Arch",
    category: "Wedding",
    description: "Beautiful outdoor wedding ceremony with custom floral arch and aisle decor",
    image: "https://images.unsplash.com/photo-1731515672817-0491d19c9f19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwd2VkZGluZyUyMGNlcmVtb255fGVufDF8fHx8MTc2MzQyMTE1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  }
];

const categories = ["All", "Wedding", "Birthday", "Corporate"];

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="portfolio" className="py-28 px-6 bg-white relative">
      {/* Decorative floral corners */}
      <div className="absolute top-20 left-20 opacity-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <Flower2 className="w-32 h-32 text-gray-200" strokeWidth={0.5} />
        </motion.div>
      </div>
      <div className="absolute bottom-20 right-20 opacity-8">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <Flower2 className="w-40 h-40 text-gray-200" strokeWidth={0.5} />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gray-300" />
            <Flower2 className="w-6 h-6 text-gray-600" strokeWidth={1.5} />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gray-300" />
          </div>
          <h2 className="text-5xl md:text-6xl mb-6 text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
            Our Portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
            A collection of beautiful moments we've created
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-8 py-3 transition-all duration-300 text-sm tracking-wide shadow-md hover:shadow-xl ${
                  selectedCategory === category
                    ? "bg-gray-900 text-white scale-105"
                    : "bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-900"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden aspect-[3/4] shadow-xl transition-all duration-500"
            >
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
              />
              
              {/* Hover overlay with info at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {/* Category Tag */}
                  <div className="inline-block px-3 py-1 bg-white/70 text-gray-900 text-[10px] tracking-widest mb-2 backdrop-blur-sm">
                    {project.category.toUpperCase()}
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-white text-base mb-1" style={{ fontFamily: 'Georgia, serif' }}>
                    {project.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-white/80 text-xs leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}