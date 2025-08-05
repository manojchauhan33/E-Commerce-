import React from 'react';
import { motion } from 'framer-motion';
import image5 from '../assest/banner/banner04.jpg';
import founder from '../assest/mohit.jpg';
import developer from '../assest/founder.jpg';

const AboutUs = () => {
  return (
    <div className="bg-white px-4 md:px-20 pt-0 pb-12">
      {/* Hero Image or Banner */}
      <div
        className="w-full h-64 md:h-96 bg-cover bg-center rounded-xl mb-10 shadow-md"
        style={{
          backgroundImage: `url(${image5})`
        }}
      ></div>

      <motion.div
        className="max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        
        <h2 className="text-4xl font-bold text-gray-800 mb-6 text-center">About Us</h2>
        <p className="text-lg text-gray-600 mb-8 text-center max-w-3xl mx-auto">
          Welcome to <span className="font-semibold text-gray-800">M'AME</span> – your
          destination for premium, with customise, handcrafted perfumes that elevate your everyday
          moments with elegance and emotion.
        </p>
        <div className="text-center italic text-gray-500 mb-12">
          "A scent is more than fragrance — it’s memory, mood, and magic."
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-2xl font-semibold mb-3 text-gray-800">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              We aim to blend art and fragrance into something truly special. Our
              mission is to offer elegant, long-lasting scents crafted from the finest
              ingredients at affordable prices.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-3 text-gray-800">Who We Are</h3>
            <p className="text-gray-600 leading-relaxed">
              Founded by <span className="font-medium text-gray-800">M2B X Manoj Singh</span>,
              M'AME is a passion project that turned into a premium perfume brand.
              Every perfume we create is inspired by a story  —your story.
            </p>
          </div>
        </div>

        
        <div className="mt-20 text-center grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex flex-col items-center bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <img
              src={founder}
              alt="Founder: M2B X MohitSinghBora"
              className="rounded-full w-36 h-36 object-cover mb-4 shadow-md"
            />
            <h4 className="text-xl font-semibold text-gray-800">M2B X MohitSinghBora (Founder/creative head)</h4>
            <p className="text-gray-600 mt-2 max-w-md">
              With a deep passion for fragrances and branding, M2B created M'AME to
              blend art and aroma. His mission is to offer a luxurious experience in
              every spray with touch of fully customise your every spray.
            </p>
          </div>

          <div className="flex flex-col items-center bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <img
              src={developer}
              alt="Developer Manoj Singh"
              className="rounded-full w-36 h-36 object-cover mb-4 shadow-md"
            />
            <h4 className="text-xl font-semibold text-gray-800">Manoj Singh (Developer/co-founder)</h4>
            <p className="text-gray-600 mt-2 max-w-md">
              As the developer behind M'AME, Manoj brings the brand's vision to life through seamless technology. With a keen eye for design and functionality, his work ensures a smooth and engaging user experience.
            </p>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Our Journey
          </h3>
          <div className="space-y-6 max-w-2xl mx-auto">
            <div className="border-l-4 border-rose-500 pl-4">
              <p className="text-gray-700">
                <strong>2023:</strong> M'AME idea was born in a small room with a big
                vision.
              </p>
            </div>
            <div className="border-l-4 border-rose-500 pl-4">
              <p className="text-gray-700">
                <strong>2024:</strong> First collection launched and received
                overwhelming love.
              </p>
            </div>
            <div className="border-l-4 border-rose-500 pl-4">
              <p className="text-gray-700">
                <strong>2025:</strong> Expanded to a wider audience with custom
                fragrance kits.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-800 text-center mb-8">
            What Our Customers Say
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[ 
              {
                name: 'kalu',
                feedback:
                  "M'AME perfumes are long-lasting and beautifully packed. I love the floral scent!",
              },
              {
                name: 'Rahul',
                feedback:
                  "Elegant fragrance and top-notch quality. It’s my go-to gift option now!",
              },
              {
                name: 'Bhanu',
                feedback:
                  "waoooow.",
              },
            ].map((review, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl shadow">
                <p className="text-gray-600 italic">"{review.feedback}"</p>
                <h4 className="mt-4 font-semibold text-gray-800 text-right">
                  — {review.name}
                </h4>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <a
            href="/"
            className="inline-block bg-themeColor text-white px-8 py-3 rounded-full text-lg hover:bg-hover transition shadow-lg"
          >
            Explore Our Collection
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default AboutUs;


