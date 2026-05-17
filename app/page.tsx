"use client";
import { useState } from "react";

const menuCategories = [
  {
    name: "Espresso Drinks",
    desc: "Lattes, cortados, cappuccinos, and seasonal espresso specials made to order.",
    img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=80",
  },
  {
    name: "Iced & Cold Brew",
    desc: "Cold brew steeped 18 hours, iced lattes, and chilled seasonal drinks.",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80",
  },
  {
    name: "Frozen Drinks",
    desc: "Blended coffee and non-coffee frozen drinks, available in seasonal flavors.",
    img: "https://images.unsplash.com/photo-1570197571499-166b36435e9f?w=600&q=80",
  },
  {
    name: "Teas & Non-Coffee",
    desc: "Matcha lattes, herbal teas, steamers, and hot chocolate.",
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80",
  },
  {
    name: "Pastries & Bites",
    desc: "A rotating selection of fresh baked goods available daily.",
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80",
  },
  {
    name: "Bloom Bar",
    desc: "Build your own bouquet from our daily selection of fresh stems and greenery.",
    img: "https://images.unsplash.com/photo-1487530811015-780c66a26e80?w=600&q=80",
  },
];

export default function Home() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-stone-50">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-stone-50/95 backdrop-blur border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          <a href="#home" className="text-xl font-semibold text-stone-800 tracking-wide" style={{ fontFamily: "var(--font-heading), serif" }}>
            Blooms & Brew
          </a>
          <div className="hidden md:flex items-center gap-10 text-sm text-stone-500 tracking-wide">
            <a href="#menu" className="hover:text-stone-800 transition-colors">Menu</a>
            <a href="#about" className="hover:text-stone-800 transition-colors">About</a>
            <a href="#visit" className="hover:text-stone-800 transition-colors">Visit</a>
            <a href="#visit" className="border border-stone-800 text-stone-800 px-5 py-2 text-xs tracking-widest uppercase hover:bg-stone-800 hover:text-white transition-colors">Find Us</a>
          </div>
          <button className="md:hidden text-stone-600" onClick={() => setNavOpen(!navOpen)}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {navOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
        {navOpen && (
          <div className="md:hidden bg-stone-50 border-t border-stone-200 px-6 py-5 flex flex-col gap-5 text-sm text-stone-500 tracking-wide">
            <a href="#menu" onClick={() => setNavOpen(false)} className="hover:text-stone-800 transition-colors">Menu</a>
            <a href="#about" onClick={() => setNavOpen(false)} className="hover:text-stone-800 transition-colors">About</a>
            <a href="#visit" onClick={() => setNavOpen(false)} className="hover:text-stone-800 transition-colors">Visit</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="relative h-screen flex items-end pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80"
            alt="Blooms and Brew coffee shop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-stone-900/40" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
          <p className="text-stone-300 text-xs tracking-widest uppercase mb-3">Corpus Christi, Texas</p>
          <h1 className="text-5xl md:text-7xl font-semibold text-white leading-tight max-w-2xl" style={{ fontFamily: "var(--font-heading), serif" }}>
            Blooms & Brew
          </h1>
          <p className="text-stone-300 mt-4 text-base max-w-sm">
            Coffee shop and bloom bar. Southside of Corpus Christi.
          </p>
          <div className="flex gap-4 mt-8">
            <a href="#menu" className="bg-white text-stone-800 px-6 py-3 text-xs tracking-widest uppercase font-medium hover:bg-stone-100 transition-colors">Our Menu</a>
            <a href="#visit" className="border border-white text-white px-6 py-3 text-xs tracking-widest uppercase font-medium hover:bg-white hover:text-stone-800 transition-colors">Visit Us</a>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="text-stone-400 text-xs tracking-widest uppercase mb-3">What We Offer</p>
          <h2 className="text-4xl md:text-5xl font-semibold text-stone-800" style={{ fontFamily: "var(--font-heading), serif" }}>Menu</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-200">
          {menuCategories.map((cat) => (
            <div key={cat.name} className="bg-stone-50 group overflow-hidden">
              <div className="overflow-hidden h-52">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-stone-800 mb-2" style={{ fontFamily: "var(--font-heading), serif" }}>{cat.name}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{cat.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-stone-400 text-xs mt-6">Menu and seasonal offerings vary. Follow us on Instagram for daily specials.</p>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80"
              alt="Inside Blooms and Brew"
              className="w-full h-96 object-cover"
            />
          </div>
          <div>
            <p className="text-stone-400 text-xs tracking-widest uppercase mb-3">About Us</p>
            <h2 className="text-4xl md:text-5xl font-semibold text-stone-800 mb-6" style={{ fontFamily: "var(--font-heading), serif" }}>
              Blooms & Brew
            </h2>
            <p className="text-stone-500 leading-relaxed text-sm mb-4">
              Blooms & Brew is a coffee shop and bloom bar located on the Southside of Corpus Christi. We opened in 2026 with the goal of creating a welcoming space where great coffee and fresh flowers come together.
            </p>
            <p className="text-stone-500 leading-relaxed text-sm">
              Our Bloom Bar lets you pick your own stems and build a custom bouquet to take home — something we believe makes every visit a little more special.
            </p>
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="text-stone-400 text-xs tracking-widest uppercase mb-3">Come See Us</p>
          <h2 className="text-4xl md:text-5xl font-semibold text-stone-800" style={{ fontFamily: "var(--font-heading), serif" }}>Visit</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-px bg-stone-200">
          <div className="bg-stone-50 p-10">
            <h3 className="text-lg font-semibold text-stone-800 mb-5" style={{ fontFamily: "var(--font-heading), serif" }}>Hours</h3>
            <div className="space-y-3 text-sm text-stone-500">
              <div className="flex justify-between border-b border-stone-100 pb-3">
                <span>Monday – Wednesday</span>
                <span className="text-stone-700">7am – 2pm</span>
              </div>
              <div className="flex justify-between border-b border-stone-100 pb-3">
                <span>Thursday – Friday</span>
                <span className="text-stone-700">7am – 5pm</span>
              </div>
              <div className="flex justify-between border-b border-stone-100 pb-3">
                <span>Saturday</span>
                <span className="text-stone-700">8am – 4pm</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-stone-400">Closed</span>
              </div>
            </div>
          </div>
          <div className="bg-stone-50 p-10">
            <h3 className="text-lg font-semibold text-stone-800 mb-5" style={{ fontFamily: "var(--font-heading), serif" }}>Location</h3>
            <p className="text-stone-500 text-sm leading-relaxed mb-4">
              5922 Yorktown Blvd, Suite 112<br />
              Corpus Christi, TX 78414
            </p>
            <a
              href="https://maps.google.com/?q=5922+Yorktown+Blvd+112+Corpus+Christi+TX"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-widest uppercase text-stone-800 border-b border-stone-800 pb-0.5 hover:text-stone-500 hover:border-stone-500 transition-colors"
            >
              Get Directions
            </a>
          </div>
          <div className="bg-stone-50 p-10">
            <h3 className="text-lg font-semibold text-stone-800 mb-5" style={{ fontFamily: "var(--font-heading), serif" }}>Contact</h3>
            <div className="space-y-3 text-sm text-stone-500">
              <p>For questions or event inquiries, reach us on Instagram or through our social channels.</p>
              <a
                href="https://instagram.com/blooms_brewcc"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs tracking-widest uppercase text-stone-800 border-b border-stone-800 pb-0.5 w-fit hover:text-stone-500 hover:border-stone-500 transition-colors"
              >
                @blooms_brewcc
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-800 text-stone-400 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8">
          <div>
            <p className="text-white font-semibold text-lg mb-1" style={{ fontFamily: "var(--font-heading), serif" }}>Blooms & Brew</p>
            <p className="text-stone-500 text-sm">5922 Yorktown Blvd, Suite 112</p>
            <p className="text-stone-500 text-sm">Corpus Christi, TX 78414</p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <p className="text-stone-500 text-xs uppercase tracking-widest mb-1">Hours</p>
            <p className="text-stone-400">Mon – Wed: 7am – 2pm</p>
            <p className="text-stone-400">Thu – Fri: 7am – 5pm</p>
            <p className="text-stone-400">Sat: 8am – 4pm</p>
            <p className="text-stone-400">Sun: Closed</p>
          </div>
          <div className="flex flex-col gap-3 text-sm">
            <p className="text-stone-500 text-xs uppercase tracking-widest mb-1">Follow</p>
            <a href="https://instagram.com/blooms_brewcc" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-white transition-colors">Instagram</a>
            <a href="https://facebook.com/bloomsandbrewcc" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-white transition-colors">Facebook</a>
          </div>
          <div className="flex flex-col gap-3 text-sm">
            <p className="text-stone-500 text-xs uppercase tracking-widest mb-1">Navigate</p>
            <a href="#menu" className="text-stone-400 hover:text-white transition-colors">Menu</a>
            <a href="#about" className="text-stone-400 hover:text-white transition-colors">About</a>
            <a href="#visit" className="text-stone-400 hover:text-white transition-colors">Visit</a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-stone-700">
          <p className="text-stone-600 text-xs">© 2026 Blooms & Brew. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}
