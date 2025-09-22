"use client";
import React from "react";
import Image from "next/image";

const HomePage: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
      {/* Left Text */}
      <div>
        <h2 className="text-5xl font-bold text-gray-800 mb-6">
          Build Smarter with <span className="text-blue-600">Next.js</span>
        </h2>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          A clean and professional starter template using Next.js 15, TypeScript, 
          and TailwindCSS. Perfect for modern websites and landing pages.
        </p>
        <a
          href="/about"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Learn More
        </a>
      </div>

      {/* Right Image */}
      <div className="flex justify-center">
        <Image
          src="/myimage.jpg" // add image in public/
          alt="Hero Banner"
          width={500}
          height={400}
          className="rounded-2xl shadow-lg"
        />
      </div>
    </section>
  );
};

export default HomePage;
