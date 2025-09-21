import React from 'react'

export default function CheckoutSummary() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-6 border-b border-gray-200 pb-4">
        Checkout Summary
      </h2>
      <div className="space-y-4 text-sm">
        <div className="flex justify-between items-center">
          <span>Subtotal</span>
          <span>56 TK.</span>
        </div>
        <div className="border-b border-dotted border-gray-300 my-2"></div>
        <div className="flex justify-between items-center">
          <span>Delivery and Website Service Charge</span>
          <span>62 TK.</span>
        </div>
        <div className="border-b border-dotted border-gray-300 my-2"></div>
        <div className="flex justify-between items-center font-semibold">
          <span>Total</span>
          <span>118 TK.</span>
        </div>
        <div className="border-b border-gray-300 my-3"></div>
        <div className="flex justify-between items-center font-bold text-base">
          <span>Payable Total</span>
          <span>118 TK.</span>
        </div>
      </div>
    </div>
  );
}
