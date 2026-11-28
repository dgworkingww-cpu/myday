function assertEquals(actual: unknown, expected: unknown) { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error("Expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual)); }
function assert(condition: boolean, message: string) { if (!condition) throw new Error(message); }
import { analyzeNumericSignal } from "../supabase/functions/_shared/unknown-signal.ts";

Deno.test("unknown-signal detects a stable periodic pattern without claiming intelligence", () => {
  const samples = Array.from({ length: 256 }, (_, i) => Math.sin((2 * Math.PI * i) / 16));
  const result = analyzeNumericSignal(samples, 160);
  assertEquals(result.interpretation, "periodic_structure");
  assertEquals(result.dominantPeriodSamples, 16);
  assertEquals(result.dominantFrequencyHz, 10);
  assert(result.periodicityStrength > 0.9, "periodicity should be strong");
  assert(result.caveat.includes("не доказывают"), "must include scientific caveat");
});

Deno.test("unknown-signal reports insufficient data and rejects invalid input", () => {
  assertEquals(analyzeNumericSignal(new Array(20).fill(0), 20).interpretation, "insufficient_data");
  let sampleError = "";
  try { analyzeNumericSignal(new Array(10).fill(0), 20); } catch (error) { sampleError = String(error); }
  assert(sampleError.includes("SIGNAL_SAMPLE_COUNT_OUT_OF_RANGE"), "short signals must be rejected");
  let rateError = "";
  try { analyzeNumericSignal(new Array(20).fill(1), 0); } catch (error) { rateError = String(error); }
  assert(rateError.includes("SIGNAL_SAMPLE_RATE_INVALID"), "invalid sample rate must be rejected");
  let nanError = "";
  try { analyzeNumericSignal([...new Array(19).fill(1), Number.NaN], 20); } catch (error) { nanError = String(error); }
  assert(nanError.includes("SIGNAL_CONTAINS_NON_FINITE_VALUES"), "non-finite samples must be rejected");
});

Deno.test("unknown-signal returns bounded, reproducible metrics for a deterministic sequence", () => {
  const samples = Array.from({ length: 128 }, (_, i) => ((i * 73 + 19) % 101) / 100);
  const first = analyzeNumericSignal(samples, 1000);
  const second = analyzeNumericSignal(samples, 1000);
  assertEquals(first, second);
  assert(first.histogramEntropyBits >= 0 && first.histogramEntropyBits <= 4, "16-bin entropy must be bounded");
  assert(first.zeroCrossingRate >= 0 && first.zeroCrossingRate <= 1, "crossing rate must be bounded");
});
