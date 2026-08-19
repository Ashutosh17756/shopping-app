import React from "react";
import { Heart, ShieldCheck, Zap } from "lucide-react";
const Footer = () => (
  <footer className="mt-8 border-t border-white/10 bg-black/20">
    <div className="container mx-auto px-4 md:px-8 py-10 grid md:grid-cols-3 gap-7">
      <div>
        <p className="text-2xl font-black">
          WDM<span className="gradient-text">STORE</span>
        </p>
        <p className="text-gray-500 mt-2">
          A modern tech shopping experience built with React.
        </p>
      </div>
      <div className="text-gray-500 text-sm space-y-2">
        <p className="flex gap-2">
          <Zap className="w-4 text-orange-400" /> Fast, smooth interactions
        </p>
        <p className="flex gap-2">
          <ShieldCheck className="w-4 text-orange-400" /> Secure checkout
          experience
        </p>
      </div>
      <div className="md:text-right text-gray-500 text-sm">
        <p>
          Made with{" "}
          <Heart className="inline w-4 text-pink-500" fill="currentColor" /> for
          tech lovers
        </p>
        <p className="mt-2">© 2026 WDM Store</p>
      </div>
    </div>
  </footer>
);
export default Footer;
