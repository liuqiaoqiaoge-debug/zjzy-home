/* Lightweight self-contained ISO/IEC 18004 QR Code encoder (Byte mode, ECC Level M, Versions 1-10) */
(function (global) {
  'use strict';

  var GF_EXP = new Uint8Array(512);
  var GF_LOG = new Uint8Array(256);
  (function initGF() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) {
      GF_EXP[j] = GF_EXP[j - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGenerator(degree) {
    var poly = [1];
    for (var i = 0; i < degree; i++) {
      var next = new Array(poly.length + 1).fill(0);
      var factor = GF_EXP[i];
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsCompute(data, ecCount) {
    var gen = rsGenerator(ecCount);
    var res = new Uint8Array(ecCount);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ res[0];
      res.copyWithin(0, 1);
      res[ecCount - 1] = 0;
      if (factor !== 0) {
        for (var j = 0; j < ecCount; j++) {
          res[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return res;
  }

  // ECC Level M specs for Versions 1..10: [ecPerBlock, [[numBlocks, dataCodewords], ...], alignmentPositions]
  var SPECS = [
    null,
    [10, [[1, 16]], []],
    [16, [[1, 28]], [6, 18]],
    [26, [[1, 44]], [6, 22]],
    [18, [[2, 32]], [6, 26]],
    [24, [[2, 43]], [6, 30]],
    [16, [[4, 27]], [6, 34]],
    [18, [[4, 31]], [6, 22, 38]],
    [22, [[2, 38], [2, 39]], [6, 24, 42]],
    [22, [[3, 36], [2, 37]], [6, 26, 46]],
    [26, [[4, 43], [1, 44]], [6, 28, 50]]
  ];

  function totalDataCodewords(version) {
    var groups = SPECS[version][1];
    var sum = 0;
    for (var i = 0; i < groups.length; i++) {
      sum += groups[i][0] * groups[i][1];
    }
    return sum;
  }

  function formatBits(mask) {
    // ECC M = 00
    var data = (0 << 3) | mask;
    var rem = data;
    for (var i = 0; i < 10; i++) {
      rem = (rem << 1) ^ (((rem >> 9) & 1) * 0x537);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function versionBits(version) {
    var rem = version;
    for (var i = 0; i < 12; i++) {
      rem = (rem << 1) ^ (((rem >> 11) & 1) * 0x1f25);
    }
    return (version << 12) | rem;
  }

  function encode(text) {
    var bytes = new TextEncoder().encode(text);
    var version = 0;
    for (var v = 1; v <= 10; v++) {
      var capBytes = totalDataCodewords(v);
      var headerBits = 4 + (v <= 9 ? 8 : 16);
      if (Math.ceil((headerBits + bytes.length * 8) / 8) <= capBytes) {
        version = v;
        break;
      }
    }
    if (!version) {
      throw new Error('内容过长，请精简至 200 字节以内');
    }

    var totalData = totalDataCodewords(version);
    var bits = [];
    function pushBits(val, len) {
      for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    }

    // Byte mode indicator 0100
    pushBits(0b0100, 4);
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (var b = 0; b < bytes.length; b++) pushBits(bytes[b], 8);

    var maxBits = totalData * 8;
    var term = Math.min(4, maxBits - bits.length);
    for (var t = 0; t < term; t++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    var codewords = new Uint8Array(totalData);
    var idx = 0;
    for (var k = 0; k < bits.length; k += 8) {
      var val = 0;
      for (var m = 0; m < 8; m++) val = (val << 1) | bits[k + m];
      codewords[idx++] = val;
    }
    var padToggle = true;
    while (idx < totalData) {
      codewords[idx++] = padToggle ? 0xec : 0x11;
      padToggle = !padToggle;
    }

    // Split into RS blocks & interleave
    var ecCount = SPECS[version][0];
    var groups = SPECS[version][1];
    var dataBlocks = [];
    var ecBlocks = [];
    var offset = 0;
    var maxDataLen = 0;
    for (var g = 0; g < groups.length; g++) {
      var numB = groups[g][0];
      var dLen = groups[g][1];
      if (dLen > maxDataLen) maxDataLen = dLen;
      for (var nb = 0; nb < numB; nb++) {
        var blk = codewords.slice(offset, offset + dLen);
        offset += dLen;
        dataBlocks.push(blk);
        ecBlocks.push(rsCompute(blk, ecCount));
      }
    }

    var finalBytes = [];
    for (var c = 0; c < maxDataLen; c++) {
      for (var db = 0; db < dataBlocks.length; db++) {
        if (c < dataBlocks[db].length) finalBytes.push(dataBlocks[db][c]);
      }
    }
    for (var e = 0; e < ecCount; e++) {
      for (var eb = 0; eb < ecBlocks.length; eb++) {
        finalBytes.push(ecBlocks[eb][e]);
      }
    }

    var size = version * 4 + 17;
    var modules = Array.from({ length: size }, function () { return new Uint8Array(size); });
    var isFunc = Array.from({ length: size }, function () { return new Uint8Array(size); });

    function setFunc(r, c, dark) {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      modules[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    }

    function drawFinder(r0, c0) {
      for (var dr = -1; dr <= 7; dr++) {
        for (var dc = -1; dc <= 7; dc++) {
          var r = r0 + dr;
          var c = c0 + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          var dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
          setFunc(r, c, dist !== 2 && dist !== 4);
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (var i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Alignment patterns
    var align = SPECS[version][2];
    for (var ai = 0; ai < align.length; ai++) {
      for (var aj = 0; aj < align.length; aj++) {
        if ((ai === 0 && aj === 0) || (ai === 0 && aj === align.length - 1) || (ai === align.length - 1 && aj === 0)) {
          continue;
        }
        var ar = align[ai];
        var ac = align[aj];
        for (var dr = -2; dr <= 2; dr++) {
          for (var dc = -2; dc <= 2; dc++) {
            setFunc(ar + dr, ac + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
          }
        }
      }
    }

    // Reserve format areas + dark module
    for (var fi = 0; fi <= 8; fi++) {
      if (fi !== 6) {
        setFunc(8, fi, false);
        setFunc(fi, 8, false);
      }
    }
    for (var fj = 0; fj < 8; fj++) {
      setFunc(8, size - 1 - fj, false);
    }
    for (var fk = 0; fk < 7; fk++) {
      setFunc(size - 1 - fk, 8, false);
    }
    setFunc(size - 8, 8, true);

    // Version info for >= 7
    if (version >= 7) {
      var vBits = versionBits(version);
      for (var vi = 0; vi < 18; vi++) {
        var dark = ((vBits >>> vi) & 1) === 1;
        var a = size - 11 + (vi % 3);
        var bPos = Math.floor(vi / 3);
        setFunc(bPos, a, dark);
        setFunc(a, bPos, dark);
      }
    }

    // Place data bits in zigzag
    var bitIdx = 0;
    var totalBits = finalBytes.length * 8;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) {
        var upward = ((right + 1) & 2) === 0;
        var row = upward ? size - 1 - vert : vert;
        for (var colOff = 0; colOff < 2; colOff++) {
          var col = right - colOff;
          if (!isFunc[row][col]) {
            var bit = 0;
            if (bitIdx < totalBits) {
              bit = (finalBytes[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
              bitIdx++;
            }
            modules[row][col] = bit;
          }
        }
      }
    }

    function applyMask(grid, mask) {
      var out = grid.map(function (row) { return row.slice(); });
      for (var r = 0; r < size; r++) {
        for (var c = 0; c < size; c++) {
          if (isFunc[r][c]) continue;
          var inv = false;
          switch (mask) {
            case 0: inv = (r + c) % 2 === 0; break;
            case 1: inv = r % 2 === 0; break;
            case 2: inv = c % 3 === 0; break;
            case 3: inv = (r + c) % 3 === 0; break;
            case 4: inv = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; break;
            case 5: inv = ((r * c) % 2 + (r * c) % 3) === 0; break;
            case 6: inv = (((r * c) % 2 + (r * c) % 3) % 2) === 0; break;
            case 7: inv = (((r + c) % 2 + (r * c) % 3) % 2) === 0; break;
          }
          if (inv) out[r][c] ^= 1;
        }
      }
      var fBits = formatBits(mask);
      for (var i = 0; i <= 5; i++) out[8][i] = (fBits >>> (14 - i)) & 1;
      out[8][7] = (fBits >>> 8) & 1;
      out[8][8] = (fBits >>> 7) & 1;
      out[7][8] = (fBits >>> 6) & 1;
      for (var j = 9; j < 15; j++) out[14 - j][8] = (fBits >>> (14 - j)) & 1;
      for (var k = 0; k < 8; k++) out[8][size - 1 - k] = (fBits >>> k) & 1;
      for (var m = 8; m < 15; m++) out[size - 15 + m][8] = (fBits >>> m) & 1;
      out[size - 8][8] = 1;
      return out;
    }

    function score(grid) {
      var pen = 0;
      for (var r = 0; r < size; r++) {
        var runColor = grid[r][0], runLen = 1;
        for (var c = 1; c < size; c++) {
          if (grid[r][c] === runColor) {
            runLen++;
            if (runLen === 5) pen += 3;
            else if (runLen > 5) pen += 1;
          } else {
            runColor = grid[r][c];
            runLen = 1;
          }
        }
      }
      for (var c2 = 0; c2 < size; c2++) {
        var runC = grid[0][c2], runL = 1;
        for (var r2 = 1; r2 < size; r2++) {
          if (grid[r2][c2] === runC) {
            runL++;
            if (runL === 5) pen += 3;
            else if (runL > 5) pen += 1;
          } else {
            runC = grid[r2][c2];
            runL = 1;
          }
        }
      }
      var dark = 0;
      for (var r3 = 0; r3 < size; r3++) {
        for (var c3 = 0; c3 < size; c3++) {
          if (grid[r3][c3]) dark++;
          if (r3 < size - 1 && c3 < size - 1) {
            var v0 = grid[r3][c3];
            if (v0 === grid[r3][c3 + 1] && v0 === grid[r3 + 1][c3] && v0 === grid[r3 + 1][c3 + 1]) {
              pen += 3;
            }
          }
        }
      }
      var ratio = Math.abs(Math.round((dark * 100) / (size * size)) - 50);
      pen += Math.floor(ratio / 5) * 10;
      return pen;
    }

    var bestGrid = null;
    var bestScore = Infinity;
    for (var mask = 0; mask < 8; mask++) {
      var cand = applyMask(modules, mask);
      var sc = score(cand);
      if (sc < bestScore) {
        bestScore = sc;
        bestGrid = cand;
      }
    }
    return { size: size, modules: bestGrid, version: version };
  }

  function renderToCanvas(canvas, text, options) {
    var opts = options || {};
    var pxSize = Number(opts.size) || 420;
    var fg = opts.fg || '#171C18';
    var bg = opts.bg || '#FFFFFF';
    var qr = encode(text);
    var quiet = 4;
    var count = qr.size + quiet * 2;
    canvas.width = pxSize;
    canvas.height = pxSize;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, pxSize, pxSize);

    var cell = pxSize / count;
    ctx.fillStyle = fg;
    for (var r = 0; r < qr.size; r++) {
      for (var c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          var x = Math.floor((c + quiet) * cell);
          var y = Math.floor((r + quiet) * cell);
          var w = Math.ceil((c + quiet + 1) * cell) - x;
          var h = Math.ceil((r + quiet + 1) * cell) - y;
          ctx.fillRect(x, y, w, h);
        }
      }
    }
    return qr;
  }

  global.ZizaiQR = { encode: encode, renderToCanvas: renderToCanvas };
})(window);
