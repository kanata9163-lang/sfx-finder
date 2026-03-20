"use client";

import { useCallback, useState, useRef } from "react";
import { Upload, Film, X } from "lucide-react";

interface VideoUploadProps {
  onFileSelected: (file: File) => void;
  isAnalyzing: boolean;
}

export function VideoUpload({ onFileSelected, isAnalyzing }: VideoUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (file.type.startsWith("video/") || file.type.startsWith("audio/")) {
        setSelectedFile(file);
        onFileSelected(file);
      }
    },
    [onFileSelected]
  );

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const clear = () => {
    setSelectedFile(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      className={`rounded-lg bg-white p-8 text-center shadow-sm ring-1 transition-all ${
        isDragging ? "ring-[#FF0211] bg-[#FFF8F8]" : "ring-[#e8e8e8]"
      }`}
    >
      {selectedFile ? (
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50">
            <Film className="h-5 w-5 text-green-500" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#333]">{selectedFile.name}</p>
            <p className="text-xs text-[#757575]">{(selectedFile.size / 1024 / 1024).toFixed(1)} MB</p>
          </div>
          {isAnalyzing ? (
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#FF0211] border-t-transparent" />
              <span className="text-xs font-medium text-[#FF0211]">音声を解析中...</span>
            </div>
          ) : (
            <button
              onClick={clear}
              className="inline-flex items-center gap-1 rounded-full border border-[#e8e8e8] px-3 py-1 text-xs text-[#757575] hover:bg-[#f7f7f7]"
            >
              <X className="h-3 w-3" /> クリア
            </button>
          )}
        </div>
      ) : (
        <label className="flex cursor-pointer flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF0F0]">
            <Upload className="h-6 w-6 text-[#FF0211]" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#333]">動画・音声ファイルをアップロード</p>
            <p className="mt-0.5 text-xs text-[#757575]">ドラッグ&ドロップ、またはクリックして選択</p>
          </div>
          <span className="rounded-full bg-[#FF0211] px-6 py-2 text-xs font-bold text-white hover:bg-[#E5000F]">
            ファイルを選択
          </span>
          <input
            ref={inputRef}
            type="file"
            accept="video/*,audio/*"
            className="hidden"
            onChange={(e) => { const file = e.target.files?.[0]; if (file) handleFile(file); }}
          />
        </label>
      )}
    </div>
  );
}
