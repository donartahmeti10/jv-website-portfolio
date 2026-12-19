import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <p className="text-gray-400">JV Group Headquarters</p>
            <p className="text-gray-400">Switzerland | Kosovo</p>
            <p className="text-gray-400">Email: portfolio@example.invalid</p>
            <p className="text-gray-400">Phone: +000 000 000</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Our Companies</h3>
            <ul className="space-y-2">
              <li><a href="#jv-group" className="text-gray-400 hover:text-blue-400 transition-colors">JV Group</a></li>
              <li><a href="#jv-treuhand" className="text-gray-400 hover:text-blue-400 transition-colors">JV Treuhand</a></li>
              <li><a href="#jv-engineering" className="text-gray-400 hover:text-blue-400 transition-colors">JV Engineering</a></li>
              <li><a href="#jva" className="text-gray-400 hover:text-blue-400 transition-colors">JVA</a></li>
            </ul>
          </div>

          {/* Social Media / Additional Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Follow Us</h3>
            <p className="text-gray-400">Stay connected for updates on our sustainable initiatives.</p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Facebook</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Twitter</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-4 text-center">
          <p className="text-gray-400">&copy; 2025 JV Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;