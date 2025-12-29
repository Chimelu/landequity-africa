"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "./AnimatedSection";
import { getProperties, type Property } from "@/lib/properties";

export default function LandsForSale() {
  const [lands, setLands] = useState<Property[]>([]);

  useEffect(() => {
    // Load properties from localStorage
    setLands(getProperties());
    
    // Listen for storage changes
    const handleStorageChange = () => {
      setLands(getProperties());
    };
    
    window.addEventListener("storage", handleStorageChange);
    const interval = setInterval(() => {
      setLands(getProperties());
    }, 1000);
    
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  return (
    <AnimatedSection delay={200}>
      <section className="py-16 bg-primary-green">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Lands For Sale
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-0.5 bg-primary-green"></div>
            <div className="w-2 h-2 bg-primary-green rounded-full"></div>
            <div className="w-12 h-0.5 bg-primary-green"></div>
          </div>
          <p className="text-xl text-white font-semibold">Prime Properties</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lands.slice(0, 3).map((land) => (
            <Link
              key={land.id}
              href="/buy"
              className="bg-gray-900 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow group border border-gray-800"
            >
              <div className="relative h-64 w-full">
                <Image
                  src={land.image}
                  alt={land.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-primary-green text-white px-4 py-2 rounded text-sm font-bold">
                  FOR SALE
                </div>
              </div>
              <div className="p-6 bg-gray-900">
                <div className="mb-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                    {land.propertyType || land.type}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-3 line-clamp-2">
                  {land.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{land.location}</p>
                <p className="text-white text-2xl font-bold">
                  {land.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/buy"
            className="inline-block bg-primary-green hover:bg-primary-green-dark text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            View All Lands
          </Link>
        </div>
      </div>
    </section>
    </AnimatedSection>
  );
}

