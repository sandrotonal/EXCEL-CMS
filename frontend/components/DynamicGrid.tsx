import React from 'react';
import { ProductModel } from '../types';

interface DynamicGridProps {
  items: ProductModel[];
}

const DynamicGrid: React.FC<DynamicGridProps> = ({ items }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-grow p-4 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="border-2 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 flex flex-col h-full"
            >
              <div className="relative h-48 w-full border-b-2 border-black overflow-hidden bg-gray-100">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://placehold.co/400x300?text=No+Image';
                    }}
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500 font-bold uppercase tracking-wider">
                    No Image
                  </div>
                )}
              </div>

              <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold uppercase truncate pr-2">{item.title}</h3>
                  <span className="bg-black text-white px-2 py-0.5 text-sm font-mono font-bold">
                    {typeof item.price === 'number' ? `$${item.price}` : item.price}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
                  {item.subtitle}
                </p>

                <div className="mt-auto pt-4 border-t-2 border-gray-100 flex justify-between items-center text-xs font-mono text-gray-500">
                  <span>{new Date(item.created_at).toLocaleDateString()}</span>
                  <span className={`px-2 py-1 border border-black ${item.status === 'Active' ? 'bg-green-400 text-black' : 'bg-red-400 text-black'} font-bold uppercase text-[10px]`}>
                    {item.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="p-6 border-t-2 border-black text-center mt-8 bg-gray-50">
        <p className="font-mono text-sm font-bold">
          Designed by gucluyumhe - Ağrı/Doğubeyazıt
        </p>
      </footer>
    </div>
  );
};

export default DynamicGrid;
