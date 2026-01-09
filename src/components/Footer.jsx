import React from "react";
import { FaLinkedin, FaTwitter, FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Logo / Brand */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-white mb-4">
              Truth<span className="text-primary-500">Lens</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              See the truth behind the data.<br />
              Transparency, intelligence, and clarity in every insight.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors duration-300" aria-label="LinkedIn">
                <FaLinkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors duration-300" aria-label="Twitter">
                <FaTwitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors duration-300" aria-label="GitHub">
                <FaGithub className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">About</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">Services</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">Data Analysis</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">AI Insights</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">Transparency Reports</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">Custom Solutions</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <FaEnvelope className="h-4 w-4 text-primary-500 mr-3" />
                <span className="text-gray-400">info@truthlens.com</span>
              </div>
              <div className="flex items-center">
                <FaPhone className="h-4 w-4 text-primary-500 mr-3" />
                <span className="text-gray-400">+216 27 081 502</span>
              </div>
              <div className="flex items-start">
                <FaMapMarkerAlt className="h-4 w-4 text-primary-500 mr-3 mt-1" />
                <span className="text-gray-400">18 Janvier ,Cite Ettadhamen <br />2081 Ariana,Tunisia</span>
              </div>
            </div>
          </div>

        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-lg font-semibold text-white mb-4">Stay Updated</h4>
            <p className="text-gray-400 mb-6">Subscribe to our newsletter for the latest insights and updates.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500"
              />
              <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-r-lg transition-colors duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500">© {year} TruthLens. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
