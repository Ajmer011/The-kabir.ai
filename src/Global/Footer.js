"use client";

import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  const socialLinks = [
    { name: "Facebook", url: "#", icon: "facebook" },
    { name: "Instagram", url: "#", icon: "instagram" },
    { name: "Twitter", url: "#", icon: "twitter" },
    { name: "YouTube", url: "#", icon: "youtube" },
  ];

  const footerLinks = [
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
    { name: "Explore History", url: "/map" },
    { name: "Blog", url: "/blogs" },
    { name: "Contact", url: "/contact" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", url: "/privacy-policy" },
    { name: "Terms & Conditions", url: "/terms-conditions" },
  ];

  return (
    <footer className="bg-[#2b2b2b] text-[#f5f5f5] pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Branding Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">
            Project <span className="text-[#c2634b]">Kabir</span>
          </h2>
          <p className="opacity-90 mb-6 text-lg">
            Exploring the rich cultural heritage.
          </p>

          {/* Social Icons */}
          <div className="flex justify-center gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                aria-label={link.name}
                className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#c2634b] transition-all"
              >
                {link.icon === "facebook" && (
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                  </svg>
                )}

                {link.icon === "instagram" && (
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5"/>
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
                    <circle cx="17.5" cy="6.5" r="1"/>
                  </svg>
                )}

                {link.icon === "twitter" && (
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 007.86 8v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5"/>
                  </svg>
                )}

                {link.icon === "youtube" && (
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22.54 6.42A2.78 2.78 0 0020.6 4.4C18.88 4 12 4 12 4S5.12 4 3.4 4.46A2.78 2.78 0 001.46 6.4 29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2A29 29 0 0023 11.75a29 29 0 00-.46-5.33z"/>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
                  </svg>
                )}
              </a>
            ))}
          </div>
        </div>

        {/* 3 Column Layout */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 relative after:absolute after:w-10 after:h-0.5 after:bg-[#c2634b] after:-bottom-2 after:left-0">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.url} className="opacity-80 hover:text-[#c2634b] transition">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 relative after:absolute after:w-10 after:h-0.5 after:bg-[#c2634b] after:-bottom-2 after:left-0">
              Contact Us
            </h3>
            <p className="opacity-80">Email: <a href="mailto:sagar@kabir-ai.com" className="hover:text-[#c2634b]">sagar@kabir-ai.com</a></p>
            <p className="opacity-80">Phone: +91 91763 96060</p>
            <p className="opacity-80 leading-relaxed">
              Address: ECHOSTORY EXPERIENCES PRIVATE LIMITED,
              ATLF JMD EMPIRE SQUARE, MR-01 3RD FLOOR SECTOR 28, DLF QE, Gurgaon - 122002, Haryana
            </p>
          </div>

          {/* App Download */}
          <div>
            <h3 className="text-lg font-bold mb-4 relative after:absolute after:w-10 after:h-0.5 after:bg-[#c2634b] after:-bottom-2 after:left-0">
              Download Our App
            </h3>
            <p className="opacity-80 mb-3">Explore history & heritage on the go.</p>

            <div className="flex flex-col space-y-3">
              <a href="#" className="bg-[#c2634b] hover:bg-[#ad5541] px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition">
                App Store
              </a>
              <a href="#" className="bg-[#c2634b] hover:bg-[#ad5541] px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition">
                Google Play
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-6">
          <p className="opacity-60 text-sm">&copy; {year} ECHOSTORY EXPERIENCES PRIVATE LIMITED. All Rights Reserved.</p>

          <ul className="flex gap-6 mt-4 md:mt-0 text-sm">
            {legalLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.url} className="opacity-60 hover:opacity-100">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </footer>
  );
}
