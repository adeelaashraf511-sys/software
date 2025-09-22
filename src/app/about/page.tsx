"use client";
import React from "react";

const AboutPage: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold text-green-600 mb-6">About Us</h1>
      <p className="text-lg text-gray-700 leading-relaxed mb-6">
        We specialize in creating fast, modern, and scalable web applications using 
        Next.js and TailwindCSS. Our mission is to deliver high-quality solutions 
        that empower businesses to grow online.
      </p>
      <p className="text-lg text-gray-700 leading-relaxed">
        This project is an example of a professional website structure with reusable 
        layouts and responsive design principles.
      </p>
    </section>
  );
};

export default AboutPage;
