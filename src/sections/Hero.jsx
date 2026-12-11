import { ArrowUpRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#171717] px-6 pb-20 pt-32 lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-6 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-[#E9A3FF]">
            <span className="h-2 w-2 rounded-full bg-[#F4A340]" />
            UGC Creator · Video Editor · Creative
          </p>

          <h1 className="max-w-3xl text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
            I create content
            <span className="text-[#E9A3FF]"> that connects.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-white/60">
            I'm Chibuike Caleb Obasi, a UGC creator and creative content
            specialist passionate about visual storytelling and bringing brand
            ideas to life.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/portfolio"
              className="flex items-center gap-2 rounded-full bg-[#E9A3FF] px-7 py-4 font-semibold text-[#171717] transition hover:bg-white"
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/about"
              className="flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-[#E9A3FF] hover:text-[#E9A3FF]"
            >
              <Play size={16} />
              Get to Know Me
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-[#242424]"
        >
          <img
            src="/images/caleb-profile.jpeg"
            alt="Chibuike Caleb Obasi"
            className="h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          <span className="absolute right-6 top-6 rounded-full bg-[#F4A340] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#171717]">
            Let's Create
          </span>

          <p className="absolute bottom-7 left-7 text-xl font-bold text-white">
            Behind every story is a creative mind.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
