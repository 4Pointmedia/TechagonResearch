// components/Footer.tsx
import React from "react";
import {
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className='bg-black border-t border-white/10 py-16 px-6'>
      <div className='max-w-7xl mx-auto grid md:grid-cols-4 gap-10'>
        {/* Brand */}
        <div>
          <h2 className='text-3xl font-bold text-white mb-4'>
            Techagon
          </h2>
          <p className='text-white/60'>
            Creating digital experiences that connect with your
            audience.
          </p>
          <div className='flex gap-4 mt-6'>
            <a
              href='#'
              className='text-white/60 hover:text-yellow-400 transition'
            >
              <Instagram className='w-6 h-6' />
            </a>
            <a
              href='#'
              className='text-white/60 hover:text-yellow-400 transition'
            >
              <Linkedin className='w-6 h-6' />
            </a>
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 className='font-semibold text-white mb-4'>Company</h4>
          <ul className='space-y-3 text-white/60'>
            <li>
              <a
                href='#'
                className='hover:text-yellow-400 transition'
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href='#'
                className='hover:text-yellow-400 transition'
              >
                Blog
              </a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className='font-semibold text-white mb-4'>Services</h4>
          <ul className='space-y-3 text-white/60'>
            <li>
              <a
                href='#'
                className='hover:text-yellow-400 transition'
              >
                Web Development
              </a>
            </li>
            <li>
              <a
                href='#'
                className='hover:text-yellow-400 transition'
              >
                Mobile Development
              </a>
            </li>
            <li>
              <a
                href='#'
                className='hover:text-yellow-400 transition'
              >
                UI/UX Design
              </a>
            </li>
            <li>
              <a
                href='#'
                className='hover:text-yellow-400 transition'
              >
                Consulting
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className='font-semibold text-white mb-4'>Contact</h4>
          <ul className='space-y-4 text-white/60'>
            <li className='flex items-center gap-3'>
              <MapPin className='w-5 h-5 text-yellow-400' />
              Recife / São Paulo
            </li>
            <li className='flex items-center gap-3'>
              <Mail className='w-5 h-5 text-yellow-400' />
              contato@techagon.tech
            </li>
            <li className='flex items-center gap-3'>
              <Phone className='w-5 h-5 text-yellow-400' />
              +55 (81) 9952-1892
            </li>
          </ul>
        </div>
      </div>

      <div className='max-w-7xl mx-auto mt-16 pt-8 border-t border-white flex flex-col md:flex-row justify-between items-center text-white/40 text-sm'>
        <p>© 2025 Techagon. All rights reserved.</p>
        <div className='flex gap-6 mt-4 md:mt-0'>
          <a href='#' className='hover:text-yellow-400 transition'>
            Privacy Policy
          </a>
          <a href='#' className='hover:text-yellow-400 transition'>
            Terms of Service
          </a>
          <a href='#' className='hover:text-yellow-400 transition'>
            Cookie Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
