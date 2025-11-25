// components/ProjectShowcase.tsx
import React from "react";
import { motion } from "framer-motion";
import { Heart, TrendingUp, ShoppingCart } from "lucide-react";

const projects = [
  {
    title: "Financial Dashboard",
    desc: "A full-scale financial analytics platform with real-time data visualization.",
    tech: ["React", "TypeScript"],
    gradient: "from-[#2A3969] to-[#2E2447]",
    icon: <TrendingUp className='w-10 h-10 text-white' />,
  },
  {
    title: "Health Application",
    desc: "Mobile app for tracking health metrics and providing personalized insights.",
    tech: ["React Native", "Firebase", "Machine Learning"],
    gradient: "from-[#622731] to-[#3C223A]",
    icon: <Heart className='w-10 h-10 text-white' />,
  },
  {
    title: "E-Commerce Platform",
    desc: "Scalable e-commerce solution with advanced product recommendations.",
    tech: ["Node.js", "Next.js", "MongoDB"],
    gradient: "from-[#1A5137] to-[#1A3738]",
    icon: <ShoppingCart className='w-10 h-10 text-white' />,
  },
];

const ProjectShowcase = () => {
  return (
    <section className='py-20 px-6 bg-linear-to-b from-[#0a0a1f] to-black'>
      <div className='max-w-7xl mx-auto text-center'>
        <h2 className='text-3xl md:text-4xl font-bold text-white mb-4'>
          Unlimited ideas for your{" "}
          <span className='text-yellow-400'>next great projects</span>
        </h2>
        <p className='text-xl text-white/70 mb-16'>
          Discover how we’ve helped businesses across industries
          achieve their goals
        </p>

        <div className='grid md:grid-cols-3 gap-8'>
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className={`relative overflow-hidden rounded-3xl border border-white/10  backdrop-blur-md  hover:border-yellow-400/30 transition-all duration-500 group`}
            >
              <div className='absolute inset-0 bg-black/20' />
              <div className='relative z-10 '>
                <div
                  className={` bg-linear-to-br p-6  flex justify-center items-center ${project.gradient}`}
                >
                  <div
                    className={`w-16 h-16 bg-white/10 rounded-full  flex items-center justify-center mb-6 text-yellow-400 group-hover:scale-110 transition`}
                  >
                    {project.icon}
                  </div>
                </div>

                <div className='bg-[#1E1E2F] py-6 px-4 flex-col items-start justify-items-start'>
                  <h3 className='text-2xl font-bold text-white mb-3'>
                    {project.title}
                  </h3>
                  <p className='text-white mb-6 font-light'>
                    {project.desc}
                  </p>
                  <div className='flex flex-wrap gap-2'>
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className='px-4 py-2 rounded-[5px] text-xs bg-[#FED8374D] text-[#FED837] border border-white/10'
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectShowcase;
