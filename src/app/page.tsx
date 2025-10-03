"use client";

import React, { useState, useEffect } from "react";
import Head from "next/head";

const MyComponent: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    product_name: "",
  });

  const [responseData, setResponseData] = useState(null);
  const [duplicateError, setDuplicateError] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // Check if device is mobile
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    // Initial check
    checkIfMobile();
    
    // Add event listener for window resize
    window.addEventListener("resize", checkIfMobile);
    
    // Clean up
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8080/sinarmas/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        setResponseData(data);
        setFormData({
          name: "",
          email: "",
          phone: "",
          product_name: "",
        });
      } else {
        setDuplicateError(data.message);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <style>{`
          @media (max-width: 768px) {
            body {
              margin: 0;
              padding: 0;
              overflow-x: hidden;
            }
            input {
              height: 30px;
            }
            button[type="submit"] {
              font-size: 10px;
              padding: 3px 10px;
            }
          }
        `}</style>
      </Head>
      <div 
        className="relative min-h-screen flex flex-col justify-between font-sans overflow-hidden"
        style={{
          backgroundImage: isMobile ? "url('/bg-juni-25.png')" : "url('/bg-juni-25-web.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      >
        {/* Logo BSD City kiri atas */}
        <div className="absolute top-4 left-0 z-20">
          <img src="/BSD_CITY_logo.jpg" alt="BSD City" className="w-28 p-0 bg-white rounded-tr-full rounded-br-full" />
        </div>

        {/* Logo Sinar Mas kanan bawah */}
        <div className="absolute bottom-4 right-4 z-10">
          <img src="/sinarmaslogo.png" alt="Sinarmas" className="w-24" />
        </div>

        {/* Konten Tengah */}
        <div className="flex flex-col items-center justify-center z-20 min-h-screen">
          <div className="w-full px-5 max-w-md">
            {/* Judul & Dekorasi */}
            <div className="flex flex-col items-center mb-6">
              <img src="/ultimate.png" className="w-48 mb-2 ml-44" alt="THE ULTIMATE PHASE OF" />
              <img src="/logo_tresor.png" className="w-36 -mt-8 ml-56 " alt="TRESOR" />
              <div className="text-white font-medium text-sm w-full">
                <p className="text-right text-white font-medium text-sm">GREEN OFFICE PARK 9 THEATER</p>
                <p className="text-right text-white font-medium text-sm">Tuesday, July 21st 2025, 2.00 PM - End</p>
              </div>
            </div>

            {/* Form Registrasi */}
            <div className="w-full mt-4">
              {responseData ? (
                <div className="flex flex-col items-center justify-center min-h-[300px]">
                  <h3 className="text-base font-bold text-green-400 text-center mb-36">
                    Terima kasih atas reservasi anda.<br />
                    Silahkan periksa Whatsapp dan email anda <br />
                    untuk melihat tiket reservasi.
                  </h3>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h2 className="text-xl font-bold text-center mb-6 tracking-widest text-white">REGISTRASI</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-end">
                      <label className="w-12 text-white text-left text-sm">Nama</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-3/5 border border-gray-300 p-0.5 rounded bg-white text-black text-xs"
                        required
                      />
                    </div>
                    <div className="flex items-center justify-end">
                      <label className="w-24 text-white text-left text-sm">Kantor Agent</label>
                      <input
                        type="text"
                        name="product_name"
                        value={formData.product_name}
                        onChange={handleChange}
                        className="w-3/5 border border-gray-300 p-0.5 rounded bg-white text-black text-xs"
                        required
                      />
                    </div>
                    <div className="flex items-center justify-end">
                      <label className="w-24 text-white text-left text-sm">No Telephone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-3/5 border border-gray-300 p-0.5 rounded bg-white text-black text-xs"
                        required
                      />
                    </div>
                    <div className="flex items-center justify-end">
                      <label className="w-12 text-white text-left text-sm">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-3/5 border border-gray-300 p-0.5 rounded bg-white text-black text-xs"
                        required
                      />
                    </div>
                    <div className="text-center pt-4">
                      <button
                        type="submit"
                        className="bg-white text-black text-xs py-1 px-4 rounded"
                      >
                        SUBMIT
                      </button>
                    </div>
                  </div>
                  <p className="text-right text-[10px] mt-4 text-white pl-4">
                    Registrasi hanya berlaku untuk 1 orang
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Modal Error Duplicate */}
        {duplicateError && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-md w-96">
              <h2 className="text-xl font-bold text-red-600">Duplicate Entry</h2>
              <p className="mt-2 text-sm text-gray-700">{duplicateError}</p>
              <button
                onClick={() => setDuplicateError(null)}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default MyComponent;