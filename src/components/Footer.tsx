import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E8E8E5] bg-[#F3F2EE] text-[#191919]">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Description */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="font-display text-xl font-semibold tracking-[-0.02em] text-[#191919]"
            >
              Easy Gadgets
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#666666]">
              Thoughtfully selected electronics, minimalist audio, and everyday desk essentials
              engineered to simplify modern living without unnecessary clutter.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 text-sm text-[#666666]">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#777777]" aria-hidden="true" />
                <span>hello@easygadgets.example</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#777777]" aria-hidden="true" />
                <span className="tabular-nums">+91 80 4123 4567 (Placeholder)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#777777]" aria-hidden="true" />
                <span>Indiranagar, Bengaluru, India</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-display text-sm font-semibold text-[#191919]">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#666666]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#191919]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition-colors hover:text-[#191919]">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=audio-headphones"
                  className="transition-colors hover:text-[#191919]"
                >
                  Audio &amp; Headphones
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=smart-watches"
                  className="transition-colors hover:text-[#191919]"
                >
                  Smart Watches
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=computer-accessories"
                  className="transition-colors hover:text-[#191919]"
                >
                  Desk Essentials
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#191919]">Customer Care</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#666666]">
              <li>
                <Link to="/cart" className="transition-colors hover:text-[#191919]">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#191919]">
                  About Easy Gadgets
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#191919]">
                  Contact &amp; Inquiries
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#191919]">
                  Shipping &amp; Returns Info
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#191919]">
                  Warranty Standards
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-[#191919]">Connect</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#666666]">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[#191919]"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[#191919]"
                >
                  X (Twitter)
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[#191919]"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[#191919]"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#E8E8E5] pt-8 text-xs text-[#666666] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Easy Gadgets. All rights reserved.</p>
          <p>Static storefront preview · Prices shown in Indian Rupees (INR).</p>
        </div>
      </div>
    </footer>
  );
}
