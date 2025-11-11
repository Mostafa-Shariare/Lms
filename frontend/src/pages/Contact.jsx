import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react"; // if not installed: npm install lucide-react
// (or replace with @heroicons/react if you prefer)

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 via-indigo-100 to-blue-200 flex items-center justify-center px-4 py-12">
      <div className="max-w-5xl w-full bg-white/70 backdrop-blur-md rounded-2xl shadow-2xl p-8 md:p-12">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-indigo-700 mb-2">Get in Touch</h1>
          <p className="text-gray-600 text-lg">
            We'd love to hear from you! Whether you have a question or just want to say hi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <Mail className="text-indigo-600 w-6 h-6" />
              <p className="text-gray-700 text-lg">hello@example.com</p>
            </div>
            <div className="flex items-center space-x-4">
              <Phone className="text-indigo-600 w-6 h-6" />
              <p className="text-gray-700 text-lg">+880 1234 567 890</p>
            </div>
            <div className="flex items-center space-x-4">
              <MapPin className="text-indigo-600 w-6 h-6" />
              <p className="text-gray-700 text-lg">Dhaka, Bangladesh</p>
            </div>

            {/* Social Icons */}
            <div className="flex space-x-5 mt-6">
              <a
                href="https://facebook.com"
                className="text-indigo-700 hover:text-blue-500 transition"
                target="_blank"
              >
                <i className="fab fa-facebook text-2xl"></i>
              </a>
              <a
                href="https://twitter.com"
                className="text-indigo-700 hover:text-blue-400 transition"
                target="_blank"
              >
                <i className="fab fa-twitter text-2xl"></i>
              </a>
              <a
                href="https://linkedin.com"
                className="text-indigo-700 hover:text-blue-600 transition"
                target="_blank"
              >
                <i className="fab fa-linkedin text-2xl"></i>
              </a>
              <a
                href="https://github.com"
                className="text-indigo-700 hover:text-gray-800 transition"
                target="_blank"
              >
                <i className="fab fa-github text-2xl"></i>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Your Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition flex justify-center items-center space-x-2"
            >
              <Send className="w-5 h-5" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
