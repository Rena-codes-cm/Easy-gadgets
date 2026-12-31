import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ABOUT_IMAGE, HERO_IMAGE } from '../data/products';
import SafeImage from '../components/SafeImage';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Useful Innovation',
    description:
      'We skip gimmicky specs in favor of features that genuinely simplify daily routines — faster charging, quieter focus, and longer battery runtimes.',
  },
  {
    number: '02',
    title: 'Quiet Industrial Design',
    description:
      'Soft matte textures, anodized metals, and balanced proportions ensure every gadget looks composed on your desk long after unboxing.',
  },
  {
    number: '03',
    title: 'Honest Value',
    description:
      'By curating tightly and selling direct online, we offer dependable everyday electronics at fair, transparent prices in Indian Rupees.',
  },
];

export default function About() {
  useEffect(() => {
    document.title = 'About Us — Easy Gadgets';
  }, []);

  return (
    <div className="bg-[#FAFAF8]">
      {/* Intro */}
      <section className="border-b border-[#E8E8E5] bg-[#F3F2EE]/55">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="text-xs font-medium tracking-[0.06em] text-[#4169E1]">Our Story</p>
          <h1 className="font-display mt-3 max-w-3xl text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#191919] sm:text-5xl">
            Everyday technology curated with restraint and clarity.
          </h1>
          <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-[#666666] sm:text-lg">
            Easy Gadgets began with a simple observation: finding well-made, uncluttered electronics
            should not require sorting through hundreds of identical plastic accessories. We bring
            together dependable audio, wearables, charging hardware, and desk essentials in one calm
            storefront.
          </p>
        </div>
      </section>

      {/* Editorial Feature */}
      <section className="border-b border-[#E8E8E5]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F3F2EE]">
              <SafeImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#191919] sm:text-3xl">
              Built for modern work and unhurried living.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#666666] sm:text-base">
              Whether you are setting up a quiet home study, commuting across the city, or
              simplifying your travel pouch, every item in our catalog shares a cohesive standard:
              USB-C universality, tactile construction, and zero unnecessary noise.
            </p>
            <div className="mt-8">
              <Link
                to="/shop"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#191919] px-6 text-sm font-medium text-white transition-colors hover:bg-[#4169E1]"
              >
                <span>Explore the Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-b border-[#E8E8E5]">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#191919] sm:text-3xl">
            What Guides Our Selection
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-10 border-t border-[#E8E8E5] pt-10 md:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <div key={item.number}>
                <span className="tabular-nums text-xs font-medium text-[#4169E1]">
                  {item.number}
                </span>
                <h3 className="font-display mt-3 text-lg font-semibold text-[#191919]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#666666]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secondary Visual */}
      <section className="bg-[#F3F2EE]/55">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#191919] sm:text-3xl">
              Packaging that respects your space.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#666666] sm:text-base">
              We aim to keep every dispatch light and plastic-free, using recyclable molded fiber
              trays and concise setup cards instead of bloated manuals.
            </p>
            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-[#E8E8E5] bg-white px-6 text-sm font-medium text-[#191919] transition-colors hover:border-[#191919]"
              >
                Get in Touch
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F3F2EE]">
              <SafeImage
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
