export interface AudioSegment {
  startTime: number;
  endTime: number;
  duration: number;
  category: string;
  categoryJa: string;
  confidence: number;
  features: AudioFeatures;
}

export interface AudioFeatures {
  energy: number;
  peakAmplitude: number;
  zeroCrossingRate: number;
  spectralCentroid: number;
  spectralSpread: number;
  spectralRolloff: number;
  dominantFrequency: number;
  attackTime: number;
  energyDecayRate: number;
  lowBandEnergy: number;   // 0-300Hz
  midBandEnergy: number;   // 300-3000Hz
  highBandEnergy: number;  // 3000Hz+
}

export interface AnalysisResult {
  segments: AudioSegment[];
  duration: number;
  sampleRate: number;
}

export async function analyzeAudioFromVideo(
  file: File
): Promise<AnalysisResult> {
  const audioContext = new AudioContext();
  const arrayBuffer = await file.arrayBuffer();
  const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

  const channelData = audioBuffer.getChannelData(0);
  const sampleRate = audioBuffer.sampleRate;
  const duration = audioBuffer.duration;

  const segments = detectSegments(channelData, sampleRate);

  const classifiedSegments = segments.map((seg) => {
    const start = Math.floor(seg.startTime * sampleRate);
    const end = Math.floor(seg.endTime * sampleRate);
    const segmentData = channelData.slice(start, end);
    const features = extractFeatures(segmentData, sampleRate, seg.duration);
    const classification = classifySound(features, seg.duration);

    return {
      ...seg,
      features,
      category: classification.category,
      categoryJa: classification.categoryJa,
      confidence: classification.confidence,
    };
  });

  await audioContext.close();

  return { segments: classifiedSegments, duration, sampleRate };
}

function detectSegments(
  data: Float32Array,
  sampleRate: number
): { startTime: number; endTime: number; duration: number }[] {
  const frameSize = Math.floor(sampleRate * 0.02); // 20ms frames
  const hopSize = Math.floor(frameSize / 2);
  const minSegmentDuration = 0.03; // 30ms minimum

  // Adaptive silence threshold based on overall signal level
  let totalEnergy = 0;
  const frameCount = Math.floor((data.length - frameSize) / hopSize);
  const frameEnergies: number[] = [];

  for (let i = 0; i < data.length - frameSize; i += hopSize) {
    let e = 0;
    for (let j = i; j < i + frameSize; j++) {
      e += data[j] * data[j];
    }
    const rms = Math.sqrt(e / frameSize);
    frameEnergies.push(rms);
    totalEnergy += rms;
  }

  const avgEnergy = totalEnergy / Math.max(frameEnergies.length, 1);
  const silenceThreshold = Math.max(avgEnergy * 0.15, 0.005);

  const segments: { startTime: number; endTime: number; duration: number }[] = [];
  let inSegment = false;
  let segStart = 0;
  let silenceCount = 0;
  const silenceGrace = 3; // Allow 3 silent frames within a segment

  for (let fi = 0; fi < frameEnergies.length; fi++) {
    const time = (fi * hopSize) / sampleRate;

    if (!inSegment && frameEnergies[fi] > silenceThreshold) {
      inSegment = true;
      segStart = time;
      silenceCount = 0;
    } else if (inSegment) {
      if (frameEnergies[fi] <= silenceThreshold) {
        silenceCount++;
        if (silenceCount > silenceGrace) {
          inSegment = false;
          const endTime = time - (silenceCount * hopSize) / sampleRate;
          const duration = endTime - segStart;
          if (duration >= minSegmentDuration) {
            segments.push({ startTime: segStart, endTime, duration });
          }
          silenceCount = 0;
        }
      } else {
        silenceCount = 0;
      }
    }
  }

  if (inSegment) {
    const endTime = data.length / sampleRate;
    const duration = endTime - segStart;
    if (duration >= minSegmentDuration) {
      segments.push({ startTime: segStart, endTime, duration });
    }
  }

  // Merge segments that are very close together
  const merged: typeof segments = [];
  for (const seg of segments) {
    const last = merged[merged.length - 1];
    if (last && seg.startTime - last.endTime < 0.08) {
      last.endTime = seg.endTime;
      last.duration = last.endTime - last.startTime;
    } else {
      merged.push({ ...seg });
    }
  }

  return merged;
}

