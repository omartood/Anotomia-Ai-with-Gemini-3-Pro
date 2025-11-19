import React, { useState, useCallback } from 'react';
import { SystemType, INITIAL_SYSTEMS, AnatomyDetails } from './types';
import { fetchBodyPartDetails, fetchBodyPartImage } from './services/geminiService';
import { SystemIcon } from './components/SystemIcon';
import DetailView from './components/DetailView';
import { ChevronRight, Search, LayoutGrid, Menu, X } from 'lucide-react';

export default function App() {
  const [selectedSystem, setSelectedSystem] = useState<SystemType>(SystemType.SKELETAL);
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const [details, setDetails] = useState<AnatomyDetails | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Simple search filter state
  const [searchQuery, setSearchQuery] = useState("");

  const handleSelectPart = useCallback(async (part: string) => {
    setSelectedPart(part);
    setIsLoading(true);
    setDetails(null);
    setImageUrl(null);
    setError(null);
    setIsMobileMenuOpen(false); // Close mobile menu if open

    try {
      // Fetch text details and image in parallel
      const [detailsData, imageData] = await Promise.all([
        fetchBodyPartDetails(part),
        fetchBodyPartImage(part)
      ]);
      
      setDetails(detailsData);
      setImageUrl(imageData);
    } catch (err) {
      setError("Failed to fetch anatomical details. Please check your API key and connection.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const filteredSystems = Object.entries(INITIAL_SYSTEMS).reduce((acc, [system, parts]) => {
    const filteredParts = parts.filter(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
    if (filteredParts.length > 0 || system.toLowerCase().includes(searchQuery.toLowerCase())) {
      acc[system as SystemType] = filteredParts.length > 0 ? filteredParts : parts;
    }
    return acc;
  }, {} as Record<SystemType, string[]>);

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm z-20 flex-shrink-0">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-teal-600 p-2 rounded-lg">
              <LayoutGrid className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Anatomia<span className="text-teal-600">AI</span></h1>
          </div>
          
          <div className="hidden md:flex items-center bg-slate-100 rounded-full px-4 py-1.5 border border-slate-200 w-64 focus-within:ring-2 focus-within:ring-teal-500 focus-within:bg-white transition-all">
            <Search className="w-4 h-4 text-slate-400 mr-2" />
            <input 
              type="text" 
              placeholder="Search parts..." 
              className="bg-transparent border-none outline-none text-sm w-full placeholder-slate-400 text-slate-700"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Sidebar Navigation */}
        <nav className={`
            absolute md:relative inset-y-0 left-0 w-full md:w-80 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out z-10 flex flex-col
            ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}>
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
             <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Systems Directory</h2>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
             {/* Mobile Search */}
             <div className="md:hidden mb-4 flex items-center bg-slate-100 rounded-lg px-3 py-2">
                <Search className="w-4 h-4 text-slate-400 mr-2" />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="bg-transparent border-none outline-none text-sm w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
             </div>

            {Object.entries(filteredSystems).length === 0 ? (
                <div className="text-center text-slate-400 mt-10">
                    <p>No parts found.</p>
                </div>
            ) : (
                Object.entries(filteredSystems).map(([system, parts]) => (
                <div key={system} className="space-y-2">
                    <button 
                    onClick={() => setSelectedSystem(system as SystemType)}
                    className={`
                        flex items-center w-full space-x-3 px-3 py-2 rounded-lg transition-all duration-200
                        ${selectedSystem === system ? 'bg-teal-50 text-teal-700 shadow-sm ring-1 ring-teal-100' : 'text-slate-600 hover:bg-slate-50'}
                    `}
                    >
                    <SystemIcon system={system as SystemType} className={`w-5 h-5 ${selectedSystem === system ? 'text-teal-600' : 'text-slate-400'}`} />
                    <span className="font-medium text-sm flex-1 text-left">{system}</span>
                    </button>

                    {selectedSystem === system && (
                    <div className="ml-9 space-y-1 border-l-2 border-slate-100 pl-2 animate-fadeIn">
                        {parts.map((part) => (
                        <button
                            key={part}
                            onClick={() => handleSelectPart(part)}
                            className={`
                            w-full text-left text-sm py-1.5 px-3 rounded-md flex items-center justify-between group transition-colors
                            ${selectedPart === part ? 'bg-slate-100 text-slate-900 font-medium' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}
                            `}
                        >
                            <span>{part}</span>
                            {selectedPart === part && <ChevronRight className="w-3 h-3 text-teal-500" />}
                        </button>
                        ))}
                    </div>
                    )}
                </div>
                ))
            )}
          </div>
        </nav>

        {/* Content Area */}
        <main className="flex-1 bg-slate-50/50 p-4 md:p-8 overflow-hidden flex flex-col w-full">
           {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center">
                <span className="mr-2">⚠️</span>
                {error}
            </div>
           )}
           
           <DetailView 
            data={details} 
            imageUrl={imageUrl}
            isLoading={isLoading} 
            selectedPart={selectedPart} 
           />
        </main>

      </div>
    </div>
  );
}
