import { Globe, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <header className=' w-full bg-[#121314] backdrop-blur-md border-b border-white/10'>
      <div className='max-w-7xl mx-auto px-6 py-5 flex items-center justify-between'>
        {/* Logo */}
        <div className='text-4xl font-extrabold text-white'>
          Techagon
        </div>

        {/* Desktop Navigation */}
        <div className='flex items-center'>
          <nav className='hidden md:flex items-center gap-8 text-white/80 text-[16px] font-bold mr-8 '>
            <a href='#' className='hover:text-white transition'>
              Services
            </a>
            <a href='#' className='hover:text-white transition'>
              Projects
            </a>
            <a href='#' className='hover:text-white transition'>
              Technologies
            </a>
          </nav>

          <div className='flex items-center gap-4'>
            {/* Contact Us Button */}
            <button className='hidden md:block px-6 py-3 text-[16px] bg-[#FED837] text-black font-bold rounded-[5px] hover:bg-yellow-300 transition shadow-lg'>
              Contact Us
            </button>

            {/* Language Toggle */}
            <button className='flex items-center gap-2 px-6 py-3 text-white/80 hover:text-white transition  bg-[#002672] rounded-full'>
              <Globe className='w-5 h-5 text-[#FED837]' />
              <span className='text-sm font-bold text-[16px]'>
                EN
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className='md:hidden text-white'
            >
              {mobileMenuOpen ? (
                <X className='w-6 h-6' />
              ) : (
                <Menu className='w-6 h-6' />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className='md:hidden bg-black/95 border-t border-white/10'>
          <div className='px-6 py-8 flex flex-col gap-6 text-white text-lg font-medium'>
            <a href='#' className='hover:text-yellow-400 transition'>
              Services
            </a>
            <a href='#' className='hover:text-yellow-400 transition'>
              Projects
            </a>
            <a href='#' className='hover:text-yellow-400 transition'>
              Technologies
            </a>
            <button className='w-full py-4 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-300 transition'>
              Contact Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
