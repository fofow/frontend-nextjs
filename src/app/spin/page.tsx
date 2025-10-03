"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";

const Wheel = dynamic(
  () => import("react-custom-roulette").then((mod) => mod.Wheel),
  { ssr: false }
);

interface Option {
  option: string;
  id: number;
  quantity: number;
}

const HOST = "https://popow.obengbunga.com/api";
// const HOST = "http://localhost:7777";

export default function Home(): JSX.Element {
  const [mustSpin, setMustSpin] = useState<boolean>(false);
  const [prizeNumber, setPrizeNumber] = useState<number>(0);
  const [isOpen, setIsOpen] = useState(false);
  const [item, setItem] = useState<string>();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${HOST}/wheel/products`);
        const datas = await res.json();
        setProducts(datas);
        setLoading(false);
      } catch (error) {
        setLoading(true);
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const data: Option[] = [];
  const tmpData: Option[] = [];
  const mapData: number[] = [];
  products.forEach((element: any, index: number) => {
    data.push({
      option: element.name,
      id: element.id,
      quantity: element.quantity,
    });

    if (element.quantity > 0) {
      mapData[element.id] = index;
      tmpData.push({
        option: element.name,
        id: element.id,
        quantity: element.quantity,
      });
    }
  });

  const closeModal = () => setIsOpen(false);

  const handleSpinClick = (): void => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${HOST}/wheel/products`);
        const datas = await res.json();
        setProducts(datas);
        setLoading(false);
      } catch (error) {
        setLoading(true);
        console.error("Error fetching data:", error);
      }
    };

    fetchData();

    if (!mustSpin) {
      const tmpPrizeNumber: number = Math.floor(Math.random() * tmpData.length);
      const prizeNumberID = tmpData[tmpPrizeNumber].id;
      const newPrizeNumber = mapData[prizeNumberID];
      setPrizeNumber(newPrizeNumber);
      setMustSpin(true);
    }
  };

  const finish = (): void => {
    const nameOption = data[prizeNumber].option;
    const id = data[prizeNumber].id;
    setItem(nameOption);
    const adjustData = async () => {
      try {
        const requestOptions: RequestInit = {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: id,
            name: nameOption,
            quantity: -1,
          }),
        };
        const res = await fetch(`${HOST}/wheel/product-adjust`, requestOptions);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    adjustData();
  };

  return (
    <main className="min-h-screen items-center justify-between p-10">
      <header className="w-full h-20 relative flex items-center justify-center">
        <img src="/logo.png" alt="Header Image" width={400} height={400}></img>
      </header>
      <div className="mx-auto pt-6 max-w-[480px] ">
        {isOpen && (
          <div className="fixed z-10 inset-0 overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen text-center sm:block sm:p-0">
              <div
                className="fixed inset-0 transition-opacity"
                aria-hidden="true"
              >
                <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
              </div>

              <span
                className="hidden sm:inline-block sm:align-middle sm:h-screen"
                aria-hidden="true"
              >
                &#8203;
              </span>

              <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="sm:flex sm:items-start">
                    <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-green-100 sm:mx-0 sm:h-10 sm:w-10">
                      {/* Heroicon name: check */}
                      <svg
                        className="h-6 w-6 text-green-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                      <h3
                        className="text-lg leading-6 font-medium text-gray-900"
                        id="modal-title"
                      >
                        Yey!!!
                      </h3>
                      <div className="mt-2">
                        <p className="text-sm text-gray-500">
                          Selamat Anda Mendapatkan {item}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button
                    type="button"
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-500 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                    onClick={closeModal}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {loading ? (
          <div>Loading</div>
        ) : (
          <>
            <Wheel
              mustStartSpinning={mustSpin}
              prizeNumber={prizeNumber}
              data={data}
              onStopSpinning={() => {
                setMustSpin(false);
                setIsOpen(true);
                finish();
              }}
              backgroundColors={["orange", "blue", "green"]}
              textColors={["#ffffff"]}
            />
            <button
              className="flex mx-auto rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-500 text-base font-medium text-white hover:bg-blue-700 "
              onClick={handleSpinClick}
            >
              SPIN
            </button>{" "}
          </>
        )}
      </div>
    </main>
  );
}
