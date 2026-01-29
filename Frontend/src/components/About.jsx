import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 px-6 py-16">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-8">
          About <span className="text-blue-500">BookBuddy</span>
        </h1>

        <p className="text-lg text-gray-600 dark:text-gray-300 text-center mb-12">
          Your smart companion for discovering, managing, and enjoying books 📚
        </p>

        {/* Section 1 */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
            What is BookBuddy?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            BookBuddy is a user-friendly platform designed to help readers
            explore books, manage their reading journey, and stay organized.
            Whether you are a student, a casual reader, or a book lover,
            BookBuddy makes reading more engaging and accessible.
          </p>
        </div>

        {/* Section 2 */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
            Why BookBuddy?
          </h2>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
            <li>📖 Easy book discovery and browsing</li>
            <li>📝 Manage your reading list in one place</li>
            <li>⚡ Clean, fast, and simple interface</li>
            <li>🌙 Dark mode support for comfortable reading</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
            Our Vision
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Our vision is to build a digital buddy for every reader—one that
            encourages learning, curiosity, and a love for books. BookBuddy
            aims to grow into a complete reading ecosystem with smart features
            and a community-driven experience.
          </p>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12 text-gray-500 dark:text-gray-400">
          Made with ❤️ for book lovers
        </div>
      </div>
    </div>
  );
}

export default About;
