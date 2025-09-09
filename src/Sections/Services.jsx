"use client";
import { motion } from "framer-motion";

const services = [
  {
    title: "Corporate Events",
    desc: "Seamless planning for conferences, summits, and product launches.",
  },
  {
    title: "Weddings & Celebrations",
    desc: "From luxury weddings to intimate gatherings, we make them unforgettable.",
  },
  {
    title: "Concerts & Festivals",
    desc: "High-energy live experiences, curated and executed flawlessly.",
  },
  {
    title: "Exhibitions & Trade Shows",
    desc: "Professional setups for showcasing your brand to the world.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.3, // delay each card
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

export default function ServicesSection() {
  return (
    <section className="relative bg-black text-white py-20 w-screen" id="services">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Our <span className="text-cyan-400">Services</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-12">
          From concept to celebration — We handle it all.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md shadow-lg hover:shadow-cyan-500/20 hover:scale-[1.03] transition-all duration-300"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={i}
            >
              <h3 className="text-xl font-semibold mb-3 text-cyan-400">
                {service.title}
              </h3>
              <p className="text-gray-300">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
