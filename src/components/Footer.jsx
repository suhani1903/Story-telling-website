import React from 'react';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-32 bg-primary/5 text-gray-600">
      {/* Main content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-12 border-b border-gray-300/40">
        
        {/* Logo + Description */}
        <div className="text-center md:text-left">
          <img src={assets.logo} alt="TrueTales logo" className="w-32 sm:w-44 mx-auto md:mx-0" />
          <p className="max-w-sm mt-6 leading-relaxed mx-auto md:mx-0">
            A place where real voices, heartfelt stories, and timeless memories
            come alive. Dive in, share, and let every story inspire your journey.
          </p>
        </div>

        {/* Quick Links - Center Column */}
        <div className="text-center">
          <h4 className="font-semibold text-gray-800 mb-4 text-lg">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <a href="/about" className="hover:text-primary transition">About Us</a>
            </li>
            <li>
              <a href="/stories" className="hover:text-primary transition">Stories</a>
            </li>
            <li>
              <a href="/blog" className="hover:text-primary transition">Blog</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-primary transition">Contact</a>
            </li>
          </ul>
        </div>

        {/* Contact + Social Media */}
        <div className="text-center md:text-right">
          <h4 className="font-semibold text-gray-800 mb-4 text-lg">Contact Us</h4>
          <p className="mb-2">Email: <a href="mailto:info@truetales.com" className="hover:text-primary">suhanipatle23@gmail.com</a></p>
          <p className="mb-6">Phone: <a href="tel:+1234567890" className="hover:text-primary">+1 234 567 890</a></p>
          
          <div className="flex justify-center md:justify-end space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <img src={assets.facebook_icon} alt="Facebook" className="w-6 h-6 hover:opacity-80 transition" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <img src={assets.twitter_icon} alt="Twitter" className="w-6 h-6 hover:opacity-80 transition" />
            </a>
            <a href="https://plus.google.com" target="_blank" rel="noreferrer">
              <img src={assets.googleplus_icon} alt="Google+" className="w-6 h-6 hover:opacity-80 transition" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="py-6 text-center text-sm md:text-base text-gray-500/80">
        © 2025 <span className="font-medium text-gray-700">TrueTales Suhani</span> — All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
