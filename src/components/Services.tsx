import { motion } from "motion/react";
import { Heart, Cake, Briefcase, Flower2 } from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Wedding Design",
    description: "Complete wedding planning and design services from concept to execution. Creating your perfect day with personalized themes and attention to every detail.",
    features: ["Venue Styling", "Floral Design", "Color Schemes", "Complete Planning"],
    hoverColor: "rose"
  },
  {
    icon: Cake,
    title: "Birthday Celebrations",
    description: "Memorable birthday experiences for all ages. From intimate gatherings to lavish parties, each celebration is uniquely designed.",
    features: ["Theme Design", "Decor Setup", "Party Planning", "Custom Details"],
    hoverColor: "amber"
  },
  {
    icon: Briefcase,
    title: "Corporate Events",
    description: "Professional event design for corporate gatherings, launches, and conferences. Elevate your brand with sophisticated aesthetics.",
    features: ["Brand Integration", "Professional Setup", "Large Scale Events", "Elegant Styling"],
    hoverColor: "brown"
  }
];

export function Services() {
  return (
    <section id="services" className="py-28 px-6 bg-[#faf7f2] relative overflow-hidden">
      {/* Decorative floral corner */}
      <div className="absolute top-10 right-10 opacity-10">
        <Flower2 className="w-32 h-32 text-gray-400" strokeWidth={0.5} />
      </div>
      <div className="absolute bottom-10 left-10 opacity-10">
        <Flower2 className="w-28 h-28 text-gray-400" strokeWidth={0.5} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gray-300" />
            <Flower2 className="w-6 h-6 text-gray-600" strokeWidth={1.5} />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gray-300" />
          </div>
          <h2 className="text-5xl md:text-6xl mb-6 text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
            Bringing elegance and creativity to every occasion
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-10 bg-white hover:bg-gradient-to-br hover:from-white hover:to-gray-50 transition-all duration-500 shadow-xl hover:shadow-3xl border border-gray-100 hover:border-gray-200 hover:-translate-y-2"
            >
              <div className="w-16 h-16 flex items-center justify-center mb-8 mx-auto bg-gray-50 transition-all duration-500 rounded-full">
                {service.hoverColor === 'rose' && (
                  <Heart className="w-10 h-10 text-gray-700 group-hover:text-rose-500 transition-colors duration-500 group-hover:fill-rose-500 group-hover:stroke-rose-500" strokeWidth={1.5} />
                )}
                {service.hoverColor === 'amber' && (
                  <Cake className="w-10 h-10 text-gray-700 group-hover:text-amber-200 transition-colors duration-500 group-hover:fill-amber-200 group-hover:stroke-amber-700" strokeWidth={1.5} />
                )}
                {service.hoverColor === 'brown' && (
                  <Briefcase className="w-10 h-10 text-gray-700 group-hover:text-amber-800 transition-colors duration-500 group-hover:fill-amber-800 group-hover:stroke-amber-900" strokeWidth={1.5} />
                )}
              </div>
              <h3 className="text-3xl mb-4 text-gray-900 text-center group-hover:text-gray-900 transition-colors" style={{ fontFamily: 'Georgia, serif' }}>
                {service.title}
              </h3>
              <div className="w-16 h-0.5 bg-gray-200 group-hover:bg-gray-900 mx-auto mb-6 transition-colors duration-500" />
              <p className="text-gray-600 mb-8 text-center leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-gray-700 justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-400 group-hover:bg-gray-900 transition-colors"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}