import Link from "next/link";
import React from "react";
// Landing Page MVP (Hero + How it works)
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 space-y-16">
      <section className="text-center space-y-6 max-w-2xl mt-12">
        <h1 className="text-5xl font-bold leading-tight">
          Secure Every Transaction with <span className="text-yellow-400">KidanPay</span>
        </h1>
        <p className="text-gray-400 text-lg">
          The ultimate escrow platform offering lightning-fast, trustless security. Bybit-inspired reliability for your digital and physical trades.
        </p>
        <div className="flex justify-center space-x-4">
          <Link href="/trades/create">
            <button className="btn-primary px-8 py-3 text-lg">Create Trade</button>
          </Link>
          <Link href="/dashboard">
            <button className="bg-transparent border border-gray-600 hover:border-yellow-400 text-white font-semibold py-3 px-8 rounded transition duration-200">
              Dashboard
            </button>
          </Link>
        </div>
      </section>
      
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl text-center">
        <div className="card text-center">
          <h3 className="text-xl font-bold mb-3 text-yellow-400">1. Agree on Terms</h3>
          <p className="text-gray-400 text-sm">Create a trade and share the unique secure link with your partner.</p>
        </div>
        <div className="card text-center">
          <h3 className="text-xl font-bold mb-3 text-yellow-400">2. Secure Funds</h3>
          <p className="text-gray-400 text-sm">Buyer funds the escrow. Funds are securely locked until conditions are met.</p>
        </div>
        <div className="card text-center">
          <h3 className="text-xl font-bold mb-3 text-yellow-400">3. Complete & Release</h3>
          <p className="text-gray-400 text-sm">Goods are delivered, and funds are automatically released upon confirmation.</p>
        </div>
      </section>
    </div>
  );
}