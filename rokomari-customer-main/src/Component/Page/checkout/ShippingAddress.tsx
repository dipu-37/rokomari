import React from 'react'

const selectArrow = `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' viewBox='0 0 12 12'%3e%3cpath stroke='%236B7280' stroke-linecap='round' stroke-width='1.5' d='M2.5 4.5h7M2.5 7.5h7'/%3e%3c/svg%3e")`;

const selectStyle = {
  backgroundImage: selectArrow,
  backgroundPosition: 'right 0.75rem center',
  backgroundRepeat: 'no-repeat',
  backgroundSize: '0.7em',
};
export default function ShippingAddress({ pickupLocation, setPickupLocation }: { pickupLocation: string; setPickupLocation: (location: string) => void;}) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-1">Shipping Address</h2>
      <p className="text-sm text-gray-500 mb-6">
        Please Fill Out Your Information
      </p>

      <div className="flex items-center space-x-8 mb-6">
        <span className="text-sm font-medium">Pick Up Your Parcel From:</span>
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <input
              type="radio"
              id="home"
              name="pickup"
              value="home"
              checked={pickupLocation === 'home'}
              onChange={() => setPickupLocation('home')}
              className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
            />
            <label htmlFor="home" className="ml-2 block text-sm text-gray-900">
              Home
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="radio"
              id="office"
              name="pickup"
              value="office"
              checked={pickupLocation === 'office'}
              onChange={() => setPickupLocation('office')}
              className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
            />
            <label
              htmlFor="office"
              className="ml-2 block text-sm text-gray-900"
            >
              Office
            </label>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label htmlFor="name" className="text-sm font-medium ">
            Name
          </label>
          <input
            type="text"
            id="name"
            className="mt-1 block w-full border  rounded  sm:text-sm p-2"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="phone"
              className="text-sm font-medium text-gray-700"
            >
              Phone No
            </label>
            <input
              type="text"
              id="phone"
              className="mt-1 block w-full border border-gray-300 rounded focus:border-blue-500 sm:text-sm p-2"
            />
          </div>
          <div>
            <label
              htmlFor="alt-phone"
              className="text-sm font-medium text-gray-700"
            >
              Alternative Phone No
            </label>
            <input
              type="text"
              id="alt-phone"
              className="mt-1 block w-full border border-gray-300 rounded focus:border-blue-500 sm:text-sm p-2"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <select
            style={selectStyle}
            className="appearance-none mt-1 block w-full border border-gray-300 rounded focus:border-blue-500 sm:text-sm p-2 bg-white"
          >
            <option>Bangladesh</option>
          </select>
          <select
            style={selectStyle}
            className="appearance-none mt-1 block w-full border border-gray-300 rounded focus:border-blue-500 sm:text-sm p-2 bg-white"
          >
            <option>Select City</option>
          </select>
          <select
            style={selectStyle}
            className="appearance-none mt-1 block w-full border border-gray-300 rounded focus:border-blue-500 sm:text-sm p-2 bg-white"
          >
            <option>Select Area</option>
          </select>
        </div>

        <div>
          <textarea
            rows={4}
            placeholder="আপনার ফ্ল্যাট, সড়ক, পাড়া-মহল্লার নাম, পরিচিতির এলাকা উল্লেখ করুন"
            className="mt-1 block w-full border border-gray-300 rounded focus:border-blue-500 sm:text-sm p-2"
          ></textarea>
        </div>
      </div>
    </div>
  );
}
