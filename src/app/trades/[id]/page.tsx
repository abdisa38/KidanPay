"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { Copy, ShieldAlert, CheckCircle2, PackageCheck } from "lucide-react";

export default function TradeStatus() {
  const { id } = useParams() as { id: string };
  const mockId = id || "KP-1002";
  
  const [status, setStatus] = useState<"Funded" | "Delivered" | "Completed" | "Disputed">("Funded");

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 w-full flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Trade <span className="text-yellow-400">#{mockId}</span></h1>
        <span className={`px-4 py-1 rounded-full text-sm font-bold shadow-md
          ${status === 'Completed' ? 'bg-green-500 text-white' : 
            status === 'Disputed' ? 'bg-red-500 text-white' : 
            status === 'Delivered' ? 'bg-blue-500 text-white' : 'bg-yellow-400 text-black'}`}>
          {status}
        </span>
      </div>

      <div className="card w-full grid md:grid-cols-2 gap-8 mb-8 shadow-yellow-400/5 border-dark-700">
        <div className="space-y-6 border-r border-dark-700 pr-0 md:pr-8">
          <div>
            <h2 className="text-xl font-bold text-gray-300 border-b border-dark-700 pb-2 mb-4">Trade Details</h2>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Item</span>
                <span className="text-white font-medium">Used DSLR Camera</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Amount</span>
                <span className="text-green-400 font-bold text-lg">$450.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Seller</span>
                <span className="text-blue-400 cursor-pointer hover:underline">@jdoe_123</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date Setup</span>
                <span className="text-white">Mar 1, 2026</span>
              </div>
            </div>
          </div>
          <div className="bg-dark-900 rounded-md p-4 mt-6">
            <h3 className="text-gray-400 text-xs uppercase mb-2 font-bold">Conditions / Terms</h3>
            <p className="text-sm text-gray-300">Seller delivers tracking number. Buyer has 3 days to verify contents upon arrival.</p>
          </div>
        </div>
        
        <div className="flex flex-col justify-between h-full space-y-8">
          <div>
             <h2 className="text-xl font-bold text-gray-300 border-b border-dark-700 pb-2 mb-4">Progress</h2>
             
             <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-yellow-400 before:to-dark-700">
                <div className="relative flex items-center gap-4 text-sm font-medium">
                  <div className="h-4 w-4 rounded-full bg-yellow-400 ring-[6px] ring-black text-xs z-10" />
                  <span className="text-yellow-400">1. Escrow Funded</span>
                </div>
                
                <div className={`relative flex items-center gap-4 text-sm font-medium ${status !== 'Funded' ? 'opacity-100' : 'opacity-40'}`}>
                  <div className={`h-4 w-4 rounded-full ring-[6px] ring-black z-10 ${status !== 'Funded' ? 'bg-yellow-400' : 'bg-dark-700'}`} />
                  <span className={status !== 'Funded' ? 'text-yellow-400' : 'text-gray-500'}>2. Seller Delivered</span>
                </div>
                
                <div className={`relative flex items-center gap-4 text-sm font-medium ${status === 'Completed' ? 'opacity-100' : 'opacity-40'}`}>
                  <div className={`h-4 w-4 rounded-full ring-[6px] ring-black z-10 ${status === 'Completed' ? 'bg-green-500' : 'bg-dark-700'}`} />
                  <span className={status === 'Completed' ? 'text-green-500' : 'text-gray-500'}>3. Trade Completed</span>
                </div>
             </div>
          </div>
          
          <div className="space-y-4 pb-2">
             <div className="flex gap-4">
              {status === 'Funded' && (
                <button 
                  onClick={() => setStatus('Delivered')}
                  className="w-full btn-primary flex items-center justify-center gap-2 py-3"
                >
                  <PackageCheck className="w-5 h-5" /> Mark Delivered
                </button>
              )}
              {status === 'Delivered' && (
                <button 
                  onClick={() => setStatus('Completed')}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded transition flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" /> Confirm Receipt (Release)
                </button>
              )}
             </div>
             {status !== 'Completed' && status !== 'Disputed' && (
                <button 
                  onClick={() => setStatus('Disputed')}
                  className="w-full bg-transparent border border-red-500/50 hover:bg-red-500/10 text-red-500 font-bold py-2 rounded transition flex items-center justify-center gap-2"
                >
                  <ShieldAlert className="w-4 h-4" /> Open Dispute
                </button>
             )}
          </div>
        </div>
      </div>
      
    </div>
  );
}