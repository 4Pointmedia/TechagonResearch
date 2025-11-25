"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Palette,
  Code,
  Smartphone,
  Cloud,
  BarChart3,
  Shield,
  ChevronDown,
  Check,
  UsersRound,
  Search,
  ArrowRight,
  Rocket,
} from "lucide-react";

interface AccordionItemProps {
  title: string;
  icon: React.ReactNode;
  description: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

const AccordionItem = ({
  title,
  icon,
  description,
  isOpen,
  onToggle,
  children,
}: AccordionItemProps) => {
  return (
    <div className='border-b border-white/10'>
      <button
        onClick={onToggle}
        className='w-full py-6 px-8 flex items-center justify-between text-left hover:bg-white/5 transition-all duration-300 group'
      >
        <div className='flex items-start gap-5 flex-1'>
          <div className='p-3 bg-yellow-400/10 rounded-xl text-yellow-400 group-hover:bg-yellow-400/20 transition'>
            {icon}
          </div>
          <div>
            <h3 className='text-xl font-semibold text-white flex items-center gap-3'>
              {title}
              <span className='text-yellow-400 text-sm font-normal'>
                →
              </span>
            </h3>
            <p className='mt-2 text-white/60 max-w-4xl'>
              {description}
            </p>
          </div>
        </div>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className='ml-4'
        >
          <ChevronDown className='w-6 h-6 text-yellow-400' />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className='overflow-hidden'
          >
            <div className='px-8 pb-8 pt-4 border-t border-white/5'>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const TurnIdeaIntoReality = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // UI/UX open by default

  const services = [
    {
      icon: <Palette className='w-7 h-7' />,
      title: "UI/UX Design",
      description:
        "We create intuitive, emotional interfaces that guide users through fluid experiences.",
      content: (
        <div className='space-y-8 text-white/80'>
          <div>
            <h4 className='text-yellow-400 font-semibold mb-3'>
              How we deliver
            </h4>
            <p className='text-white/70'>
              We follow a user-centered design process grounded in
              behavioral research, rapid prototyping, and continuous
              testing. The result? Interfaces that are visually
              compelling and built to solve real problems.
            </p>
          </div>

          <div>
            <h4 className='text-yellow-400 font-semibold mb-4 flex items-center gap-2'>
              Key Benefits
            </h4>
            <div className='grid md:grid-cols-2 gap-4'>
              {[
                "Intuitive interfaces that reduce the learning curve",
                "Measurable increase in engagement and conversion metrics",
                "Intuitive interfaces that reduce the learning curve",
                "Visual consistency across the user experience",
              ].map((benefit, i) => (
                <div key={i} className='flex items-center gap-3'>
                  <Check className='w-5 h-5 text-yellow-400 shrink-0' />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className='text-yellow-400 font-semibold mb-4'>
              Technologies we used
            </h4>
            <div className='flex flex-wrap gap-3'>
              {[
                "Figma",
                "Adobe XD",
                "Sketch",
                "Principle",
                "InVision",
              ].map((tool) => (
                <span
                  key={tool}
                  className='px-4 py-2 bg-white/5 rounded-full text-sm border border-white/10'
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className='space-y-4'>
            <h4 className='text-yellow-400 font-semibold'>
              Our Process
            </h4>
            {[
              {
                step: 1,
                title: "User Research",
                desc: "We deeply understand your target audience through interviews, surveys, and behavior analysis.",
              },
              {
                step: 2,
                title: "Wireframing",
                desc: "We create basic structures to define the flow and information hierarchy.",
              },
              {
                step: 3,
                title: "Prototyping",
                desc: "We design interactive prototypes to test functionalities and validate concepts.",
              },
              {
                step: 4,
                title: "Visual Design",
                desc: "We apply your brand identity to create attractive and coherent interfaces.",
              },
              {
                step: 5,
                title: "User Testing",
                desc: "We validate all design decisions with real users before final implementation.",
              },
            ].map((item) => (
              <div key={item.step} className='flex gap-4'>
                <div className='w-10 h-10 rounded-full bg-yellow-400/20 text-yellow-400 flex items-center justify-center font-bold shrink-0'>
                  {item.step}
                </div>
                <div>
                  <h5 className='font-medium text-white'>
                    {item.title}
                  </h5>
                  <p className='text-sm text-white/60'>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button className='mt-6 text-yellow-400 font-medium flex items-center gap-2 hover:gap-4 transition-all'>
            Read less <ArrowRight className='w-5 h-5' />
          </button>
        </div>
      ),
    },
    {
      icon: <Code className='w-7 h-7' />,
      title: "Web Development",
      description:
        "We build high-performance, scalable web applications with modern frameworks and technologies.",
      content: (
        <div className='text-white/70 py-8'>
          Web Development content coming soon...
        </div>
      ),
    },
    {
      icon: <Smartphone className='w-7 h-7' />,
      title: "Mobile Development",
      description:
        "We build native and cross-platform mobile apps designed for performance, usability, and seamless user experiences.",
      content: (
        <div className='text-white/70 py-8'>
          Mobile Development content coming soon...
        </div>
      ),
    },
    {
      icon: <Cloud className='w-7 h-7' />,
      title: "Cloud Solutions",
      description:
        "We implement scalable, secure, and reliable cloud infrastructure for your applications.",
      content: (
        <div className='text-white/70 py-8'>
          Cloud Solutions content coming soon...
        </div>
      ),
    },
    {
      icon: <BarChart3 className='w-7 h-7' />,
      title: "Data Visualization",
      description:
        "We transform complex data into intuitive, actionable visual insights.",
      content: (
        <div className='text-white/70 py-8'>
          Data Visualization content coming soon...
        </div>
      ),
    },
    {
      icon: <Shield className='w-7 h-7' />,
      title: "Security Services",
      description:
        "We roll out robust security measures to protect your digital assets and user data.",
      content: (
        <div className='text-white/70 py-8'>
          Security Services content coming soon...
        </div>
      ),
    },
  ];

  return (
    <section className='relative py-20 px-6 bg-gradient-to-b from-black via-[#0a0a1f] to-black'>
      <div className='max-w-7xl mx-auto'>
        {/* Section Header */}
        <div className='text-center mb-16'>
          <h2 className='text-2xl md:text-4xl font-bold text-white'>
            Turn your idea into{" "}
            <span className='text-yellow-400'>reality</span>
          </h2>
          <p className='mt-4 text-xl text-white/70 max-w-4xl mx-auto'>
            From idea to execution, we craft digital experiences that
            elevate your web & mobile solutions and engage your
            audience.
          </p>
        </div>

        {/* Accordion */}
        <div className='bg-black/40 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden'>
          {services.map((service, index) => (
            <AccordionItem
              key={index}
              title={service.title}
              icon={service.icon}
              description={service.description}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            >
              {service.content}
            </AccordionItem>
          ))}
        </div>

        {/* Beginner vs Advanced Cards */}
        <div className='mt-24'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl md:text-5xl font-bold text-white'>
              Turn your idea into{" "}
              <span className='text-yellow-400'>reality</span>
            </h2>
            <p className='mt-4 text-lg text-white/70'>
              Choose the right methodology to reach your goals —
              focused on what truly matters to your project.
            </p>
          </div>

          <div className='grid md:grid-cols-2 gap-8 max-w-5xl mx-auto'>
            {/* Beginner Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className='bg-[#00267233] backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:border-yellow-400/30 transition-all duration-500'
            >
              <div className='flex items-center gap-4 mb-6'>
                <span className=' p-5 bg-[#FED8374D] items-center justify-center rounded-2xl'>
                  <Rocket className='w-10 h-10 text-yellow-400' />
                </span>
                <div className='flex-col '>
                  <h3 className='text-2xl font-bold text-white'>
                    Beginner
                  </h3>
                  <span className='text-yellow-400 text-[16px] font-bold'>
                    Validate your idea
                  </span>
                </div>
              </div>
              <p className='text-white/70 mb-6'>
                Low investment, MVP launched in up to 20 days.
              </p>
              <ul className='space-y-4 mb-8'>
                {[
                  "MVP in 20 days",
                  "Low investment",
                  "Core features only",
                ].map((item) => (
                  <li
                    key={item}
                    className='flex items-center gap-3 text-white/80'
                  >
                    <Check className='w-5 h-5 text-yellow-400' />
                    {item}
                  </li>
                ))}
              </ul>
              <button className='w-full px-6 py-3 text-[16px] bg-[#FED837] text-black font-bold text-lg rounded-[5px] hover:bg-yellow-300 transition shadow-xl'>
                Get Started
              </button>
            </motion.div>

            {/* Advanced Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className='bg-[#00267233] backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:border-yellow-400/30 transition-all duration-500'
            >
              <div className='flex items-center gap-4 mb-6'>
                <span className=' p-5 bg-[#FED8374D] items-center justify-center rounded-2xl'>
                  <UsersRound className='w-10 h-10 text-yellow-400' />
                </span>

                <div className='flex-col '>
                  <h3 className='text-2xl font-bold text-white'>
                    Advanced
                  </h3>
                  <span className='text-[#FED837] text-[16px] font-bold'>
                    Scale your business
                  </span>
                </div>
              </div>
              <p className='text-white/70 mb-6'>
                Complete squads, continuous work, and dedicated teams.
              </p>
              <ul className='space-y-4 mb-8'>
                {[
                  "Passionate development team",
                  "Continuous improvement",
                  "Complete product development",
                ].map((item) => (
                  <li
                    key={item}
                    className='flex items-center gap-3 text-white/80'
                  >
                    <Check className='w-5 h-5 text-[#FED837]' />
                    {item}
                  </li>
                ))}
              </ul>
              <button className='w-full px-6 py-3 text-[16px] bg-[#FED837] text-black font-bold text-lg rounded-[5px] hover:bg-yellow-300 transition shadow-xl'>
                Get Started
              </button>
            </motion.div>
          </div>

          <div className='text-center mt-12'>
            <p className='text-white/60'>
              Find the right path to turn vision into results
            </p>
            <button className='mt-4 text-yellow-400 font-medium underline underline-offset-4'>
              Talk to us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TurnIdeaIntoReality;
