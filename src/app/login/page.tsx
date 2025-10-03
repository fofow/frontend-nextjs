"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { format } from 'date-fns';

const Login: React.FC = () => {
  const router = useRouter();
  const [response, setResponse] = useState<any>(null); // Define the type of response data
  const [formData, setFormData] = useState({
    email: "",
  });
  const [isError, setError] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState<any>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const requestOptions: RequestInit = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      };
      const res = await fetch(
        "https://popow.obengbunga.com/api/login",
        requestOptions
      );
      let data = await res.json();

      const registerDate = new Date(data.data.register_date);
      const formattedDate = format(registerDate, 'dd MMMM yyyy');

      if (res.status != 200) {
        setErrorMessage(data.message);
      } else {
        data.data.register_date = formattedDate;
        setResponse(data);
      }
    } catch (error) {
      console.error("Error:", error);
      setError(error);
    }
  };

  return (
    <>
      {!response && (
        <>
          <main className=" min-h-screen items-center justify-between p-10">
            <p className="w-full relative flex items-center justify-center mb-10">
              Login
            </p>

            <form className="max-w-md mx-auto" onSubmit={handleSubmit}>
              {errorMessage && (
                <>
                  <div
                    className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
                    role="alert"
                  >
                    <span className="text-sm block sm:inline">
                      email not found, please register
                    </span>
                    <span className="absolute top-0 bottom-0 right-0 px-4 py-3"></span>
                  </div>
                </>
              )}

              <div className="mt-6 col-span-full">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium leading-6 text-gray-900"
                >
                  Email
                </label>
                <div className="mt-2">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center  gap-x-6">
                <button
                  type="submit"
                  className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                >
                  Login
                </button>
              </div>
            </form>
          </main>
        </>
      )}

      {response && (
        <>
          <header className="w-full relative items-center justify-center">
            <img
              src="/data.jpeg"
              alt="Header Image"
              className="w-full h-auto"
            ></img>
          </header>
          <div className="flex pt-10 justify-between">
            <div className="w-1/3 h-15 relative flex items-center justify-center">
              <img
                className="p-3"
                src="/qr.png"
                alt="Barcode"
                width={200}
                height={200}
              ></img>
            </div>
            <div className="w-2/3 pt-6">
              <h2 className="text-xl font-semibold mb-4">Detail Pendaftaran</h2>
              <p>
                <strong>Nama:</strong> {response.data.name}
              </p>
              <p>
                <strong>Email:</strong> {response.data.email}
              </p>
              <p>
                <strong>Nomor HP:</strong> {response.data.phone}
              </p>
              <p>
                <strong>Company Name:</strong> {response.data.company}
              </p>
            </div>
          </div>
          <div className="flex pt-10 justify-between mb-20">
            <div className="pl-4 sm:pl-40">
              <p>
                <strong>Location:</strong>
              </p>
              <p className="mb-4">
                COSL - The 48th IPA CONVEX
              </p>
              <p>
                <strong>Date:</strong> {response.data.register_date}
              </p>

            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Login;
