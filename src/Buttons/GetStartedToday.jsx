import React from 'react';
import owl from '../assets/owl.avif';
import science from '../assets/scicence.avif';
import personalized from '../assets/persolized.avif';
import quick from '../assets/Quick.avif';
import playful from '../assets/playful.avif';
import phonics from '../assets/phonics-curriculum.png';
import person from '../assets/person.avif';
import story from '../assets/story.avif';
import stacy from '../assets/parent.jpeg';
import priya from '../assets/parent.jpeg';
import mehul from '../assets/parent.jpeg';
import cat from '../assets/cat.avif';

const GetStartedToday = () => {
  return (
    <div className="font-sans">
      <div className="relative bg-[#3566CC] text-white">
        <div className="min-h-screen flex items-center justify-center">
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between p-8">
            <div className="md:w-1/2 mb-10 md:mb-0 text-center md:text-left">
              <h1 className="text-5xl font-bold leading-tight mb-4">Learn Phonics the<br/>Inkstall Way</h1>
              <p className="text-lg mb-8">
                Our interactive, step-by-step phonics program helps young
                learners master sounds and reading skills, making early
                education fun and effective.
              </p>
              <button className="bg-yellow-400 text-gray-900 font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-yellow-500 transition-colors">
                Start Learning Phonics
              </button>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <img src={owl} alt="Cute Owl Character" className="w-3/4 md:w-full max-w-md"/>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-20 bg-white" style={{ clipPath: 'ellipse(80% 80% at 50% 150%)' }}></div>
      </div>

      <div className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-blue-800 mb-4">The Science of Reading</h2>
          <p className="text-lg text-gray-600 mb-12">
            Our phonics program is rooted in research-backed methods that show how children naturally learn to read, combined with engaging content that makes learning enjoyable and effective.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            <div className="flex items-center gap-4">
              <img src={science} alt="Science-Based Learning" className="w-24 h-24"/>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Science-Based Learning</h3>
                <p className="text-gray-600">Built on research about how kids learn to read.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <img src={personalized} alt="Personalized Progress" className="w-24 h-24"/>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Personalized Progress</h3>
                <p className="text-gray-600">Move at your own pace, from any level.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <img src={quick} alt="Quick Lessons" className="w-24 h-24"/>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Quick Lessons</h3>
                <p className="text-gray-600">5-minute lessons to keep kids engaged.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <img src={playful} alt="Playful Learning" className="w-24 h-24"/>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Playful Learning</h3>
                <p className="text-gray-600">Gamified lessons that make reading fun.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative bg-[#3566CC] py-20 px-4 sm:px-6 lg:px-8 text-white">
        <div className="absolute top-0 left-0 w-full h-20 bg-white" style={{ clipPath: 'ellipse(80% 80% at 50% -50%)' }}></div>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-yellow-400 mb-4 font text-bol">Phonics Curriculum</h2>
          <p className="text-lg">
            Inkstall's phonics curriculum is designed to build strong reading skills from the ground up. By focusing on key phonics components, including letter sounds, syllable patterns, and fluency, we help children decode words, improve reading comprehension, and grow their vocabulary.
          </p>
          <img src={phonics} alt="Phonics Curriculum" className="w-full max-w-10xl mx-auto mt-8"/>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-20 bg-white" style={{ clipPath: 'ellipse(80% 80% at 50% 150%)' }}></div>
      </div>

      <div className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-12">
          <div className="md:w-1/2 flex justify-center">
            <img src={person} alt="Impact of Phonics Learning" className="max-w-md w-full" />
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-4xl font-bold text-blue-800 mb-4">Impact of Phonics<br/>Learning with Inkstall</h2>
            <p className="text-lg text-gray-600">
              Students with Inkstall's phonics program show stronger reading proficiency and confidence.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-12">
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-4xl font-bold text-blue-800 mb-4">Stories That Teach &<br/>Inspire</h2>
            <p className="text-lg text-gray-600">
              Kids dive into story adventures, following characters they grow to love. Our stories bring humor, emotional learning, and relatable scenarios to life, all while reinforcing vocabulary and checking for comprehension to ensure meaningful learning.
            </p>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img src={story} alt="Stories that teach and inspire" className="max-w-md w-full" />
          </div>
        </div>
      </div>

      <div className="relative bg-[#3566CC] py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 left-0 w-full h-20 bg-white" style={{ clipPath: 'ellipse(80% 80% at 50% -50%)' }}></div>
        <div className="max-w-7xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold text-yellow-400 mb-12">What Parents & Teachers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white text-gray-800 p-8 rounded-lg shadow-lg">
              <img src={stacy} alt="Stacy" className="w-24 h-24 rounded-full mx-auto mb-4"/>
              <p className="mb-4">The phonics lessons are so engaging, and I've seen a huge improvement in reading skills. The short, interactive activities make learning fun and effective.</p>
              <p className="font-bold">Stacy</p>
              <p>Parent</p>
            </div>
            <div className="bg-white text-gray-800 p-8 rounded-lg shadow-lg">
              <img src={priya} alt="Priya" className="w-24 h-24 rounded-full mx-auto mb-4"/>
              <p className="mb-4">My students are making progress faster than ever. The mix of online and offline activities keeps them excited about reading!</p>
              <p className="font-bold">Priya</p>
              <p>Teacher</p>
            </div>
            <div className="bg-white text-gray-800 p-8 rounded-lg shadow-lg">
              <img src={mehul} alt="Mehul" className="w-24 h-24 rounded-full mx-auto mb-4"/>
              <p className="mb-4">My son now looks forward to learning letters and sounds. It's amazing to see his confidence grow with every lesson!</p>
              <p className="font-bold">Mehul</p>
              <p>Parent</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-20 bg-white" style={{ clipPath: 'ellipse(80% 80% at 50% 150%)' }}></div>
      </div>

      <div className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-12">
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-4xl font-bold text-blue-800 mb-4">Bring Inkstall Phonics<br/>to Your Classroom</h2>
            <p className="text-lg text-gray-600 mb-8">
              Get started with Inkstall Phonics today and connect with a community of educators using our program. Share tips, find resources, and explore new ways to support young learners on their reading journey!
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <button className="bg-yellow-400 text-gray-900 font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-yellow-500 transition-colors">
                Get Started
              </button>
              <button className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-blue-700 transition-colors">
                Join as Teacher
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img src={cat} alt="Cat character" className="max-w-md w-full" />
          </div>
        </div>
      </div>

      <div className="relative bg-white">
        <svg width="0" height="0">
          <defs>
            <clipPath id="wave" clipPathUnits="objectBoundingBox">
              <path d="M0,0.2 C0.2,0.1,0.4,0.3,0.6,0.2 C0.8,0.1,0.9,0.3,1,0.2 V1 H0 Z" />
            </clipPath>
          </defs>
        </svg>
        <div
          className="absolute inset-0 bg-[#3566CC]"
          style={{ clipPath: 'url(#wave)' }}
        ></div>
        <div className="relative bg-transparent py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-5xl font-bold text-yellow-400 mb-4 mt-35">Still Got<br/>Questions?</h2>
            <p className="text-2xl mb-">Get help or share feedbackwith our team!</p>
            <button className="bg-white text-blue-800 font-bold py-3 px-12 rounded-lg shadow-lg hover:bg-gray-100 transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetStartedToday;
