/* =========================================================================
   NotchSpot · Generador de código QR autónomo (ISO/IEC 18004, nivel M)
   Sin dependencias externas ni peticiones de red. Devuelve SVG limpio.
   Soporta versiones 1 a 10 en modo byte (hasta 213 bytes UTF-8).
   ========================================================================= */
(function (global) {
  "use strict";

  /* Capacidades totales de palabras de datos y bloques EC (Nivel M, v1..v10) */
  /* [version, totalCodewords, ecPerBlock, numBlocksGroup1, dataPerBlockG1, numBlocksGroup2, dataPerBlockG2, alignmentCoords] */
  var VERSIONS = [
    null,
    [1,  26,  10, 1, 16, 0,  0, []],
    [2,  44,  16, 1, 28, 0,  0, [6, 18]],
    [3,  70,  26, 1, 44, 0,  0, [6, 22]],
    [4,  100, 18, 2, 32, 0,  0, [6, 26]],
    [5,  134, 24, 2, 43, 0,  0, [6, 30]],
    [6,  172, 16, 4, 27, 0,  0, [6, 34]],
    [7,  196, 18, 4, 31, 0,  0, [6, 22, 38]],
    [8,  242, 22, 2, 38, 2, 39, [6, 24, 42]],
    [9,  292, 22, 3, 36, 2, 37, [6, 26, 46]],
    [10, 346, 26, 4, 43, 1, 44, [6, 28, 50]]
  ];

  /* Tablas GF(256) con polinomio primitivo 0x11d */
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

  function rsGenerator(deg) {
    var poly = [1];
    for (var i = 0; i < deg; i++) {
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

  function rsRemainder(data, ecLen) {
    var gen = rsGenerator(ecLen);
    var res = new Uint8Array(ecLen);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ res[0];
      for (var j = 0; j < ecLen - 1; j++) {
        res[j] = res[j + 1] ^ gfMul(gen[j + 1], factor);
      }
      res[ecLen - 1] = gfMul(gen[ecLen], factor);
    }
    return res;
  }

  function utf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return Array.prototype.slice.call(new TextEncoder().encode(str));
    }
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 128) out.push(c);
      else if (c < 2048) out.push((c >> 6) | 192, (c & 63) | 128);
      else out.push((c >> 12) | 224, ((c >> 6) & 63) | 128, (c & 63) | 128);
    }
    return out;
  }

  function pickVersion(byteLen) {
    for (var v = 1; v < VERSIONS.length; v++) {
      var info = VERSIONS[v];
      var dataCap = info[3] * info[4] + info[5] * info[6];
      var countBits = v <= 9 ? 8 : 16;
      var neededBytes = Math.ceil((4 + countBits + byteLen * 8) / 8);
      if (neededBytes <= dataCap) return info;
    }
    return null;
  }

  function encodeData(bytes, info) {
    var v = info[0];
    var dataCap = info[3] * info[4] + info[5] * info[6];
    var bits = [];

    function pushBits(val, len) {
      for (var i = len - 1; i >= 0; i--) {
        bits.push((val >>> i) & 1);
      }
    }

    pushBits(0x4, 4); /* Modo byte */
    pushBits(bytes.length, v <= 9 ? 8 : 16);
    for (var i = 0; i < bytes.length; i++) {
      pushBits(bytes[i], 8);
    }

    /* Terminador (hasta 4 bits cero) */
    var maxBits = dataCap * 8;
    for (var t = 0; t < 4 && bits.length < maxBits; t++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    var codewords = [];
    for (var b = 0; b < bits.length; b += 8) {
      var val = 0;
      for (var k = 0; k < 8; k++) val = (val << 1) | bits[b + k];
      codewords.push(val);
    }

    var pad = [0xec, 0x11];
    var p = 0;
    while (codewords.length < dataCap) {
      codewords.push(pad[p]);
      p ^= 1;
    }

    /* Separar en bloques e intercalar datos + EC */
    var ecLen = info[2];
    var blocks = [];
    var ecs = [];
    var offset = 0;

    for (var g1 = 0; g1 < info[3]; g1++) {
      var slice1 = codewords.slice(offset, offset + info[4]);
      offset += info[4];
      blocks.push(slice1);
      ecs.push(rsRemainder(slice1, ecLen));
    }
    for (var g2 = 0; g2 < info[5]; g2++) {
      var slice2 = codewords.slice(offset, offset + info[6]);
      offset += info[6];
      blocks.push(slice2);
      ecs.push(rsRemainder(slice2, ecLen));
    }

    var interleaved = [];
    var maxDataLen = Math.max(info[4], info[6]);
    for (var dIdx = 0; dIdx < maxDataLen; dIdx++) {
      for (var bl = 0; bl < blocks.length; bl++) {
        if (dIdx < blocks[bl].length) interleaved.push(blocks[bl][dIdx]);
      }
    }
    for (var eIdx = 0; eIdx < ecLen; eIdx++) {
      for (var bl2 = 0; bl2 < ecs.length; bl2++) {
        interleaved.push(ecs[bl2][eIdx]);
      }
    }
    return interleaved;
  }

  function formatBits(mask) {
    /* Nivel M = 00 en los 2 bits de EC */
    var data = (0 << 3) | mask;
    var rem = data;
    for (var i = 0; i < 10; i++) {
      rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function versionBits(v) {
    var rem = v;
    for (var i = 0; i < 12; i++) {
      rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    }
    return (v << 12) | rem;
  }

  function buildMatrix(text) {
    var bytes = utf8Bytes(text);
    var info = pickVersion(bytes.length);
    if (!info) return null;

    var v = info[0];
    var size = v * 4 + 17;
    var codewords = encodeData(bytes, info);

    var modules = [];
    var isFunc = [];
    for (var y = 0; y < size; y++) {
      modules.push(new Uint8Array(size));
      isFunc.push(new Uint8Array(size));
    }

    function setFunc(r, c, dark) {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      modules[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    }

    function drawFinder(cy, cx) {
      for (var dy = -4; dy <= 4; dy++) {
        for (var dx = -4; dx <= 4; dx++) {
          var dist = Math.max(Math.abs(dx), Math.abs(dy));
          setFunc(cy + dy, cx + dx, dist !== 2 && dist !== 4);
        }
      }
    }

    function drawAlign(cy, cx) {
      for (var dy = -2; dy <= 2; dy++) {
        for (var dx = -2; dx <= 2; dx++) {
          setFunc(cy + dy, cx + dx, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
        }
      }
    }

    /* Patrones de búsqueda */
    drawFinder(3, 3);
    drawFinder(3, size - 4);
    drawFinder(size - 4, 3);

    /* Patrones de alineación */
    var coords = info[7];
    for (var a = 0; a < coords.length; a++) {
      for (var b = 0; b < coords.length; b++) {
        if ((a === 0 && b === 0) || (a === 0 && b === coords.length - 1) || (a === coords.length - 1 && b === 0)) {
          continue;
        }
        drawAlign(coords[a], coords[b]);
      }
    }

    /* Patrones de temporización */
    for (var i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    /* Módulo oscuro fijo */
    setFunc(size - 8, 8, true);

    /* Reservar área de formato */
    for (var f = 0; f <= 8; f++) {
      if (f !== 6) {
        setFunc(8, f, false);
        setFunc(f, 8, false);
      }
    }
    for (var f2 = 0; f2 < 8; f2++) {
      setFunc(8, size - 1 - f2, false);
      setFunc(size - 1 - f2, 8, false);
    }

    /* Información de versión (>= 7) */
    if (v >= 7) {
      var vBits = versionBits(v);
      for (var vb = 0; vb < 18; vb++) {
        var dark = ((vBits >>> vb) & 1) !== 0;
        var row = Math.floor(vb / 3);
        var col = size - 11 + (vb % 3);
        setFunc(row, col, dark);
        setFunc(col, row, dark);
      }
    }

    /* Colocar bits en zigzag */
    var bitIdx = 0;
    var totalBits = codewords.length * 8;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) {
        var r = ((right + 1) & 2) === 0 ? size - 1 - vert : vert;
        for (var j = 0; j < 2; j++) {
          var c = right - j;
          if (!isFunc[r][c]) {
            var bit = 0;
            if (bitIdx < totalBits) {
              bit = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
              bitIdx++;
            }
            modules[r][c] = bit;
          }
        }
      }
    }

    /* Aplicar máscara 0 ((r + c) % 2 === 0) y evaluar mejor de las 8 máscaras */
    var bestMask = 0;
    var bestPenalty = Infinity;

    function maskFn(m, r, c) {
      switch (m) {
        case 0: return (r + c) % 2 === 0;
        case 1: return r % 2 === 0;
        case 2: return c % 3 === 0;
        case 3: return (r + c) % 3 === 0;
        case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
        case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
        case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
        default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      }
    }

    function applyFormat(mat, m) {
      var bits = formatBits(m);
      for (var k = 0; k <= 5; k++) mat[8][k] = (bits >>> (14 - k)) & 1;
      mat[8][7] = (bits >>> 8) & 1;
      mat[8][8] = (bits >>> 7) & 1;
      mat[7][8] = (bits >>> 6) & 1;
      for (var k2 = 9; k2 < 15; k2++) mat[14 - k2][8] = (bits >>> (14 - k2)) & 1;

      for (var k3 = 0; k3 < 8; k3++) mat[8][size - 1 - k3] = (bits >>> k3) & 1;
      for (var k4 = 0; k4 < 7; k4++) mat[size - 1 - k4][8] = (bits >>> (14 - k4)) & 1;
      mat[size - 8][8] = 1;
    }

    function penalty(mat) {
      var score = 0;
      var darkCount = 0;
      for (var r = 0; r < size; r++) {
        var runH = 1;
        var runV = 1;
        for (var c = 0; c < size; c++) {
          if (mat[r][c]) darkCount++;
          if (c > 0) {
            if (mat[r][c] === mat[r][c - 1]) runH++;
            else { if (runH >= 5) score += 3 + (runH - 5); runH = 1; }
            if (mat[c][r] === mat[c - 1][r]) runV++;
            else { if (runV >= 5) score += 3 + (runV - 5); runV = 1; }
          }
          if (r > 0 && c > 0) {
            var s = mat[r][c] + mat[r - 1][c] + mat[r][c - 1] + mat[r - 1][c - 1];
            if (s === 0 || s === 4) score += 3;
          }
        }
        if (runH >= 5) score += 3 + (runH - 5);
        if (runV >= 5) score += 3 + (runV - 5);
      }
      var pct = Math.abs(Math.round((darkCount * 100) / (size * size)) - 50);
      score += Math.floor(pct / 5) * 10;
      return score;
    }

    var finalMat = null;
    for (var m = 0; m < 8; m++) {
      var cand = modules.map(function (row, r) {
        var copy = new Uint8Array(row);
        for (var c = 0; c < size; c++) {
          if (!isFunc[r][c] && maskFn(m, r, c)) copy[c] ^= 1;
        }
        return copy;
      });
      applyFormat(cand, m);
      var pen = penalty(cand);
      if (pen < bestPenalty) {
        bestPenalty = pen;
        bestMask = m;
        finalMat = cand;
      }
    }

    return { size: size, modules: finalMat, mask: bestMask };
  }

  function toSvgElement(text, label) {
    var qr = buildMatrix(text);
    if (!qr) return null;
    var quiet = 4;
    var dim = qr.size + quiet * 2;
    var parts = [];
    for (var r = 0; r < qr.size; r++) {
      for (var c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          parts.push("M" + (c + quiet) + "," + (r + quiet) + "h1v1h-1z");
        }
      }
    }
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 " + dim + " " + dim);
    svg.setAttribute("width", "168");
    svg.setAttribute("height", "168");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", label || "Código QR para abrir esta página en tu teléfono Android");
    svg.setAttribute("shape-rendering", "crispEdges");

    var path = document.createElementNS(ns, "path");
    path.setAttribute("fill", "currentColor");
    path.setAttribute("d", parts.join(""));
    svg.appendChild(path);
    return svg;
  }

  global.NotchSpotQR = {
    buildMatrix: buildMatrix,
    toSvgElement: toSvgElement
  };
})(window);
