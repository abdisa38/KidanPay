"use client";

import React from "react";
import { Star, ShieldCheck, ThumbsUp, MessageCircle, MapPin } from "lucide-react";

export default function SellerProfile() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 w-full">
      <div className="card shadow-lg mb-8 relative overflow-hidden flex flex-col md:flex-row gap-8">
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-yellow-400/20 to-transparent"></div>
        
        <div className="flex flex-col items-center z-10 pt-4">
          <div className="w-32 h-32 rounded-full border-4 border-dark-800 shadow-[0_0_15px_rgba(255,215,0,0.3)] bg-gradient-to-tr from-yellow-600 to-yellow-400 flex items-center justify-center text-5xl font-bold text-black mb-4">
            JD
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">John Doe</h1>
          <p className="text-gray-400 font-medium pb-2">@jondoe_official</p>
          <div className="flex gap-2 mb-4">
            <span className="bg-green-900/30 text-green-400 px-3 py-1 rounded-full text-xs font-bold border border-green-500/20 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3"/> Verified ID
            </span>
          </div>
          <button className="bg-dark-700 hover:bg-dark-600 w-full py-2 rounded flex items-center justify-center gap-2 font-medium transition text-sm text-gray-300">
            <MessageCircle className="w-4 h-4"/> Contact
          </button>
        </div>
        
        <div className="flex-1 z-10 pt-4 pr-0 md:pr-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-dark-900 p-4 rounded-lg flex flex-col justify-center items-center h-24 border border-dark-700">
              <span className="text-sm text-gray-400">Trust Score</span>
              <span className="text-2xl font-bold text-yellow-400 flex items-center gap-1">
                98 <Star className="w-4 h-4 fill-yellow-400" />
              </span>
            </div>
            <div className="bg-dark-900 p-4 rounded-lg flex flex-col justify-center items-center h-24 border border-dark-700">
              <span className="text-sm text-gray-400">Total Trades</span>
              <span className="text-2xl font-bold text-white">412</span>
            </div>
            <div className="bg-dark-900 p-4 rounded-lg flex flex-col justify-center items-center h-24 border border-dark-700">
              <span className="text-sm text-gray-400">Success Rate</span>
              <span className="text-2xl font-bold text-green-400">99.5%</span>
            </div>
            <div className="bg-dark-900 p-4 rounded-lg flex flex-col justify-center items-center h-24 border border-dark-700">
              <span className="text-sm text-gray-400">Joined</span>
              <span className="text-2xl font-bold text-white">2024</span>
            </div>
          </div>

          <h3 className="text-lg font-bold border-b border-dark-700 pb-2 mb-4">About</h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Professional digital asset dealer. Fast transfers and excellent communication. 
            Check out my recent reviews for website transfers, social account handovers, 
            and design gig escrow services.
          </p>
          
          <h3 className="text-lg font-bold border-b border-dark-700 pb-2 mb-4 flex items-center justify-between">
            Recent Feedback
          </h3>
          <div className="space-y-4">
             {/* Review Item */}
             <div className="bg-dark-900/50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <ThumbsUp className="w-4 h-4 text-green-400" />
                    <span className="font-medium text-sm text-white">Fast delivery!</span>
                  </div>
                  <span className="text-xs text-gray-500">2 days ago</span>
                </div>
                <p className="text-gray-400 text-sm">Escrow transaction was smooth and John delivered the files immediately after I funded the link.</p>
             </div>
             {/* Review Item */}
             <div className="bg-dark-900/50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <ThumbsUp className="w-4 h-4 text-green-400" />
                    <span className="font-medium text-sm text-white">Highly Recommended</span>
                  </div>
                  <span className="text-xs text-gray-500">1 week ago</span>
                </div>
                <p className="text-gray-400 text-sm">Perfect physical trade. Sent the DSLR securely packaged and matched description perfectly.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}