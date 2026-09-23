"use client";

import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
      <header className="fixed w-full bg-stone-900/90 text-stone-100 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-serif tracking-widest uppercase">Golden Ladle</h1>
          <nav className="space-x-8 text-sm uppercase tracking-wider hidden md:block">
            <a href="#about" className="hover:text-amber-500 transition-colors">About</a>
            <a href="#menu" className="hover:text-amber-500 transition-colors">Menu</a>
            <a href="#reservations" className="hover:text-amber-500 transition-colors">Reservations</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center bg-stone-900 text-stone-100">
          <div className="absolute inset-0 z-0 opacity-40">
            <img src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80" alt="Restaurant Interior" className="w-full h-full object-cover" />
          </div>
          <div className="relative z-10 text-center space-y-6 max-w-3xl px-4">
            <h2 className="text-5xl md:text-7xl font-serif font-light tracking-wide">Culinary Excellence</h2>
            <p className="text-lg md:text-xl font-light tracking-wide opacity-90">A modern dining experience rooted in tradition.</p>
            <a href="#reservations" className="inline-block mt-8 px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white uppercase tracking-widest text-sm transition-colors">Book a Table</a>
          </div>
        </section>

        {/* Menu Section */}
        <section id="menu" className="py-24 max-w-5xl mx-auto px-4">
          <h3 className="text-3xl font-serif text-center mb-16 uppercase tracking-widest">Tasting Menu</h3>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="border-b border-stone-200 pb-4">
                <h4 className="text-xl font-medium">Foie Gras Parfait</h4>
                <p className="text-stone-500 mt-2">Brioche, fig chutney, port wine reduction</p>
              </div>
              <div className="border-b border-stone-200 pb-4">
                <h4 className="text-xl font-medium">Pan-Seared Scallops</h4>
                <p className="text-stone-500 mt-2">Cauliflower purée, caper raisin emulsion, pancetta</p>
              </div>
            </div>
            <div className="space-y-8">
              <div className="border-b border-stone-200 pb-4">
                <h4 className="text-xl font-medium">Wagyu Beef Tenderloin</h4>
                <p className="text-stone-500 mt-2">Truffle pomme purée, wild mushrooms, bordelaise</p>
              </div>
              <div className="border-b border-stone-200 pb-4">
                <h4 className="text-xl font-medium">Dark Chocolate Tart</h4>
                <p className="text-stone-500 mt-2">Raspberry coulis, vanilla bean ice cream, gold leaf</p>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Form */}
        <section id="reservations" className="bg-stone-900 text-stone-100 py-24">
          <div className="max-w-3xl mx-auto px-4">
            <h3 className="text-3xl font-serif text-center mb-12 uppercase tracking-widest">Reservations</h3>
            <form className="space-y-6" action="#" method="POST" onSubmit={(e) => { e.preventDefault(); alert("Booking confirmed!"); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="date" className="block text-sm uppercase tracking-wide mb-2 text-stone-400">Date</label>
                  <input type="date" id="date" className="w-full bg-stone-800 border border-stone-700 p-3 text-stone-100 focus:outline-none focus:border-amber-500" required />
                </div>
                <div>
                  <label htmlFor="time" className="block text-sm uppercase tracking-wide mb-2 text-stone-400">Time</label>
                  <select id="time" className="w-full bg-stone-800 border border-stone-700 p-3 text-stone-100 focus:outline-none focus:border-amber-500" required>
                    <option>18:00</option>
                    <option>19:00</option>
                    <option>20:00</option>
                    <option>21:00</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="guests" className="block text-sm uppercase tracking-wide mb-2 text-stone-400">Guests</label>
                <select id="guests" className="w-full bg-stone-800 border border-stone-700 p-3 text-stone-100 focus:outline-none focus:border-amber-500" required>
                  <option>2 People</option>
                  <option>3 People</option>
                  <option>4 People</option>
                  <option>5+ People</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white uppercase tracking-widest text-sm py-4 transition-colors">
                Confirm Reservation
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-stone-950 text-stone-500 py-12 text-center text-sm">
        <p>© {new Date().getFullYear()} Golden Ladle Dining. All rights reserved.</p>
        <p className="mt-2">123 Culinary Ave, Food District</p>
      </footer>
    </div>
  );
}
