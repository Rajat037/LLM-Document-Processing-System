import React from 'react';
import { Heart, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <Heart className="h-5 w-5 text-pink-500 mr-2" />
            <span className="text-gray-600">Powered by Kindness</span>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-gray-600 hover:text-gray-900">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Contact</a>
            <a href="https://github.com" className="text-gray-600 hover:text-gray-900 flex items-center">
              <Github className="h-5 w-5 mr-1" />
              GitHub
            </a>
          </div>
        </div>
        
        <div className="mt-4 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} KindCoin Lite. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;