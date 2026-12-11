import { motion } from "framer-motion";
import {
  Video,
  Clapperboard,
  Smartphone,
  Camera,
  Mic,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Video,
    title: "UGC Content Creation",
    description:
      "Authentic, relatable content that showcases products, communicates brand value and builds genuine audience connections.",
    number: "01",
  },
  {
    icon: Clapperboard,
    title: "Video Editing",
    description:
      "Turning raw footage into polished, engaging videos through thoughtful cuts, transitions, pacing and visual storytelling.",
    number: "02",
  },
  {
    icon: Smartphone,
    title: "Social Media Reels",
    description:
      "Creative short-form videos designed to capture attention, communicate ideas and encourage audience engagement.",
    number: "03",
  },
  {
    icon: Camera,
    title: "Product Photography",
    description:
      "Clean, creative product visuals that highlight details, showcase features and make products more appealing.",
    number: "04",
  },
  {
    icon: Mic,
    title: "Voiceovers",
    description:
      "Clear, expressive voiceovers that give videos personality and help brands communicate their message effectively.",
    number: "05",
  },
  {
    icon: Lightbulb,
    title: "Content Strategy",
    description:
      "Creative concepts, content ideas and direction shaped around brand objectives and the people they want to reach.",
    number: "06",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="bg-[#F7F7F7] px-6 py-28 text-[#171717] lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-8 md:grid-cols-2 md:items-end"
        >
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#8B48A0]">
              What I can do for you
            </p>

            <h1 className="text-4xl font-black leading-tight sm:text-6xl">
              Creative services,
              <span className="text-[#8B48A0]"> made for impact.</span>
            </h1>
          </div>

          <p className="max-w-lg text-base leading-8 text-[#171717]/60">
            Every brand has a story worth telling. I help bring those stories to
            life through creative concepts, engaging visuals and purposeful
            content production.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                className="group flex min-h-[290px] flex-col rounded-2xl border border-black/5 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-[#E9A3FF] hover:shadow-xl sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9A3FF]/30 text-[#8B48A0] transition group-hover:bg-[#171717] group-hover:text-[#E9A3FF]">
                    <Icon size={25} />
                  </div>

                  <span className="text-sm font-semibold text-black/30">
                    {service.number}
                  </span>
                </div>

                <h2 className="mt-9 text-xl font-bold">{service.title}</h2>

                <p className="mt-4 text-sm leading-7 text-black/55">
                  {service.description}
                </p>

                <div className="mt-auto flex justify-end pt-5">
                  <ArrowUpRight
                    size={20}
                    className="text-[#8B48A0] transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 rounded-3xl bg-[#171717] px-7 py-12 text-center text-white sm:px-12"
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#E9A3FF]">
            Let's collaborate
          </p>

          <h2 className="mx-auto max-w-2xl text-3xl font-black leading-tight sm:text-4xl">
            Have an idea? Let's bring it to life.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55">
            Tell me about your brand, your vision or the project you have in
            mind. Let's create something meaningful together.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#E9A3FF] px-7 py-4 font-semibold text-[#171717] transition hover:bg-white"
          >
            Discuss a Project
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
