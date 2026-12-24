---
title: How the X-ray lens works
summary: Press X anywhere on this site and you can see the code it's made of. Here is what happens when you do.
sample: true
---

The page has a second layer. It sits on top of the one you're reading, it covers the whole window, and it holds nothing but the site's own source code. Most of the time it isn't there at all. Press X and it arrives with a round hole's worth of it showing, right where your cursor is.

Everything that feels like a lens comes from that one trick. Nothing gets magnified, and the page underneath never changes.

## The lens is a clip path

CSS can cut any element down to a shape. The code layer is cut down to a circle, and the circle's center is wherever the mouse was last seen:

```js
const clip = `circle(${LENS_RADIUS}px at ${x}px ${y}px)`;
overlay.style.clipPath = clip;
```

The radius is 140 pixels, so the lens is 280 across. The layer also ignores the pointer completely, which means that links under the lens still work.

## The code is the real code

It would be easy to paste in something that looks like source. Instead, the first press goes and finds the scripts that the page loaded, fetches them again as text, strips the comments and the spare whitespace, and colors what's left.

The coloring is a short list of ten patterns: strings, keywords, numbers, brackets and so on. That's a long way from a real parser, and through a moving porthole nobody can tell. The result is kept, so every press after the first one is instant.

## Two scrollbars, one page

The code is much longer than the page. If both moved at the same speed, you'd only ever see the opening lines. So the code layer follows how far down the page you are, not how many pixels you've moved:

```js
const fraction = Math.min(window.scrollY / maxPage, 1);
inner.style.transform = `translateY(${-(fraction * maxCode)}px)`;
```

Halfway down the page is halfway through the code. At the bottom, you're looking at the last line of it.

## Staying out of the way

A single-letter shortcut can be a nuisance, so this one is careful. It does nothing while you're typing in a field, and it ignores X when Ctrl, Alt or Command is held, which keeps cut working the way it always has. Press X again and the second layer is gone.
