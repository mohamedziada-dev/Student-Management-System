import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  const socials = [
    { Icon: FaFacebookF, href: "#", label: "Facebook" },
    { Icon: FaTwitter, href: "#", label: "Twitter" },
    { Icon: FaInstagram, href: "#", label: "Instagram" },
    { Icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  ];
  const payments = [FaCcVisa, FaCcMastercard, FaCcPaypal];

  return (
    <footer className="w-full mt-auto border-t transition-colors duration-300 bg-nav-bg text-app-text border-app-border">
      
      {/* Brand & Main Links Section */}
      <div className="mx-auto max-w-7xl px-6 py-6 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-brand transition-colors"
        >
          SmS
        </Link>
        
        <p className="text-xs sm:text-sm text-muted-text">
          Student Management & Commerce Platform
        </p>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-app-border transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col-reverse md:flex-row items-center justify-between gap-6 md:gap-4 text-center">
          
          {/* Copyright */}
          <p className="text-xs sm:text-sm font-medium text-muted-text">
            © {new Date().getFullYear()} SmS. All rights reserved.
          </p>

          {/* Payment methods */}
          <div className="flex items-center gap-5 text-2xl text-muted-text">
            {payments.map((Icon, i) => (
              <Icon
                key={i}
                className="hover:text-app-text transition-colors"
              />
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3 text-muted-text">
            {socials.map(({ Icon, href, label }, i) => (
              <a
                key={i}
                href={href}
                aria-label={label}
                className="p-2.5 rounded-lg bg-card-bg border border-app-border hover:text-brand transition-all active:scale-95"
              >
                <Icon className="text-sm" />
              </a>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
}