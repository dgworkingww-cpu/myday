// Experimental numeric-signal analysis primitives.
// This module measures structure only. It never labels a signal intelligent or extraterrestrial.
export type SignalAnalysis = {
  sampleCount: number;
  sampleRateHz: number;
  durationSeconds: number;
  min: number;
  max: number;
  mean: number;
  standardDeviation: number;
  zeroCrossingRate: number;
  histogramEntropyBits: number;
  dominantPeriodSamples: number | null;
  dominantFrequencyHz: number | null;
  periodicityStrength: number;
  repeatedQuantizedPairs: number;
  interpretation: "insufficient_data" | "periodic_structure" | "repeated_structure" | "noise_or_unstructured";
  caveat: string;
};

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function analyzeNumericSignal(samples: number[], sampleRateHz: number): SignalAnalysis {
  if (!Array.isArray(samples) || samples.length < 16 || samples.length > 20_000) {
    throw new Error("SIGNAL_SAMPLE_COUNT_OUT_OF_RANGE");
  }
  if (!Number.isFinite(sampleRateHz) || sampleRateHz <= 0) throw new Error("SIGNAL_SAMPLE_RATE_INVALID");
  if (samples.some((value) => !Number.isFinite(value))) throw new Error("SIGNAL_CONTAINS_NON_FINITE_VALUES");

  const n = samples.length;
  let min = samples[0], max = samples[0];
  for (const value of samples) { if (value < min) min = value; if (value > max) max = value; }
  const mean = samples.reduce((sum, value) => sum + value, 0) / n;
  const variance = samples.reduce((sum, value) => sum + (value - mean) ** 2, 0) / n;
  const standardDeviation = Math.sqrt(variance);
  const zeroCrossings = samples.slice(1).reduce((count, value, index) => {
    const previous = samples[index] - mean;
    const current = value - mean;
    return count + (previous === 0 || current === 0 || Math.sign(previous) !== Math.sign(current) ? 1 : 0);
  }, 0);
  const zeroCrossingRate = zeroCrossings / (n - 1);

  const bins = new Array<number>(16).fill(0);
  if (max > min) {
    for (const value of samples) {
      const bin = clamp(Math.floor(((value - min) / (max - min)) * bins.length), 0, bins.length - 1);
      bins[bin]++;
    }
  } else {
    bins[0] = n;
  }
  const histogramEntropyBits = bins.reduce((entropy, count) => {
    if (!count) return entropy;
    const probability = count / n;
    return entropy - probability * Math.log2(probability);
  }, 0);

  const centered = samples.map((value) => value - mean);
  const energy = centered.reduce((sum, value) => sum + value * value, 0);
  let dominantPeriodSamples: number | null = null;
  let periodicityStrength = 0;
  const maxLag = Math.min(256, Math.floor(n / 3));
  if (energy > 0) {
    for (let lag = 2; lag <= maxLag; lag++) {
      let covariance = 0;
      for (let i = 0; i < n - lag; i++) covariance += centered[i] * centered[i + lag];
      const normalized = covariance / energy;
      if (normalized > periodicityStrength) {
        periodicityStrength = normalized;
        dominantPeriodSamples = lag;
      }
    }
  }

  const quantized = samples.map((value) => max === min
    ? 0
    : clamp(Math.floor(((value - min) / (max - min)) * 16), 0, 15));
  const pairCounts = new Map<string, number>();
  for (let i = 0; i < quantized.length - 1; i++) {
    const pair = quantized[i] + "," + quantized[i + 1];
    pairCounts.set(pair, (pairCounts.get(pair) || 0) + 1);
  }
  const repeatedQuantizedPairs = [...pairCounts.values()].filter((count) => count >= 3).length;

  let interpretation: SignalAnalysis["interpretation"] = "noise_or_unstructured";
  if (n < 32 || standardDeviation === 0) interpretation = "insufficient_data";
  else if (periodicityStrength >= 0.65 && dominantPeriodSamples !== null) interpretation = "periodic_structure";
  else if (repeatedQuantizedPairs >= 2) interpretation = "repeated_structure";

  return {
    sampleCount: n,
    sampleRateHz,
    durationSeconds: n / sampleRateHz,
    min,
    max,
    mean,
    standardDeviation,
    zeroCrossingRate,
    histogramEntropyBits,
    dominantPeriodSamples,
    dominantFrequencyHz: dominantPeriodSamples === null ? null : sampleRateHz / dominantPeriodSamples,
    periodicityStrength,
    repeatedQuantizedPairs,
    interpretation,
    caveat: "Структурные признаки не доказывают наличие разума или внеземное происхождение. Сравните с шумом, природными и известными техническими источниками; повторите анализ на независимых данных.",
  };
}
