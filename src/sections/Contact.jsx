import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MessageCircle,
  Instagram,
  ArrowUpRight,
} from "lucide-react";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "obasichibuike210@gmail.com",
    description: "For enquiries and collaboration proposals.",
    href: "mailto:obasichibuike210@gmail.com",
  },
  {
    icon: Phone,
    label: "Call",
    value: "08164946227",
    description: "Reach me directly by phone.",
    href: "tel:+2348164946227",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Start a conversation",
    description: "Send me a message about your project.",
    href: "https://wa.me/2348164946227",
    external: true,
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@obasi_kal",
    description: "Connect with me and explore my updates.",
    href: "https://www.instagram.com/obasi_kal/",
    external: true,
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-[#171717] px-6 py-28 text-white lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#E9A3FF]">
            Let's work together
          </p>

          <h1 className="max-w-4xl text-5xl font-black leading-tight sm:text-7xl">
            Have a story to tell?
            <span className="text-[#E9A3FF]"> Let's create it.</span>
          </h1>

          <div className="mt-8 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-xl leading-8 text-white/55">
              Whether you're a brand looking for a creative partner, a business
              with a project in mind or someone interested in collaborating, I'd
              love to hear from you.
            </p>

            <span className="text-sm font-semibold text-[#E9A3FF]">
              Chibuike Caleb Obasi · Available for collaborations
            </span>
          </div>
        </motion.div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <motion.a
                key={contact.label}
                href={contact.href}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noreferrer" : undefined}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex min-h-[250px] flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#E9A3FF]/60 hover:bg-white/[0.06]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9A3FF]/15 text-[#E9A3FF] transition group-hover:bg-[#E9A3FF] group-hover:text-[#171717]">
                    <Icon size={23} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-white/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#E9A3FF]"
                  />
                </div>

                <div className="mt-auto pt-10">
                  <p className="text-sm text-white/40">{contact.label}</p>

                  <p className="mt-2 break-all font-bold">{contact.value}</p>

                  <p className="mt-3 text-xs leading-6 text-white/40">
                    {contact.description}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>

        <div className="mt-20 border-t border-white/10 pt-10 text-center">
          <h2 className="text-2xl font-black sm:text-3xl">
            Good ideas deserve to be brought to life.
          </h2>

          <p className="mt-4 text-sm leading-7 text-white/45">
            I look forward to hearing from you.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
