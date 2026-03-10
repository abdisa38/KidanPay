"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle, Link as LinkIcon, AlertTriangle } from "lucide-react";

export default function CreateTrade() {
  const [formData, setFormData] = useState({ title: "", description: "", amount: "", role: "seller" });
  const [createdLink, setCreatedLink] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.amount) return;
    // Simulate API logic to generate a secure trade hash
    const fakeId = `KP-${Math.floor(1000 + Math.random() * 9000)}`;
    setCreatedLink(`https://kidanpay.com/trades/${fakeId}`);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 w-full">
      <div className="card shadow-2xl! shadow-yellow-400/5 border-yellow-400/20">
        <h1 className="text-3xl font-bold mb-2">Create Secure Trade</h1>
        <p className="text-gray-400 mb-8">Set up your terms to generate a secure escrow link.</p>
        
        {!createdLink ? (
          <form onSubmit={handleCreate} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Item Title</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="e.g. Website Source Code"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                required 
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Amount (USD)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-gray-400">$</span>
                  <input 
                    type="number" 
                    className="input-field pl-8" 
                    placeholder="0.00" 
                    value={formData.amount}
                    onChange={e => setFormData({...formData, amount: e.target.value})}
                    required 
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">My Role</label>
                <select 
                  className="input-field cursor-pointer"
                  value={formData.role}
                  onChange={e => setFormData({...formData, role: e.target.value})}
                >
                  <option value="seller">Seller (Providing items)</option>
                  <option value="buyer">Buyer (Paying funds)</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Terms & Description</label>
              <textarea 
                className="input-field h-24 resize-none" 
                placeholder="Describe the trade conditions clearly..."
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
            </div>
            
            <div className="pt-4">
              <button type="submit" className="btn-primary w-full py-3 text-lg">
                Create & Generate Link
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center py-8 space-y-6">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Trade Created!</h2>
              <p className="text-gray-400">Share this secure link with your trade partner.</p>
            </div>
            <div className="bg-dark-900 border border-dark-700 rounded-lg p-4 flex items-center justify-between">
              <code className="text-yellow-400 truncate pr-4">{createdLink}</code>
              <button 
                onClick={() => navigator.clipboard.writeText(createdLink)}
                className="bg-dark-700 hover:bg-dark-600 p-2 rounded text-white"
              >
                <Copy className="w-5 h-5" />
              </button>
            </div>
            <Link href="/dashboard" className="block mt-6 text-gray-400 hover:text-white underline">
              Go to Dashboard
            </Link>
          </div>
        )}
      </div>
      
      <div className="mt-8 flex items-start gap-3 text-sm text-gray-500">
        <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0" />
        <p>Your funds are protected by KidanPay. Never share the completion PIN with the seller before verifying your received goods.</p>
      </div>
    </div>
  );
}