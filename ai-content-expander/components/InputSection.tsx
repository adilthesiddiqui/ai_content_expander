import React from 'react';
import { ExpansionConfig, Platform, Tone, Length } from '../types';
import { PLATFORM_OPTIONS, TONE_OPTIONS, LENGTH_OPTIONS, EXAMPLE_AUDIENCES } from '../constants';
import { Select } from './Select';
import { Button } from './Button';

interface InputSectionProps {
  input: string;
  setInput: (val: string) => void;
  config: ExpansionConfig;
  setConfig: React.Dispatch<React.SetStateAction<ExpansionConfig>>;
  onGenerate: () => void;
  isGenerating: boolean;
}

export const InputSection: React.FC<InputSectionProps> = ({
  input,
  setInput,
  config,
  setConfig,
  onGenerate,
  isGenerating
}) => {
  const handleChange = (field: keyof ExpansionConfig, value: string) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-800 p-6 overflow-y-auto">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Content Input</h2>
          <p className="text-sm text-slate-400">Add your rough notes, bullets, or outline below.</p>
        </div>

        {/* Configuration Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Platform"
            options={PLATFORM_OPTIONS}
            value={config.platform}
            onChange={(e) => handleChange('platform', e.target.value)}
          />
          <Select
            label="Tone"
            options={TONE_OPTIONS}
            value={config.tone}
            onChange={(e) => handleChange('tone', e.target.value)}
          />
           <Select
            label="Length"
            options={LENGTH_OPTIONS}
            value={config.length}
            onChange={(e) => handleChange('length', e.target.value)}
          />
           <div className="flex flex-col space-y-1">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Audience</label>
            <input
              type="text"
              className="block w-full px-3 py-2 text-base border border-slate-700 bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm rounded-md shadow-sm"
              placeholder="e.g. Investors, Students"
              value={config.audience}
              onChange={(e) => handleChange('audience', e.target.value)}
              list="audience-suggestions"
            />
            <datalist id="audience-suggestions">
              {EXAMPLE_AUDIENCES.map(aud => <option key={aud} value={aud} />)}
            </datalist>
          </div>
        </div>

        {/* Text Input */}
        <div className="flex-1 flex flex-col min-h-[300px]">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Your Outline</label>
          <textarea
            className="flex-1 w-full p-4 bg-slate-800 border border-slate-700 rounded-md text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none leading-relaxed"
            placeholder="- Main point 1&#10;- Supporting detail&#10;- Conclusion idea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        {/* Action Bar */}
        <div className="flex items-center justify-between pt-2">
           <span className="text-xs text-slate-500">
             {input.length} characters
           </span>
           <Button 
            onClick={onGenerate} 
            isLoading={isGenerating} 
            disabled={input.trim().length === 0}
            className="w-full sm:w-auto min-w-[150px]"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            }
          >
            Expand Content
          </Button>
        </div>
      </div>
    </div>
  );
};