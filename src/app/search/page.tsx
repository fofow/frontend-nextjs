"use client";

import Link from "next/link";
import React, { useState } from "react";
import { format } from "date-fns";


const MyComponent: React.FC = () => {
  const [response, setResponse] = useState<any>(null); // Define the type of response data
  const [responseData, setResponseData] = useState<any>(null); // Define the type of response data
  const [errorMessage, setErrorMessage] = useState<any>(null);
  const [formData, setFormData] = useState({
    phone: "",
  });

  const formatNumber = (number: number, length: number) => {
    return number.toString().padStart(length, '0');
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const requestOptions: RequestInit = {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        // body: JSON.stringify(formData),
      };
      const res = await fetch(
        `http://localhost:8080/sinarmas/search?phone=${formData.phone}`,
        requestOptions
      );
      const data = await res.json();
      if (res.status != 200) {
        setErrorMessage(data.message);
      } else {
        setResponse(data);

        setResponseData(data);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div>
      {!responseData && (
        <main
          className="min-h-screen items-center justify-between p-10"
          style={{ backgroundColor: "#063152" }}
        >
          {/* <header className="w-full sm:h-20 relative flex items-center justify-center"> */}
          <header className="w-full h-20 relative flex items-center justify-center">
            {
              <img
                src="/new-logo.png"
                alt="Header Image"
                width={400}
                height={400}
              ></img>
            }
          </header>
          <p className="w-full pt-6 text-white relative flex items-center justify-center mb-10">
            {/* <p className="w-full sm:mt-20 text-white relative flex items-center justify-center mb-10"> */}
            Registrasi
          </p>
          <form className="max-w-md mx-auto" onSubmit={handleSubmit}>
            {/* <form className="max-w-md ml-10 mx-auto" onSubmit={handleSubmit}> */}
            {errorMessage && (
              <>
                <div
                  className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
                  role="alert"
                >
                  <span className="text-sm block sm:inline">
                    email already register, please login
                  </span>
                  <span className="absolute top-0 bottom-0 right-0 px-4 py-3"></span>
                </div>
              </>
            )}
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-6">
              <div className="col-span-full">
                <label
                  htmlFor="first-name"
                  className="block text-white text-sm font-medium leading-6"
                >
                  Phone / Email
                </label>
                <div className="mt-2">
                  <input
                    type="text"
                    name="phone"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="0853232323232 or me@mail.com"
                    autoComplete="given-name"
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-x-6">
              <button className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                Search
              </button>
            </div>
          </form>
        </main>
      )}

      {responseData && (
        <>
          <main
            className="flex flex-col items-center justify-center min-h-screen p-5"
            style={{ backgroundColor: "#4663ac", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif", fontSize: "16px", WebkitFontSmoothing: "antialiased", MozOsxFontSmoothing: "grayscale" }}
          >
            <header
              style={{ display: "block", textAlign: "center", color: "#fff", fontSize: "30px", fontWeight: "600", marginBottom: "20px" }}
            >
              <img
                src="/new-logo.png"
                alt="Header Image"
                width={500}
                style={{ maxWidth: "100%", height: "auto" }}  // Make logo responsive
              />
            </header>

            <div
              id="content"
              style={{ backgroundColor: "#fff", borderRadius: "5px", padding: "15px", width: "600px", margin: "0 auto", maxWidth: "100%" }}
            >
              <p>Dear Mr/Mrs. {responseData.data.name},</p>
              <p>Your reservation for Infinite Living Grand Prize Announcement 2024 has been successfully confirmed. Please find your barcode for attendance at the event.</p>
              <br />
              <p>Name : {responseData.data.name}</p>
              <p>Email : {responseData.data.email}</p>
              <p>No HP : {responseData.data.phone}</p>
              <p>Attendance : {responseData.data.attendance}</p>
              <p>Number Of Attendance : {responseData.data.attendance_count}</p>
              <p>Product : {responseData.data.product_name}</p>
              <p>Registration Number : {formatNumber(responseData.data.id, 4)}</p>

              <br />

              <p>Venue : Nusantara Hall 1-2 ICE BSD City Tangerang</p>
              <p>Date : Wednesday, August 28th 2024</p>
              <p>Time : 6 PM – 9 PM</p>

              <br />

              <img
                className="qr"
                src={`data:image/png;base64,${responseData.data.qr_base64}`}
                alt="QR Code"
                style={{ display: "block", width: "324px", margin: "0 auto", maxWidth: "100%", height: "auto" }}
              />

              <p>Notes:</p>
              <ul>
                <li>Open registration at 6 PM</li>
                <li>Invitation valid for 2 persons</li>
                <li>Dress code: Smart Casual in Blue</li>
                <li>Please bring your Infinite Living Grand Prize Coupon for Validation</li>
              </ul>

              <div style={{ textAlign: "center", marginTop: "20px" }}>
                <a
                  href="/search"
                  style={{ display: "inline-block", padding: "10px 20px", backgroundColor: "#007bff", color: "#fff", textDecoration: "none", borderRadius: "5px", fontWeight: "600", maxWidth: "100%" }}
                >
                  Back
                </a>
              </div>
            </div>

            <style jsx>{`
              @media (max-width: 600px) {
                header img {
                  width: 100%;  // Make logo responsive on mobile
                }

                #content {
                  width: 100%;
                  padding: 10px;
                }

                .qr {
                  width: 80%; // Adjust QR code size on mobile
                }

                a {
                  width: 100%; // Make the button responsive on mobile
                }
              }
            `}</style>
          </main>
        </>
      )}
    </div>
  );
};

export default MyComponent;
