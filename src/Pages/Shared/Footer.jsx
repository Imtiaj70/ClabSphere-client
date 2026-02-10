import {
  FaGithub,
  FaLinkedin,
  FaXTwitter,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa6";

import Logo from "./Logo";
import Container from "./Container";

const Footer = () => {
  return (
    <footer className="relative bg-[#17161A] text-gray-300">

      {/* Top gradient line (unique touch) */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#0b99ce] via-purple-500 to-pink-500" />

      <Container>
        {/* MAIN GRID */}
        <div className="pt-16 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* COLUMN 1 */}
          <div>
            <div className="mb-4">
              <Logo />
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              ClubSphere is a modern membership & event management platform
              designed for local clubs to grow, organize, and engage communities
              effortlessly.
            </p>
          </div>

          {/* COLUMN 2 */}
          <div>
            <h3 className="text-white font-semibold mb-4">Explore</h3>
            <ul className="space-y-3 text-sm">
              {[
                "Home",
                "Discover Clubs",
                "Upcoming Events",
                "Membership Plans",
                "How it Works",
              ].map((item) => (
                <li
                  key={item}
                  className="hover:text-[#0b99ce] transition cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-3 text-sm">
              {[
                "Privacy Policy",
                "Terms & Conditions",
                "Refund Policy",
                "Cookie Policy",
                "Support Center",
              ].map((item) => (
                <li
                  key={item}
                  className="hover:text-[#0b99ce] transition cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4 */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:support@clubsphere.com"
                  className="hover:text-[#0b99ce] transition"
                >
                  support@clubsphere.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+8801888213470"
                  className="hover:text-[#0b99ce] transition"
                >
                  +880 1888 213 470
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Dhaka,Bangladesh"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#0b99ce] transition"
                >
                  Dhaka, Bangladesh
                </a>
              </li>
            </ul>

            {/* SOCIAL ICONS */}
            <div className="flex gap-4 mt-6 text-lg">
              {[FaGithub, FaLinkedin, FaXTwitter, FaFacebook, FaInstagram].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="p-2 rounded-full bg-white/5 hover:bg-[#0b99ce] hover:text-white transition"
                  >
                    <Icon />
                  </a>
                )
              )}
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-gray-800 py-5 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} <span className="text-gray-300">ClubSphere</span>.  
          All rights reserved.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
