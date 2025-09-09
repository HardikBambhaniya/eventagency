"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Arjun P.",
    role: "Corporate Manager",
    quote:
      "They made our corporate event seamless and stress-free. Highly professional!",
  },
  {
    name: "Jane D.",
    role: "Bride",
    quote:
      "Our wedding was magical thanks to their creativity and flawless execution.",
  },
  {
    name: "Rahul S.",
    role: "Festival Organizer",
    quote:
      "From planning to execution, everything was handled perfectly. Truly amazing!",
  },
  {
    name: "Emily R.",
    role: "Exhibition Coordinator",
    quote:
      "They made our trade show booth stand out. Great experience working with them.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  // Auto-loop every 5s
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-black text-white py-24 w-screen">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          What Our <span className="text-cyan-400">Clients Say</span>
        </h2>

        {/* Testimonial Card */}
        <div className="relative h-48 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-lg backdrop-blur-md max-w-2xl mx-auto"
            >
              <p className="text-lg text-gray-300 italic mb-6">
                "{testimonials[index].quote}"
              </p>
              <h4 className="text-cyan-400 font-semibold">
                {testimonials[index].name}
              </h4>
              <p className="text-gray-400 text-sm">
                {testimonials[index].role}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots for manual control */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full ${
                i === index ? "bg-cyan-400" : "bg-gray-600"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
