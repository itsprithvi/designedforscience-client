# Phase D kit additions (read the entity source files for full props)

Every factory takes a last `o: Partial<Entity>` override arg. Text uses label() so `$…$` works and "?" shows in the unknown tone. Angles in degrees, anticlockwise. Numeric props tween.

## math-2d: linear algebra & counting (packages/kits/math-2d/src/entities/)

- `vector(frame, [x0,y0], [x1,y1], o)` — graph units on a Frame. tone, width (3), dashed, ghost (faint+dashed), label + labelSide 'left'|'right' (from tail to tip) + labelAt 0–1; `components: true` dashed legs across-then-up, `componentLabels: ['$3$','$4$']`. Zero length draws a dot.
- `matrix(x, y, rows: string[][], o)` — (x,y) = centre of entry grid; cellW 56, cellH 44, size 20; bracket 'square'|'round'; highlight [r,c][], rowHighlight, colHighlight (fill tone); colTones ['error','result'] boxes columns; rowLabels (left), colLabels (above), name ('$A =$' far left). Helper `matrixCell(e,r,c)`.
- `matrixGrid(frame, a, b, c, d, o)` — matrix [[a,b],[c,d]]: i→(a,c), j→(b,d). range (10), step (1), tone (blue), original (faint untransformed grid), basis (default true: thick i error / j result arrows, iLabel/jLabel), square (fill opacity of unit square image), squareTone. Clipped to frame mathematically; det 0 safe. Helpers matrixGridLines, clipInfiniteLine. Shapes riding the grid: multiply your polygon points by the matrix yourself.
- `orientationArrow(cx, cy, r, a0, a1, o)` — scene units; result tone when a1>a0, error when a1<a0; label, width. Helper `orientationAngles(a,b,c,d)` → {a0,a1} (anticlockwise iff det>0; assumes equal axis scales).
- `slots(x, y, values, o)` — top-left of first box; w 70, h 70, gap 44, size 26; values numbers | '?' | ''; captions below; tones per slot; sep (default "×"), seps[i] after slot i ('|' = dashed split marker); result after last box e.g. '$= 60$'. Helper slotCentre(e,i).
- `podium(x, y, o)` — floor centre under gold; stepW 110, stepH 130 (silver 70%, bronze 50%); names[0..2] by place (may be '?'). Helper podiumTop(e, place).
- `card(x, y, label, o)` — centred; w 90, h 56; tone, crossed, size; flip 0→1 (squashes at 0.5 then shows `back`, backTone). No merging.
- `tileRow(x, y, labels, o)` — top-left; w 70, h 50, gap 0; tone, size; struck: number[], strike 0–1 animates the strike; faded: number[]. Offset row = x + w.
- `pathLattice(x, y, n, o)` — top node; rows 0..n (≤14); dx 60, dy 52; values default Pascal; valueRows blanks rows below to dots; edges down-left red, down-right blue; highlight [row,k] + parents: true; paths: [row,k] draws all paths (row ≤10). Helpers pascal(n), latticePaths(row,k).
- `gear(x, y, r, teeth, o)` — tone (blue), label; spin with placement `turn` + `origin: [x,y]`; meshing: turn2 = −turn1·t1/t2.
- No `projection` entity: build from vector + segment (dashed drop) + polygon/angle right-angle mark + a thick segment as the shadow.

## iso-3d: 3D vectors, lines, planes (packages/kits/iso-3d/src/entities/)

