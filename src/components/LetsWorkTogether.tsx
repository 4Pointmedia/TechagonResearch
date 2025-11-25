import { MessageCircle } from "lucide-react";

const LetsWorkTogether = () => {
  return (
    <section className='py-20 px-6 bg-[#16161E]'>
      <div className='max-w-4xl mx-auto text-center'>
        <h2 className='text-5xl md:text-4xl font-bold text-white mb-6'>
          Let’s <span className='text-yellow-400'>work together</span>
        </h2>
        <p className='text-xl text-white/70 mb-12'>
          Contact us to turn your ideas into reality
        </p>

        <div className='bg-linear-to-br from-[#16213e] to-[#0f172a] rounded-3xl border border-white/10 p-12 backdrop-blur-md'>
          <MessageCircle className='w-20 h-20 text-yellow-400 mx-auto mb-8' />
          <h3 className='text-3xl font-bold text-white mb-4'>
            Start the Conversation
          </h3>
          <p className='text-white/70 mb-10 max-w-2xl mx-auto'>
            Ready to transform your business? Let’s chat directly on
            WhatsApp for faster, more personalized service.
          </p>
          <a
            href='https://wa.me/5511999999999'
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-3 px-10 py-6 bg-green-500 text-white font-bold text-lg rounded-full hover:bg-green-400 transition shadow-2xl hover:shadow-green-500/25'
          >
            <MessageCircle className='w-6 h-6' />
            Chat on WhatsApp
          </a>
          <p className='mt-6 text-sm text-white/50'>
            Click to start a conversation with our team
          </p>
        </div>
      </div>
    </section>
  );
};

export default LetsWorkTogether;
