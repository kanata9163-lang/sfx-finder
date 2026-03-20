"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { AudioSegment } from "@/lib/audio-analyzer";
import { Play, Pause } from "lucide-react";

interface WaveformViewerProps {
  file: File;
  segments: AudioSegment[];
  onSegmentClick: (segment: AudioSegment) => void;
}

export function WaveformViewer({ file, segments, onSegmentClick }: WaveformViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [waveformData, setWaveformData] = useState<number[]>([]);
  const animationRef = useRef<number>(0);
  const audioUrl = useMemo(() => URL.createObjectURL(file), [file]);

  useEffect(() => {
    const extract = async () => {
      const ctx = new AudioContext();
      const buf = await ctx.decodeAudioData(await file.arrayBuffer());
      const ch = buf.getChannelData(0);
      const n = 200, step = Math.floor(ch.length / n), bars: number[] = [];
      for (let i = 0; i < n; i++) {
        let s = 0;
        for (let j = i * step; j < (i + 1) * step && j < ch.length; j++) s += Math.abs(ch[j]);
        bars.push(s / step);
      }
      const max = Math.max(...bars, 0.01);
      setWaveformData(bars.map((b) => b / max));
      setDuration(buf.duration);
      await ctx.close();
    };
    extract();
  }, [file]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || waveformData.length === 0) return;
    const c = canvas.getContext("2d");
    if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    c.scale(dpr, dpr);
    const w = rect.width, h = rect.height, bw = w / waveformData.length;
    const prog = duration > 0 ? currentTime / duration : 0;
    c.clearRect(0, 0, w, h);

    for (const seg of segments) {
      const x1 = (seg.startTime / duration) * w, x2 = (seg.endTime / duration) * w;
      c.fillStyle = "rgba(255,2,17,0.06)";
      c.fillRect(x1, 0, x2 - x1, h);
      c.fillStyle = "rgba(255,2,17,0.65)";
      c.font = "10px system-ui";
      c.fillText(seg.categoryJa, x1 + 3, 12);
    }

    for (let i = 0; i < waveformData.length; i++) {
      const x = i * bw, bh = waveformData[i] * h * 0.8, y = (h - bh) / 2;
      c.fillStyle = i / waveformData.length < prog ? "rgba(255,2,17,0.75)" : "rgba(210,210,210,0.5)";
      c.fillRect(x + 0.5, y, Math.max(bw - 1, 1), bh);
    }

    if (prog > 0) {
      c.strokeStyle = "#FF0211";
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(prog * w, 0);
      c.lineTo(prog * w, h);
      c.stroke();
    }
  }, [waveformData, currentTime, duration, segments]);

  useEffect(() => { draw(); }, [draw]);

  useEffect(() => {
    if (isPlaying) {
      const tick = () => {
        if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
        animationRef.current = requestAnimationFrame(tick);
      };
      animationRef.current = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(animationRef.current);
    }
    return () => cancelAnimationFrame(animationRef.current);
  }, [isPlaying]);

  const fmt = (t: number) => `${Math.floor(t / 60)}:${Math.floor(t % 60).toString().padStart(2, "0")}`;

  return (
    <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-[#e8e8e8]">
      <div className="mb-3 flex items-center gap-3">
        <button
          onClick={() => {
            if (!audioRef.current) return;
            isPlaying ? audioRef.current.pause() : audioRef.current.play();
            setIsPlaying(!isPlaying);
          }}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF0211] text-white hover:bg-[#E5000F]"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
        </button>
        <span className="text-xs font-medium text-[#333]">{fmt(currentTime)} / {fmt(duration)}</span>
        <span className="ml-auto rounded-full bg-[#f7f7f7] px-2 py-0.5 text-[10px] font-medium text-[#757575]">
          {segments.length} セグメント検出
        </span>
      </div>

      <div ref={containerRef}>
        <canvas
          ref={canvasRef}
          className="h-20 w-full cursor-pointer rounded bg-[#fafafa]"
          onClick={(e) => {
            const canvas = canvasRef.current;
            if (!canvas || !audioRef.current) return;
            const r = canvas.getBoundingClientRect();
            const t = ((e.clientX - r.left) / r.width) * duration;
            audioRef.current.currentTime = t;
            setCurrentTime(t);
            for (const seg of segments) {
              if (t >= seg.startTime && t <= seg.endTime) { onSegmentClick(seg); break; }
            }
          }}
        />
      </div>

      {segments.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {segments.map((seg, i) => (
            <button
              key={i}
              onClick={() => {
                if (audioRef.current) {
                  audioRef.current.currentTime = seg.startTime;
                  setCurrentTime(seg.startTime);
                  if (!isPlaying) { audioRef.current.play(); setIsPlaying(true); }
                }
                onSegmentClick(seg);
              }}
              className="rounded-full bg-white px-3 py-1 text-[11px] ring-1 ring-[#e8e8e8] transition-all hover:ring-[#FF0211] hover:text-[#FF0211]"
            >
              <span className="font-bold">{seg.categoryJa}</span>
              <span className="ml-1 text-[#b0b0b0]">{fmt(seg.startTime)}</span>
            </button>
          ))}
        </div>
      )}

      <audio
        ref={audioRef}
        src={audioUrl}
        onEnded={() => setIsPlaying(false)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />
    </div>
  );
}
