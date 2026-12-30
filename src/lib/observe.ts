type Callback = (entry: IntersectionObserverEntry) => void;

interface Shared {
  observer: IntersectionObserver;
  callbacks: WeakMap<Element, Callback>;
}

const shared = new Map<string, Shared>();

/** One IntersectionObserver per set of options, shared by every element that uses them. */
export function observe(element: Element, options: IntersectionObserverInit, callback: Callback): () => void {
  const key = `${options.rootMargin ?? ''}|${String(options.threshold ?? 0)}`;
  let entry = shared.get(key);
  if (!entry) {
    const callbacks = new WeakMap<Element, Callback>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) callbacks.get(e.target)?.(e);
    }, options);
    entry = { observer, callbacks };
    shared.set(key, entry);
  }
  const { observer, callbacks } = entry;
  callbacks.set(element, callback);
  observer.observe(element);
  return () => {
    observer.unobserve(element);
    callbacks.delete(element);
  };
}

/** Calls back the first time the element intersects, then stops watching it. */
export function onceInView(element: Element, options: IntersectionObserverInit, callback: () => void) {
  const stop = observe(element, options, (entry) => {
    if (!entry.isIntersecting) return;
    stop();
    callback();
  });
  return stop;
}
