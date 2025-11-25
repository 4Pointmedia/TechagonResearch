// components/TechStack.tsx
import React from "react";
import { motion } from "framer-motion";

const tech = [
  { name: "React", color: "text-cyan-400" },
  { name: "Node.js", color: "text-green-400" },
  { name: "TypeScript", color: "text-blue-400" },
  { name: "Figma", color: "text-purple-400" },
  { name: "AI", color: "text-pink-400" },
  { name: "JavaScript", color: "text-yellow-400" },
  { name: "Machine Learning", color: "text-indigo-400" },
  { name: "Next.js", color: "text-white" },
];

const TechStack = () => {
  return (
    <section className='py-20 px-6 bg-[#16161E]'>
      <div className='max-w-7xl mx-auto text-center'>
        <h2 className='text-5xl md:text-4xl font-bold text-white mb-4'>
          Our{" "}
          <span className='text-yellow-400'>
            comprehensive technology stack
          </span>
        </h2>
        <p className='text-xl text-white/70 mb-16'>
          We leverage groundbreaking technologies to deliver
          exceptional solutions
        </p>

        <div className='grid grid-cols-2 md:grid-cols-4 gap-8'>
          {tech.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className='group'
            >
              <div className='relative p-10 bg-white/5 rounded-2xl border bg-linear-to-br from-[#060609] to-[#1B1B2A] border-white/10 hover:border-yellow-400/40 transition-all duration-500 hover:bg-white/10'>
                <div className='absolute inset-0 rounded-3xl bg-linear-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition' />
                <div className='relative z-10 flex flex-col items-center'>
                  <div className='w-16 h-16 bg-linear-to-br from-yellow-400/20 to-transparent rounded-2xl mb-4 flex items-center justify-center'>
                    <div
                      className={`w-10 h-10 bg-white/10 rounded-lg`}
                    />
                  </div>
                  <span
                    className={`text-[20px] font-bold ${item.color}`}
                  >
                    {item.name}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className='mt-16 text-2xl font-regular text-yellow-400'>
          50+{" "}
          <span className='text-2xl font-regular text-white'>
            successful projects delivered
          </span>
        </p>
      </div>
    </section>
  );
};

export default TechStack;
