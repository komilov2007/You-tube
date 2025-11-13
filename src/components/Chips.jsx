import React from 'react';

export default function Chips({ chips }) {
  return (
    <div className="mb-6">
      <div className="flex gap-3 overflow-x-auto pb-2">
        {chips.map((c, i) => (
          <button
            key={i}
            className={`flex-shrink-0 px-4 py-2 rounded-full border ${
              i === 0
                ? 'bg-gray-800 border-gray-700'
                : 'bg-transparent border-gray-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
