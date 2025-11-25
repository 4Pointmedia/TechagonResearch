import backgroundGrid from "../assets/images/heroBg.png";

const Hero = () => {
  return (
    <section className='relative min-h-screen flex items-center justify-center overflow-hidden'>
      {/* Background Grid Image */}
      <div
        className='absolute inset-0 bg-cover bg-center bg-no-repeat '
        style={{
          backgroundImage: `url(${backgroundGrid})`,
        }}
      />

      {/* Enhanced Radial Gradient Overlay */}
      <div
        className='absolute inset-0 pointer-events-none'
        style={{
          background: `
            radial-gradient(circle at center, #002672 0%, transparent 45%),
            radial-gradient(circle at center, #121314 30%, #000000 100%)
          `,
          mixBlendMode: "multiply",
        }}
      />

      {/* Content */}
      <div className='relative z-10 max-w-7xl mx-auto px-6 text-center'>
        <div className='text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-tight'>
          We transform ideas into
          <br />
          <span className='text-yellow-400'>digital experiences</span>
          that
          <br />
          shape the future
        </div>

        <p className='mt-6 text-[14px] md:text-[20px] text-white/70 max-w-4xl mx-auto'>
          We transform your ideas into impactful digital experiences
          through innovative design and cutting-edge development.
        </p>

        <div className='mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center'>
          <button className='px-6 py-3 text-[16px] bg-[#FED837] text-black font-bold text-lg rounded-[5px] hover:bg-yellow-300 transition shadow-xl transform hover:scale-105'>
            Start Project
          </button>
          <button className='px-6 py-3 border text-[16px] border-[#FED837] text-white font-semibold text-lg rounded-[5px] hover:bg-white/10 transition backdrop-blur-sm'>
            Learn More
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* <div className='absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce'>
        <div className='w-6 h-10 border-2 border-white/50 rounded-full flex justify-center'>
          <div className='w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse'></div>
        </div>
      </div> */}
    </section>
  );
};

export default Hero;
