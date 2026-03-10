"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Copy, PlusCircle, ArrowRightCircle } from "lucide-react";

export default function Dashboard() {
  const [trades] = useState([
    { id: "KP-1001", role: "Seller", item: "Website Transfer", amount: 1500, state: "Pending", date: "2026-03-01" },
    { id: "KP-1002", role: "Buyer", item: "Used DSLR Camera", amount: 450, state: "Delivered", date: "2026-03-05" },
    { id: "KP-1003", role: "Buyer", item: "Freelance Logo", amount: 200, state: "Completed", date: "2026-02-15" },
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      <div className="flex justify-between items-center mb-8 border-b border-dark-700 pb-4">
        <h1 className="text-3xl font-bold text-white">My Dashboard</h1>
        <Link href="/trades/create">
          <button className="btn-primary flex items-center gap-2">
            <PlusCircle className="w-5 h-5" /> New Trade
          </button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="card text-center border-l-4 border-l-yellow-400">
          <p className="text-gray-400 text-sm font-semibold uppercase">Pending Escrow</p>
          <p className="text-3xl font-bold mt-2">$ 1,500.00</p>
        </div>
        <div className="card text-center border-l-4 border-l-green-500">
          <p className="text-gray-400 text-sm font-semibold uppercase">Completed Volume</p>
          <p className="text-3xl font-bold mt-2">$ 25,400.00</p>
        </div>
        <div className="card text-center border-l-4 border-l-red-500">
          <p className="text-gray-400 text-sm font-semibold uppercase">Active Disputes</p>
          <p className="text-3xl font-bold mt-2">0</p>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-4 text-white">Recent Trades</h2>
      <div className="bg-dark-800 rounded-lg shadow border border-dark-700 overflow-hidden">
        <table className="min-w-full divide-y divide-dark-700 text-sm">
          <thead className="bg-dark-900">
            <tr>
              <th className="px-6 py-4 text-left font-medium text-gray-400 uppercase tracking-wider">Trade ID</th>
              <th className="px-6 py-4 text-left font-medium text-gray-400 uppercase tracking-wider">Role</th>
              <th className="px-6 py-4 text-left font-medium text-gray-400 uppercase tracking-wider">Item</th>
              <th className="px-6 py-4 text-left font-medium text-gray-400 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-4 text-left font-medium text-gray-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-left font-medium text-gray-400 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="bg-dark-800 divide-y divide-dark-700">
            {trades.map((t) => (
              <tr key={t.id} className="hover:bg-dark-700 transition">
                <td className="px-6 py-4 whitespace-nowrap text-white font-mono">{t.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-300">{t.role}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-300">{t.item}</td>
                <td className="px-6 py-4 whitespace-nowrap text-white font-semibold">${t.amount}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                    ${t.state === 'Completed' ? 'bg-green-100 text-green-800' : 
                      t.state === 'Delivered' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {t.state}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium flex gap-2">
                  <Link href={`/trades/${t.id}`} className="text-yellow-400 hover:text-yellow-300 flex items-center gap-1">
                    Manage <ArrowRightCircle className="w-4 h-4"/>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}