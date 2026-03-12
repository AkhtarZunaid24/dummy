import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Lock, Facebook, Chrome } from 'lucide-react';

const Login: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-4">
      <Link to="/" className="flex items-center gap-2 mb-12 hover:opacity-80 transition-opacity">
        <Shield className="w-10 h-10 text-yellow-500" />
        <span className="text-3xl font-display font-bold text-black">RIDERGUARD</span>
      </Link>

      <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-3xl border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        <h1 className="text-3xl font-black text-black mb-2 uppercase">WELCOME BACK</h1>
        <p className="text-zinc-500 font-bold mb-8 uppercase tracking-wider">Enter your rider credentials</p>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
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

          <button className="w-full bg-black text-white py-4 rounded-xl font-black text-lg hover:bg-zinc-800 transition-all shadow-lg">
            LOG IN
          </button>
        </form>

        <div className="mt-8 relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t-2 border-zinc-100"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-zinc-400 font-bold uppercase tracking-widest">Or continue with</span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-3 py-4 border-2 border-black rounded-xl font-black hover:bg-zinc-50 transition-all">
            <Chrome className="w-5 h-5" />
            GOOGLE
          </button>
          <button className="flex items-center justify-center gap-3 py-4 border-2 border-black rounded-xl font-black hover:bg-zinc-50 transition-all">
            <Facebook className="w-5 h-5" />
            FACEBOOK
          </button>
        </div>

        <p className="mt-10 text-center text-zinc-500 font-bold">
          NEW RIDER?{' '}
          <Link to="/signup" className="text-black underline hover:text-yellow-600 transition-colors">
            CREATE ACCOUNT
          </Link>
        </p>
      </div>
      
      <p className="mt-8 text-zinc-400 text-xs font-black uppercase tracking-widest">
        Secure 256-bit Encrypted Login
      </p>
    </div>
  );
};

export default Login;
