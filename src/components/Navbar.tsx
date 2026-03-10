"use client";

import React, { useState } from "react";
import Link from "next/link";
import { User, Menu, X, ShieldCheck } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 top-0 left-0 border-b border-dark-700 bg-black/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center gap-2 text-2xl font-bold">
            <ShieldCheck className="text-yellow-400 w-8 h-8" />
            <Link href="/" className="text-white hover:text-yellow-400 transition">
              Kidan<span className="text-yellow-400">Pay</span>
            </Link>
          </div>
          
          <div className="hidden md:ml-6 md:flex md:space-x-8">
            <Link href="/dashboard" className="text-gray-300 hover:text-white px-3 py-2 rounded-md font-medium transition">Dashboard</Link>
            <Link href="/trades/create" className="text-gray-300 hover:text-white px-3 py-2 rounded-md font-medium transition">Create Trade</Link>
            <Link href="/profile/123" className="text-gray-300 hover:text-white px-3 py-2 rounded-md font-medium transition">Profile</Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-300 hover:text-white font-medium px-4 py-2 hover:bg-dark-800 rounded">Log In</button>
            <button className="btn-primary">Sign Up</button>
          </div>
          
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {isOpen && (
        <div className="md:hidden bg-dark-800 border-b border-dark-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/dashboard" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Dashboard</Link>
            <Link href="/trades/create" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Create Trade</Link>
          </div>
        </div>
      )}
    </nav>
  );
}