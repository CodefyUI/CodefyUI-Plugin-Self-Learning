import type { MetricExpectation } from './types';

/**
 * Check what a milestone actually produced against what the lesson promised.
 *
 * A milestone is the lesson's claim that a student can press Run at this point
 * and see something specific happen. The run either happened or it did not —
 * that is a hard fact — but a number landing outside its expected range is
 * softer: the graph is still buildable, and what a teacher needs is to be told
 * the number moved, not to have the lesson thrown away.
 *
 * The returned strings go verbatim into the lesson's report, so each one has
 * to name the series, what was expected, and what actually happened.
 */
export function unmetExpectations(
  expectations: readonly MetricExpectation[] | undefined,
  finalMetrics: Record<string, number>,
): string[] {
  if (!expectations || expectations.length === 0) return [];

  const unmet: string[] = [];
  for (const expected of expectations) {
    const actual = finalMetrics[expected.name];
    if (actual === undefined) {
      // Not a range failure but a shape failure: the lesson is watching a
      // series this graph does not record, which usually means the metric was
      // renamed or the node producing it was dropped.
      unmet.push(
        `${expected.name}: the run recorded no such metric`
        + (expected.note ? ` (${expected.note})` : ''),
      );
      continue;
    }
    const tooLow = expected.min !== undefined && actual < expected.min;
    const tooHigh = expected.max !== undefined && actual > expected.max;
    if (!tooLow && !tooHigh) continue;

    const bound = tooLow ? `at least ${expected.min}` : `at most ${expected.max}`;
    unmet.push(
      `${expected.name}: expected ${bound}, got ${actual}`
      + (expected.note ? ` (${expected.note})` : ''),
    );
  }
  return unmet;
}