AXES: the new entities use the storyboard frame **x lower-left, y lower-right, z up** (right-handed). The older solids (isoBox, isoPrism, round solids) use `iso` where first coord goes down-right and second down-left: `isoBox(f, w, d, h)` puts w along new-frame y and d along new-frame x (storyboard's 2×3×6 walk-box = isoBox(f, 3, 2, 6)). Isometric blind spot: (1,1,1)-type directions collapse to a point; (3,3,3) draws on O — nudge labels.
Helpers from iso.ts: isoXYZ(f,[x,y,z]), V3, v3(n), clipLine(p,d,lo,hi) → [t0,t1]|null, clipPolygon(pts,lo,hi).

- `isoAxes(f, x, y = x, z = x, o)` — axis lengths with arrows/names; ticks (true), numbers (false), grid: n (floor 0..n), negative: n (dashed stubs), names, tones, origin ('O').
- `isoVector(f, from, to, o)` — tone, width 3, dashed, label + labelAt 'tip'|'mid' + nudge [dx,dy]; legs (dashed x→y→z path) + legTones; drop (to floor + floor dot).
- `isoPolygon(f, corners: V3[], o)` — tone (blue), fillOpacity 0.3 (not `alpha`, which is the engine's whole-entity fade), outline, dashed, label at centroid + nudge; lo/hi V3 clip box.
- `isoLine(f, p, d, lo, hi, o)` — p + t·d clipped to box; tone, width 2.5, dashed, arrow, label (far end); t: marker + markerLabel, markerTone, nudge; fadeNegative; drop.
- `isoDot(f, at, o)` — r 7, tone given, label, labelPos above|below|left|right, nudge, faded, drop, legs.
- `handRule(x, y, o)` — 2D scene point; curl from `from` ('a') to `to` ('b'), thumb up; flip: true reverses & thumb down; label default "from × to"; tone; size 80.

## math-2d: charts, stats, calculus (packages/kits/math-2d/src/entities/)

- `chart(x, y, w, h, categories, series, o)` extended: dashed: number[] (dashed outline, no fill), marks: string[] (bold text above a category, '' none), highlight: number[] (thick outline, others fade), min (axis start; zig-zag break when ≠ 0), ticks (step, numbers + gridlines), yLabel, gap (default 0.3; 0 touching), catTones: Tone[]. No "stack bars into one column" mode.
- `histogram(frame, edges, heights, o)` — touching, variable widths; pair with axes(frame). tone, areaLabels, ghost: number[] (+ ghostTone), highlight. Helper histogramBars. No y-axis switching: change axes ylabel.
- `dotPlot(frame, values, o)` — frame x-scale, baseline `base ?? y+h`; r 8, tone, tones[] per index, unstack (row i = value index i; sort first), mean (dashed line) + meanLabel. Helper dotPositions(e). Pair with numberLine({x: f.x, width: f.w, min: f.xmin, max: f.xmax}) a little below the baseline.
- `boxPlot(frame, [min,q1,med,q3,max], o)` — box fills y..y+h of the frame given (use {...f, y: 300, h: 50}); stage 1|2|3 tweens; outliers (crosses), labels, tone, highlight (quarters 0–3).
- `riemann(frame, a, b, heights, o)` — n equal rectangles, negatives below in error tone; excess: number[] hatched band above heights (lower/upper: heights = lower, excess = upper − lower). Fast to n = 1000. Helper riemannHeights(fn, a, b, n, 'left'|'right'|'mid').
- `slopeField(frame, cols, rows, slopes, o)` — points at cell centres; slopes[j*cols+i], row 0 at bottom; len; NaN skipped; highlightRow, highlightCol, highlight[]. Helpers slopesOf(frame, cols, rows, (x,y)=>…), slopeFieldPoints. No arrowheads. Particles/Euler paths: use plot/segment/dot.
- `fulcrum(values, at, o)` — defaults x 100, y 300, w 600, min 0, max 10, step 1; level, r 9, tone, labelEvery, pivotLabel. Tilts, 0 at mean. Helper fulcrumTilt(e).
- `galton(x, y, w, h, rows, o)` — counts: number[] (balls, bars when tall; max), path 'LRRL' (may be shorter → ball mid-fall), routes (Pascal numbers on pegs/bins), tone. Helper galtonLayout(e). Precompute counts in the lesson with a small seeded RNG.
- `venn` extended: rect {w,h,label?} (universal set), shade: ('left'|'both'|'right'|'outside')[], shadeTone, outside: string[], outsideAt [x,y], dim.
- `counter` new styles: person, shirt, trousers, shoe, cup, mango, banana, orange, grapes, pin, suitcase, lamp, drone, samosa (default tones; tone overrides).
