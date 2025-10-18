import React from 'react';
import { Link } from 'react-router-dom';
import alien from '../assets/alien.avif';
import flipped from '../assets/Flipped.avif';
import engagingboy from '../assets/engagingboy.avif';
import panda from '../assets/panda.png';
import boy from '../assets/boy.avif';
import girl from '../assets/girl.avif';

const testimonials = [
  {
    name: 'Aarav',
    grade: 'Grade 8',
    quote: 'Inkstall School makes learning so much fun! I love the interactive lessons and how easy it is to follow along. I\'ve learned so much and feel more confident in class!',
    image: boy,
  },
  {
    name: 'Meera',
    grade: 'Grade 6',
    quote: 'I really like how my teacher helps me understand tough topics. The assignments are interesting and make me want to keep learning!',
    image: girl,
  },
  {
    name: 'Dave',
    grade: 'Grade 9',
    quote: 'Inkstall\'s approach to homework is different—I feel like I\'m learning through activities, not just memorizing. It makes studying a lot more enjoyable!',
    image: boy, // Using boy image as a placeholder for Dave
  },
];

const ExploreTeacherResources = () => {
  return (
    <div>
      <div className="bg-[#0D2451] flex items-center text-white py-20">
        <div className="container mx-auto p-8 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 text-left mb-12 md:mb-0 md:mr-12">
            <h1 className="text-5xl font-bold text-yellow-400 mb-4">
              Welcome to Inkstall School
            </h1>
            <p className="text-lg mb-8">
              Empower students with a unique, flexible education model designed to adapt to individual needs and goals. Inkstall School combines online and in-person learning, expert teachers, and an engaging curriculum that supports each child's growth in a dynamic environment.
            </p>
            <button className="bg-yellow-400 text-[#0D2451] font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-yellow-500 transition-colors text-lg">
              Sign Up
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img src={alien} alt="Alien character" className="w-3/4" />
          </div>
        </div>
      </div>

      <div className="bg-white py-20">
        <div className="container mx-auto p-8 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 flex justify-center mb-12 md:mb-0">
            <img src={flipped} alt="Cloud character" className="w-3/4" />
          </div>
          <div className="md:w-1/2 text-left md:ml-12">
            <h2 className="text-5xl font-bold text-[#0D2451] mb-4">
              Our Curriculum
            </h2>
            <p className="text-lg text-gray-700">
              At Inkstall School, our curriculum is crafted to ignite curiosity and build essential skills for every stage of learning. Each program is tailored to different age groups, blending foundational concepts with hands-on experiences.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white py-20">
        <div className="container mx-auto p-8 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 text-left md:mr-12 mb-12 md:mb-0">
            <h2 className="text-5xl font-bold text-[#0D2451] mb-4">
              Engaging Assignments & Homework
            </h2>
            <p className="text-lg text-gray-700">
              At Inkstall School, assignments and homework are designed to reinforce learning and develop independent study skills. Each task complements the day's lessons, providing students with hands-on practice and helping them retain key concepts.
            </p>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img src={engagingboy} alt="Engaging character" className="w-3/4" />
          </div>
        </div>
      </div>

      <div className="bg-white py-20">
        <div className="container mx-auto p-8 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 flex justify-center mb-12 md:mb-0">
            <img src={panda} alt="Panda character" className="w-3/4" />
          </div>
          <div className="md:w-1/2 text-left md:ml-12">
            <h2 className="text-5xl font-bold text-[#0D2451] mb-4">
              Student Progress Insights
            </h2>
            <p className="text-lg text-gray-700">
              Inkstall School provides parents and teachers with clear, insightful progress reports to track each student's journey. Our comprehensive tools highlight strengths and pinpoint areas for improvement, ensuring students receive the support they need to succeed. With regular updates and easy-to-read metrics, we keep families connected to their child's growth every step of the way.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-yellow-400 py-20">
        <div className="container mx-auto p-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-12">Hear from our Students</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg flex flex-col items-center">
                <img src={testimonial.image} alt={testimonial.name} className="w-24 h-24 rounded-full object-cover mb-6" />
                <p className="text-gray-600 mb-6">{testimonial.quote}</p>
                <p className="font-bold text-[#0D2451]">{testimonial.name}</p>
                <p className="text-gray-500">{testimonial.grade}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white py-20">
        <div className="container mx-auto p-8 text-center">
          <h2 className="text-5xl font-bold text-yellow-400 mb-8">
            Ready to Unlock your potential with Inkstall school?
          </h2>
          <button className="bg-blue-600 text-white font-bold py-4 px-12 rounded-lg shadow-lg hover:bg-blue-700 transition-colors text-xl">
            Get Started
          </button>
        </div>
      </div>

      <div className="border-t border-gray-300 mt-4">
        <div className="container mx-auto px-8 py-4">
          <nav className="flex justify-center space-x-8">
            <Link to="/" className="text-blue-600 text-2xl font-black hover:underline">Home</Link>
            <Link to="/homeschooling" className="text-blue-600 text-2xl font-black hover:underline">Homeschooling</Link>
            <Link to="/career-counselling" className="text-blue-600 text-2xl font-black hover:underline">Career Counselling</Link>
            <Link to="/franchise" className="text-blue-600 text-2xl font-black hover:underline">Franchise</Link>
            <Link to="/videos" className="text-blue-600 text-2xl font-black hover:underline">Videos</Link>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default ExploreTeacherResources;