function extractFeatures(data: Float32Array, sampleRate: number, segDuration: number): AudioFeatures {
  const len = data.length;

  // Energy (RMS)
  let sumSquares = 0;
  let peakAmplitude = 0;
  for (let i = 0; i < len; i++) {
    sumSquares += data[i] * data[i];
    const abs = Math.abs(data[i]);
    if (abs > peakAmplitude) peakAmplitude = abs;
  }
  const energy = Math.sqrt(sumSquares / len);

  // Zero Crossing Rate
  let zeroCrossings = 0;
  for (let i = 1; i < len; i++) {
    if ((data[i] >= 0) !== (data[i - 1] >= 0)) {
      zeroCrossings++;
    }
  }
  const zeroCrossingRate = zeroCrossings / len;

  // Attack time: time to reach 90% of peak from start
  const peakThreshold = peakAmplitude * 0.9;
  let attackSamples = 0;
  for (let i = 0; i < len; i++) {
    if (Math.abs(data[i]) >= peakThreshold) {
      attackSamples = i;
      break;
    }
  }
  const attackTime = attackSamples / sampleRate;

  // Energy decay: compare energy of first vs second half
  const halfLen = Math.floor(len / 2);
  let firstHalfEnergy = 0;
  let secondHalfEnergy = 0;
  for (let i = 0; i < halfLen; i++) {
    firstHalfEnergy += data[i] * data[i];
  }
  for (let i = halfLen; i < len; i++) {
    secondHalfEnergy += data[i] * data[i];
  }
  firstHalfEnergy = Math.sqrt(firstHalfEnergy / halfLen);
  secondHalfEnergy = Math.sqrt(secondHalfEnergy / (len - halfLen));
  const energyDecayRate = firstHalfEnergy > 0 ? secondHalfEnergy / firstHalfEnergy : 1;

  // Spectral analysis via DFT
  const fftSize = Math.min(4096, len);
  const windowData = data.slice(0, fftSize);

  // Apply Hanning window
  for (let i = 0; i < fftSize; i++) {
    windowData[i] *= 0.5 * (1 - Math.cos((2 * Math.PI * i) / (fftSize - 1)));
  }

  const spectrum = new Float32Array(fftSize / 2);
  const step = Math.max(1, Math.floor(fftSize / 512)); // Adaptive step for performance

  for (let k = 0; k < fftSize / 2; k++) {
    let real = 0;
    let imag = 0;
    for (let n = 0; n < fftSize; n += step) {
      const angle = (2 * Math.PI * k * n) / fftSize;
      real += windowData[n] * Math.cos(angle);
      imag -= windowData[n] * Math.sin(angle);
    }
    spectrum[k] = Math.sqrt(real * real + imag * imag);
  }

  // Spectral centroid & spread
  let weightedSum = 0;
  let totalMag = 0;
  for (let k = 0; k < spectrum.length; k++) {
    const freq = (k * sampleRate) / fftSize;
    weightedSum += freq * spectrum[k];
    totalMag += spectrum[k];
  }
  const spectralCentroid = totalMag > 0 ? weightedSum / totalMag : 0;

  let spreadSum = 0;
  for (let k = 0; k < spectrum.length; k++) {
    const freq = (k * sampleRate) / fftSize;
    spreadSum += Math.pow(freq - spectralCentroid, 2) * spectrum[k];
  }
  const spectralSpread = totalMag > 0 ? Math.sqrt(spreadSum / totalMag) : 0;

  // Spectral rolloff (85% energy)
  let cumEnergy = 0;
  const rolloffThreshold = totalMag * 0.85;
  let spectralRolloff = sampleRate / 2;
  for (let k = 0; k < spectrum.length; k++) {
    cumEnergy += spectrum[k];
    if (cumEnergy >= rolloffThreshold) {
      spectralRolloff = (k * sampleRate) / fftSize;
      break;
    }
  }

  // Dominant frequency
  let maxMag = 0;
  let maxIdx = 0;
  for (let k = 1; k < spectrum.length; k++) {
    if (spectrum[k] > maxMag) {
      maxMag = spectrum[k];
      maxIdx = k;
    }
  }
  const dominantFrequency = (maxIdx * sampleRate) / fftSize;

  // Band energies
  let lowBandEnergy = 0, midBandEnergy = 0, highBandEnergy = 0;
  for (let k = 0; k < spectrum.length; k++) {
    const freq = (k * sampleRate) / fftSize;
    const mag = spectrum[k] * spectrum[k];
    if (freq < 300) lowBandEnergy += mag;
    else if (freq < 3000) midBandEnergy += mag;
    else highBandEnergy += mag;
  }
  const bandTotal = lowBandEnergy + midBandEnergy + highBandEnergy || 1;
  lowBandEnergy /= bandTotal;
  midBandEnergy /= bandTotal;
  highBandEnergy /= bandTotal;

  return {
    energy, peakAmplitude, zeroCrossingRate,
    spectralCentroid, spectralSpread, spectralRolloff,
    dominantFrequency, attackTime, energyDecayRate,
    lowBandEnergy, midBandEnergy, highBandEnergy,
  };
}

