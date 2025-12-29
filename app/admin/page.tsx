"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { getProperties, addProperty, updateProperty, deleteProperty, type Property } from "@/lib/properties";

export default function AdminPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    propertyType: "",
    price: "",
    image: "",
    area: "",
    description: "",
  });

  useEffect(() => {
    // Load properties from localStorage
    setProperties(getProperties());
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const propertyData: Omit<Property, "id"> = {
      title: formData.title,
      location: formData.location,
      type: "Land",
      propertyType: formData.propertyType || undefined,
      price: formData.price,
      image: formData.image,
      area: formData.area || undefined,
      description: formData.description || undefined,
      status: "FOR SALE",
    };

    if (editingProperty) {
      // Update existing property
      const updated = updateProperty(editingProperty.id, propertyData);
      if (updated) {
        setProperties(getProperties());
        resetForm();
      }
    } else {
      // Add new property
      addProperty(propertyData);
      setProperties(getProperties());
      resetForm();
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      location: "",
      propertyType: "",
      price: "",
      image: "",
      area: "",
      description: "",
    });
    setEditingProperty(null);
    setIsFormOpen(false);
  };

  const handleEdit = (property: Property) => {
    setEditingProperty(property);
    setFormData({
      title: property.title,
      location: property.location,
      propertyType: property.propertyType || "",
      price: property.price,
      image: property.image,
      area: property.area || "",
      description: property.description || "",
    });
    setIsFormOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this land listing?")) {
      deleteProperty(id);
      setProperties(getProperties());
      if (editingProperty?.id === id) {
        resetForm();
      }
    }
  };

  return (
    <main className="min-h-screen bg-primary-green">
      <div className="bg-gradient-to-r from-primary-green to-primary-green-light text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">Admin Dashboard</h1>
              <p className="text-gray-200">Manage your land listings</p>
            </div>
            <Link
              href="/"
              className="text-white hover:text-primary-green-light transition-colors underline"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Add/Edit Form */}
        <div className="mb-8">
          <div className="bg-gray-900 rounded-lg shadow-lg p-6 border border-gray-800">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                {editingProperty ? "Edit Land Listing" : "Add New Land Listing"}
              </h2>
              {isFormOpen && (
                <button
                  onClick={resetForm}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>

            {!isFormOpen && !editingProperty && (
              <button
                onClick={() => setIsFormOpen(true)}
                className="w-full md:w-auto bg-primary-green hover:bg-primary-green-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                + Add New Land
              </button>
            )}

            {(isFormOpen || editingProperty) && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Title *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 bg-gray-800 text-white border-2 border-gray-700 rounded-lg focus:border-primary-green focus:outline-none"
                      placeholder="e.g., Prime Commercial Land"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 bg-gray-800 text-white border-2 border-gray-700 rounded-lg focus:border-primary-green focus:outline-none"
                      placeholder="e.g., Lagos, Nigeria"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Property Type *
                    </label>
                    <select
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 bg-gray-800 text-white border-2 border-gray-700 rounded-lg focus:border-primary-green focus:outline-none"
                    >
                      <option value="">Select Type</option>
                      <option value="COMMERCIAL LAND">Commercial Land</option>
                      <option value="RESIDENTIAL LAND">Residential Land</option>
                      <option value="AGRICULTURAL LAND">Agricultural Land</option>
                      <option value="DEVELOPMENT LAND">Development Land</option>
                      <option value="ESTATE LAND">Estate Land</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Price *
                    </label>
                    <input
                      type="text"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 bg-gray-800 text-white border-2 border-gray-700 rounded-lg focus:border-primary-green focus:outline-none"
                      placeholder="e.g., ₦45,000,000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Image URL *
                    </label>
                    <input
                      type="url"
                      name="image"
                      value={formData.image}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 bg-gray-800 text-white border-2 border-gray-700 rounded-lg focus:border-primary-green focus:outline-none"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Area (sqm)
                    </label>
                    <input
                      type="text"
                      name="area"
                      value={formData.area}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-gray-800 text-white border-2 border-gray-700 rounded-lg focus:border-primary-green focus:outline-none"
                      placeholder="e.g., 2,500 sqm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-2 bg-gray-800 text-white border-2 border-gray-700 rounded-lg focus:border-primary-green focus:outline-none resize-none"
                    placeholder="Describe the land..."
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="bg-primary-green hover:bg-primary-green-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    {editingProperty ? "Update Listing" : "Add Listing"}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Properties List */}
        <div className="bg-gray-900 rounded-lg shadow-lg p-6 border border-gray-800">
          <h2 className="text-2xl font-bold text-white mb-6">
            All Land Listings ({properties.length})
          </h2>

          {properties.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg mb-4">No land listings yet.</p>
              <button
                onClick={() => setIsFormOpen(true)}
                className="bg-primary-green hover:bg-primary-green-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Add Your First Listing
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property) => (
                <div
                  key={property.id}
                  className="bg-gray-800 rounded-lg shadow-lg overflow-hidden border border-gray-700 hover:border-primary-green transition-colors"
                >
                  <div className="relative h-48 w-full">
                    <Image
                      src={property.image}
                      alt={property.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-2 right-2 bg-primary-green text-white px-3 py-1 rounded text-xs font-bold">
                      FOR SALE
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="mb-2">
                      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                        {property.propertyType || property.type}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
                      {property.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-2">{property.location}</p>
                    {property.area && (
                      <p className="text-gray-400 text-sm mb-2">Area: {property.area}</p>
                    )}
                    <p className="text-white text-xl font-bold mb-4">
                      {property.price}
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(property)}
                        className="flex-1 bg-primary-green hover:bg-primary-green-dark text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(property.id)}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

