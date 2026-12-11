import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  { id: "01", title: "Creative Project 01", video: "/videos/portfolio-1.mp4" },
  { id: "02", title: "Creative Project 02", video: "/videos/portfolio-2.mp4" },
  { id: "03", title: "Creative Project 03", video: "/videos/portfolio-3.mp4" },
  { id: "04", title: "Creative Project 04", video: "/videos/portfolio-4.mp4" },
  { id: "05", title: "Creative Project 05", video: "/videos/portfolio-5.mp4" },
  { id: "06", title: "Creative Project 06", video: "/videos/portfolio-6.mp4" },
  { id: "07", title: "Creative Project 07", video: "/videos/portfolio-7.mp4" },
];

const Portfolio = () => {
  return (
    <section id="work" className="bg-[#171717] px-6 py-28 text-white lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#E9A3FF]">
            The creative showcase
          </p>

          <div className="grid gap-8 md:grid-cols-2 md:items-end">
            <h1 className="text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
              Ideas turned
              <span className="text-[#E9A3FF]"> into visuals.</span>
            </h1>

            <p className="max-w-lg text-base leading-8 text-white/55">
              Explore a selection of my creative work, from content creation to
              video production. Each project reflects my interest in
              storytelling, visual expression and creating content that
              connects.
            </p>
          </div>
        </motion.div>

        <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/70">
            Selected projects
          </p>

          <p className="text-sm text-[#E9A3FF]">07 Projects</p>
        </div>

        <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              className="group min-w-0"
            >
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#242424]">
                <video
                  controls
                  preload="metadata"
                  playsInline
                  className="aspect-[4/5] w-full object-cover"
                  src={project.video}
                >
                  Your browser does not support video playback.
                </video>

                <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#E9A3FF] px-4 py-2 text-xs font-bold text-[#171717]">
                  PROJECT {project.id}
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-bold text-white transition group-hover:text-[#E9A3FF]">
                    {project.title}
                  </p>

                  <p className="mt-1 text-sm text-white/40">
                    Content Creation & Video Production
                  </p>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#E9A3FF] transition group-hover:border-[#E9A3FF] group-hover:bg-[#E9A3FF] group-hover:text-[#171717]">
                  <Play size={16} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 rounded-3xl border border-white/10 bg-[#242424] px-7 py-12 text-center sm:px-12"
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#E9A3FF]">
            Have a project in mind?
          </p>

          <h2 className="mx-auto max-w-2xl text-3xl font-black leading-tight sm:text-4xl">
            Let's create something worth remembering.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/50">
            I'd love to collaborate with you and bring your next creative idea
            to life.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#E9A3FF] px-7 py-4 font-semibold text-[#171717] transition hover:bg-white"
          >
            Let's Work Together
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
