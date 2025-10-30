import React, { useState } from 'react';
import { CopyIcon, CheckIcon } from './icons';

interface PromptPreviewProps {
  prompt: string;
}

export const PromptPreview: React.FC<PromptPreviewProps> = ({ prompt }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-cyan-500/20 shadow-lg shadow-cyan-500/10 h-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-cyan-400">Предпросмотр промпта</h2>
        <button
          onClick={handleCopy}
          className="flex items-center px-3 py-2 bg-cyan-900/50 border border-cyan-800 text-cyan-400 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-slate-950 transition-all duration-200 ease-in-out transform hover:scale-105 hover:bg-cyan-800/70 hover:shadow-lg hover:shadow-cyan-500/30"
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          <span className="ml-2 text-sm font-medium">{copied ? 'Скопировано!' : 'Копировать'}</span>
        </button>
      </div>
      <textarea
        readOnly
        value={prompt}
        className="w-full h-[600px] lg:h-[calc(100vh-12rem)] p-4 border border-cyan-900 rounded-md bg-slate-900/80 resize-none font-mono text-sm text-slate-300 overflow-y-auto custom-scrollbar"
      />
    </div>
  );
};
