import { motion } from "motion/react";
import { Mail, Phone, Instagram, Clock, Flower2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    eventType: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your interest! I'll get back to you soon.");
    setFormData({ name: "", email: "", eventType: "", message: "" });
  };

  return (
    <section id="contact" className="py-28 px-6 bg-white relative overflow-hidden">
      {/* Decorative floral corners */}
      <div className="absolute top-10 left-10 opacity-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <Flower2 className="w-40 h-40 text-gray-100" strokeWidth={0.5} />
        </motion.div>
      </div>
      <div className="absolute bottom-10 right-10 opacity-8">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <Flower2 className="w-36 h-36 text-gray-100" strokeWidth={0.5} />
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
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
            Let's Create Together
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
            Ready to bring your event to life? Get in touch and let's start planning your perfect celebration.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 shadow-lg"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm mb-2 text-gray-700">
                  Your Name
                </label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Jane Smith"
                  required
                  className="border-gray-300 focus:border-gray-900"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm mb-2 text-gray-700">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="jane@example.com"
                  required
                  className="border-gray-300 focus:border-gray-900"
                />
              </div>

              <div>
                <label htmlFor="eventType" className="block text-sm mb-2 text-gray-700">
                  Event Type
                </label>
                <Input
                  id="eventType"
                  type="text"
                  value={formData.eventType}
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                  placeholder="Wedding, Birthday, Corporate, etc."
                  required
                  className="border-gray-300 focus:border-gray-900"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm mb-2 text-gray-700">
                  Tell me about your event
                </label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share your vision, date, guest count, and any special requests..."
                  rows={5}
                  required
                  className="border-gray-300 focus:border-gray-900 resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gray-900 hover:bg-gray-800 text-white"
              >
                Send Message
              </Button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-white p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl mb-6 text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
                Get In Touch
              </h3>
              
              <div className="space-y-4">
                <a 
                  href="mailto:hello@eventalchemy.com"
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 hover:border-rose-300 transition-all group rounded-sm"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Email</p>
                    <p className="text-gray-900">hello@eventalchemy.com</p>
                  </div>
                </a>

                <a 
                  href="tel:+1234567890"
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-violet-50 border border-purple-200 hover:border-purple-300 transition-all group rounded-sm"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-violet-500 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Phone</p>
                    <p className="text-gray-900">+1 (234) 567-890</p>
                  </div>
                </a>

                <a 
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 hover:border-pink-300 transition-all group rounded-sm"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center">
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Instagram</p>
                    <p className="text-gray-900">@eventalchemy</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 p-8 shadow-lg border-2 border-rose-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
                  Working Hours
                </h3>
              </div>
              <div className="h-px bg-rose-200 mb-4" />
              <p className="text-gray-700 mb-4 leading-relaxed">
                Monday - Friday: 9:00 AM - 6:00 PM<br />
                Saturday: 10:00 AM - 4:00 PM<br />
                Sunday: By appointment
              </p>
              <p className="text-sm text-gray-600">
                I typically respond within 24 hours. For urgent inquiries, please call directly.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}