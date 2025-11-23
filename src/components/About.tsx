import { motion } from "motion/react";
import { CheckCircle2, Flower2 } from "lucide-react";

const qualities = [
  "10+ years of event design experience",
  "Collaborated with 200+ happy clients",
  "Specialized in theme-based design",
  "Full planning & coordination services",
  "Attention to every detail",
  "Personalized approach for each client"
];

export function About() {
  return (
    <section id="about" className="py-28 px-6 bg-[#faf7f2] relative">
      <div className="max-w-6xl mx-auto">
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
            About Me
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
            Passionate about creating beautiful, memorable events
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-6 text-gray-700 leading-relaxed text-lg">
              I'm a passionate event designer with a love for transforming spaces into
              unforgettable experiences. With over a decade of experience, I specialize
              in creating elegant, theme-based designs that perfectly capture your vision.
            </p>
            <p className="mb-10 text-gray-700 leading-relaxed text-lg">
              Whether you're planning an intimate wedding, a milestone birthday, or a
              sophisticated corporate event, I work closely with you every step of the way.
              From initial concept to final execution, my goal is to bring your dreams to
              life with creativity, precision, and personal attention.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {qualities.map((quality, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3 p-3 bg-white/50 rounded-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-gray-700 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span className="text-sm text-gray-700 leading-relaxed">{quality}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative overflow-hidden shadow-2xl">
              <div className="aspect-[3/4] bg-gradient-to-br from-gray-50 to-gray-100 border-8 border-white">
                {/* Decorative placeholder */}
                <div className="w-full h-full flex items-center justify-center relative">
                  <div className="text-center p-8">
                    <motion.div 
                      className="w-48 h-48 mx-auto mb-8 rounded-full bg-white flex items-center justify-center shadow-2xl relative"
                      animate={{ 
                        boxShadow: [
                          '0 20px 60px rgba(0, 0, 0, 0.1)',
                          '0 25px 70px rgba(0, 0, 0, 0.15)',
                          '0 20px 60px rgba(0, 0, 0, 0.1)'
                        ]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <Flower2 className="w-24 h-24 text-gray-700" strokeWidth={1} />
                    </motion.div>
                    <p className="text-gray-900 text-2xl mb-3" style={{ fontFamily: 'Georgia, serif' }}>Event Designer</p>
                    <p className="text-gray-600" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>Creating beautiful moments</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}