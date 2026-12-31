import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import {
  CATEGORIES,
  HERO_IMAGE,
  PRODUCTS,
  PROMO_IMAGE,
  TESTIMONIALS,
  WHY_CHOOSE_ITEMS,
} from '../data/products';
import ProductGrid from '../components/ProductGrid';
import SafeImage from '../components/SafeImage';

export default function Home() {
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  useEffect(() => {
    document.title = 'Easy Gadgets — Technology Made Simple';
  }, []);

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  const handleDiscoverMore = () => {
    document.getElementById('featured-products')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed) {
      setNewsletterError('Please enter your email address.');
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubscribed(true);
    setEmail('');
  };

  return (
    <div className="bg-[#FAFAF8]">
      {/* 1. Editorial Split Hero */}
      <section className="border-b border-[#E8E8E5]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center lg:col-span-5">
            <h1 className="font-display text-[clamp(2.5rem,4.6vw,4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#191919]">
              Technology Made Simple.
            </h1>
            <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-[#666666] sm:text-lg">
              Discover innovative gadgets and everyday essentials designed to make life smarter.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/shop"
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#191919] px-7 text-sm font-medium text-[#FAFAF8] transition-colors duration-150 hover:bg-[#4169E1]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={handleDiscoverMore}
                className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-lg border border-[#E8E8E5] bg-white px-7 text-sm font-medium text-[#191919] transition-colors duration-150 hover:border-[#191919]"
              >
                Discover More
              </button>
            </div>
            <p className="mt-10 border-t border-[#E8E8E5] pt-6 text-xs text-[#666666]">
              Thoughtful materials · Transparent INR pricing · 2-year Easy Gadgets warranty
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F3F2EE] lg:h-full lg:min-h-[460px] lg:aspect-auto">
              <SafeImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                loading="eager"
                className="h-full w-full object-cover object-right"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Categories */}
      <section id="categories" className="scroll-mt-20 border-b border-[#E8E8E5] bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#191919] sm:text-3xl">
                Shop by Category
              </h2>
              <p className="mt-2 max-w-[54ch] text-sm text-[#666666] sm:text-base">
                Browse thoughtfully grouped essentials tailored for focus, mobility, and calm living.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#4169E1] hover:underline"
            >
              <span>View all products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                to={`/shop?category=${category.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#E8E8E5] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#191919]/25 hover:shadow-[0_10px_28px_-14px_rgba(25,25,25,0.12)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F3F2EE]">
                  <SafeImage
                    src={category.image}
                    alt={category.imageAlt}
                    fallbackTitle={category.name}
                    objectPosition={category.imagePosition}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 items-center justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-[#191919] transition-colors group-hover:text-[#4169E1]">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#666666]">
                      {category.description}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#777777] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#4169E1]"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Products */}
      <section
        id="featured-products"
        className="scroll-mt-20 border-b border-[#E8E8E5] bg-[#F3F2EE]/55"
      >
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#191919] sm:text-3xl">
                Featured Collection
              </h2>
              <p className="mt-2 max-w-[54ch] text-sm text-[#666666] sm:text-base">
                Signature audio, titanium wearables, and tactile workspace tools ready to ship.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#191919] hover:text-[#4169E1]"
            >
              <span>Browse full catalog ({PRODUCTS.length})</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10">
            <ProductGrid products={featuredProducts} columns={3} />
          </div>
        </div>
      </section>

      {/* 4. Editorial Promotional Banner */}
      <section className="border-b border-[#E8E8E5] bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl bg-[#191919] text-[#FAFAF8] lg:grid-cols-12">
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-5 lg:p-14">
              <p className="text-xs font-medium tracking-[0.06em] text-[#A9B8F5]">
                Workspace Edit
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-[-0.02em] text-[#FAFAF8] sm:text-4xl">
                Upgrade Your Everyday.
              </h2>
              <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-[#FAFAF8]/75 sm:text-base">
                Replace tangled wires and bulky plastic gear with quiet, durable tools crafted from
                brushed aluminum, woven textiles, and matte finishes.
              </p>
              <div className="mt-8">
                <Link
                  to="/shop?category=computer-accessories"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#FAFAF8] px-6 text-sm font-medium text-[#191919] transition-colors hover:bg-[#4169E1] hover:text-white"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="aspect-[16/10] w-full bg-[#F3F2EE] lg:col-span-7 lg:aspect-auto">
              <SafeImage
                src={PROMO_IMAGE.src}
                alt={PROMO_IMAGE.alt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Easy Gadgets */}
      <section className="border-b border-[#E8E8E5] bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#191919] sm:text-3xl">
              Why Choose Easy Gadgets
            </h2>
            <p className="mt-2 text-sm text-[#666666] sm:text-base">
              Built around straightforward engineering, fair pricing, and responsive service.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-[#E8E8E5] pt-10 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.number}>
                <span className="tabular-nums text-xs font-medium text-[#4169E1]">
                  {item.number}
                </span>
                <h3 className="font-display mt-2.5 text-base font-semibold text-[#191919]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Customer Testimonials */}
      <section className="border-b border-[#E8E8E5] bg-[#F3F2EE]/55">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#191919] sm:text-3xl">
                Trusted by Everyday Creators
              </h2>
              <p className="mt-2 text-sm text-[#666666] sm:text-base">
                Feedback from designers, engineers, and architects using Easy Gadgets daily.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex h-full flex-col justify-between rounded-xl border border-[#E8E8E5] bg-white p-7"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-[#191919]" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#191919] text-[#191919]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-5 text-sm leading-relaxed text-[#191919] sm:text-[0.95rem]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-[#E8E8E5] pt-4">
                  <p className="font-display text-sm font-semibold text-[#191919]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#666666]">
                    {item.role} · {item.city}
                  </p>
                  <p className="mt-1 text-xs text-[#4169E1]">{item.productPurchased}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Newsletter Subscription */}
      <section className="bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#191919] sm:text-3xl">
              Stay in the Loop
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#666666] sm:text-base">
              Receive occasional notes on new product releases, restocks, and thoughtful desk guides.
              No daily clutter.
            </p>

            {newsletterSubscribed ? (
              <div
                className="mt-8 inline-flex items-center gap-2.5 rounded-xl border border-[#E8E8E5] bg-[#F3F2EE] px-5 py-3.5 text-sm text-[#191919]"
                role="status"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4169E1]" aria-hidden="true" />
                <span>
                  Email validated. Connect a newsletter provider (such as Mailchimp or Buttondown) to
                  save live sign-ups.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (newsletterError) setNewsletterError('');
                  }}
                  placeholder="you@example.com"
                  className="h-12 flex-1 rounded-lg border border-[#E8E8E5] bg-white px-4 text-sm text-[#191919] placeholder:text-[#777777] focus:border-[#4169E1] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-12 shrink-0 whitespace-nowrap rounded-lg bg-[#191919] px-6 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#4169E1]"
                >
                  Subscribe
                </button>
              </form>
            )}

            {newsletterError && (
              <p className="mt-3 text-xs font-medium text-[#B42318]" role="alert">
                {newsletterError}
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
