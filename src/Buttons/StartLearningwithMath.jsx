import React from 'react';
import engagingboy from '../assets/engagingboy.avif';
import doll from '../assets/doll.avif';
import flipped from '../assets/Flipped.avif';
import ant from '../assets/ant.avif';
import girl from '../assets/girl.avif';
import boy from '../assets/boy.avif';

const StartLearningWithMath = () => {
  return (
    <div className="bg-white">
      <div className="py-20">
        <div className="container mx-auto p-8 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 text-left mb-12 md:mb-0 md:mr-12">
            <h1 className="text-5xl font-bold text-[#0D2451] mb-4">
              Empowering Minds with Math
            </h1>
            <p className="text-lg text-gray-700 mb-8">
              From foundational skills to advanced problem-solving, our engaging approach makes math accessible, fun, and a vital part of everyday life.
            </p>
            <button className="bg-yellow-400 text-[#0D2451] font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-yellow-500 transition-colors text-lg">
              Explore Math Programs
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img src={engagingboy} alt="Character for Math" className="w-3/4" />
          </div>
        </div>
      </div>

      <div className="py-20">
        <div className="container mx-auto p-8 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 flex justify-center mb-12 md:mb-0">
            <img src={doll} alt="A new approach character" className="w-3/4" />
          </div>
          <div className="md:w-1/2 text-left md:ml-12">
            <h2 className="text-5xl font-bold text-[#0D2451] mb-4">
              A New Approach to Learning Math
            </h2>
            <p className="text-lg text-gray-700">
              Our math program goes beyond traditional methods, focusing on interactive learning that builds confidence and problem-solving skills. With engaging lessons designed for all ages, we make math approachable, fun, and relevant to everyday life. Whether you're strengthening basics or tackling advanced concepts, Inkstall's math program is tailored to meet each learner's needs.
            </p>
          </div>
        </div>
      </div>

      <div className="py-20">
        <div className="container mx-auto p-8 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 text-left md:mr-12 mb-12 md:mb-0">
            <h2 className="text-5xl font-bold text-[#0D2451] mb-4">Who Is This Program For?</h2>
            <p className="text-lg text-gray-700 mb-8">
              Our program is crafted for learners of all levels—from beginners building foundational skills to advanced students seeking to deepen their knowledge. Whether you're a young student, a high schooler, or an adult looking to brush up on math, Inkstall offers customized pathways to help you achieve your goals.
            </p>
            <button className="bg-yellow-400 text-[#0D2451] font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-yellow-500 transition-colors text-lg">
              Find Your Learning Path
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img src={flipped} alt="Who is this for character" className="w-3/4" />
          </div>
        </div>
      </div>

      <div className="py-20">
        <div className="container mx-auto p-8 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 flex justify-center mb-12 md:mb-0">
            <img src={ant} alt="Key features character" className="w-3/4" />
          </div>
          <div className="md:w-1/2 text-left md:ml-12">
            <h2 className="text-5xl font-bold text-[#0D2451] mb-4">Key Features of Our Math Program</h2>
            <ul className="text-lg text-gray-700 space-y-4">
              <li><strong>Interactive Learning Modules</strong> – Engage with hands-on exercises that make math concepts easy to grasp and enjoyable to learn.</li>
              <li><strong>Progress Tracking</strong> – Monitor improvement and celebrate milestones with our progress tracking tools.</li>
              <li><strong>Personalized Lessons</strong> – Adaptive learning tailored to each student's pace and level.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-yellow-400 py-20 text-center">
        <div className="container mx-auto p-8 relative h-[32rem]">
          <h2 className="text-5xl font-bold text-[#0D2451] mb-8">Ready to Transform Your Math Skills?</h2>
          <button className="bg-white text-[#0D2451] font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-100 transition-colors text-lg">
            Get Started Today
          </button>
          <div className="flex justify-between items-end absolute bottom-0 left-0 right-0 px-8">
            <img src={girl} alt="Girl character" className="w-95" />
            <img src={boy} alt="Boy character" className="w-95" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartLearningWithMath;
