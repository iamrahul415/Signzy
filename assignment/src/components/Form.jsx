import React from "react";

const Form = () => {
  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Quick Application Form
      </h2>

      <form className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border border-gray-600 rounded-md p-2"
          />
        </div>

        <div>
          <input
            type="text"
            placeholder="Mobile Number"
            className="w-full border border-gray-600 rounded-md p-2"
          />
        </div>

        <div>
          <input
            type="email"
            placeholder="Email Address"
            className="w-full border border-gray-600 rounded-md p-2"
          />
        </div>

        <div>
          <input
            type="text"
            placeholder="PAN Card Number"
            className="w-full border border-gray-600 rounded-md p-2"
          />
        </div>

        <div>
          <input
            type="text"
            placeholder="Aadhar Number"
            className="w-full border border-gray-600 rounded-md p-2"
          />
        </div>

        <div>
          <input
            type="text"
            placeholder="Credit Card Type"
            className="w-full border border-gray-600 rounded-md p-2"
          />
        </div>

        <div>
          <input
            type="text"
            placeholder="Employment Type"
            className="w-full border border-gray-600 rounded-md p-2"
          />
        </div>

        <div>
          <input
            type="number"
            placeholder="Monthly Income"
            className="w-full border border-gray-600 rounded-md p-2"
          />
        </div>

        <div className="flex items-center space-x-2">
          <input type="checkbox" id="terms" className="h-4 w-4" />
          <label htmlFor="terms" className="text-sm text-gray-700">
            Accept Terms and Conditions
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white px-4 py-2 rounded-full hover:bg-green-400 transition duration-300"
        >
          Submit Application
        </button>
      </form>
    </div>
  );
};

export default Form;
