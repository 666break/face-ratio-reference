# Landmark indices

The formulas in `tools/face-ratios.js` use 68-point landmarks in the order produced by common 68-point detectors (0-based indexing).

| Index or range | Meaning in these formulas |
|---|---|
| 0-16 | Face contour. Used for face width as the horizontal span of points 0 through 16. |
| 8 | Chin. Used as the lower end of face length and of the lower third. |
| 17-26 | Brow line. Used as the mean y of the brow. |
| 31-35 | Nose base. Used as the mean y of the nose base and for nose width (31 to 35). |
| 36-39 | Left eye outline. Eye width is the distance 36 to 39. |
| 39 | Inner corner of the left eye. |
| 42 | Inner corner of the right eye. |
| 42-45 | Right eye outline. Eye width is the distance 42 to 45. |
| 48 and 54 | Mouth corners. Mouth width is the distance 48 to 54. |

The 68-point model has no hairline landmark. Face length starts at the hairline midpoint clicked by the user on the preview; a higher click gives a larger face length/width reading and a lower click gives a smaller one. The other four readings do not use that click.

The five-eye ratio is not one of the five reported readings. It is the distance 39-42 divided by the mean of the two eye widths. On the 22 images in `data/five-eye-measurements.csv`, it ran from 1.2306 to 1.6378 and no image came near 1.0.
