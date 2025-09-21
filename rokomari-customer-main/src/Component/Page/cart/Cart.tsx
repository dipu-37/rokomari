/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';
import React, { useState } from 'react';
import LeftSide from './LeftSide';
import RightSide from './RightSide';

// --- Type Definitions ---

export interface Item {
  id: number;
  name: string;
  brand: string;
  image: string;
  price: number;
  originalPrice: number;
  stock: number | null;
  superDeal: boolean;
  selected: boolean;
  quantity: number;
}

// --- Main CartPage Component ---

const CartPage: React.FC = () => {
  // Static data representing the shopping cart items
  const initialItems: Item[] = [
    {
      id: 1,
      name: 'Prestige Electric Kettle- 2 Liter - Silver And Black',
      brand: 'Prestige',
      image:
        'https://img.freepik.com/free-vector/white-product-podium-with-green-tropical-palm-leaves-golden-round-arch-green-wall_87521-3023.jpg',
      price: 1090,
      originalPrice: 1180,
      stock: 3,
      superDeal: false,
      selected: false,
      quantity: 1,
    },
    {
      id: 2,
      name: 'GEEOO 15 Hours Sports Wireless Neckband - BL115',
      brand: 'GEEOO',
      image:
        'https://img.freepik.com/free-vector/white-product-podium-with-green-tropical-palm-leaves-golden-round-arch-green-wall_87521-3023.jpg',
      price: 653,
      originalPrice: 1070,
      stock: null,
      superDeal: true,
      selected: true,
      quantity: 1,
    },
    {
      id: 3,
      name: 'Cooperatives: The Golden Legacy',
      brand: 'Shamir Kumar Biswas',
      image:
        'https://img.freepik.com/free-vector/white-product-podium-with-green-tropical-palm-leaves-golden-round-arch-green-wall_87521-3023.jpg',
      price: 441,
      originalPrice: 700,
      stock: null,
      superDeal: true,
      selected: true,
      quantity: 1,
    },
  ];

  const [items, setItems] = useState<Item[]>(initialItems);

  // Calculate totals based on selected items
  const selectedItems = items.filter(item => item.selected);
  const subtotal = selectedItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const originalTotal = selectedItems.reduce(
    (acc, item) => acc + item.originalPrice * item.quantity,
    0
  );
  const deliveryCharge = 60;
  const payableTotal = subtotal + deliveryCharge;

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = e.target.checked;
    setItems(items.map(item => ({ ...item, selected: isChecked })));
  };

  const handleSelectItem = (id: number) => {
    setItems(
      items.map(item =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const handleQuantityChange = (id: number, amount: number) => {
    setItems(
      items.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + amount;
          return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 };
        }
        return item;
      })
    );
  };

  const allSelected = items.length > 0 && selectedItems.length === items.length;

  return (
    <div className="bg-[#F8F8F8]  font-sans p-4 max-[640px]:p-2 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Cart Items */}
        <LeftSide
          items={items}
          allSelected={allSelected}
          handleSelectAll={handleSelectAll}
          handleSelectItem={handleSelectItem}
          handleQuantityChange={handleQuantityChange}
          originalTotal={originalTotal}
        />

        {/* Right Column: Checkout Summary */}
        <RightSide subtotal={subtotal} deliveryCharge={deliveryCharge} />
      </div>
    </div>
  );
};

export default CartPage;
