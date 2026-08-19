import React from 'react';
import { Truck, RotateCcw, Leaf, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const trustFeatures = [
    {
      icon: <Truck className="w-6 h-6 text-[#1A73E8]" />,
      title: 'Free Carbon-Neutral Shipping',
      description: 'Complimentary standard shipping on all US orders over $50 with carbon offset delivery.',
      bg: 'bg-[#E8F0FE]',
    },
    {
      icon: <RotateCcw className="w-6 h-6 text-[#34A853]" />,
      title: '30-Day Hassle-Free Returns',
      description: 'Love it or send it back easily. Free returns within 30 days with prepaid printable labels.',
      bg: 'bg-[#E6F4EA]',
    },
    {
      icon: <Leaf className="w-6 h-6 text-[#FBBC04]" />,
      title: '100% Recycled Packaging',
      description: 'All apparel and hardware ship in FSC-certified, plastic-free biodegradable cardboard mailers.',
      bg: 'bg-[#FEF7E0]',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#EA4335]" />,
      title: 'Authentic Official Quality',
      description: 'Directly designed by Google teams. Premium organic fabrics with reinforced double-needle stitching.',
      bg: 'bg-[#FCE8E6]',
    },
  ];

  return (
    <section id="trust-section" className="py-16 bg-white border-b border-[#E8EAED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202124] tracking-tight">
            Designed with Responsibility
          </h2>
          <p className="text-sm text-[#5F6368] mt-2">
            The Google Merchandise Store adheres to the highest standards of fair labor, sustainable materials, and customer care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#F8F9FA] border border-[#E8EAED] flex flex-col items-start space-y-3 text-left hover:border-[#DADCE0] transition-colors"
            >
              <div className={`w-12 h-12 rounded-xl ${feat.bg} flex items-center justify-center`}>
                {feat.icon}
              </div>
              <h3 className="font-bold text-base text-[#202124]">{feat.title}</h3>
              <p className="text-xs text-[#5F6368] leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
