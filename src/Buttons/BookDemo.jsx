import React, { useState } from 'react';
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';

const BookDemo = ({ onClose }) => {
  const [contactNumber, setContactNumber] = useState();
    const [whatsappNumber, setWhatsappNumber] = useState();
  const [formData, setFormData] = useState({
    fullName: '',
    schoolName: '',
    standard: '',
    board: '',
    subjects: '',
    lookingFor: '',
    countryName: '',
    isdCode: '',
    fullAddress: '',
    pincode: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const completeFormData = {
      ...formData,
      contactNumber,
      whatsappNumber,
    };
    console.log('Form Data:', completeFormData);
    // Here you would typically send the data to a server
    onClose(); // Close the modal on submit
  };
  return (
        <div 
      className="fixed inset-0 bg-black/50 bg-opacity-50 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
            <div 
        className="w-full max-w-4xl p-8 space-y-6 bg-white shadow-lg rounded-lg relative overflow-y-auto max-h-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
                <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
              Student Full Name <span className="text-red-500">*</span>
            </label>
            <div className="mt-1">
              <input
                type="text"
                name="fullName"
                id="fullName"
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700">
              Contact Number <span className="text-red-500">*</span>
            </label>
                        <div className="mt-1">
                            <PhoneInput
                international
                defaultCountry="IN"
                value={contactNumber}
                onChange={setContactNumber}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="whatsappNumber" className="block text-sm font-medium text-gray-700">
              Whatsapp Number
            </label>
                        <div className="mt-1">
                            <PhoneInput
                international
                defaultCountry="IN"
                value={whatsappNumber}
                onChange={setWhatsappNumber}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="schoolName" className="block text-sm font-medium text-gray-700">
              School Name
            </label>
            <div className="mt-1">
                            <input
                type="text"
                name="schoolName"
                id="schoolName"
                value={formData.schoolName}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="standard" className="block text-sm font-medium text-gray-700">
              Standard <span className="text-red-500">*</span>
            </label>
            <div className="mt-1">
                            <input
                type="text"
                name="standard"
                id="standard"
                value={formData.standard}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="board" className="block text-sm font-medium text-gray-700">
              Board <span className="text-red-500">*</span>
            </label>
            <div className="mt-1">
                            <input
                type="text"
                name="board"
                id="board"
                value={formData.board}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="subjects" className="block text-sm font-medium text-gray-700">
              Subjects You want to enrol with us <span className="text-red-500">*</span>
            </label>
            <div className="mt-1">
                            <input
                type="text"
                name="subjects"
                id="subjects"
                placeholder="We teach all Subjects!"
                value={formData.subjects}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="lookingFor" className="block text-sm font-medium text-gray-700">
              What are you looking for?
            </label>
            <div className="mt-1">
                            <input
                type="text"
                name="lookingFor"
                id="lookingFor"
                placeholder="Are you looking for 1:1 or small batch size"
                value={formData.lookingFor}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="countryName" className="block text-sm font-medium text-gray-700">
              Country Name <span className="text-red-500">*</span>
            </label>
            <div className="mt-1">
                            <input
                type="text"
                name="countryName"
                id="countryName"
                value={formData.countryName}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="isdCode" className="block text-sm font-medium text-gray-700">
              Country ISD Code
            </label>
            <div className="mt-1">
                            <input
                type="text"
                name="isdCode"
                id="isdCode"
                value={formData.isdCode}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="fullAddress" className="block text-sm font-medium text-gray-700">
              Full Address
            </label>
            <div className="mt-1">
              <textarea
                name="fullAddress"
                id="fullAddress"
                rows="3"
                value={formData.fullAddress}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              ></textarea>
            </div>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="pincode" className="block text-sm font-medium text-gray-700">
              Your Pincode <span className="text-red-500">*</span>
            </label>
            <div className="mt-1">
                            <input
                type="text"
                name="pincode"
                id="pincode"
                value={formData.pincode}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex justify-center py-3 px-12 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookDemo;
