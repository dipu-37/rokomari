/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from 'next/image';
import React from 'react'


interface PaymentOptionProps {
  id: string;
  label: React.ReactNode;
  checked: boolean;
  onChange: (id: string) => void;
}

const CodLogo = () => (
  <div className="flex items-center space-x-3">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-8 w-8 text-blue-500 flex-shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
      />
    </svg>
    <span className="text-gray-700 font-medium">ক্যাশ অন ডেলিভারি</span>
  </div>
);

const BkashLogo = () => (
  <Image
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtajRKYYWNo9AmUfZm77WCfOrh6RaMdMgT-w&s"
    alt="bKash"
    width={28}  // adjust as needed
    height={28} // adjust as needed
    className="object-contain"
  />
);

const NagadLogo = () => (
  <Image
    src="https://vectorseek.com/wp-content/uploads/2022/02/vectorseek.com-Nagad-Logo-Vector.png"
    alt="Nagad"
        width={28}  // adjust as needed
    height={28} // adjust as needed
    className="h-10 object-contain"
  />
);
const RocketLogo = () => (
  <Image
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXKRmNqo5LxwsQwMPJ7CNOSulcbqPxIFFsFg&s"
    alt="Rocket"
        width={28}  // adjust as needed
    height={28} // adjust as needed
    className="h-9 object-contain"
  />
);

const CardLogos = () => (
  <div className="flex items-center space-x-2">
    <Image
      src="https://png.pngtree.com/png-clipart/20250105/original/pngtree-atm-card-banking-flat-icon-png-image_5477455.png"
      alt="Mastercard"
      className="h-6"
          width={28}  // adjust as needed
    height={28} // adjust as needed
    />
    <Image
      src="https://img.favpng.com/5/3/25/money-ico-credit-card-icon-png-favpng-GjuX0wQgFEYSdUdEgp9xgZfP8.jpg"
      alt="American Express"
      className="h-6"
          width={28}  // adjust as needed
    height={28} // adjust as needed
    />
    <Image
      src="https://cdn.iconscout.com/icon/free/png-256/free-visa-credit-card-icon-svg-png-download-1547549.png?f=webp"
      alt="UnionPay"
      className="h-6"
          width={28}  // adjust as needed
    height={28} // adjust as needed
    />
    <Image
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJYVY5k2bJWw8sL0I7ovlWIHO_82NPhbdqaQ&s"
      alt="DBBL Nexus"
      className="h-6"
          width={28}  // adjust as needed
    height={28} // adjust as needed
    />
  </div>
);

const PaymentOption: React.FC<PaymentOptionProps> = ({
  id,
  label,
  checked,
  onChange,
}) => (
  <label
    htmlFor={id}
    className={`flex items-center p-3 border rounded cursor-pointer transition-all duration-200 
            ${
              checked
                ? "border-blue-500 bg-blue-50"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
  >
    <input
      type="radio"
      name="paymentMethod"
      id={id}
      checked={checked}
      onChange={() => onChange(id)}
      className="hidden"
    />
    <div
      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 flex-shrink-0 ${
        checked ? "border-blue-500" : "border-gray-400"
      }`}
    >
      {checked && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>}
    </div>
    <div className="flex-grow">{label}</div>
  </label>
);

export default function PaymentMethod({
  selectedPayment,
  handlePaymentChange,
}: {
  selectedPayment: string;
  handlePaymentChange: any;
}) {
  return (
    <div>
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-1">Payment Method</h2>
          <p className="text-sm text-gray-500">
            (Please select a payment method)
          </p>
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="text-base font-semibold mb-1">ক্যাশ অন ডেলিভারি</h3>
            <p className="text-xs text-gray-500 mb-2">
              পণ্য হাতে পেয়ে টাকা পরিশোধ করুন
            </p>
            <PaymentOption
              id="cod"
              label={<CodLogo />}
              checked={selectedPayment === "cod"}
              onChange={handlePaymentChange}
            />
          </div>
          <div>
            <h3 className="text-base font-semibold mb-1">মোবাইল ওয়ালেট</h3>
            <p className="text-xs text-gray-500 mb-2">
              মোবাইল ওয়ালেট ব্যবহার করে টাকা পরিশোধ করুন
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <PaymentOption
                id="bkash"
                label={<BkashLogo />}
                checked={selectedPayment === "bkash"}
                onChange={handlePaymentChange}
              />
              <PaymentOption
                id="nagad"
                label={<NagadLogo />}
                checked={selectedPayment === "nagad"}
                onChange={handlePaymentChange}
              />
              <PaymentOption
                id="rocket"
                label={<RocketLogo />}
                checked={selectedPayment === "rocket"}
                onChange={handlePaymentChange}
              />
            </div>
          </div>
          <div>
            <h3 className="text-base font-semibold mb-1">
              ডেবিট / ক্রেডিট কার্ড
            </h3>
            <p className="text-xs text-gray-500 mb-2">
              কার্ড এর মাধ্যমে টাকা পরিশোধ করুন
            </p>
            <PaymentOption
              id="card"
              label={<CardLogos />}
              checked={selectedPayment === "card"}
              onChange={handlePaymentChange}
            />
          </div>
        </div>
        <div className="mt-6 flex items-center">
          <input
            id="terms"
            name="terms"
            type="checkbox"
            defaultChecked
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
            রকমারির শর্তাবলীতে সম্মতি প্রদান করছি।{" "}
            <a
              href="#"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              শর্তাবলী
            </a>
          </label>
        </div>
      </div>

      <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg text-lg transition-colors">
        অর্ডার নিশ্চিত করুন ৳661
      </button>
    </div>
  );
}
