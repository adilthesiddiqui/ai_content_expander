import React, { useState, useCallback } from 'react';
import { InputSection } from './components/InputSection';
import { OutputSection } from './components/OutputSection';
import { ExpansionConfig, Platform, Tone, Length } from './types';
import { INITIAL_INPUT, DEFAULT_AUDIENCE } from './constants';
import { streamExpandedContent } from './services/geminiService';

const App: React.FC = () => {
  // State
  const [input, setInput] = useState<string>(INITIAL_INPUT);
  const [generatedContent, setGeneratedContent] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [config, setConfig] = useState<ExpansionConfig>({
    platform: Platform.LINKEDIN,
    tone: Tone.PROFESSIONAL,
    audience: DEFAULT_AUDIENCE,
    length: Length.MEDIUM
  });

  // Handlers
  const handleGenerate = useCallback(async () => {
    if (!input.trim()) return;

    setIsGenerating(true);
    setGeneratedContent(""); // Clear previous content

    try {
      await streamExpandedContent(input, config, (chunk) => {
        setGeneratedContent(chunk);
      });
    } catch (error) {
      console.error("Generation failed", error);
      setGeneratedContent((prev) => prev + "\n\n[Error: Failed to generate content. Please try again.]");
    } finally {
      setIsGenerating(false);
    }
  }, [input, config]);

  const handleClearOutput = () => {
    setGeneratedContent("");
  };

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Header */}
      <header className="flex-none h-14 border-b border-slate-800 flex items-center px-6 bg-slate-900/80 backdrop-blur-sm z-10">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold shadow-lg shadow-brand-500/20">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tight text-white">
            AI Content Expander
          </span>
          <span className="px-2 py-0.5 rounded-full bg-slate-800 text-xs text-slate-400 font-medium border border-slate-700">
            Beta
          </span>
        </div>
        <div className="ml-auto">
          {/* Optional: User controls or secondary actions could go here */}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        {/* Left Panel: Input & Config */}
        <section className="flex-1 md:w-1/2 h-full z-0">
          <InputSection 
            input={input}
            setInput={setInput}
            config={config}
            setConfig={setConfig}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />
        </section>

        {/* Divider (Visual only, simple border used in components) */}
        
        {/* Right Panel: Output */}
        <section className="flex-1 md:w-1/2 h-full z-0">
           <OutputSection 
             content={generatedContent}
             isGenerating={isGenerating}
             onClear={handleClearOutput}
           />
        </section>
      </main>
    </div>
  );
};

export default App;