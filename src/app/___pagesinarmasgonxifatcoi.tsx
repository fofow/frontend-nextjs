"use client";

import Link from "next/link";
import React, { useState } from "react";
import { format } from "date-fns";

const MyComponent: React.FC = () => {
    const [response, setResponse] = useState<any>(null); // Define the type of response data
    const [responseData, setResponseData] = useState<any>(null); // Define the type of response data
    const [errorMessage, setErrorMessage] = useState<any>(null);
    const [duplicateError, setDuplicateError] = useState<string | null>(null);
    const [errorPhone, setErrorPhone] = useState<boolean>(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        attendance: "",
        attendance_count: 0,
        product_name: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleChangePhone = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        // Only allow numbers in the input
        const regex = /^[0-9]*$/;

        setErrorPhone(false);
        if (!regex.test(value)) {
            setErrorPhone(true);
        }

        setFormData({ ...formData, [name]: value });
    };

    const handleChangeOption = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleChangeOptionInt = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: parseInt(value, 10) || 0 });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Validate required fields
        if (!formData.name || !formData.email || !formData.phone) {
            setErrorMessage("Please fill out all required fields: Name, Email, and Phone.");
            return;
        }
        try {
            const requestOptions: RequestInit = {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            };
            const res = await fetch(
                "http://localhost:8080/sinarmas/register",
                requestOptions
            );
            const data = await res.json();

            // Check if the error message is related to duplicate entry
            if (res.status !== 200) {
                if (data.message.includes("Duplicate entry")) {
                    setDuplicateError("The phone number or email is already registered.");
                } else {
                    setErrorMessage(data.message); // Handle other errors
                }
            } else {
                setResponseData(data);
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    company: "",
                    attendance: "",
                    attendance_count: 0,
                    product_name: "",
                }); // Reset form after successful submission
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <div>
            {!responseData && (
                <main
                    className="relative min-h-screen bg-[#8B0000]"
                    style={{
                        backgroundImage: "url('/bgimage.png')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        backgroundAttachment: "fixed"
                    }}
                >
                    <div className="container mx-auto px-4 py-8 min-h-screen flex flex-col relative">
                        <div className="text-center mb-4">
                            <img
                                src="/header.png"
                                alt="Infinite Living"
                                className="lg:w-96 w-3/4 mx-auto"
                            />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-grow">
                            {/* Left section with building */}
                            <div className="hidden lg:block relative h-full">
                                <div className="fixed bottom-0 -left-8">
                                    <img
                                        src="/building.png"
                                        alt="Building"
                                        className="w-[350px]"
                                    />
                                </div>
                            </div>

                            {/* Center section with form */}
                            <div className="flex justify-center items-center relative">
                                <form className="bg-transparent w-full lg:w-auto px-4 lg:px-0 mt-4 mobile:mt-96" onSubmit={handleSubmit}>
                                    <div className="space-y-2 flex flex-col items-center">
                                        <div className="w-full lg:w-auto">
                                            <label className="block text-white text-sm font-medium mb-0.5">
                                                Nama
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full lg:w-96 px-3 py-1.5 rounded-md border border-gray-300 bg-white text-sm"
                                                placeholder="Nama Lengkap"
                                            />
                                        </div>

                                        <div className="w-full lg:w-auto">
                                            <label className="block text-white text-sm font-medium mb-0.5">
                                                Email
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full lg:w-96 px-3 py-1.5 rounded-md border border-gray-300 bg-white text-sm"
                                                placeholder="email@example.com"
                                            />
                                        </div>

                                        <div className="w-full lg:w-auto">
                                            <label className="block text-white text-sm font-medium mb-0.5">
                                                No Handphone
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChangePhone}
                                                required
                                                className="w-full lg:w-96 px-3 py-1.5 rounded-md border border-gray-300 bg-white text-sm"
                                                placeholder="08xxxxxxxxxx"
                                            />
                                        </div>

                                        <div className="w-full lg:w-auto">
                                            <label className="block text-white text-sm font-medium mb-0.5">
                                                Hadir di ICE BSD
                                            </label>
                                            <select
                                                name="attendance"
                                                value={formData.attendance}
                                                onChange={handleChangeOption}
                                                required
                                                className="w-full lg:w-96 px-3 py-1.5 rounded-md border border-gray-300 bg-white text-sm"
                                            >
                                                <option value="">Pilih Salah Satu</option>
                                                <option value="Hadir langsung">Hadir langsung</option>
                                                <option value="Penerima kuasa">Penerima kuasa</option>
                                            </select>
                                        </div>

                                        <div className="w-full lg:w-auto">
                                            <label className="block text-white text-sm font-medium mb-0.5">
                                                Jumlah yang hadir
                                            </label>
                                            <select
                                                name="attendance_count"
                                                value={formData.attendance_count}
                                                onChange={handleChangeOptionInt}
                                                required
                                                className="w-full lg:w-96 px-3 py-1.5 rounded-md border border-gray-300 bg-white text-sm"
                                            >
                                                <option value="">Pilih Salah Satu</option>
                                                <option value="1">1</option>
                                                <option value="2">2</option>
                                            </select>
                                        </div>

                                        <div className="w-full lg:w-auto">
                                            <label className="block text-white text-sm font-medium mb-0.5">
                                                Produk yang dibeli
                                            </label>
                                            <select
                                                name="product_name"
                                                value={formData.product_name}
                                                onChange={handleChangeOption}
                                                required
                                                className="w-full lg:w-96 px-3 py-1.5 rounded-md border border-gray-300 bg-white text-sm"
                                            >
                                                <option value="">Pilih Salah Satu</option>
                                                <option value="BSD City - Tangerang">BSD City - Tangerang</option>
                                                <option value="Taman Banjar Wijaya - Tangerang">Taman Banjar Wijaya - Tangerang</option>
                                                <option value="Southgate - Jakarta">Southgate - Jakarta</option>
                                                <option value="Aerium - Jakarta">Aerium - Jakarta</option>
                                                <option value="The Elements - Jakarta">The Elements - Jakarta</option>
                                                <option value="Kota Wisata - Cibubur">Kota Wisata - Cibubur</option>
                                                <option value="Wisata Bukit Mas - Surabaya">Wisata Bukit Mas - Surabaya</option>
                                                <option value="Klaska Residence - Surabaya">Klaska Residence - Surabaya</option>
                                                <option value="Grand City - Balikpapan">Grand City - Balikpapan</option>
                                                <option value="Nuvasa Bay - Batam">Nuvasa Bay - Batam</option>
                                            </select>
                                        </div>

                                        <button
                                            type="submit"
                                            className="w-full lg:w-96 bg-blue-600 text-white py-1.5 px-3 rounded-md hover:bg-blue-700 transition-colors font-medium text-sm"
                                            disabled={errorPhone}
                                        >
                                            Submit
                                        </button>
                                    </div>
                                </form>
                            </div>

                            {/* Right section with lanterns */}
                            <div className="hidden lg:block">
                                <div className="absolute -top-10 right-0">
                                    <img
                                        src="/lanterns.png"
                                        alt="Chinese Lanterns"
                                        className="w-[200px] "
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="block lg:hidden w-full relative">
                        {/* Building image */}
                        <img
                            src="/building.png"
                            alt="Building"
                            className="w-36"
                        />
                    </div>

                    {/* Uler and Sinarmaslogo */}
                    <div className="absolute bottom-0 right-0 flex flex-col items-center">
                        <img
                            src="/uler.png"
                            alt="Uler"
                            className="w-36 mb-2"
                        />
                        <img
                            src="/sinarmaslogo.png"
                            alt="Sinarmas Land Logo"
                            className="w-36 bg-white"
                        />
                    </div>

                    {/* Sinarmas Land logo */}
                    <div className="absolute bottom-0 right-0 hidden lg:block">
                        <img
                            src="/uler.png"
                            alt="Sinarmas Land Logo"
                            className="w-40"
                        />

                        <img
                            src="/sinarmaslogo.png"
                            alt="Sinarmas Land Logo"
                            className="w-40"
                            style={{ backgroundColor: "white" }}
                        />
                    </div>

                </main>
            )}

            {responseData && (
                <>
                    <main
                        className="flex flex-col min-h-screen items-center justify-center space-y-24"
                        style={{
                            backgroundImage: "url('/bgimage.png')",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                            backgroundAttachment: "fixed"
                        }}
                    >
                        <header className="w-full flex items-center justify-center">
                            <img
                                src="/new-logo.png"
                                alt="Header Image"
                                width={800}
                                height={300}
                                className="lg:w-full w-3/4"
                            />
                        </header>
                        <div className="flex justify-center items-center text-center">
                            <h1 className="text-3xl font-bold text-white px-4">
                                Thank you for your reservation.
                                <br />
                                Please check your email for ticket reservation.
                                <br />
                                Please bring your Infinite Living Grand Prize Coupon for
                                Validation.
                            </h1>
                        </div>
                    </main>
                </>
            )}
            {duplicateError && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-md w-96">
                        <h2 className="text-xl font-bold text-red-600">Duplicate Entry</h2>
                        <p className="mt-2 text-sm text-gray-700">{duplicateError}</p>
                        <button
                            onClick={() => setDuplicateError(null)} // Close the popup
                            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

        </div>


    );
};

export default MyComponent;
