import React from 'react';
import { Database, Filter, Layers } from 'lucide-react';
import { TransportItem } from '../types/journey';
import { TransportCard } from '../components/TransportCard';

interface DataViewProps {
  dataset: TransportItem[];
}

export const DataView: React.FC<DataViewProps> = ({ dataset }) => {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Database className="w-6 h-6 text-cyan-400" />
            Transport Dataset Inspector
          </h2>
          <p className="text-xs text-slate-400">Structured local transit schedule database for the Chennai Central → Katpadi / Vellore corridor.</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-xs font-mono font-bold">
            Total Records: {dataset.length}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold">
            Local Store
          </span>
        </div>
      </div>

      {/* Dataset Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dataset.map(item => (
          <TransportCard key={item.id} item={item} />
        ))}
      </div>

    </div>
  );
};