interface Classification {
  category: string;
  categoryJa: string;
  confidence: number;
}

function classifySound(features: AudioFeatures, duration: number): Classification {
  const {
    energy, peakAmplitude, zeroCrossingRate,
    spectralCentroid, spectralSpread, spectralRolloff,
    dominantFrequency, attackTime, energyDecayRate,
    lowBandEnergy, midBandEnergy, highBandEnergy,
  } = features;

  // Score each category and pick the best
  const scores: { cat: Classification; score: number }[] = [];

  // --- IMPACT / EXPLOSION ---
  // Fast attack, high energy, quick decay, broadband
  {
    let s = 0;
    if (energy > 0.2) s += 2;
    if (peakAmplitude > 0.5) s += 1;
    if (attackTime < 0.05) s += 2;
    if (energyDecayRate < 0.5) s += 2; // Decays fast
    if (spectralSpread > 2000) s += 1; // Broadband
    if (duration < 2.0) s += 1;
    if (lowBandEnergy > 0.3) s += 1;
    scores.push({ cat: { category: "impact", categoryJa: "衝撃・爆発", confidence: 0 }, score: s });
  }

  // --- FOOTSTEP ---
  // Short, low-mid frequency, moderate energy, rhythmic potential
  {
    let s = 0;
    if (duration < 0.5) s += 2;
    if (dominantFrequency < 500) s += 2;
    if (energy > 0.03 && energy < 0.3) s += 2;
    if (attackTime < 0.02) s += 1;
    if (energyDecayRate < 0.4) s += 1;
    if (lowBandEnergy > 0.4) s += 1;
    if (highBandEnergy < 0.2) s += 1;
    scores.push({ cat: { category: "footstep", categoryJa: "足音", confidence: 0 }, score: s });
  }

  // --- DOOR ---
  // Low-mid frequency, moderate-to-short duration, distinct attack
  {
    let s = 0;
    if (duration > 0.1 && duration < 3.0) s += 1;
    if (dominantFrequency < 800) s += 1;
    if (energy > 0.05 && energy < 0.5) s += 1;
    if (attackTime < 0.03) s += 1;
    if (lowBandEnergy > 0.35) s += 1;
    if (spectralCentroid < 2000) s += 1;
    scores.push({ cat: { category: "door", categoryJa: "ドア", confidence: 0 }, score: s });
  }

  // --- UI / CLICK ---
  // Very short, high frequency, clean tone, fast attack
  {
    let s = 0;
    if (duration < 0.3) s += 2;
    if (spectralCentroid > 3000) s += 2;
    if (highBandEnergy > 0.3) s += 2;
    if (attackTime < 0.01) s += 1;
    if (energy < 0.3) s += 1;
    if (zeroCrossingRate > 0.1) s += 1;
    scores.push({ cat: { category: "ui", categoryJa: "UI・クリック音", confidence: 0 }, score: s });
  }

  // --- WATER ---
  // Mid-band, moderate ZCR, sustained
  {
    let s = 0;
    if (zeroCrossingRate > 0.05 && zeroCrossingRate < 0.25) s += 1;
    if (spectralCentroid > 1000 && spectralCentroid < 5000) s += 1;
    if (duration > 0.3) s += 1;
    if (energyDecayRate > 0.5) s += 1; // Sustained
    if (midBandEnergy > 0.3) s += 1;
    if (spectralSpread > 1500) s += 1;
    scores.push({ cat: { category: "water", categoryJa: "水", confidence: 0 }, score: s });
  }

  // --- AMBIENT ---
  // Long duration, low energy, sustained, broadband noise-like
  {
    let s = 0;
    if (duration > 1.0) s += 2;
    if (energy < 0.1) s += 2;
    if (energyDecayRate > 0.7) s += 2; // Very sustained
    if (zeroCrossingRate > 0.15) s += 1;
    if (spectralSpread > 2000) s += 1;
    scores.push({ cat: { category: "ambient", categoryJa: "環境音", confidence: 0 }, score: s });
  }

  // --- VOICE ---
  // Mid-frequency dominant (200-3000Hz), moderate energy, sustained
  {
    let s = 0;
    if (dominantFrequency > 100 && dominantFrequency < 3500) s += 1;
    if (midBandEnergy > 0.4) s += 2;
    if (duration > 0.2) s += 1;
    if (energy > 0.05) s += 1;
    if (spectralCentroid > 500 && spectralCentroid < 4000) s += 1;
    if (energyDecayRate > 0.4) s += 1;
    scores.push({ cat: { category: "voice", categoryJa: "声・ボイス", confidence: 0 }, score: s });
  }

  // --- MECHANICAL ---
  // High ZCR, repetitive, mid-high frequency
  {
    let s = 0;
    if (zeroCrossingRate > 0.2) s += 2;
    if (duration > 0.5) s += 1;
    if (spectralCentroid > 2000) s += 1;
    if (highBandEnergy > 0.2) s += 1;
    if (energyDecayRate > 0.6) s += 1; // Sustained
    scores.push({ cat: { category: "mechanical", categoryJa: "機械", confidence: 0 }, score: s });
  }

  // --- NATURE ---
  // Low frequency, sustained, gentle
  {
    let s = 0;
    if (dominantFrequency < 1000) s += 1;
    if (energy < 0.15) s += 1;
    if (duration > 0.5) s += 1;
    if (energyDecayRate > 0.6) s += 1;
    if (lowBandEnergy > 0.3) s += 1;
    if (spectralRolloff < 5000) s += 1;
    scores.push({ cat: { category: "nature", categoryJa: "自然", confidence: 0 }, score: s });
  }

  // --- MUSIC ---
  // Harmonic, mid-frequency, moderate energy, sustained
  {
    let s = 0;
    if (dominantFrequency > 80 && dominantFrequency < 4000) s += 1;
    if (spectralCentroid > 300 && spectralCentroid < 3000) s += 1;
    if (energyDecayRate > 0.3) s += 1;
    if (midBandEnergy > 0.3) s += 1;
    if (spectralSpread < 2000) s += 1; // More tonal = less spread
    scores.push({ cat: { category: "music", categoryJa: "楽器・音楽", confidence: 0 }, score: s });
  }

  // Find the best score
  scores.sort((a, b) => b.score - a.score);
  const best = scores[0];
  const secondBest = scores[1];

  // Confidence based on margin between best and second-best
  const maxPossible = 10;
  const margin = best.score - (secondBest?.score || 0);
  const baseConfidence = best.score / maxPossible;
  const marginBonus = margin / maxPossible * 0.3;
  const confidence = Math.min(0.95, Math.max(0.2, baseConfidence + marginBonus));

  return {
    category: best.cat.category,
    categoryJa: best.cat.categoryJa,
    confidence: Math.round(confidence * 100) / 100,
  };
}
