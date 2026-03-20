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

  const scores: { cat: Classification; score: number }[] = [];

  // Helper: normalize score
  const s = (category: string, categoryJa: string, score: number) =>
    scores.push({ cat: { category, categoryJa, confidence: 0 }, score });

  // ======= IMPACT SOUNDS =======
  // Explosion: very high energy, low freq dominant, fast attack, fast decay
  {
    let sc = 0;
    if (energy > 0.25) sc += 3;
    if (peakAmplitude > 0.6) sc += 2;
    if (attackTime < 0.03) sc += 2;
    if (energyDecayRate < 0.4) sc += 2;
    if (lowBandEnergy > 0.4) sc += 2;
    if (spectralSpread > 2500) sc += 1;
    if (duration > 0.3 && duration < 3.0) sc += 1;
    s("impact", "爆発・衝撃", sc);
  }

  // Punch/Hit: moderate-high energy, fast attack, very short, mid-low freq
  {
    let sc = 0;
    if (energy > 0.1 && energy < 0.5) sc += 2;
    if (attackTime < 0.02) sc += 2;
    if (duration < 0.3) sc += 3;
    if (energyDecayRate < 0.3) sc += 2;
    if (lowBandEnergy > 0.3 && midBandEnergy > 0.2) sc += 2;
    if (dominantFrequency < 800) sc += 1;
    s("punch", "打撃・パンチ", sc);
  }

  // Glass/Break: high energy, very high ZCR, high freq content, fast attack
  {
    let sc = 0;
    if (energy > 0.1) sc += 1;
    if (zeroCrossingRate > 0.2) sc += 3;
    if (highBandEnergy > 0.3) sc += 3;
    if (attackTime < 0.02) sc += 2;
    if (spectralCentroid > 4000) sc += 2;
    if (duration < 1.5) sc += 1;
    s("glass", "ガラス・破壊", sc);
  }

  // ======= SHORT SOUNDS =======
  // UI Click: extremely short, clean high freq, low energy
  {
    let sc = 0;
    if (duration < 0.15) sc += 4;
    else if (duration < 0.3) sc += 2;
    if (spectralCentroid > 4000) sc += 3;
    if (highBandEnergy > 0.35) sc += 2;
    if (energy < 0.2) sc += 2;
    if (attackTime < 0.005) sc += 1;
    s("ui_click", "クリック・タップ", sc);
  }

  // Decision/Confirm: short, mid-high freq, tonal, moderate energy
  {
    let sc = 0;
    if (duration > 0.1 && duration < 0.8) sc += 2;
    if (spectralCentroid > 1500 && spectralCentroid < 5000) sc += 2;
    if (midBandEnergy > 0.3) sc += 2;
    if (highBandEnergy > 0.15 && highBandEnergy < 0.4) sc += 1;
    if (spectralSpread < 2000) sc += 2; // Tonal
    if (energy > 0.05 && energy < 0.3) sc += 1;
    if (energyDecayRate > 0.2 && energyDecayRate < 0.7) sc += 1;
    s("decision", "決定・通知音", sc);
  }

  // Cancel/Error: short, descending tone feel, mid freq
  {
    let sc = 0;
    if (duration > 0.1 && duration < 0.6) sc += 2;
    if (spectralCentroid > 800 && spectralCentroid < 3000) sc += 2;
    if (midBandEnergy > 0.4) sc += 2;
    if (spectralSpread < 1500) sc += 1;
    if (energy > 0.03 && energy < 0.2) sc += 1;
    s("cancel", "キャンセル・エラー", sc);
  }

  // Jingle/Fanfare: medium duration, tonal, moderate energy, sustained
  {
    let sc = 0;
    if (duration > 0.5 && duration < 3.0) sc += 2;
    if (spectralSpread < 1500) sc += 2; // Tonal/harmonic
    if (midBandEnergy > 0.3) sc += 1;
    if (energyDecayRate > 0.4) sc += 2;
    if (spectralCentroid > 500 && spectralCentroid < 3000) sc += 1;
    if (energy > 0.05) sc += 1;
    s("jingle", "ジングル・ファンファーレ", sc);
  }

  // ======= FOOTSTEPS =======
  // Footstep: very short, low-mid freq, moderate energy, fast decay
  {
    let sc = 0;
    if (duration < 0.25) sc += 3;
    if (dominantFrequency < 500) sc += 2;
    if (lowBandEnergy > 0.35) sc += 2;
    if (energy > 0.02 && energy < 0.25) sc += 2;
    if (attackTime < 0.015) sc += 2;
    if (energyDecayRate < 0.35) sc += 1;
    if (highBandEnergy < 0.15) sc += 1;
    s("footstep", "足音", sc);
  }

  // ======= DOOR =======
  // Door: low-mid freq, moderate duration, distinct attack, resonant
  {
    let sc = 0;
    if (duration > 0.15 && duration < 2.0) sc += 2;
    if (dominantFrequency > 80 && dominantFrequency < 600) sc += 2;
    if (lowBandEnergy > 0.4) sc += 2;
    if (attackTime < 0.025) sc += 1;
    if (energy > 0.05 && energy < 0.4) sc += 1;
    if (spectralCentroid < 1500) sc += 1;
    if (energyDecayRate > 0.2 && energyDecayRate < 0.6) sc += 1;
    s("door", "ドア・扉", sc);
  }

  // ======= WATER =======
  // Water Splash: mid freq, moderate ZCR, short-medium
  {
    let sc = 0;
    if (zeroCrossingRate > 0.08 && zeroCrossingRate < 0.25) sc += 2;
    if (spectralCentroid > 1500 && spectralCentroid < 5000) sc += 2;
    if (spectralSpread > 2000) sc += 2; // Broadband noise-like
    if (midBandEnergy > 0.3) sc += 1;
    if (duration > 0.1 && duration < 2.0) sc += 1;
    if (highBandEnergy > 0.15) sc += 1;
    s("water_splash", "水しぶき・水音", sc);
  }

  // Rain: long duration, sustained, broadband noise, low energy
  {
    let sc = 0;
    if (duration > 2.0) sc += 3;
    if (energy < 0.08) sc += 2;
    if (energyDecayRate > 0.8) sc += 3; // Very sustained
    if (zeroCrossingRate > 0.1) sc += 1;
    if (spectralSpread > 2000) sc += 1;
    if (midBandEnergy > 0.25) sc += 1;
    s("rain", "雨", sc);
  }

  // ======= NATURE =======
  // Wind: very sustained, broadband low-mid, low energy
  {
    let sc = 0;
    if (duration > 1.5) sc += 2;
    if (energy < 0.08) sc += 2;
    if (energyDecayRate > 0.75) sc += 2;
    if (lowBandEnergy > 0.3) sc += 2;
    if (spectralCentroid < 2000) sc += 1;
    if (zeroCrossingRate > 0.05 && zeroCrossingRate < 0.15) sc += 1;
    s("wind", "風", sc);
  }

  // Thunder: high energy burst, very low freq, fast attack then rumble
  {
    let sc = 0;
    if (energy > 0.15) sc += 2;
    if (lowBandEnergy > 0.5) sc += 3;
    if (dominantFrequency < 200) sc += 2;
    if (attackTime < 0.05) sc += 1;
    if (duration > 0.5) sc += 1;
    if (energyDecayRate > 0.3 && energyDecayRate < 0.7) sc += 1; // Rumbles out
    s("thunder", "雷", sc);
  }

  // Bird/Animal: mid-high freq, tonal, short bursts
  {
    let sc = 0;
    if (dominantFrequency > 1000 && dominantFrequency < 8000) sc += 2;
    if (spectralSpread < 2000) sc += 1; // Somewhat tonal
    if (midBandEnergy > 0.3 || highBandEnergy > 0.25) sc += 2;
    if (duration > 0.1 && duration < 3.0) sc += 1;
    if (energy > 0.03 && energy < 0.3) sc += 1;
    if (spectralCentroid > 2000) sc += 1;
    s("animal", "動物・鳥", sc);
  }

  // ======= AMBIENT =======
  // Ambient/Environment: very long, very low energy, very sustained
  {
    let sc = 0;
    if (duration > 3.0) sc += 4;
    else if (duration > 1.5) sc += 2;
    if (energy < 0.06) sc += 3;
    if (energyDecayRate > 0.85) sc += 3; // Almost constant
    if (zeroCrossingRate > 0.1) sc += 1;
    if (spectralSpread > 1500) sc += 1;
    s("ambient", "環境音", sc);
  }

  // ======= VOICE =======
  // Voice/Vocal: mid freq dominant, formant-like spectrum, moderate duration
  {
    let sc = 0;
    if (dominantFrequency > 100 && dominantFrequency < 3000) sc += 1;
    if (midBandEnergy > 0.45) sc += 3;
    if (spectralCentroid > 500 && spectralCentroid < 3500) sc += 2;
    if (duration > 0.3 && duration < 5.0) sc += 1;
    if (energy > 0.05) sc += 1;
    if (energyDecayRate > 0.4 && energyDecayRate < 0.8) sc += 1;
    if (zeroCrossingRate > 0.05 && zeroCrossingRate < 0.15) sc += 1;
    s("voice", "声・ボイス", sc);
  }

  // ======= MECHANICAL =======
  // Engine/Motor: sustained, low-mid freq, moderate energy, high ZCR
  {
    let sc = 0;
    if (duration > 1.0) sc += 2;
    if (energyDecayRate > 0.7) sc += 2;
    if (zeroCrossingRate > 0.15) sc += 2;
    if (lowBandEnergy > 0.3) sc += 1;
    if (energy > 0.05 && energy < 0.3) sc += 1;
    if (spectralCentroid > 500 && spectralCentroid < 3000) sc += 1;
    s("engine", "エンジン・モーター", sc);
  }

  // Typing/Keyboard: very short bursts, high freq, low energy
  {
    let sc = 0;
    if (duration < 0.15) sc += 3;
    if (highBandEnergy > 0.2) sc += 2;
    if (energy < 0.15) sc += 2;
    if (attackTime < 0.005) sc += 2;
    if (spectralCentroid > 3000) sc += 1;
    if (zeroCrossingRate > 0.15) sc += 1;
    s("typing", "タイピング・キー", sc);
  }

  // ======= MUSIC =======
  // Musical tone: tonal (narrow spread), mid freq, sustained
  {
    let sc = 0;
    if (spectralSpread < 1200) sc += 3; // Very tonal
    if (dominantFrequency > 80 && dominantFrequency < 4000) sc += 1;
    if (spectralCentroid > 200 && spectralCentroid < 3000) sc += 1;
    if (energyDecayRate > 0.3) sc += 1;
    if (midBandEnergy > 0.3) sc += 1;
    if (duration > 0.2) sc += 1;
    s("music", "楽器・音楽", sc);
  }

  // Bell/Chime: high freq tonal, fast attack, long decay
  {
    let sc = 0;
    if (spectralCentroid > 2000) sc += 2;
    if (spectralSpread < 1500) sc += 2; // Tonal
    if (attackTime < 0.01) sc += 2;
    if (energyDecayRate > 0.3 && energyDecayRate < 0.7) sc += 2; // Rings out
    if (highBandEnergy > 0.2) sc += 1;
    if (duration > 0.3 && duration < 3.0) sc += 1;
    s("bell", "ベル・チャイム", sc);
  }

  // ======= MAGIC/FANTASY =======
  // Magic/Sparkle: sweeping spectrum, moderate duration, mid-high energy
  {
    let sc = 0;
    if (spectralSpread > 2000) sc += 2;
    if (spectralCentroid > 2000 && spectralCentroid < 6000) sc += 2;
    if (duration > 0.3 && duration < 2.0) sc += 1;
    if (highBandEnergy > 0.2) sc += 1;
    if (energy > 0.05 && energy < 0.3) sc += 1;
    if (energyDecayRate > 0.3 && energyDecayRate < 0.7) sc += 1;
    s("magic", "魔法・キラキラ", sc);
  }

  // ======= HORROR =======
  // Horror/Eerie: low freq, sustained, low energy, narrow spectrum
  {
    let sc = 0;
    if (dominantFrequency < 500) sc += 2;
    if (lowBandEnergy > 0.4) sc += 2;
    if (energy < 0.1) sc += 1;
    if (duration > 1.0) sc += 2;
    if (energyDecayRate > 0.6) sc += 1;
    if (spectralCentroid < 1000) sc += 1;
    if (spectralSpread < 1000) sc += 1;
    s("horror", "ホラー・不穏", sc);
  }

  // Find the best score
  scores.sort((a, b) => b.score - a.score);
  const best = scores[0];
  const secondBest = scores[1];

  // Confidence based on margin between best and second-best
  const maxPossible = 13;
  const margin = best.score - (secondBest?.score || 0);
  const baseConfidence = best.score / maxPossible;
  const marginBonus = margin / maxPossible * 0.4;
  const confidence = Math.min(0.95, Math.max(0.15, baseConfidence + marginBonus));

  return {
    category: best.cat.category,
    categoryJa: best.cat.categoryJa,
    confidence: Math.round(confidence * 100) / 100,
  };
}
