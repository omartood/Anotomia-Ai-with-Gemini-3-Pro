import React from 'react';
import { AnatomyDetails } from '../types';
import { Info, MapPin, Stethoscope, Lightbulb, GitGraph, Share2, ImageIcon } from 'lucide-react';

interface DetailViewProps {
  data: AnatomyDetails | null;
  imageUrl: string | null;
  isLoading: boolean;
  selectedPart: string | null;
}

const DetailView: React.FC<DetailViewProps> = ({ data, imageUrl, isLoading, selectedPart }) => {
  if (!selectedPart) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center bg-white/50 rounded-xl border border-dashed border-slate-300">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
          <Stethoscope className="w-12 h-12 text-slate-300" />
        </div>
        <h3 className="text-xl font-semibold text-slate-600 mb-2">Select an Anatomical Part</h3>
        <p className="max-w-md">Choose a body system and a specific part from the menu to view detailed medical insights and AI-generated illustrations.</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="h-full p-8 space-y-6 animate-pulse max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 mb-8">
             <div className="w-full md:w-2/3 space-y-4">
                <div className="h-10 bg-slate-200 rounded w-1/3"></div>
                <div className="h-6 bg-slate-200 rounded w-1/4"></div>
                <div className="h-32 bg-slate-200 rounded-xl w-full"></div>
             </div>
             <div className="w-full md:w-1/3 h-64 bg-slate-200 rounded-xl"></div>
        </div>
        
        <div className="grid grid-cols-2 gap-6">
            <div className="h-32 bg-slate-200 rounded-lg"></div>
            <div className="h-32 bg-slate-200 rounded-lg"></div>
        </div>
        <div className="h-64 bg-slate-200 rounded-lg w-full mt-6"></div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="h-full overflow-y-auto pr-2 pb-20 max-w-6xl mx-auto">
      {/* Header Section with Image */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 mb-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 to-emerald-500"></div>
        
        <div className="flex flex-col md:flex-row">
            {/* Text Content */}
            <div className="p-8 md:w-3/5 lg:w-2/3 relative z-10">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-1">{selectedPart}</h2>
                        <h3 className="text-lg text-teal-600 font-medium italic">{data.scientificName}</h3>
                    </div>
                </div>
                
                <div className="prose prose-slate max-w-none">
                    <p className="text-slate-600 leading-relaxed text-lg">
                        {data.description}
                    </p>
                </div>

                <div className="mt-6 flex items-center gap-4">
                     <button className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-teal-600 transition-colors">
                        <Share2 className="w-4 h-4" />
                        Share Insight
                     </button>
                </div>
            </div>

            {/* Image Section */}
            <div className="md:w-2/5 lg:w-1/3 bg-slate-50 border-l border-slate-100 flex items-center justify-center p-6 relative">
                {imageUrl ? (
                     <div className="relative w-full h-64 md:h-full min-h-[250px] rounded-lg overflow-hidden shadow-inner bg-white border border-slate-100 group">
                        <img 
                            src={imageUrl} 
                            alt={`Anatomical illustration of ${selectedPart}`} 
                            className="absolute inset-0 w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                        />
                         <div className="absolute bottom-0 right-0 bg-black/50 text-white text-[10px] px-2 py-1 backdrop-blur-sm rounded-tl-lg">
                            AI Generated
                        </div>
                     </div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-slate-300 h-64 w-full bg-slate-100 rounded-lg border-2 border-dashed border-slate-200">
                        <ImageIcon className="w-12 h-12 mb-2" />
                        <span className="text-sm font-medium">Illustration unavailable</span>
                    </div>
                )}
            </div>
        </div>
      </div>

      {/* Core Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col transition-shadow hover:shadow-md group">
            <div className="flex items-center space-x-3 mb-3 text-teal-700">
                <div className="p-2 bg-teal-100 rounded-lg group-hover:bg-teal-200 transition-colors">
                    <Info className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-lg">Primary Function</h4>
            </div>
            <p className="text-slate-600">{data.primaryFunction}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col transition-shadow hover:shadow-md group">
            <div className="flex items-center space-x-3 mb-3 text-indigo-700">
                <div className="p-2 bg-indigo-100 rounded-lg group-hover:bg-indigo-200 transition-colors">
                    <MapPin className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-lg">Location</h4>
            </div>
            <p className="text-slate-600">{data.location}</p>
        </div>
      </div>

      {/* Deep Dive Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Clinical Significance */}
        <div className="lg:col-span-2">
           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden h-full flex flex-col">
              <div className="bg-rose-50/80 px-6 py-4 border-b border-rose-100 flex items-center gap-3">
                  <div className="bg-white p-2 rounded-lg shadow-sm text-rose-500 border border-rose-100">
                      <Stethoscope className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-rose-950 text-lg">Clinical Significance</h4>
              </div>
              
              <div className="p-6 flex-1">
                  <p className="text-slate-500 text-sm mb-4">Common pathologies and conditions associated with this structure:</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                      {data.commonConditions.map((condition, idx) => (
                          <div key={idx} className="group flex items-start p-3 rounded-lg border border-slate-100 bg-slate-50/30 hover:bg-rose-50 hover:border-rose-200 transition-all duration-200">
                              <div className="mt-1.5 w-2 h-2 rounded-full bg-rose-400 group-hover:bg-rose-500 ring-2 ring-rose-100 group-hover:ring-rose-200 mr-3 flex-shrink-0 transition-all"></div>
                              <span className="text-slate-700 text-sm font-medium leading-snug">{condition}</span>
                          </div>
                      ))}
                  </div>
              </div>
           </div>
        </div>

        {/* Right Column Stack */}
        <div className="space-y-6">
            
            {/* Medical Insight */}
            <div className="relative bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-100/60 p-6 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-400/10 rounded-full blur-2xl"></div>
                
                <div className="relative">
                    <div className="flex items-center gap-2 text-amber-800 mb-4">
                        <Lightbulb className="w-5 h-5 fill-amber-400/20" />
                        <h4 className="font-bold text-sm uppercase tracking-wide">Medical Insight</h4>
                    </div>
                    
                    <blockquote className="relative">
                        <p className="text-slate-800 font-medium italic leading-relaxed text-[15px]">
                            "{data.interestingFact}"
                        </p>
                    </blockquote>
                </div>
            </div>

            {/* Related Systems */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-3 mb-4 border-b border-slate-50 pb-3">
                    <div className="p-1.5 bg-blue-50 rounded-md text-blue-600 border border-blue-100">
                       <GitGraph className="w-4 h-4" />
                    </div>
                    <h4 className="font-semibold text-slate-900 text-sm uppercase tracking-wide">Related Systems</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                    {data.relatedSystems.map((system, idx) => (
                        <span key={idx} className="px-3 py-1.5 bg-slate-50 text-slate-600 text-xs font-semibold rounded-md border border-slate-200 hover:border-blue-200 hover:text-blue-700 hover:bg-blue-50 transition-colors cursor-default">
                            {system}
                        </span>
                    ))}
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default DetailView;
