/**
 * Hide elements on the live canvas, in a way that survives being photographed.
 *
 * The obvious implementation is a stylesheet, and it silently does not work.
 * html-to-image's cloner treats an `<svg>` element as a leaf: it deep-clones
 * it natively and returns without recursing, so nothing inside an svg ever has
 * computed styles copied onto it, and its `filter` callback is never even
 * asked about those descendants (`clone-node.js`, `cloneChildren`).
 *
 * React Flow wraps every edge in its own `<svg>`. So a document stylesheet
 * hides edges on screen and has NO effect on the captured image: the nodes,
 * which are plain HTML, mask correctly, and every wire is still drawn. Measured
 * in a live editor — with a stylesheet, the cloned edge group's `style`
 * attribute is `null`; with an inline style it reads
 * `visibility: hidden !important`.
 *
 * An inline style is an attribute, and `cloneNode(true)` copies attributes.
 */

export type RestoreMask = () => void;

interface Remembered {
  element: HTMLElement | SVGElement;
  value: string;
  priority: string;
}

/**
 * @param selectors CSS selectors for the elements to hide
 * @param root      where to look; defaults to the document
 * @returns a function that puts every element back exactly as it was
 */
export function maskElements(
  selectors: readonly string[],
  root: ParentNode = document,
): RestoreMask {
  const remembered: Remembered[] = [];

  for (const selector of selectors) {
    // The canvas only renders what is on screen, so a node a lesson knows
    // about may legitimately have no element right now.
    for (const element of root.querySelectorAll<HTMLElement | SVGElement>(selector)) {
      if (!element.style) continue;
      remembered.push({
        element,
        value: element.style.getPropertyValue('visibility'),
        priority: element.style.getPropertyPriority('visibility'),
      });
      // `visibility`, not `display`: the element keeps its box, so nothing
      // moves and a frame measured before the mask stays correct. On an svg
      // group it is inherited by every path inside. `important` so a page
      // stylesheet cannot win it back.
      element.style.setProperty('visibility', 'hidden', 'important');
    }
  }

  let restored = false;
  return () => {
    // Callers restore in a `finally` and may also restore explicitly; doing it
    // twice must not overwrite a value the page has legitimately set since.
    if (restored) return;
    restored = true;
    for (const { element, value, priority } of remembered) {
      if (value) element.style.setProperty('visibility', value, priority);
      else element.style.removeProperty('visibility');
    }
  };
}
