import React, { useState } from 'react';
import SummaryApi from '../common';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom'; // import useNavigate

const Customise = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    baseNote: 'woody',
    middleNote: 'floral',
    topNote: 'citrus',
    intensity: 'medium',
    bottleSize: '50ml',
    bottleColor: '#5a3d2b',
    labelText: '',
    specialInstructions: '',
    quantity: 1
  });

  const [isModalOpen, setIsModalOpen] = useState(false); // Modal state
  const [isSubmitting, setIsSubmitting] = useState(false); // Form submission state

  const notesOptions = {
    baseNote: [
      { value: 'woody', label: 'Woody' },
      { value: 'musky', label: 'Musky' },
      { value: 'amber', label: 'Amber' },
      { value: 'vanilla', label: 'Vanilla' }
    ],
    middleNote: [
      { value: 'floral', label: 'Floral' },
      { value: 'spicy', label: 'Spicy' },
      { value: 'fruity', label: 'Fruity' },
      { value: 'herbal', label: 'Herbal' }
    ],
    topNote: [
      { value: 'citrus', label: 'Citrus' },
      { value: 'fresh', label: 'Fresh' },
      { value: 'aquatic', label: 'Aquatic' },
      { value: 'green', label: 'Green' }
    ]
  };

  const navigate = useNavigate(); // using useNavigate for navigation

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true); // start the submission process

    try {
      const response = await fetch(SummaryApi.customPerfume.url, {
        method: SummaryApi.customPerfume.method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Custom perfume order placed!");
        setFormData({
          name: '',
          email: '',
          phone: '',
          baseNote: 'woody',
          middleNote: 'floral',
          topNote: 'citrus',
          intensity: 'medium',
          bottleSize: '50ml',
          bottleColor: '#5a3d2b',
          labelText: '',
          specialInstructions: '',
          quantity: 1
        });
        // navigate('/yourownproduct'); // navigate to the "Your Own Product" page after confirmation
      } else {
        toast.error(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Submit error:", error);
      toast.error("Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false); // end submission process
    }
  };

  const openModal = (e) => {
    e.preventDefault(); // prevent the default form submission
    setIsModalOpen(true); // open confirmation modal
  };

  const closeModal = () => {
    setIsModalOpen(false); // close the modal if canceled
  };

  const confirmSubmission = () => {
    setIsModalOpen(false); // close the modal and submit the order
    handleSubmit();
    toast.success("Your response is sent!");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Create Your Signature Scent
          </h1>
          <p className="mt-3 text-xl text-gray-500">
            Craft a perfume that's uniquely yours with our customization options
          </p>
        </div>

        <div className="bg-white shadow-xl rounded-lg overflow-hidden">
          <div className="p-6 sm:p-8">
            <form onSubmit={openModal}>
              {/* Personal Information */}
              <div className="mb-10">
                <h2 className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-200">
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Fragrance Composition */}
              <div className="mb-10">
                <h2 className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-200">
                  Fragrance Composition
                </h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {['baseNote', 'middleNote', 'topNote'].map((noteType) => (
                    <div key={noteType}>
                      <label htmlFor={noteType} className="block text-sm font-medium text-gray-700 mb-1">
                        {noteType === 'baseNote' ? 'Base Note' : noteType === 'middleNote' ? 'Middle Note' : 'Top Note'}
                      </label>
                      <select
                        id={noteType}
                        name={noteType}
                        value={formData[noteType]}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      >
                        {notesOptions[noteType].map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <label htmlFor="intensity" className="block text-sm font-medium text-gray-700 mb-1">
                    Intensity
                  </label>
                  <div className="flex items-center space-x-4">
                    {['light', 'medium', 'strong'].map((intensity) => (
                      <div key={intensity} className="flex items-center">
                        <input
                          type="radio"
                          id={intensity}
                          name="intensity"
                          value={intensity}
                          checked={formData.intensity === intensity}
                          onChange={handleChange}
                          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                        />
                        <label htmlFor={intensity} className="ml-2 block text-sm text-gray-700 capitalize">
                          {intensity}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottle Customization */}
              <div className="mb-10">
                <h2 className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-200">
                  Bottle Customization
                </h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="bottleSize" className="block text-sm font-medium text-gray-700 mb-1">
                      Bottle Size
                    </label>
                    <select
                      id="bottleSize"
                      name="bottleSize"
                      value={formData.bottleSize}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      {['30ml', '50ml', '100ml'].map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="bottleColor" className="block text-sm font-medium text-gray-700 mb-1">
                      Bottle Color
                    </label>
                    <div className="flex items-center">
                      <input
                        type="color"
                        id="bottleColor"
                        name="bottleColor"
                        value={formData.bottleColor}
                        onChange={handleChange}
                        className="h-10 w-10 rounded cursor-pointer"
                      />
                      <span className="ml-2 text-sm text-gray-500">
                        {formData.bottleColor.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="labelText" className="block text-sm font-medium text-gray-700 mb-1">
                      Label Text (Max 20 characters)
                    </label>
                    <input
                      type="text"
                      id="labelText"
                      name="labelText"
                      maxLength="20"
                      value={formData.labelText}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Options */}
              <div className="mb-10">
                <h2 className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-200">
                  Additional Options
                </h2>
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label htmlFor="specialInstructions" className="block text-sm font-medium text-gray-700 mb-1">
                      Special Instructions
                    </label>
                    <textarea
                      id="specialInstructions"
                      name="specialInstructions"
                      rows="4"
                      value={formData.specialInstructions}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
                      Quantity
                    </label>
                    <input
                      type="number"
                      id="quantity"
                      name="quantity"
                      min="1"
                      value={formData.quantity}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-6 bg-themeColor text-white font-semibold rounded-md hover:bg-hover focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Proceed with my Blend"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Confirm Your Order</h3>
            <p className="mb-4">Are you sure you want to place this order?</p>
            <div className="flex justify-between">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={confirmSubmission}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customise;



