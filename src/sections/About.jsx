import { motion } from "framer-motion";
import { Camera, Clapperboard, Lightbulb } from "lucide-react";

const creativeApproach = [
  {
    icon: Camera,
    title: "Visual Storytelling",
    description:
      "I use visuals to communicate ideas, capture attention and create memorable experiences.",
  },
  {
    icon: Clapperboard,
    title: "Creative Production",
    description:
      "From concept to final edit, I enjoy bringing creative ideas to life through content.",
  },
  {
    icon: Lightbulb,
    title: "Purposeful Creativity",
    description:
      "I believe great content should do more than look good. It should connect with people.",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#F7F7F7] px-6 py-28 text-[#171717] lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative h-[450px] overflow-hidden rounded-[2rem] bg-[#E9A3FF] sm:h-[550px]"
          >
            <img
              src="/images/caleb-profile.jpeg"
              alt="Chibuike Caleb Obasi"
              className="h-full w-full object-cover object-center"
            />

            <span className="absolute bottom-8 left-8 rounded-full bg-[#171717] px-5 py-3 text-sm font-semibold text-white">
              The creative behind the content.
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#8B48A0]">
              A little about me
            </p>

            <h1 className="text-4xl font-black leading-tight sm:text-5xl">
              Creativity has always been part of my story.
            </h1>

            <div className="mt-8 space-y-5 text-base leading-8 text-[#171717]/65">
              <p>
                My creative journey started when I was 12. My dad brought home a
                toy digital camera, and I became fascinated by the idea of
                capturing moments. Even when I wasn't taking pictures, I was
                imagining scenes, stories and moments I wanted to bring to life.
              </p>

              <p>
                That childhood curiosity gradually grew into a passion for
                visual storytelling, content creation and video editing. Today,
                I create engaging content that helps brands communicate their
                stories, showcase their products and connect with people.
              </p>

              <p>
                I enjoy exploring ideas, experimenting with creative approaches
                and finding interesting ways to turn concepts into visual
                experiences.
              </p>

              <p>
                For me, every piece of content is an opportunity to turn an idea
                into something people can see, feel and remember.
              </p>
            </div>

            <p className="mt-8 text-xl font-bold">
              I'm Caleb. Let's tell stories that matter.
            </p>
          </motion.div>
        </div>

        <div className="mt-28">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 max-w-2xl"
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#8B48A0]">
              How I think creatively
            </p>

            <h2 className="text-3xl font-black leading-tight sm:text-4xl">
              More than creating content.
              <span className="text-[#8B48A0]"> Creating connections.</span>
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {creativeApproach.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="rounded-2xl border border-black/5 bg-white p-7"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9A3FF]/30 text-[#8B48A0]">
                    <Icon size={24} />
                  </div>

                  <h3 className="mb-3 text-xl font-bold">{item.title}</h3>

                  <p className="text-sm leading-7 text-[#171717]/60">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
