import { motion } from "framer-motion";
import { ArrowRight, Video, Camera, Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "../sections/Hero";

const creativeAreas = [
  {
    icon: Video,
    title: "Content Creation",
    description: "Creating engaging content that brings brand ideas to life.",
  },
  {
    icon: Camera,
    title: "Visual Storytelling",
    description: "Capturing moments and communicating stories through visuals.",
  },
  {
    icon: Lightbulb,
    title: "Creative Direction",
    description: "Turning concepts and ideas into meaningful content.",
  },
];

const Home = () => {
  return (
    <>
      <Hero />

      <section className="bg-[#F7F7F7] px-6 py-20 text-[#171717] lg:px-12">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-12 max-w-2xl"
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#8B48A0]">
              What I bring to the table
            </p>

            <h2 className="text-3xl font-black leading-tight sm:text-4xl">
              Creative ideas.
              <span className="text-[#8B48A0]"> Meaningful content.</span>
            </h2>

            <p className="mt-5 leading-8 text-[#171717]/60">
              I combine creativity, storytelling and visual production to create
              content that helps brands connect with their audiences.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {creativeAreas.map((area, index) => {
              const Icon = area.icon;

              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="rounded-2xl border border-black/5 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9A3FF]/30 text-[#8B48A0]">
                    <Icon size={24} />
                  </div>

                  <h3 className="mb-3 text-xl font-bold">{area.title}</h3>

                  <p className="text-sm leading-7 text-[#171717]/60">
                    {area.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#171717] p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div>
              <h3 className="text-2xl font-black">
                Want to see what I create?
              </h3>

              <p className="mt-2 text-sm leading-7 text-white/50">
                Explore a selection of my creative projects and video work.
              </p>
            </div>

            <Link
              to="/portfolio"
              className="flex shrink-0 items-center gap-2 rounded-full bg-[#E9A3FF] px-6 py-3 font-semibold text-[#171717] transition hover:bg-white"
            >
              Explore My Work
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
