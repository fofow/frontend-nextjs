"use client";

import React, { useState, useEffect, useRef } from "react";

const MyComponent: React.FC = () => {
  const [responseData, setResponseData] = useState<string | null>(null);
  const [number, setNumber] = useState("0000");
  const [isRunning, setIsRunning] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const winAudioRef = useRef<HTMLAudioElement | null>(null);

  const numbersList = ["0001", "0002", "0003", "0010", "1000", "0200", "0300", "0542"];

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;

    if (isRunning) {
      interval = setInterval(() => {
        const randomIndex = Math.floor(Math.random() * numbersList.length);
        setNumber(numbersList[randomIndex]);
      }, 100); // Change every 0.1 second
    } else {
      // Stop the random sound when the interval stops
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0; // Reset the audio to the beginning

        // Play the winning sound
        if (winAudioRef.current) {
          winAudioRef.current.play().catch(error => console.error('Winning sound playback failed:', error));
        }

        // Update responseData with the last displayed number
        setResponseData(number);

        // Reset the number to "0000"
        setNumber("0000");
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, number]);

  useEffect(() => {
    // Clear responseData when component mounts
    setResponseData(null);
  }, []);

  const handleToggle = () => {
    setIsRunning(prev => !prev);

    if (!isRunning) {
      // Only play the sound when starting
      if (audioRef.current) {
        audioRef.current.play().catch(error => console.error('Playback failed:', error));
      }
    }
  };

  const handleBackClick = () => {
    // Clear responseData and navigate back
    setResponseData(null);
    // window.history.back(); // Navigate back in history
  };

  return (
    <div>
      {!responseData && (
        <main
          className="min-h-screen items-center justify-between p-10"
          style={{ backgroundColor: "#063152" }}
        >
          <header className="w-full h-20 relative flex items-center justify-center">
            <img
              src="/new-logo.png"
              alt="Header Image"
              width={400}
              height={400}
            />
          </header>
          <div
            className="flex flex-col items-center justify-center min-h-screen"
            style={{ backgroundColor: "#063152" }}
          >
            <div className="flex items-center">
              <div className="absolute top-0 left-0 w-1/4 h-full flex flex-col items-center justify-center">
                <img
                  src="/p1.png"
                  alt="Left Image 1"
                  width={300}
                  height={150}
                  style={{ pointerEvents: 'none' }}
                />
                <img
                  src="/p2.png"
                  alt="Left Image 2"
                  width={400}
                  height={150}
                  style={{ pointerEvents: 'none' }}
                />
              </div>


              <div className="flex flex-col items-center justify-center">
                <h1 className="font-bold text-center text-white mb-64" style={{fontSize: "200px"}}>
                  {number}
                </h1>
                <button
                  onClick={handleToggle}
                  className="px-4 py-2 bg-white text-blue-800 rounded-lg mt-4"
                >
                  {isRunning ? "Stop" : "Start"}
                </button>
              </div>

              <div className="absolute top-0 right-0 w-1/4 h-full flex flex-col items-center justify-center">
              {/* <div className="absolute top-0 right-0 w-1/4 h-full flex flex-col items-center justify-center"> */}
                <img
                  src="/p1.png"
                  alt="Left Image"
                  width={300}
                  height={150}
                  style={{ pointerEvents: 'none' }} // Space between image and number
                />
                <img
                  src="/p2.png"
                  alt="Left Image 2"
                  width={400}
                  height={150}
                  style={{ pointerEvents: 'none' }}
                />

              </div>
            </div>
            {/* Add the random sound audio element */}
            <audio ref={audioRef} src="/spin.mp3" loop />
            {/* Add the winning sound audio element */}
            <audio ref={winAudioRef} src="/winner.mp3" />
          </div>
        </main>
      )}

      {responseData && (
        <main
        className="min-h-screen items-center justify-between p-10"
        style={{ backgroundColor: "#063152" }}
      >
        <header className="w-full h-20 relative flex items-center justify-center">
          <img
            src="/new-logo.png"
            alt="Header Image"
            width={400}
            height={400}
          />
        </header>

          <div id="content">
            <div
              className="flex flex-col items-center justify-center min-h-screen"
              style={{ backgroundColor: "#063152" }}
            >
              <div className="absolute top-0 left-0 w-1/4 h-full flex flex-col items-center justify-center ml-56">
                <div className="flex justify-between">
                  <div>
                    <h1 className="text-2xl lg:text-4xl text-center text-[#e8c98a] font-semibold">
                      Grand Prize
                    </h1>
                    <h1 className="text-2xl lg:text-4xl text-center text-[#e8c98a] font-semibold">
                      Announcement 2024
                    </h1>
                    <br />
                    <br />

                    <h1 className="text-2xl lg:text-4xl text-center text-[#e8c98a] font-semibold">
                      <table>
                        <tr className="text-left">No
                          

                          <td className="text-right pl-10">:</td>
                          <td className="text-right pl-20">{responseData}</td>

                          

                        </tr>
                        <tr className="text-left">Nama 
                          <td className="text-right pl-10">:</td>
                          <td className="text-right pl-20"></td>

                        </tr>

                      </table>
                    </h1>

                  </div>


                </div>

              </div>



              <div className="flex items-center">
                <div className="absolute top-0 right-0 w-1/4 h-full flex flex-col items-center justify-center mr-52">
                  <img
                    src="/p1.png"
                    alt="Left Image"
                    width={300}
                    height={150}
                    style={{ pointerEvents: 'none' }} // Space between image and number
                  />
                  <img
                    src="/p2.png"
                    alt="Left Image 2"
                    width={400}
                    height={150}
                    style={{ pointerEvents: 'none' }}
                  />

                </div>
                <div style={{ textAlign: "center", marginTop: "500px" }}>
                  <button
                    onClick={handleBackClick}
                    style={{ display: "inline-block", padding: "10px 20px", backgroundColor: "#007bff", color: "#fff", textDecoration: "none", borderRadius: "5px", fontWeight: "600", maxWidth: "100%" }}
                  >
                  Back
                </button>
              </div>
              </div>
            </div>


          </div>
        </main>
      )}
    </div>
  );
};

export default MyComponent;
