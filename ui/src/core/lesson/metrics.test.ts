import { describe, expect, it } from 'vitest';
import { unmetExpectations } from './metrics';

describe('metric expectations', () => {
  it('says nothing when there is nothing to check', () => {
    expect(unmetExpectations(undefined, { train_loss: 9 })).toEqual([]);
    expect(unmetExpectations([], { train_loss: 9 })).toEqual([]);
  });

  it('accepts a value exactly on the bound', () => {
    // Inclusive, deliberately. A lesson that says "under 2.0" and a run that
    // lands on 2.0 is a lesson written to one decimal place, not a failure.
    expect(unmetExpectations([{ name: 'loss', max: 2 }], { loss: 2 })).toEqual([]);
    expect(unmetExpectations([{ name: 'acc', min: 0.9 }], { acc: 0.9 })).toEqual([]);
  });

  it('names the series, the bound, and the value it actually got', () => {
    // These strings go verbatim into the lesson report, where the reader is a
    // teacher deciding whether to hand the worksheet out.
    const [message] = unmetExpectations([{ name: 'train_loss', max: 2 }], { train_loss: 2.4 });

    expect(message).toContain('train_loss');
    expect(message).toContain('at most 2');
    expect(message).toContain('2.4');
  });

  it('reports a metric the run never recorded as its own kind of problem', () => {
    // Not a number out of range but a lesson watching a series this graph does
    // not produce, which usually means a renamed metric or a dropped node.
    const [message] = unmetExpectations([{ name: 'accuracy', min: 0.9 }], { train_loss: 1 });

    expect(message).toContain('accuracy');
    expect(message).toContain('no such metric');
  });

  it('carries the author note, since it usually explains the number', () => {
    const [message] = unmetExpectations(
      [{ name: 'loss', max: 2, note: 'random guessing over ten classes is about 2.30' }],
      { loss: 2.4 },
    );

    expect(message).toContain('random guessing');
  });

  it('checks both ends of a two-sided range', () => {
    const expectations = [{ name: 'lr', min: 0.0001, max: 0.01 }];

    expect(unmetExpectations(expectations, { lr: 0.001 })).toEqual([]);
    expect(unmetExpectations(expectations, { lr: 0.1 })[0]).toContain('at most');
    expect(unmetExpectations(expectations, { lr: 0.00001 })[0]).toContain('at least');
  });

  it('reports every expectation that failed, not just the first', () => {
    const unmet = unmetExpectations(
      [{ name: 'loss', max: 1 }, { name: 'acc', min: 0.9 }],
      { loss: 2, acc: 0.5 },
    );

    expect(unmet).toHaveLength(2);
  });
});
