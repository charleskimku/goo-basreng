import React, { useState } from 'react';
import { Check, Copy, Download, FileCode2, FolderOpen } from 'lucide-react';
import { PHP_FILES } from '../data/phpRegistry';
import { downloadPhpZip } from '../utils/zipExport';

interface PhpCodeViewerProps {
  selectedPath: string;
  onSelectPath: (path: string) => void;
}

export function PhpCodeViewer({ selectedPath, onSelectPath }: PhpCodeViewerProps) {
  const [copied, setCopied] = useState(false);

  const activeFile =
    PHP_FILES.find((file) => file.path === selectedPath) ?? PHP_FILES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadSingle = () => {
    const blob = new Blob([activeFile.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = activeFile.label.split('/').pop() || 'code.php';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadAll = () => {
    downloadPhpZip(
      PHP_FILES.map((f) => ({ name: f.path, content: f.content })),
      'goo-basreng-php-css.zip',
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <div className="bg-white rounded-2xl border border-[#ECEEF2] overflow-hidden shadow-sm">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b border-[#ECEEF2] bg-[#FAFBFD]">
          <div>
            <h2 className="text-base font-bold text-[#121223]">
              Implementasi Kode PHP 8 &amp; CSS3
            </h2>
            <p className="text-xs text-[#646982] mt-0.5">
              {activeFile.description}
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#ECEEF2] bg-white text-[#121223] hover:bg-[#F0F5FA] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#059C6A]" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Tersalin' : 'Salin Kode'}
            </button>
            <button
              type="button"
              onClick={handleDownloadSingle}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#ECEEF2] bg-white text-[#121223] hover:bg-[#F0F5FA] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Unduh File
            </button>
            <button
              type="button"
              onClick={handleDownloadAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#FF7622] text-white hover:bg-[#EA6412] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Unduh Semua (.zip)
            </button>
          </div>
        </div>

        {/* Split Sidebar + Code Pane */}
        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* File Explorer */}
          <aside className="border-b lg:border-b-0 lg:border-r border-[#ECEEF2] bg-[#F8FAFC] p-3">
            <div className="flex items-center gap-2 px-2.5 py-2 text-xs font-bold text-[#646982] uppercase tracking-wider">
              <FolderOpen className="w-4 h-4 text-[#FF7622]" />
              <span>php/</span>
            </div>
            <nav className="space-y-1 mt-1" aria-label="Daftar file PHP dan CSS">
              {PHP_FILES.map((file) => {
                const isActive = file.path === activeFile.path;
                return (
                  <button
                    key={file.path}
                    type="button"
                    onClick={() => onSelectPath(file.path)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-left text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#121223] text-white'
                        : 'text-[#32343E] hover:bg-[#ECEEF2]/70'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <FileCode2 className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#FF7622]' : 'text-[#646982]'}`} />
                      <span className="truncate">{file.label}</span>
                    </span>
                    <span className={`text-[10px] uppercase font-bold ${isActive ? 'text-[#FFD27C]' : 'text-[#A0A5BA]'}`}>
                      {file.language}
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Code Display */}
          <div className="bg-[#121223] text-[#F0F5FA] overflow-x-auto max-h-[680px]">
            <div className="px-4 py-2.5 border-b border-white/10 text-xs text-[#A0A5BA] flex items-center justify-between">
              <span className="font-mono">{activeFile.path}</span>
              <span className="font-mono tabular-nums">{activeFile.content.split('\n').length} lines</span>
            </div>
            <pre className="p-4 text-[12.5px] leading-relaxed font-mono overflow-x-auto m-0">
              <code>{activeFile.content}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
