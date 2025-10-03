"use client";

// import { useRouter } from 'next/navigation'
import React, { useState } from "react";
import { Fade } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Link,
} from "@nextui-org/react";

const divStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundSize: "cover",
  height: "400px",
};

// export function generateStaticParams() {
//   return [
//     {
//       color: "orange",
//       title: "Cementing Division",
//       slug: "cementing-division",
//     },
//     {
//       color: "green",
//       title: "Drilling Fluid Division",
//       slug: "drilling-fluid-division",
//     },
//     {
//       color: "green",
//       title: "Welltech Division",
//       slug: "welltech-division",
//     },
//     {
//       color: "green",
//       title: "Production Optimization Divison",
//       slug: "production-optimization-divison",
//     },
//     {
//       color: "green",
//       title: "Drilling Division",
//       slug: "drilling-division",
//     },
//     {
//       color: "green",
//       title: "Seismic Division",
//       slug: "seismic-division",
//     },
//     {
//       color: "green",
//       title: "Integrated Solution Division",
//       slug: "integrated-solution-division",
//     },
//     {
//       color: "green",
//       title: "Shipping Division",
//       slug: "shipping-division",
//     },
//   ];
// }

const fadeImages = [
  {
    url: "/slideshow1.jpg",
    // caption: "First Slide",
  },
  {
    url: "/slideshow2.jpg",
    // caption: "Second Slide",
  },
  {
    url: "/slideshow3.jpg",
    // caption: "Third Slide",
  },
];

let getProductByName = new Map<string, any>([
  [
    "cementing-division",
    [
      {
        color: "orange",
        title: "Anti Gas Migration Cement Slurry",
        image: "https://picsum.photos/400/400",
        video: "/video.mp4",
      },
      {
        color: "orange",
        title: "Oilfield Chemical Department",
        image: "https://picsum.photos/400/400",
        video: "/video.mp4",
      },
      {
        color: "orange",
        title: "Liquid Lightened Low Density Cement Slurry System",
        image: "https://picsum.photos/400/400",
        video: "/video.mp4",
      },
      {
        color: "orange",
        title: "Directional Drilling Services",
        image: "https://picsum.photos/400/400",
        video: "/video.mp4",
      },
      {
        color: "orange",
        title: "PC-COCEM",
        image: "https://picsum.photos/400/400",
        video: "/video.mp4",
      },
      {
        color: "orange",
        title: "Remote Control Top Drive Rotating Cement Head",
        image: "https://picsum.photos/400/400",
        video: "/video.mp4",
      },
      {
        color: "orange",
        title: "Integrated Solution Division & Shipping Division",
        image: "https://picsum.photos/400/400",
        video: "/video.mp4",
      },
    ],
  ],
]);

const MyComponent: React.FC = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [size, setSize] = React.useState("md");

  const handleOpenFull = (size: any) => {
    setSize(size);
    onOpen();
  };

  return (
    <>
      <header className="w-full h-20 relative mx-40 my-6 flex items-c justify-left">
        <img src="/logo.png" alt="Header Image" width={400} height={400}></img>
      </header>

      <div className="relative min-h-screen">
        <div className="bg-cover w-full flex justify-center items-center">
          <div className="w-full bg-white bg-opacity-40 backdrop-filter backdrop-blur-lg">
            <div className="w-12/12 mx-auto rounded-2xl bg-white px-40 bg-opacity-40 backdrop-filter backdrop-blur-lg">
              <div className="slide-container">
                <Fade>
                  {fadeImages.map((fadeImage, index) => (
                    <div key={index}>
                      <img style={{ width: "100%" }} src={fadeImage.url} />
                    </div>
                  ))}
                </Fade>
              </div>

              <div className="relative flex min-h-screen py-10 justify-center overflow-hidden bg-gray- ">
                <div className="mx-auto max-w-screen-xl w-full">
                  <div className="grid w-full sm:grid-cols-2 xl:grid-cols-4 gap-6">
                    {getProductByName
                      .get("cementing-division")
                      .map((product: any, i: any) => (
                        <>
                          <Modal size="full" isOpen={isOpen} onClose={onClose}>
                            <ModalContent>
                              {(onClose: any) => (
                                <>
                                  <ModalBody className="items-center">
                                    <div
                                      className="relative w-full"
                                      style={{ paddingBottom: "56.25%" }}
                                    >
                                      <video
                                        className="absolute inset-0 w-full h-full object-cover"
                                        controls
                                        preload="none"
                                      >
                                        <source
                                          src={product.video}
                                          type="video/mp4"
                                        />
                                        Your browser does not support the video
                                        tag.
                                      </video>
                                    </div>
                                  </ModalBody>
                                  <ModalFooter>
                                    <Button color="danger" onPress={onClose}>
                                      Close
                                    </Button>
                                  </ModalFooter>
                                </>
                              )}
                            </ModalContent>
                          </Modal>

                          <div className="relative flex flex-col shadow-md rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 max-w-sm">
                            <Link
                              onPress={() => handleOpenFull("full")}
                              key={i}
                              // href={""}
                              className="hover:text-orange-600 absolute z-30 top-2 right-0 mt-2 mr-3"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke-width="1.5"
                                stroke="currentColor"
                                className="w-6 h-6"
                              >
                                <path
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                                />
                              </svg>
                            </Link>
                            <Link
                              onPress={() => handleOpenFull("full")}
                              key={i}
                              // href={""}
                              className="z-20 absolute h-full w-full top-0 left-0 "
                            >
                              &nbsp;
                            </Link>
                            <div className="h-auto overflow-hidden">
                              <div className="h-44 overflow-hidden relative">
                                <img src={product.image} alt="" />
                              </div>
                            </div>
                            <div className="bg-white py-4 px-3">
                              <h3 className="text-xs mb-2 font-medium">
                                {product.title}
                              </h3>
                            </div>
                          </div>
                        </>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MyComponent;
