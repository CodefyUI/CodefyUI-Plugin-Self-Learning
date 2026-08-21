import { describe, expect, it } from 'vitest';
import { maskElements } from './maskElements';

function canvas(): HTMLElement {
  document.body.innerHTML = `
    <div class="react-flow">
      <div class="react-flow__node" data-id="n1"></div>
      <div class="react-flow__node" data-id="n2" style="opacity: 0.5"></div>
      <svg><g class="react-flow__edge" data-id="e1"><path/></g></svg>
      <svg><g class="react-flow__edge" data-id="e2"><path/></g></svg>
    </div>`;
  return document.querySelector('.react-flow')!;
}

const sel = (id: string, kind: 'node' | 'edge') =>
  `.react-flow__${kind}[data-id="${id}"]`;

describe('mask', () => {
  it('writes the mask as an INLINE style, never as a stylesheet', () => {
    // This is the whole reason the module exists, and it is not a style
    // preference. html-to-image treats an <svg> element as a leaf: it
    // deep-clones it natively and returns without recursing, so nothing inside
    // an svg ever gets computed styles copied onto it (clone-node.js,
    // cloneChildren). React Flow wraps every edge in its own <svg> - so a
    // stylesheet hides edges on the live canvas and has NO effect on the
    // captured picture, which comes out with every wire still drawn.
    //
    // An inline style is an attribute, and cloneNode(true) copies attributes.
    const root = canvas();

    const restore = maskElements([sel('e1', 'edge')], root);

    const edge = root.querySelector<SVGElement>(sel('e1', 'edge'))!;
    expect(edge.getAttribute('style')).toContain('visibility');
    expect(document.querySelectorAll('style')).toHaveLength(0);

    // Proof against the real failure: the mask survives a native deep clone of
    // the svg, which is exactly what the capture library does.
    const clonedEdge = edge.closest('svg')!.cloneNode(true) as SVGElement;
    expect(
      clonedEdge.querySelector(sel('e1', 'edge'))!.getAttribute('style'),
    ).toContain('visibility: hidden');

    restore();
  });

  it('marks it important, so a stylesheet cannot win it back', () => {
    const root = canvas();

    const restore = maskElements([sel('n1', 'node')], root);

    expect(
      root.querySelector<HTMLElement>(sel('n1', 'node'))!.style.getPropertyPriority('visibility'),
    ).toBe('important');
    restore();
  });

  it('puts the element back exactly as it was', () => {
    // The mask is applied to the user's live canvas, so anything left behind
    // reads as the plugin having deleted their work. Compared as declarations
    // rather than as the raw attribute string, because touching the CSSOM
    // normalises the serialisation whether or not anything changed.
    const root = canvas();
    const node = root.querySelector<HTMLElement>(sel('n2', 'node'))!;

    maskElements([sel('n2', 'node')], root)();

    expect(node.style.getPropertyValue('visibility')).toBe('');
    expect(node.style.getPropertyValue('opacity')).toBe('0.5');
    expect(node.style.length).toBe(1);
  });

  it('restores a visibility the page had already set, rather than deleting it', () => {
    const root = canvas();
    const node = root.querySelector<HTMLElement>(sel('n1', 'node'))!;
    node.style.setProperty('visibility', 'collapse');

    maskElements([sel('n1', 'node')], root)();

    expect(node.style.getPropertyValue('visibility')).toBe('collapse');
  });

  it('masks several elements at once and restores all of them', () => {
    const root = canvas();

    const restore = maskElements([sel('n1', 'node'), sel('e1', 'edge'), sel('e2', 'edge')], root);
    const hiddenCount = [...root.querySelectorAll<HTMLElement | SVGElement>('*')]
      .filter((e) => e.style?.getPropertyValue('visibility') === 'hidden').length;
    restore();
    const afterCount = [...root.querySelectorAll<HTMLElement | SVGElement>('*')]
      .filter((e) => e.style?.getPropertyValue('visibility') === 'hidden').length;

    expect(hiddenCount).toBe(3);
    expect(afterCount).toBe(0);
  });

  it('ignores a selector that matches nothing, because a culled node is normal', () => {
    // The canvas only renders what is on screen, so a node the lesson knows
    // about may legitimately have no element right now.
    const root = canvas();

    expect(() => maskElements(['.react-flow__node[data-id="gone"]'], root)()).not.toThrow();
  });

  it('is safe to restore twice', () => {
    const root = canvas();
    const restore = maskElements([sel('n1', 'node')], root);

    restore();
    expect(() => restore()).not.toThrow();
  });
});
