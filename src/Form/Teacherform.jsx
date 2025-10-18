import React, { useState } from 'react';
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';

const Teacherform = () => {
  const [contactNumber, setContactNumber] = useState();
  const [whatsappNumber, setWhatsappNumber] = useState();
  const [formData, setFormData] = useState({
    fullName: '',
    educationalQualification: '',
    subjects: '',
    countryName: '',
    isdCode: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log({ ...formData, contactNumber, whatsappNumber });
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-12">
      <div className="w-full max-w-2xl">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name *</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700">Contact Number *</label>
              <PhoneInput
                id="contactNumber"
                name="contactNumber"
                value={contactNumber}
                onChange={setContactNumber}
                className="phone-input mt-1"
                required
              />
            </div>
            <div>
              <label htmlFor="whatsappNumber" className="block text-sm font-medium text-gray-700">Whatsapp Number *</label>
              <PhoneInput
                id="whatsappNumber"
                name="whatsappNumber"
                value={whatsappNumber}
                onChange={setWhatsappNumber}
                className="phone-input mt-1"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="educationalQualification" className="block text-sm font-medium text-gray-700">Educational Qualification *</label>
            <input
              id="educationalQualification"
              name="educationalQualification"
              type="text"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              value={formData.educationalQualification}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="subjects" className="block text-sm font-medium text-gray-700">Subjects you want to teach *</label>
            <input
              id="subjects"
              name="subjects"
              type="text"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              value={formData.subjects}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="countryName" className="block text-sm font-medium text-gray-700">Country Name *</label>
              <input
                id="countryName"
                name="countryName"
                type="text"
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                value={formData.countryName}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="isdCode" className="block text-sm font-medium text-gray-700">Country ISD Code</label>
              <input
                id="isdCode"
                name="isdCode"
                type="text"
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                value={formData.isdCode}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Teacherform;

// Add this CSS to a relevant global CSS file, e.g., index.css
/*
.phone-input .PhoneInputInput {
  appearance: none;
  position: relative;
  display: block;
  width: 100%;
  padding: 0.75rem 0.75rem;
  border: 1px solid #d1d5db; 
  color: #111827;
  border-radius: 0.375rem;
}

.phone-input .PhoneInputInput:focus {
  outline: none;
  --tw-ring-color: #4f46e5;
  border-color: #4f46e5;
  z-index: 10;
}

.phone-input .PhoneInputCountry {
    margin-right: 0.5rem;
}
*/
