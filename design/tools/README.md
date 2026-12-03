# Tracing the brand marks

The design system ships the marks as raster boards only. These vectors were traced from
`design/sources/design-system-v2.1-board.png` (the v2.1 board Martin supplied), as the
SF-B3-02 spec asks ("a clean vector master should be traced/constructed from that reference").

Setup: `brew install potrace`, a Python venv with `pillow numpy`.

```sh
# B3-02 Chromatic Flow (main mark)
python design/tools/trace.py design/sources/design-system-v2.1-board.png 192,150,362,282 \
  design/b3-02-chromatic-flow.traced.svg m1=#A6B487 m2=#528C56 m3=#085432 --scale 8 --open 4 --min 0.5

# SF-B3-02 Isometric Factory
python design/tools/trace.py design/sources/design-system-v2.1-board.png 205,812,306,934 \
  design/sf-b3-02-factory.traced.svg forest=#044F31 pine=#437E50 top=#E4E8CD side=#90AC7B front=#ADC197 \
  --scale 10 --open 0 --min 0.08 --blur 3 --mode 21 --close 12 --trim 9
```

Status: B3-02 is clean. The Factory trace is a faithful draft (the source is about 100 px wide and
rendered with gradients, so faces are flattened to five colours and the window edges are slightly soft).
A designer should redraw it from a high-resolution original before print use.
