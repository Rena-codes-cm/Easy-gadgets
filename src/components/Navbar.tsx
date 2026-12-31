import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/#categories' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { totalItems, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const handleCategoriesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById('categories');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate('/');
    window.setTimeout(() => {
      document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop');
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#E8E8E5] bg-[#FAFAF8]/95 backdrop-blur-md'
          : 'border-[#E8E8E5] bg-[#FAFAF8]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="font-display shrink-0 whitespace-nowrap text-[1.125rem] font-semibold tracking-[-0.02em] text-[#191919] transition-opacity hover:opacity-80"
        >
          Easy Gadgets
        </Link>

        {/* Zone 2: Primary Navigation (5 concise single-line links) */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            if (link.to === '/#categories') {
              return (
                <a
                  key={link.label}
                  href="#categories"
                  onClick={handleCategoriesClick}
                  className="shrink-0 whitespace-nowrap text-sm font-medium text-[#666666] underline-offset-8 transition-colors duration-150 hover:text-[#191919] hover:underline"
                >
                  {link.label}
                </a>
              );
            }
            return (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap text-sm font-medium underline-offset-8 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#191919] underline decoration-[#4169E1] decoration-[1.5px]'
                      : 'text-[#666666] hover:text-[#191919] hover:underline'
                  }`
                }
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Action Controls (Search, Cart, Mobile Hamburger) */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={searchOpen ? 'Close product search' : 'Open product search'}
            aria-expanded={searchOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#191919] transition-colors duration-150 hover:bg-[#F3F2EE]"
          >
            {searchOpen ? (
              <X className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
            ) : (
              <Search className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping cart with ${totalItems} item${totalItems === 1 ? '' : 's'}`}
            className="relative flex h-10 items-center gap-1.5 rounded-full px-2.5 text-[#191919] transition-colors duration-150 hover:bg-[#F3F2EE]"
          >
            <ShoppingBag className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
            <span className="tabular-nums text-xs font-semibold text-[#191919]">
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#191919] transition-colors duration-150 hover:bg-[#F3F2EE] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Slide-down Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#E8E8E5] bg-[#FAFAF8] px-4 py-4 animate-fade-in sm:px-6 lg:px-8">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-[720px] items-center gap-3"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search headphones, smartwatches, keyboards, chargers..."
                aria-label="Search products"
                className="h-11 w-full rounded-lg border border-[#E8E8E5] bg-white pl-10 pr-4 text-sm text-[#191919] placeholder:text-[#777777] focus:border-[#4169E1] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-11 shrink-0 whitespace-nowrap rounded-lg bg-[#191919] px-5 text-sm font-medium text-[#FAFAF8] transition-colors duration-150 hover:bg-[#4169E1]"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E8E8E5] bg-[#FAFAF8] px-4 pb-6 pt-3 animate-fade-in md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#E8E8E5]">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                {link.to === '/#categories' ? (
                  <a
                    href="#categories"
                    onClick={handleCategoriesClick}
                    className="block py-3.5 text-base font-medium text-[#191919]"
                  >
                    {link.label}
                  </a>
                ) : (
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `block py-3.5 text-base font-medium ${
                        isActive ? 'text-[#4169E1]' : 'text-[#191919]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                )}
              </li>
            ))}
            <li>
              <Link
                to="/cart"
                className="flex items-center justify-between py-3.5 text-base font-medium text-[#191919]"
              >
                <span>Shopping Cart</span>
                <span className="tabular-nums text-sm text-[#666666]">{totalItems} items</span>
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
