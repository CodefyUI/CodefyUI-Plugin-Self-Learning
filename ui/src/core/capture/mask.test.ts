import { describe, expect, it } from 'vitest';
import { edgesToHide, nodesToHide, type EdgeEnds } from './mask';

const EDGES: EdgeEnds[] = [
  { id: 'e1', source: 'a', target: 'b' },
  { id: 'e2', source: 'b', target: 'c' },
  { id: 'e3', source: 'a', target: 'c' },
];

describe('edgesToHide', () => {
  it('hides an edge whose target is not on screen yet', () => {
    expect(edgesToHide(EDGES, ['c'])).toEqual(['e2', 'e3']);
  });

  it('hides an edge whose SOURCE is missing too, so a malformed lesson still draws sensibly', () => {
    // Prefix closure should make this case impossible, but a picture is a
    // worse place to discover a broken decomposition than a check is.
    expect(edgesToHide(EDGES, ['a'])).toEqual(['e1', 'e3']);
  });

  it('hides nothing when everything is on screen', () => {
    expect(edgesToHide(EDGES, [])).toEqual([]);
  });
});

describe('nodesToHide', () => {
  const all = ['a', 'b', 'c', 'd'];
  const byStep = [['a'], ['b', 'c'], ['d']];

  it('hides everything the first step has not introduced', () => {
    expect(nodesToHide(all, byStep, 0)).toEqual(['b', 'c', 'd']);
  });

  it('accumulates across steps, so nothing that appeared ever disappears', () => {
    expect(nodesToHide(all, byStep, 1)).toEqual(['d']);
  });

  it('hides nothing at the last step', () => {
    expect(nodesToHide(all, byStep, 2)).toEqual([]);
  });

  it('answers for an index past the end without throwing', () => {
    expect(nodesToHide(all, byStep, 99)).toEqual([]);
  });

  it('keeps the canvas order, so a mask stylesheet reads in graph order', () => {
    expect(nodesToHide(all, [['c']], 0)).toEqual(['a', 'b', 'd']);
  });
});
