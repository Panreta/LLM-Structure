---
title: "Concave up versus concave down"
topic: "Analysis tricks"
order: 45
type: image
file: "assets/tips/045.jpg"
note: "Simple diagram of a curve that is concave up left of an inflection point and concave down right of it."
---

A curve can bend two ways.

- **Concave up**: the curve bends upward, like a cup. The slope is increasing, so $$f''(x)>0$$.
- **Concave down**: the curve bends downward, like a cap. The slope is decreasing, so $$f''(x)<0$$.

The point where the bending changes from one to the other is an **inflection point**; there $$f''$$ changes sign.

The original picture is a generic curve: it starts at a point, dips to a minimum, rises through an inflection point, reaches a maximum and falls again. Left of the inflection point it is marked "concave up", right of it "concave down". The redrawing below uses $$y=3x-x^3$$, whose inflection point is at $$x=0$$ since $$y''=-6x$$.

<figure class="tip-fig">
<svg viewBox="0 0 480 200" role="img" aria-label="Curve y = 3x − x³, concave up left of the inflection point at x = 0 and concave down to the right">
<polyline class="acc" points="40.0,99.2 44.0,103.5 48.0,107.5 52.0,111.2 56.0,114.6 60.0,117.7 64.0,120.5 68.0,123.0 72.0,125.3 76.0,127.3 80.0,129.0 84.0,130.5 88.0,131.7 92.0,132.7 96.0,133.5 100.0,134.1 104.0,134.4 108.0,134.5 112.0,134.5 116.0,134.2 120.0,133.8 124.0,133.1 128.0,132.3 132.0,131.3 136.0,130.2 140.0,128.9 144.0,127.5 148.0,125.9 152.0,124.2 156.0,122.4 160.0,120.5 164.0,118.4 168.0,116.3 172.0,114.0 176.0,111.7 180.0,109.2 184.0,106.7 188.0,104.2 192.0,101.6 196.0,98.9 200.0,96.1 204.0,93.4 208.0,90.6 212.0,87.7 216.0,84.9 220.0,82.0 224.0,79.2 228.0,76.3 232.0,73.5 236.0,70.6 240.0,67.8 244.0,65.0 248.0,62.3 252.0,59.6 256.0,56.9 260.0,54.3 264.0,51.8 268.0,49.4 272.0,47.0 276.0,44.7 280.0,42.5 284.0,40.4 288.0,38.4 292.0,36.5 296.0,34.8 300.0,33.2 304.0,31.7 308.0,30.3 312.0,29.1 316.0,28.1 320.0,27.2 324.0,26.5 328.0,26.0 332.0,25.6 336.0,25.5 340.0,25.5 344.0,25.8 348.0,26.2 352.0,26.9 356.0,27.8 360.0,28.9 364.0,30.3 368.0,32.0 372.0,33.8 376.0,36.0 380.0,38.4 384.0,41.1 388.0,44.1 392.0,47.3 396.0,50.9 400.0,54.7 404.0,58.9 408.0,63.4 412.0,68.2 416.0,73.4 420.0,78.9 424.0,84.7 428.0,90.9 432.0,97.4 436.0,104.3 440.0,111.6" fill="none" stroke-width="3"/>
<circle cx="40" cy="99.2" r="5" fill="currentColor"/>
<circle class="warm" cx="222.9" cy="80" r="6" fill="none" stroke-width="3"/>
<text class="warm" x="232" y="100" font-size="14">inflection point</text>
<text class="acc" x="300" y="16" font-size="14">y = 3x − x³</text>
<g stroke="currentColor" stroke-width="1.2" fill="none">
<line x1="40" y1="110" x2="40" y2="166"/>
<line x1="222.9" y1="92" x2="222.9" y2="166"/>
<line x1="46" y1="158" x2="217" y2="158"/>
<polyline points="54,153 46,158 54,163"/>
<polyline points="209,153 217,158 209,163"/>
<line x1="229" y1="158" x2="445" y2="158"/>
<polyline points="237,153 229,158 237,163"/>
</g>
<text x="131" y="186" font-size="15" fill="currentColor" text-anchor="middle">concave up</text>
<text x="335" y="186" font-size="15" fill="currentColor" text-anchor="middle">concave down</text>
</svg>
<figcaption>Left of the inflection point the curve bends up (y″ &gt; 0); right of it the curve bends down (y″ &lt; 0).</figcaption>
</figure>
