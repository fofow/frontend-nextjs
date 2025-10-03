"use client";

import Link from "next/link";
import React, { useState } from "react";

const products = [
  {
    color: "orange",
    title: "Cementing Division",
    slug: "cementing-division",
  },
  {
    color: "orange",
    title: "Drilling Fluid Division",
    slug: "drilling-fluid-division",
  },
  {
    color: "orange",
    title: "Wireline Logging Services",
    slug: "welltech-division",
  },
  {
    color: "orange",
    title: "Directional Drilling Services",
    slug: "production-optimization-divison",
  },
  {
    color: "orange",
    title: "Production Optimization Division",
    slug: "drilling-division",
  },
  {
    color: "orange",
    title: "Drilling Division & Seismic Division",
    slug: "seismic-division",
  },
  {
    color: "orange",
    title: "Integrated Solution Division & Shipping Division",
    slug: "integrated-solution-division",
  },
];

const MyComponent: React.FC = () => {
  return (
    <>
      <div className="p-24 flex flex-wrap justify-center">
        {products.map((product, i) => (
          <a href={`product/${product.slug}`}
            key={i}
            className="m-6 relative overflow-hidden bg-orange-500 rounded-lg max-w-xs shadow-lg"
          >
            <div className="relative pt-40 px-40 flex items-center justify-center">
              <div className="block absolute w-48 h-48 bottom-0 left-0 -mb-24 ml-3"></div>
            </div>
            <div className="relative text-white px-6 pb-6 mt-6">
              <div className="flex justify-between">
                <span className="block font-semibold text-xl">
                  {product.title}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </>
  );
};

export default MyComponent;
