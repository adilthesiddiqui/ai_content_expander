import React, { useState } from 'react';
import { Button } from './Button';

interface OutputSectionProps {
  content: string;
  isGenerating: boolean;
  onClear: () => void;
}

export const OutputSection: React.FC<OutputSectionProps> = ({ content, isGenerating, onClear }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy!', err);
    }
  };

  const isEmpty = content.trim().length === 0;

  return (
    <div className="flex flex-col h-full bg-slate-950 p-6 relative">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Generated Output</h2>
          <p className="text-sm text-slate-400">Your expanded content will appear here.</p>
        </div>
        <div className="flex space-x-2">
           {/* Only show clear if there is content */}
          {!isEmpty && !isGenerating && (
             <Button variant="ghost" onClick={onClear} className="text-sm">
                Clear
             </Button>
          )}
          <Button 
            variant="secondary" 
            onClick={handleCopy} 
            disabled={isEmpty || isGenerating}
            icon={
               copied ? (
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
               ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 012-2h2a2 2 0 012 2m-6 0h6" />
                </svg>
               )
            }
          >
            {copied ? 'Copied!' : 'Copy to Clipboard'}
          </Button>
        </div>
      </div>

      <div className="flex-1 bg-slate-900/50 border border-slate-800 rounded-lg p-6 overflow-y-auto relative custom-scrollbar">
        {isEmpty && !isGenerating ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 opacity-60 pointer-events-none">
            <svg className="w-16 h-16 mb-4 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <p className="text-lg font-medium">Ready to generate</p>
            <p className="text-sm text-slate-600 mt-2 text-center max-w-xs">Fill in your outline on the left and click "Expand Content" to see the magic happen.</p>
          </div>
        ) : (
          <div className="prose prose-invert prose-slate max-w-none whitespace-pre-wrap leading-7">
            {content}
            {isGenerating && (
              <span className="inline-block w-2 h-4 ml-1 bg-brand-500 animate-pulse align-middle"></span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};