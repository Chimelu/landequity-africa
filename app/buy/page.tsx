"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { getProperties, type Property } from "@/lib/properties";

const locations = ["All", "Lagos", "Abuja", "Port Harcourt", "Kano", "Ibadan", "Enugu", "Kaduna"];

const propertyTypeFilters = [
  { name: "Commercial Land", count: 45 },
  { name: "Residential Land", count: 38 },
  { name: "Development Land", count: 32 },
  { name: "Estate Land", count: 28 },
  { name: "Agricultural Land", count: 15 },
];

export default function BuyPage() {
  const [allProperties, setAllProperties] = useState<Property[]>([]);
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    // Load properties from localStorage
    setAllProperties(getProperties());
    
    // Listen for storage changes to update when admin makes changes
    const handleStorageChange = () => {
      setAllProperties(getProperties());
    };
    
    window.addEventListener("storage", handleStorageChange);
    // Also check periodically for changes (in case changes are made in same tab)
    const interval = setInterval(() => {
      setAllProperties(getProperties());
    }, 1000);
    
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const filteredProperties = allProperties.filter((property) => {
    const locationMatch = selectedLocation === "All" || property.location === selectedLocation;
    const typeMatch = selectedType === "All" || property.propertyType === selectedType;
    return locationMatch && typeMatch;
  });

  return (
    <main className="min-h-screen bg-primary-green">
      {/* Breadcrumb - Hidden on mobile */}
      <div className="bg-gray-900 py-4 border-b border-gray-800 hidden md:block">
        <div className="container mx-auto px-4">
          <p className="text-gray-400">
            Home <span className="mx-2">/</span> <span className="text-white">Buy Land</span>
          </p>
        </div>
      </div>

      {/* Header Section */}
      <div className="bg-primary-green py-8 border-b border-primary-green-dark">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Buy Land
              </h1>
              <button className="bg-primary-green hover:bg-primary-green-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Book an appointment
              </button>
            </div>
            <div className="text-lg text-white font-semibold">
              {filteredProperties.length} Properties
            </div>
          </div>

          {/* Search Bar */}
          <div className="max-w-5xl">
            <div className="bg-gray-900 rounded-lg p-4 shadow-lg border border-gray-800">
              {/* Top Row - I'm looking for */}
              <div className="mb-3 relative">
                <select className="w-full px-4 py-3 pr-10 bg-primary-green text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-cyan text-base md:text-lg appearance-none cursor-pointer">
                  <option value="">I&apos;m looking for...</option>
                  <option value="commercial-land">Commercial Land</option>
                  <option value="residential-land">Residential Land</option>
                  <option value="agricultural-land">Agricultural Land</option>
                  <option value="development-land">Development Land</option>
                  <option value="estate-land">Estate Land</option>
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              
              {/* Bottom Row - Three fields + Search button */}
              <div className="flex flex-col md:flex-row gap-3">
                <div className="flex-1 relative">
                  <select className="w-full px-4 py-3 pr-10 bg-primary-green text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-cyan text-base md:text-lg appearance-none cursor-pointer">
                    <option value="">Select Area</option>
                    {locations.filter(l => l !== "All").map((location) => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                
                <div className="flex-1 relative">
                  <select className="w-full px-4 py-3 pr-10 bg-primary-green text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-cyan text-base md:text-lg appearance-none cursor-pointer">
                    <option value="">Land Size</option>
                    <option value="500-1000">500 - 1,000 sqm</option>
                    <option value="1000-2000">1,000 - 2,000 sqm</option>
                    <option value="2000-5000">2,000 - 5,000 sqm</option>
                    <option value="5000+">5,000+ sqm</option>
                  </select>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                
                <div className="flex-1 relative">
                  <select className="w-full px-4 py-3 pr-10 bg-primary-green text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-cyan text-base md:text-lg appearance-none cursor-pointer">
                    <option value="">Price Range</option>
                    <option value="0-25m">₦0 - ₦25M</option>
                    <option value="25-50m">₦25M - ₦50M</option>
                    <option value="50-100m">₦50M - ₦100M</option>
                    <option value="100m+">₦100M+</option>
                  </select>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                
                <button className="bg-primary-green hover:bg-primary-green-dark text-white px-6 md:px-8 py-3 rounded-lg font-bold text-base md:text-lg transition-colors whitespace-nowrap w-full md:w-auto">
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0 hidden lg:block">
            <div className="bg-gray-900 rounded-lg shadow-lg p-6 border border-gray-800 sticky top-24">
              <h3 className="text-xl font-bold text-white mb-6">Land Type</h3>
              <div className="space-y-3">
                {propertyTypeFilters.map((filter, index) => (
                  <label key={index} className="flex items-center justify-between cursor-pointer hover:text-primary-green-light transition-colors">
                    <span className="text-gray-300">{filter.name}</span>
                    <span className="text-gray-500 text-sm">({filter.count})</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              {/* View Toggle - Hidden on mobile, visible on desktop */}
              <div className="hidden md:flex items-center gap-4">
                <div className="flex items-center gap-2 bg-gray-900 rounded-lg p-1 border border-gray-800">
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded transition-colors ${
                      viewMode === "list"
                        ? "bg-primary-green text-white shadow"
                        : "text-gray-400 hover:text-white"
                    }`}
                    aria-label="List view"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded transition-colors ${
                      viewMode === "grid"
                        ? "bg-primary-green text-white shadow"
                        : "text-gray-400 hover:text-white"
                    }`}
                    aria-label="Grid view"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-300 hidden sm:inline">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 bg-gray-900 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-cyan text-sm sm:text-base w-full sm:w-auto"
                >
                  <option value="default">Default Order</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                </select>
              </div>
            </div>

            {/* Properties Grid/List */}
            {/* On mobile, always show list view; on desktop, respect viewMode state */}
            <div className={
              // On mobile (below md), always use list view (space-y-6)
              // On desktop (md and above), use grid if viewMode is grid
              viewMode === "grid" 
                ? "space-y-6 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6" 
                : "space-y-6"
            }>
              {filteredProperties.map((property) => (
                // On mobile, always render list view; on desktop, respect viewMode
                <div key={property.id}>
                  {/* List View - Always visible on mobile, visible on desktop when viewMode is list */}
                  <div
                    className={`bg-gray-900 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow group flex flex-col md:flex-row border border-gray-800 ${
                      viewMode === "grid" ? "hidden md:flex" : "flex"
                    }`}
                  >
                    <div className="relative h-64 md:h-48 md:w-80 flex-shrink-0 w-full">
                      <Image
                        src={property.image}
                        alt={property.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4 bg-primary-green text-white px-4 py-2 rounded text-sm font-bold">
                        FOR SALE
                      </div>
                    </div>
                    <div className="p-4 md:p-6 bg-gray-900 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="mb-2">
                          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                            {property.propertyType || property.type}
                          </span>
                        </div>
                        <h3 className="text-lg md:text-xl font-bold text-white mb-3">
                          {property.title}
                        </h3>
                        <p className="text-gray-400 text-sm mb-4">{property.location}</p>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4">
                        <p className="text-white text-xl md:text-2xl font-bold">
                          {property.price}
                        </p>
                        <Link
                          href={`/property/${property.id}`}
                          className="bg-primary-green hover:bg-primary-green-dark text-white px-4 md:px-6 py-2 rounded-lg font-semibold transition-colors text-sm md:text-base w-full sm:w-auto inline-block text-center"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                  
                  {/* Grid View - Only visible on desktop when viewMode is grid */}
                  {viewMode === "grid" && (
                    <Link
                      key={`grid-${property.id}`}
                      href={`/property/${property.id}`}
                      className="hidden md:block bg-gray-900 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow group border border-gray-800"
                    >
                      <div className="relative h-64 w-full">
                        <Image
                          src={property.image}
                          alt={property.title}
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
                            {property.propertyType || property.type}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-white mb-3 line-clamp-2">
                          {property.title}
                        </h3>
                        <p className="text-gray-400 text-sm mb-4">{property.location}</p>
                        <p className="text-white text-2xl font-bold">
                          {property.price}
                        </p>
                      </div>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-gray-400 mb-4">No land found matching your filters.</p>
            <button
              onClick={() => {
                setSelectedLocation("All");
                setSelectedType("All");
              }}
              className="bg-primary-green hover:bg-primary-green-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

