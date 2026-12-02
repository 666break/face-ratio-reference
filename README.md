# Facial ratio reference data

A small, self-contained reference for five facial ratio readings and for the five-eye landmark ratio. It contains the measured ranges, the landmark definitions used to obtain them, and a dependency-free JavaScript calculator you can run in Node.

## What is inside

- `data/five-eye-measurements.csv` — inner-corner ratio measured on 22 images with one 68-point detector and one threshold.
- `data/five-ratio-reference.csv` — the five reported readings, their landmark definitions, common ranges and one sample image.
- `docs/landmarks.md` — the 68-point landmark indices used by each formula.
- `tools/face-ratios.js` — a pure function that computes the five readings from a 68-point array and a clicked hairline y value. Run `node tools/face-ratios.js` for a self-test on a synthetic point set.

## Method note

The 22-image check used one detector and one threshold for every image. The five-eye value is the distance between the inner eye corners (landmarks 39-42) divided by the mean of the two eye widths (36-39 and 42-45). The common ranges are widely repeated conventions, not clinical standards. The face length/width reading depends on the hairline midpoint the user clicks, because the 68-point model has no hairline landmark.

The live calculator and the full write-up are published at [FaceRatioHub](https://faceratiohub.com/five-eye-face-ratio-measurements).

## License

MIT. See `LICENSE`.
