import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* HERO SECTION */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-20 gap-12">
        <div className="flex-1 max-w-xl">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-700 leading-tight mb-6">
            Empowering Students with Free Learning Resources
          </h1>
          <p className="text-lg mb-8 text-gray-700">
            Access curated <strong>PDF notes</strong>, <strong>video lectures</strong>, and <strong>articles</strong> 
            designed to match your class, subjects, and learning goals.  
            Learn at your own pace — completely free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/signup"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition text-center"
            >
              Get Started
            </Link>
            <Link
              to="/resources"
              className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition text-center"
            >
              Explore Resources
            </Link>
          </div>
        </div>

        <div className="flex-1 flex justify-center md:justify-end mt-10 md:mt-0">
          <div className="w-full max-w-lg">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
              alt="Students learning online"
              className="w-full h-auto rounded-2xl shadow-lg object-cover"
            />
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="bg-white py-20 px-8 md:px-16 text-center">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">
          Why LearnSphere?
        </h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-12">
          We’re on a mission to make quality education accessible to every student.  
          LearnSphere is a free platform that provides curated study materials and interactive video lessons for all grade levels.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-blue-50 rounded-2xl shadow hover:shadow-lg transition">
            <img
              src="data:image/jpeg;base64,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"
              alt="Resources"
              className="rounded-xl mb-4"
            />
            <h3 className="text-xl font-semibold text-blue-700 mb-2">
              📚 Free Study Resources
            </h3>
            <p>
              Explore thousands of PDFs, notes, and summaries across different
              classes and subjects — all for free.
            </p>
          </div>

          <div className="p-6 bg-blue-50 rounded-2xl shadow hover:shadow-lg transition">
            <img
              src="data:image/jpeg;base64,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"
              alt="Video lectures"
              className="rounded-xl mb-4"
            />
            <h3 className="text-xl font-semibold text-blue-700 mb-2">
              🎥 Expert Video Lectures
            </h3>
            <p>
              Learn from experienced educators through engaging video lessons
              that bring every concept to life.
            </p>
          </div>

          <div className="p-6 bg-blue-50 rounded-2xl shadow hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1596495577886-d920f1fb7238?auto=format&fit=crop&w=400&q=80"
              alt="Dashboard"
              className="rounded-xl mb-4"
            />
            <h3 className="text-xl font-semibold text-blue-700 mb-2">
              🧭 Personalized Dashboard
            </h3>
            <p>
              Choose your class and subjects during signup to receive materials
              curated just for your learning path.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-gradient-to-b from-blue-100 to-blue-50 py-20 px-8 md:px-16 text-center">
        <h2 className="text-3xl font-bold text-blue-700 mb-8">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="p-6">
            <div className="text-5xl mb-4">📝</div>
            <h3 className="font-semibold text-xl mb-2">1. Sign Up</h3>
            <p>Select your class and subjects while signing up.</p>
          </div>
          <div className="p-6">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-semibold text-xl mb-2">2. Explore</h3>
            <p>Get access to videos, articles, and PDFs matching your choices.</p>
          </div>
          <div className="p-6">
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="font-semibold text-xl mb-2">3. Learn & Grow</h3>
            <p>Track your learning progress through a smart dashboard.</p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-blue-700 text-white text-center py-20 px-6">
        <h2 className="text-3xl font-bold mb-4">
          Start Learning Smarter Today!
        </h2>
        <p className="text-lg mb-8">
          Join thousands of learners already using LearnSphere to access free
          educational resources tailored to their needs.
        </p>
        <Link
          to="/signup"
          className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 transition"
        >
          Sign Up Now
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-10 text-center">
        <p className="text-lg font-semibold mb-2">LearnSphere © 2025</p>
        <p>Empowering students through free and open education.</p>
      </footer>
    </div>
  );
};

export default Home;
