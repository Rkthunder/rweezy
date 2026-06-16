import React from 'react';
import { ShoppingBag, Utensils, Bike, Package, MapPin } from 'lucide-react';

const categories = [
  { name: 'Food', icon: Utensils, color: 'bg-orange-500' },
  { name: 'Grocery', icon: ShoppingBag, color: 'bg-green-500' },
  { name: 'Ride', icon: Bike, color: 'bg-blue-500' },
  { name: 'Package', icon: Package, color: 'bg-purple-500' },
];

export const Dashboard = () => {
  return (
    <div className="min-h-screen p-4 pb-24">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-white/60 text-sm">Delivery to</h2>
          <div className="flex items-center gap-1 font-semibold">
            <MapPin size={16} className="text-red-500" />
            <span>Home, Mumbai</span>
          </div>
        </div>
        <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
          <span className="text-sm font-bold">JD</span>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {categories.map((cat) => (
          <button key={cat.name} className="liquideclass p-6 rounded-2xl flex flex-col items-center gap-3 transition-transform active:scale-95">
            <div className={`p-3 rounded-xl ${cat.color} bg-opacity-20`}>
              <cat.icon className={cat.color.replace('bg-', 'text-')} />
            </div>
            <span className="font-semibold">{cat.name}</span>
          </button>
        ))}
      </div>

      <section>
        <h3 className="text-xl font-bold mb-4">Popular Near You</h3>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="liquideclass overflow-hidden rounded-2xl flex gap-4 p-3">
              <div className="w-24 h-24 bg-white/5 rounded-xl shrink-0"></div>
              <div className="flex flex-col justify-center">
                <h4 className="font-bold text-lg">Delicious Bites #{i}</h4>
                <p className="text-white/60 text-sm">Burgers • Pizza • Fast Food</p>
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <span className="text-yellow-400">★ 4.5</span>
                  <span className="text-white/40">• 25-30 min</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Nav */}
      <nav className="fixed bottom-6 left-4 right-4 liquideclass py-4 px-8 rounded-2xl flex justify-between items-center">
        <button className="text-white"><ShoppingBag size={24} /></button>
        <button className="text-white/40"><Utensils size={24} /></button>
        <button className="text-white/40"><Bike size={24} /></button>
        <button className="text-white/40"><Package size={24} /></button>
      </nav>
    </div>
  );
};
