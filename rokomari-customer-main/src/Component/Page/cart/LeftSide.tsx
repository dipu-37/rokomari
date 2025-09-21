import { ClockIcon, Trash2 } from "lucide-react";
import { Item } from "./Cart";
import Image from "next/image";

interface LeftSideProps {
  items: Item[];
  allSelected: boolean;
  handleSelectAll: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSelectItem: (id: number) => void;
  handleQuantityChange: (id: number, amount: number) => void;
  originalTotal: number;
}



const EmiIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 mr-2 text-green-600"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
    />
  </svg>
);



export default function LeftSide({
  items,
  allSelected,
  handleSelectAll,
  handleSelectItem,
  handleQuantityChange,
  originalTotal,
}: LeftSideProps) {
  return (
    <div className="lg:col-span-2">
      <div className="bg-white rounded-md shadow-sm">
        <div className="p-4 border-b flex justify-between items-center">
          <div className="flex items-center">
            <input
              type="checkbox"
              className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              checked={allSelected}
              onChange={handleSelectAll}
            />
            <label className="ml-3 max-[640px]:text-xs text-gray-700">
              Select All ({items.length} Items)
            </label>
          </div>
          <div className="text-gray-700 max-[640px]:text-xs text-nowrap">
            your total:{' '}
            <span className="text-red-500 line-through">1,770 Tk.</span>{' '}
            <span className="text-green-600 font-semibold">
              {originalTotal.toLocaleString()} Tk.
            </span>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="divide-y divide-gray-200">
          {items.map(item => (
            <div
              key={item.id}
              className="p-4 flex items-start space-x-4 relative"
            >
              {item.superDeal && (
                <div className="absolute top-0 left-0 bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded-br-lg rounded-tl-md">
                  Super Deal
                </div>
              )}
              <input
                type="checkbox"
                className={`mt-8 h-5 w-5 rounded border-gray-300 ${
                  item.selected ? 'text-blue-600' : ''
                } focus:ring-blue-500`}
                checked={item.selected}
                onChange={() => handleSelectItem(item.id)}
              />
              <Image
                src={item.image}
                alt={item.name}
                width={96}
                height={96}
                className="object-cover max-[640px]:w-16 max-[640px]:h-16 rounded-md"
              />

              <div className="flex-1 flex flex-col h-24 justify-between">
                <div>
                  <h3 className="text-sm text-gray-800">
                    {item.name.slice(0, 20)}...
                  </h3>
                  <p className="text-xs text-gray-500">{item.brand}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Trash2 className="hover:text-red-500" />
                    {item.stock && (
                      <p className="ml-4 text-xs text-red-500">
                        Only {item.stock} available
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end h-24 justify-between">
                <div className="flex items-center border rounded-md">
                  <button
                    onClick={() => handleQuantityChange(item.id, -1)}
                    className="px-2 py-1 text-gray-600 hover:bg-gray-100 rounded-l-md"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 text-sm">{item.quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(item.id, 1)}
                    className="px-2 py-1 text-gray-600 hover:bg-gray-100 rounded-r-md"
                  >
                    +
                  </button>
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-right max-[640px]:text-xs">
                    {(item.price * item.quantity).toLocaleString()} Tk.
                  </p>
                  <p className="text-sm max-[640px]:text-xs text-red-500 line-through text-right">
                    {(item.originalPrice * item.quantity).toLocaleString()} Tk.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Info Boxes */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-md shadow-sm p-4  flex items-center">
          <ClockIcon />
          <span className="ms-2">এখনি রিটার্ন সুবিধা</span>
        </div>
        <div className="bg-white rounded-md shadow-sm p-4 flex items-center">
          <EmiIcon />
          <span>EMI তে কেনাকাটার সুবিধা</span>
        </div>
      </div>
    </div>
  );
}
