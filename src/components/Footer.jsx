import { Instagram, ArrowUpRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "My Work", path: "/portfolio" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#171717] px-6 pb-8 pt-16 text-white lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link to="/" className="text-2xl font-black">
              CCO<span className="text-[#E9A3FF]">.</span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/45">
              Creating meaningful visual stories through content creation, video
              editing and creative storytelling.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-[#E9A3FF]">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="w-fit text-sm text-white/55 transition hover:text-[#E9A3FF]"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-[#E9A3FF]">
              Let's Connect
            </h3>

            <a
              href="mailto:obasichibuike210@gmail.com"
              className="flex items-center gap-3 text-sm text-white/55 transition hover:text-[#E9A3FF]"
            >
              <Mail size={17} />
              Email Me
              <ArrowUpRight size={14} />
            </a>

            <a
              href="https://www.instagram.com/obasi_kal/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex items-center gap-3 text-sm text-white/55 transition hover:text-[#E9A3FF]"
            >
              <Instagram size={17} />
              @obasi_kal
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-sm sm:flex-row sm:items-center">
          <p className="text-white/40">
            © {new Date().getFullYear()} Chibuike Caleb Obasi. All rights
            reserved.
          </p>

          <p className="text-white/40">Made with creativity.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
