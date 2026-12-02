'use strict';

// Five facial ratio readings from a 68-point landmark array and a user-clicked hairline y.
// Landmark index order follows common 68-point detectors (0-based).

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function meanY(points, from, to) {
  var sum = 0;
  for (var i = from; i <= to; i++) sum += points[i].y;
  return sum / (to - from + 1);
}

var RANGES = {
  faceRatio: [1.15, 1.40],
  midLower: [0.90, 1.10],
  nose: [0.18, 0.22],
  mouth: [0.27, 0.33],
  eyeDist: [0.18, 0.22]
};

function compute(points, hairlineY) {
  if (!Array.isArray(points) || points.length < 68) {
    throw new Error('Expected at least 68 landmark points');
  }
  if (typeof hairlineY !== 'number' || !isFinite(hairlineY)) {
    throw new Error('Expected a finite hairline y value');
  }
  var topY = hairlineY;
  var chinY = points[8].y;
  var faceH = chinY - topY;
  var contourX = [];
  for (var i = 0; i <= 16; i++) contourX.push(points[i].x);
  var faceW = Math.max.apply(null, contourX) - Math.min.apply(null, contourX);

  var browY = meanY(points, 17, 26);
  var noseBaseY = meanY(points, 31, 35);
  var upper = browY - topY;
  var middle = noseBaseY - browY;
  var lower = chinY - noseBaseY;

  var eyeW = (dist(points[36], points[39]) + dist(points[42], points[45])) / 2;
  var innerEyeDist = dist(points[39], points[42]);

  return {
    faceRatio: faceH / faceW,
    thirds: [upper / faceH * 100, middle / faceH * 100, lower / faceH * 100],
    midLower: middle / lower,
    nose: dist(points[31], points[35]) / faceW,
    mouth: dist(points[48], points[54]) / faceW,
    eyeDist: innerEyeDist / faceW,
    fiveEye: innerEyeDist / eyeW
  };
}

function check(value, key) {
  var r = RANGES[key];
  return value >= r[0] && value <= r[1] ? 'In the common range' : 'Outside the common range';
}

// Self-test on a synthetic point set. These coordinates are a test fixture,
// not measured data; they only verify that the formulas run as written.
function selfTest() {
  var pts = [];
  for (var i = 0; i < 68; i++) pts.push({ x: 50, y: 100 });
  for (var c = 0; c <= 16; c++) pts[c] = { x: c * 6.25, y: 100 };
  pts[8] = { x: 50, y: 200 };
  for (var b = 17; b <= 26; b++) pts[b] = { x: 50, y: 100 };
  for (var n = 31; n <= 35; n++) pts[n] = { x: 50, y: 140 };
  pts[31] = { x: 45, y: 140 };
  pts[35] = { x: 55, y: 140 };
  pts[36] = { x: 30, y: 90 };
  pts[39] = { x: 45, y: 90 };
  pts[42] = { x: 55, y: 90 };
  pts[45] = { x: 70, y: 90 };
  pts[48] = { x: 40, y: 170 };
  pts[54] = { x: 60, y: 170 };
  var r = compute(pts, 50);
  var expected = { faceRatio: 1.5, midLower: 40 / 60, nose: 0.1, mouth: 0.2, eyeDist: 0.1, fiveEye: 10 / 15 };
  Object.keys(expected).forEach(function (key) {
    if (Math.abs(r[key] - expected[key]) > 1e-9) {
      throw new Error('Self-test failed for ' + key + ': ' + r[key] + ' vs ' + expected[key]);
    }
  });
  console.log('Self-test passed. Synthetic readings:', JSON.stringify(r));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { compute: compute, check: check, RANGES: RANGES };
}
if (require.main === module) selfTest();
