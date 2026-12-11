import { Mail, Phone, MessageCircle, Camera, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  const contactOptions = [
    {
      title: "Email",
      detail: "obasichibuike210@gmail.com",
      description: "For collaborations and business enquiries.",
      icon: Mail,
      link: "mailto:obasichibuike210@gmail.com",
    },
    {
      title: "Call Me",
      detail: "08164946227",
      description: "Let’s discuss your next creative project.",
      icon: Phone,
      link: "tel:+2348164946227",
    },
    {
      title: "WhatsApp",
      detail: "Chat with me directly",
      description: "Reach out for quick conversations and enquiries.",
      icon: MessageCircle,
      link: "https://wa.me/2348164946227",
    },
    {
      title: "Instagram",
      detail: "@obasi_kal",
      description: "Follow my creative journey and latest content.",
      icon: Camera,
      link: "https://www.instagram.com/obasi_kal/",
    },
  ];

  return (
    <section className="min-h-screen bg-[#F7F7F7] px-6 pb-24 pt-36 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#8B48A0]">
            Get in touch
          </p>

          <h1 className="text-5xl font-black leading-tight tracking-tight text-[#171717] sm:text-6xl lg:text-7xl">
            Have a project
            <span className="text-[#8B48A0]"> in mind?</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-[#171717]/60">
            I'd love to hear about your ideas, discuss collaborations, and
            explore how we can create content that connects with your audience.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {contactOptions.map((option, index) => {
            const Icon = option.icon;

            return (
              <motion.a
                key={option.title}
                href={option.link}
                target={
                  option.title === "WhatsApp" || option.title === "Instagram"
                    ? "_blank"
                    : undefined
                }
                rel={
                  option.title === "WhatsApp" || option.title === "Instagram"
                    ? "noreferrer"
                    : undefined
                }
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-3xl border border-black/5 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9A3FF]/30 text-[#8B48A0]">
                    <Icon size={25} />
                  </div>

                  <ArrowUpRight
                    size={22}
                    className="text-[#171717]/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8B48A0]"
                  />
                </div>

                <h2 className="mt-8 text-2xl font-bold text-[#171717]">
                  {option.title}
                </h2>

                <p className="mt-2 font-semibold text-[#8B48A0]">
                  {option.detail}
                </p>

                <p className="mt-4 text-sm leading-7 text-[#171717]/50">
                  {option.description}
                </p>
              </motion.a>
            );
          })}
        </div>

        <div className="mt-16 rounded-3xl bg-[#171717] px-8 py-12 text-center text-white sm:px-12">
          <h2 className="text-3xl font-black sm:text-4xl">
            Let's create something meaningful.
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-white/55">
            Have a brand, product, or idea you'd love to bring to life? Let's
            make it happen.
          </p>

          <a
            href="mailto:obasichibuike210@gmail.com"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#E9A3FF] px-7 py-4 font-semibold text-[#171717] transition hover:bg-white"
          >
            Send Me an Email
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
