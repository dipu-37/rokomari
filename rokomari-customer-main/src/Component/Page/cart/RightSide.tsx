import { GiftIcon } from 'lucide-react';
import Link from 'next/link';
import React from 'react';



const ArrowRightIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 ml-2"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17 8l4 4m0 0l-4 4m4-4H3"
    />
  </svg>
);

export default function RightSide({
  subtotal,
  deliveryCharge,
}: {
  subtotal: number;
  deliveryCharge: number;
}) {
  const payableTotal = subtotal + deliveryCharge;
  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-md shadow-sm p-6">
        <h2 className="text-lg font-semibold border-b border-dashed pb-4">
          Checkout Summary
        </h2>
        <div className="space-y-3 mt-4 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span>{subtotal.toLocaleString()} TK.</span>
          </div>
          <div className="flex justify-between border-t border-dashed pt-3">
            <span className="text-gray-600">
              Delivery and
              <br />
              Website Service Charge
            </span>
            <span>{deliveryCharge.toLocaleString()} TK.</span>
          </div>
          <div className="flex justify-between border-t border-dashed pt-3">
            <span className="text-gray-600">Total</span>
            <span>{payableTotal.toLocaleString()} TK.</span>
          </div>
          <div className="border-t border-dashed pt-3 mt-3 flex justify-between font-bold">
            <span>Payable Total</span>
            <span>{payableTotal.toLocaleString()} TK.</span>
          </div>
        </div>

        <div className="mt-6 p-3 flex items-center justify-between border-2 border-orange-100 rounded-md bg-orange-50">
          <span className="text-sm text-gray-700">
            আপনি অর্জন করবেন {Math.floor(subtotal / 10)} পয়েন্ট
          </span>
          <GiftIcon />
        </div>

        <Link href={'/checkout'} className="mt-6 w-full bg-[#4A90E2] text-white py-3 rounded-md flex items-center justify-center font-semibold hover:bg-blue-600 transition-colors">
          অর্ডার করতে এগিয়ে যান
          <ArrowRightIcon />
        </Link>

        <button className="mt-4 w-full border-2 border-[#6F42C1] text-[#6F42C1] py-3 rounded-md font-semibold hover:bg-purple-50 transition-colors">
          উপহার হিসেবে অর্ডার করুন
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Apply Promo Code or Voucher Code on the Shipping Page
        </p>
      </div>
    </div>
  );
}
