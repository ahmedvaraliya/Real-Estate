import React from "react";

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-md rounded p-8 w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
        <form>
          <input
            type="text"
            placeholder="Name"
            className="w-full border p-2 mb-4 rounded"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border p-2 mb-4 rounded"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border p-2 mb-4 rounded"
          />
          <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
