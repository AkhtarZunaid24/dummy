import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Lock, User, Bike } from 'lucide-react';

const Signup: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-4 py-12">
      <Link to="/" className="flex items-center gap-2 mb-12 hover:opacity-80 transition-opacity">
        <Shield className="w-10 h-10 text-yellow-500" />
        <span className="text-3xl font-display font-bold text-black">RIDERGUARD</span>
      </Link>

      <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-3xl border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        <h1 className="text-3xl font-black text-black mb-2 uppercase">JOIN THE FLEET</h1>
        <p className="text-zinc-500 font-bold mb-8 uppercase tracking-wider">Start protecting your ride today</p>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-black text-black uppercase mb-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="John Rider"
                className="w-full pl-12 pr-4 py-4 bg-zinc-100 border-2 border-transparent focus:border-yellow-400 focus:bg-white rounded-xl outline-none font-bold transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-black text-black uppercase mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
              <input 
                type="email" 
                placeholder="rider@example.com"
                className="w-full pl-12 pr-4 py-4 bg-zinc-100 border-2 border-transparent focus:border-yellow-400 focus:bg-white rounded-xl outline-none font-bold transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-black text-black uppercase mb-2">Vehicle Type</label>
            <div className="relative">
              <Bike className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
              <select className="w-full pl-12 pr-4 py-4 bg-zinc-100 border-2 border-transparent focus:border-yellow-400 focus:bg-white rounded-xl outline-none font-bold transition-all appearance-none cursor-pointer">
                <option>E-bike</option>
                <option>Scooter</option>
                <option>Motorcycle</option>
                <option>Car</option>
                <option>Bicycle</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-black text-black uppercase mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-4 bg-zinc-100 border-2 border-transparent focus:border-yellow-400 focus:bg-white rounded-xl outline-none font-bold transition-all"
              />
            </div>
          </div>

          <button className="w-full bg-yellow-400 text-black py-4 rounded-xl font-black text-lg hover:bg-yellow-500 transition-all shadow-lg">
            CREATE ACCOUNT
          </button>
        </form>

        <p className="mt-10 text-center text-zinc-500 font-bold">
          ALREADY A RIDER?{' '}
          <Link to="/login" className="text-black underline hover:text-yellow-600 transition-colors">
            LOG IN
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
