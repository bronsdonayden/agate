var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/fflate/lib/browser.cjs
var require_browser = __commonJS({
  "node_modules/fflate/lib/browser.cjs"(exports) {
    "use strict";
    exports.deflate = deflate;
    exports.deflateSync = deflateSync;
    exports.inflate = inflate;
    exports.inflateSync = inflateSync;
    exports.gzip = gzip;
    exports.compress = gzip;
    exports.gzipSync = gzipSync;
    exports.compressSync = gzipSync;
    exports.gunzip = gunzip2;
    exports.gunzipSync = gunzipSync;
    exports.zlib = zlib;
    exports.zlibSync = zlibSync;
    exports.unzlib = unzlib;
    exports.unzlibSync = unzlibSync;
    exports.gzip = gzip;
    exports.compress = gzip;
    exports.decompress = decompress;
    exports.decompressSync = decompressSync;
    exports.strToU8 = strToU8;
    exports.strFromU8 = strFromU8;
    exports.zip = zip;
    exports.zipSync = zipSync;
    exports.unzip = unzip;
    exports.unzipSync = unzipSync;
    var ch2 = {};
    var node_worker_1 = {};
    node_worker_1["default"] = function(c, id, msg, cb) {
      var w = new Worker(ch2[id] || (ch2[id] = URL.createObjectURL(new Blob([
        c + ';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'
      ], { type: "text/javascript" }))));
      w.onmessage = function(e) {
        var d = e.data, ed2 = d.$e$;
        if (ed2) {
          var err2 = new Error(ed2[0]);
          err2["code"] = ed2[1];
          err2.stack = ed2[2];
          cb(err2, null);
        } else
          cb(null, d);
      };
      w.postMessage(msg);
      return w;
    };
    var u8 = Uint8Array;
    var u16 = Uint16Array;
    var i32 = Int32Array;
    var fleb = new u8([
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      5,
      5,
      5,
      5,
      0,
      /* unused */
      0,
      0,
      /* impossible */
      0
    ]);
    var fdeb = new u8([
      0,
      0,
      0,
      0,
      1,
      1,
      2,
      2,
      3,
      3,
      4,
      4,
      5,
      5,
      6,
      6,
      7,
      7,
      8,
      8,
      9,
      9,
      10,
      10,
      11,
      11,
      12,
      12,
      13,
      13,
      /* unused */
      0,
      0
    ]);
    var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
    var freb = function(eb, start) {
      var b = new u16(31);
      for (var i2 = 0; i2 < 31; ++i2) {
        b[i2] = start += 1 << eb[i2 - 1];
      }
      var r = new i32(b[30]);
      for (var i2 = 1; i2 < 30; ++i2) {
        for (var j = b[i2]; j < b[i2 + 1]; ++j) {
          r[j] = j - b[i2] << 5 | i2;
        }
      }
      return { b, r };
    };
    var _a = freb(fleb, 2);
    var fl = _a.b;
    var revfl = _a.r;
    fl[28] = 258, revfl[258] = 28;
    var _b = freb(fdeb, 0);
    var fd2 = _b.b;
    var revfd = _b.r;
    var rev = new u16(32768);
    for (i = 0; i < 32768; ++i) {
      x = (i & 43690) >> 1 | (i & 21845) << 1;
      x = (x & 52428) >> 2 | (x & 13107) << 2;
      x = (x & 61680) >> 4 | (x & 3855) << 4;
      rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
    }
    var x;
    var i;
    var hMap = function(cd2, mb, r) {
      var s = cd2.length;
      var i2 = 0;
      var l = new u16(mb);
      for (; i2 < s; ++i2) {
        if (cd2[i2])
          ++l[cd2[i2] - 1];
      }
      var le = new u16(mb);
      for (i2 = 1; i2 < mb; ++i2) {
        le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
      }
      var co;
      if (r) {
        co = new u16(1 << mb);
        var rvb = 15 - mb;
        for (i2 = 0; i2 < s; ++i2) {
          if (cd2[i2]) {
            var sv = i2 << 4 | cd2[i2];
            var r_1 = mb - cd2[i2];
            var v = le[cd2[i2] - 1]++ << r_1;
            for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
              co[rev[v] >> rvb] = sv;
            }
          }
        }
      } else {
        co = new u16(s);
        for (i2 = 0; i2 < s; ++i2) {
          if (cd2[i2]) {
            co[i2] = rev[le[cd2[i2] - 1]++] >> 15 - cd2[i2];
          }
        }
      }
      return co;
    };
    var flt = new u8(288);
    for (i = 0; i < 144; ++i)
      flt[i] = 8;
    var i;
    for (i = 144; i < 256; ++i)
      flt[i] = 9;
    var i;
    for (i = 256; i < 280; ++i)
      flt[i] = 7;
    var i;
    for (i = 280; i < 288; ++i)
      flt[i] = 8;
    var i;
    var fdt = new u8(32);
    for (i = 0; i < 32; ++i)
      fdt[i] = 5;
    var i;
    var flm = /* @__PURE__ */ hMap(flt, 9, 0);
    var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
    var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
    var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
    var max = function(a) {
      var m = a[0];
      for (var i2 = 1; i2 < a.length; ++i2) {
        if (a[i2] > m)
          m = a[i2];
      }
      return m;
    };
    var bits = function(d, p, m) {
      var o = p / 8 | 0;
      return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
    };
    var bits16 = function(d, p) {
      var o = p / 8 | 0;
      return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
    };
    var shft = function(p) {
      return (p + 7) / 8 | 0;
    };
    var slc = function(v, s, e) {
      if (s == null || s < 0)
        s = 0;
      if (e == null || e > v.length)
        e = v.length;
      return new u8(v.subarray(s, e));
    };
    exports.FlateErrorCode = {
      UnexpectedEOF: 0,
      InvalidBlockType: 1,
      InvalidLengthLiteral: 2,
      InvalidDistance: 3,
      StreamFinished: 4,
      NoStreamHandler: 5,
      InvalidHeader: 6,
      NoCallback: 7,
      InvalidUTF8: 8,
      InvalidExtraField: 9,
      InvalidDate: 10,
      FilenameTooLong: 11,
      StreamFinishing: 12,
      InvalidZipData: 13,
      UnknownCompressionMethod: 14,
      CommentTooLong: 15
    };
    var ec = [
      "unexpected EOF",
      "invalid block type",
      "invalid length/literal",
      "invalid distance",
      "stream finished",
      "no stream handler",
      ,
      // determined by compression function
      "no callback",
      "invalid UTF-8 data",
      "invalid extra field",
      "date not in range 1980-2099",
      "filename too long",
      "stream finishing",
      "invalid zip data",
      // determined by unknown compression method
      "comment too long"
    ];
    var err = function(ind, msg, nt) {
      var e = new Error(msg || ec[ind]);
      e.code = ind;
      if (Error.captureStackTrace)
        Error.captureStackTrace(e, err);
      if (!nt)
        throw e;
      return e;
    };
    var inflt = function(dat, st2, buf, dict) {
      var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
      var noBuf = !buf, fst = st2.i;
      var resize = noBuf || fst != 2;
      var final = st2.f || 0, pos = st2.p || 0, bt = st2.b || 0, lm = st2.l, dm = st2.d, lbt = st2.m, dbt = st2.n;
      if (!sl || final && !lm)
        return noBuf ? new u8(0) : buf.subarray(0, st2.b || 0);
      if (noBuf)
        buf = new u8(sl * 3);
      var cbuf = function(l2) {
        var bl = buf.length;
        if (l2 > bl) {
          var nbuf = new u8(Math.max(bl * 2, l2));
          nbuf.set(buf);
          buf = nbuf;
        }
      };
      do {
        if (!lm) {
          final = bits(dat, pos, 1);
          var type = bits(dat, pos + 1, 3);
          pos += 3;
          if (!type) {
            var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
            if (t > sl) {
              if (fst)
                err(0);
              break;
            }
            if (resize)
              cbuf(bt + l);
            buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
            st2.b = bt += l, st2.p = pos = t * 8, st2.f = final;
            continue;
          } else if (type == 1)
            lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
          else if (type == 2) {
            var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
            var tl = hLit + bits(dat, pos + 5, 31) + 1;
            pos += 14;
            var ldt = new u8(tl);
            var clt = new u8(19);
            for (var i2 = 0; i2 < hcLen; ++i2) {
              clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
            }
            pos += hcLen * 3;
            var clb = max(clt), clbmsk = (1 << clb) - 1;
            var clm = hMap(clt, clb, 1);
            for (var i2 = 0; i2 < tl; ) {
              var r = clm[bits(dat, pos, clbmsk)];
              pos += r & 15;
              var s = r >> 4;
              if (s < 16) {
                ldt[i2++] = s;
              } else {
                var c = 0, n = 0;
                if (s == 16)
                  n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
                else if (s == 17)
                  n = 3 + bits(dat, pos, 7), pos += 3;
                else if (s == 18)
                  n = 11 + bits(dat, pos, 127), pos += 7;
                while (n--)
                  ldt[i2++] = c;
              }
            }
            var lt2 = ldt.subarray(0, hLit), dt2 = ldt.subarray(hLit);
            lbt = max(lt2);
            dbt = max(dt2);
            lm = hMap(lt2, lbt, 1);
            dm = hMap(dt2, dbt, 1);
          } else
            err(1);
          if (pos > tbts) {
            if (fst)
              err(0);
            break;
          }
        }
        if (resize)
          cbuf(bt + 131072);
        var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
        var lpos = pos;
        for (; ; lpos = pos) {
          var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
          pos += c & 15;
          if (pos > tbts) {
            if (fst)
              err(0);
            break;
          }
          if (!c)
            err(2);
          if (sym < 256)
            buf[bt++] = sym;
          else if (sym == 256) {
            lpos = pos, lm = null;
            break;
          } else {
            var add = sym - 254;
            if (sym > 264) {
              var i2 = sym - 257, b = fleb[i2];
              add = bits(dat, pos, (1 << b) - 1) + fl[i2];
              pos += b;
            }
            var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
            if (!d)
              err(3);
            pos += d & 15;
            var dt2 = fd2[dsym];
            if (dsym > 3) {
              var b = fdeb[dsym];
              dt2 += bits16(dat, pos) & (1 << b) - 1, pos += b;
            }
            if (pos > tbts) {
              if (fst)
                err(0);
              break;
            }
            if (resize)
              cbuf(bt + 131072);
            var end = bt + add;
            if (bt < dt2) {
              var shift = dl - dt2, dend = Math.min(dt2, end);
              if (shift + bt < 0)
                err(3);
              for (; bt < dend; ++bt)
                buf[bt] = dict[shift + bt];
            }
            for (; bt < end; ++bt)
              buf[bt] = buf[bt - dt2];
          }
        }
        st2.l = lm, st2.p = lpos, st2.b = bt, st2.f = final;
        if (lm)
          final = 1, st2.m = lbt, st2.d = dm, st2.n = dbt;
      } while (!final && (resize || bt < buf.length));
      return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
    };
    var wbits = function(d, p, v) {
      v <<= p & 7;
      var o = p / 8 | 0;
      d[o] |= v;
      d[o + 1] |= v >> 8;
    };
    var wbits16 = function(d, p, v) {
      v <<= p & 7;
      var o = p / 8 | 0;
      d[o] |= v;
      d[o + 1] |= v >> 8;
      d[o + 2] |= v >> 16;
    };
    var hTree = function(d, mb) {
      var t = [];
      for (var i2 = 0; i2 < d.length; ++i2) {
        if (d[i2])
          t.push({ s: i2, f: d[i2] });
      }
      var s = t.length;
      var t2 = t.slice();
      if (s <= 1) {
        var c = s && t[0].s;
        var v = new u8(c + 1);
        v[c] = 1;
        return { t: v, l: 1 };
      }
      t.sort(function(a, b) {
        return a.f - b.f;
      });
      t.push({ s: -1, f: 25001 });
      var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
      t[0] = { s: -1, f: l.f + r.f, l, r };
      while (i1 != s - 1) {
        l = t[t[i0].f < t[i22].f ? i0++ : i22++];
        r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
        t[i1++] = { s: -1, f: l.f + r.f, l, r };
      }
      var maxSym = t2[0].s;
      for (var i2 = 1; i2 < s; ++i2) {
        if (t2[i2].s > maxSym)
          maxSym = t2[i2].s;
      }
      var tr2 = new u16(maxSym + 1);
      var mbt = ln2(t[i1 - 1], tr2, 0);
      if (mbt > mb) {
        var i2 = 0, dt2 = 0;
        var lft = mbt - mb, cst = 1 << lft;
        t2.sort(function(a, b) {
          return tr2[b.s] - tr2[a.s] || a.f - b.f;
        });
        for (; i2 < s; ++i2) {
          var i2_1 = t2[i2].s;
          if (tr2[i2_1] > mb) {
            dt2 += cst - (1 << mbt - tr2[i2_1]);
            tr2[i2_1] = mb;
          } else
            break;
        }
        dt2 >>= lft;
        while (dt2 > 0) {
          var i2_2 = t2[i2].s;
          if (tr2[i2_2] < mb)
            dt2 -= 1 << mb - tr2[i2_2]++ - 1;
          else
            ++i2;
        }
        for (; i2 >= 0 && dt2; --i2) {
          var i2_3 = t2[i2].s;
          if (tr2[i2_3] == mb) {
            --tr2[i2_3];
            ++dt2;
          }
        }
        mbt = mb;
      }
      return { t: new u8(tr2), l: mbt };
    };
    var ln2 = function(n, l, d) {
      return n.s == -1 ? Math.max(ln2(n.l, l, d + 1), ln2(n.r, l, d + 1)) : l[n.s] = d;
    };
    var lc = function(c) {
      var s = c.length;
      while (s && !c[--s])
        ;
      var cl = new u16(++s);
      var cli = 0, cln = c[0], cls = 1;
      var w = function(v) {
        cl[cli++] = v;
      };
      for (var i2 = 1; i2 <= s; ++i2) {
        if (c[i2] == cln && i2 != s)
          ++cls;
        else {
          if (!cln && cls > 2) {
            for (; cls > 138; cls -= 138)
              w(32754);
            if (cls > 2) {
              w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
              cls = 0;
            }
          } else if (cls > 3) {
            w(cln), --cls;
            for (; cls > 6; cls -= 6)
              w(8304);
            if (cls > 2)
              w(cls - 3 << 5 | 8208), cls = 0;
          }
          while (cls--)
            w(cln);
          cls = 1;
          cln = c[i2];
        }
      }
      return { c: cl.subarray(0, cli), n: s };
    };
    var clen = function(cf, cl) {
      var l = 0;
      for (var i2 = 0; i2 < cl.length; ++i2)
        l += cf[i2] * cl[i2];
      return l;
    };
    var wfblk = function(out, pos, dat) {
      var s = dat.length;
      var o = shft(pos + 2);
      out[o] = s;
      out[o + 1] = s >> 8;
      out[o + 2] = out[o] ^ 255;
      out[o + 3] = out[o + 1] ^ 255;
      for (var i2 = 0; i2 < s; ++i2)
        out[o + i2 + 4] = dat[i2];
      return (o + 4 + s) * 8;
    };
    var wblk = function(dat, out, final, syms, lf, df, eb, li2, bs2, bl, p) {
      wbits(out, p++, final);
      ++lf[256];
      var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
      var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
      var _c2 = lc(dlt), lclt = _c2.c, nlc = _c2.n;
      var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
      var lcfreq = new u16(19);
      for (var i2 = 0; i2 < lclt.length; ++i2)
        ++lcfreq[lclt[i2] & 31];
      for (var i2 = 0; i2 < lcdt.length; ++i2)
        ++lcfreq[lcdt[i2] & 31];
      var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
      var nlcc = 19;
      for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
        ;
      var flen = bl + 5 << 3;
      var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
      var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
      if (bs2 >= 0 && flen <= ftlen && flen <= dtlen)
        return wfblk(out, p, dat.subarray(bs2, bs2 + bl));
      var lm, ll, dm, dl;
      wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
      if (dtlen < ftlen) {
        lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
        var llm = hMap(lct, mlcb, 0);
        wbits(out, p, nlc - 257);
        wbits(out, p + 5, ndc - 1);
        wbits(out, p + 10, nlcc - 4);
        p += 14;
        for (var i2 = 0; i2 < nlcc; ++i2)
          wbits(out, p + 3 * i2, lct[clim[i2]]);
        p += 3 * nlcc;
        var lcts = [lclt, lcdt];
        for (var it2 = 0; it2 < 2; ++it2) {
          var clct = lcts[it2];
          for (var i2 = 0; i2 < clct.length; ++i2) {
            var len = clct[i2] & 31;
            wbits(out, p, llm[len]), p += lct[len];
            if (len > 15)
              wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
          }
        }
      } else {
        lm = flm, ll = flt, dm = fdm, dl = fdt;
      }
      for (var i2 = 0; i2 < li2; ++i2) {
        var sym = syms[i2];
        if (sym > 255) {
          var len = sym >> 18 & 31;
          wbits16(out, p, lm[len + 257]), p += ll[len + 257];
          if (len > 7)
            wbits(out, p, sym >> 23 & 31), p += fleb[len];
          var dst = sym & 31;
          wbits16(out, p, dm[dst]), p += dl[dst];
          if (dst > 3)
            wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
        } else {
          wbits16(out, p, lm[sym]), p += ll[sym];
        }
      }
      wbits16(out, p, lm[256]);
      return p + ll[256];
    };
    var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
    var et = /* @__PURE__ */ new u8(0);
    var dflt = function(dat, lvl, plvl, pre, post, st2) {
      var s = st2.z == null ? dat.length : st2.z;
      var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
      var w = o.subarray(pre, o.length - post);
      var lst = st2.l;
      var pos = (st2.r || 0) & 7, wi = st2.w || 0;
      if (lvl) {
        if (pos)
          w[0] = st2.r >> 3;
        var opt = deo[lvl - 1];
        var n = opt >> 13, c = opt & 8191;
        var msk_1 = (1 << plvl) - 1;
        var prev = st2.p || new u16(32768), head = st2.h || new u16(msk_1 + 1);
        var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
        var hsh = function(i3) {
          return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
        };
        var syms = new i32(25e3);
        var lf = new u16(288), df = new u16(32);
        var lc_1 = 0, eb = 0, i2 = st2.i || 0, li2 = 0, bs2 = wi;
        for (; i2 + 2 < s; ++i2) {
          var hv = hsh(i2);
          var imod = i2 & 32767, pimod = head[hv];
          prev[imod] = pimod;
          head[hv] = imod;
          if (wi <= i2) {
            var rem = s - i2;
            if ((lc_1 > 7e3 || li2 > 24576) && (rem > 423 || !lst)) {
              pos = wblk(dat, w, 0, syms, lf, df, eb, li2, bs2, i2 - bs2, pos);
              li2 = lc_1 = eb = 0, bs2 = i2;
              for (var j = 0; j < 286; ++j)
                lf[j] = 0;
              for (var j = 0; j < 30; ++j)
                df[j] = 0;
            }
            var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
            if (rem > 2 && hv == hsh(i2 - dif)) {
              var maxn = Math.min(n, rem) - 1;
              var maxd = Math.min(32767, i2);
              var ml = Math.min(258, rem);
              while (dif <= maxd && --ch_1 && imod != pimod) {
                if (dat[i2 + l] == dat[i2 + l - dif]) {
                  var nl = 0;
                  for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl)
                    ;
                  if (nl > l) {
                    l = nl, d = dif;
                    if (nl > maxn)
                      break;
                    var mmd = Math.min(dif, nl - 2);
                    var md = 0;
                    for (var j = 0; j < mmd; ++j) {
                      var ti2 = i2 - dif + j & 32767;
                      var pti = prev[ti2];
                      var cd2 = ti2 - pti & 32767;
                      if (cd2 > md)
                        md = cd2, pimod = ti2;
                    }
                  }
                }
                imod = pimod, pimod = prev[imod];
                dif += imod - pimod & 32767;
              }
            }
            if (d) {
              syms[li2++] = 268435456 | revfl[l] << 18 | revfd[d];
              var lin = revfl[l] & 31, din = revfd[d] & 31;
              eb += fleb[lin] + fdeb[din];
              ++lf[257 + lin];
              ++df[din];
              wi = i2 + l;
              ++lc_1;
            } else {
              syms[li2++] = dat[i2];
              ++lf[dat[i2]];
            }
          }
        }
        for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
          syms[li2++] = dat[i2];
          ++lf[dat[i2]];
        }
        pos = wblk(dat, w, lst, syms, lf, df, eb, li2, bs2, i2 - bs2, pos);
        if (!lst) {
          st2.r = pos & 7 | w[pos / 8 | 0] << 3;
          pos -= 7;
          st2.h = head, st2.p = prev, st2.i = i2;
        }
      } else {
        var z2 = Math.max(s, wi + lst);
        for (var i2 = wi; i2 < z2; i2 += 65535) {
          var e = i2 + 65535;
          if (e >= s) {
            w[pos / 8 | 0] = lst;
            e = s;
          }
          pos = wfblk(w, pos + 1, dat.subarray(i2, e));
        }
        st2.i = s;
      }
      return slc(o, 0, pre + shft(pos) + post);
    };
    var crct = /* @__PURE__ */ function() {
      var t = new Int32Array(256);
      for (var i2 = 0; i2 < 256; ++i2) {
        var c = i2, k = 9;
        while (--k)
          c = (c & 1 && -306674912) ^ c >>> 1;
        t[i2] = c;
      }
      return t;
    }();
    var crc = function() {
      var c = -1;
      return {
        p: function(d) {
          var cr2 = c;
          for (var i2 = 0; i2 < d.length; ++i2)
            cr2 = crct[cr2 & 255 ^ d[i2]] ^ cr2 >>> 8;
          c = cr2;
        },
        d: function() {
          return ~c;
        }
      };
    };
    var adler = function() {
      var a = 1, b = 0;
      return {
        p: function(d) {
          var n = a, m = b;
          var l = d.length | 0;
          for (var i2 = 0; i2 != l; ) {
            var e = Math.min(i2 + 2655, l);
            for (; i2 < e; ++i2)
              m += n += d[i2];
            n = (n & 65535) + 15 * (n >> 16), m = (m & 65535) + 15 * (m >> 16);
          }
          a = n, b = m;
        },
        d: function() {
          a %= 65521, b %= 65521;
          return (a & 255) << 24 | (a & 65280) << 8 | (b & 255) << 8 | b >> 8;
        }
      };
    };
    var dopt = function(dat, opt, pre, post, st2) {
      if (!st2) {
        st2 = { l: 1 };
        if (opt.dictionary) {
          var dict = opt.dictionary.subarray(-32768);
          var newDat = new u8(dict.length + dat.length);
          newDat.set(dict);
          newDat.set(dat, dict.length);
          dat = newDat;
          st2.w = dict.length;
        }
      }
      return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st2.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st2);
    };
    var mrg = function(a, b) {
      var o = {};
      for (var k in a)
        o[k] = a[k];
      for (var k in b)
        o[k] = b[k];
      return o;
    };
    var wcln = function(fn2, fnStr, td3) {
      var dt2 = fn2();
      var st2 = fn2.toString();
      var ks2 = st2.slice(st2.indexOf("[") + 1, st2.lastIndexOf("]")).replace(/\s+/g, "").split(",");
      for (var i2 = 0; i2 < dt2.length; ++i2) {
        var v = dt2[i2], k = ks2[i2];
        if (typeof v == "function") {
          fnStr += ";" + k + "=";
          var st_1 = v.toString();
          if (v.prototype) {
            if (st_1.indexOf("[native code]") != -1) {
              var spInd = st_1.indexOf(" ", 8) + 1;
              fnStr += st_1.slice(spInd, st_1.indexOf("(", spInd));
            } else {
              fnStr += st_1;
              for (var t in v.prototype)
                fnStr += ";" + k + ".prototype." + t + "=" + v.prototype[t].toString();
            }
          } else
            fnStr += st_1;
        } else
          td3[k] = v;
      }
      return fnStr;
    };
    var ch = [];
    var wrkr = function(fns, init, exec, id, cb) {
      if (!ch[id]) {
        var fnStr = "", td_1 = {};
        for (var i2 = 0; i2 < fns.length; ++i2)
          fnStr = wcln(fns[i2], fnStr, td_1);
        ch[id] = { c: fnStr, e: td_1 };
      }
      var td3 = mrg({}, ch[id].e);
      return (0, node_worker_1.default)(ch[id].c + ";$x$=" + exec.toString() + ";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];" + init + "}", id, td3, cb);
    };
    var bInflt = function() {
      return [u8, u16, i32, fleb, fdeb, clim, fl, fd2, flrm, fdrm, rev, ec, hMap, max, bits, bits16, shft, slc, err, inflt, inflateSync, pbf, gopt];
    };
    var bDflt = function() {
      return [u8, u16, i32, fleb, fdeb, clim, revfl, revfd, flm, flt, fdm, fdt, rev, deo, et, hMap, wbits, wbits16, hTree, ln2, lc, clen, wfblk, wblk, shft, slc, dflt, dopt, deflateSync, pbf];
    };
    var gze = function() {
      return [gzh, gzhl, wbytes, crc, crct];
    };
    var guze = function() {
      return [gzs, gzl];
    };
    var zle = function() {
      return [zlh, wbytes, adler];
    };
    var zule = function() {
      return [zls];
    };
    var pbf = function(msg) {
      return postMessage(msg, [msg.buffer]);
    };
    var gopt = function(o) {
      return o && {
        out: o.size && new u8(o.size),
        dictionary: o.dictionary
      };
    };
    var cbify = function(dat, opts, fns, exec, id, cb) {
      var w = wrkr(fns, "onmessage=$x$", exec, id, function(err2, dat2) {
        w.terminate();
        cb(err2, dat2);
      });
      w.postMessage([dat, opts], opts.consume ? [dat.buffer] : []);
      return function() {
        w.terminate();
      };
    };
    var astrmify = function(fns, strm, opts, mkstrm, id, flush, ext) {
      var t = 0;
      var w = wrkr(
        fns,
        // unfortunately necessary to avoid minifier mangling $x$
        "var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}",
        mkstrm,
        id,
        function(e, dat) {
          if (!strm.ondata)
            err(5);
          if (e)
            w.terminate(), strm.ondata(e, null, null);
          else if (!Array.isArray(dat))
            ext(dat);
          else if (dat.length == 1) {
            strm.queuedSize -= dat[0];
            if (strm.ondrain)
              strm.ondrain(dat[0]);
            if (t == 3 && !strm.queuedSize)
              w.terminate();
          } else {
            if (dat[1])
              t |= 2;
            strm.ondata(e, dat[0], dat[1]);
          }
        }
      );
      w.postMessage(opts);
      strm.queuedSize = 0;
      strm.push = function(d, f) {
        if (!strm.ondata)
          err(5);
        if (t)
          strm.ondata(err(4, 0, 1), null, null);
        strm.queuedSize += d.length;
        if (f)
          t |= 1;
        w.postMessage([d, f], Object.prototype.toString.call(d.buffer) == "[object ArrayBuffer]" ? [d.buffer] : []);
      };
      strm.terminate = function() {
        w.terminate();
      };
      if (flush) {
        strm.flush = function(sync) {
          w.postMessage([0, sync]);
        };
      }
    };
    var b2 = function(d, b) {
      return d[b] | d[b + 1] << 8;
    };
    var b4 = function(d, b) {
      return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
    };
    var b8 = function(d, b) {
      return b4(d, b) + b4(d, b + 4) * 4294967296;
    };
    var wbytes = function(d, b, v) {
      for (; v; ++b)
        d[b] = v, v >>>= 8;
    };
    var wbytes8 = function(d, b, v) {
      for (; v; ++b)
        v -= d[b] = v % 256, v /= 256;
    };
    var gzh = function(c, o) {
      var fn2 = o.filename;
      c[0] = 31, c[1] = 139, c[2] = 8, c[8] = o.level < 2 ? 4 : o.level == 9 ? 2 : 0, c[9] = 3;
      if (o.mtime != 0)
        wbytes(c, 4, Math.floor(new Date(o.mtime || Date.now()) / 1e3));
      if (fn2) {
        c[3] = 8;
        for (var i2 = 0; i2 <= fn2.length; ++i2)
          c[i2 + 10] = fn2.charCodeAt(i2);
      }
    };
    var gzs = function(d) {
      if (d[0] != 31 || d[1] != 139 || d[2] != 8)
        err(6, "invalid gzip data");
      var flg = d[3];
      var st2 = 10;
      if (flg & 4)
        st2 += (d[10] | d[11] << 8) + 2;
      for (var zs2 = (flg >> 3 & 1) + (flg >> 4 & 1); zs2 > 0; zs2 -= !d[st2++])
        ;
      return st2 + (flg & 2);
    };
    var gzl = function(d) {
      var l = d.length;
      return (d[l - 4] | d[l - 3] << 8 | d[l - 2] << 16 | d[l - 1] << 24) >>> 0;
    };
    var gzhl = function(o) {
      return 10 + (o.filename ? o.filename.length + 1 : 0);
    };
    var zlh = function(c, o) {
      var lv = o.level, fl2 = lv == 0 ? 0 : lv < 6 ? 1 : lv == 9 ? 3 : 2;
      c[0] = 120, c[1] = fl2 << 6 | (o.dictionary && 32);
      c[1] |= 31 - (c[0] << 8 | c[1]) % 31;
      if (o.dictionary) {
        var h = adler();
        h.p(o.dictionary);
        wbytes(c, 2, h.d());
      }
    };
    var zls = function(d, dict) {
      if ((d[0] & 15) != 8 || d[0] >> 4 > 7 || (d[0] << 8 | d[1]) % 31)
        err(6, "invalid zlib data");
      if ((d[1] >> 5 & 1) == +!dict)
        err(6, "invalid zlib data: " + (d[1] & 32 ? "need" : "unexpected") + " dictionary");
      return (d[1] >> 3 & 4) + 2;
    };
    function StrmOpt(opts, cb) {
      if (typeof opts == "function")
        cb = opts, opts = {};
      this.ondata = cb;
      return opts;
    }
    var Deflate = /* @__PURE__ */ function() {
      function Deflate2(opts, cb) {
        if (typeof opts == "function")
          cb = opts, opts = {};
        this.ondata = cb;
        this.o = opts || {};
        this.s = { l: 0, z: 0 };
        this.b = new u8(98304);
        if (this.o.dictionary) {
          var dict = this.o.dictionary.subarray(-32768);
          this.b.set(dict);
          this.s.z = this.s.w = dict.length;
        }
      }
      Deflate2.prototype.p = function(c, f) {
        this.ondata(dopt(c, this.o, 0, 0, this.s), f);
      };
      Deflate2.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        if (this.s.l)
          err(4);
        var endLen = chunk.length + this.s.z;
        if (endLen > this.b.length) {
          if (endLen > 2 * this.b.length - 32768) {
            var newBuf = new u8(endLen & -32768);
            newBuf.set(this.b.subarray(0, this.s.z));
            this.b = newBuf;
          }
          var split = this.b.length - this.s.z;
          this.b.set(chunk.subarray(0, split), this.s.z);
          this.s.z = this.b.length;
          this.p(this.b, false);
          this.b.set(this.b.subarray(-32768));
          this.b.set(chunk.subarray(split), 32768);
          this.s.z = chunk.length - split + 32768;
          this.s.i = 32766, this.s.w = 32768;
        } else {
          this.b.set(chunk, this.s.z);
          this.s.z += chunk.length;
        }
        this.s.l = final & 1;
        if (this.s.z > this.s.w + 8191 || final) {
          this.p(this.b, final || false);
          this.s.w = this.s.i, this.s.i -= 2;
        }
        if (final) {
          this.s = this.o = { l: 1 };
          this.b = et;
        }
      };
      Deflate2.prototype.flush = function(sync) {
        if (!this.ondata)
          err(5);
        if (this.s.l)
          err(4);
        this.p(this.b, false);
        this.s.w = this.s.i, this.s.i -= 2;
        if (sync) {
          var c = new u8(6);
          c[0] = this.s.r >> 3;
          var ep = wfblk(c, (this.s.r & 7) + 1, et);
          this.s.r = 0;
          this.ondata(c.subarray(0, ep >> 3), false);
        }
      };
      return Deflate2;
    }();
    exports.Deflate = Deflate;
    var AsyncDeflate = /* @__PURE__ */ function() {
      function AsyncDeflate2(opts, cb) {
        astrmify([
          bDflt,
          function() {
            return [Deflate];
          }
        ], this, StrmOpt.call(this, opts, cb), function(o) {
          return new Deflate(o);
        }, 6, 1);
      }
      return AsyncDeflate2;
    }();
    exports.AsyncDeflate = AsyncDeflate;
    function deflate(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bDflt
      ], function(ev) {
        return pbf(deflateSync(ev.data[0], ev.data[1]));
      }, 0, cb);
    }
    function deflateSync(data, opts) {
      return dopt(data, opts || {}, 0, 0);
    }
    var Inflate = /* @__PURE__ */ function() {
      function Inflate2(opts, cb) {
        if (typeof opts == "function")
          cb = opts, opts = {};
        this.ondata = cb;
        var dict = opts && opts.dictionary && opts.dictionary.subarray(-32768);
        this.s = { i: 0, b: dict ? dict.length : 0 };
        this.o = new u8(32768);
        this.p = new u8(0);
        if (dict)
          this.o.set(dict);
      }
      Inflate2.prototype.e = function(c) {
        if (!this.ondata)
          err(5);
        if (this.d)
          err(4);
        if (!this.p.length)
          this.p = c;
        else if (c.length) {
          var n = new u8(this.p.length + c.length);
          n.set(this.p), n.set(c, this.p.length), this.p = n;
        }
      };
      Inflate2.prototype.c = function(final) {
        this.s.i = +(this.d = final || false);
        var bts = this.s.b;
        var dt2 = inflt(this.p, this.s, this.o);
        this.ondata(slc(dt2, bts, this.s.b), this.d);
        this.o = new u8(dt2.buffer, dt2.byteOffset);
        if (this.s.b > 262144) {
          var w = this.o.subarray(this.s.b - 32768, this.s.b);
          if (this.o.length > 1048575)
            this.o = new u8(524288);
          this.o.set(w), this.s.b = 32768;
        }
        this.p = slc(this.p, this.s.p / 8 | 0), this.s.p &= 7;
      };
      Inflate2.prototype.push = function(chunk, final) {
        this.e(chunk), this.c(final);
      };
      return Inflate2;
    }();
    exports.Inflate = Inflate;
    var AsyncInflate = /* @__PURE__ */ function() {
      function AsyncInflate2(opts, cb) {
        astrmify([
          bInflt,
          function() {
            return [Inflate];
          }
        ], this, StrmOpt.call(this, opts, cb), function(o) {
          return new Inflate(o);
        }, 7, 0);
      }
      return AsyncInflate2;
    }();
    exports.AsyncInflate = AsyncInflate;
    function inflate(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bInflt
      ], function(ev) {
        return pbf(inflateSync(ev.data[0], gopt(ev.data[1])));
      }, 1, cb);
    }
    function inflateSync(data, opts) {
      return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
    }
    var Gzip = /* @__PURE__ */ function() {
      function Gzip2(opts, cb) {
        this.c = crc();
        this.l = 0;
        this.v = 1;
        Deflate.call(this, opts, cb);
      }
      Gzip2.prototype.push = function(chunk, final) {
        this.c.p(chunk);
        this.l += chunk.length;
        Deflate.prototype.push.call(this, chunk, final);
      };
      Gzip2.prototype.p = function(c, f) {
        var raw = dopt(c, this.o, this.v && gzhl(this.o), f && 8, this.s);
        if (this.v)
          gzh(raw, this.o), this.v = 0;
        if (f)
          wbytes(raw, raw.length - 8, this.c.d()), wbytes(raw, raw.length - 4, this.l);
        this.ondata(raw, f);
      };
      Gzip2.prototype.flush = function(sync) {
        Deflate.prototype.flush.call(this, sync);
      };
      return Gzip2;
    }();
    exports.Gzip = Gzip;
    exports.Compress = Gzip;
    var AsyncGzip = /* @__PURE__ */ function() {
      function AsyncGzip2(opts, cb) {
        astrmify([
          bDflt,
          gze,
          function() {
            return [Deflate, Gzip];
          }
        ], this, StrmOpt.call(this, opts, cb), function(o) {
          return new Gzip(o);
        }, 8, 1);
      }
      return AsyncGzip2;
    }();
    exports.AsyncGzip = AsyncGzip;
    exports.AsyncCompress = AsyncGzip;
    function gzip(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bDflt,
        gze,
        function() {
          return [gzipSync];
        }
      ], function(ev) {
        return pbf(gzipSync(ev.data[0], ev.data[1]));
      }, 2, cb);
    }
    function gzipSync(data, opts) {
      if (!opts)
        opts = {};
      var c = crc(), l = data.length;
      c.p(data);
      var d = dopt(data, opts, gzhl(opts), 8), s = d.length;
      return gzh(d, opts), wbytes(d, s - 8, c.d()), wbytes(d, s - 4, l), d;
    }
    var Gunzip = /* @__PURE__ */ function() {
      function Gunzip2(opts, cb) {
        this.v = 1;
        this.r = 0;
        Inflate.call(this, opts, cb);
      }
      Gunzip2.prototype.push = function(chunk, final) {
        for (; ; ) {
          Inflate.prototype.e.call(this, chunk);
          this.r += chunk.length;
          if (this.v) {
            var p = this.p.subarray(this.v - 1);
            var s = p.length > 3 ? gzs(p) : 4;
            if (s > p.length) {
              if (!final)
                return;
            } else if (this.v > 1 && this.onmember) {
              this.onmember(this.r - p.length);
            }
            this.p = p.subarray(s), this.v = 0;
          }
          Inflate.prototype.c.call(this, 0);
          if (!this.s.f || this.s.l)
            break;
          this.v = shft(this.s.p) + 9;
          this.s = { i: 0 };
          this.o = new u8(0);
          chunk = new u8(0);
        }
        if (final) {
          Inflate.prototype.c.call(this, final);
        }
      };
      return Gunzip2;
    }();
    exports.Gunzip = Gunzip;
    var AsyncGunzip = /* @__PURE__ */ function() {
      function AsyncGunzip2(opts, cb) {
        var _this = this;
        astrmify([
          bInflt,
          guze,
          function() {
            return [Inflate, Gunzip];
          }
        ], this, StrmOpt.call(this, opts, cb), function(o) {
          var strm = new Gunzip(o);
          strm.onmember = function(offset) {
            return postMessage(offset);
          };
          return strm;
        }, 9, 0, function(offset) {
          return _this.onmember && _this.onmember(offset);
        });
      }
      return AsyncGunzip2;
    }();
    exports.AsyncGunzip = AsyncGunzip;
    function gunzip2(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bInflt,
        guze,
        function() {
          return [gunzipSync];
        }
      ], function(ev) {
        return pbf(gunzipSync(ev.data[0], ev.data[1]));
      }, 3, cb);
    }
    function gunzipSync(data, opts) {
      var st2 = gzs(data), sc = data.length - st2 - 8, su = gzl(data);
      if (sc < 0 || su > sc * 1032)
        err(6, "invalid gzip data");
      return inflt(data.subarray(st2, -8), { i: 2 }, opts && opts.out || new u8(su), opts && opts.dictionary);
    }
    var Zlib = /* @__PURE__ */ function() {
      function Zlib2(opts, cb) {
        this.c = adler();
        this.v = 1;
        Deflate.call(this, opts, cb);
      }
      Zlib2.prototype.push = function(chunk, final) {
        this.c.p(chunk);
        Deflate.prototype.push.call(this, chunk, final);
      };
      Zlib2.prototype.p = function(c, f) {
        var raw = dopt(c, this.o, this.v && (this.o.dictionary ? 6 : 2), f && 4, this.s);
        if (this.v)
          zlh(raw, this.o), this.v = 0;
        if (f)
          wbytes(raw, raw.length - 4, this.c.d());
        this.ondata(raw, f);
      };
      Zlib2.prototype.flush = function(sync) {
        Deflate.prototype.flush.call(this, sync);
      };
      return Zlib2;
    }();
    exports.Zlib = Zlib;
    var AsyncZlib = /* @__PURE__ */ function() {
      function AsyncZlib2(opts, cb) {
        astrmify([
          bDflt,
          zle,
          function() {
            return [Deflate, Zlib];
          }
        ], this, StrmOpt.call(this, opts, cb), function(o) {
          return new Zlib(o);
        }, 10, 1);
      }
      return AsyncZlib2;
    }();
    exports.AsyncZlib = AsyncZlib;
    function zlib(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bDflt,
        zle,
        function() {
          return [zlibSync];
        }
      ], function(ev) {
        return pbf(zlibSync(ev.data[0], ev.data[1]));
      }, 4, cb);
    }
    function zlibSync(data, opts) {
      if (!opts)
        opts = {};
      var a = adler();
      a.p(data);
      var d = dopt(data, opts, opts.dictionary ? 6 : 2, 4);
      return zlh(d, opts), wbytes(d, d.length - 4, a.d()), d;
    }
    var Unzlib = /* @__PURE__ */ function() {
      function Unzlib2(opts, cb) {
        Inflate.call(this, opts, cb);
        this.v = opts && opts.dictionary ? 2 : 1;
      }
      Unzlib2.prototype.push = function(chunk, final) {
        Inflate.prototype.e.call(this, chunk);
        if (this.v) {
          if (this.p.length < 6 && !final)
            return;
          this.p = this.p.subarray(zls(this.p, this.v - 1)), this.v = 0;
        }
        if (final) {
          if (this.p.length < 4)
            err(6, "invalid zlib data");
          this.p = this.p.subarray(0, -4);
        }
        Inflate.prototype.c.call(this, final);
      };
      return Unzlib2;
    }();
    exports.Unzlib = Unzlib;
    var AsyncUnzlib = /* @__PURE__ */ function() {
      function AsyncUnzlib2(opts, cb) {
        astrmify([
          bInflt,
          zule,
          function() {
            return [Inflate, Unzlib];
          }
        ], this, StrmOpt.call(this, opts, cb), function(o) {
          return new Unzlib(o);
        }, 11, 0);
      }
      return AsyncUnzlib2;
    }();
    exports.AsyncUnzlib = AsyncUnzlib;
    function unzlib(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bInflt,
        zule,
        function() {
          return [unzlibSync];
        }
      ], function(ev) {
        return pbf(unzlibSync(ev.data[0], gopt(ev.data[1])));
      }, 5, cb);
    }
    function unzlibSync(data, opts) {
      return inflt(data.subarray(zls(data, opts && opts.dictionary), -4), { i: 2 }, opts && opts.out, opts && opts.dictionary);
    }
    var Decompress = /* @__PURE__ */ function() {
      function Decompress2(opts, cb) {
        this.o = StrmOpt.call(this, opts, cb) || {};
        this.G = Gunzip;
        this.I = Inflate;
        this.Z = Unzlib;
      }
      Decompress2.prototype.i = function() {
        var _this = this;
        this.s.ondata = function(dat, final) {
          _this.ondata(dat, final);
        };
      };
      Decompress2.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        if (!this.s) {
          if (this.p && this.p.length) {
            var n = new u8(this.p.length + chunk.length);
            n.set(this.p), n.set(chunk, this.p.length);
            this.p = n;
          } else
            this.p = chunk;
          if (this.p.length > 2 || final) {
            this.s = this.p[0] == 31 && this.p[1] == 139 && this.p[2] == 8 ? new this.G(this.o) : (this.p[0] & 15) != 8 || this.p[0] >> 4 > 7 || (this.p[0] << 8 | this.p[1]) % 31 ? new this.I(this.o) : new this.Z(this.o);
            this.i();
            this.s.push(this.p, final);
            this.p = null;
          }
        } else
          this.s.push(chunk, final);
      };
      return Decompress2;
    }();
    exports.Decompress = Decompress;
    var AsyncDecompress = /* @__PURE__ */ function() {
      function AsyncDecompress2(opts, cb) {
        Decompress.call(this, opts, cb);
        this.queuedSize = 0;
        this.G = AsyncGunzip;
        this.I = AsyncInflate;
        this.Z = AsyncUnzlib;
      }
      AsyncDecompress2.prototype.i = function() {
        var _this = this;
        this.s.ondata = function(err2, dat, final) {
          _this.ondata(err2, dat, final);
        };
        this.s.ondrain = function(size) {
          _this.queuedSize -= size;
          if (_this.ondrain)
            _this.ondrain(size);
        };
      };
      AsyncDecompress2.prototype.push = function(chunk, final) {
        this.queuedSize += chunk.length;
        Decompress.prototype.push.call(this, chunk, final);
      };
      return AsyncDecompress2;
    }();
    exports.AsyncDecompress = AsyncDecompress;
    function decompress(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return data[0] == 31 && data[1] == 139 && data[2] == 8 ? gunzip2(data, opts, cb) : (data[0] & 15) != 8 || data[0] >> 4 > 7 || (data[0] << 8 | data[1]) % 31 ? inflate(data, opts, cb) : unzlib(data, opts, cb);
    }
    function decompressSync(data, opts) {
      return data[0] == 31 && data[1] == 139 && data[2] == 8 ? gunzipSync(data, opts) : (data[0] & 15) != 8 || data[0] >> 4 > 7 || (data[0] << 8 | data[1]) % 31 ? inflateSync(data, opts) : unzlibSync(data, opts);
    }
    var fltn = function(d, p, t, o) {
      for (var k in d) {
        var val = d[k], n = p + k, op = o;
        if (Array.isArray(val))
          op = mrg(o, val[1]), val = val[0];
        if (ArrayBuffer.isView(val))
          t[n] = [val, op];
        else {
          t[n += "/"] = [new u8(0), op];
          fltn(val, n, t, o);
        }
      }
    };
    var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
    var td2 = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
    var tds = 0;
    try {
      td2.decode(et, { stream: true });
      tds = 1;
    } catch (e) {
    }
    var dutf8 = function(d) {
      for (var r = "", i2 = 0; ; ) {
        var c = d[i2++];
        var eb = (c > 127) + (c > 223) + (c > 239);
        if (i2 + eb > d.length)
          return { s: r, r: slc(d, i2 - 1) };
        if (!eb)
          r += String.fromCharCode(c);
        else if (eb == 3) {
          c = ((c & 15) << 18 | (d[i2++] & 63) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
        } else if (eb & 1)
          r += String.fromCharCode((c & 31) << 6 | d[i2++] & 63);
        else
          r += String.fromCharCode((c & 15) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63);
      }
    };
    var DecodeUTF8 = /* @__PURE__ */ function() {
      function DecodeUTF82(cb) {
        this.ondata = cb;
        if (tds)
          this.t = new TextDecoder();
        else
          this.p = et;
      }
      DecodeUTF82.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        final = !!final;
        if (this.t) {
          this.ondata(this.t.decode(chunk, { stream: true }), final);
          if (final) {
            if (this.t.decode().length)
              err(8);
            this.t = null;
          }
          return;
        }
        if (!this.p)
          err(4);
        var dat = new u8(this.p.length + chunk.length);
        dat.set(this.p);
        dat.set(chunk, this.p.length);
        var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
        if (final) {
          if (r.length)
            err(8);
          this.p = null;
        } else
          this.p = r;
        this.ondata(s, final);
      };
      return DecodeUTF82;
    }();
    exports.DecodeUTF8 = DecodeUTF8;
    var EncodeUTF8 = /* @__PURE__ */ function() {
      function EncodeUTF82(cb) {
        this.ondata = cb;
        this.p = "";
      }
      EncodeUTF82.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        if (this.d)
          err(4);
        chunk = this.p + chunk;
        if (chunk && !final) {
          var end = chunk.length - ((chunk.charCodeAt(chunk.length - 1) & 64512) == 55296);
          this.p = chunk.slice(end);
          chunk = chunk.slice(0, end);
        }
        this.ondata(strToU8(chunk), this.d = final || false);
      };
      return EncodeUTF82;
    }();
    exports.EncodeUTF8 = EncodeUTF8;
    function strToU8(str, latin1) {
      if (latin1) {
        var ar_1 = new u8(str.length);
        for (var i2 = 0; i2 < str.length; ++i2)
          ar_1[i2] = str.charCodeAt(i2);
        return ar_1;
      }
      if (te)
        return te.encode(str);
      var l = str.length;
      var ar2 = new u8(str.length + (str.length >> 1));
      var ai2 = 0;
      var w = function(v) {
        ar2[ai2++] = v;
      };
      for (var i2 = 0; i2 < l; ++i2) {
        if (ai2 + 5 > ar2.length) {
          var n = new u8(ai2 + 8 + (l - i2 << 1));
          n.set(ar2);
          ar2 = n;
        }
        var c = str.charCodeAt(i2);
        if (c < 128 || latin1)
          w(c);
        else if (c < 2048)
          w(192 | c >> 6), w(128 | c & 63);
        else if (c > 55295 && c < 57344)
          c = 65536 + ((c & 1023) << 10) | str.charCodeAt(++i2) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
        else
          w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
      }
      return slc(ar2, 0, ai2);
    }
    function strFromU8(dat, latin1) {
      if (latin1) {
        var r = "";
        for (var i2 = 0; i2 < dat.length; i2 += 16384)
          r += String.fromCharCode.apply(null, dat.subarray(i2, i2 + 16384));
        return r;
      } else if (td2) {
        return td2.decode(dat);
      } else {
        var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
        if (r.length)
          err(8);
        return s;
      }
    }
    var dbf = function(l) {
      return l == 1 ? 3 : l < 6 ? 2 : l == 9 ? 1 : 0;
    };
    var slzh = function(d, b) {
      return b + 30 + b2(d, b + 26) + b2(d, b + 28);
    };
    var dzs = function(d, u, c) {
      return u ? strFromU8(d) : c ? c(d) : strFromU8(d, true);
    };
    var rzd = function(e) {
      return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
    };
    var zh = function(d, b, c) {
      var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn2 = dzs(d.subarray(b + 46, b + 46 + fnl), b2(d, b + 8) & 2048, c), es2 = b + 46 + fnl;
      var _a2 = z64hs(d, es2, efl, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a2[0], su = _a2[1], off = _a2[2];
      return [b2(d, b + 10), rzd(b4(d, b + 12)), sc, su, fn2, es2 + efl + b2(d, b + 32), b4(d, b + 38), off];
    };
    var z64hs = function(d, b, l, sc, su, off) {
      var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
      var nf = nsc + nsu + noff;
      if (nf) {
        for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
          if (b2(d, b) == 1) {
            return [
              nsc ? b8(d, b + 4 + 8 * nsu) : sc,
              nsu ? b8(d, b + 4) : su,
              noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
              1
            ];
          }
        }
      }
      return [sc, su, off, 0];
    };
    var exfl = function(ex) {
      var le = 0;
      if (ex) {
        for (var k in ex) {
          var l = ex[k].length;
          le += l + 4;
        }
      }
      if (le > 65535)
        err(9);
      return le;
    };
    var z64es = function(su, sc, lh) {
      return Math.max(su, sc, lh) > 4294967295 ? lh < 0 ? 20 : 28 : 0;
    };
    var wzh = function(d, b, f, fn2, u, c, ce, co) {
      var fl2 = fn2.length, col = co && co.length;
      var ex = f.extra, su = f.size;
      if (ex && ex[1])
        err(9);
      wbytes(d, b, ce >= 0 ? 33639248 : 67324752), b += 4;
      if (ce >= 0)
        d[b++] = 20, d[b++] = f.os;
      d[b] = 20, b += 2;
      d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
      d[b++] = f.compression, d[b++] = f.compression >> 8;
      var dt2 = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt2.getFullYear() - 1980;
      if (y < 0 || y > 119)
        err(10);
      wbytes(d, b, y << 25 | dt2.getMonth() + 1 << 21 | dt2.getDate() << 16 | dt2.getHours() << 11 | dt2.getMinutes() << 5 | dt2.getSeconds() >> 1), b += 4;
      if (c >= 0) {
        var z64s = z64es(su, c, ce);
        if (z64s) {
          var z64e = new u8(z64s - 4);
          ex = mrg(ex || {}, { 1: z64e });
          wbytes8(z64e, 0, su);
          wbytes8(z64e, 8, c);
          if (ce >= 0) {
            wbytes8(z64e, 16, ce);
            ce = 4294967295;
          }
          su = c = 4294967295;
        }
        wbytes(d, b, f.crc);
        wbytes(d, b + 4, c);
        wbytes(d, b + 8, su);
      }
      wbytes(d, b + 12, fl2);
      wbytes(d, b + 14, exfl(ex)), b += 16;
      if (ce >= 0) {
        wbytes(d, b, col);
        wbytes(d, b + 6, f.attrs);
        wbytes(d, b + 10, ce), b += 14;
      }
      d.set(fn2, b);
      b += fl2;
      for (var k in ex) {
        var exf = ex[k], l = exf.length;
        wbytes(d, b, +k);
        wbytes(d, b + 2, l);
        d.set(exf, b + 4), b += 4 + l;
      }
      if (col)
        d.set(co, b), b += col;
      return b;
    };
    var zfl = function(c, e) {
      return c > 65535 || e > 4294967295 ? 98 : 22;
    };
    var wzf = function(o, b, p, c, d, e) {
      if (c > 65535 || e > 4294967295) {
        wbytes(o, b, 101075792);
        o[b + 4] = 44;
        o[b + 12] = o[b + 14] = 45;
        wbytes8(o, b + 24, c);
        wbytes8(o, b + 32, c);
        wbytes8(o, b + 40, d);
        wbytes8(o, b + 48, e);
        wbytes(o, b + 56, 117853008);
        wbytes8(o, b + 64, b + p);
        o[b + 72] = 1;
        c = 65535, d = e = 4294967295, b += 76;
      }
      wbytes(o, b, 101010256);
      wbytes(o, b + 8, c);
      wbytes(o, b + 10, c);
      wbytes(o, b + 12, d);
      wbytes(o, b + 16, e);
    };
    var ZipPassThrough = /* @__PURE__ */ function() {
      function ZipPassThrough2(filename) {
        this.filename = filename;
        this.c = crc();
        this.size = 0;
        this.compression = 0;
      }
      ZipPassThrough2.prototype.process = function(chunk, final) {
        this.ondata(null, chunk, final);
      };
      ZipPassThrough2.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        this.c.p(chunk);
        this.size += chunk.length;
        if (final)
          this.crc = this.c.d();
        this.process(chunk, final || false);
      };
      return ZipPassThrough2;
    }();
    exports.ZipPassThrough = ZipPassThrough;
    var ZipDeflate = /* @__PURE__ */ function() {
      function ZipDeflate2(filename, opts) {
        var _this = this;
        if (!opts)
          opts = {};
        ZipPassThrough.call(this, filename);
        this.d = new Deflate(opts, function(dat, final) {
          _this.ondata(null, dat, final);
        });
        this.compression = 8;
        this.flag = dbf(opts.level);
      }
      ZipDeflate2.prototype.process = function(chunk, final) {
        try {
          this.d.push(chunk, final);
        } catch (e) {
          this.ondata(e, null, null);
        }
      };
      ZipDeflate2.prototype.push = function(chunk, final) {
        ZipPassThrough.prototype.push.call(this, chunk, final);
      };
      return ZipDeflate2;
    }();
    exports.ZipDeflate = ZipDeflate;
    var AsyncZipDeflate = /* @__PURE__ */ function() {
      function AsyncZipDeflate2(filename, opts) {
        var _this = this;
        if (!opts)
          opts = {};
        ZipPassThrough.call(this, filename);
        this.d = new AsyncDeflate(opts, function(err2, dat, final) {
          _this.ondata(err2, dat, final);
        });
        this.compression = 8;
        this.flag = dbf(opts.level);
        this.terminate = this.d.terminate;
      }
      AsyncZipDeflate2.prototype.process = function(chunk, final) {
        this.d.push(chunk, final);
      };
      AsyncZipDeflate2.prototype.push = function(chunk, final) {
        ZipPassThrough.prototype.push.call(this, chunk, final);
      };
      return AsyncZipDeflate2;
    }();
    exports.AsyncZipDeflate = AsyncZipDeflate;
    var Zip = /* @__PURE__ */ function() {
      function Zip2(cb) {
        this.ondata = cb;
        this.u = [];
        this.d = 1;
      }
      Zip2.prototype.add = function(file) {
        var _this = this;
        if (!this.ondata)
          err(5);
        try {
          if (this.d & 2)
            err(4 + (this.d & 1) * 8);
          var f = strToU8(file.filename), fl_1 = f.length;
          var com = file.comment, o = com && strToU8(com), ol = o ? o.length : 0;
          var u = fl_1 != file.filename.length || o && com.length != ol;
          var hl_1 = fl_1 + exfl(file.extra) + 30;
          if (fl_1 > 65535)
            err(11);
          if (ol > 65535)
            err(15);
          var header = new u8(hl_1);
          wzh(header, 0, file, f, u, -1, -1);
          var chks_1 = [header];
          var pAll_1 = function() {
            for (var _i = 0, chks_2 = chks_1; _i < chks_2.length; _i++) {
              var chk = chks_2[_i];
              _this.ondata(null, chk, false);
            }
            chks_1 = [];
          };
          var tr_1 = this.d;
          this.d = 0;
          var ind_1 = this.u.length;
          var uf_1 = mrg(file, {
            f,
            u,
            o,
            t: function() {
              if (file.terminate)
                file.terminate();
            },
            r: function() {
              pAll_1();
              if (tr_1) {
                var nxt = _this.u[ind_1 + 1];
                if (nxt)
                  mt(nxt.r);
                else
                  _this.d = 1;
              }
              tr_1 = 1;
            }
          });
          var cl_1 = 0;
          file.ondata = function(err2, dat, final) {
            if (err2) {
              _this.ondata(err2, dat, final);
              _this.terminate();
            } else {
              cl_1 += dat.length;
              chks_1.push(dat);
              if (final) {
                var z64 = Math.max(cl_1, file.size) > 4294967295;
                var dd = new u8(z64 ? 24 : 16);
                wbytes(dd, 0, 134695760);
                wbytes(dd, 4, file.crc);
                wbytes8(dd, 8, cl_1);
                wbytes8(dd, z64 ? 16 : 12, file.size);
                chks_1.push(dd);
                uf_1.c = cl_1, uf_1.b = hl_1 + cl_1 + dd.length, uf_1.crc = file.crc, uf_1.size = file.size;
                if (tr_1)
                  uf_1.r();
                tr_1 = 1;
              } else if (tr_1)
                pAll_1();
            }
          };
          this.u.push(uf_1);
        } catch (e) {
          this.ondata(e, null, null);
        }
      };
      Zip2.prototype.end = function() {
        var _this = this;
        if (this.d & 2) {
          this.ondata(err(4 + (this.d & 1) * 8, 0, 1), null, null);
          return;
        }
        if (this.d)
          this.e();
        else
          this.u.push({
            r: function() {
              if (!(_this.d & 1))
                return;
              _this.u.splice(-1, 1);
              _this.e();
            },
            t: function() {
            }
          });
        this.d = 3;
      };
      Zip2.prototype.e = function() {
        var bt = 0, l = 0, tl = 0, p = 0;
        for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
          var f = _a2[_i];
          tl += 46 + f.f.length + exfl(f.extra) + z64es(f.size, f.c, p) + (f.o ? f.o.length : 0), p += f.b;
        }
        var out = new u8(tl + zfl(this.u.length, p));
        for (var _b2 = 0, _c2 = this.u; _b2 < _c2.length; _b2++) {
          var f = _c2[_b2];
          bt = wzh(out, bt, f, f.f, f.u, f.c, l, f.o), l += f.b;
        }
        wzf(out, bt, p, this.u.length, tl, l);
        this.ondata(null, out, true);
        this.d = 2;
      };
      Zip2.prototype.terminate = function() {
        for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
          var f = _a2[_i];
          f.t();
        }
        this.d = 2;
      };
      return Zip2;
    }();
    exports.Zip = Zip;
    function zip(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      var r = /* @__PURE__ */ Object.create(null);
      fltn(data, "", r, opts);
      var k = Object.keys(r);
      var lft = k.length, o = 0, tot = 0;
      var slft = lft, files = new Array(lft);
      var term = [];
      var tAll = function() {
        for (var i3 = 0; i3 < term.length; ++i3)
          term[i3]();
      };
      var cbd = function(a, b) {
        mt(function() {
          cb(a, b);
        });
      };
      mt(function() {
        cbd = cb;
      });
      var cbf = function() {
        var out = new u8(tot + zfl(slft, o)), oe2 = o, cdl = tot - o;
        for (var i3 = 0; i3 < slft; ++i3) {
          var f = files[i3];
          try {
            out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
            o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
          } catch (e) {
            return cbd(e, null);
          }
        }
        wzf(out, o, 0, files.length, cdl, oe2);
        cbd(null, out);
      };
      if (!lft)
        cbf();
      var _loop_1 = function(i3) {
        var fn2 = k[i3];
        var _a2 = r[fn2], file = _a2[0], p = _a2[1];
        var c = crc(), size = file.length;
        c.p(file);
        var f = strToU8(fn2), s = f.length;
        var com = p.comment, m = com && strToU8(com), ms2 = m ? m.length : 0;
        var exl;
        var compression = p.level == 0 ? 0 : 8;
        var cbl = function(e, d) {
          if (e) {
            i3 = slft;
            tAll();
            cbd(e, null);
          } else {
            var l = d.length;
            files[i3] = mrg(p, {
              size,
              crc: c.d(),
              c: d,
              f,
              m,
              u: s != fn2.length || m && com.length != ms2,
              o,
              compression
            });
            var linc = 30 + s + exl + z64es(size, l, -1) + l;
            tot += linc + 46 + s + exl + z64es(size, l, o) + ms2;
            o += linc;
            if (!--lft)
              cbf();
          }
        };
        try {
          exl = exfl(p.extra);
          if (s > 65535)
            err(11);
          if (ms2 > 65535)
            err(15);
          if (!compression)
            cbl(null, file);
          else if (size < 16e4)
            mt(function() {
              try {
                cbl(null, deflateSync(file, p));
              } catch (e) {
                cbl(e, null);
              }
            });
          else
            term.push(deflate(file, p, cbl));
        } catch (e) {
          cbl(e, null);
        }
        out_i_1 = i3;
      };
      var out_i_1;
      for (var i2 = 0; i2 < slft; ++i2) {
        _loop_1(i2);
        i2 = out_i_1;
      }
      return tAll;
    }
    function zipSync(data, opts) {
      if (!opts)
        opts = {};
      var r = /* @__PURE__ */ Object.create(null);
      var files = [];
      fltn(data, "", r, opts);
      var o = 0;
      var tot = 0;
      for (var fn2 in r) {
        var _a2 = r[fn2], file = _a2[0], p = _a2[1];
        var compression = p.level == 0 ? 0 : 8;
        var f = strToU8(fn2), s = f.length;
        var com = p.comment, m = com && strToU8(com), ms2 = m ? m.length : 0;
        var exl = exfl(p.extra);
        if (s > 65535)
          err(11);
        if (ms2 > 65535)
          err(15);
        var d = compression ? deflateSync(file, p) : file, l = d.length;
        var c = crc();
        c.p(file);
        files.push(mrg(p, {
          size: file.length,
          crc: c.d(),
          c: d,
          f,
          m,
          u: s != fn2.length || m && com.length != ms2,
          o,
          compression
        }));
        var linc = 30 + s + exl + z64es(file.length, l, -1) + l;
        tot += linc + 46 + s + exl + z64es(file.length, l, o) + ms2;
        o += linc;
      }
      var out = new u8(tot + zfl(files.length, o)), oe2 = o, cdl = tot - o;
      for (var i2 = 0; i2 < files.length; ++i2) {
        var f = files[i2];
        out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
        o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
      }
      wzf(out, o, 0, files.length, cdl, oe2);
      return out;
    }
    var UnzipPassThrough = /* @__PURE__ */ function() {
      function UnzipPassThrough2() {
      }
      UnzipPassThrough2.prototype.push = function(chunk, final) {
        this.ondata(null, chunk, final);
      };
      UnzipPassThrough2.compression = 0;
      return UnzipPassThrough2;
    }();
    exports.UnzipPassThrough = UnzipPassThrough;
    var UnzipInflate = /* @__PURE__ */ function() {
      function UnzipInflate2() {
        var _this = this;
        this.i = new Inflate(function(dat, final) {
          _this.ondata(null, dat, final);
        });
      }
      UnzipInflate2.prototype.push = function(chunk, final) {
        try {
          this.i.push(chunk, final);
        } catch (e) {
          this.ondata(e, null, null);
        }
      };
      UnzipInflate2.compression = 8;
      return UnzipInflate2;
    }();
    exports.UnzipInflate = UnzipInflate;
    var AsyncUnzipInflate = /* @__PURE__ */ function() {
      function AsyncUnzipInflate2(_, sz) {
        var _this = this;
        if (sz < 32e4) {
          this.i = new Inflate(function(dat, final) {
            _this.ondata(null, dat, final);
          });
        } else {
          this.i = new AsyncInflate(function(err2, dat, final) {
            _this.ondata(err2, dat, final);
          });
          this.terminate = this.i.terminate;
        }
      }
      AsyncUnzipInflate2.prototype.push = function(chunk, final) {
        if (this.i.terminate)
          chunk = slc(chunk, 0);
        try {
          this.i.push(chunk, final);
        } catch (e) {
          this.ondata(e, null, null);
        }
      };
      AsyncUnzipInflate2.compression = 8;
      return AsyncUnzipInflate2;
    }();
    exports.AsyncUnzipInflate = AsyncUnzipInflate;
    var Unzip = /* @__PURE__ */ function() {
      function Unzip2(cb) {
        this.onfile = cb;
        this.k = [[]];
        this.o = {
          0: UnzipPassThrough
        };
        this.c = 0;
        this.p = et;
      }
      Unzip2.prototype.push = function(chunk, final) {
        var _this = this;
        if (!this.onfile)
          err(5);
        if (!this.p)
          err(4);
        for (; ; ) {
          if (this.c > 0) {
            var len = Math.min(this.c, chunk.length);
            var toAdd = chunk.subarray(0, len);
            this.c -= len;
            if (this.d)
              this.d.push(toAdd, !this.c);
            else
              this.k[0].push(toAdd);
            chunk = chunk.subarray(len);
            if (!chunk.length)
              break;
          } else {
            var f = 0, i2 = 0, is2 = void 0, buf = void 0;
            if (!this.p.length)
              buf = chunk;
            else if (!chunk.length)
              buf = this.p;
            else {
              buf = new u8(this.p.length + chunk.length);
              buf.set(this.p), buf.set(chunk, this.p.length);
            }
            var l = buf.length, oc = this.c, add = oc && this.d;
            var _loop_2 = function() {
              var sig = b4(buf, i2);
              if (sig == 67324752) {
                f = 1, is2 = i2;
                this_1.d = null;
                this_1.c = 0;
                var bf = b2(buf, i2 + 6), cmp_1 = b2(buf, i2 + 8), u = bf & 2048, dd = bf & 8, fnl = b2(buf, i2 + 26), es2 = b2(buf, i2 + 28);
                if (l > i2 + 30 + fnl + es2) {
                  var chks_3 = [];
                  this_1.k[1] = this_1.k[0];
                  this_1.k[0] = chks_3;
                  f = 2;
                  var mtm = rzd(b4(buf, i2 + 10)), lsc = b4(buf, i2 + 18), lsu = b4(buf, i2 + 22);
                  var fn_1 = dzs(buf.subarray(i2 + 30, i2 += 30 + fnl), u, this_1.filenameDecoder);
                  var _a2 = z64hs(buf, i2, es2, lsc, lsu, 0), sc_1 = _a2[0], su_1 = _a2[1], z64 = _a2[3];
                  if (dd)
                    sc_1 = -1 - z64;
                  i2 += es2;
                  this_1.c = sc_1;
                  var d_1;
                  var file_1 = {
                    name: fn_1,
                    compression: cmp_1,
                    mtime: mtm,
                    start: function() {
                      if (!file_1.ondata)
                        err(5);
                      if (!sc_1)
                        file_1.ondata(null, et, true);
                      else {
                        var ctr = _this.o[cmp_1];
                        if (!ctr)
                          file_1.ondata(err(14, "unknown compression type " + cmp_1, 1), null, null);
                        d_1 = sc_1 < 0 ? new ctr(fn_1) : new ctr(fn_1, sc_1, su_1);
                        d_1.ondata = function(err2, dat3, final2) {
                          file_1.ondata(err2, dat3, final2);
                        };
                        for (var _i = 0, chks_4 = chks_3; _i < chks_4.length; _i++) {
                          var dat2 = chks_4[_i];
                          d_1.push(dat2, false);
                        }
                        if (_this.k[0] == chks_3 && _this.c)
                          _this.d = d_1;
                        else
                          d_1.push(et, true);
                      }
                    },
                    terminate: function() {
                      if (d_1 && d_1.terminate)
                        d_1.terminate();
                    }
                  };
                  if (sc_1 >= 0)
                    file_1.size = sc_1, file_1.originalSize = su_1;
                  this_1.onfile(file_1);
                }
                return "break";
              } else if (oc) {
                if (sig == 134695760) {
                  is2 = i2 += 12 + (oc == -2 && 8), f = 3, this_1.c = 0;
                  return "break";
                } else if (sig == 33639248) {
                  is2 = i2, f = 3, this_1.c = 0;
                  return "break";
                }
              }
            };
            var this_1 = this;
            for (; i2 < l - 4; ++i2) {
              var state_1 = _loop_2();
              if (state_1 === "break")
                break;
            }
            this.p = et;
            if (oc < 0) {
              var dat = f ? buf.subarray(0, is2 - 12 - (oc == -2 && 8) - (b4(buf, is2 - 16) == 134695760 && 4)) : buf.subarray(0, i2);
              if (add)
                add.push(dat, !!f);
              else
                this.k[+(f == 2)].push(dat);
            }
            chunk = buf.subarray(i2);
            if (f < 2) {
              this.p = chunk;
              break;
            }
          }
        }
        if (final) {
          if (this.c)
            err(13);
          this.p = null;
        }
      };
      Unzip2.prototype.register = function(decoder) {
        this.o[decoder.compression] = decoder;
      };
      return Unzip2;
    }();
    exports.Unzip = Unzip;
    var mt = typeof queueMicrotask == "function" ? queueMicrotask : typeof setTimeout == "function" ? setTimeout : function(fn2) {
      fn2();
    };
    function unzip(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      var term = [];
      var tAll = function() {
        for (var i3 = 0; i3 < term.length; ++i3)
          term[i3]();
      };
      var files = /* @__PURE__ */ Object.create(null);
      var cbd = function(a, b) {
        mt(function() {
          cb(a, b);
        });
      };
      mt(function() {
        cbd = cb;
      });
      var l = data.length;
      var e = l - 22;
      for (; b4(data, e) != 101010256; --e) {
        if (e < 0 || l - e > 65558) {
          cbd(err(13, 0, 1), null);
          return tAll;
        }
      }
      ;
      var lft = b2(data, e + 8);
      var o = b4(data, e + 16);
      if (b4(data, e - 20) == 117853008) {
        var ze = b8(data, e - 12);
        if (b4(data, ze) == 101075792) {
          lft = b4(data, ze + 32);
          o = b8(data, ze + 48);
        }
      }
      if (lft) {
        var slft_1 = lft;
        var fltr = opts && opts.filter;
        var fnd = opts && opts.filenameDecoder;
        var _loop_3 = function(i3) {
          var fn2;
          var cbl = function(e2, d) {
            if (e2) {
              i3 = slft_1;
              tAll();
              cbd(e2, null);
            } else {
              if (d)
                files[fn2] = d;
              if (!--lft)
                cbd(null, files);
            }
          };
          try {
            var _a2 = zh(data, o, fnd), c = _a2[0], mtm = _a2[1], sc_2 = _a2[2], su_2 = _a2[3], tfn = _a2[4], no = _a2[5], ea = _a2[6], off = _a2[7], b_1 = slzh(data, off);
            fn2 = tfn;
            o = no;
            if (o > l || b_1 + sc_2 > l || c == 8 && su_2 > sc_2 * 1032)
              err(13);
            if (!fltr || fltr({
              name: fn2,
              compression: c,
              mtime: mtm,
              attrs: ea,
              size: sc_2,
              originalSize: su_2
            })) {
              if (!c)
                cbl(null, slc(data, b_1, b_1 + sc_2));
              else if (c == 8) {
                if (su_2 < 524288 || sc_2 > 0.8 * su_2)
                  mt(function() {
                    try {
                      cbl(null, inflateSync(data.subarray(b_1, b_1 + sc_2), { out: new u8(su_2) }));
                    } catch (e2) {
                      cbl(e2, null);
                    }
                  });
                else
                  term.push(inflate(slc(data, b_1, b_1 + sc_2), { size: su_2, consume: true }, cbl));
              } else
                err(14, "unknown compression type " + c);
            } else
              cbl(null, null);
          } catch (e2) {
            cbl(e2, null);
          }
          out_i_2 = i3;
        };
        var out_i_2;
        for (var i2 = 0; i2 < slft_1; ++i2) {
          _loop_3(i2);
          i2 = out_i_2;
        }
      } else
        cbd(null, files);
      return tAll;
    }
    function unzipSync(data, opts) {
      var files = /* @__PURE__ */ Object.create(null);
      var l = data.length;
      var e = l - 22;
      for (; b4(data, e) != 101010256; --e) {
        if (e < 0 || l - e > 65558)
          err(13);
      }
      ;
      var c = b2(data, e + 8);
      var o = b4(data, e + 16);
      if (b4(data, e - 20) == 117853008) {
        var ze = b8(data, e - 12);
        if (b4(data, ze) == 101075792) {
          c = b4(data, ze + 32);
          o = b8(data, ze + 48);
        }
      }
      if (!c)
        return files;
      var fltr = opts && opts.filter;
      var fnd = opts && opts.filenameDecoder;
      for (var i2 = 0; i2 < c; ++i2) {
        var _a2 = zh(data, o, fnd), c_1 = _a2[0], mtm = _a2[1], sc = _a2[2], su = _a2[3], fn2 = _a2[4], no = _a2[5], ea = _a2[6], off = _a2[7], b = slzh(data, off);
        o = no;
        if (o > l || b + sc > l || c_1 == 8 && su > sc * 1032)
          err(13);
        if (!fltr || fltr({
          name: fn2,
          compression: c_1,
          mtime: mtm,
          attrs: ea,
          size: sc,
          originalSize: su
        })) {
          if (!c_1)
            files[fn2] = slc(data, b, b + sc);
          else if (c_1 == 8)
            files[fn2] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
          else
            err(14, "unknown compression type " + c_1);
        }
      }
      return files;
    }
  }
});

// node_modules/nifti-reader-js/dist/src/nifti-extension.js
var require_nifti_extension = __commonJS({
  "node_modules/nifti-reader-js/dist/src/nifti-extension.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NIFTIEXTENSION = void 0;
    var NIFTIEXTENSION = class {
      esize;
      ecode;
      edata;
      littleEndian;
      constructor(esize, ecode, edata, littleEndian) {
        if (esize % 16 != 0) {
          throw new Error("This does not appear to be a NIFTI extension");
        }
        this.esize = esize;
        this.ecode = ecode;
        this.edata = edata;
        this.littleEndian = littleEndian;
      }
      /**
       * Returns extension as ArrayBuffer.
       * @returns {ArrayBuffer}
       */
      toArrayBuffer() {
        let byteArray = new Uint8Array(this.esize);
        let data = new Uint8Array(this.edata);
        byteArray.set(data, 8);
        let view = new DataView(byteArray.buffer);
        view.setInt32(0, this.esize, this.littleEndian);
        view.setInt32(4, this.ecode, this.littleEndian);
        return byteArray.buffer;
      }
    };
    exports.NIFTIEXTENSION = NIFTIEXTENSION;
  }
});

// node_modules/nifti-reader-js/dist/src/utilities.js
var require_utilities = __commonJS({
  "node_modules/nifti-reader-js/dist/src/utilities.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Utils = void 0;
    var nifti_extension_1 = require_nifti_extension();
    var Utils = class _Utils {
      /*** Static Pseudo-constants ***/
      static crcTable = null;
      static GUNZIP_MAGIC_COOKIE1 = 31;
      static GUNZIP_MAGIC_COOKIE2 = 139;
      /*** Static methods ***/
      static getStringAt(data, start, end) {
        var str = "", ctr, ch;
        for (ctr = start; ctr < end; ctr += 1) {
          ch = data.getUint8(ctr);
          if (ch !== 0) {
            str += String.fromCharCode(ch);
          }
        }
        return str;
      }
      static getByteAt = function(data, start) {
        return data.getUint8(start);
      };
      static getShortAt = function(data, start, littleEndian) {
        return data.getInt16(start, littleEndian);
      };
      static getIntAt(data, start, littleEndian) {
        return data.getInt32(start, littleEndian);
      }
      static getFloatAt(data, start, littleEndian) {
        return data.getFloat32(start, littleEndian);
      }
      static getDoubleAt(data, start, littleEndian) {
        return data.getFloat64(start, littleEndian);
      }
      static getInt64At(dataView, index, littleEndian) {
        const low = dataView.getUint32(index, littleEndian);
        const high = dataView.getInt32(index + 4, littleEndian);
        let result;
        if (littleEndian) {
          result = high * 2 ** 32 + low;
        } else {
          result = low * 2 ** 32 + high;
        }
        if (high < 0) {
          result += -1 * 2 ** 32 * 2 ** 32;
        }
        return result;
      }
      static getExtensionsAt(data, start, littleEndian, voxOffset) {
        let extensions = [];
        let extensionByteIndex = start;
        while (extensionByteIndex < voxOffset) {
          let extensionLittleEndian = littleEndian;
          let esize = _Utils.getIntAt(data, extensionByteIndex, littleEndian);
          if (!esize) {
            break;
          }
          if (esize + extensionByteIndex > voxOffset) {
            extensionLittleEndian = !extensionLittleEndian;
            esize = _Utils.getIntAt(data, extensionByteIndex, extensionLittleEndian);
            if (esize + extensionByteIndex > voxOffset) {
              throw new Error("This does not appear to be a valid NIFTI extension");
            }
          }
          if (esize % 16 != 0) {
            throw new Error("This does not appear to be a NIFTI extension");
          }
          let ecode = _Utils.getIntAt(data, extensionByteIndex + 4, extensionLittleEndian);
          let edata = data.buffer.slice(extensionByteIndex + 8, extensionByteIndex + esize);
          console.log("extensionByteIndex: " + (extensionByteIndex + 8) + " esize: " + esize);
          console.log(edata);
          let extension = new nifti_extension_1.NIFTIEXTENSION(esize, ecode, edata, extensionLittleEndian);
          extensions.push(extension);
          extensionByteIndex += esize;
        }
        return extensions;
      }
      static toArrayBuffer(buffer) {
        var ab, view, i;
        ab = new ArrayBuffer(buffer.length);
        view = new Uint8Array(ab);
        for (i = 0; i < buffer.length; i += 1) {
          view[i] = buffer[i];
        }
        return ab;
      }
      static isString(obj) {
        return typeof obj === "string" || obj instanceof String;
      }
      static formatNumber(num, shortFormat = void 0) {
        let val;
        if (_Utils.isString(num)) {
          val = Number(num);
        } else {
          val = num;
        }
        if (shortFormat) {
          val = val.toPrecision(5);
        } else {
          val = val.toPrecision(7);
        }
        return parseFloat(val);
      }
      // http://stackoverflow.com/questions/18638900/javascript-crc32
      static makeCRCTable() {
        let c;
        let crcTable = [];
        for (var n = 0; n < 256; n++) {
          c = n;
          for (var k = 0; k < 8; k++) {
            c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
          }
          crcTable[n] = c;
        }
        return crcTable;
      }
      static crc32(dataView) {
        if (!_Utils.crcTable) {
          _Utils.crcTable = _Utils.makeCRCTable();
        }
        const crcTable = _Utils.crcTable;
        let crc = 0 ^ -1;
        for (var i = 0; i < dataView.byteLength; i++) {
          crc = crc >>> 8 ^ crcTable[(crc ^ dataView.getUint8(i)) & 255];
        }
        return (crc ^ -1) >>> 0;
      }
    };
    exports.Utils = Utils;
  }
});

// node_modules/nifti-reader-js/dist/src/nifti1.js
var require_nifti1 = __commonJS({
  "node_modules/nifti-reader-js/dist/src/nifti1.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NIFTI1 = void 0;
    var utilities_1 = require_utilities();
    var NIFTI1 = class _NIFTI1 {
      littleEndian = false;
      dim_info = 0;
      dims = [];
      intent_p1 = 0;
      intent_p2 = 0;
      intent_p3 = 0;
      intent_code = 0;
      datatypeCode = 0;
      numBitsPerVoxel = 0;
      slice_start = 0;
      slice_end = 0;
      slice_code = 0;
      pixDims = [];
      vox_offset = 0;
      scl_slope = 1;
      scl_inter = 0;
      xyzt_units = 0;
      cal_max = 0;
      cal_min = 0;
      slice_duration = 0;
      toffset = 0;
      description = "";
      aux_file = "";
      intent_name = "";
      qform_code = 0;
      sform_code = 0;
      quatern_a = 0;
      quatern_b = 0;
      quatern_c = 0;
      quatern_d = 0;
      qoffset_x = 0;
      qoffset_y = 0;
      qoffset_z = 0;
      affine = [
        [1, 0, 0, 0],
        [0, 1, 0, 0],
        [0, 0, 1, 0],
        [0, 0, 0, 1]
      ];
      qfac = 1;
      quatern_R;
      magic = "0";
      isHDR = false;
      extensionFlag = [0, 0, 0, 0];
      extensionSize = 0;
      extensionCode = 0;
      extensions = [];
      /*** Static Pseudo-constants ***/
      // datatype codes
      static TYPE_NONE = 0;
      static TYPE_BINARY = 1;
      static TYPE_UINT8 = 2;
      static TYPE_INT16 = 4;
      static TYPE_INT32 = 8;
      static TYPE_FLOAT32 = 16;
      static TYPE_COMPLEX64 = 32;
      static TYPE_FLOAT64 = 64;
      static TYPE_RGB24 = 128;
      static TYPE_INT8 = 256;
      static TYPE_UINT16 = 512;
      static TYPE_UINT32 = 768;
      static TYPE_INT64 = 1024;
      static TYPE_UINT64 = 1280;
      static TYPE_FLOAT128 = 1536;
      static TYPE_COMPLEX128 = 1792;
      static TYPE_COMPLEX256 = 2048;
      // transform codes
      static XFORM_UNKNOWN = 0;
      static XFORM_SCANNER_ANAT = 1;
      static XFORM_ALIGNED_ANAT = 2;
      static XFORM_TALAIRACH = 3;
      static XFORM_MNI_152 = 4;
      // unit codes
      static SPATIAL_UNITS_MASK = 7;
      static TEMPORAL_UNITS_MASK = 56;
      static UNITS_UNKNOWN = 0;
      static UNITS_METER = 1;
      static UNITS_MM = 2;
      static UNITS_MICRON = 3;
      static UNITS_SEC = 8;
      static UNITS_MSEC = 16;
      static UNITS_USEC = 24;
      static UNITS_HZ = 32;
      static UNITS_PPM = 40;
      static UNITS_RADS = 48;
      // nifti1 codes
      static MAGIC_COOKIE = 348;
      static STANDARD_HEADER_SIZE = 348;
      static MAGIC_NUMBER_LOCATION = 344;
      static MAGIC_NUMBER = [110, 43, 49];
      // n+1 (.nii)
      static MAGIC_NUMBER2 = [110, 105, 49];
      // ni1 (.hdr/.img)
      static EXTENSION_HEADER_SIZE = 8;
      /*** Prototype Methods ***/
      /**
       * Reads the header data.
       * @param {ArrayBuffer} data
       */
      readHeader(data) {
        var rawData = new DataView(data), magicCookieVal = utilities_1.Utils.getIntAt(rawData, 0, this.littleEndian), ctr, ctrOut, ctrIn, index;
        if (magicCookieVal !== _NIFTI1.MAGIC_COOKIE) {
          this.littleEndian = true;
          magicCookieVal = utilities_1.Utils.getIntAt(rawData, 0, this.littleEndian);
        }
        if (magicCookieVal !== _NIFTI1.MAGIC_COOKIE) {
          throw new Error("This does not appear to be a NIFTI file!");
        }
        this.dim_info = utilities_1.Utils.getByteAt(rawData, 39);
        for (ctr = 0; ctr < 8; ctr += 1) {
          index = 40 + ctr * 2;
          this.dims[ctr] = utilities_1.Utils.getShortAt(rawData, index, this.littleEndian);
        }
        this.intent_p1 = utilities_1.Utils.getFloatAt(rawData, 56, this.littleEndian);
        this.intent_p2 = utilities_1.Utils.getFloatAt(rawData, 60, this.littleEndian);
        this.intent_p3 = utilities_1.Utils.getFloatAt(rawData, 64, this.littleEndian);
        this.intent_code = utilities_1.Utils.getShortAt(rawData, 68, this.littleEndian);
        this.datatypeCode = utilities_1.Utils.getShortAt(rawData, 70, this.littleEndian);
        this.numBitsPerVoxel = utilities_1.Utils.getShortAt(rawData, 72, this.littleEndian);
        this.slice_start = utilities_1.Utils.getShortAt(rawData, 74, this.littleEndian);
        for (ctr = 0; ctr < 8; ctr += 1) {
          index = 76 + ctr * 4;
          this.pixDims[ctr] = utilities_1.Utils.getFloatAt(rawData, index, this.littleEndian);
        }
        this.vox_offset = utilities_1.Utils.getFloatAt(rawData, 108, this.littleEndian);
        this.scl_slope = utilities_1.Utils.getFloatAt(rawData, 112, this.littleEndian);
        this.scl_inter = utilities_1.Utils.getFloatAt(rawData, 116, this.littleEndian);
        this.slice_end = utilities_1.Utils.getShortAt(rawData, 120, this.littleEndian);
        this.slice_code = utilities_1.Utils.getByteAt(rawData, 122);
        this.xyzt_units = utilities_1.Utils.getByteAt(rawData, 123);
        this.cal_max = utilities_1.Utils.getFloatAt(rawData, 124, this.littleEndian);
        this.cal_min = utilities_1.Utils.getFloatAt(rawData, 128, this.littleEndian);
        this.slice_duration = utilities_1.Utils.getFloatAt(rawData, 132, this.littleEndian);
        this.toffset = utilities_1.Utils.getFloatAt(rawData, 136, this.littleEndian);
        this.description = utilities_1.Utils.getStringAt(rawData, 148, 228);
        this.aux_file = utilities_1.Utils.getStringAt(rawData, 228, 252);
        this.qform_code = utilities_1.Utils.getShortAt(rawData, 252, this.littleEndian);
        this.sform_code = utilities_1.Utils.getShortAt(rawData, 254, this.littleEndian);
        this.quatern_b = utilities_1.Utils.getFloatAt(rawData, 256, this.littleEndian);
        this.quatern_c = utilities_1.Utils.getFloatAt(rawData, 260, this.littleEndian);
        this.quatern_d = utilities_1.Utils.getFloatAt(rawData, 264, this.littleEndian);
        this.quatern_a = Math.sqrt(1 - (Math.pow(this.quatern_b, 2) + Math.pow(this.quatern_c, 2) + Math.pow(this.quatern_d, 2)));
        this.qoffset_x = utilities_1.Utils.getFloatAt(rawData, 268, this.littleEndian);
        this.qoffset_y = utilities_1.Utils.getFloatAt(rawData, 272, this.littleEndian);
        this.qoffset_z = utilities_1.Utils.getFloatAt(rawData, 276, this.littleEndian);
        if (this.qform_code < 1 && this.sform_code < 1) {
          this.affine[0][0] = this.pixDims[1];
          this.affine[1][1] = this.pixDims[2];
          this.affine[2][2] = this.pixDims[3];
        }
        if (this.qform_code > 0 && this.sform_code < this.qform_code) {
          const a = this.quatern_a;
          const b = this.quatern_b;
          const c = this.quatern_c;
          const d = this.quatern_d;
          this.qfac = this.pixDims[0] === 0 ? 1 : this.pixDims[0];
          this.quatern_R = [
            [
              a * a + b * b - c * c - d * d,
              2 * b * c - 2 * a * d,
              2 * b * d + 2 * a * c
            ],
            [
              2 * b * c + 2 * a * d,
              a * a + c * c - b * b - d * d,
              2 * c * d - 2 * a * b
            ],
            [
              2 * b * d - 2 * a * c,
              2 * c * d + 2 * a * b,
              a * a + d * d - c * c - b * b
            ]
          ];
          for (ctrOut = 0; ctrOut < 3; ctrOut += 1) {
            for (ctrIn = 0; ctrIn < 3; ctrIn += 1) {
              this.affine[ctrOut][ctrIn] = this.quatern_R[ctrOut][ctrIn] * this.pixDims[ctrIn + 1];
              if (ctrIn === 2) {
                this.affine[ctrOut][ctrIn] *= this.qfac;
              }
            }
          }
          this.affine[0][3] = this.qoffset_x;
          this.affine[1][3] = this.qoffset_y;
          this.affine[2][3] = this.qoffset_z;
        } else if (this.sform_code > 0) {
          for (ctrOut = 0; ctrOut < 3; ctrOut += 1) {
            for (ctrIn = 0; ctrIn < 4; ctrIn += 1) {
              index = 280 + (ctrOut * 4 + ctrIn) * 4;
              this.affine[ctrOut][ctrIn] = utilities_1.Utils.getFloatAt(rawData, index, this.littleEndian);
            }
          }
        }
        this.affine[3][0] = 0;
        this.affine[3][1] = 0;
        this.affine[3][2] = 0;
        this.affine[3][3] = 1;
        this.intent_name = utilities_1.Utils.getStringAt(rawData, 328, 344);
        this.magic = utilities_1.Utils.getStringAt(rawData, 344, 348);
        this.isHDR = this.magic === String.fromCharCode.apply(null, _NIFTI1.MAGIC_NUMBER2);
        if (rawData.byteLength > _NIFTI1.MAGIC_COOKIE) {
          this.extensionFlag[0] = utilities_1.Utils.getByteAt(rawData, 348);
          this.extensionFlag[1] = utilities_1.Utils.getByteAt(rawData, 348 + 1);
          this.extensionFlag[2] = utilities_1.Utils.getByteAt(rawData, 348 + 2);
          this.extensionFlag[3] = utilities_1.Utils.getByteAt(rawData, 348 + 3);
          let isExtensionCapable = true;
          if (!this.isHDR && this.vox_offset <= 352)
            isExtensionCapable = false;
          if (rawData.byteLength <= 352 + 16)
            isExtensionCapable = false;
          if (isExtensionCapable && this.extensionFlag[0]) {
            this.extensions = utilities_1.Utils.getExtensionsAt(rawData, this.getExtensionLocation(), this.littleEndian, this.vox_offset);
            this.extensionSize = this.extensions[0].esize;
            this.extensionCode = this.extensions[0].ecode;
          }
        }
      }
      /**
       * Returns a formatted string of header fields.
       * @returns {string}
       */
      toFormattedString() {
        var fmt = utilities_1.Utils.formatNumber, string = "";
        string += "Dim Info = " + this.dim_info + "\n";
        string += "Image Dimensions (1-8): " + this.dims[0] + ", " + this.dims[1] + ", " + this.dims[2] + ", " + this.dims[3] + ", " + this.dims[4] + ", " + this.dims[5] + ", " + this.dims[6] + ", " + this.dims[7] + "\n";
        string += "Intent Parameters (1-3): " + this.intent_p1 + ", " + this.intent_p2 + ", " + this.intent_p3 + "\n";
        string += "Intent Code = " + this.intent_code + "\n";
        string += "Datatype = " + this.datatypeCode + " (" + this.getDatatypeCodeString(this.datatypeCode) + ")\n";
        string += "Bits Per Voxel = " + this.numBitsPerVoxel + "\n";
        string += "Slice Start = " + this.slice_start + "\n";
        string += "Voxel Dimensions (1-8): " + fmt(this.pixDims[0]) + ", " + fmt(this.pixDims[1]) + ", " + fmt(this.pixDims[2]) + ", " + fmt(this.pixDims[3]) + ", " + fmt(this.pixDims[4]) + ", " + fmt(this.pixDims[5]) + ", " + fmt(this.pixDims[6]) + ", " + fmt(this.pixDims[7]) + "\n";
        string += "Image Offset = " + this.vox_offset + "\n";
        string += "Data Scale:  Slope = " + fmt(this.scl_slope) + "  Intercept = " + fmt(this.scl_inter) + "\n";
        string += "Slice End = " + this.slice_end + "\n";
        string += "Slice Code = " + this.slice_code + "\n";
        string += "Units Code = " + this.xyzt_units + " (" + this.getUnitsCodeString(_NIFTI1.SPATIAL_UNITS_MASK & this.xyzt_units) + ", " + this.getUnitsCodeString(_NIFTI1.TEMPORAL_UNITS_MASK & this.xyzt_units) + ")\n";
        string += "Display Range:  Max = " + fmt(this.cal_max) + "  Min = " + fmt(this.cal_min) + "\n";
        string += "Slice Duration = " + this.slice_duration + "\n";
        string += "Time Axis Shift = " + this.toffset + "\n";
        string += 'Description: "' + this.description + '"\n';
        string += 'Auxiliary File: "' + this.aux_file + '"\n';
        string += "Q-Form Code = " + this.qform_code + " (" + this.getTransformCodeString(this.qform_code) + ")\n";
        string += "S-Form Code = " + this.sform_code + " (" + this.getTransformCodeString(this.sform_code) + ")\n";
        string += "Quaternion Parameters:  b = " + fmt(this.quatern_b) + "  c = " + fmt(this.quatern_c) + "  d = " + fmt(this.quatern_d) + "\n";
        string += "Quaternion Offsets:  x = " + this.qoffset_x + "  y = " + this.qoffset_y + "  z = " + this.qoffset_z + "\n";
        string += "S-Form Parameters X: " + fmt(this.affine[0][0]) + ", " + fmt(this.affine[0][1]) + ", " + fmt(this.affine[0][2]) + ", " + fmt(this.affine[0][3]) + "\n";
        string += "S-Form Parameters Y: " + fmt(this.affine[1][0]) + ", " + fmt(this.affine[1][1]) + ", " + fmt(this.affine[1][2]) + ", " + fmt(this.affine[1][3]) + "\n";
        string += "S-Form Parameters Z: " + fmt(this.affine[2][0]) + ", " + fmt(this.affine[2][1]) + ", " + fmt(this.affine[2][2]) + ", " + fmt(this.affine[2][3]) + "\n";
        string += 'Intent Name: "' + this.intent_name + '"\n';
        if (this.extensionFlag[0]) {
          string += "Extension: Size = " + this.extensionSize + "  Code = " + this.extensionCode + "\n";
        }
        return string;
      }
      /**
       * Returns a human-readable string of datatype.
       * @param {number} code
       * @returns {string}
       */
      getDatatypeCodeString = function(code) {
        if (code === _NIFTI1.TYPE_UINT8) {
          return "1-Byte Unsigned Integer";
        } else if (code === _NIFTI1.TYPE_INT16) {
          return "2-Byte Signed Integer";
        } else if (code === _NIFTI1.TYPE_INT32) {
          return "4-Byte Signed Integer";
        } else if (code === _NIFTI1.TYPE_FLOAT32) {
          return "4-Byte Float";
        } else if (code === _NIFTI1.TYPE_FLOAT64) {
          return "8-Byte Float";
        } else if (code === _NIFTI1.TYPE_RGB24) {
          return "RGB";
        } else if (code === _NIFTI1.TYPE_INT8) {
          return "1-Byte Signed Integer";
        } else if (code === _NIFTI1.TYPE_UINT16) {
          return "2-Byte Unsigned Integer";
        } else if (code === _NIFTI1.TYPE_UINT32) {
          return "4-Byte Unsigned Integer";
        } else if (code === _NIFTI1.TYPE_INT64) {
          return "8-Byte Signed Integer";
        } else if (code === _NIFTI1.TYPE_UINT64) {
          return "8-Byte Unsigned Integer";
        } else {
          return "Unknown";
        }
      };
      /**
       * Returns a human-readable string of transform type.
       * @param {number} code
       * @returns {string}
       */
      getTransformCodeString = function(code) {
        if (code === _NIFTI1.XFORM_SCANNER_ANAT) {
          return "Scanner";
        } else if (code === _NIFTI1.XFORM_ALIGNED_ANAT) {
          return "Aligned";
        } else if (code === _NIFTI1.XFORM_TALAIRACH) {
          return "Talairach";
        } else if (code === _NIFTI1.XFORM_MNI_152) {
          return "MNI";
        } else {
          return "Unknown";
        }
      };
      /**
       * Returns a human-readable string of spatial and temporal units.
       * @param {number} code
       * @returns {string}
       */
      getUnitsCodeString = function(code) {
        if (code === _NIFTI1.UNITS_METER) {
          return "Meters";
        } else if (code === _NIFTI1.UNITS_MM) {
          return "Millimeters";
        } else if (code === _NIFTI1.UNITS_MICRON) {
          return "Microns";
        } else if (code === _NIFTI1.UNITS_SEC) {
          return "Seconds";
        } else if (code === _NIFTI1.UNITS_MSEC) {
          return "Milliseconds";
        } else if (code === _NIFTI1.UNITS_USEC) {
          return "Microseconds";
        } else if (code === _NIFTI1.UNITS_HZ) {
          return "Hz";
        } else if (code === _NIFTI1.UNITS_PPM) {
          return "PPM";
        } else if (code === _NIFTI1.UNITS_RADS) {
          return "Rads";
        } else {
          return "Unknown";
        }
      };
      /**
       * Returns the qform matrix.
       * @returns {Array.<Array.<number>>}
       */
      getQformMat() {
        return this.convertNiftiQFormToNiftiSForm(this.quatern_b, this.quatern_c, this.quatern_d, this.qoffset_x, this.qoffset_y, this.qoffset_z, this.pixDims[1], this.pixDims[2], this.pixDims[3], this.pixDims[0]);
      }
      /**
       * Converts qform to an affine.  (See http://nifti.nimh.nih.gov/pub/dist/src/niftilib/nifti1_io.c)
       * @param {number} qb
       * @param {number} qc
       * @param {number} qd
       * @param {number} qx
       * @param {number} qy
       * @param {number} qz
       * @param {number} dx
       * @param {number} dy
       * @param {number} dz
       * @param {number} qfac
       * @returns {Array.<Array.<number>>}
       */
      convertNiftiQFormToNiftiSForm(qb, qc2, qd, qx, qy, qz, dx, dy, dz, qfac) {
        var R = [
          [0, 0, 0, 0],
          [0, 0, 0, 0],
          [0, 0, 0, 0],
          [0, 0, 0, 0]
        ], a, b = qb, c = qc2, d = qd, xd, yd, zd;
        R[3][0] = R[3][1] = R[3][2] = 0;
        R[3][3] = 1;
        a = 1 - (b * b + c * c + d * d);
        if (a < 1e-7) {
          a = 1 / Math.sqrt(b * b + c * c + d * d);
          b *= a;
          c *= a;
          d *= a;
          a = 0;
        } else {
          a = Math.sqrt(a);
        }
        xd = dx > 0 ? dx : 1;
        yd = dy > 0 ? dy : 1;
        zd = dz > 0 ? dz : 1;
        if (qfac < 0) {
          zd = -zd;
        }
        R[0][0] = (a * a + b * b - c * c - d * d) * xd;
        R[0][1] = 2 * (b * c - a * d) * yd;
        R[0][2] = 2 * (b * d + a * c) * zd;
        R[1][0] = 2 * (b * c + a * d) * xd;
        R[1][1] = (a * a + c * c - b * b - d * d) * yd;
        R[1][2] = 2 * (c * d - a * b) * zd;
        R[2][0] = 2 * (b * d - a * c) * xd;
        R[2][1] = 2 * (c * d + a * b) * yd;
        R[2][2] = (a * a + d * d - c * c - b * b) * zd;
        R[0][3] = qx;
        R[1][3] = qy;
        R[2][3] = qz;
        return R;
      }
      /**
       * Converts sform to an orientation string (e.g., XYZ+--).  (See http://nifti.nimh.nih.gov/pub/dist/src/niftilib/nifti1_io.c)
       * @param {Array.<Array.<number>>} R
       * @returns {string}
       */
      convertNiftiSFormToNEMA(R) {
        var xi, xj, xk, yi, yj, yk, zi, zj, zk, val, detQ, detP, i, j, k, p, q, r, ibest, jbest, kbest, pbest, qbest, rbest, M, vbest, Q, P, iChar, jChar, kChar, iSense, jSense, kSense;
        k = 0;
        Q = [
          [0, 0, 0],
          [0, 0, 0],
          [0, 0, 0]
        ];
        P = [
          [0, 0, 0],
          [0, 0, 0],
          [0, 0, 0]
        ];
        xi = R[0][0];
        xj = R[0][1];
        xk = R[0][2];
        yi = R[1][0];
        yj = R[1][1];
        yk = R[1][2];
        zi = R[2][0];
        zj = R[2][1];
        zk = R[2][2];
        val = Math.sqrt(xi * xi + yi * yi + zi * zi);
        if (val === 0) {
          return null;
        }
        xi /= val;
        yi /= val;
        zi /= val;
        val = Math.sqrt(xj * xj + yj * yj + zj * zj);
        if (val === 0) {
          return null;
        }
        xj /= val;
        yj /= val;
        zj /= val;
        val = xi * xj + yi * yj + zi * zj;
        if (Math.abs(val) > 1e-4) {
          xj -= val * xi;
          yj -= val * yi;
          zj -= val * zi;
          val = Math.sqrt(xj * xj + yj * yj + zj * zj);
          if (val === 0) {
            return null;
          }
          xj /= val;
          yj /= val;
          zj /= val;
        }
        val = Math.sqrt(xk * xk + yk * yk + zk * zk);
        if (val === 0) {
          xk = yi * zj - zi * yj;
          yk = zi * xj - zj * xi;
          zk = xi * yj - yi * xj;
        } else {
          xk /= val;
          yk /= val;
          zk /= val;
        }
        val = xi * xk + yi * yk + zi * zk;
        if (Math.abs(val) > 1e-4) {
          xk -= val * xi;
          yk -= val * yi;
          zk -= val * zi;
          val = Math.sqrt(xk * xk + yk * yk + zk * zk);
          if (val === 0) {
            return null;
          }
          xk /= val;
          yk /= val;
          zk /= val;
        }
        val = xj * xk + yj * yk + zj * zk;
        if (Math.abs(val) > 1e-4) {
          xk -= val * xj;
          yk -= val * yj;
          zk -= val * zj;
          val = Math.sqrt(xk * xk + yk * yk + zk * zk);
          if (val === 0) {
            return null;
          }
          xk /= val;
          yk /= val;
          zk /= val;
        }
        Q[0][0] = xi;
        Q[0][1] = xj;
        Q[0][2] = xk;
        Q[1][0] = yi;
        Q[1][1] = yj;
        Q[1][2] = yk;
        Q[2][0] = zi;
        Q[2][1] = zj;
        Q[2][2] = zk;
        detQ = this.nifti_mat33_determ(Q);
        if (detQ === 0) {
          return null;
        }
        vbest = -666;
        ibest = pbest = qbest = rbest = 1;
        jbest = 2;
        kbest = 3;
        for (i = 1; i <= 3; i += 1) {
          for (j = 1; j <= 3; j += 1) {
            if (i !== j) {
              for (k = 1; k <= 3; k += 1) {
                if (!(i === k || j === k)) {
                  P[0][0] = P[0][1] = P[0][2] = P[1][0] = P[1][1] = P[1][2] = P[2][0] = P[2][1] = P[2][2] = 0;
                  for (p = -1; p <= 1; p += 2) {
                    for (q = -1; q <= 1; q += 2) {
                      for (r = -1; r <= 1; r += 2) {
                        P[0][i - 1] = p;
                        P[1][j - 1] = q;
                        P[2][k - 1] = r;
                        detP = this.nifti_mat33_determ(P);
                        if (detP * detQ > 0) {
                          M = this.nifti_mat33_mul(P, Q);
                          val = M[0][0] + M[1][1] + M[2][2];
                          if (val > vbest) {
                            vbest = val;
                            ibest = i;
                            jbest = j;
                            kbest = k;
                            pbest = p;
                            qbest = q;
                            rbest = r;
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        iChar = jChar = kChar = iSense = jSense = kSense = "";
        switch (ibest * pbest) {
          case 1:
            iChar = "X";
            iSense = "+";
            break;
          case -1:
            iChar = "X";
            iSense = "-";
            break;
          case 2:
            iChar = "Y";
            iSense = "+";
            break;
          case -2:
            iChar = "Y";
            iSense = "-";
            break;
          case 3:
            iChar = "Z";
            iSense = "+";
            break;
          case -3:
            iChar = "Z";
            iSense = "-";
            break;
        }
        switch (jbest * qbest) {
          case 1:
            jChar = "X";
            jSense = "+";
            break;
          case -1:
            jChar = "X";
            jSense = "-";
            break;
          case 2:
            jChar = "Y";
            jSense = "+";
            break;
          case -2:
            jChar = "Y";
            jSense = "-";
            break;
          case 3:
            jChar = "Z";
            jSense = "+";
            break;
          case -3:
            jChar = "Z";
            jSense = "-";
            break;
        }
        switch (kbest * rbest) {
          case 1:
            kChar = "X";
            kSense = "+";
            break;
          case -1:
            kChar = "X";
            kSense = "-";
            break;
          case 2:
            kChar = "Y";
            kSense = "+";
            break;
          case -2:
            kChar = "Y";
            kSense = "-";
            break;
          case 3:
            kChar = "Z";
            kSense = "+";
            break;
          case -3:
            kChar = "Z";
            kSense = "-";
            break;
        }
        return iChar + jChar + kChar + iSense + jSense + kSense;
      }
      nifti_mat33_mul = function(A, B) {
        var C = [
          [0, 0, 0],
          [0, 0, 0],
          [0, 0, 0]
        ], i, j;
        for (i = 0; i < 3; i += 1) {
          for (j = 0; j < 3; j += 1) {
            C[i][j] = A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j];
          }
        }
        return C;
      };
      nifti_mat33_determ = function(R) {
        var r11, r12, r13, r21, r22, r23, r31, r32, r33;
        r11 = R[0][0];
        r12 = R[0][1];
        r13 = R[0][2];
        r21 = R[1][0];
        r22 = R[1][1];
        r23 = R[1][2];
        r31 = R[2][0];
        r32 = R[2][1];
        r33 = R[2][2];
        return r11 * r22 * r33 - r11 * r32 * r23 - r21 * r12 * r33 + r21 * r32 * r13 + r31 * r12 * r23 - r31 * r22 * r13;
      };
      /**
       * Returns the byte index of the extension.
       * @returns {number}
       */
      getExtensionLocation() {
        return _NIFTI1.MAGIC_COOKIE + 4;
      }
      /**
       * Returns the extension size.
       * @param {DataView} data
       * @returns {number}
       */
      getExtensionSize(data) {
        return utilities_1.Utils.getIntAt(data, this.getExtensionLocation(), this.littleEndian);
      }
      /**
       * Returns the extension code.
       * @param {DataView} data
       * @returns {number}
       */
      getExtensionCode(data) {
        return utilities_1.Utils.getIntAt(data, this.getExtensionLocation() + 4, this.littleEndian);
      }
      /**
       * Adds an extension
       * @param {NIFTIEXTENSION} extension
       * @param {number} index
       */
      addExtension(extension, index = -1) {
        if (index == -1) {
          this.extensions.push(extension);
        } else {
          this.extensions.splice(index, 0, extension);
        }
        this.vox_offset += extension.esize;
      }
      /**
       * Removes an extension
       * @param {number} index
       */
      removeExtension(index) {
        let extension = this.extensions[index];
        if (extension) {
          this.vox_offset -= extension.esize;
        }
        this.extensions.splice(index, 1);
      }
      /**
       * Returns header as ArrayBuffer.
       * @param {boolean} includeExtensions - should extension bytes be included
       * @returns {ArrayBuffer}
       */
      toArrayBuffer(includeExtensions = false) {
        const SHORT_SIZE = 2;
        const FLOAT32_SIZE = 4;
        let byteSize = 348 + 4;
        if (includeExtensions) {
          for (let extension of this.extensions) {
            byteSize += extension.esize;
          }
        }
        let byteArray = new Uint8Array(byteSize);
        let view = new DataView(byteArray.buffer);
        view.setInt32(0, 348, this.littleEndian);
        view.setUint8(39, this.dim_info);
        for (let i = 0; i < 8; i++) {
          view.setUint16(40 + SHORT_SIZE * i, this.dims[i], this.littleEndian);
        }
        view.setFloat32(56, this.intent_p1, this.littleEndian);
        view.setFloat32(60, this.intent_p2, this.littleEndian);
        view.setFloat32(64, this.intent_p3, this.littleEndian);
        view.setInt16(68, this.intent_code, this.littleEndian);
        view.setInt16(70, this.datatypeCode, this.littleEndian);
        view.setInt16(72, this.numBitsPerVoxel, this.littleEndian);
        view.setInt16(74, this.slice_start, this.littleEndian);
        for (let i = 0; i < 8; i++) {
          view.setFloat32(76 + FLOAT32_SIZE * i, this.pixDims[i], this.littleEndian);
        }
        view.setFloat32(108, this.vox_offset, this.littleEndian);
        view.setFloat32(112, this.scl_slope, this.littleEndian);
        view.setFloat32(116, this.scl_inter, this.littleEndian);
        view.setInt16(120, this.slice_end, this.littleEndian);
        view.setUint8(122, this.slice_code);
        view.setUint8(123, this.xyzt_units);
        view.setFloat32(124, this.cal_max, this.littleEndian);
        view.setFloat32(128, this.cal_min, this.littleEndian);
        view.setFloat32(132, this.slice_duration, this.littleEndian);
        view.setFloat32(136, this.toffset, this.littleEndian);
        byteArray.set(Buffer.from(this.description), 148);
        byteArray.set(Buffer.from(this.aux_file), 228);
        view.setInt16(252, this.qform_code, this.littleEndian);
        view.setInt16(254, this.sform_code, this.littleEndian);
        view.setFloat32(256, this.quatern_b, this.littleEndian);
        view.setFloat32(260, this.quatern_c, this.littleEndian);
        view.setFloat32(264, this.quatern_d, this.littleEndian);
        view.setFloat32(268, this.qoffset_x, this.littleEndian);
        view.setFloat32(272, this.qoffset_y, this.littleEndian);
        view.setFloat32(276, this.qoffset_z, this.littleEndian);
        const flattened = this.affine.flat();
        for (let i = 0; i < 12; i++) {
          view.setFloat32(280 + FLOAT32_SIZE * i, flattened[i], this.littleEndian);
        }
        byteArray.set(Buffer.from(this.intent_name), 328);
        byteArray.set(Buffer.from(this.magic), 344);
        if (includeExtensions) {
          byteArray.set(Uint8Array.from([1, 0, 0, 0]), 348);
          let extensionByteIndex = this.getExtensionLocation();
          for (const extension of this.extensions) {
            view.setInt32(extensionByteIndex, extension.esize, extension.littleEndian);
            view.setInt32(extensionByteIndex + 4, extension.ecode, extension.littleEndian);
            byteArray.set(new Uint8Array(extension.edata), extensionByteIndex + 8);
            extensionByteIndex += extension.esize;
          }
        } else {
          byteArray.set(new Uint8Array(4).fill(0), 348);
        }
        return byteArray.buffer;
      }
    };
    exports.NIFTI1 = NIFTI1;
  }
});

// node_modules/nifti-reader-js/dist/src/nifti2.js
var require_nifti2 = __commonJS({
  "node_modules/nifti-reader-js/dist/src/nifti2.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NIFTI2 = void 0;
    var nifti1_1 = require_nifti1();
    var utilities_1 = require_utilities();
    var NIFTI2 = class _NIFTI2 {
      littleEndian = false;
      dim_info = 0;
      dims = [];
      intent_p1 = 0;
      intent_p2 = 0;
      intent_p3 = 0;
      intent_code = 0;
      datatypeCode = 0;
      numBitsPerVoxel = 0;
      slice_start = 0;
      slice_end = 0;
      slice_code = 0;
      pixDims = [];
      vox_offset = 0;
      scl_slope = 1;
      scl_inter = 0;
      xyzt_units = 0;
      cal_max = 0;
      cal_min = 0;
      slice_duration = 0;
      toffset = 0;
      description = "";
      aux_file = "";
      intent_name = "";
      qform_code = 0;
      sform_code = 0;
      quatern_b = 0;
      quatern_c = 0;
      quatern_d = 0;
      qoffset_x = 0;
      qoffset_y = 0;
      qoffset_z = 0;
      affine = [
        [1, 0, 0, 0],
        [0, 1, 0, 0],
        [0, 0, 1, 0],
        [0, 0, 0, 1]
      ];
      magic = "0";
      extensionFlag = [0, 0, 0, 0];
      extensions = [];
      extensionSize = 0;
      extensionCode = 0;
      /*** Static Pseudo-constants ***/
      static MAGIC_COOKIE = 540;
      static MAGIC_NUMBER_LOCATION = 4;
      static MAGIC_NUMBER = [
        110,
        43,
        50,
        0,
        13,
        10,
        26,
        10
      ];
      // n+2\0
      static MAGIC_NUMBER2 = [
        110,
        105,
        50,
        0,
        13,
        10,
        26,
        10
      ];
      // ni2\0
      /*** Prototype Methods ***/
      /**
       * Reads the header data.
       * @param {ArrayBuffer} data
       */
      readHeader(data) {
        var rawData = new DataView(data), magicCookieVal = utilities_1.Utils.getIntAt(rawData, 0, this.littleEndian), ctr, ctrOut, ctrIn, index, array;
        if (magicCookieVal !== _NIFTI2.MAGIC_COOKIE) {
          this.littleEndian = true;
          magicCookieVal = utilities_1.Utils.getIntAt(rawData, 0, this.littleEndian);
        }
        if (magicCookieVal !== _NIFTI2.MAGIC_COOKIE) {
          throw new Error("This does not appear to be a NIFTI file!");
        }
        this.magic = utilities_1.Utils.getStringAt(rawData, 4, 12);
        this.datatypeCode = utilities_1.Utils.getShortAt(rawData, 12, this.littleEndian);
        this.numBitsPerVoxel = utilities_1.Utils.getShortAt(rawData, 14, this.littleEndian);
        for (ctr = 0; ctr < 8; ctr += 1) {
          index = 16 + ctr * 8;
          this.dims[ctr] = utilities_1.Utils.getInt64At(rawData, index, this.littleEndian);
        }
        this.intent_p1 = utilities_1.Utils.getDoubleAt(rawData, 80, this.littleEndian);
        this.intent_p2 = utilities_1.Utils.getDoubleAt(rawData, 88, this.littleEndian);
        this.intent_p3 = utilities_1.Utils.getDoubleAt(rawData, 96, this.littleEndian);
        for (ctr = 0; ctr < 8; ctr += 1) {
          index = 104 + ctr * 8;
          this.pixDims[ctr] = utilities_1.Utils.getDoubleAt(rawData, index, this.littleEndian);
        }
        this.vox_offset = utilities_1.Utils.getInt64At(rawData, 168, this.littleEndian);
        this.scl_slope = utilities_1.Utils.getDoubleAt(rawData, 176, this.littleEndian);
        this.scl_inter = utilities_1.Utils.getDoubleAt(rawData, 184, this.littleEndian);
        this.cal_max = utilities_1.Utils.getDoubleAt(rawData, 192, this.littleEndian);
        this.cal_min = utilities_1.Utils.getDoubleAt(rawData, 200, this.littleEndian);
        this.slice_duration = utilities_1.Utils.getDoubleAt(rawData, 208, this.littleEndian);
        this.toffset = utilities_1.Utils.getDoubleAt(rawData, 216, this.littleEndian);
        this.slice_start = utilities_1.Utils.getInt64At(rawData, 224, this.littleEndian);
        this.slice_end = utilities_1.Utils.getInt64At(rawData, 232, this.littleEndian);
        this.description = utilities_1.Utils.getStringAt(rawData, 240, 240 + 80);
        this.aux_file = utilities_1.Utils.getStringAt(rawData, 320, 320 + 24);
        this.qform_code = utilities_1.Utils.getIntAt(rawData, 344, this.littleEndian);
        this.sform_code = utilities_1.Utils.getIntAt(rawData, 348, this.littleEndian);
        this.quatern_b = utilities_1.Utils.getDoubleAt(rawData, 352, this.littleEndian);
        this.quatern_c = utilities_1.Utils.getDoubleAt(rawData, 360, this.littleEndian);
        this.quatern_d = utilities_1.Utils.getDoubleAt(rawData, 368, this.littleEndian);
        this.qoffset_x = utilities_1.Utils.getDoubleAt(rawData, 376, this.littleEndian);
        this.qoffset_y = utilities_1.Utils.getDoubleAt(rawData, 384, this.littleEndian);
        this.qoffset_z = utilities_1.Utils.getDoubleAt(rawData, 392, this.littleEndian);
        for (ctrOut = 0; ctrOut < 3; ctrOut += 1) {
          for (ctrIn = 0; ctrIn < 4; ctrIn += 1) {
            index = 400 + (ctrOut * 4 + ctrIn) * 8;
            this.affine[ctrOut][ctrIn] = utilities_1.Utils.getDoubleAt(rawData, index, this.littleEndian);
          }
        }
        this.affine[3][0] = 0;
        this.affine[3][1] = 0;
        this.affine[3][2] = 0;
        this.affine[3][3] = 1;
        this.slice_code = utilities_1.Utils.getIntAt(rawData, 496, this.littleEndian);
        this.xyzt_units = utilities_1.Utils.getIntAt(rawData, 500, this.littleEndian);
        this.intent_code = utilities_1.Utils.getIntAt(rawData, 504, this.littleEndian);
        this.intent_name = utilities_1.Utils.getStringAt(rawData, 508, 508 + 16);
        this.dim_info = utilities_1.Utils.getByteAt(rawData, 524);
        if (rawData.byteLength > _NIFTI2.MAGIC_COOKIE) {
          this.extensionFlag[0] = utilities_1.Utils.getByteAt(rawData, 540);
          this.extensionFlag[1] = utilities_1.Utils.getByteAt(rawData, 540 + 1);
          this.extensionFlag[2] = utilities_1.Utils.getByteAt(rawData, 540 + 2);
          this.extensionFlag[3] = utilities_1.Utils.getByteAt(rawData, 540 + 3);
          if (this.extensionFlag[0]) {
            this.extensions = utilities_1.Utils.getExtensionsAt(rawData, this.getExtensionLocation(), this.littleEndian, this.vox_offset);
            this.extensionSize = this.extensions[0].esize;
            this.extensionCode = this.extensions[0].ecode;
          }
        }
      }
      /**
       * Returns a formatted string of header fields.
       * @returns {string}
       */
      toFormattedString() {
        var fmt = utilities_1.Utils.formatNumber, string = "";
        string += "Datatype = " + +this.datatypeCode + " (" + this.getDatatypeCodeString(this.datatypeCode) + ")\n";
        string += "Bits Per Voxel =  = " + this.numBitsPerVoxel + "\n";
        string += "Image Dimensions (1-8): " + this.dims[0] + ", " + this.dims[1] + ", " + this.dims[2] + ", " + this.dims[3] + ", " + this.dims[4] + ", " + this.dims[5] + ", " + this.dims[6] + ", " + this.dims[7] + "\n";
        string += "Intent Parameters (1-3): " + this.intent_p1 + ", " + this.intent_p2 + ", " + this.intent_p3 + "\n";
        string += "Voxel Dimensions (1-8): " + fmt(this.pixDims[0]) + ", " + fmt(this.pixDims[1]) + ", " + fmt(this.pixDims[2]) + ", " + fmt(this.pixDims[3]) + ", " + fmt(this.pixDims[4]) + ", " + fmt(this.pixDims[5]) + ", " + fmt(this.pixDims[6]) + ", " + fmt(this.pixDims[7]) + "\n";
        string += "Image Offset = " + this.vox_offset + "\n";
        string += "Data Scale:  Slope = " + fmt(this.scl_slope) + "  Intercept = " + fmt(this.scl_inter) + "\n";
        string += "Display Range:  Max = " + fmt(this.cal_max) + "  Min = " + fmt(this.cal_min) + "\n";
        string += "Slice Duration = " + this.slice_duration + "\n";
        string += "Time Axis Shift = " + this.toffset + "\n";
        string += "Slice Start = " + this.slice_start + "\n";
        string += "Slice End = " + this.slice_end + "\n";
        string += 'Description: "' + this.description + '"\n';
        string += 'Auxiliary File: "' + this.aux_file + '"\n';
        string += "Q-Form Code = " + this.qform_code + " (" + this.getTransformCodeString(this.qform_code) + ")\n";
        string += "S-Form Code = " + this.sform_code + " (" + this.getTransformCodeString(this.sform_code) + ")\n";
        string += "Quaternion Parameters:  b = " + fmt(this.quatern_b) + "  c = " + fmt(this.quatern_c) + "  d = " + fmt(this.quatern_d) + "\n";
        string += "Quaternion Offsets:  x = " + this.qoffset_x + "  y = " + this.qoffset_y + "  z = " + this.qoffset_z + "\n";
        string += "S-Form Parameters X: " + fmt(this.affine[0][0]) + ", " + fmt(this.affine[0][1]) + ", " + fmt(this.affine[0][2]) + ", " + fmt(this.affine[0][3]) + "\n";
        string += "S-Form Parameters Y: " + fmt(this.affine[1][0]) + ", " + fmt(this.affine[1][1]) + ", " + fmt(this.affine[1][2]) + ", " + fmt(this.affine[1][3]) + "\n";
        string += "S-Form Parameters Z: " + fmt(this.affine[2][0]) + ", " + fmt(this.affine[2][1]) + ", " + fmt(this.affine[2][2]) + ", " + fmt(this.affine[2][3]) + "\n";
        string += "Slice Code = " + this.slice_code + "\n";
        string += "Units Code = " + this.xyzt_units + " (" + this.getUnitsCodeString(nifti1_1.NIFTI1.SPATIAL_UNITS_MASK & this.xyzt_units) + ", " + this.getUnitsCodeString(nifti1_1.NIFTI1.TEMPORAL_UNITS_MASK & this.xyzt_units) + ")\n";
        string += "Intent Code = " + this.intent_code + "\n";
        string += 'Intent Name: "' + this.intent_name + '"\n';
        string += "Dim Info = " + this.dim_info + "\n";
        return string;
      }
      /**
       * Returns the byte index of the extension.
       * @returns {number}
       */
      getExtensionLocation = function() {
        return _NIFTI2.MAGIC_COOKIE + 4;
      };
      /**
       * Returns the extension size.
       * @param {DataView} data
       * @returns {number}
       */
      getExtensionSize = nifti1_1.NIFTI1.prototype.getExtensionSize;
      /**
       * Returns the extension code.
       * @param {DataView} data
       * @returns {number}
       */
      getExtensionCode = nifti1_1.NIFTI1.prototype.getExtensionCode;
      /**
       * Adds an extension
       * @param {NIFTIEXTENSION} extension
       * @param {number} index
       */
      addExtension = nifti1_1.NIFTI1.prototype.addExtension;
      /**
       * Removes an extension
       * @param {number} index
       */
      removeExtension = nifti1_1.NIFTI1.prototype.removeExtension;
      /**
       * Returns a human-readable string of datatype.
       * @param {number} code
       * @returns {string}
       */
      getDatatypeCodeString = nifti1_1.NIFTI1.prototype.getDatatypeCodeString;
      /**
       * Returns a human-readable string of transform type.
       * @param {number} code
       * @returns {string}
       */
      getTransformCodeString = nifti1_1.NIFTI1.prototype.getTransformCodeString;
      /**
       * Returns a human-readable string of spatial and temporal units.
       * @param {number} code
       * @returns {string}
       */
      getUnitsCodeString = nifti1_1.NIFTI1.prototype.getUnitsCodeString;
      /**
       * Returns the qform matrix.
       * @returns {Array.<Array.<number>>}
       */
      getQformMat = nifti1_1.NIFTI1.prototype.getQformMat;
      /**
       * Converts qform to an affine.  (See http://nifti.nimh.nih.gov/pub/dist/src/niftilib/nifti1_io.c)
       * @param {number} qb
       * @param {number} qc
       * @param {number} qd
       * @param {number} qx
       * @param {number} qy
       * @param {number} qz
       * @param {number} dx
       * @param {number} dy
       * @param {number} dz
       * @param {number} qfac
       * @returns {Array.<Array.<number>>}
       */
      convertNiftiQFormToNiftiSForm = nifti1_1.NIFTI1.prototype.convertNiftiQFormToNiftiSForm;
      /**
       * Converts sform to an orientation string (e.g., XYZ+--).  (See http://nimh.nih.gov/pub/dist/src/niftilib/nifti1_io.c)
       * @param {Array.<Array.<number>>} R
       * @returns {string}
       */
      convertNiftiSFormToNEMA = nifti1_1.NIFTI1.prototype.convertNiftiSFormToNEMA;
      nifti_mat33_mul = nifti1_1.NIFTI1.prototype.nifti_mat33_mul;
      nifti_mat33_determ = nifti1_1.NIFTI1.prototype.nifti_mat33_determ;
      /**
       * Returns header as ArrayBuffer.
       * @param {boolean} includeExtensions - should extension bytes be included
       * @returns {ArrayBuffer}
       */
      toArrayBuffer(includeExtensions = false) {
        const INT64_SIZE = 8;
        const DOUBLE_SIZE = 8;
        let byteSize = 540 + 4;
        if (includeExtensions) {
          for (let extension of this.extensions) {
            byteSize += extension.esize;
          }
        }
        let byteArray = new Uint8Array(byteSize);
        let view = new DataView(byteArray.buffer);
        view.setInt32(0, 540, this.littleEndian);
        byteArray.set(Buffer.from(this.magic), 4);
        view.setInt16(12, this.datatypeCode, this.littleEndian);
        view.setInt16(14, this.numBitsPerVoxel, this.littleEndian);
        for (let i = 0; i < 8; i++) {
          view.setBigInt64(16 + INT64_SIZE * i, BigInt(this.dims[i]), this.littleEndian);
        }
        view.setFloat64(80, this.intent_p1, this.littleEndian);
        view.setFloat64(88, this.intent_p2, this.littleEndian);
        view.setFloat64(96, this.intent_p3, this.littleEndian);
        for (let i = 0; i < 8; i++) {
          view.setFloat64(104 + DOUBLE_SIZE * i, this.pixDims[i], this.littleEndian);
        }
        view.setBigInt64(168, BigInt(this.vox_offset), this.littleEndian);
        view.setFloat64(176, this.scl_slope, this.littleEndian);
        view.setFloat64(184, this.scl_inter, this.littleEndian);
        view.setFloat64(192, this.cal_max, this.littleEndian);
        view.setFloat64(200, this.cal_min, this.littleEndian);
        view.setFloat64(208, this.slice_duration, this.littleEndian);
        view.setFloat64(216, this.toffset, this.littleEndian);
        view.setBigInt64(224, BigInt(this.slice_start), this.littleEndian);
        view.setBigInt64(232, BigInt(this.slice_end), this.littleEndian);
        byteArray.set(Buffer.from(this.description), 240);
        byteArray.set(Buffer.from(this.aux_file), 320);
        view.setInt32(344, this.qform_code, this.littleEndian);
        view.setInt32(348, this.sform_code, this.littleEndian);
        view.setFloat64(352, this.quatern_b, this.littleEndian);
        view.setFloat64(360, this.quatern_c, this.littleEndian);
        view.setFloat64(368, this.quatern_d, this.littleEndian);
        view.setFloat64(376, this.qoffset_x, this.littleEndian);
        view.setFloat64(384, this.qoffset_y, this.littleEndian);
        view.setFloat64(392, this.qoffset_z, this.littleEndian);
        const flattened = this.affine.flat();
        for (let i = 0; i < 12; i++) {
          view.setFloat64(400 + DOUBLE_SIZE * i, flattened[i], this.littleEndian);
        }
        view.setInt32(496, this.slice_code, this.littleEndian);
        view.setInt32(500, this.xyzt_units, this.littleEndian);
        view.setInt32(504, this.intent_code, this.littleEndian);
        byteArray.set(Buffer.from(this.intent_name), 508);
        view.setUint8(524, this.dim_info);
        if (includeExtensions) {
          byteArray.set(Uint8Array.from([1, 0, 0, 0]), 540);
          let extensionByteIndex = this.getExtensionLocation();
          for (const extension of this.extensions) {
            view.setInt32(extensionByteIndex, extension.esize, extension.littleEndian);
            view.setInt32(extensionByteIndex + 4, extension.ecode, extension.littleEndian);
            byteArray.set(new Uint8Array(extension.edata), extensionByteIndex + 8);
            extensionByteIndex += extension.esize;
          }
        } else {
          byteArray.set(new Uint8Array(4).fill(0), 540);
        }
        return byteArray.buffer;
      }
    };
    exports.NIFTI2 = NIFTI2;
  }
});

// node_modules/nifti-reader-js/dist/src/nifti.js
var require_nifti = __commonJS({
  "node_modules/nifti-reader-js/dist/src/nifti.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    } : function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    });
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    } : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
      }
      __setModuleDefault(result, mod);
      return result;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.readExtensionData = exports.readExtension = exports.readImage = exports.hasExtension = exports.readHeader = exports.decompress = exports.isCompressed = exports.isNIFTI = exports.isNIFTI2 = exports.isNIFTI1 = exports.NIFTIEXTENSION = exports.Utils = exports.NIFTI2 = exports.NIFTI1 = void 0;
    var fflate = __importStar(require_browser());
    var nifti1_1 = require_nifti1();
    var nifti2_1 = require_nifti2();
    var utilities_1 = require_utilities();
    var nifti1_2 = require_nifti1();
    Object.defineProperty(exports, "NIFTI1", { enumerable: true, get: function() {
      return nifti1_2.NIFTI1;
    } });
    var nifti2_2 = require_nifti2();
    Object.defineProperty(exports, "NIFTI2", { enumerable: true, get: function() {
      return nifti2_2.NIFTI2;
    } });
    var utilities_2 = require_utilities();
    Object.defineProperty(exports, "Utils", { enumerable: true, get: function() {
      return utilities_2.Utils;
    } });
    var nifti_extension_1 = require_nifti_extension();
    Object.defineProperty(exports, "NIFTIEXTENSION", { enumerable: true, get: function() {
      return nifti_extension_1.NIFTIEXTENSION;
    } });
    function isNIFTI1(data, isHdrImgPairOK = false) {
      var buf, mag1, mag2, mag3;
      if (data.byteLength < nifti1_1.NIFTI1.STANDARD_HEADER_SIZE) {
        return false;
      }
      buf = new DataView(data);
      if (buf)
        mag1 = buf.getUint8(nifti1_1.NIFTI1.MAGIC_NUMBER_LOCATION);
      mag2 = buf.getUint8(nifti1_1.NIFTI1.MAGIC_NUMBER_LOCATION + 1);
      mag3 = buf.getUint8(nifti1_1.NIFTI1.MAGIC_NUMBER_LOCATION + 2);
      if (isHdrImgPairOK && mag1 === nifti1_1.NIFTI1.MAGIC_NUMBER2[0] && mag2 === nifti1_1.NIFTI1.MAGIC_NUMBER2[1] && mag3 === nifti1_1.NIFTI1.MAGIC_NUMBER2[2])
        return true;
      return !!(mag1 === nifti1_1.NIFTI1.MAGIC_NUMBER[0] && mag2 === nifti1_1.NIFTI1.MAGIC_NUMBER[1] && mag3 === nifti1_1.NIFTI1.MAGIC_NUMBER[2]);
    }
    exports.isNIFTI1 = isNIFTI1;
    function isNIFTI2(data, isHdrImgPairOK = false) {
      var buf, mag1, mag2, mag3;
      if (data.byteLength < nifti1_1.NIFTI1.STANDARD_HEADER_SIZE) {
        return false;
      }
      buf = new DataView(data);
      mag1 = buf.getUint8(nifti2_1.NIFTI2.MAGIC_NUMBER_LOCATION);
      mag2 = buf.getUint8(nifti2_1.NIFTI2.MAGIC_NUMBER_LOCATION + 1);
      mag3 = buf.getUint8(nifti2_1.NIFTI2.MAGIC_NUMBER_LOCATION + 2);
      if (isHdrImgPairOK && mag1 === nifti2_1.NIFTI2.MAGIC_NUMBER2[0] && mag2 === nifti2_1.NIFTI2.MAGIC_NUMBER2[1] && mag3 === nifti2_1.NIFTI2.MAGIC_NUMBER2[2])
        return true;
      return !!(mag1 === nifti2_1.NIFTI2.MAGIC_NUMBER[0] && mag2 === nifti2_1.NIFTI2.MAGIC_NUMBER[1] && mag3 === nifti2_1.NIFTI2.MAGIC_NUMBER[2]);
    }
    exports.isNIFTI2 = isNIFTI2;
    function isNIFTI3(data, isHdrImgPairOK = false) {
      return isNIFTI1(data, isHdrImgPairOK) || isNIFTI2(data, isHdrImgPairOK);
    }
    exports.isNIFTI = isNIFTI3;
    function isCompressed(data) {
      var buf, magicCookie1, magicCookie2;
      if (data) {
        buf = new DataView(data);
        magicCookie1 = buf.getUint8(0);
        magicCookie2 = buf.getUint8(1);
        if (magicCookie1 === utilities_1.Utils.GUNZIP_MAGIC_COOKIE1) {
          return true;
        }
        if (magicCookie2 === utilities_1.Utils.GUNZIP_MAGIC_COOKIE2) {
          return true;
        }
      }
      return false;
    }
    exports.isCompressed = isCompressed;
    function decompress(data) {
      return fflate.decompressSync(new Uint8Array(data)).buffer;
    }
    exports.decompress = decompress;
    function readHeader2(data, isHdrImgPairOK = false) {
      var header = null;
      if (isCompressed(data)) {
        data = decompress(data);
      }
      if (isNIFTI1(data, isHdrImgPairOK)) {
        header = new nifti1_1.NIFTI1();
      } else if (isNIFTI2(data, isHdrImgPairOK)) {
        header = new nifti2_1.NIFTI2();
      }
      if (header) {
        header.readHeader(data);
      } else {
        console.error("That file does not appear to be NIFTI!");
      }
      return header;
    }
    exports.readHeader = readHeader2;
    function hasExtension(header) {
      return header.extensionFlag[0] != 0;
    }
    exports.hasExtension = hasExtension;
    function readImage2(header, data) {
      var imageOffset = header.vox_offset, timeDim = 1, statDim = 1;
      if (header.dims[4]) {
        timeDim = header.dims[4];
      }
      if (header.dims[5]) {
        statDim = header.dims[5];
      }
      var imageSize = header.dims[1] * header.dims[2] * header.dims[3] * timeDim * statDim * (header.numBitsPerVoxel / 8);
      return data.slice(imageOffset, imageOffset + imageSize);
    }
    exports.readImage = readImage2;
    function readExtension(header, data) {
      var loc = header.getExtensionLocation(), size = header.extensionSize;
      return data.slice(loc, loc + size);
    }
    exports.readExtension = readExtension;
    function readExtensionData(header, data) {
      var loc = header.getExtensionLocation(), size = header.extensionSize;
      return data.slice(loc + 8, loc + size);
    }
    exports.readExtensionData = readExtensionData;
  }
});

// node_modules/onnxruntime-web/dist/ort.webgpu.bundle.min.mjs
var nn = Object.defineProperty;
var Oc = Object.getOwnPropertyDescriptor;
var Mc = Object.getOwnPropertyNames;
var Cc = Object.prototype.hasOwnProperty;
var on = ((a) => typeof __require < "u" ? __require : typeof Proxy < "u" ? new Proxy(a, { get: (r, s) => (typeof __require < "u" ? __require : r)[s] }) : a)(function(a) {
  if (typeof __require < "u") return __require.apply(this, arguments);
  throw Error('Dynamic require of "' + a + '" is not supported');
});
var G = (a, r, s) => () => {
  if (s) throw s[0];
  try {
    return a && (r = a(a = 0)), r;
  } catch (f) {
    throw s = [f], f;
  }
};
var Mt = (a, r) => {
  for (var s in r) nn(a, s, { get: r[s], enumerable: true });
};
var Dc = (a, r, s, f) => {
  if (r && typeof r == "object" || typeof r == "function") for (let i of Mc(r)) !Cc.call(a, i) && i !== s && nn(a, i, { get: () => r[i], enumerable: !(f = Oc(r, i)) || f.enumerable });
  return a;
};
var Kt = (a) => Dc(nn({}, "__esModule", { value: true }), a);
var Ct;
var qe;
var Wa;
var st;
var Fa;
var Ga;
var $a;
var Qt = G(() => {
  "use strict";
  Ct = /* @__PURE__ */ new Map(), qe = [], Wa = /* @__PURE__ */ new WeakMap(), st = (a, r, s) => {
    if (r && typeof r.init == "function" && typeof r.createInferenceSessionHandler == "function") {
      let f = Ct.get(a);
      if (f === void 0) Ct.set(a, { backend: r, priority: s });
      else {
        if (f.priority > s) return;
        if (f.priority === s && f.backend !== r) throw new Error(`cannot register backend "${a}" using priority ${s}`);
      }
      if (s >= 0) {
        let i = qe.indexOf(a);
        i !== -1 && qe.splice(i, 1);
        for (let p = 0; p < qe.length; p++) if (Ct.get(qe[p]).priority <= s) {
          qe.splice(p, 0, a);
          return;
        }
        qe.push(a);
      }
      return;
    }
    throw new TypeError("not a valid backend");
  }, Fa = async (a) => {
    let r = Ct.get(a);
    if (!r) return "backend not found.";
    if (r.initialized) return r.backend;
    if (r.aborted) return r.error;
    {
      let s = !!r.initPromise;
      try {
        if (!s) {
          let f = r.backend, i = Wa.get(f);
          r.initPromise = i ? i.then(async () => f.init(a), async () => f.init(a)) : f.init(a), Wa.set(f, r.initPromise);
        }
        return await r.initPromise, r.initialized = true, r.backend;
      } catch (f) {
        return s || (r.error = `${f}`, r.aborted = true), r.error;
      } finally {
        delete r.initPromise;
      }
    }
  }, Ga = async (a) => {
    let r = a.executionProviders || [], s = r.map((b) => typeof b == "string" ? b : b.name), f = s.length === 0 ? qe : s, i, p = [], g = /* @__PURE__ */ new Set();
    for (let b of f) {
      let v = await Fa(b);
      typeof v == "string" ? p.push({ name: b, err: v }) : (i || (i = v), i === v && g.add(b));
    }
    if (!i) throw new Error(`no available backend found. ERR: ${p.map((b) => `[${b.name}] ${b.err}`).join(", ")}`);
    for (let { name: b, err: v } of p) s.includes(b) && console.warn(`removing requested execution provider "${b}" from session options because it is not available: ${v}`);
    let d = r.filter((b) => g.has(typeof b == "string" ? b : b.name));
    return [i, new Proxy(a, { get: (b, v) => v === "executionProviders" ? d : Reflect.get(b, v) })];
  }, $a = async () => {
    let a = [];
    for (let s of qe) {
      if (typeof Ct.get(s).backend.createLoraAdapterHandler != "function") continue;
      let f = await Fa(s);
      if (typeof f != "string") return f;
      a.push({ name: s, err: f });
    }
    let r = a.length === 0 ? "" : ` ERR: ${a.map((s) => `[${s.name}] ${s.err}`).join(", ")}`;
    throw new Error(`no available backend supports LoRA adapters.${r}`);
  };
});
var za = G(() => {
  "use strict";
  Qt();
});
var Va;
var ja = G(() => {
  "use strict";
  Va = "1.31.1";
});
var Ha;
var oe;
var an = G(() => {
  "use strict";
  ja();
  Ha = "warning", oe = { wasm: {}, webgl: {}, webgpu: {}, versions: { common: Va }, set logLevel(a) {
    if (a !== void 0) {
      if (typeof a != "string" || ["verbose", "info", "warning", "error", "fatal"].indexOf(a) === -1) throw new Error(`Unsupported logging level: ${a}`);
      Ha = a;
    }
  }, get logLevel() {
    return Ha;
  } };
  Object.defineProperty(oe, "logLevel", { enumerable: true });
});
var K;
var qa = G(() => {
  "use strict";
  an();
  K = oe;
});
var Ya;
var Ja;
var xe;
var Le;
var Ye;
var Je;
var er = G(() => {
  "use strict";
  an();
  Ya = (a, r) => {
    (typeof oe.trace > "u" ? !oe.wasm.trace : !oe.trace) || console.timeStamp(`${a}::ORT::${r}`);
  }, Ja = (a, r) => {
    let s = new Error().stack?.split(/\r\n|\r|\n/g) || [], f = false;
    for (let i = 0; i < s.length; i++) {
      if (f && !s[i].includes("TRACE_FUNC")) {
        let p = `FUNC_${a}::${s[i].trim().split(" ")[1]}`;
        r && (p += `::${r}`), Ya("CPU", p);
        return;
      }
      s[i].includes("TRACE_FUNC") && (f = true);
    }
  }, xe = (a) => {
    (typeof oe.trace > "u" ? !oe.wasm.trace : !oe.trace) || Ja("BEGIN", a);
  }, Le = (a) => {
    (typeof oe.trace > "u" ? !oe.wasm.trace : !oe.trace) || Ja("END", a);
  }, Ye = (a) => {
    (typeof oe.trace > "u" ? !oe.wasm.trace : !oe.trace) || console.time(`ORT::${a}`);
  }, Je = (a) => {
    (typeof oe.trace > "u" ? !oe.wasm.trace : !oe.trace) || console.timeEnd(`ORT::${a}`);
  };
});
var wt;
var sn = G(() => {
  "use strict";
  Qt();
  er();
  wt = class a {
    constructor(r, s) {
      this.backend = r, this.handler = s;
    }
    static async create(r) {
      if (xe(), typeof r != "string" && !(r instanceof Uint8Array)) throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");
      let s = await $a(), f = await s.createLoraAdapterHandler(r);
      return Le(), new a(s, f);
    }
    async release() {
      return this.handler.dispose();
    }
  };
});
var Xa;
var Za;
var Ka = G(() => {
  "use strict";
  Xa = (a, r) => {
    let s = typeof document < "u" ? document.createElement("canvas") : new OffscreenCanvas(1, 1);
    s.width = a.dims[3], s.height = a.dims[2];
    let f = s.getContext("2d");
    if (f != null) {
      let i, p;
      r?.tensorLayout !== void 0 && r.tensorLayout === "NHWC" ? (i = a.dims[2], p = a.dims[3]) : (i = a.dims[3], p = a.dims[2]);
      let g = r?.format !== void 0 ? r.format : "RGB", d = r?.norm, b, v;
      d === void 0 || d.mean === void 0 ? b = [255, 255, 255, 255] : typeof d.mean == "number" ? b = [d.mean, d.mean, d.mean, d.mean] : (b = [d.mean[0], d.mean[1], d.mean[2], 0], d.mean[3] !== void 0 && (b[3] = d.mean[3])), d === void 0 || d.bias === void 0 ? v = [0, 0, 0, 0] : typeof d.bias == "number" ? v = [d.bias, d.bias, d.bias, d.bias] : (v = [d.bias[0], d.bias[1], d.bias[2], 0], d.bias[3] !== void 0 && (v[3] = d.bias[3]));
      let T = p * i, S = 0, E = T, x = T * 2, L = -1;
      g === "RGBA" ? (S = 0, E = T, x = T * 2, L = T * 3) : g === "RGB" ? (S = 0, E = T, x = T * 2) : g === "RBG" && (S = 0, x = T, E = T * 2);
      for (let D = 0; D < p; D++) for (let H = 0; H < i; H++) {
        let B = (a.data[S++] - v[0]) * b[0], O = (a.data[E++] - v[1]) * b[1], Y = (a.data[x++] - v[2]) * b[2], R = L === -1 ? 255 : (a.data[L++] - v[3]) * b[3];
        f.fillStyle = "rgba(" + B + "," + O + "," + Y + "," + R + ")", f.fillRect(H, D, 1, 1);
      }
      if ("toDataURL" in s) return s.toDataURL();
      throw new Error("toDataURL is not supported");
    } else throw new Error("Can not access image data");
  }, Za = (a, r) => {
    let s = typeof document < "u" ? document.createElement("canvas").getContext("2d") : new OffscreenCanvas(1, 1).getContext("2d"), f;
    if (s != null) {
      let i, p, g;
      r?.tensorLayout !== void 0 && r.tensorLayout === "NHWC" ? (i = a.dims[2], p = a.dims[1], g = a.dims[3]) : (i = a.dims[3], p = a.dims[2], g = a.dims[1]);
      let d = r !== void 0 && r.format !== void 0 ? r.format : "RGB", b = r?.norm, v, T;
      b === void 0 || b.mean === void 0 ? v = [255, 255, 255, 255] : typeof b.mean == "number" ? v = [b.mean, b.mean, b.mean, b.mean] : (v = [b.mean[0], b.mean[1], b.mean[2], 255], b.mean[3] !== void 0 && (v[3] = b.mean[3])), b === void 0 || b.bias === void 0 ? T = [0, 0, 0, 0] : typeof b.bias == "number" ? T = [b.bias, b.bias, b.bias, b.bias] : (T = [b.bias[0], b.bias[1], b.bias[2], 0], b.bias[3] !== void 0 && (T[3] = b.bias[3]));
      let S = p * i;
      if (r !== void 0 && (r.format !== void 0 && g === 4 && r.format !== "RGBA" || g === 3 && r.format !== "RGB" && r.format !== "BGR")) throw new Error("Tensor format doesn't match input tensor dims");
      let E = 4, x = 0, L = 1, D = 2, H = 3, B = 0, O = S, Y = S * 2, R = -1;
      d === "RGBA" ? (B = 0, O = S, Y = S * 2, R = S * 3) : d === "RGB" ? (B = 0, O = S, Y = S * 2) : d === "RBG" && (B = 0, Y = S, O = S * 2), f = s.createImageData(i, p);
      for (let V = 0; V < p * i; x += E, L += E, D += E, H += E, V++) f.data[x] = (a.data[B++] - T[0]) * v[0], f.data[L] = (a.data[O++] - T[1]) * v[1], f.data[D] = (a.data[Y++] - T[2]) * v[2], f.data[H] = R === -1 ? 255 : (a.data[R++] - T[3]) * v[3];
    } else throw new Error("Can not access image data");
    return f;
  };
});
var un;
var Qa;
var es;
var ts;
var rs;
var ns;
var os = G(() => {
  "use strict";
  tr();
  un = (a, r) => {
    if (a === void 0) throw new Error("Image buffer must be defined");
    if (r.height === void 0 || r.width === void 0) throw new Error("Image height and width must be defined");
    if (r.tensorLayout === "NHWC") throw new Error("NHWC Tensor layout is not supported yet");
    let { height: s, width: f } = r, i = r.norm ?? { mean: 255, bias: 0 }, p, g;
    typeof i.mean == "number" ? p = [i.mean, i.mean, i.mean, i.mean] : p = [i.mean[0], i.mean[1], i.mean[2], i.mean[3] ?? 255], typeof i.bias == "number" ? g = [i.bias, i.bias, i.bias, i.bias] : g = [i.bias[0], i.bias[1], i.bias[2], i.bias[3] ?? 0];
    let d = r.format !== void 0 ? r.format : "RGBA", b = r.tensorFormat !== void 0 && r.tensorFormat !== void 0 ? r.tensorFormat : "RGB", v = s * f, T = b === "RGBA" ? new Float32Array(v * 4) : new Float32Array(v * 3), S = 4, E = 0, x = 1, L = 2, D = 3, H = 0, B = v, O = v * 2, Y = -1;
    d === "RGB" && (S = 3, E = 0, x = 1, L = 2, D = -1), b === "RGBA" ? Y = v * 3 : b === "RBG" ? (H = 0, O = v, B = v * 2) : b === "BGR" && (O = 0, B = v, H = v * 2);
    for (let V = 0; V < v; V++, E += S, L += S, x += S, D += S) T[H++] = (a[E] + g[0]) / p[0], T[B++] = (a[x] + g[1]) / p[1], T[O++] = (a[L] + g[2]) / p[2], Y !== -1 && D !== -1 && (T[Y++] = (a[D] + g[3]) / p[3]);
    return b === "RGBA" ? new ie("float32", T, [1, 4, s, f]) : new ie("float32", T, [1, 3, s, f]);
  }, Qa = async (a, r) => {
    let s = typeof HTMLImageElement < "u" && a instanceof HTMLImageElement, f = typeof ImageData < "u" && a instanceof ImageData, i = typeof ImageBitmap < "u" && a instanceof ImageBitmap, p = typeof a == "string", g, d = r ?? {}, b = () => {
      if (typeof document < "u") return document.createElement("canvas");
      if (typeof OffscreenCanvas < "u") return new OffscreenCanvas(1, 1);
      throw new Error("Canvas is not supported");
    }, v = (T) => typeof HTMLCanvasElement < "u" && T instanceof HTMLCanvasElement || T instanceof OffscreenCanvas ? T.getContext("2d") : null;
    if (s) {
      let T = b();
      T.width = a.width, T.height = a.height;
      let S = v(T);
      if (S != null) {
        let E = a.height, x = a.width;
        if (r !== void 0 && r.resizedHeight !== void 0 && r.resizedWidth !== void 0 && (E = r.resizedHeight, x = r.resizedWidth), r !== void 0) {
          if (d = r, r.tensorFormat !== void 0) throw new Error("Image input config format must be RGBA for HTMLImageElement");
          d.tensorFormat = "RGBA", d.height = E, d.width = x;
        } else d.tensorFormat = "RGBA", d.height = E, d.width = x;
        S.drawImage(a, 0, 0), g = S.getImageData(0, 0, x, E).data;
      } else throw new Error("Can not access image data");
    } else if (f) {
      let T, S;
      if (r !== void 0 && r.resizedWidth !== void 0 && r.resizedHeight !== void 0 ? (T = r.resizedHeight, S = r.resizedWidth) : (T = a.height, S = a.width), r !== void 0 && (d = r), d.format = "RGBA", d.height = T, d.width = S, r !== void 0) {
        let E = b();
        E.width = S, E.height = T;
        let x = v(E);
        if (x != null) x.putImageData(a, 0, 0), g = x.getImageData(0, 0, S, T).data;
        else throw new Error("Can not access image data");
      } else g = a.data;
    } else if (i) {
      if (r === void 0) throw new Error("Please provide image config with format for Imagebitmap");
      let T = b();
      T.width = a.width, T.height = a.height;
      let S = v(T);
      if (S != null) {
        let E = a.height, x = a.width;
        return S.drawImage(a, 0, 0, x, E), g = S.getImageData(0, 0, x, E).data, d.height = E, d.width = x, un(g, d);
      } else throw new Error("Can not access image data");
    } else {
      if (p) return new Promise((T, S) => {
        let E = b(), x = v(E);
        if (!a || !x) return S();
        let L = new Image();
        L.crossOrigin = "Anonymous", L.src = a, L.onload = () => {
          E.width = L.width, E.height = L.height, x.drawImage(L, 0, 0, E.width, E.height);
          let D = x.getImageData(0, 0, E.width, E.height);
          d.height = E.height, d.width = E.width, T(un(D.data, d));
        };
      });
      throw new Error("Input data provided is not supported - aborted tensor creation");
    }
    if (g !== void 0) return un(g, d);
    throw new Error("Input data provided is not supported - aborted tensor creation");
  }, es = (a, r) => {
    let { width: s, height: f, download: i, dispose: p } = r, g = [1, f, s, 4];
    return new ie({ location: "texture", type: "float32", texture: a, dims: g, download: i, dispose: p });
  }, ts = (a, r) => {
    let { dataType: s, dims: f, download: i, dispose: p } = r;
    return new ie({ location: "gpu-buffer", type: s ?? "float32", gpuBuffer: a, dims: f, download: i, dispose: p });
  }, rs = (a, r) => {
    let { dataType: s, dims: f, download: i, dispose: p } = r;
    return new ie({ location: "ml-tensor", type: s ?? "float32", mlTensor: a, dims: f, download: i, dispose: p });
  }, ns = (a, r, s) => new ie({ location: "cpu-pinned", type: a, data: r, dims: s ?? [r.length] });
});
var it;
var Dt;
var as;
var ss;
var is = G(() => {
  "use strict";
  it = /* @__PURE__ */ new Map([["float32", Float32Array], ["uint8", Uint8Array], ["int8", Int8Array], ["uint16", Uint16Array], ["int16", Int16Array], ["int32", Int32Array], ["bool", Uint8Array], ["float64", Float64Array], ["uint32", Uint32Array], ["int4", Uint8Array], ["uint4", Uint8Array]]), Dt = /* @__PURE__ */ new Map([[Float32Array, "float32"], [Uint8Array, "uint8"], [Int8Array, "int8"], [Uint16Array, "uint16"], [Int16Array, "int16"], [Int32Array, "int32"], [Float64Array, "float64"], [Uint32Array, "uint32"]]), as = false, ss = () => {
    if (!as) {
      as = true;
      let a = typeof BigInt64Array < "u" && BigInt64Array.from, r = typeof BigUint64Array < "u" && BigUint64Array.from, s = globalThis.Float16Array, f = typeof s < "u" && s.from;
      a && (it.set("int64", BigInt64Array), Dt.set(BigInt64Array, "int64")), r && (it.set("uint64", BigUint64Array), Dt.set(BigUint64Array, "uint64")), f ? (it.set("float16", s), Dt.set(s, "float16")) : it.set("float16", Uint16Array);
    }
  };
});
var us;
var fs;
var cs = G(() => {
  "use strict";
  tr();
  us = (a) => {
    let r = 1;
    for (let s = 0; s < a.length; s++) {
      let f = a[s];
      if (typeof f != "number" || !Number.isSafeInteger(f)) throw new TypeError(`dims[${s}] must be an integer, got: ${f}`);
      if (f < 0) throw new RangeError(`dims[${s}] must be a non-negative integer, got: ${f}`);
      r *= f;
    }
    return r;
  }, fs = (a, r) => {
    switch (a.location) {
      case "cpu":
        return new ie(a.type, a.data, r);
      case "cpu-pinned":
        return new ie({ location: "cpu-pinned", data: a.data, type: a.type, dims: r });
      case "texture":
        return new ie({ location: "texture", texture: a.texture, type: a.type, dims: r });
      case "gpu-buffer":
        return new ie({ location: "gpu-buffer", gpuBuffer: a.gpuBuffer, type: a.type, dims: r });
      case "ml-tensor":
        return new ie({ location: "ml-tensor", mlTensor: a.mlTensor, type: a.type, dims: r });
      default:
        throw new Error(`tensorReshape: tensor location ${a.location} is not supported`);
    }
  };
});
var ie;
var tr = G(() => {
  "use strict";
  Ka();
  os();
  is();
  cs();
  ie = class {
    constructor(r, s, f) {
      ss();
      let i, p;
      if (typeof r == "object" && "location" in r) switch (this.dataLocation = r.location, i = r.type, p = r.dims, r.location) {
        case "cpu-pinned": {
          let d = it.get(i);
          if (!d) throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);
          if (!(r.data instanceof d)) throw new TypeError(`buffer should be of type ${d.name}`);
          this.cpuData = r.data;
          break;
        }
        case "texture": {
          if (i !== "float32") throw new TypeError(`unsupported type "${i}" to create tensor from texture`);
          this.gpuTextureData = r.texture, this.downloader = r.download, this.disposer = r.dispose;
          break;
        }
        case "gpu-buffer": {
          if (i !== "float32" && i !== "float16" && i !== "int32" && i !== "int64" && i !== "uint32" && i !== "uint8" && i !== "bool" && i !== "uint4" && i !== "int4") throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);
          this.gpuBufferData = r.gpuBuffer, this.downloader = r.download, this.disposer = r.dispose;
          break;
        }
        case "ml-tensor": {
          if (i !== "float32" && i !== "float16" && i !== "int32" && i !== "int64" && i !== "uint32" && i !== "uint64" && i !== "int8" && i !== "uint8" && i !== "bool" && i !== "uint4" && i !== "int4") throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);
          this.mlTensorData = r.mlTensor, this.downloader = r.download, this.disposer = r.dispose;
          break;
        }
        default:
          throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`);
      }
      else {
        let d, b;
        if (typeof r == "string") if (i = r, b = f, r === "string") {
          if (!Array.isArray(s)) throw new TypeError("A string tensor's data must be a string array.");
          d = s;
        } else {
          let v = it.get(r);
          if (v === void 0) throw new TypeError(`Unsupported tensor type: ${r}.`);
          if (Array.isArray(s)) {
            if (r === "float16" && v === Uint16Array || r === "uint4" || r === "int4") throw new TypeError(`Creating a ${r} tensor from number array is not supported. Please use ${v.name} as data.`);
            r === "uint64" || r === "int64" ? d = v.from(s, BigInt) : d = v.from(s);
          } else if (s instanceof v) d = s;
          else if (s instanceof Uint8ClampedArray) if (r === "uint8") d = Uint8Array.from(s);
          else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");
          else if (r === "float16" && s instanceof Uint16Array && v !== Uint16Array) d = new globalThis.Float16Array(s.buffer, s.byteOffset, s.length);
          else throw new TypeError(`A ${i} tensor's data must be type of ${v}`);
        }
        else if (b = s, Array.isArray(r)) {
          if (r.length === 0) throw new TypeError("Tensor type cannot be inferred from an empty array.");
          let v = typeof r[0];
          if (v === "string") i = "string", d = r;
          else if (v === "boolean") i = "bool", d = Uint8Array.from(r);
          else throw new TypeError(`Invalid element type of data array: ${v}.`);
        } else if (r instanceof Uint8ClampedArray) i = "uint8", d = Uint8Array.from(r);
        else {
          let v = Dt.get(r.constructor);
          if (v === void 0) throw new TypeError(`Unsupported type for tensor data: ${r.constructor}.`);
          i = v, d = r;
        }
        if (b === void 0) b = [d.length];
        else if (!Array.isArray(b)) throw new TypeError("A tensor's dims must be a number array");
        p = b, this.cpuData = d, this.dataLocation = "cpu";
      }
      let g = us(p);
      if (this.cpuData && g !== this.cpuData.length && !((i === "uint4" || i === "int4") && Math.ceil(g / 2) === this.cpuData.length)) throw new Error(`Tensor's size(${g}) does not match data length(${this.cpuData.length}).`);
      this.type = i, this.dims = p, this.size = g;
    }
    static async fromImage(r, s) {
      return Qa(r, s);
    }
    static fromTexture(r, s) {
      return es(r, s);
    }
    static fromGpuBuffer(r, s) {
      return ts(r, s);
    }
    static fromMLTensor(r, s) {
      return rs(r, s);
    }
    static fromPinnedBuffer(r, s, f) {
      return ns(r, s, f);
    }
    toDataURL(r) {
      return Xa(this, r);
    }
    toImageData(r) {
      return Za(this, r);
    }
    get data() {
      if (this.ensureValid(), !this.cpuData) throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");
      return this.cpuData;
    }
    get location() {
      return this.dataLocation;
    }
    get texture() {
      if (this.ensureValid(), !this.gpuTextureData) throw new Error("The data is not stored as a WebGL texture.");
      return this.gpuTextureData;
    }
    get gpuBuffer() {
      if (this.ensureValid(), !this.gpuBufferData) throw new Error("The data is not stored as a WebGPU buffer.");
      return this.gpuBufferData;
    }
    get mlTensor() {
      if (this.ensureValid(), !this.mlTensorData) throw new Error("The data is not stored as a WebNN MLTensor.");
      return this.mlTensorData;
    }
    async getData(r) {
      switch (this.ensureValid(), this.dataLocation) {
        case "cpu":
        case "cpu-pinned":
          return this.data;
        case "texture":
        case "gpu-buffer":
        case "ml-tensor": {
          if (!this.downloader) throw new Error("The current tensor is not created with a specified data downloader.");
          if (this.isDownloading) throw new Error("The current tensor is being downloaded.");
          try {
            this.isDownloading = true;
            let s = await this.downloader();
            return this.downloader = void 0, this.dataLocation = "cpu", this.cpuData = s, r && this.disposer && (this.disposer(), this.disposer = void 0), s;
          } finally {
            this.isDownloading = false;
          }
        }
        default:
          throw new Error(`cannot get data from location: ${this.dataLocation}`);
      }
    }
    dispose() {
      if (this.isDownloading) throw new Error("The current tensor is being downloaded.");
      this.disposer && (this.disposer(), this.disposer = void 0), this.cpuData = void 0, this.gpuTextureData = void 0, this.gpuBufferData = void 0, this.mlTensorData = void 0, this.downloader = void 0, this.isDownloading = void 0, this.dataLocation = "none";
    }
    ensureValid() {
      if (this.dataLocation === "none") throw new Error("The tensor is disposed.");
    }
    reshape(r) {
      if (this.ensureValid(), this.downloader || this.disposer) throw new Error("Cannot reshape a tensor that owns GPU resource.");
      return fs(this, r);
    }
  };
});
var Ie;
var fn = G(() => {
  "use strict";
  tr();
  Ie = ie;
});
var rr;
var ds = G(() => {
  "use strict";
  Qt();
  sn();
  fn();
  er();
  rr = class a {
    constructor(r, s) {
      this.handler = r, this.backend = s;
    }
    async run(r, s, f) {
      xe(), Ye("InferenceSession.run");
      let i = {}, p = {};
      if (typeof r != "object" || r === null || r instanceof Ie || Array.isArray(r)) throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");
      let g = true;
      if (typeof s == "object") {
        if (s === null) throw new TypeError("Unexpected argument[1]: cannot be null.");
        if (s instanceof Ie) throw new TypeError("'fetches' cannot be a Tensor");
        if (Array.isArray(s)) {
          if (s.length === 0) throw new TypeError("'fetches' cannot be an empty array.");
          g = false;
          for (let T of s) {
            if (typeof T != "string") throw new TypeError("'fetches' must be a string array or an object.");
            if (this.outputNames.indexOf(T) === -1) throw new RangeError(`'fetches' contains invalid output name: ${T}.`);
            i[T] = null;
          }
          if (typeof f == "object" && f !== null) p = f;
          else if (typeof f < "u") throw new TypeError("'options' must be an object.");
        } else {
          let T = false, S = Object.getOwnPropertyNames(s);
          for (let E of this.outputNames) if (S.indexOf(E) !== -1) {
            let x = s[E];
            (x === null || x instanceof Ie) && (T = true, g = false, i[E] = x);
          }
          if (T) {
            if (typeof f == "object" && f !== null) p = f;
            else if (typeof f < "u") throw new TypeError("'options' must be an object.");
          } else p = s;
        }
      } else if (typeof s < "u") throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");
      for (let T of this.inputNames) if (typeof r[T] > "u") throw new Error(`input '${T}' is missing in 'feeds'.`);
      if (g) for (let T of this.outputNames) i[T] = null;
      let d;
      if (p.activeLoraAdapters !== void 0) {
        if (!Array.isArray(p.activeLoraAdapters)) throw new TypeError("'activeLoraAdapters' must be an array.");
        d = p.activeLoraAdapters.map((T) => {
          if (!(T instanceof wt)) throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");
          if (T.backend !== this.backend) throw new Error("LoRA adapter was created by a different backend than the session.");
          return T.handler;
        });
      }
      let b = await this.handler.run(r, i, p, d), v = {};
      for (let T in b) if (Object.hasOwnProperty.call(b, T)) {
        let S = b[T];
        S instanceof Ie ? v[T] = S : v[T] = new Ie(S.type, S.data, S.dims);
      }
      return Je("InferenceSession.run"), Le(), v;
    }
    async release() {
      return this.handler.dispose();
    }
    static async create(r, s, f, i) {
      xe(), Ye("InferenceSession.create");
      let p, g = {};
      if (typeof r == "string") {
        if (p = r, typeof s == "object" && s !== null) g = s;
        else if (typeof s < "u") throw new TypeError("'options' must be an object.");
      } else if (r instanceof Uint8Array) {
        if (p = r, typeof s == "object" && s !== null) g = s;
        else if (typeof s < "u") throw new TypeError("'options' must be an object.");
      } else if (r instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && r instanceof SharedArrayBuffer) {
        let T = r, S = 0, E = r.byteLength;
        if (typeof s == "object" && s !== null) g = s;
        else if (typeof s == "number") {
          if (S = s, !Number.isSafeInteger(S)) throw new RangeError("'byteOffset' must be an integer.");
          if (S < 0 || S >= T.byteLength) throw new RangeError(`'byteOffset' is out of range [0, ${T.byteLength}).`);
          if (E = r.byteLength - S, typeof f == "number") {
            if (E = f, !Number.isSafeInteger(E)) throw new RangeError("'byteLength' must be an integer.");
            if (E <= 0 || S + E > T.byteLength) throw new RangeError(`'byteLength' is out of range (0, ${T.byteLength - S}].`);
            if (typeof i == "object" && i !== null) g = i;
            else if (typeof i < "u") throw new TypeError("'options' must be an object.");
          } else if (typeof f < "u") throw new TypeError("'byteLength' must be a number.");
        } else if (typeof s < "u") throw new TypeError("'options' must be an object.");
        p = new Uint8Array(T, S, E);
      } else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");
      let [d, b] = await Ga(g), v = await d.createInferenceSessionHandler(p, b);
      return Je("InferenceSession.create"), Le(), new a(v, d);
    }
    startProfiling() {
      this.handler.startProfiling();
    }
    endProfiling() {
      this.handler.endProfiling();
    }
    get inputNames() {
      return this.handler.inputNames;
    }
    get outputNames() {
      return this.handler.outputNames;
    }
    get inputMetadata() {
      return this.handler.inputMetadata;
    }
    get outputMetadata() {
      return this.handler.outputMetadata;
    }
  };
});
var Pc;
var ls = G(() => {
  "use strict";
  ds();
  Pc = rr;
});
var Uc;
var ps = G(() => {
  "use strict";
  sn();
  Uc = wt;
});
var ms = G(() => {
  "use strict";
});
var hs = G(() => {
  "use strict";
});
var bs = G(() => {
  "use strict";
});
var gs = G(() => {
  "use strict";
});
var cn = {};
Mt(cn, { InferenceSession: () => Pc, LoraAdapter: () => Uc, TRACE: () => Ya, TRACE_EVENT_BEGIN: () => Ye, TRACE_EVENT_END: () => Je, TRACE_FUNC_BEGIN: () => xe, TRACE_FUNC_END: () => Le, Tensor: () => Ie, env: () => K, registerBackend: () => st });
var We = G(() => {
  "use strict";
  za();
  qa();
  ls();
  ps();
  fn();
  ms();
  hs();
  er();
  bs();
  gs();
});
var nr = G(() => {
  "use strict";
});
var Ts = {};
Mt(Ts, { default: () => _c });
var ws;
var vs;
var _c;
var Es = G(() => {
  "use strict";
  dn();
  Xe();
  or();
  ws = "ort-wasm-proxy-worker", vs = globalThis.self?.name === ws;
  vs && (self.onmessage = (a) => {
    let { type: r, in: s } = a.data;
    try {
      switch (r) {
        case "init-wasm":
          ar(s.wasm).then(() => {
            sr(s).then(() => {
              postMessage({ type: r });
            }, (f) => {
              postMessage({ type: r, err: f });
            });
          }, (f) => {
            postMessage({ type: r, err: f });
          });
          break;
        case "init-ep": {
          let { epName: f, env: i } = s;
          ir(i, f).then(() => {
            postMessage({ type: r });
          }, (p) => {
            postMessage({ type: r, err: p });
          });
          break;
        }
        case "copy-from": {
          let { buffer: f } = s, i = Pt(f);
          postMessage({ type: r, out: i });
          break;
        }
        case "create": {
          let { model: f, options: i } = s;
          ur(f, i).then((p) => {
            postMessage({ type: r, out: p });
          }, (p) => {
            postMessage({ type: r, err: p });
          });
          break;
        }
        case "release":
          fr(s), postMessage({ type: r });
          break;
        case "run": {
          let { sessionId: f, inputIndices: i, inputs: p, outputIndices: g, options: d } = s;
          cr(f, i, p, g, new Array(g.length).fill(null), d).then((b) => {
            b.some((v) => v[3] !== "cpu") ? postMessage({ type: r, err: "Proxy does not support non-cpu tensor location." }) : postMessage({ type: r, out: b }, lr([...p, ...b]));
          }, (b) => {
            postMessage({ type: r, err: b });
          });
          break;
        }
        case "end-profiling":
          dr(s), postMessage({ type: r });
          break;
        default:
      }
    } catch (f) {
      postMessage({ type: r, err: f });
    }
  });
  _c = vs ? null : (a) => new Worker(a ?? ge, { type: "module", name: ws });
});
var As = {};
Mt(As, { default: () => Rc });
async function Ss(a = {}) {
  var r = a, s = !!globalThis.window, f = !!globalThis.WorkerGlobalScope, i = f && self.name?.startsWith("em-pthread");
  r.mountExternalData = (e, t) => {
    e.startsWith("./") && (e = e.substring(2)), (r.md || (r.md = /* @__PURE__ */ new Map())).set(e, t);
  }, r.unmountExternalData = () => {
    delete r.md, delete r.af, delete r.$e, delete r.bf;
  }, globalThis.SharedArrayBuffer ?? new WebAssembly.Memory({ initial: 0, maximum: 0, shared: true }).buffer.constructor;
  let p = () => {
    let e = (t) => (...n) => {
      let o = Me;
      return n = t(...n), Me != o ? new Promise((u, c) => {
        Wr = { resolve: u, reject: c };
      }) : n;
    };
    ((t) => {
      for (let n of t) r[n] = e(r[n]);
    })("_OrtAppendExecutionProvider _OrtAppendExecutionProviderV2 _OrtCreateSession _OrtRun _OrtRunWithBinding _OrtBindInput".split(" ")), typeof jsepRunAsync < "u" && (r._OrtRun = jsepRunAsync(r._OrtRun), r._OrtRunWithBinding = jsepRunAsync(r._OrtRunWithBinding)), p = void 0;
  };
  r.asyncInit = () => {
    p?.();
  };
  var g, d, b = (e, t) => {
    throw t;
  }, v = import.meta.url, T = "";
  if (s || f) {
    try {
      T = new URL(".", v).href;
    } catch {
    }
    f && (d = (e) => {
      var t = new XMLHttpRequest();
      return t.open("GET", e, false), t.responseType = "arraybuffer", t.send(null), new Uint8Array(t.response);
    }), g = async (e) => {
      if (J(e)) return new Promise((n, o) => {
        var u = new XMLHttpRequest();
        u.open("GET", e, true), u.responseType = "arraybuffer", u.onload = () => {
          u.status == 200 || u.status == 0 && u.response ? n(u.response) : o(u.status);
        }, u.onerror = o, u.send(null);
      });
      var t = await fetch(e, { credentials: "same-origin" });
      if (t.ok) return t.arrayBuffer();
      throw Error(t.status + " : " + t.url);
    };
  }
  var S, E, x, L, D, H, B = console.log.bind(console), O = console.error.bind(console), Y = B, R = O, V = false, J = (e) => e.startsWith("file://");
  function l() {
    je.buffer != ee.buffer && de();
  }
  if (i) {
    let e = function(t) {
      try {
        var n = t.data, o = n.gd;
        if (o === "load") {
          let u = [];
          self.onmessage = (c) => u.push(c), H = () => {
            postMessage({ gd: "loaded" });
            for (let c of u) e(c);
            self.onmessage = e;
          };
          for (let c of n.Ce) r[c] && !r[c].proxy || (r[c] = (...h) => {
            postMessage({ gd: "callHandler", Be: c, args: h });
          }, c == "print" && (Y = r[c]), c == "printErr" && (R = r[c]));
          je = n.Ue, de(), E = n.Ve, pt(), Zt();
        } else if (o === "run") {
          (function(u) {
            var c = (l(), w)[u + 52 >>> 2 >>> 0];
            u = (l(), w)[u + 56 >>> 2 >>> 0], Ho(c, c - u), U(c);
          })(n.cd), Zr(n.cd, 0, 0, 1, 0, 0), xn(), Rr(n.cd), Q || (Io(), Q = true);
          try {
            gi(n.He, n.rd);
          } catch (u) {
            if (u != "unwind") throw u;
          }
        } else n.target !== "setimmediate" && (o === "checkMailbox" ? Q && Gt() : o && (R(`worker: received unknown command ${o}`), R(n)));
      } catch (u) {
        throw Go(), u;
      }
    };
    var dd = e, Q = false;
    self.onunhandledrejection = (t) => {
      throw t.reason || t;
    }, self.onmessage = e;
  }
  var ee, te, De, Be, M, w, ne, Ee, P, ce, Ke, X = false;
  function de() {
    var e = je.buffer;
    r.HEAP8 = ee = new Int8Array(e), De = new Int16Array(e), r.HEAPU8 = te = new Uint8Array(e), Be = new Uint16Array(e), r.HEAP32 = M = new Int32Array(e), r.HEAPU32 = w = new Uint32Array(e), ne = new Float32Array(e), Ee = new Float64Array(e), P = new BigInt64Array(e), ce = new BigUint64Array(e);
  }
  function re() {
    X = true, i ? H() : ke.ic();
  }
  function Z(e) {
    throw R(e = "Aborted(" + e + ")"), V = true, e = new WebAssembly.RuntimeError(e + ". Build with -sASSERTIONS for more info."), D?.(e), e;
  }
  function Or() {
    return { a: { qa: $f, f: yi, E: wi, j: vi, p: Ti, l: Ei, fa: Si, b: Ai, da: xi, hc: Cn, r: Li, ea: _n, Wa: Rn, dc: Nn, fc: kn, Xa: Wn, Ua: Fn, Na: Gn, Ta: $n, oa: zn, ec: Vn, bc: jn, Va: Hn, cc: qn, ab: Ii, Da: Oi, Yb: Mi, Wb: Di, Ca: Ui, O: _i, K: Ri, Xb: Ni, ka: Vi, Zb: ji, Qa: Hi, $b: Yi, Ga: Ji, Ub: Xi, Ea: Zi, Pa: Rr, Za: Ki, V: ru, n: iu, c: Ur, sb: uu, w: fu, N: cu, B: du, k: lu, o: to, tb: pu, J: mu, T: hu, g: bu, u: gu, m: yu, i: wu, Ka: vu, La: Tu, Ma: Eu, Ia: ao, Ja: so, Vb: io, cb: Au, $a: Iu, U: Bu, rb: Ou, Fa: Mu, _a: xu, Z: Cu, Ya: Du, ac: Pu, I: Su, fb: Uu, $: _u, pa: Ht, _b: Nu, eb: Ru, db: ku, nb: Zu, A: Ku, sa: Qu, ra: ef, pb: tf, _: rf, v: nf, mb: of, lb: af, kb: sf, ob: uf, ib: ff, hb: cf, gb: df, Ra: wo, Sa: vo, gc: Qe, Y: To, Ha: Eo, ma: So, Oa: Ao, la: xo, Hb: Ic, va: Tc, Ib: Lc, wa: vc, H: ic, e: Hf, s: Vf, x: zf, D: nc, Kb: gc, W: bc, z: Xf, xa: yc, ba: Ec, ha: hc, Lb: mc, Ba: Yf, za: fc, Nb: dc, ya: pc, Ob: cc, ua: xc, ca: wc, d: jf, C: Jf, q: qf, Gb: Bc, t: Kf, y: ac, F: Zf, G: Qf, L: sc, Pb: uc, R: Sc, ia: rc, aa: Ac, Rb: tc, Aa: ec, Mb: lc, Qb: oc, h: pf, a: je, bb: ye, Jb: mf, X: hf, M: bf, na: gf, Fb: yf, ja: wf, S: vf, Cb: Tf, Db: Ef, xb: Sf, yb: Af, P: xf, zb: Lf, Ab: If, ta: Bf, Tb: Of, qb: Mf, Q: Cf, jb: Df, Eb: Pf, ub: Uf, vb: Rf, wb: Nf, ga: kf, Bb: Wf, Sb: Ff } };
  }
  async function pt() {
    function e(o, u) {
      var c = ke = o.exports;
      o = {};
      for (let [h, m] of Object.entries(c)) typeof m == "function" ? (c = Qi(m), o[h] = c) : o[h] = m;
      return ke = o, ke = function() {
        var h = ke, m = (A) => (F) => A(F) >>> 0, y = (A) => () => A() >>> 0;
        return (h = Object.assign({}, h)).jc = m(h.jc), h.Uc = y(h.Uc), h.Wc = m(h.Wc), h.Id = /* @__PURE__ */ ((A) => (F, j) => A(F, j) >>> 0)(h.Id), h.Nd = m(h.Nd), h.Od = y(h.Od), h.Sd = m(h.Sd), h;
      }(), Sn.push(ke.zd), Lo = (o = ke).jc, Io = o.kc, r._OrtInit = o.lc, r._OrtGetLastError = o.mc, r._OrtCreateSessionOptions = o.nc, r._OrtAppendExecutionProvider = o.oc, r._OrtGetEpDevices = o.pc, r._OrtEpDevice_EpName = o.qc, r._OrtAppendExecutionProviderV2 = o.rc, r._OrtAddFreeDimensionOverride = o.sc, r._OrtAddSessionConfigEntry = o.tc, r._OrtReleaseSessionOptions = o.uc, r._OrtCreateSession = o.vc, r._OrtReleaseSession = o.wc, r._OrtGetInputOutputCount = o.xc, r._OrtGetInputOutputMetadata = o.yc, r._OrtFree = o.zc, r._OrtCreateTensor = o.Ac, r._OrtGetTensorData = o.Bc, r._OrtReleaseTensor = o.Cc, r._OrtCreateLoraAdapter = o.Dc, r._OrtReleaseLoraAdapter = o.Ec, r._OrtCreateRunOptions = o.Fc, r._OrtAddRunConfigEntry = o.Gc, r._OrtRunOptionsAddActiveLoraAdapter = o.Hc, r._OrtReleaseRunOptions = o.Ic, r._OrtCreateBinding = o.Jc, r._OrtBindInput = o.Kc, r._OrtBindOutput = o.Lc, r._OrtClearBoundOutputs = o.Mc, r._OrtReleaseBinding = o.Nc, r._OrtRunWithBinding = o.Oc, r._OrtRun = o.Pc, r._OrtEndProfiling = o.Qc, Bo = r._OrtCreateWebGpuInstance = o.Rc, r._wgpuCreateInstance = o.Sc, jr = r._OrtGetWebGpuDevice = o.Tc, Jt = o.Uc, ve = r._free = o.Vc, nt = r._malloc = o.Wc, Oo = r._wgpuBufferRelease = o.Xc, Mo = o.Yc, Co = o.Zc, Do = o._c, Po = o.$c, Uo = o.ad, _o = o.dd, Ro = o.ed, No = o.od, ko = o.pd, Wo = o.qd, Hr = o.sd, qr = o.td, Yr = o.ud, Jr = o.vd, Bt = o.wd, Xr = o.xd, Fo = o.yd, Zr = o.Bd, Go = o.Cd, $o = o.Dd, zo = o.Ed, Kr = o.Fd, Vo = o.Gd, jo = o.Hd, Qr = o.Id, W = o.Jd, Ot = o.Kd, Ho = o.Ld, U = o.Md, Xt = o.Nd, _ = o.Od, qo = o.Pd, en = o.Qd, Yo = o.Rd, Jo = o.Sd, Xo = o.Td, tn = o.Ud, Zo = o.Vd, Ko = o.Wd, Qo = o.Xd, ea = o.Yd, ta = o.Zd, ra = o._d, na = o.$d, oa = o.ae, aa = o.be, sa = o.ce, ia = o.de, ua = o.ee, fa = o.fe, ca = o.ge, da = o.he, la = o.ie, pa = o.je, ma = o.ke, ha = o.le, ba = o.me, ga = o.oe, ya = o.pe, wa = o.qe, va = o.re, Ta = o.se, Ea = o.te, Sa = o.ue, Aa = o.Ie, xa = o.Je, La = o.Ke, Ia = o.Le, Ba = o.Me, Oa = o.Ne, Ma = o.Oe, Ca = o.Pe, Da = o.Qe, Pa = o.Re, Ua = o.Te, _a = o.vf, Ra = o.wf, Na = o.xf, ka = o.yf, E = u, ke;
    }
    var t, n = Or();
    return r.instantiateWasm ? new Promise((o) => {
      r.instantiateWasm(n, (u, c) => {
        o(e(u, c));
      });
    }) : i ? e(new WebAssembly.Instance(E, Or()), E) : (Ke ??= r.locateFile ? r.locateFile ? r.locateFile("ort-wasm-simd-threaded.asyncify.wasm", T) : T + "ort-wasm-simd-threaded.asyncify.wasm" : new URL("ort-wasm-simd-threaded.asyncify.wasm", import.meta.url).href, t = await async function(o) {
      var u = Ke;
      if (!S && !J(u)) try {
        var c = fetch(u, { credentials: "same-origin" });
        return await WebAssembly.instantiateStreaming(c, o);
      } catch (h) {
        R(`wasm streaming compile failed: ${h}`), R("falling back to ArrayBuffer instantiation");
      }
      return async function(h, m) {
        try {
          var y = await async function(A) {
            if (!S) try {
              var F = await g(A);
              return new Uint8Array(F);
            } catch {
            }
            if (A == Ke && S) A = new Uint8Array(S);
            else {
              if (!d) throw "both async and sync fetching of the wasm failed";
              A = d(A);
            }
            return A;
          }(h);
          return await WebAssembly.instantiate(y, m);
        } catch (A) {
          R(`failed to asynchronously prepare wasm: ${A}`), Z(A);
        }
      }(u, o);
    }(n), e(t.instance, t.module));
  }
  class $e {
    name = "ExitStatus";
    constructor(t) {
      this.message = `Program terminated with exit(${t})`, this.status = t;
    }
  }
  var xt = (e) => {
    e.terminate(), e.onmessage = () => {
    };
  }, kt = [], be = 0, he = null, ze = (e) => {
    Pe.length == 0 && (In(), Ln(Pe[0]));
    var t = Pe.pop();
    if (!t) return 6;
    Lt.push(t), et[e.cd] = t, t.cd = e.cd;
    var n = { gd: "run", He: e.Ge, rd: e.rd, cd: e.cd };
    return t.postMessage(n, e.we), 0;
  }, k = 0, N = (e, t, ...n) => {
    var o, u = 16 * n.length, c = _(), h = Xt(u), m = h >>> 3;
    for (o of n) typeof o == "bigint" ? ((l(), P)[m++ >>> 0] = 1n, (l(), P)[m++ >>> 0] = o) : ((l(), P)[m++ >>> 0] = 0n, (l(), Ee)[m++ >>> 0] = o);
    return e = $o(e, 0, u, h, t), U(c), e;
  };
  function ye(e) {
    if (i) return N(0, 1, e);
    if (x = e, !(0 < k)) {
      for (var t of Lt) xt(t);
      for (t of Pe) xt(t);
      Pe = [], Lt = [], et = {}, V = true;
    }
    b(0, new $e(e));
  }
  function Ve(e) {
    if (i) return N(1, 0, e);
    Qe(e);
  }
  var Qe = (e) => {
    if (x = e, i) throw Ve(e), "unwind";
    ye(e);
  }, Pe = [], Lt = [], Sn = [], et = {}, An = (e) => {
    var t = e.cd;
    delete et[t], Pe.push(e), Lt.splice(Lt.indexOf(e), 1), e.cd = 0, zo(t);
  };
  function xn() {
    Sn.forEach((e) => e());
  }
  var Ln = (e) => new Promise((t) => {
    e.onmessage = (u) => {
      var c = u.data;
      if (u = c.gd, c.nd && c.nd != Jt()) {
        var h = et[c.nd];
        h ? h.postMessage(c, c.we) : R(`Internal error! Worker sent a message "${u}" to target pthread ${c.nd}, but that thread no longer exists!`);
      } else u === "checkMailbox" ? Gt() : u === "spawnThread" ? ze(c) : u === "cleanupThread" ? le(() => {
        An(et[c.Se]);
      }) : u === "loaded" ? (e.loaded = true, t(e)) : c.target === "setimmediate" ? e.postMessage(c) : u === "uncaughtException" ? e.onerror(c.error) : u === "callHandler" ? r[c.Be](...c.args) : u && R(`worker sent an unknown command ${u}`);
    }, e.onerror = (u) => {
      throw R(`worker sent an error! ${u.filename}:${u.lineno}: ${u.message}`), u;
    };
    var n, o = [];
    for (n of []) r.propertyIsEnumerable(n) && o.push(n);
    e.postMessage({ gd: "load", Ce: o, Ue: je, Ve: E });
  });
  function In() {
    var e = new Worker((() => {
      let t = URL;
      return import.meta.url > "file:" && import.meta.url < "file;" ? new t("ort.webgpu.bundle.min.mjs", import.meta.url) : new URL(import.meta.url);
    })(), { type: "module", workerData: "em-pthread", name: "em-pthread" });
    Pe.push(e);
  }
  var je, gi = (e, t) => {
    k = 0, e = tn(e, t), 0 < k ? x = e : Kr(e);
  }, Wt = [], Ft = 0, ae = (e) => -9007199254740992 > e || 9007199254740992 < e ? NaN : Number(e);
  function yi(e) {
    var t = new Mr(e >>>= 0);
    return (l(), ee)[t.hd + 12 >>> 0] == 0 && (Bn(t, true), Ft--), On(t, false), Wt.push(t), Jo(e);
  }
  var mt = 0, wi = () => {
    W(0, 0);
    var e = Wt.pop();
    qo(e.Ad), mt = 0;
  };
  function Bn(e, t) {
    t = t ? 1 : 0, (l(), ee)[e.hd + 12 >>> 0] = t;
  }
  function On(e, t) {
    t = t ? 1 : 0, (l(), ee)[e.hd + 13 >>> 0] = t;
  }
  class Mr {
    constructor(t) {
      this.Ad = t, this.hd = t - 24;
    }
  }
  var Cr = (e) => {
    var t = mt;
    if (!t) return Ot(0), 0;
    var n = new Mr(t);
    (l(), w)[n.hd + 16 >>> 2 >>> 0] = t;
    var o = (l(), w)[n.hd + 4 >>> 2 >>> 0];
    if (!o) return Ot(0), t;
    for (var u of e) {
      if (u === 0 || u === o) break;
      if (Yo(u, o, n.hd + 16)) return Ot(u), t;
    }
    return Ot(o), t;
  };
  function vi() {
    return Cr([]);
  }
  function Ti(e) {
    return Cr([e >>> 0]);
  }
  function Ei(e, t, n, o) {
    return Cr([e >>> 0, t >>> 0, n >>> 0, o >>> 0]);
  }
  var Si = () => {
    var e = Wt.pop();
    e || Z("no exception to throw");
    var t = e.Ad;
    throw (l(), ee)[e.hd + 13 >>> 0] == 0 && (Wt.push(e), On(e, true), Bn(e, false), Ft++), en(t), mt = t;
  };
  function Ai(e, t, n) {
    var o = new Mr(e >>>= 0);
    throw t >>>= 0, n >>>= 0, (l(), w)[o.hd + 16 >>> 2 >>> 0] = 0, (l(), w)[o.hd + 4 >>> 2 >>> 0] = t, (l(), w)[o.hd + 8 >>> 2 >>> 0] = n, en(e), Ft++, mt = e;
  }
  var xi = () => Ft;
  function Mn(e, t, n, o) {
    return i ? N(2, 1, e, t, n, o) : Cn(e, t, n, o);
  }
  function Cn(e, t, n, o) {
    if (e >>>= 0, t >>>= 0, n >>>= 0, o >>>= 0, !globalThis.SharedArrayBuffer) return 6;
    var u = [];
    return i && u.length === 0 ? Mn(e, t, n, o) : (e = { Ge: n, cd: e, rd: o, we: u }, i ? (e.gd = "spawnThread", postMessage(e, u), 0) : ze(e));
  }
  function Li(e) {
    throw mt ||= e >>> 0, mt;
  }
  var Dn = globalThis.TextDecoder && new TextDecoder(), Pn = (e, t, n, o) => {
    if (n = t + n, o) return n;
    for (; e[t] && !(t >= n); ) ++t;
    return t;
  }, Un = (e, t = 0, n, o) => {
    if (16 < (n = Pn(e, t >>>= 0, n, o)) - t && e.buffer && Dn) return Dn.decode(e.buffer instanceof ArrayBuffer ? e.subarray(t, n) : e.slice(t, n));
    for (o = ""; t < n; ) {
      var u = e[t++];
      if (128 & u) {
        var c = 63 & e[t++];
        if ((224 & u) == 192) o += String.fromCharCode((31 & u) << 6 | c);
        else {
          var h = 63 & e[t++];
          65536 > (u = (240 & u) == 224 ? (15 & u) << 12 | c << 6 | h : (7 & u) << 18 | c << 12 | h << 6 | 63 & e[t++]) ? o += String.fromCharCode(u) : (u -= 65536, o += String.fromCharCode(55296 | u >> 10, 56320 | 1023 & u));
        }
      } else o += String.fromCharCode(u);
    }
    return o;
  }, ht = (e, t, n) => (e >>>= 0) ? Un((l(), te), e, t, n) : "";
  function _n(e, t, n) {
    return i ? N(3, 1, e, t, n) : 0;
  }
  function Rn(e, t) {
    if (i) return N(4, 1, e, t);
  }
  function Nn(e, t) {
    if (i) return N(5, 1, e, t);
  }
  function kn(e, t, n) {
    if (i) return N(6, 1, e, t, n);
  }
  function Wn(e, t, n) {
    return i ? N(7, 1, e, t, n) : 0;
  }
  function Fn(e, t) {
    if (i) return N(8, 1, e, t);
  }
  function Gn(e, t, n) {
    if (i) return N(9, 1, e, t, n);
  }
  function $n(e, t, n, o) {
    if (i) return N(10, 1, e, t, n, o);
  }
  function zn(e, t, n, o) {
    if (i) return N(11, 1, e, t, n, o);
  }
  function Vn(e, t, n, o) {
    if (i) return N(12, 1, e, t, n, o);
  }
  function jn(e) {
    if (i) return N(13, 1, e);
  }
  function Hn(e, t) {
    if (i) return N(14, 1, e, t);
  }
  function qn(e, t, n) {
    if (i) return N(15, 1, e, t, n);
  }
  var Ii = () => Z(""), Oe = (e) => {
    e >>>= 0;
    for (var t = ""; ; ) {
      var n = (l(), te)[e++ >>> 0];
      if (!n) return t;
      t += String.fromCharCode(n);
    }
  }, Dr = {}, Pr = {}, Bi = {}, bt = class extends Error {
    constructor(e) {
      super(e), this.name = "BindingError";
    }
  };
  function Ue(e, t, n = {}) {
    return function(o, u, c = {}) {
      var h = u.name;
      if (!o) throw new bt(`type "${h}" must have a positive integer typeid pointer`);
      if (Pr.hasOwnProperty(o)) {
        if (c.De) return;
        throw new bt(`Cannot register type '${h}' twice`);
      }
      Pr[o] = u, delete Bi[o], Dr.hasOwnProperty(o) && (u = Dr[o], delete Dr[o], u.forEach((m) => m()));
    }(e, t, n);
  }
  var Yn = (e, t, n) => {
    switch (t) {
      case 1:
        return n ? (o) => (l(), ee)[o >>> 0] : (o) => (l(), te)[o >>> 0];
      case 2:
        return n ? (o) => (l(), De)[o >>> 1 >>> 0] : (o) => (l(), Be)[o >>> 1 >>> 0];
      case 4:
        return n ? (o) => (l(), M)[o >>> 2 >>> 0] : (o) => (l(), w)[o >>> 2 >>> 0];
      case 8:
        return n ? (o) => (l(), P)[o >>> 3 >>> 0] : (o) => (l(), ce)[o >>> 3 >>> 0];
      default:
        throw new TypeError(`invalid integer width (${t}): ${e}`);
    }
  };
  function Oi(e, t, n, o, u) {
    e >>>= 0, n >>>= 0, t = Oe(t >>> 0);
    let c = (h) => h;
    if (o = o === 0n) {
      let h = 8 * n;
      c = (m) => BigInt.asUintN(h, m), u = c(u);
    }
    Ue(e, { name: t, bd: c, kd: (h, m) => (typeof m == "number" && (m = BigInt(m)), m), jd: Yn(t, n, !o), ld: null });
  }
  function Mi(e, t, n, o) {
    Ue(e >>>= 0, { name: t = Oe(t >>> 0), bd: function(u) {
      return !!u;
    }, kd: function(u, c) {
      return c ? n : o;
    }, jd: function(u) {
      return this.bd((l(), te)[u >>> 0]);
    }, ld: null });
  }
  var Jn = [], tt = [0, 1, , 1, null, 1, true, 1, false, 1];
  function Ur(e) {
    9 < (e >>>= 0) && --tt[e + 1] === 0 && (tt[e] = void 0, Jn.push(e));
  }
  var we = (e) => {
    if (!e) throw new bt(`Cannot use deleted val. handle = ${e}`);
    return tt[e];
  }, Se = (e) => {
    switch (e) {
      case void 0:
        return 2;
      case null:
        return 4;
      case true:
        return 6;
      case false:
        return 8;
      default:
        let t = Jn.pop() || tt.length;
        return tt[t] = e, tt[t + 1] = 1, t;
    }
  };
  function _r(e) {
    return this.bd((l(), w)[e >>> 2 >>> 0]);
  }
  var Ci = { name: "emscripten::val", bd: (e) => {
    var t = we(e);
    return Ur(e), t;
  }, kd: (e, t) => Se(t), jd: _r, ld: null };
  function Di(e) {
    return Ue(e >>> 0, Ci);
  }
  var Pi = (e, t) => {
    switch (t) {
      case 4:
        return function(n) {
          return this.bd((l(), ne)[n >>> 2 >>> 0]);
        };
      case 8:
        return function(n) {
          return this.bd((l(), Ee)[n >>> 3 >>> 0]);
        };
      default:
        throw new TypeError(`invalid float width (${t}): ${e}`);
    }
  };
  function Ui(e, t, n) {
    n >>>= 0, Ue(e >>>= 0, { name: t = Oe(t >>> 0), bd: (o) => o, kd: (o, u) => u, jd: Pi(t, n), ld: null });
  }
  function _i(e, t, n, o, u) {
    e >>>= 0, n >>>= 0, t = Oe(t >>> 0);
    let c = (m) => m;
    if (o === 0) {
      var h = 32 - 8 * n;
      c = (m) => m << h >>> h, u = c(u);
    }
    Ue(e, { name: t, bd: c, kd: (m, y) => y, jd: Yn(t, n, o !== 0), ld: null });
  }
  function Ri(e, t, n) {
    function o(c) {
      var h = (l(), w)[c >>> 2 >>> 0];
      return c = (l(), w)[c + 4 >>> 2 >>> 0], new u((l(), ee).buffer, c, h);
    }
    var u = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array, BigInt64Array, BigUint64Array][t];
    Ue(e >>>= 0, { name: n = Oe(n >>> 0), bd: o, jd: o }, { De: true });
  }
  var _e = (e, t, n) => {
    var o = (l(), te);
    if (t >>>= 0, 0 < n) {
      var u = t;
      n = t + n - 1;
      for (var c = 0; c < e.length; ++c) {
        var h = e.codePointAt(c);
        if (127 >= h) {
          if (t >= n) break;
          o[t++ >>> 0] = h;
        } else if (2047 >= h) {
          if (t + 1 >= n) break;
          o[t++ >>> 0] = 192 | h >> 6, o[t++ >>> 0] = 128 | 63 & h;
        } else if (65535 >= h) {
          if (t + 2 >= n) break;
          o[t++ >>> 0] = 224 | h >> 12, o[t++ >>> 0] = 128 | h >> 6 & 63, o[t++ >>> 0] = 128 | 63 & h;
        } else {
          if (t + 3 >= n) break;
          o[t++ >>> 0] = 240 | h >> 18, o[t++ >>> 0] = 128 | h >> 12 & 63, o[t++ >>> 0] = 128 | h >> 6 & 63, o[t++ >>> 0] = 128 | 63 & h, c++;
        }
      }
      o[t >>> 0] = 0, e = t - u;
    } else e = 0;
    return e;
  }, Re = (e) => {
    for (var t = 0, n = 0; n < e.length; ++n) {
      var o = e.charCodeAt(n);
      127 >= o ? t++ : 2047 >= o ? t += 2 : 55296 <= o && 57343 >= o ? (t += 4, ++n) : t += 3;
    }
    return t;
  };
  function Ni(e, t) {
    Ue(e >>>= 0, { name: t = Oe(t >>> 0), bd(n) {
      var o = (l(), w)[n >>> 2 >>> 0];
      return o = ht(n + 4, o, true), ve(n), o;
    }, kd(n, o) {
      o instanceof ArrayBuffer && (o = new Uint8Array(o));
      var u = typeof o == "string";
      if (!(u || ArrayBuffer.isView(o) && o.BYTES_PER_ELEMENT == 1)) throw new bt("Cannot pass non-string to std::string");
      var c = u ? Re(o) : o.length, h = nt(4 + c + 1), m = h + 4;
      return (l(), w)[h >>> 2 >>> 0] = c, u ? _e(o, m, c + 1) : (l(), te).set(o, m >>> 0), n !== null && n.push(ve, h), h;
    }, jd: _r, ld(n) {
      ve(n);
    } });
  }
  var Xn = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, ki = (e, t, n) => {
    if (e >>>= 1, 16 < (t = Pn((l(), Be), e, t / 2, n)) - e && Xn) return Xn.decode((l(), Be).slice(e, t));
    for (n = ""; e < t; ++e) {
      var o = (l(), Be)[e >>> 0];
      n += String.fromCharCode(o);
    }
    return n;
  }, Wi = (e, t, n) => {
    if (n ??= 2147483647, 2 > n) return 0;
    var o = t;
    n = (n -= 2) < 2 * e.length ? n / 2 : e.length;
    for (var u = 0; u < n; ++u) {
      var c = e.charCodeAt(u);
      (l(), De)[t >>> 1 >>> 0] = c, t += 2;
    }
    return (l(), De)[t >>> 1 >>> 0] = 0, t - o;
  }, Fi = (e) => 2 * e.length, Gi = (e, t, n) => {
    var o = "";
    e >>>= 2;
    for (var u = 0; !(u >= t / 4); u++) {
      var c = (l(), w)[e + u >>> 0];
      if (!c && !n) break;
      o += String.fromCodePoint(c);
    }
    return o;
  }, $i = (e, t, n) => {
    if (t >>>= 0, n ??= 2147483647, 4 > n) return 0;
    var o = t;
    n = o + n - 4;
    for (var u = 0; u < e.length; ++u) {
      var c = e.codePointAt(u);
      if (65535 < c && u++, (l(), M)[t >>> 2 >>> 0] = c, (t += 4) + 4 > n) break;
    }
    return (l(), M)[t >>> 2 >>> 0] = 0, t - o;
  }, zi = (e) => {
    for (var t = 0, n = 0; n < e.length; ++n) 65535 < e.codePointAt(n) && n++, t += 4;
    return t;
  };
  function Vi(e, t, n) {
    if (e >>>= 0, t >>>= 0, n = Oe(n >>>= 0), t === 2) var o = ki, u = Wi, c = Fi;
    else o = Gi, u = $i, c = zi;
    Ue(e, { name: n, bd: (h) => {
      var m = (l(), w)[h >>> 2 >>> 0];
      return m = o(h + 4, m * t, true), ve(h), m;
    }, kd: (h, m) => {
      if (typeof m != "string") throw new bt(`Cannot pass non-string to C++ string type ${n}`);
      var y = c(m), A = nt(4 + y + t);
      return (l(), w)[A >>> 2 >>> 0] = y / t, u(m, A + 4, y + t), h !== null && h.push(ve, A), A;
    }, jd: _r, ld(h) {
      ve(h);
    } });
  }
  function ji(e, t) {
    Ue(e >>>= 0, { Ee: true, name: t = Oe(t >>> 0), bd: () => {
    }, kd: () => {
    } });
  }
  function Hi(e) {
    Zr(e >>> 0, !f, 1, !s, 131072, false), xn();
  }
  var le = (e) => {
    if (!V) try {
      if (e(), !(0 < k)) try {
        i ? Jt() && Kr(x) : Qe(x);
      } catch (t) {
        t instanceof $e || t == "unwind" || b(0, t);
      }
    } catch (t) {
      t instanceof $e || t == "unwind" || b(0, t);
    }
  }, qi = !Atomics.waitAsync || globalThis.navigator?.userAgent && 91 > Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./) || [])[2]);
  function Rr(e) {
    e >>>= 0, qi || (Atomics.waitAsync((l(), M), e >>> 2, e).value.then(Gt), e += 128, Atomics.store((l(), M), e >>> 2, 1));
  }
  var Gt = () => le(() => {
    var e = Jt();
    e && (Rr(e), jo());
  });
  function Yi(e, t) {
    (e >>>= 0) == t >>> 0 ? setTimeout(Gt) : i ? postMessage({ nd: e, gd: "checkMailbox" }) : (e = et[e]) && e.postMessage({ gd: "checkMailbox" });
  }
  var Nr = [];
  function Ji(e, t, n, o, u) {
    for (t >>>= 0, u >>>= 0, Nr.length = 0, n = u >>> 3, o = u + o >>> 3; n < o; ) {
      var c;
      c = (l(), P)[n++ >>> 0] ? (l(), P)[n++ >>> 0] : (l(), Ee)[n++ >>> 0], Nr.push(c);
    }
    return (t ? rn[t] : Gf[e])(...Nr);
  }
  var Xi = () => {
    k = 0;
  };
  function Zi(e) {
    e >>>= 0, i ? postMessage({ gd: "cleanupThread", Se: e }) : An(et[e]);
  }
  function Ki(e) {
  }
  var $t = (e) => {
    try {
      e();
    } catch (t) {
      Z(t);
    }
  };
  function Qi(e) {
    var t = (...n) => {
      zt.push(e);
      try {
        return e(...n);
      } finally {
        V || (zt.pop(), Me && He === 1 && zt.length === 0 && (He = 0, k += 1, $t(Ra), typeof Fibers < "u" && Fibers.df()));
      }
    };
    return Qn.set(e, t), t;
  }
  var He = 0, Me = null, Zn = 0, zt = [], kr = /* @__PURE__ */ new Map(), Kn = /* @__PURE__ */ new Map(), Qn = /* @__PURE__ */ new Map(), eu = 0, Wr = null, tu = [], eo = (e) => function(t) {
    if (!V) {
      if (He === 0) {
        var n = false, o = false;
        t((u = 0) => {
          if (!V && (Zn = u, n = true, o)) {
            He = 2, $t(() => Na(Me)), typeof MainLoop < "u" && MainLoop.Ae && MainLoop.resume(), u = false;
            try {
              var c = function() {
                var y = (l(), M)[Me + 8 >>> 2 >>> 0];
                return y = Kn.get(y), y = Qn.get(y), --k, y();
              }();
            } catch (y) {
              c = y, u = true;
            }
            var h = false;
            if (!Me) {
              var m = Wr;
              m && (Wr = null, (u ? m.reject : m.resolve)(c), h = true);
            }
            if (u && !h) throw c;
          }
        }), o = true, n || (He = 1, Me = function() {
          var u = nt(65548), c = u + 12;
          if ((l(), w)[u >>> 2 >>> 0] = c, (l(), w)[u + 4 >>> 2 >>> 0] = c + 65536, c = zt[0], !kr.has(c)) {
            var h = eu++;
            kr.set(c, h), Kn.set(h, c);
          }
          return c = kr.get(c), (l(), M)[u + 8 >>> 2 >>> 0] = c, u;
        }(), typeof MainLoop < "u" && MainLoop.Ae && MainLoop.pause(), $t(() => _a(Me)));
      } else He === 2 ? (He = 0, $t(ka), ve(Me), Me = null, tu.forEach(le)) : Z(`invalid state: ${He}`);
      return Zn;
    }
  }((t) => {
    e().then(t);
  });
  function ru(e) {
    return e >>>= 0, eo(async () => {
      var t = await we(e);
      return Se(t);
    });
  }
  var Fr = [], nu = (e) => {
    var t = Fr.length;
    return Fr.push(e), t;
  }, ou = (e, t) => {
    for (var n = Array(e), o = 0; o < e; ++o) {
      var u = o, c = (l(), w)[t + 4 * o >>> 2 >>> 0], h = Pr[c];
      if (h === void 0) throw e = `parameter ${o}`, c = Lo(c), t = Oe(c), ve(c), new bt(`${e} has unknown type ${t}`);
      n[u] = h;
    }
    return n;
  }, au = (e, t, n) => {
    var o = [];
    return e = e(o, n), o.length && ((l(), w)[t >>> 2 >>> 0] = Se(o)), e;
  }, su = {}, Vt = (e) => {
    var t = su[e];
    return t === void 0 ? Oe(e) : t;
  };
  function iu(e, t, n) {
    var [o, ...u] = ou(e, t >>> 0);
    t = o.kd.bind(o);
    var c = u.map((y) => y.jd.bind(y));
    e--;
    var h = { toValue: we };
    switch (e = c.map((y, A) => {
      var F = `argFromPtr${A}`;
      return h[F] = y, `${F}(args${A ? "+" + 8 * A : ""})`;
    }), n) {
      case 0:
        var m = "toValue(handle)";
        break;
      case 2:
        m = "new (toValue(handle))";
        break;
      case 3:
        m = "";
        break;
      case 1:
        h.getStringOrSymbol = Vt, m = "toValue(handle)[getStringOrSymbol(methodName)]";
    }
    return m += `(${e})`, o.Ee || (h.toReturnWire = t, h.emval_returnValue = au, m = `return emval_returnValue(toReturnWire, destructorsRef, ${m})`), m = `return function (handle, methodName, destructorsRef, args) {
  ${m}
  }`, n = new Function(Object.keys(h), m)(...Object.values(h)), m = `methodCaller<(${u.map((y) => y.name)}) => ${o.name}>`, nu(Object.defineProperty(n, "name", { value: m }));
  }
  function uu(e, t) {
    return t >>>= 0, (e = we(e >>> 0)) == we(t);
  }
  function fu(e) {
    return (e >>>= 0) ? (e = Vt(e), Se(globalThis[e])) : Se(globalThis);
  }
  function cu(e) {
    return e = Vt(e >>> 0), Se(r[e]);
  }
  function du(e, t) {
    return t >>>= 0, e = we(e >>> 0), t = we(t), Se(e[t]);
  }
  function lu(e) {
    9 < (e >>>= 0) && (tt[e + 1] += 1);
  }
  function to(e, t, n, o, u) {
    return Fr[e >>> 0](t >>> 0, n >>> 0, o >>> 0, u >>> 0);
  }
  function pu(e, t, n, o, u) {
    return to(e >>> 0, t >>> 0, n >>> 0, o >>> 0, u >>> 0);
  }
  function mu() {
    return Se([]);
  }
  function hu(e) {
    e = we(e >>> 0);
    for (var t = Array(e.length), n = 0; n < e.length; n++) t[n] = e[n];
    return Se(t);
  }
  function bu(e) {
    return Se(Vt(e >>> 0));
  }
  function gu() {
    return Se({});
  }
  function yu(e) {
    for (var t = we(e >>>= 0); t.length; ) {
      var n = t.pop();
      t.pop()(n);
    }
    Ur(e);
  }
  function wu(e, t, n) {
    t >>>= 0, n >>>= 0, e = we(e >>> 0), t = we(t), n = we(n), e[t] = n;
  }
  function vu(e, t) {
    e = ae(e), t >>>= 0, e = new Date(1e3 * e), (l(), M)[t >>> 2 >>> 0] = e.getUTCSeconds(), (l(), M)[t + 4 >>> 2 >>> 0] = e.getUTCMinutes(), (l(), M)[t + 8 >>> 2 >>> 0] = e.getUTCHours(), (l(), M)[t + 12 >>> 2 >>> 0] = e.getUTCDate(), (l(), M)[t + 16 >>> 2 >>> 0] = e.getUTCMonth(), (l(), M)[t + 20 >>> 2 >>> 0] = e.getUTCFullYear() - 1900, (l(), M)[t + 24 >>> 2 >>> 0] = e.getUTCDay(), e = (e.getTime() - Date.UTC(e.getUTCFullYear(), 0, 1, 0, 0, 0, 0)) / 864e5 | 0, (l(), M)[t + 28 >>> 2 >>> 0] = e;
  }
  var ro = (e) => e % 4 == 0 && (e % 100 != 0 || e % 400 == 0), no = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335], oo = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  function Tu(e, t) {
    e = ae(e), t >>>= 0, e = new Date(1e3 * e), (l(), M)[t >>> 2 >>> 0] = e.getSeconds(), (l(), M)[t + 4 >>> 2 >>> 0] = e.getMinutes(), (l(), M)[t + 8 >>> 2 >>> 0] = e.getHours(), (l(), M)[t + 12 >>> 2 >>> 0] = e.getDate(), (l(), M)[t + 16 >>> 2 >>> 0] = e.getMonth(), (l(), M)[t + 20 >>> 2 >>> 0] = e.getFullYear() - 1900, (l(), M)[t + 24 >>> 2 >>> 0] = e.getDay();
    var n = (ro(e.getFullYear()) ? no : oo)[e.getMonth()] + e.getDate() - 1 | 0;
    (l(), M)[t + 28 >>> 2 >>> 0] = n, (l(), M)[t + 36 >>> 2 >>> 0] = -60 * e.getTimezoneOffset(), n = new Date(e.getFullYear(), 6, 1).getTimezoneOffset();
    var o = new Date(e.getFullYear(), 0, 1).getTimezoneOffset();
    e = 0 | (n != o && e.getTimezoneOffset() == Math.min(o, n)), (l(), M)[t + 32 >>> 2 >>> 0] = e;
  }
  function Eu(e) {
    e >>>= 0;
    var t = new Date((l(), M)[e + 20 >>> 2 >>> 0] + 1900, (l(), M)[e + 16 >>> 2 >>> 0], (l(), M)[e + 12 >>> 2 >>> 0], (l(), M)[e + 8 >>> 2 >>> 0], (l(), M)[e + 4 >>> 2 >>> 0], (l(), M)[e >>> 2 >>> 0], 0), n = (l(), M)[e + 32 >>> 2 >>> 0], o = t.getTimezoneOffset(), u = new Date(t.getFullYear(), 6, 1).getTimezoneOffset(), c = new Date(t.getFullYear(), 0, 1).getTimezoneOffset(), h = Math.min(c, u);
    return 0 > n ? (l(), M)[e + 32 >>> 2 >>> 0] = +(u != c && h == o) : 0 < n != (h == o) && (u = Math.max(c, u), t.setTime(t.getTime() + 6e4 * ((0 < n ? h : u) - o))), (l(), M)[e + 24 >>> 2 >>> 0] = t.getDay(), n = (ro(t.getFullYear()) ? no : oo)[t.getMonth()] + t.getDate() - 1 | 0, (l(), M)[e + 28 >>> 2 >>> 0] = n, (l(), M)[e >>> 2 >>> 0] = t.getSeconds(), (l(), M)[e + 4 >>> 2 >>> 0] = t.getMinutes(), (l(), M)[e + 8 >>> 2 >>> 0] = t.getHours(), (l(), M)[e + 12 >>> 2 >>> 0] = t.getDate(), (l(), M)[e + 16 >>> 2 >>> 0] = t.getMonth(), (l(), M)[e + 20 >>> 2 >>> 0] = t.getYear(), e = t.getTime(), BigInt(isNaN(e) ? -1 : e / 1e3);
  }
  function ao(e, t, n, o, u, c, h) {
    return i ? N(16, 1, e, t, n, o, u, c, h) : -52;
  }
  function so(e, t, n, o, u, c) {
    if (i) return N(17, 1, e, t, n, o, u, c);
  }
  var It = {}, Su = () => performance.timeOrigin + performance.now();
  function io(e, t) {
    if (i) return N(18, 1, e, t);
    if (It[e] && (clearTimeout(It[e].id), delete It[e]), !t) return 0;
    var n = setTimeout(() => {
      delete It[e], le(() => Vo(e, performance.timeOrigin + performance.now()));
    }, t);
    return It[e] = { id: n, cf: t }, 0;
  }
  function Au(e, t, n, o) {
    e >>>= 0, t >>>= 0, n >>>= 0, o >>>= 0;
    var u = (/* @__PURE__ */ new Date()).getFullYear(), c = new Date(u, 0, 1).getTimezoneOffset();
    u = new Date(u, 6, 1).getTimezoneOffset();
    var h = Math.max(c, u);
    (l(), w)[e >>> 2 >>> 0] = 60 * h, (l(), M)[t >>> 2 >>> 0] = +(c != u), e = (t = (m) => {
      var y = Math.abs(m);
      return `UTC${0 <= m ? "-" : "+"}${String(Math.floor(y / 60)).padStart(2, "0")}${String(y % 60).padStart(2, "0")}`;
    })(c), t = t(u), u < c ? (_e(e, n, 17), _e(t, o, 17)) : (_e(e, o, 17), _e(t, n, 17));
  }
  var xu = () => Date.now(), Lu = 1;
  function Iu(e, t, n) {
    if (n >>>= 0, !(0 <= e && 3 >= e)) return 28;
    if (e === 0) e = Date.now();
    else {
      if (!Lu) return 52;
      e = performance.timeOrigin + performance.now();
    }
    return e = Math.round(1e6 * e), (l(), P)[n >>> 3 >>> 0] = BigInt(e), 0;
  }
  var Gr = [], uo = (e, t) => {
    Gr.length = 0;
    for (var n; n = (l(), te)[e++ >>> 0]; ) {
      var o = n != 105;
      t += (o &= n != 112) && t % 8 ? 4 : 0, Gr.push(n == 112 ? (l(), w)[t >>> 2 >>> 0] : n == 106 ? (l(), P)[t >>> 3 >>> 0] : n == 105 ? (l(), M)[t >>> 2 >>> 0] : (l(), Ee)[t >>> 3 >>> 0]), t += o ? 8 : 4;
    }
    return Gr;
  };
  function Bu(e, t, n) {
    return e >>>= 0, t = uo(t >>> 0, n >>> 0), rn[e](...t);
  }
  function Ou(e, t, n) {
    return e >>>= 0, t = uo(t >>> 0, n >>> 0), rn[e](...t);
  }
  var Mu = () => {
  };
  function Cu(e, t) {
    return R(ht(e >>> 0, t >>> 0));
  }
  var Du = () => {
    throw k += 1, "unwind";
  };
  function Pu() {
    return 4294901760;
  }
  var Uu = () => 1, _u = () => navigator.hardwareConcurrency, rt = {}, fo = (e) => {
    var t = Re(e) + 1, n = nt(t);
    return n && _e(e, n, t), n;
  }, jt = (e) => {
    var t;
    return (t = /\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(e)) ? +t[1] : (t = /:(\d+):\d+(?:\)|$)/.exec(e)) ? 2147483648 | +t[1] : 0;
  }, co = (e) => {
    for (var t of e) (e = jt(t)) && (rt[e] = t);
  };
  function Ru() {
    var e = Error().stack.toString().split(`
`);
    return e[0] == "Error" && e.shift(), co(e), rt.ne = jt(e[3]), rt.Fe = e, rt.ne;
  }
  function Ht(e) {
    if (!(e = rt[e >>> 0])) return 0;
    var t;
    if (t = /^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(e)) e = t[1];
    else if (t = /^\s+at (.*) \(.*\)$/.exec(e)) e = t[1];
    else {
      if (!(t = /^(.+?)@/.exec(e))) return 0;
      e = t[1];
    }
    return ve(Ht.ve ?? 0), Ht.ve = fo(e), Ht.ve;
  }
  function Nu(e) {
    e >>>= 0;
    var t = (l(), te).length;
    if (e <= t || 4294901760 < e) return false;
    for (var n = 1; 4 >= n; n *= 2) {
      var o = t * (1 + 0.2 / n);
      o = Math.min(o, e + 100663296);
      e: {
        o = (Math.min(4294901760, 65536 * Math.ceil(Math.max(e, o) / 65536)) - je.buffer.byteLength + 65535) / 65536 | 0;
        try {
          je.grow(o), de();
          var u = 1;
          break e;
        } catch {
        }
        u = void 0;
      }
      if (u) return true;
    }
    return false;
  }
  function ku(e, t, n) {
    if (e >>>= 0, t >>>= 0, rt.ne == e) var o = rt.Fe;
    else (o = Error().stack.toString().split(`
`))[0] == "Error" && o.shift(), co(o);
    for (var u = 3; o[u] && jt(o[u]) != e; ) ++u;
    for (e = 0; e < n && o[e + u]; ++e) (l(), M)[t + 4 * e >>> 2 >>> 0] = jt(o[e + u]);
    return e;
  }
  var Ce = (e) => {
    var t = Re(e) + 1, n = Xt(t);
    return _e(e, n, t), n;
  }, gt = (e) => (l(), w)[e >>> 2 >>> 0] + 4294967296 * (l(), M)[e + 4 >>> 2 >>> 0], se = [], lo = (e, t) => {
    se[e >>> 0] = t;
  }, Ne = [], qt = [], yt = (e, t) => {
    qt[e] = new Promise((n) => t.finally(() => n(e)));
  }, C = (e) => {
    if (e) return se[e >>> 0];
  }, $r = (e, t) => {
    for (e = (l(), w)[e >>> 2 >>> 0]; e; e = (l(), w)[e >>> 2 >>> 0]) t[(l(), M)[e + 4 >>> 2 >>> 0]](e);
  }, Yt = (e, t, n) => {
    (l(), w)[e >>> 2 >>> 0] = t, (l(), w)[e + 4 >>> 2 >>> 0] = n;
  }, po = (e) => {
    var t = (l(), w)[e >>> 2 >>> 0];
    return e = (l(), w)[e + 4 >>> 2 >>> 0], ht(t, e);
  }, Ae = (e) => {
    var t = (l(), w)[e >>> 2 >>> 0];
    return e = (l(), w)[e + 4 >>> 2 >>> 0], t ? ht(t, e) : e === 0 ? "" : void 0;
  }, Wu = (e) => {
    var t = Ae(e + 4), n = (n = (l(), w)[e + 12 >>> 2 >>> 0]) ? C(n) : "auto";
    if (e += 16) {
      var o = C((l(), w)[e + 4 >>> 2 >>> 0]), u = (l(), w)[e + 16 >>> 2 >>> 0], c = (l(), w)[e + 20 >>> 2 >>> 0];
      if (u) {
        for (var h = {}, m = 0; m < u; ++m) {
          var y = c + 24 * m;
          h[po(y + 4)] = (l(), Ee)[y + 16 >>> 3 >>> 0];
        }
        u = h;
      } else u = void 0;
      e = { module: o, constants: u, entryPoint: Ae(e + 8) };
    } else e = void 0;
    return { label: t, layout: n, compute: e };
  }, mo = (e, t) => {
    function n(c, h, m, y = 0) {
      c = e[c] ?? y, (l(), w)[h + m >>> 2 >>> 0] = c;
    }
    function o(c, h, m, y = 0) {
      h += m, c = e[c] ?? y, (l(), w)[h >>> 2 >>> 0] = c, y = (l(), w)[h >>> 2 >>> 0], (l(), w)[h + 4 >>> 2 >>> 0] = (c - y) / 4294967296;
    }
    var u = (l(), w)[t >>> 2 >>> 0];
    n("maxTextureDimension1D", t, 4), n("maxTextureDimension2D", t, 8), n("maxTextureDimension3D", t, 12), n("maxTextureArrayLayers", t, 16), n("maxBindGroups", t, 20), n("maxBindGroupsPlusVertexBuffers", t, 24), n("maxBindingsPerBindGroup", t, 28), n("maxDynamicUniformBuffersPerPipelineLayout", t, 32), n("maxDynamicStorageBuffersPerPipelineLayout", t, 36), n("maxSampledTexturesPerShaderStage", t, 40), n("maxSamplersPerShaderStage", t, 44), n("maxStorageBuffersPerShaderStage", t, 48), n("maxStorageTexturesPerShaderStage", t, 52), n("maxUniformBuffersPerShaderStage", t, 56), n("minUniformBufferOffsetAlignment", t, 80), n("minStorageBufferOffsetAlignment", t, 84), o("maxUniformBufferBindingSize", t, 64), o("maxStorageBufferBindingSize", t, 72), n("maxVertexBuffers", t, 88), o("maxBufferSize", t, 96), n("maxVertexAttributes", t, 104), n("maxVertexBufferArrayStride", t, 108), n("maxInterStageShaderVariables", t, 112), n("maxColorAttachments", t, 116), n("maxColorAttachmentBytesPerSample", t, 120), n("maxComputeWorkgroupStorageSize", t, 124), n("maxComputeInvocationsPerWorkgroup", t, 128), n("maxComputeWorkgroupSizeX", t, 132), n("maxComputeWorkgroupSizeY", t, 136), n("maxComputeWorkgroupSizeZ", t, 140), n("maxComputeWorkgroupsPerDimension", t, 144), n("maxImmediateSize", t, 148), u !== 0 && (l(), n("maxStorageBuffersInVertexStage", u, 8, e.maxStorageBuffersPerShaderStage), n("maxStorageBuffersInFragmentStage", u, 16, e.maxStorageBuffersPerShaderStage), n("maxStorageTexturesInVertexStage", u, 12, e.maxStorageTexturesPerShaderStage), n("maxStorageTexturesInFragmentStage", u, 20, e.maxStorageTexturesPerShaderStage));
  }, Fu = (e, t) => {
    (l(), w)[t + 52 >>> 2 >>> 0] = e.subgroupMinSize, (l(), w)[t + 56 >>> 2 >>> 0] = e.subgroupMaxSize;
    var n = fo(e.vendor + e.architecture + e.device + e.description), o = Re(e.vendor);
    Yt(t + 4, n, o), n += o, o = Re(e.architecture), Yt(t + 12, n, o), n += o, o = Re(e.device), Yt(t + 20, n, o), n += o, o = Re(e.description), Yt(t + 28, n, o), n += o, (l(), M)[t + 36 >>> 2 >>> 0] = 2, n = e.isFallbackAdapter ? 3 : 4, (l(), M)[t + 40 >>> 2 >>> 0] = n, (l(), w)[t + 44 >>> 2 >>> 0] = 0, (l(), w)[t + 48 >>> 2 >>> 0] = 0, $r(t, { 327739: (u) => {
      let c = 0, h = 0;
      if (e.subgroupMatrixConfigs) {
        c = e.subgroupMatrixConfigs.length, h = nt(20 * c);
        for (let [m, y] of e.subgroupMatrixConfigs.entries()) {
          let A = h + 20 * m, F = bo.indexOf(y.componentType), j = bo.indexOf(y.resultComponentType);
          (l(), M)[A >>> 2 >>> 0] = F, (l(), M)[A + 4 >>> 2 >>> 0] = j, (l(), w)[A + 8 >>> 2 >>> 0] = y.M, (l(), w)[A + 12 >>> 2 >>> 0] = y.N, (l(), w)[A + 16 >>> 2 >>> 0] = y.K;
        }
      }
      (l(), w)[u + 12 >>> 2 >>> 0] = h, (l(), w)[u + 8 >>> 2 >>> 0] = c;
    } });
  }, Gu = [, , "uniform", "storage", "read-only-storage"], $u = [, "validation", "out-of-memory", "internal"], zu = [, "compatibility", "core"], ho = { 1: "core-features-and-limits", 2: "depth-clip-control", 3: "depth32float-stencil8", 4: "texture-compression-bc", 5: "texture-compression-bc-sliced-3d", 6: "texture-compression-etc2", 7: "texture-compression-astc", 8: "texture-compression-astc-sliced-3d", 9: "timestamp-query", 10: "indirect-first-instance", 11: "shader-f16", 12: "rg11b10ufloat-renderable", 13: "bgra8unorm-storage", 14: "float32-filterable", 15: "float32-blendable", 16: "clip-distances", 17: "dual-source-blending", 18: "subgroups", 19: "texture-formats-tier1", 20: "texture-formats-tier2", 21: "primitive-index", 22: "texture-component-swizzle", 23: "subgroup-size-control", 327692: "chromium-experimental-unorm16-texture-formats", 327729: "chromium-experimental-multi-draw-indirect", 327732: "chromium-experimental-subgroup-matrix" }, Vu = [, "low-power", "high-performance"], ju = [, "occlusion", "timestamp"], Hu = [, , "filtering", "non-filtering", "comparison"], qu = [, , "write-only", "read-only", "read-write"], bo = [, "f32", "f16", "u32", "i32", "u8", "i8"], Yu = [, "r8unorm", "r8snorm", "r8uint", "r8sint", "r16unorm", "r16snorm", "r16uint", "r16sint", "r16float", "rg8unorm", "rg8snorm", "rg8uint", "rg8sint", "r32float", "r32uint", "r32sint", "rg16unorm", "rg16snorm", "rg16uint", "rg16sint", "rg16float", "rgba8unorm", "rgba8unorm-srgb", "rgba8snorm", "rgba8uint", "rgba8sint", "bgra8unorm", "bgra8unorm-srgb", "rgb10a2uint", "rgb10a2unorm", "rg11b10ufloat", "rgb9e5ufloat", "rg32float", "rg32uint", "rg32sint", "rgba16unorm", "rgba16snorm", "rgba16uint", "rgba16sint", "rgba16float", "rgba32float", "rgba32uint", "rgba32sint", "stencil8", "depth16unorm", "depth24plus", "depth24plus-stencil8", "depth32float", "depth32float-stencil8", "bc1-rgba-unorm", "bc1-rgba-unorm-srgb", "bc2-rgba-unorm", "bc2-rgba-unorm-srgb", "bc3-rgba-unorm", "bc3-rgba-unorm-srgb", "bc4-r-unorm", "bc4-r-snorm", "bc5-rg-unorm", "bc5-rg-snorm", "bc6h-rgb-ufloat", "bc6h-rgb-float", "bc7-rgba-unorm", "bc7-rgba-unorm-srgb", "etc2-rgb8unorm", "etc2-rgb8unorm-srgb", "etc2-rgb8a1unorm", "etc2-rgb8a1unorm-srgb", "etc2-rgba8unorm", "etc2-rgba8unorm-srgb", "eac-r11unorm", "eac-r11snorm", "eac-rg11unorm", "eac-rg11snorm", "astc-4x4-unorm", "astc-4x4-unorm-srgb", "astc-5x4-unorm", "astc-5x4-unorm-srgb", "astc-5x5-unorm", "astc-5x5-unorm-srgb", "astc-6x5-unorm", "astc-6x5-unorm-srgb", "astc-6x6-unorm", "astc-6x6-unorm-srgb", "astc-8x5-unorm", "astc-8x5-unorm-srgb", "astc-8x6-unorm", "astc-8x6-unorm-srgb", "astc-8x8-unorm", "astc-8x8-unorm-srgb", "astc-10x5-unorm", "astc-10x5-unorm-srgb", "astc-10x6-unorm", "astc-10x6-unorm-srgb", "astc-10x8-unorm", "astc-10x8-unorm-srgb", "astc-10x10-unorm", "astc-10x10-unorm-srgb", "astc-12x10-unorm", "astc-12x10-unorm-srgb", "astc-12x12-unorm", "astc-12x12-unorm-srgb"], Ju = [, , "float", "unfilterable-float", "depth", "sint", "uint"], go = [, "1d", "2d", "2d-array", "cube", "cube-array", "3d"], Xu = { undefined: 1, unknown: 1, destroyed: 2 };
  function Zu(e, t, n, o, u, c) {
    t = ae(t), n = ae(n), o >>>= 0, u >>>= 0, c >>>= 0;
    var h = C(e >>> 0);
    if (e = {}, c) {
      var m = (l(), w)[c + 12 >>> 2 >>> 0];
      if (m) {
        var y = (l(), w)[c + 16 >>> 2 >>> 0];
        e.requiredFeatures = Array.from((l(), w).subarray(y >>> 2 >>> 0, y + 4 * m >>> 2 >>> 0), (I) => ho[I]);
      }
      if (m = (l(), w)[c + 20 >>> 2 >>> 0]) {
        let I = function(pe, ue, ot, at = false) {
          ue += ot, (ue = (l(), w)[ue >>> 2 >>> 0]) == 4294967295 || at && ue == 0 || (A[pe] = ue);
        }, q = function(pe, ue, ot) {
          ue += ot, ot = (l(), w)[ue >>> 2 >>> 0];
          var at = (l(), w)[ue + 4 >>> 2 >>> 0];
          ot == 4294967295 && at == 4294967295 || (A[pe] = gt(ue));
        };
        var F = I, j = q;
        y = (l(), w)[m >>> 2 >>> 0];
        var A = {};
        I("maxTextureDimension1D", m, 4), I("maxTextureDimension2D", m, 8), I("maxTextureDimension3D", m, 12), I("maxTextureArrayLayers", m, 16), I("maxBindGroups", m, 20), I("maxBindGroupsPlusVertexBuffers", m, 24), I("maxBindingsPerBindGroup", m, 28), I("maxDynamicUniformBuffersPerPipelineLayout", m, 32), I("maxDynamicStorageBuffersPerPipelineLayout", m, 36), I("maxSampledTexturesPerShaderStage", m, 40), I("maxSamplersPerShaderStage", m, 44), I("maxStorageBuffersPerShaderStage", m, 48), I("maxStorageTexturesPerShaderStage", m, 52), I("maxUniformBuffersPerShaderStage", m, 56), I("minUniformBufferOffsetAlignment", m, 80), I("minStorageBufferOffsetAlignment", m, 84), q("maxUniformBufferBindingSize", m, 64), q("maxStorageBufferBindingSize", m, 72), I("maxVertexBuffers", m, 88), q("maxBufferSize", m, 96), I("maxVertexAttributes", m, 104), I("maxVertexBufferArrayStride", m, 108), I("maxInterStageShaderVariables", m, 112), I("maxColorAttachments", m, 116), I("maxColorAttachmentBytesPerSample", m, 120), I("maxComputeWorkgroupStorageSize", m, 124), I("maxComputeInvocationsPerWorkgroup", m, 128), I("maxComputeWorkgroupSizeX", m, 132), I("maxComputeWorkgroupSizeY", m, 136), I("maxComputeWorkgroupSizeZ", m, 140), I("maxComputeWorkgroupsPerDimension", m, 144), I("maxImmediateSize", m, 148, true), y !== 0 && (l(), "maxStorageBuffersInVertexStage" in GPUSupportedLimits.prototype && (I("maxStorageBuffersInVertexStage", y, 8), I("maxStorageTexturesInVertexStage", y, 12), I("maxStorageBuffersInFragmentStage", y, 16), I("maxStorageTexturesInFragmentStage", y, 20))), e.requiredLimits = A;
      }
      (m = (l(), w)[c + 24 >>> 2 >>> 0]) && (m = { label: Ae(m + 4) }, e.defaultQueue = m), e.label = Ae(c + 4);
    }
    k += 1, yt(t, h.requestDevice(e).then((I) => {
      --k, le(() => {
        se[u >>> 0] = I.queue, se[o >>> 0] = I, k += 1, yt(n, I.lost.then((q) => {
          le(() => {
            I.onuncapturederror = () => {
            };
            var pe = _(), ue = Ce(q.message);
            qr(n, Xu[q.reason], ue), U(pe);
          }), --k;
        })), I.onuncapturederror = (q) => {
          var pe = 5;
          q.error instanceof GPUValidationError ? pe = 2 : q.error instanceof GPUOutOfMemoryError ? pe = 3 : q.error instanceof GPUInternalError && (pe = 4);
          var ue = _();
          q = Ce(q.error.message), Fo(o, pe, q), U(ue);
        }, "adapterInfo" in I || (I.adapterInfo = h.info), Xr(t, 1, o, 0);
      });
    }, (I) => {
      --k, le(() => {
        var q = _(), pe = Ce(I.message);
        Xr(t, 3, o, pe), n && qr(n, 4, pe), U(q);
      });
    }));
  }
  function Ku(e) {
    var t = C(e >>>= 0), n = Ne[e];
    if (n) {
      for (var o = 0; o < n.length; ++o) n[o]();
      delete Ne[e];
    }
    t.destroy();
  }
  function Qu(e, t, n) {
    n >>>= 0;
    var o = C(e >>>= 0);
    n == 4294967295 && (n = void 0);
    try {
      var u = o.getMappedRange(t >>> 0, n);
    } catch {
      return 0;
    }
    var c = Qr(16, u.byteLength);
    return (l(), te).set(new Uint8Array(u), c >>> 0), Ne[e].push(() => ve(c)), c;
  }
  function ef(e, t, n) {
    n >>>= 0;
    var o = C(e >>>= 0);
    n == 4294967295 && (n = void 0);
    try {
      var u = o.getMappedRange(t >>> 0, n);
    } catch {
      return 0;
    }
    var c = Qr(16, u.byteLength);
    return (l(), te).fill(0, c, u.byteLength), Ne[e].push(() => {
      new Uint8Array(u).set((l(), te).subarray(c >>> 0, c + u.byteLength >>> 0)), ve(c);
    }), c;
  }
  function tf(e, t, n, o, u) {
    e >>>= 0, t = ae(t), n = ae(n), u >>>= 0;
    var c = C(e);
    Ne[e] = [], u == 4294967295 && (u = void 0), k += 1, yt(t, c.mapAsync(n, o >>> 0, u).then(() => {
      --k, le(() => {
        Yr(t, 1, 0);
      });
    }, (h) => {
      --k, le(() => {
        _();
        var m = Ce(h.message);
        Yr(t, h.name === "AbortError" ? 4 : h.name === "OperationError" ? 3 : 0, m), delete Ne[e];
      });
    }));
  }
  function rf(e) {
    var t = C(e >>>= 0), n = Ne[e];
    if (n) {
      for (var o = 0; o < n.length; ++o) n[o]();
      delete Ne[e], t.unmap();
    }
  }
  function nf(e) {
    delete se[e >>> 0];
  }
  function of(e, t, n) {
    e >>>= 0, t >>>= 0, n >>>= 0;
    var o = !!(l(), w)[t + 32 >>> 2 >>> 0];
    t = { label: Ae(t + 4), usage: (l(), w)[t + 16 >>> 2 >>> 0], size: gt(t + 24), mappedAtCreation: o }, e = C(e);
    try {
      var u = e.createBuffer(t);
    } catch {
      return false;
    }
    return se[n >>> 0] = u, o && (Ne[n] = []), true;
  }
  function af(e, t, n, o) {
    e >>>= 0, t = ae(t), o >>>= 0, n = Wu(n >>> 0), e = C(e), k += 1, yt(t, e.createComputePipelineAsync(n).then((u) => {
      --k, le(() => {
        se[o >>> 0] = u, Hr(t, 1, o, 0);
      });
    }, (u) => {
      --k, le(() => {
        var c = _(), h = Ce(u.message);
        Hr(t, u.reason === "validation" ? 3 : u.reason === "internal" ? 4 : 0, o, h), U(c);
      });
    }));
  }
  function sf(e, t, n) {
    e >>>= 0, t >>>= 0, n >>>= 0;
    var o = (l(), w)[t >>> 2 >>> 0], u = (l(), M)[o + 4 >>> 2 >>> 0];
    t = { label: Ae(t + 4), code: "" }, u === 2 && (t.code = po(o + 8)), e = C(e).createShaderModule(t), se[n >>> 0] = e;
  }
  var uf = (e) => {
    (e = C(e)).onuncapturederror = null, e.destroy();
  };
  function ff(e, t) {
    t = ae(t), e = C(e >>> 0), k += 1, yt(t, e.popErrorScope().then((n) => {
      --k, le(() => {
        var o = 5;
        n ? n instanceof GPUValidationError ? o = 2 : n instanceof GPUOutOfMemoryError ? o = 3 : n instanceof GPUInternalError && (o = 4) : o = 1;
        var u = _(), c = n ? Ce(n.message) : 0;
        Jr(t, 1, o, c), U(u);
      });
    }, (n) => {
      --k, le(() => {
        var o = _(), u = Ce(n.message);
        Jr(t, 1, 5, u), U(o);
      });
    }));
  }
  function cf(e, t, n, o) {
    if (t = ae(t), o >>>= 0, n >>>= 0) {
      var u = { featureLevel: zu[(l(), M)[n + 4 >>> 2 >>> 0]], powerPreference: Vu[(l(), M)[n + 8 >>> 2 >>> 0]], forceFallbackAdapter: !!(l(), w)[n + 12 >>> 2 >>> 0] };
      (e = (l(), w)[n >>> 2 >>> 0]) !== 0 && (l(), u.ff = !!(l(), w)[e + 8 >>> 2 >>> 0]);
    }
    "gpu" in navigator ? (k += 1, yt(t, navigator.gpu.requestAdapter(u).then((c) => {
      --k, le(() => {
        if (c) se[o >>> 0] = c, Bt(t, 1, o, 0);
        else {
          var h = _(), m = Ce("WebGPU not available on this browser (requestAdapter returned null)");
          Bt(t, 3, o, m), U(h);
        }
      });
    }, (c) => {
      --k, le(() => {
        var h = _(), m = Ce(c.message);
        Bt(t, 4, o, m), U(h);
      });
    }))) : (u = _(), e = Ce("WebGPU not available on this browser (navigator.gpu is not available)"), Bt(t, 3, o, e), U(u));
  }
  function df(e, t, n) {
    return e >>>= 0, t >>>= 0, n >>>= 0, eo(async () => {
      var o = [];
      if (n) {
        var u = (l(), M)[n >>> 2 >>> 0];
        o.length = t + 1, o[t] = new Promise((m) => setTimeout(m, u, 0));
      } else o.length = t;
      for (var c = 0; c < t; ++c) {
        var h = gt(e + 8 * c);
        if (!(h in qt)) return h;
        o[c] = qt[h];
      }
      return o = await Promise.race(o), delete qt[o], o;
    });
  }
  var zr, Vr = {}, yo = () => {
    if (!zr) {
      var e, t = { USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8", _: "./this.program" };
      for (e in Vr) Vr[e] === void 0 ? delete t[e] : t[e] = Vr[e];
      var n = [];
      for (e in t) n.push(`${e}=${t[e]}`);
      zr = n;
    }
    return zr;
  };
  function wo(e, t) {
    if (i) return N(19, 1, e, t);
    e >>>= 0, t >>>= 0;
    var n, o = 0, u = 0;
    for (n of yo()) {
      var c = t + o;
      (l(), w)[e + u >>> 2 >>> 0] = c, o += _e(n, c, 1 / 0) + 1, u += 4;
    }
    return 0;
  }
  function vo(e, t) {
    if (i) return N(20, 1, e, t);
    e >>>= 0, t >>>= 0;
    var n = yo();
    for (var o of ((l(), w)[e >>> 2 >>> 0] = n.length, e = 0, n)) e += Re(o) + 1;
    return (l(), w)[t >>> 2 >>> 0] = e, 0;
  }
  function To(e) {
    return i ? N(21, 1, e) : 52;
  }
  function Eo(e, t, n, o, u) {
    return i ? N(22, 1, e, t, n, o, u) : 52;
  }
  function So(e, t, n, o) {
    return i ? N(23, 1, e, t, n, o) : 52;
  }
  function Ao(e, t, n, o) {
    return i ? N(24, 1, e, t, n, o) : 70;
  }
  var lf = [null, [], []];
  function xo(e, t, n, o) {
    if (i) return N(25, 1, e, t, n, o);
    t >>>= 0, n >>>= 0, o >>>= 0;
    for (var u = 0, c = 0; c < n; c++) {
      var h = (l(), w)[t >>> 2 >>> 0], m = (l(), w)[t + 4 >>> 2 >>> 0];
      t += 8;
      for (var y = 0; y < m; y++) {
        var A = e, F = (l(), te)[h + y >>> 0], j = lf[A];
        F === 0 || F === 10 ? ((A === 1 ? Y : R)(Un(j)), j.length = 0) : j.push(F);
      }
      u += m;
    }
    return (l(), w)[o >>> 2 >>> 0] = u, 0;
  }
  function pf(e) {
    return e >>> 0;
  }
  function mf(e, t) {
    return mo(C(e >>> 0).limits, t >>> 0), 1;
  }
  function hf(e, t) {
    return C(e >>> 0).features.has(ho[t]);
  }
  function bf(e) {
    return BigInt(C(e >>> 0).size);
  }
  function gf(e) {
    return BigInt(C(e >>> 0).usage);
  }
  function yf(e, t) {
    if (e >>>= 0, t >>>= 0) {
      var n = Ae(t + 4);
      n = { label: n, timestampWrites: t = (t = (l(), w)[t + 12 >>> 2 >>> 0]) !== 0 ? { querySet: C((l(), w)[t + 4 >>> 2 >>> 0]), beginningOfPassWriteIndex: (l(), w)[t + 8 >>> 2 >>> 0], endOfPassWriteIndex: (l(), w)[t + 12 >>> 2 >>> 0] } : void 0 };
    }
    return t = C(e), e = Uo(0), n = t.beginComputePass(n), se[e >>> 0] = n, e;
  }
  function wf(e, t, n, o) {
    n = ae(n), (o = ae(o)) == -1 && (o = void 0), (e = C(e >>> 0)).clearBuffer(C(t >>> 0), n, o);
  }
  function vf(e, t, n, o, u, c) {
    n = ae(n), u = ae(u), c = ae(c), C(e >>> 0).copyBufferToBuffer(C(t >>> 0), n, C(o >>> 0), u, c);
  }
  function Tf(e) {
    var t = C(e >>> 0);
    return e = Do(0), t = t.finish(), se[e >>> 0] = t, e;
  }
  function Ef(e, t, n, o, u, c) {
    c = ae(c), C(e >>> 0).resolveQuerySet(C(t >>> 0), n, o, C(u >>> 0), c);
  }
  function Sf(e, t, n, o) {
    C(e >>> 0).dispatchWorkgroups(t, n, o);
  }
  function Af(e, t, n) {
    n = ae(n), C(e >>> 0).dispatchWorkgroupsIndirect(C(t >>> 0), n);
  }
  function xf(e) {
    C(e >>> 0).end();
  }
  function Lf(e, t, n, o, u) {
    o >>>= 0, u >>>= 0, e = C(e >>> 0), n = C(n >>> 0), o == 0 ? e.setBindGroup(t, n) : e.setBindGroup(t, n, (l(), w), u >>> 2, o);
  }
  function If(e, t) {
    C(e >>> 0).setPipeline(C(t >>> 0));
  }
  function Bf(e, t, n) {
    C(e >>> 0).ef(C(t >>> 0), n);
  }
  function Of(e, t) {
    function n(u) {
      var c = (l(), w)[u + 8 >>> 2 >>> 0], h = (l(), w)[u + 32 >>> 2 >>> 0], m = (l(), w)[u + 36 >>> 2 >>> 0], y = 0;
      return $r(u, { 14: (A) => {
        y = (l(), w)[A + 8 >>> 2 >>> 0];
      } }), c ? ((h = gt(u + 24)) == -1 && (h = void 0), c = { buffer: C(c), offset: gt(u + 16), size: h }) : c = C(h || m || y), { binding: (l(), w)[u + 4 >>> 2 >>> 0], resource: c };
    }
    e >>>= 0, t = { label: Ae((t >>>= 0) + 4), layout: C((l(), w)[t + 12 >>> 2 >>> 0]), entries: function(u, c) {
      for (var h = [], m = 0; m < u; ++m) h.push(n(c + 40 * m));
      return h;
    }((l(), w)[t + 16 >>> 2 >>> 0], (l(), w)[t + 20 >>> 2 >>> 0]) }, e = C(e);
    var o = Mo(0);
    return lo(o, e.createBindGroup(t)), o;
  }
  function Mf(e, t) {
    function n(y) {
      var A = (l(), w)[y + 4 >>> 2 >>> 0];
      if (A) return { type: Gu[A], hasDynamicOffset: !!(l(), w)[y + 8 >>> 2 >>> 0], minBindingSize: gt(y + 16) };
    }
    function o(y) {
      if (y = (l(), w)[y + 4 >>> 2 >>> 0]) return { type: Hu[y] };
    }
    function u(y) {
      var A = (l(), w)[y + 4 >>> 2 >>> 0];
      if (A) return { sampleType: Ju[A], viewDimension: go[(l(), M)[y + 8 >>> 2 >>> 0]], multisampled: !!(l(), w)[y + 12 >>> 2 >>> 0] };
    }
    function c(y) {
      var A = (l(), w)[y + 4 >>> 2 >>> 0];
      if (A) return { access: qu[A], format: Yu[(l(), M)[y + 8 >>> 2 >>> 0]], viewDimension: go[(l(), M)[y + 12 >>> 2 >>> 0]] };
    }
    function h(y) {
      var A = { binding: (l(), w)[y + 4 >>> 2 >>> 0], visibility: (l(), w)[y + 8 >>> 2 >>> 0], buffer: n(y + 24), sampler: o(y + 48), texture: u(y + 56), storageTexture: c(y + 72) };
      return $r(y, { 13: () => {
        A.externalTexture = {};
      } }), A;
    }
    e >>>= 0, t = { label: Ae((t >>>= 0) + 4), entries: function(y, A) {
      for (var F = [], j = 0; j < y; ++j) F.push(h(A + 88 * j));
      return F;
    }((l(), w)[t + 12 >>> 2 >>> 0], (l(), w)[t + 16 >>> 2 >>> 0]) }, e = C(e);
    var m = Co(0);
    return lo(m, e.createBindGroupLayout(t)), m;
  }
  function Cf(e, t) {
    var n;
    return e >>>= 0, (t >>>= 0) && (n = { label: Ae(t + 4) }), t = C(e), e = Po(0), n = t.createCommandEncoder(n), se[e >>> 0] = n, e;
  }
  function Df(e, t) {
    e >>>= 0, t >>>= 0;
    for (var n = (l(), w)[t + 12 >>> 2 >>> 0], o = (l(), w)[t + 16 >>> 2 >>> 0], u = [], c = 0; c < n; ++c) u.push(C((l(), w)[o + 4 * c >>> 2 >>> 0]));
    return t = { label: Ae(t + 4), bindGroupLayouts: u, immediateSize: (l(), w)[t + 20 >>> 2 >>> 0] }, n = C(e), e = _o(0), t = n.createPipelineLayout(t), se[e >>> 0] = t, e;
  }
  function Pf(e, t) {
    e >>>= 0, t >>>= 0, t = { type: ju[(l(), M)[t + 12 >>> 2 >>> 0]], count: (l(), w)[t + 16 >>> 2 >>> 0] };
    var n = C(e);
    return e = Ro(0), t = n.createQuerySet(t), se[e >>> 0] = t, e;
  }
  function Uf(e, t) {
    return Fu(C(e >>> 0).adapterInfo, t >>> 0), 1;
  }
  var _f = { "core-features-and-limits": 1, "depth-clip-control": 2, "depth32float-stencil8": 3, "texture-compression-bc": 4, "texture-compression-bc-sliced-3d": 5, "texture-compression-etc2": 6, "texture-compression-astc": 7, "texture-compression-astc-sliced-3d": 8, "timestamp-query": 9, "indirect-first-instance": 10, "shader-f16": 11, "rg11b10ufloat-renderable": 12, "bgra8unorm-storage": 13, "float32-filterable": 14, "float32-blendable": 15, "clip-distances": 16, "dual-source-blending": 17, subgroups: 18, "texture-formats-tier1": 19, "texture-formats-tier2": 20, "primitive-index": 21, "texture-component-swizzle": 22, "subgroup-size-control": 23, "chromium-experimental-unorm16-texture-formats": 327692, "chromium-experimental-multi-draw-indirect": 327729, "chromium-experimental-subgroup-matrix": 327732 };
  function Rf(e, t) {
    t >>>= 0;
    var n = C(e >>> 0);
    e = nt(4 * n.features.size);
    var o = 0, u = 0;
    for (let c of n.features) 0 <= (n = _f[c]) && ((l(), M)[e + o >>> 2 >>> 0] = n, o += 4, u++);
    (l(), w)[t + 4 >>> 2 >>> 0] = e, (l(), w)[t >>> 2 >>> 0] = u;
  }
  function Nf(e, t) {
    return mo(C(e >>> 0).limits, t >>> 0), 1;
  }
  function kf(e, t) {
    C(e >>> 0).pushErrorScope($u[t]);
  }
  function Wf(e, t, n) {
    t >>>= 0, n >>>= 0, e = C(e >>> 0), t = Array.from((l(), M).subarray(n >>> 2 >>> 0, n + 4 * t >>> 2 >>> 0), (o) => C(o)), e.submit(t);
  }
  function Ff(e, t, n, o, u) {
    n = ae(n), o >>>= 0, u >>>= 0, e = C(e >>> 0), t = C(t >>> 0), o = (l(), te).subarray(o >>> 0, o + u >>> 0), e.writeBuffer(t, n, o, 0, u);
  }
  i || function() {
    for (var e = r.numThreads - 1; e--; ) In();
    kt.push(async () => {
      var t = async function() {
        if (!i) return Promise.all(Pe.map(Ln));
      }();
      be++, await t, --be == 0 && he && (t = he, he = null, t());
    });
  }(), i || (je = new WebAssembly.Memory({ initial: 256, maximum: 65536, shared: true }), de()), r.wasmBinary && (S = r.wasmBinary), r.stackSave = () => _(), r.stackRestore = (e) => U(e), r.stackAlloc = (e) => Xt(e), r.setValue = function(e, t, n = "i8") {
    switch (n.endsWith("*") && (n = "*"), n) {
      case "i1":
      case "i8":
        (l(), ee)[e >>> 0] = t;
        break;
      case "i16":
        (l(), De)[e >>> 1 >>> 0] = t;
        break;
      case "i32":
        (l(), M)[e >>> 2 >>> 0] = t;
        break;
      case "i64":
        (l(), P)[e >>> 3 >>> 0] = BigInt(t);
        break;
      case "float":
        (l(), ne)[e >>> 2 >>> 0] = t;
        break;
      case "double":
        (l(), Ee)[e >>> 3 >>> 0] = t;
        break;
      case "*":
        (l(), w)[e >>> 2 >>> 0] = t;
        break;
      default:
        Z(`invalid type for setValue: ${n}`);
    }
  }, r.getValue = function(e, t = "i8") {
    switch (t.endsWith("*") && (t = "*"), t) {
      case "i1":
      case "i8":
        return (l(), ee)[e >>> 0];
      case "i16":
        return (l(), De)[e >>> 1 >>> 0];
      case "i32":
        return (l(), M)[e >>> 2 >>> 0];
      case "i64":
        return (l(), P)[e >>> 3 >>> 0];
      case "float":
        return (l(), ne)[e >>> 2 >>> 0];
      case "double":
        return (l(), Ee)[e >>> 3 >>> 0];
      case "*":
        return (l(), w)[e >>> 2 >>> 0];
      default:
        Z(`invalid type for getValue: ${t}`);
    }
  }, r.UTF8ToString = ht, r.stringToUTF8 = _e, r.lengthBytesUTF8 = Re;
  var Lo, Io, Bo, jr, Jt, ve, nt, Oo, Mo, Co, Do, Po, Uo, _o, Ro, No, ko, Wo, Hr, qr, Yr, Jr, Bt, Xr, Fo, Zr, Go, $o, zo, Kr, Vo, jo, Qr, W, Ot, Ho, U, Xt, _, qo, en, Yo, Jo, Xo, tn, Zo, Ko, Qo, ea, ta, ra, na, oa, aa, sa, ia, ua, fa, ca, da, la, pa, ma, ha, ba, ga, ya, wa, va, Ta, Ea, Sa, Aa, xa, La, Ia, Ba, Oa, Ma, Ca, Da, Pa, Ua, _a, Ra, Na, ka, ke, Gf = [ye, Ve, Mn, _n, Rn, Nn, kn, Wn, Fn, Gn, $n, zn, Vn, jn, Hn, qn, ao, so, io, wo, vo, To, Eo, So, Ao, xo], rn = { 1428092: (e, t, n, o, u) => {
    if (r === void 0 || !r.md) return 1;
    if ((e = ht(Number(e >>> 0))).startsWith("./") && (e = e.substring(2)), !(e = r.md.get(e))) return 2;
    if (t = Number(t >>> 0), n = Number(n >>> 0), o = Number(o >>> 0), t + n > e.byteLength) return 3;
    try {
      let c = e.subarray(t, t + n);
      switch (u) {
        case 0:
          (l(), te).set(c, o >>> 0);
          break;
        case 1:
          r.xe ? r.xe(o, c) : r.Ze(o, c);
          break;
        default:
          return 4;
      }
      return 0;
    } catch {
      return 4;
    }
  }, 1428916: () => typeof navigator < "u" && navigator.gpu ? 1 : 0, 1428988: (e, t, n) => {
    r.ze(e, (l(), te).subarray(t >>> 0, t + n >>> 0));
  }, 1429052: () => r.Xe(), 1429094: (e) => {
    r.ye(e);
  }, 1429131: () => typeof wasmOffsetConverter < "u" };
  function $f() {
    return typeof wasmOffsetConverter < "u";
  }
  function zf(e, t, n, o) {
    var u = _();
    try {
      return sa(e, t, n, o);
    } catch (c) {
      if (U(u), c !== c + 0) throw c;
      W(1, 0);
    }
  }
  function Vf(e, t, n) {
    var o = _();
    try {
      return oa(e, t, n);
    } catch (u) {
      if (U(o), u !== u + 0) throw u;
      W(1, 0);
    }
  }
  function jf(e) {
    var t = _();
    try {
      ta(e);
    } catch (n) {
      if (U(t), n !== n + 0) throw n;
      W(1, 0);
    }
  }
  function Hf(e, t) {
    var n = _();
    try {
      return tn(e, t);
    } catch (o) {
      if (U(n), o !== o + 0) throw o;
      W(1, 0);
    }
  }
  function qf(e, t, n) {
    var o = _();
    try {
      Xo(e, t, n);
    } catch (u) {
      if (U(o), u !== u + 0) throw u;
      W(1, 0);
    }
  }
  function Yf(e, t, n, o) {
    var u = _();
    try {
      return da(e, t, n, o);
    } catch (c) {
      if (U(u), c !== c + 0) throw c;
      W(1, 0);
    }
  }
  function Jf(e, t) {
    var n = _();
    try {
      ia(e, t);
    } catch (o) {
      if (U(n), o !== o + 0) throw o;
      W(1, 0);
    }
  }
  function Xf(e, t, n, o, u, c, h) {
    var m = _();
    try {
      return na(e, t, n, o, u, c, h);
    } catch (y) {
      if (U(m), y !== y + 0) throw y;
      W(1, 0);
    }
  }
  function Zf(e, t, n, o, u, c) {
    var h = _();
    try {
      Zo(e, t, n, o, u, c);
    } catch (m) {
      if (U(h), m !== m + 0) throw m;
      W(1, 0);
    }
  }
  function Kf(e, t, n, o) {
    var u = _();
    try {
      Qo(e, t, n, o);
    } catch (c) {
      if (U(u), c !== c + 0) throw c;
      W(1, 0);
    }
  }
  function Qf(e, t, n, o, u, c, h) {
    var m = _();
    try {
      fa(e, t, n, o, u, c, h);
    } catch (y) {
      if (U(m), y !== y + 0) throw y;
      W(1, 0);
    }
  }
  function ec(e, t, n, o, u, c, h) {
    var m = _();
    try {
      ca(e, t, n, o, u, c, h);
    } catch (y) {
      if (U(m), y !== y + 0) throw y;
      W(1, 0);
    }
  }
  function tc(e, t, n, o, u, c, h, m) {
    var y = _();
    try {
      va(e, t, n, o, u, c, h, m);
    } catch (A) {
      if (U(y), A !== A + 0) throw A;
      W(1, 0);
    }
  }
  function rc(e, t, n, o, u, c, h, m, y, A, F, j) {
    var I = _();
    try {
      la(e, t, n, o, u, c, h, m, y, A, F, j);
    } catch (q) {
      if (U(I), q !== q + 0) throw q;
      W(1, 0);
    }
  }
  function nc(e, t, n, o, u) {
    var c = _();
    try {
      return ua(e, t, n, o, u);
    } catch (h) {
      if (U(c), h !== h + 0) throw h;
      W(1, 0);
    }
  }
  function oc(e, t, n, o, u, c) {
    var h = _();
    try {
      Ta(e, t, n, o, u, c);
    } catch (m) {
      if (U(h), m !== m + 0) throw m;
      W(1, 0);
    }
  }
  function ac(e, t, n, o, u) {
    var c = _();
    try {
      ra(e, t, n, o, u);
    } catch (h) {
      if (U(c), h !== h + 0) throw h;
      W(1, 0);
    }
  }
  function sc(e, t, n, o, u, c, h, m) {
    var y = _();
    try {
      aa(e, t, n, o, u, c, h, m);
    } catch (A) {
      if (U(y), A !== A + 0) throw A;
      W(1, 0);
    }
  }
  function ic(e) {
    var t = _();
    try {
      return Ea(e);
    } catch (n) {
      if (U(t), n !== n + 0) throw n;
      W(1, 0);
    }
  }
  function uc(e, t, n, o, u, c, h, m, y) {
    var A = _();
    try {
      Ko(e, t, n, o, u, c, h, m, y);
    } catch (F) {
      if (U(A), F !== F + 0) throw F;
      W(1, 0);
    }
  }
  function fc(e, t, n) {
    var o = _();
    try {
      return ea(e, t, n);
    } catch (u) {
      if (U(o), u !== u + 0) throw u;
      W(1, 0);
    }
  }
  function cc(e, t) {
    var n = _();
    try {
      return Pa(e, t);
    } catch (o) {
      if (U(n), o !== o + 0) throw o;
      return W(1, 0), 0n;
    }
  }
  function dc(e, t, n, o) {
    var u = _();
    try {
      return Sa(e, t, n, o);
    } catch (c) {
      if (U(u), c !== c + 0) throw c;
      W(1, 0);
    }
  }
  function lc(e, t, n, o, u, c, h) {
    var m = _();
    try {
      Ua(e, t, n, o, u, c, h);
    } catch (y) {
      if (U(m), y !== y + 0) throw y;
      W(1, 0);
    }
  }
  function pc(e) {
    var t = _();
    try {
      return pa(e);
    } catch (n) {
      if (U(t), n !== n + 0) throw n;
      return W(1, 0), 0n;
    }
  }
  function mc(e, t, n, o, u) {
    var c = _();
    try {
      return Aa(e, t, n, o, u);
    } catch (h) {
      if (U(c), h !== h + 0) throw h;
      W(1, 0);
    }
  }
  function hc(e, t, n, o, u, c) {
    var h = _();
    try {
      return xa(e, t, n, o, u, c);
    } catch (m) {
      if (U(h), m !== m + 0) throw m;
      W(1, 0);
    }
  }
  function bc(e, t, n, o, u, c) {
    var h = _();
    try {
      return ya(e, t, n, o, u, c);
    } catch (m) {
      if (U(h), m !== m + 0) throw m;
      W(1, 0);
    }
  }
  function gc(e, t, n, o, u, c) {
    var h = _();
    try {
      return La(e, t, n, o, u, c);
    } catch (m) {
      if (U(h), m !== m + 0) throw m;
      W(1, 0);
    }
  }
  function yc(e, t, n, o, u, c, h, m) {
    var y = _();
    try {
      return wa(e, t, n, o, u, c, h, m);
    } catch (A) {
      if (U(y), A !== A + 0) throw A;
      W(1, 0);
    }
  }
  function wc(e, t, n, o, u) {
    var c = _();
    try {
      return Ia(e, t, n, o, u);
    } catch (h) {
      if (U(c), h !== h + 0) throw h;
      return W(1, 0), 0n;
    }
  }
  function vc(e, t, n, o) {
    var u = _();
    try {
      return Ba(e, t, n, o);
    } catch (c) {
      if (U(u), c !== c + 0) throw c;
      W(1, 0);
    }
  }
  function Tc(e, t, n, o) {
    var u = _();
    try {
      return Oa(e, t, n, o);
    } catch (c) {
      if (U(u), c !== c + 0) throw c;
      W(1, 0);
    }
  }
  function Ec(e, t, n, o, u, c, h, m, y, A, F, j) {
    var I = _();
    try {
      return Ma(e, t, n, o, u, c, h, m, y, A, F, j);
    } catch (q) {
      if (U(I), q !== q + 0) throw q;
      W(1, 0);
    }
  }
  function Sc(e, t, n, o, u, c, h, m, y, A, F) {
    var j = _();
    try {
      Ca(e, t, n, o, u, c, h, m, y, A, F);
    } catch (I) {
      if (U(j), I !== I + 0) throw I;
      W(1, 0);
    }
  }
  function Ac(e, t, n, o, u, c, h, m, y, A, F, j, I, q, pe, ue) {
    var ot = _();
    try {
      Da(e, t, n, o, u, c, h, m, y, A, F, j, I, q, pe, ue);
    } catch (at) {
      if (U(ot), at !== at + 0) throw at;
      W(1, 0);
    }
  }
  function xc(e, t, n) {
    var o = _();
    try {
      return ha(e, t, n);
    } catch (u) {
      if (U(o), u !== u + 0) throw u;
      return W(1, 0), 0n;
    }
  }
  function Lc(e, t, n) {
    var o = _();
    try {
      return ma(e, t, n);
    } catch (u) {
      if (U(o), u !== u + 0) throw u;
      W(1, 0);
    }
  }
  function Ic(e, t, n) {
    var o = _();
    try {
      return ba(e, t, n);
    } catch (u) {
      if (U(o), u !== u + 0) throw u;
      W(1, 0);
    }
  }
  function Bc(e, t, n, o) {
    var u = _();
    try {
      ga(e, t, n, o);
    } catch (c) {
      if (U(u), c !== c + 0) throw c;
      W(1, 0);
    }
  }
  function Zt() {
    if (0 < be) he = Zt;
    else if (i) L?.(r), re();
    else {
      for (var e = kt; 0 < e.length; ) e.shift()(r);
      0 < be ? he = Zt : (r.calledRun = true, V || (re(), L?.(r)));
    }
  }
  return i || (ke = await pt(), Zt()), r.PTR_SIZE = 4, r.webgpuInit = (e) => {
    let t = /* @__PURE__ */ new WeakMap(), n, o, u = 1;
    r.webgpuRegisterDevice = (m) => {
      if (o !== void 0) throw Error("another WebGPU EP inference session is being created.");
      if (m) {
        var y = t.get(m);
        if (!y) {
          let A = ((F, j = 0) => {
            var I = Wo(j);
            return j = ko(j, I), se[I >>> 0] = F.queue, se[j >>> 0] = F, j;
          })(m, y = Bo());
          y = [u++, y, A], t.set(m, y);
        }
        return n = m, o = y[0], y;
      }
      n = void 0, o = 0;
    };
    let c = /* @__PURE__ */ new Map();
    r.webgpuOnCreateSession = (m) => {
      if (o !== void 0) {
        var y = o;
        if (o = void 0, m) {
          let A = jr(y);
          c.set(m, A), y === 0 && e(n ?? C(A));
        }
        n = void 0;
      }
    }, r.webgpuOnReleaseSession = (m) => {
      c.delete(m);
    };
    let h = Symbol("gpuBufferMetadata");
    r.webgpuRegisterBuffer = (m, y, A) => {
      if (A) return m[h] = [A, NaN], A;
      if (A = m[h]) return A[1]++, A[0];
      if ((y = c.get(y)) === void 0) throw Error("Invalid session handle passed to webgpuRegisterBuffer");
      return y = ((F, j = 0) => (F.mapState === "unmapped" || Z(), j = No(j), se[j >>> 0] = F, j))(m, y), m[h] = [y, 1], y;
    }, r.webgpuUnregisterBuffer = (m) => {
      let y = m[h];
      if (!y) throw Error("Buffer is not registered");
      y[1]--, y[1] === 0 && (Oo(y[0]), delete m[h]);
    }, r.webgpuGetBuffer = (m) => C(m), r.webgpuCreateDownloader = (m, y, A) => {
      if ((A = c.get(A)) === void 0) throw Error("Invalid session handle passed to webgpuRegisterBuffer");
      let F = C(A), j = 16 * Math.ceil(Number(y) / 16);
      return async () => {
        let I = F.createBuffer({ size: j, usage: 9 });
        try {
          let q = F.createCommandEncoder();
          return q.copyBufferToBuffer(m, 0, I, 0, j), F.queue.submit([q.finish()]), await I.mapAsync(GPUMapMode.READ), I.getMappedRange().slice(0, y);
        } finally {
          I.destroy();
        }
      };
    }, r.xe = (m, y) => {
      var A = y.buffer;
      let F = y.byteOffset, j = y.byteLength;
      if (y = 16 * Math.ceil(Number(j) / 16), m = C(m), !n) {
        var I = jr(o);
        n = C(I);
      }
      let q = (I = n.createBuffer({ mappedAtCreation: true, size: y, usage: 6 })).getMappedRange();
      new Uint8Array(q).set(new Uint8Array(A, F, j)), I.unmap(), (A = n.createCommandEncoder()).copyBufferToBuffer(I, 0, m, 0, y), n.queue.submit([A.finish()]), I.destroy();
    };
  }, r.webnnInit = (e) => {
    let t = e[0];
    [r.Xe, r.ye, r.webnnEnsureTensor, r.ze, r.webnnDownloadTensor, r.We, r.webnnEnableTraceEvent] = e.slice(1), r.webnnReleaseTensorId = r.ye, r.webnnUploadTensor = r.ze, r.webnnRegisterMLContext = r.We, r.webnnOnRunStart = (n) => t.onRunStart(n), r.webnnOnRunEnd = t.onRunEnd.bind(t), r.webnnOnReleaseSession = (n) => {
      t.onReleaseSession(n);
    }, r.webnnCreateMLTensorDownloader = (n, o) => t.createMLTensorDownloader(n, o), r.webnnRegisterMLTensor = (n, o, u, c) => t.registerMLTensor(n, o, u, c), r.webnnCreateMLContext = (n) => t.createMLContext(n), r.webnnRegisterGraphInput = t.registerGraphInput.bind(t), r.webnnIsGraphInput = t.isGraphInput.bind(t), r.webnnRegisterGraphOutput = t.registerGraphOutput.bind(t), r.webnnIsGraphOutput = t.isGraphOutput.bind(t), r.webnnCreateTemporaryTensor = t.createTemporaryTensor.bind(t), r.webnnIsGraphInputOutputTypeSupported = t.isGraphInputOutputTypeSupported.bind(t);
  }, X ? r : new Promise((e, t) => {
    L = e, D = t;
  });
}
var Rc;
var Nc;
var xs = G(() => {
  "use strict";
  Rc = Ss, Nc = globalThis.self?.name?.startsWith("em-pthread");
  Nc && Ss();
});
var Bs;
var pn;
var kc;
var ge;
var Os;
var ln;
var Wc;
var Fc;
var Ms;
var Gc;
var Ls;
var Cs;
var Is;
var Ds;
var or = G(() => {
  "use strict";
  nr();
  Bs = typeof location > "u" ? void 0 : location.origin, pn = import.meta.url > "file:" && import.meta.url < "file;", kc = () => {
    if (true) {
      if (pn) {
        let a = URL;
        return new URL(new a("ort.webgpu.bundle.min.mjs", import.meta.url).href, Bs).href;
      }
      return import.meta.url;
    }
  }, ge = kc(), Os = () => {
    if (ge && !ge.startsWith("blob:")) return ge.substring(0, ge.lastIndexOf("/") + 1);
  }, ln = (a, r) => {
    try {
      let s = r ?? ge;
      return (s ? new URL(a, s) : new URL(a)).origin === Bs;
    } catch {
      return false;
    }
  }, Wc = (a, r) => {
    let s = r ?? ge;
    try {
      return (s ? new URL(a, s) : new URL(a)).href;
    } catch {
      return;
    }
  }, Fc = (a, r) => `${r ?? "./"}${a}`, Ms = async (a) => {
    let s = await (await fetch(a, { credentials: "same-origin" })).blob();
    return URL.createObjectURL(s);
  }, Gc = async (a) => (await import(
    /*webpackIgnore:true*/
    /*@vite-ignore*/
    a
  )).default, Ls = (Es(), Kt(Ts)).default, Cs = async () => {
    if (!ge) throw new Error("Failed to load proxy worker: cannot determine the script source URL.");
    if (ln(ge)) return [void 0, Ls()];
    let a = await Ms(ge);
    return [a, Ls(a)];
  }, Is = (xs(), Kt(As)).default, Ds = async (a, r, s, f) => {
    let i = Is && !(a || r);
    if (i) if (ge) i = ln(ge) || f && !s;
    else if (f && !s) i = true;
    else throw new Error("cannot determine the script source URL.");
    if (i) return [void 0, Is];
    {
      let p = "ort-wasm-simd-threaded.asyncify.mjs", g = a ?? Wc(p, r), d = s && g && !ln(g, r), b = d ? await Ms(g) : g ?? Fc(p, r);
      return [d ? b : void 0, await Gc(b)];
    }
  };
});
var mn;
var hn;
var pr;
var Ps;
var $c;
var zc;
var Vc;
var ar;
var $;
var Xe = G(() => {
  "use strict";
  or();
  hn = false, pr = false, Ps = false, $c = () => {
    if (typeof SharedArrayBuffer > "u") return false;
    try {
      return typeof MessageChannel < "u" && new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)), WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 5, 4, 1, 3, 1, 1, 10, 11, 1, 9, 0, 65, 0, 254, 16, 2, 0, 26, 11]));
    } catch {
      return false;
    }
  }, zc = () => {
    try {
      return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 30, 1, 28, 0, 65, 0, 253, 15, 253, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 253, 186, 1, 26, 11]));
    } catch {
      return false;
    }
  }, Vc = () => {
    try {
      return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 19, 1, 17, 0, 65, 1, 253, 15, 65, 2, 253, 15, 65, 3, 253, 15, 253, 147, 2, 11]));
    } catch {
      return false;
    }
  }, ar = async (a) => {
    if (hn) return Promise.resolve();
    if (pr) throw new Error("multiple calls to 'initializeWebAssembly()' detected.");
    if (Ps) throw new Error("previous call to 'initializeWebAssembly()' failed.");
    pr = true;
    let r = a.initTimeout, s = a.numThreads;
    if (a.simd !== false) {
      if (a.simd === "relaxed") {
        if (!Vc()) throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.");
      } else if (!zc()) throw new Error("WebAssembly SIMD is not supported in the current environment.");
    }
    let f = $c();
    s > 1 && !f && (typeof self < "u" && !self.crossOriginIsolated && console.warn("env.wasm.numThreads is set to " + s + ", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."), console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."), a.numThreads = s = 1);
    let i = a.wasmPaths, p = typeof i == "string" ? i : void 0, g = i?.mjs, d = g?.href ?? g, b = i?.wasm, v = b?.href ?? b, T = a.wasmBinary, [S, E] = await Ds(d, p, s > 1, !!T || !!v), x = false, L = [];
    if (r > 0 && L.push(new Promise((D) => {
      setTimeout(() => {
        x = true, D();
      }, r);
    })), L.push(new Promise((D, H) => {
      let B = { numThreads: s };
      if (T) B.wasmBinary = T, B.locateFile = (O) => O;
      else if (v || p) B.locateFile = (O) => v ?? p + O;
      else if (d && d.indexOf("blob:") !== 0) B.locateFile = (O) => new URL(O, d).href;
      else if (S) {
        let O = Os();
        O && (B.locateFile = (Y) => O + Y);
      }
      E(B).then((O) => {
        pr = false, hn = true, mn = O, D(), S && URL.revokeObjectURL(S);
      }, (O) => {
        pr = false, Ps = true, H(O);
      });
    })), await Promise.race(L), x) throw new Error(`WebAssembly backend initializing failed due to timeout: ${r}ms`);
  }, $ = () => {
    if (hn && mn) return mn;
    throw new Error("WebAssembly is not initialized yet.");
  };
});
var me;
var Ut;
var z;
var mr = G(() => {
  "use strict";
  Xe();
  me = (a, r) => {
    let s = $(), f = s.lengthBytesUTF8(a) + 1, i = s._malloc(f);
    return s.stringToUTF8(a, i, f), r.push(i), i;
  }, Ut = (a, r, s, f) => {
    if (typeof a == "object" && a !== null) {
      if (s.has(a)) throw new Error("Circular reference in options");
      s.add(a);
    }
    Object.entries(a).forEach(([i, p]) => {
      let g = r ? r + i : i;
      if (typeof p == "object") Ut(p, g + ".", s, f);
      else if (typeof p == "string" || typeof p == "number") f(g, p.toString());
      else if (typeof p == "boolean") f(g, p ? "1" : "0");
      else throw new Error(`Can't handle extra config type: ${typeof p}`);
    });
  }, z = (a) => {
    let r = $(), s = r.stackSave();
    try {
      let f = r.PTR_SIZE, i = r.stackAlloc(2 * f);
      r._OrtGetLastError(i, i + f);
      let p = Number(r.getValue(i, f === 4 ? "i32" : "i64")), g = r.getValue(i + f, "*"), d = g ? r.UTF8ToString(g) : "";
      throw new Error(`${a} ERROR_CODE: ${p}, ERROR_MESSAGE: ${d}`);
    } finally {
      r.stackRestore(s);
    }
  };
});
var Us;
var _s = G(() => {
  "use strict";
  Xe();
  mr();
  Us = (a, r) => {
    let s = $(), f = 0, i = [], p = a || {};
    try {
      if (a?.logSeverityLevel === void 0) p.logSeverityLevel = 2;
      else if (typeof a.logSeverityLevel != "number" || !Number.isInteger(a.logSeverityLevel) || a.logSeverityLevel < 0 || a.logSeverityLevel > 4) throw new Error(`log severity level is not valid: ${a.logSeverityLevel}`);
      if (a?.logVerbosityLevel === void 0) p.logVerbosityLevel = 0;
      else if (typeof a.logVerbosityLevel != "number" || !Number.isInteger(a.logVerbosityLevel)) throw new Error(`log verbosity level is not valid: ${a.logVerbosityLevel}`);
      a?.terminate === void 0 && (p.terminate = false);
      let g = 0;
      a?.tag !== void 0 && (g = me(a.tag, i)), f = s._OrtCreateRunOptions(p.logSeverityLevel, p.logVerbosityLevel, !!p.terminate, g), f === 0 && z("Can't create run options."), a?.extra !== void 0 && Ut(a.extra, "", /* @__PURE__ */ new WeakSet(), (d, b) => {
        let v = me(d, i), T = me(b, i);
        s._OrtAddRunConfigEntry(f, v, T) !== 0 && z(`Can't set a run config entry: ${d} - ${b}.`);
      });
      for (let d of r) s._OrtRunOptionsAddActiveLoraAdapter(f, d) !== 0 && z("Can't add an active LoRA adapter.");
      return [f, i];
    } catch (g) {
      throw f !== 0 && s._OrtReleaseRunOptions(f), i.forEach((d) => s._free(d)), g;
    }
  };
});
var jc;
var Hc;
var qc;
var _t;
var Fe;
var Yc;
var Jc;
var Xc;
var Rs;
var Ns = G(() => {
  "use strict";
  Xe();
  mr();
  jc = (a) => {
    switch (a) {
      case "disabled":
        return 0;
      case "basic":
        return 1;
      case "extended":
        return 2;
      case "layout":
        return 3;
      case "all":
        return 99;
      default:
        throw new Error(`unsupported graph optimization level: ${a}`);
    }
  }, Hc = (a) => {
    switch (a) {
      case "sequential":
        return 0;
      case "parallel":
        return 1;
      default:
        throw new Error(`unsupported execution mode: ${a}`);
    }
  }, qc = (a) => {
    a.extra || (a.extra = {}), a.extra.session || (a.extra.session = {});
    let r = a.extra.session;
    r.use_ort_model_bytes_directly || (r.use_ort_model_bytes_directly = "1"), a.executionProviders && a.executionProviders.some((s) => (typeof s == "string" ? s : s.name) === "webgpu") && (a.enableMemPattern = false);
  }, _t = (a, r, s, f) => {
    let i = me(r, f), p = me(s, f);
    $()._OrtAddSessionConfigEntry(a, i, p) !== 0 && z(`Can't set a session config entry: ${r} - ${s}.`);
  }, Fe = (a, r, s, f) => {
    let i = me(r, f), p = me(s, f);
    a.push([i, p]);
  }, Yc = 9, Jc = () => {
    let a = $(), r = a.stackSave();
    try {
      let s = a.stackAlloc(a.PTR_SIZE), f = a.stackAlloc(a.PTR_SIZE), i = a._OrtGetEpDevices(s, f);
      if (i === Yc) return;
      i !== 0 && z("Can't get execution provider devices.");
      let p = Number(a.getValue(s, "*")), g = Number(a.getValue(f, "*")), d = /* @__PURE__ */ new Map();
      for (let b = 0; b < g; b++) {
        let v = Number(a.getValue(p + b * a.PTR_SIZE, "*")), T = a.UTF8ToString(a._OrtEpDevice_EpName(v)), S = d.get(T);
        S ? S.push(v) : d.set(T, [v]);
      }
      return d;
    } finally {
      a.stackRestore(r);
    }
  }, Xc = async (a, r, s) => {
    let f = r.executionProviders;
    for (let i of f) {
      let p = typeof i == "string" ? i : i.name, g = [], d;
      switch (p) {
        case "webnn":
          if (p = "WEBNN", _t(a, "session.disable_quant_qdq", "1", s), _t(a, "session.disable_qdq_constant_folding", "1", s), typeof i != "string") {
            let x = i?.deviceType;
            x && _t(a, "deviceType", x, s);
          }
          break;
        case "webgpu":
          {
            p = "WebGPU";
            let E = Jc();
            if (E !== void 0 && (p = "WebGpuExecutionProvider", d = E.get(p), d === void 0)) {
              let D = [...E.keys()].join(", ") || "(none)";
              throw new Error(`no execution provider device is registered for: ${p}. registered: ${D}.`);
            }
            let x;
            if (typeof i != "string") {
              let D = i;
              if (D.device) if (typeof GPUDevice < "u" && D.device instanceof GPUDevice) x = D.device;
              else throw new Error("Invalid GPU device set in WebGPU EP options.");
              let { enableGraphCapture: H } = r;
              if (typeof H == "boolean" && H && Fe(g, "enableGraphCapture", "1", s), typeof D.preferredLayout == "string" && Fe(g, "preferredLayout", D.preferredLayout, s), D.forceCpuNodeNames) {
                let B = Array.isArray(D.forceCpuNodeNames) ? D.forceCpuNodeNames : [D.forceCpuNodeNames];
                Fe(g, "forceCpuNodeNames", B.join(`
`), s);
              }
              D.validationMode && Fe(g, "validationMode", D.validationMode, s), typeof D.enableMatmulFp32Accumulation == "boolean" && Fe(g, "enableMatmulFp32Accumulation", D.enableMatmulFp32Accumulation ? "1" : "0", s);
              for (let B of ["storageBufferCacheMode", "uniformBufferCacheMode", "queryResolveBufferCacheMode", "defaultBufferCacheMode"]) {
                let O = D[B];
                if (O) {
                  if (O !== "disabled" && O !== "lazyRelease" && O !== "simple" && O !== "bucket") throw new Error(`${B} must be one of 'disabled', 'lazyRelease', 'simple' or 'bucket': ${O}`);
                  Fe(g, B, O, s);
                }
              }
            }
            let L = $().webgpuRegisterDevice(x);
            if (L) {
              let [D, H, B] = L;
              Fe(g, "deviceId", D.toString(), s), Fe(g, "webgpuInstance", H.toString(), s), Fe(g, "webgpuDevice", B.toString(), s);
            }
          }
          break;
        case "wasm":
        case "cpu":
          continue;
        default:
          throw new Error(`not supported execution provider: ${p}`);
      }
      let b = g.length, v = 0, T = 0;
      if (b > 0) {
        v = $()._malloc(b * $().PTR_SIZE), s.push(v), T = $()._malloc(b * $().PTR_SIZE), s.push(T);
        for (let E = 0; E < b; E++) $().setValue(v + E * $().PTR_SIZE, g[E][0], "*"), $().setValue(T + E * $().PTR_SIZE, g[E][1], "*");
      }
      let S;
      if (d !== void 0) {
        let E = $()._malloc($().PTR_SIZE);
        s.push(E), $().setValue(E, d[0], "*"), S = await $()._OrtAppendExecutionProviderV2(a, E, 1, v, T, b);
      } else {
        let E = me(p, s);
        S = await $()._OrtAppendExecutionProvider(a, E, v, T, b);
      }
      S !== 0 && z(`Can't append execution provider: ${p}.`);
    }
  }, Rs = async (a) => {
    let r = $(), s = 0, f = [], i = a || {};
    qc(i);
    try {
      let p = jc(i.graphOptimizationLevel ?? "all"), g = Hc(i.executionMode ?? "sequential"), d = typeof i.logId == "string" ? me(i.logId, f) : 0, b = i.logSeverityLevel ?? 2;
      if (!Number.isInteger(b) || b < 0 || b > 4) throw new Error(`log severity level is not valid: ${b}`);
      let v = i.logVerbosityLevel ?? 0;
      if (!Number.isInteger(v) || v < 0 || v > 4) throw new Error(`log verbosity level is not valid: ${v}`);
      let T = typeof i.optimizedModelFilePath == "string" ? me(i.optimizedModelFilePath, f) : 0;
      if (s = r._OrtCreateSessionOptions(p, !!i.enableCpuMemArena, !!i.enableMemPattern, g, !!i.enableProfiling, 0, d, b, v, T), s === 0 && z("Can't create session options."), i.executionProviders && await Xc(s, i, f), i.enableGraphCapture !== void 0) {
        if (typeof i.enableGraphCapture != "boolean") throw new Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);
        _t(s, "enableGraphCapture", i.enableGraphCapture.toString(), f);
      }
      if (i.freeDimensionOverrides) for (let [S, E] of Object.entries(i.freeDimensionOverrides)) {
        if (typeof S != "string") throw new Error(`free dimension override name must be a string: ${S}`);
        if (typeof E != "number" || !Number.isInteger(E) || E < 0) throw new Error(`free dimension override value must be a non-negative integer: ${E}`);
        let x = me(S, f);
        r._OrtAddFreeDimensionOverride(s, x, E) !== 0 && z(`Can't set a free dimension override: ${S} - ${E}.`);
      }
      return i.extra !== void 0 && Ut(i.extra, "", /* @__PURE__ */ new WeakSet(), (S, E) => {
        _t(s, S, E, f);
      }), [s, f];
    } catch (p) {
      throw s !== 0 && r._OrtReleaseSessionOptions(s) !== 0 && z("Can't release session options."), f.forEach((g) => r._free(g)), p;
    }
  };
});
var Ze;
var hr;
var vt;
var ft;
var Rt;
var br;
var gr;
var bn;
var ct = G(() => {
  "use strict";
  Ze = (a) => {
    switch (a) {
      case "int8":
        return 3;
      case "uint8":
        return 2;
      case "bool":
        return 9;
      case "int16":
        return 5;
      case "uint16":
        return 4;
      case "int32":
        return 6;
      case "uint32":
        return 12;
      case "float16":
        return 10;
      case "float32":
        return 1;
      case "float64":
        return 11;
      case "string":
        return 8;
      case "int64":
        return 7;
      case "uint64":
        return 13;
      case "int4":
        return 22;
      case "uint4":
        return 21;
      default:
        throw new Error(`unsupported data type: ${a}`);
    }
  }, hr = (a) => {
    switch (a) {
      case 3:
        return "int8";
      case 2:
        return "uint8";
      case 9:
        return "bool";
      case 5:
        return "int16";
      case 4:
        return "uint16";
      case 6:
        return "int32";
      case 12:
        return "uint32";
      case 10:
        return "float16";
      case 1:
        return "float32";
      case 11:
        return "float64";
      case 8:
        return "string";
      case 7:
        return "int64";
      case 13:
        return "uint64";
      case 22:
        return "int4";
      case 21:
        return "uint4";
      default:
        throw new Error(`unsupported data type: ${a}`);
    }
  }, vt = (a, r) => {
    let s = [-1, 4, 1, 1, 2, 2, 4, 8, -1, 1, 2, 8, 4, 8, -1, -1, -1, -1, -1, -1, -1, 0.5, 0.5][a], f = typeof r == "number" ? r : r.reduce((i, p) => i * p, 1);
    return s > 0 ? Math.ceil(f * s) : void 0;
  }, ft = (a) => {
    switch (a) {
      case "float16":
        return typeof Float16Array < "u" ? Float16Array : Uint16Array;
      case "float32":
        return Float32Array;
      case "uint8":
        return Uint8Array;
      case "int8":
        return Int8Array;
      case "uint16":
        return Uint16Array;
      case "int16":
        return Int16Array;
      case "int32":
        return Int32Array;
      case "bool":
        return Uint8Array;
      case "float64":
        return Float64Array;
      case "uint32":
        return Uint32Array;
      case "int64":
        return BigInt64Array;
      case "uint64":
        return BigUint64Array;
      default:
        throw new Error(`unsupported type: ${a}`);
    }
  }, Rt = (a) => {
    switch (a) {
      case "verbose":
        return 0;
      case "info":
        return 1;
      case "warning":
        return 2;
      case "error":
        return 3;
      case "fatal":
        return 4;
      default:
        throw new Error(`unsupported logging level: ${a}`);
    }
  }, br = (a) => a === "float32" || a === "float16" || a === "int32" || a === "int64" || a === "uint32" || a === "uint8" || a === "bool" || a === "uint4" || a === "int4", gr = (a) => a === "float32" || a === "float16" || a === "int32" || a === "int64" || a === "uint32" || a === "uint64" || a === "int8" || a === "uint8" || a === "bool" || a === "uint4" || a === "int4", bn = (a) => {
    switch (a) {
      case "none":
        return 0;
      case "cpu":
        return 1;
      case "cpu-pinned":
        return 2;
      case "texture":
        return 3;
      case "gpu-buffer":
        return 4;
      case "ml-tensor":
        return 5;
      default:
        throw new Error(`unsupported data location: ${a}`);
    }
  };
});
var dt;
var yr = G(() => {
  "use strict";
  nr();
  dt = async (a) => {
    if (typeof a == "string") if (false) try {
      let { readFile: r } = on("node:fs/promises");
      return new Uint8Array(await r(a));
    } catch (r) {
      if (r.code === "ERR_FS_FILE_TOO_LARGE") {
        let { createReadStream: s } = on("node:fs"), f = s(a), i = [];
        for await (let p of f) i.push(p);
        return new Uint8Array(Buffer.concat(i));
      }
      throw r;
    }
    else {
      let r = await fetch(a);
      if (!r.ok) throw new Error(`failed to load external data file: ${a}`);
      let s = r.headers.get("Content-Length"), f = s ? parseInt(s, 10) : 0;
      if (f < 1073741824) return new Uint8Array(await r.arrayBuffer());
      {
        if (!r.body) throw new Error(`failed to load external data file: ${a}, no response body.`);
        let i = r.body.getReader(), p;
        try {
          p = new ArrayBuffer(f);
        } catch (d) {
          if (d instanceof RangeError) {
            let b = Math.ceil(f / 65536);
            p = new WebAssembly.Memory({ initial: b, maximum: b }).buffer;
          } else throw d;
        }
        let g = 0;
        for (; ; ) {
          let { done: d, value: b } = await i.read();
          if (d) break;
          let v = b.byteLength;
          new Uint8Array(p, g, v).set(b), g += v;
        }
        return new Uint8Array(p, 0, f);
      }
    }
    else return a instanceof Blob ? new Uint8Array(await a.arrayBuffer()) : a instanceof Uint8Array ? a : new Uint8Array(a);
  };
});
var ks;
var Ws = G(() => {
  "use strict";
  ct();
  ks = (a, r) => new (ft(r))(a);
});
var Zc;
var Kc;
var Fs;
var Gs;
var $s;
var Qc;
var fe;
var gn = G(() => {
  "use strict";
  ct();
  Zc = ["V", "I", "W", "E", "F"], Kc = (a, r) => {
    console.log(`[${Zc[a]},${(/* @__PURE__ */ new Date()).toISOString()}]${r}`);
  }, $s = (a, r) => {
    Fs = a, Gs = r;
  }, Qc = (a, r) => {
    let s = Rt(a), f = Rt(Fs);
    s >= f && Kc(s, typeof r == "function" ? r() : r);
  }, fe = (...a) => {
    Gs && Qc(...a);
  };
});
var Vs;
var ed;
var js;
var td;
var zs;
var rd;
var Hs;
var wr;
var vr;
var yn;
var qs;
var Ys = G(() => {
  "use strict";
  ct();
  gn();
  Vs = /* @__PURE__ */ new Map([["float32", 32], ["float16", 16], ["int32", 32], ["uint32", 32], ["int64", 64], ["uint64", 64], ["int8", 8], ["uint8", 8], ["int4", 4], ["uint4", 4]]), ed = (a, r) => {
    if (r === "int32") return a;
    let s = Vs.get(r);
    if (!s) throw new Error(`WebNN backend does not support data type: ${r}`);
    let f = s / 8;
    if (a.byteLength % f !== 0) throw new Error(`Invalid Uint8Array length - must be a multiple of ${f}.`);
    let i = a.byteLength / f, p = new (ft(r))(a.buffer, a.byteOffset, i);
    switch (r) {
      case "int64":
      case "uint64": {
        let g = new Int32Array(i);
        for (let d = 0; d < i; d++) {
          let b = p[d];
          if (b > 2147483647n || b < -2147483648n) throw new Error("Can not convert int64 data to int32 - value out of range.");
          g[d] = Number(b);
        }
        return new Uint8Array(g.buffer);
      }
      case "int8":
      case "uint8":
      case "uint32": {
        if (r === "uint32" && p.some((d) => d > 2147483647)) throw new Error("Can not convert uint32 data to int32 - value out of range.");
        let g = Int32Array.from(p, Number);
        return new Uint8Array(g.buffer);
      }
      default:
        throw new Error(`Unsupported data conversion from ${r} to 'int32'`);
    }
  }, js = (a, r) => {
    if (r === "int32") return a;
    if (a.byteLength % 4 !== 0) throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");
    let s = a.byteLength / 4, f = new Int32Array(a.buffer, a.byteOffset, s);
    switch (r) {
      case "int64": {
        let i = BigInt64Array.from(f, BigInt);
        return new Uint8Array(i.buffer);
      }
      case "uint64": {
        if (f.some((p) => p < 0)) throw new Error("Can not convert int32 data to uin64 - negative value found.");
        let i = BigUint64Array.from(f, BigInt);
        return new Uint8Array(i.buffer);
      }
      case "int8": {
        if (f.some((p) => p < -128 || p > 127)) throw new Error("Can not convert int32 data to int8 - value out of range.");
        let i = Int8Array.from(f, Number);
        return new Uint8Array(i.buffer);
      }
      case "uint8": {
        if (f.some((i) => i < 0 || i > 255)) throw new Error("Can not convert int32 data to uint8 - value out of range.");
        return Uint8Array.from(f, Number);
      }
      case "uint32": {
        if (f.some((p) => p < 0)) throw new Error("Can not convert int32 data to uint32 - negative value found.");
        let i = Uint32Array.from(f, Number);
        return new Uint8Array(i.buffer);
      }
      default:
        throw new Error(`Unsupported data conversion from 'int32' to ${r}`);
    }
  }, td = 1, zs = () => td++, rd = /* @__PURE__ */ new Map([["int8", "int32"], ["uint8", "int32"], ["uint32", "int32"], ["int64", "int32"]]), Hs = (a, r) => {
    let s = Vs.get(a);
    if (!s) throw new Error(`WebNN backend does not support data type: ${a}`);
    return r.length > 0 ? Math.ceil(r.reduce((f, i) => f * i) * s / 8) : 0;
  }, wr = class {
    constructor(r) {
      this.isDataConverted = false;
      let { sessionId: s, context: f, tensor: i, dataType: p, shape: g, fallbackDataType: d } = r;
      this.sessionId = s, this.mlContext = f, this.mlTensor = i, this.dataType = p, this.tensorShape = g, this.fallbackDataType = d;
    }
    get tensor() {
      return this.mlTensor;
    }
    get type() {
      return this.dataType;
    }
    get fallbackType() {
      return this.fallbackDataType;
    }
    get shape() {
      return this.tensorShape;
    }
    get byteLength() {
      return Hs(this.dataType, this.tensorShape);
    }
    destroy() {
      fe("verbose", () => "[WebNN] TensorWrapper.destroy"), this.mlTensor.destroy();
    }
    write(r) {
      this.mlContext.writeTensor(this.mlTensor, r);
    }
    async read(r) {
      if (this.fallbackDataType) {
        let s = await this.mlContext.readTensor(this.mlTensor), f = js(new Uint8Array(s), this.dataType);
        if (r) {
          (r instanceof ArrayBuffer ? new Uint8Array(r) : new Uint8Array(r.buffer, r.byteOffset, r.byteLength)).set(f);
          return;
        } else return new Uint8Array(f).buffer;
      } else return r ? this.mlContext.readTensor(this.mlTensor, r) : this.mlContext.readTensor(this.mlTensor);
    }
    canReuseTensor(r, s, f) {
      return this.mlContext === r && this.dataType === s && this.tensorShape.length === f.length && this.tensorShape.every((i, p) => i === f[p]);
    }
    setIsDataConverted(r) {
      this.isDataConverted = r;
    }
  }, vr = class {
    constructor(r, s) {
      this.tensorManager = r;
      this.wrapper = s;
    }
    get tensorWrapper() {
      return this.wrapper;
    }
    releaseTensor() {
      this.tensorWrapper && (this.tensorManager.releaseTensor(this.tensorWrapper), this.wrapper = void 0);
    }
    async ensureTensor(r, s, f, i) {
      let p = this.tensorManager.getMLContext(r), g = this.tensorManager.getMLOpSupportLimits(r), d;
      if (!g?.input.dataTypes.includes(s)) {
        if (d = rd.get(s), !d || !g?.input.dataTypes.includes(d)) throw new Error(`WebNN backend does not support data type: ${s}`);
        fe("verbose", () => `[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${s} to ${d}`);
      }
      if (this.wrapper) {
        if (this.wrapper.canReuseTensor(p, s, f)) return this.wrapper.tensor;
        if (i) {
          if (this.wrapper.byteLength !== Hs(s, f)) throw new Error("Unable to copy data to tensor with different size.");
          this.activeUpload = new Uint8Array(await this.wrapper.read());
        }
        this.tensorManager.releaseTensor(this.wrapper);
      }
      let b = typeof MLTensorUsage > "u" ? void 0 : MLTensorUsage.READ | MLTensorUsage.WRITE;
      return this.wrapper = await this.tensorManager.getCachedTensor(r, s, f, b, true, true, d), i && this.activeUpload && (this.wrapper.write(this.activeUpload), this.activeUpload = void 0), this.wrapper.tensor;
    }
    upload(r) {
      let s = r;
      if (this.wrapper) {
        if (this.wrapper.fallbackType) if (this.wrapper.fallbackType === "int32") s = ed(r, this.wrapper.type), this.wrapper.setIsDataConverted(true);
        else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);
        if (r.byteLength === this.wrapper.byteLength) {
          this.wrapper.write(s);
          return;
        } else fe("verbose", () => "Data size does not match tensor size. Releasing tensor."), this.releaseTensor();
      }
      this.activeUpload ? this.activeUpload.set(s) : this.activeUpload = new Uint8Array(s);
    }
    async download(r) {
      if (this.activeUpload) {
        let s = this.wrapper?.isDataConverted ? js(this.activeUpload, this.wrapper?.type) : this.activeUpload;
        if (r) {
          r instanceof ArrayBuffer ? new Uint8Array(r).set(s) : new Uint8Array(r.buffer, r.byteOffset, r.byteLength).set(s);
          return;
        } else return s.buffer;
      }
      if (!this.wrapper) throw new Error("Tensor has not been created.");
      return r ? this.wrapper.read(r) : this.wrapper.read();
    }
  }, yn = class {
    constructor(r) {
      this.backend = r;
      this.tensorTrackersById = /* @__PURE__ */ new Map();
      this.freeTensors = [];
      this.externalTensors = /* @__PURE__ */ new Set();
    }
    getMLContext(r) {
      let s = this.backend.getMLContext(r);
      if (!s) throw new Error("MLContext not found for session.");
      return s;
    }
    getMLOpSupportLimits(r) {
      return this.backend.getMLOpSupportLimits(r);
    }
    reserveTensorId() {
      let r = zs();
      return this.tensorTrackersById.set(r, new vr(this)), r;
    }
    releaseTensorId(r) {
      let s = this.tensorTrackersById.get(r);
      s && (this.tensorTrackersById.delete(r), s.tensorWrapper && this.releaseTensor(s.tensorWrapper));
    }
    async ensureTensor(r, s, f, i, p) {
      fe("verbose", () => `[WebNN] TensorManager.ensureTensor {tensorId: ${s}, dataType: ${f}, shape: ${i}, copyOld: ${p}}`);
      let g = this.tensorTrackersById.get(s);
      if (!g) throw new Error("Tensor not found.");
      return g.ensureTensor(r, f, i, p);
    }
    upload(r, s) {
      let f = this.tensorTrackersById.get(r);
      if (!f) throw new Error("Tensor not found.");
      f.upload(s);
    }
    async download(r, s) {
      fe("verbose", () => `[WebNN] TensorManager.download {tensorId: ${r}, dstBuffer: ${s?.byteLength}}`);
      let f = this.tensorTrackersById.get(r);
      if (!f) throw new Error("Tensor not found.");
      return f.download(s);
    }
    releaseTensorsForSession(r) {
      for (let s of this.freeTensors) s.sessionId === r && s.destroy();
      this.freeTensors = this.freeTensors.filter((s) => s.sessionId !== r);
    }
    registerTensor(r, s, f, i) {
      let p = this.getMLContext(r), g = zs(), d = new wr({ sessionId: r, context: p, tensor: s, dataType: f, shape: i });
      return this.tensorTrackersById.set(g, new vr(this, d)), this.externalTensors.add(d), g;
    }
    async getCachedTensor(r, s, f, i, p, g, d) {
      let b = this.getMLContext(r);
      for (let [T, S] of this.freeTensors.entries()) if (S.canReuseTensor(b, s, f)) {
        fe("verbose", () => `[WebNN] Reusing tensor {dataType: ${s}, ${d ? `fallbackDataType: ${d},` : ""} shape: ${f}`);
        let E = this.freeTensors.splice(T, 1)[0];
        return E.sessionId = r, E;
      }
      fe("verbose", () => `[WebNN] MLContext.createTensor {dataType: ${s}, ${d ? `fallbackDataType: ${d},` : ""} shape: ${f}}`);
      let v = await b.createTensor({ dataType: d ?? s, shape: f, dimensions: f, usage: i, writable: p, readable: g });
      return new wr({ sessionId: r, context: b, tensor: v, dataType: s, shape: f, fallbackDataType: d });
    }
    releaseTensor(r) {
      this.externalTensors.has(r) && this.externalTensors.delete(r), this.freeTensors.push(r);
    }
  }, qs = (...a) => new yn(...a);
});
var Js = {};
Mt(Js, { WebNNBackend: () => wn });
var Tr;
var nd;
var wn;
var Xs = G(() => {
  "use strict";
  ct();
  Xe();
  Ws();
  Ys();
  gn();
  Tr = /* @__PURE__ */ new Map([[1, "float32"], [10, "float16"], [6, "int32"], [12, "uint32"], [7, "int64"], [13, "uint64"], [22, "int4"], [21, "uint4"], [3, "int8"], [2, "uint8"], [9, "uint8"]]), nd = (a, r) => {
    if (a === r) return true;
    if (a === void 0 || r === void 0) return false;
    let s = Object.keys(a).sort(), f = Object.keys(r).sort();
    return s.length === f.length && s.every((i, p) => i === f[p] && a[i] === r[i]);
  }, wn = class {
    constructor(r) {
      this.tensorManager = qs(this);
      this.mlContextBySessionId = /* @__PURE__ */ new Map();
      this.sessionIdsByMLContext = /* @__PURE__ */ new Map();
      this.mlContextCache = [];
      this.sessionGraphInputs = /* @__PURE__ */ new Map();
      this.sessionGraphOutputs = /* @__PURE__ */ new Map();
      this.temporaryGraphInputs = [];
      this.temporaryGraphOutputs = [];
      this.temporarySessionTensorIds = /* @__PURE__ */ new Map();
      this.mlOpSupportLimitsBySessionId = /* @__PURE__ */ new Map();
      $s(r.logLevel, !!r.debug);
    }
    get currentSessionId() {
      if (this.activeSessionId === void 0) throw new Error("No active session");
      return this.activeSessionId;
    }
    onRunStart(r) {
      fe("verbose", () => `[WebNN] onRunStart {sessionId: ${r}}`), this.activeSessionId = r;
    }
    onRunEnd(r) {
      fe("verbose", () => `[WebNN] onRunEnd {sessionId: ${r}}`);
      let s = this.temporarySessionTensorIds.get(r);
      if (s) {
        for (let f of s) fe("verbose", () => `[WebNN] releasing temporary tensor {tensorId: ${f}}`), this.tensorManager.releaseTensorId(f);
        this.temporarySessionTensorIds.delete(r), this.activeSessionId = void 0;
      }
    }
    async createMLContext(r) {
      if (r instanceof GPUDevice) {
        let f = this.mlContextCache.findIndex((i) => i.gpuDevice === r);
        if (f !== -1) return this.mlContextCache[f].mlContext;
        {
          let i = await navigator.ml.createContext(r);
          return this.mlContextCache.push({ gpuDevice: r, mlContext: i }), i;
        }
      } else if (r === void 0) {
        let f = this.mlContextCache.findIndex((i) => i.options === void 0 && i.gpuDevice === void 0);
        if (f !== -1) return this.mlContextCache[f].mlContext;
        {
          let i = await navigator.ml.createContext();
          return this.mlContextCache.push({ mlContext: i }), i;
        }
      }
      let s = this.mlContextCache.findIndex((f) => nd(f.options, r));
      if (s !== -1) return this.mlContextCache[s].mlContext;
      {
        let f = await navigator.ml.createContext(r);
        return this.mlContextCache.push({ options: r, mlContext: f }), f;
      }
    }
    registerMLContext(r, s) {
      this.mlContextBySessionId.set(r, s);
      let f = this.sessionIdsByMLContext.get(s);
      f || (f = /* @__PURE__ */ new Set(), this.sessionIdsByMLContext.set(s, f)), f.add(r), this.mlOpSupportLimitsBySessionId.has(r) || this.mlOpSupportLimitsBySessionId.set(r, s.opSupportLimits()), this.temporaryGraphInputs.length > 0 && (this.sessionGraphInputs.set(r, this.temporaryGraphInputs), this.temporaryGraphInputs = []), this.temporaryGraphOutputs.length > 0 && (this.sessionGraphOutputs.set(r, this.temporaryGraphOutputs), this.temporaryGraphOutputs = []);
    }
    onReleaseSession(r) {
      this.sessionGraphInputs.delete(r), this.sessionGraphOutputs.delete(r);
      let s = this.mlContextBySessionId.get(r);
      if (!s) return;
      this.tensorManager.releaseTensorsForSession(r), this.mlContextBySessionId.delete(r), this.mlOpSupportLimitsBySessionId.delete(r);
      let f = this.sessionIdsByMLContext.get(s);
      if (f.delete(r), f.size === 0) {
        this.sessionIdsByMLContext.delete(s);
        let i = this.mlContextCache.findIndex((p) => p.mlContext === s);
        i !== -1 && this.mlContextCache.splice(i, 1);
      }
    }
    getMLContext(r) {
      return this.mlContextBySessionId.get(r);
    }
    getMLOpSupportLimits(r) {
      return this.mlOpSupportLimitsBySessionId.get(r);
    }
    reserveTensorId() {
      return this.tensorManager.reserveTensorId();
    }
    releaseTensorId(r) {
      fe("verbose", () => `[WebNN] releaseTensorId {tensorId: ${r}}`), this.tensorManager.releaseTensorId(r);
    }
    async ensureTensor(r, s, f, i, p) {
      let g = Tr.get(f);
      if (!g) throw new Error(`Unsupported ONNX data type: ${f}`);
      return this.tensorManager.ensureTensor(r ?? this.currentSessionId, s, g, i, p);
    }
    async createTemporaryTensor(r, s, f) {
      fe("verbose", () => `[WebNN] createTemporaryTensor {onnxDataType: ${s}, shape: ${f}}`);
      let i = Tr.get(s);
      if (!i) throw new Error(`Unsupported ONNX data type: ${s}`);
      let p = this.tensorManager.reserveTensorId();
      await this.tensorManager.ensureTensor(r, p, i, f, false);
      let g = this.temporarySessionTensorIds.get(r);
      return g ? g.push(p) : this.temporarySessionTensorIds.set(r, [p]), p;
    }
    uploadTensor(r, s) {
      if (!$().shouldTransferToMLTensor) throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");
      fe("verbose", () => `[WebNN] uploadTensor {tensorId: ${r}, data: ${s.byteLength}}`), this.tensorManager.upload(r, s);
    }
    async downloadTensor(r, s) {
      return this.tensorManager.download(r, s);
    }
    createMLTensorDownloader(r, s) {
      return async () => {
        let f = await this.tensorManager.download(r);
        return ks(f, s);
      };
    }
    registerMLTensor(r, s, f, i) {
      let p = Tr.get(f);
      if (!p) throw new Error(`Unsupported ONNX data type: ${f}`);
      let g = this.tensorManager.registerTensor(r, s, p, i);
      return fe("verbose", () => `[WebNN] registerMLTensor {tensor: ${s}, dataType: ${p}, dimensions: ${i}} -> {tensorId: ${g}}`), g;
    }
    registerGraphInput(r) {
      this.temporaryGraphInputs.push(r);
    }
    registerGraphOutput(r) {
      this.temporaryGraphOutputs.push(r);
    }
    isGraphInput(r, s) {
      let f = this.sessionGraphInputs.get(r);
      return f ? f.includes(s) : false;
    }
    isGraphOutput(r, s) {
      let f = this.sessionGraphOutputs.get(r);
      return f ? f.includes(s) : false;
    }
    isGraphInputOutputTypeSupported(r, s, f = true) {
      let i = Tr.get(Ze(s)), p = this.mlOpSupportLimitsBySessionId.get(r);
      return typeof i > "u" ? false : f ? !!p?.input.dataTypes.includes(i) : !!p?.output.dataTypes.includes(i);
    }
    flush() {
    }
  };
});
var od;
var sr;
var ir;
var lt;
var ad;
var Zs;
var Pt;
var ur;
var fr;
var Er;
var sd;
var Tt;
var Qs;
var ei;
var Ks;
var cr;
var dr;
var lr;
var dn = G(() => {
  "use strict";
  We();
  _s();
  Ns();
  ct();
  Xe();
  mr();
  yr();
  od = (a, r) => {
    $()._OrtInit(a, r) !== 0 && z("Can't initialize onnxruntime.");
  }, sr = async (a) => {
    od(a.wasm.numThreads, Rt(a.logLevel));
  }, ir = async (a, r) => {
    $().asyncInit?.();
    let s = a.webgpu.adapter;
    if (r === "webgpu") {
      if (typeof navigator > "u" || !navigator.gpu) throw new Error("WebGPU is not supported in current environment");
      if (s) {
        if (typeof s.limits != "object" || typeof s.features != "object" || typeof s.requestDevice != "function") throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.");
      } else {
        let f = a.webgpu.powerPreference;
        if (f !== void 0 && f !== "low-power" && f !== "high-performance") throw new Error(`Invalid powerPreference setting: "${f}"`);
        let i = a.webgpu.forceFallbackAdapter;
        if (i !== void 0 && typeof i != "boolean") throw new Error(`Invalid forceFallbackAdapter setting: "${i}"`);
        if (s = await navigator.gpu.requestAdapter({ powerPreference: f, forceFallbackAdapter: i }), !s) throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.');
      }
    }
    if (r === "webnn" && (typeof navigator > "u" || !navigator.ml)) throw new Error("WebNN is not supported in current environment");
    if (r === "webgpu" && $().webgpuInit((f) => {
      a.webgpu.device = f;
    }), r === "webnn") {
      let f = new (Xs(), Kt(Js)).WebNNBackend(a);
      $().webnnInit([f, () => f.reserveTensorId(), (i) => f.releaseTensorId(i), async (i, p, g, d, b) => f.ensureTensor(i, p, g, d, b), (i, p) => {
        f.uploadTensor(i, p);
      }, async (i, p) => f.downloadTensor(i, p), (i, p) => f.registerMLContext(i, p), !!a.trace]);
    }
  }, lt = /* @__PURE__ */ new Map(), ad = (a) => {
    let r = $(), s = r.stackSave();
    try {
      let f = r.PTR_SIZE, i = r.stackAlloc(2 * f);
      r._OrtGetInputOutputCount(a, i, i + f) !== 0 && z("Can't get session input/output count.");
      let g = f === 4 ? "i32" : "i64";
      return [Number(r.getValue(i, g)), Number(r.getValue(i + f, g))];
    } finally {
      r.stackRestore(s);
    }
  }, Zs = (a, r) => {
    let s = $(), f = s.stackSave(), i = 0;
    try {
      let p = s.PTR_SIZE, g = s.stackAlloc(2 * p);
      s._OrtGetInputOutputMetadata(a, r, g, g + p) !== 0 && z("Can't get session input/output metadata.");
      let b = Number(s.getValue(g, "*"));
      i = Number(s.getValue(g + p, "*"));
      let v = s.HEAP32[i / 4];
      if (v === 0) return [b, 0];
      let T = s.HEAPU32[i / 4 + 1], S = [];
      for (let E = 0; E < T; E++) {
        let x = Number(s.getValue(i + 8 + E * p, "*"));
        S.push(x !== 0 ? s.UTF8ToString(x) : Number(s.getValue(i + 8 + (E + T) * p, "*")));
      }
      return [b, v, S];
    } finally {
      s.stackRestore(f), i !== 0 && s._OrtFree(i);
    }
  }, Pt = (a) => {
    let r = $(), s = r._malloc(a.byteLength);
    if (s === 0) throw new Error(`Can't create a session. failed to allocate a buffer of size ${a.byteLength}.`);
    return r.HEAPU8.set(a, s), [s, a.byteLength];
  }, ur = async (a, r) => {
    let s, f, i = $();
    Array.isArray(a) ? [s, f] = a : a.buffer === i.HEAPU8.buffer ? [s, f] = [a.byteOffset, a.byteLength] : [s, f] = Pt(a);
    let p = 0, g = 0, d = 0, b = [], v = [], T = [];
    try {
      if ([g, b] = await Rs(r), r?.externalData && i.mountExternalData) {
        let R = [];
        for (let V of r.externalData) {
          let J = typeof V == "string" ? V : V.path, l = typeof V == "string" ? V : V.data;
          R.push(dt(l).then((Q) => {
            i.mountExternalData(J, Q);
          }));
        }
        await Promise.all(R);
      }
      for (let R of r?.executionProviders ?? []) if ((typeof R == "string" ? R : R.name) === "webnn") {
        if (i.shouldTransferToMLTensor = false, typeof R != "string") {
          let J = R, l = J?.context, Q = J?.gpuDevice, ee = J?.deviceType, te = J?.powerPreference;
          l ? i.currentContext = l : Q ? i.currentContext = await i.webnnCreateMLContext(Q) : i.currentContext = await i.webnnCreateMLContext({ deviceType: ee, powerPreference: te });
        } else i.currentContext = await i.webnnCreateMLContext();
        break;
      }
      p = await i._OrtCreateSession(s, f, g), i.webgpuOnCreateSession?.(p), p === 0 && z("Can't create a session."), i.jsepOnCreateSession?.(), i.currentContext && (i.webnnRegisterMLContext(p, i.currentContext), i.currentContext = void 0, i.shouldTransferToMLTensor = true);
      let [S, E] = ad(p), x = !!r?.enableGraphCapture, L = [], D = [], H = [], B = [], O = [];
      for (let R = 0; R < S; R++) {
        let [V, J, l] = Zs(p, R);
        V === 0 && z("Can't get an input name."), v.push(V);
        let Q = i.UTF8ToString(V);
        L.push(Q), H.push(J === 0 ? { name: Q, isTensor: false } : { name: Q, isTensor: true, type: hr(J), shape: l });
      }
      for (let R = 0; R < E; R++) {
        let [V, J, l] = Zs(p, R + S);
        V === 0 && z("Can't get an output name."), T.push(V);
        let Q = i.UTF8ToString(V);
        D.push(Q), B.push(J === 0 ? { name: Q, isTensor: false } : { name: Q, isTensor: true, type: hr(J), shape: l });
        {
          if (x && r?.preferredOutputLocation === void 0) {
            O.push("gpu-buffer");
            continue;
          }
          let ee = typeof r?.preferredOutputLocation == "string" ? r.preferredOutputLocation : r?.preferredOutputLocation?.[Q] ?? "cpu", te = i.webnnIsGraphOutput;
          if (ee === "cpu" && te && te(p, Q)) {
            O.push("ml-tensor-cpu-output");
            continue;
          }
          if (ee !== "cpu" && ee !== "cpu-pinned" && ee !== "gpu-buffer" && ee !== "ml-tensor") throw new Error(`Not supported preferred output location: ${ee}.`);
          if (x && ee !== "gpu-buffer") throw new Error(`Not supported preferred output location: ${ee}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);
          O.push(ee);
        }
      }
      let Y = null;
      return O.some((R) => R === "gpu-buffer" || R === "ml-tensor" || R === "ml-tensor-cpu-output") && (d = i._OrtCreateBinding(p), d === 0 && z("Can't create IO binding."), Y = { handle: d, outputPreferredLocations: O, outputPreferredLocationsEncoded: O.map((R) => R === "ml-tensor-cpu-output" ? "ml-tensor" : R).map((R) => bn(R)) }), lt.set(p, [p, v, T, Y, x, false]), [p, L, D, H, B];
    } catch (S) {
      throw v.forEach((E) => i._OrtFree(E)), T.forEach((E) => i._OrtFree(E)), d !== 0 && i._OrtReleaseBinding(d) !== 0 && z("Can't release IO binding."), p !== 0 && i._OrtReleaseSession(p) !== 0 && z("Can't release session."), S;
    } finally {
      i._free(s), g !== 0 && i._OrtReleaseSessionOptions(g) !== 0 && z("Can't release session options."), b.forEach((S) => i._free(S)), i.unmountExternalData?.();
    }
  }, fr = (a) => {
    let r = $(), s = lt.get(a);
    if (!s) throw new Error(`cannot release session. invalid session id: ${a}`);
    let [f, i, p, g, d] = s;
    g && (d && r._OrtClearBoundOutputs(g.handle) !== 0 && z("Can't clear bound outputs."), r._OrtReleaseBinding(g.handle) !== 0 && z("Can't release IO binding.")), r.jsepOnReleaseSession?.(a), r.webnnOnReleaseSession?.(a), r.webgpuOnReleaseSession?.(a), i.forEach((b) => r._OrtFree(b)), p.forEach((b) => r._OrtFree(b)), r._OrtReleaseSession(f) !== 0 && z("Can't release session."), lt.delete(a);
  }, Er = /* @__PURE__ */ new Map(), sd = 1, Tt = /* @__PURE__ */ new Map(), Qs = (a) => {
    let r = $(), s = r._malloc(a.byteLength);
    if (s === 0) throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${a.byteLength}.`);
    try {
      r.HEAPU8.set(a, s);
      let f = r._OrtCreateLoraAdapter(s, a.byteLength);
      f === 0 && z("Can't create a LoRA adapter.");
      let i = sd++;
      return Er.set(i, f), i;
    } finally {
      r._free(s);
    }
  }, ei = (a) => {
    let r = $(), s = Er.get(a);
    if (s === void 0) throw new Error(`cannot release LoRA adapter. invalid adapter id: ${a}`);
    if (Tt.has(a)) throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${a}`);
    r._OrtReleaseLoraAdapter(s) !== 0 && z("Can't release LoRA adapter."), Er.delete(a);
  }, Ks = async (a, r, s, f, i, p, g = false) => {
    if (!a) {
      r.push(0);
      return;
    }
    let d = $(), b = d.PTR_SIZE, v = a[0], T = a[1], S = a[3], E = S, x, L;
    if (v === "string" && (S === "gpu-buffer" || S === "ml-tensor")) throw new Error("String tensor is not supported on GPU.");
    if (g && S !== "gpu-buffer") throw new Error(`External buffer must be provided for input/output index ${p} when enableGraphCapture is true.`);
    if (S === "gpu-buffer") {
      let B = a[2].gpuBuffer;
      L = vt(Ze(v), T);
      {
        let O = d.webgpuRegisterBuffer;
        if (!O) throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');
        x = O(B, f);
      }
    } else if (S === "ml-tensor") {
      let B = a[2].mlTensor;
      L = vt(Ze(v), T);
      let O = d.webnnRegisterMLTensor;
      if (!O) throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');
      x = O(f, B, Ze(v), T);
    } else {
      let B = a[2];
      if (Array.isArray(B)) {
        L = b * B.length, x = d._malloc(L), s.push(x);
        for (let O = 0; O < B.length; O++) {
          if (typeof B[O] != "string") throw new TypeError(`tensor data at index ${O} is not a string`);
          d.setValue(x + O * b, me(B[O], s), "*");
        }
      } else {
        let O = d.webnnIsGraphInput, Y = d.webnnIsGraphOutput;
        if (v !== "string" && O && Y) {
          let R = d.UTF8ToString(i);
          if (O(f, R) || Y(f, R)) {
            let V = Ze(v);
            L = vt(V, T), E = "ml-tensor";
            let J = d.webnnCreateTemporaryTensor, l = d.webnnUploadTensor;
            if (!J || !l) throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');
            let Q = await J(f, V, T);
            l(Q, new Uint8Array(B.buffer, B.byteOffset, B.byteLength)), x = Q;
          } else L = B.byteLength, x = d._malloc(L), s.push(x), d.HEAPU8.set(new Uint8Array(B.buffer, B.byteOffset, L), x);
        } else L = B.byteLength, x = d._malloc(L), s.push(x), d.HEAPU8.set(new Uint8Array(B.buffer, B.byteOffset, L), x);
      }
    }
    let D = d.stackSave(), H = d.stackAlloc(4 * T.length);
    try {
      T.forEach((O, Y) => d.setValue(H + Y * b, O, b === 4 ? "i32" : "i64"));
      let B = d._OrtCreateTensor(Ze(v), x, L, H, T.length, bn(E));
      B === 0 && z(`Can't create tensor for input/output. session=${f}, index=${p}.`), r.push(B);
    } finally {
      d.stackRestore(D);
    }
  }, cr = async (a, r, s, f, i, p, g = []) => {
    let d = $(), b = d.PTR_SIZE, v = lt.get(a);
    if (!v) throw new Error(`cannot run inference. invalid session id: ${a}`);
    let T = v[0], S = v[1], E = v[2], x = v[3], L = v[4], D = v[5], H = [];
    if (g.length > 0) {
      if (x) throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");
      for (let w of g) {
        let ne = Er.get(w);
        if (ne === void 0) throw new Error(`cannot run inference. invalid LoRA adapter id: ${w}`);
        H.push(ne);
      }
    }
    let B = r.length, O = f.length, Y = 0, R = [], V = [], J = [], l = [], Q = [], ee = d.stackSave(), te = d.stackAlloc(B * b), De = d.stackAlloc(B * b), Be = d.stackAlloc(O * b), M = d.stackAlloc(O * b);
    try {
      for (let P of g) Tt.set(P, (Tt.get(P) ?? 0) + 1);
      [Y, R] = Us(p, H), Ye("wasm prepareInputOutputTensor");
      for (let P = 0; P < B; P++) await Ks(s[P], V, l, a, S[r[P]], r[P], L);
      for (let P = 0; P < O; P++) await Ks(i[P], J, l, a, E[f[P]], B + f[P], L);
      Je("wasm prepareInputOutputTensor");
      for (let P = 0; P < B; P++) d.setValue(te + P * b, V[P], "*"), d.setValue(De + P * b, S[r[P]], "*");
      for (let P = 0; P < O; P++) d.setValue(Be + P * b, J[P], "*"), d.setValue(M + P * b, E[f[P]], "*");
      if (x && !D) {
        let { handle: P, outputPreferredLocations: ce, outputPreferredLocationsEncoded: Ke } = x;
        if (S.length !== B) throw new Error(`input count from feeds (${B}) is expected to be always equal to model's input count (${S.length}).`);
        Ye("wasm bindInputsOutputs");
        for (let X = 0; X < B; X++) {
          let de = r[X];
          await d._OrtBindInput(P, S[de], V[X]) !== 0 && z(`Can't bind input[${X}] for session=${a}.`);
        }
        for (let X = 0; X < O; X++) {
          let de = f[X];
          i[X]?.[3] ? (Q.push(J[X]), d._OrtBindOutput(P, E[de], J[X], 0) !== 0 && z(`Can't bind pre-allocated output[${X}] for session=${a}.`)) : d._OrtBindOutput(P, E[de], 0, Ke[de]) !== 0 && z(`Can't bind output[${X}] to ${ce[X]} for session=${a}.`);
        }
        Je("wasm bindInputsOutputs"), lt.set(a, [T, S, E, x, L, true]);
      }
      d.jsepOnRunStart?.(T), d.webnnOnRunStart?.(T);
      let w;
      x ? w = await d._OrtRunWithBinding(T, x.handle, O, Be, Y) : w = await d._OrtRun(T, De, te, B, M, O, Be, Y), w !== 0 && z("failed to call OrtRun().");
      let ne = [], Ee = [];
      Ye("wasm ProcessOutputTensor");
      for (let P = 0; P < O; P++) {
        let ce = Number(d.getValue(Be + P * b, "*"));
        if (ce === J[P] || Q.includes(J[P])) {
          ne.push(i[P]), ce !== J[P] && d._OrtReleaseTensor(ce) !== 0 && z("Can't release tensor.");
          continue;
        }
        let Ke = d.stackSave(), X = d.stackAlloc(4 * b), de = false, re, Z = 0;
        try {
          d._OrtGetTensorData(ce, X, X + b, X + 2 * b, X + 3 * b) !== 0 && z(`Can't access output tensor data on index ${P}.`);
          let pt = b === 4 ? "i32" : "i64", $e = Number(d.getValue(X, pt));
          Z = d.getValue(X + b, "*");
          let xt = d.getValue(X + b * 2, "*"), kt = Number(d.getValue(X + b * 3, pt)), be = [];
          for (let k = 0; k < kt; k++) be.push(Number(d.getValue(xt + k * b, pt)));
          d._OrtFree(xt) !== 0 && z("Can't free memory for tensor dims.");
          let he = be.reduce((k, N) => k * N, 1);
          re = hr($e);
          let ze = x?.outputPreferredLocations[f[P]];
          if (re === "string") {
            if (ze === "gpu-buffer" || ze === "ml-tensor") throw new Error("String tensor is not supported on GPU.");
            let k = [];
            for (let N = 0; N < he; N++) {
              let ye = d.getValue(Z + N * b, "*"), Ve = d.getValue(Z + (N + 1) * b, "*"), Qe = N === he - 1 ? void 0 : Ve - ye;
              k.push(d.UTF8ToString(ye, Qe));
            }
            ne.push([re, be, k, "cpu"]);
          } else if (ze === "gpu-buffer" && he > 0) {
            let k = d.webgpuGetBuffer;
            if (!k) throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');
            let N = k(Z), ye = vt($e, he);
            if (ye === void 0 || !br(re)) throw new Error(`Unsupported data type: ${re}`);
            de = true;
            {
              d.webgpuRegisterBuffer(N, a, Z);
              let Ve = d.webgpuCreateDownloader(N, ye, a);
              ne.push([re, be, { gpuBuffer: N, download: async () => {
                let Qe = await Ve();
                return new (ft(re))(Qe);
              }, dispose: () => {
                d._OrtReleaseTensor(ce) !== 0 && z("Can't release tensor.");
              } }, "gpu-buffer"]);
            }
          } else if (ze === "ml-tensor" && he > 0) {
            let k = d.webnnEnsureTensor, N = d.webnnIsGraphInputOutputTypeSupported;
            if (!k || !N) throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');
            if (vt($e, he) === void 0 || !gr(re)) throw new Error(`Unsupported data type: ${re}`);
            if (!N(a, re, false)) throw new Error(`preferredLocation "ml-tensor" for ${re} output is not supported by current WebNN Context.`);
            let Ve = await k(a, Z, $e, be, false);
            de = true, ne.push([re, be, { mlTensor: Ve, download: d.webnnCreateMLTensorDownloader(Z, re), dispose: () => {
              d.webnnReleaseTensorId(Z), d._OrtReleaseTensor(ce);
            } }, "ml-tensor"]);
          } else if (ze === "ml-tensor-cpu-output" && he > 0) {
            let k = d.webnnCreateMLTensorDownloader(Z, re)(), N = ne.length;
            de = true, Ee.push((async () => {
              let ye = [N, await k];
              return d.webnnReleaseTensorId(Z), d._OrtReleaseTensor(ce), ye;
            })()), ne.push([re, be, [], "cpu"]);
          } else {
            let k = ft(re), N = new k(he);
            new Uint8Array(N.buffer, N.byteOffset, N.byteLength).set(d.HEAPU8.subarray(Z, Z + N.byteLength)), ne.push([re, be, N, "cpu"]);
          }
        } finally {
          d.stackRestore(Ke), re === "string" && Z && d._free(Z), de || d._OrtReleaseTensor(ce);
        }
      }
      x && !L && (d._OrtClearBoundOutputs(x.handle) !== 0 && z("Can't clear bound outputs."), lt.set(a, [T, S, E, x, L, false]));
      for (let [P, ce] of await Promise.all(Ee)) ne[P][2] = ce;
      return Je("wasm ProcessOutputTensor"), ne;
    } finally {
      d.webnnOnRunEnd?.(T), d.stackRestore(ee), s.forEach((w) => {
        w && w[3] === "gpu-buffer" && d.webgpuUnregisterBuffer(w[2].gpuBuffer);
      }), i.forEach((w) => {
        w && w[3] === "gpu-buffer" && d.webgpuUnregisterBuffer(w[2].gpuBuffer);
      }), V.forEach((w) => d._OrtReleaseTensor(w)), J.forEach((w) => d._OrtReleaseTensor(w)), l.forEach((w) => d._free(w)), Y !== 0 && d._OrtReleaseRunOptions(Y), R.forEach((w) => d._free(w));
      for (let w of g) {
        let ne = Tt.get(w) - 1;
        ne === 0 ? Tt.delete(w) : Tt.set(w, ne);
      }
    }
  }, dr = (a) => {
    let r = $(), s = lt.get(a);
    if (!s) throw new Error("invalid session id");
    let f = s[0], i = r._OrtEndProfiling(f);
    i === 0 && z("Can't get an profile file name."), r._OrtFree(i);
  }, lr = (a) => {
    let r = [];
    for (let s of a) {
      let f = s[2];
      !Array.isArray(f) && "buffer" in f && r.push(f.buffer);
    }
    return r;
  };
});
var Ge;
var Te;
var Nt;
var Ar;
var xr;
var Sr;
var vn;
var Tn;
var Et;
var St;
var ud;
var ti;
var ri;
var ni;
var oi;
var ai;
var si;
var ii;
var ui;
var fi;
var Lr = G(() => {
  "use strict";
  We();
  dn();
  Xe();
  or();
  yr();
  Ge = () => !!K.wasm.proxy && typeof document < "u", Nt = false, Ar = false, xr = false, Tn = /* @__PURE__ */ new Map(), Et = (a, r) => {
    let s = Tn.get(a);
    s ? s.push(r) : Tn.set(a, [r]);
  }, St = () => {
    if (Nt || !Ar || xr || !Te) throw new Error("worker not ready");
  }, ud = (a) => {
    switch (a.data.type) {
      case "init-wasm":
        Nt = false, a.data.err ? (xr = true, vn[1](a.data.err)) : (Ar = true, vn[0]()), Sr && (URL.revokeObjectURL(Sr), Sr = void 0);
        break;
      case "init-ep":
      case "copy-from":
      case "create":
      case "release":
      case "run":
      case "end-profiling": {
        let r = Tn.get(a.data.type);
        a.data.err ? r.shift()[1](a.data.err) : r.shift()[0](a.data.out);
        break;
      }
      default:
    }
  }, ti = async () => {
    if (!Ar) {
      if (Nt) throw new Error("multiple calls to 'initWasm()' detected.");
      if (xr) throw new Error("previous call to 'initWasm()' failed.");
      if (Nt = true, Ge()) return new Promise((a, r) => {
        Te?.terminate(), Cs().then(([s, f]) => {
          try {
            Te = f, Te.onerror = (p) => r(p), Te.onmessage = ud, vn = [a, r];
            let i = { type: "init-wasm", in: K };
            !i.in.wasm.wasmPaths && (s || pn) && (i.in.wasm.wasmPaths = { wasm: new URL("ort-wasm-simd-threaded.asyncify.wasm", import.meta.url).href }), Te.postMessage(i), Sr = s;
          } catch (i) {
            r(i);
          }
        }, r);
      });
      try {
        await ar(K.wasm), await sr(K), Ar = true;
      } catch (a) {
        throw xr = true, a;
      } finally {
        Nt = false;
      }
    }
  }, ri = async (a) => {
    if (Ge()) return St(), new Promise((r, s) => {
      Et("init-ep", [r, s]);
      let f = { type: "init-ep", in: { epName: a, env: K } };
      Te.postMessage(f);
    });
    await ir(K, a);
  }, ni = async (a) => Ge() ? (St(), new Promise((r, s) => {
    Et("copy-from", [r, s]);
    let f = { type: "copy-from", in: { buffer: a } };
    Te.postMessage(f, [a.buffer]);
  })) : Pt(a), oi = async (a, r) => {
    if (Ge()) {
      if (r?.preferredOutputLocation) throw new Error('session option "preferredOutputLocation" is not supported for proxy.');
      return St(), new Promise((s, f) => {
        Et("create", [s, f]);
        let i = { type: "create", in: { model: a, options: { ...r } } }, p = [];
        a instanceof Uint8Array && p.push(a.buffer), Te.postMessage(i, p);
      });
    } else return ur(a, r);
  }, ai = async (a) => {
    if (Ge()) return St(), new Promise((r, s) => {
      Et("release", [r, s]);
      let f = { type: "release", in: a };
      Te.postMessage(f);
    });
    fr(a);
  }, si = async (a) => {
    if (Ge()) throw new Error("LoRA adapter is not supported for proxy.");
    let r = typeof a == "string" ? await dt(a) : a;
    return Qs(r);
  }, ii = async (a) => {
    if (Ge()) throw new Error("LoRA adapter is not supported for proxy.");
    ei(a);
  }, ui = async (a, r, s, f, i, p, g) => {
    if (Ge()) {
      if (g.length > 0) throw new Error("LoRA adapter is not supported for proxy.");
      if (s.some((d) => d[3] !== "cpu")) throw new Error("input tensor on GPU is not supported for proxy.");
      if (i.some((d) => d)) throw new Error("pre-allocated output tensor is not supported for proxy.");
      return St(), new Promise((d, b) => {
        Et("run", [d, b]);
        let v = s, T = { type: "run", in: { sessionId: a, inputIndices: r, inputs: v, outputIndices: f, options: p } };
        Te.postMessage(T, lr(v));
      });
    } else return cr(a, r, s, f, i, p, g);
  }, fi = async (a) => {
    if (Ge()) return St(), new Promise((r, s) => {
      Et("end-profiling", [r, s]);
      let f = { type: "end-profiling", in: a };
      Te.postMessage(f);
    });
    dr(a);
  };
});
var At;
var En = G(() => {
  "use strict";
  We();
  Lr();
  At = class {
    async loadAdapter(r) {
      xe(), this.adapterId = await si(r), Le();
    }
    async dispose() {
      return ii(this.adapterId);
    }
  };
});
var ci;
var fd;
var Ir;
var di = G(() => {
  "use strict";
  We();
  En();
  Lr();
  ct();
  nr();
  yr();
  ci = (a, r) => {
    switch (a.location) {
      case "cpu":
        return [a.type, a.dims, a.data, "cpu"];
      case "gpu-buffer":
        return [a.type, a.dims, { gpuBuffer: a.gpuBuffer }, "gpu-buffer"];
      case "ml-tensor":
        return [a.type, a.dims, { mlTensor: a.mlTensor }, "ml-tensor"];
      default:
        throw new Error(`invalid data location: ${a.location} for ${r()}`);
    }
  }, fd = (a) => {
    switch (a[3]) {
      case "cpu":
        return new Ie(a[0], a[2], a[1]);
      case "gpu-buffer": {
        let r = a[0];
        if (!br(r)) throw new Error(`not supported data type: ${r} for deserializing GPU tensor`);
        let { gpuBuffer: s, download: f, dispose: i } = a[2];
        return Ie.fromGpuBuffer(s, { dataType: r, dims: a[1], download: f, dispose: i });
      }
      case "ml-tensor": {
        let r = a[0];
        if (!gr(r)) throw new Error(`not supported data type: ${r} for deserializing MLTensor tensor`);
        let { mlTensor: s, download: f, dispose: i } = a[2];
        return Ie.fromMLTensor(s, { dataType: r, dims: a[1], download: f, dispose: i });
      }
      default:
        throw new Error(`invalid data location: ${a[3]}`);
    }
  }, Ir = class {
    async fetchModelAndCopyToWasmMemory(r) {
      return ni(await dt(r));
    }
    async loadModel(r, s) {
      xe();
      let f;
      typeof r == "string" ? f = await this.fetchModelAndCopyToWasmMemory(r) : f = r, [this.sessionId, this.inputNames, this.outputNames, this.inputMetadata, this.outputMetadata] = await oi(f, s), Le();
    }
    async dispose() {
      return ai(this.sessionId);
    }
    async run(r, s, f, i = []) {
      xe();
      let p = i.map((L) => {
        if (!(L instanceof At)) throw new Error("LoRA adapter was not created by the WebAssembly backend.");
        return L.adapterId;
      }), g = [], d = [];
      Object.entries(r).forEach((L) => {
        let D = L[0], H = L[1], B = this.inputNames.indexOf(D);
        if (B === -1) throw new Error(`invalid input '${D}'`);
        g.push(H), d.push(B);
      });
      let b = [], v = [];
      Object.entries(s).forEach((L) => {
        let D = L[0], H = L[1], B = this.outputNames.indexOf(D);
        if (B === -1) throw new Error(`invalid output '${D}'`);
        b.push(H), v.push(B);
      });
      let T = g.map((L, D) => ci(L, () => `input "${this.inputNames[d[D]]}"`)), S = b.map((L, D) => L ? ci(L, () => `output "${this.outputNames[v[D]]}"`) : null), E = await ui(this.sessionId, d, T, v, S, f, p), x = {};
      for (let L = 0; L < E.length; L++) x[this.outputNames[v[L]]] = b[L] ?? fd(E[L]);
      return Le(), x;
    }
    startProfiling() {
    }
    endProfiling() {
      fi(this.sessionId);
    }
  };
});
var li;
var pi = G(() => {
  "use strict";
  li = (a) => {
    if (a?.epContextDataRead) throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web');
  };
});
var hi = {};
Mt(hi, { OnnxruntimeWebAssemblyBackend: () => Br, initializeFlags: () => mi, wasmBackend: () => cd });
var mi;
var Br;
var cd;
var bi = G(() => {
  "use strict";
  We();
  En();
  Lr();
  di();
  pi();
  mi = () => {
    (typeof K.wasm.initTimeout != "number" || K.wasm.initTimeout < 0) && (K.wasm.initTimeout = 0);
    let a = K.wasm.simd;
    if (typeof a != "boolean" && a !== void 0 && a !== "fixed" && a !== "relaxed" && (console.warn(`Property "env.wasm.simd" is set to unknown value "${a}". Reset it to \`false\` and ignore SIMD feature checking.`), K.wasm.simd = false), typeof K.wasm.proxy != "boolean" && (K.wasm.proxy = false), typeof K.wasm.trace != "boolean" && (K.wasm.trace = false), typeof K.wasm.numThreads != "number" || !Number.isInteger(K.wasm.numThreads) || K.wasm.numThreads <= 0) if (typeof self < "u" && !self.crossOriginIsolated) K.wasm.numThreads = 1;
    else {
      let r = typeof navigator > "u" ? on("node:os").cpus().length : navigator.hardwareConcurrency;
      K.wasm.numThreads = Math.min(4, Math.ceil((r || 1) / 2));
    }
  }, Br = class {
    async init(r) {
      mi(), await ti(), await ri(r);
    }
    async createInferenceSessionHandler(r, s) {
      li(s);
      let f = new Ir();
      return await f.loadModel(r, s), f;
    }
    async createLoraAdapterHandler(r) {
      let s = new At();
      return await s.loadAdapter(r), s;
    }
  }, cd = new Br();
});
We();
We();
We();
var ys = "1.31.1";
{
  let a = (bi(), Kt(hi)).wasmBackend;
  st("webgpu", a, 5), st("webnn", a, 5), st("cpu", a, 10), st("wasm", a, 10);
}
Object.defineProperty(K.versions, "web", { value: ys, enumerable: true });

// src/gpu.ts
var MAIN = (
  /* wgsl */
  `
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) groups: vec3u) {
  apply(id.x + id.y * groups.x * 64u);
}
`
);
function createBuffer(device2, bytes) {
  const limit = Math.min(device2.limits.maxStorageBufferBindingSize, device2.limits.maxBufferSize);
  if (bytes > limit) throw new Error(`volume needs ${bytes} bytes but this GPU allows ${limit}`);
  return device2.createBuffer({
    size: bytes,
    usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST
  });
}
function upload(device2, volume) {
  const buffer = createBuffer(device2, volume.data.byteLength);
  device2.queue.writeBuffer(buffer, 0, volume.data);
  return { header: volume.header, buffer };
}
async function readback(device2, volume) {
  const bytes = volume.buffer.size;
  const readable = device2.createBuffer({ size: bytes, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST });
  const encoder = device2.createCommandEncoder();
  encoder.copyBufferToBuffer(volume.buffer, 0, readable, 0, bytes);
  device2.queue.submit([encoder.finish()]);
  await readable.mapAsync(GPUMapMode.READ);
  const data = new Float32Array(readable.getMappedRange().slice(0));
  readable.destroy();
  return { header: volume.header, data };
}
var compiled = /* @__PURE__ */ new WeakMap();
function runKernel(device2, wgsl, settings, buffers, count, encoder) {
  const code = wgsl + MAIN;
  if (!compiled.has(device2)) compiled.set(device2, /* @__PURE__ */ new Map());
  const pipelines = compiled.get(device2);
  let pipeline = pipelines.get(code);
  if (!pipeline) {
    const shader = device2.createShaderModule({ code });
    pipeline = device2.createComputePipeline({ layout: "auto", compute: { module: shader, entryPoint: "main" } });
    pipelines.set(code, pipeline);
  }
  const settingsBuffer = device2.createBuffer({
    size: Math.ceil(settings.byteLength / 16) * 16,
    usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
  });
  device2.queue.writeBuffer(settingsBuffer, 0, settings);
  const entries = [settingsBuffer, ...buffers].map((buffer, n) => ({ binding: n, resource: { buffer } }));
  const bindGroup = device2.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries });
  const groups = Math.ceil(count / 64);
  const groupsX = Math.min(groups, 65535);
  const groupsY = Math.ceil(groups / groupsX);
  const commands = encoder ?? device2.createCommandEncoder();
  const pass = commands.beginComputePass();
  pass.setPipeline(pipeline);
  pass.setBindGroup(0, bindGroup);
  pass.dispatchWorkgroups(groupsX, groupsY);
  pass.end();
  if (!encoder) {
    device2.queue.submit([commands.finish()]);
    settingsBuffer.destroy();
  }
}

// src/affine.ts
function get(matrix, row, column2) {
  return matrix[row * 4 + column2];
}
function column(matrix, n) {
  return [get(matrix, 0, n), get(matrix, 1, n), get(matrix, 2, n)];
}
function voxelSize(matrix, axis) {
  return Math.hypot(...column(matrix, axis));
}
function multiply(left, right) {
  const result = new Float64Array(16);
  for (let row = 0; row < 4; row++) {
    for (let column2 = 0; column2 < 4; column2++) {
      let sum = 0;
      for (let k = 0; k < 4; k++) sum += left[row * 4 + k] * right[k * 4 + column2];
      result[row * 4 + column2] = sum;
    }
  }
  return result;
}
function cross(u, v) {
  return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
}
function dot(u, v) {
  return u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
}
function invert(affine) {
  const [x, y, z2, move] = [0, 1, 2, 3].map((n) => column(affine, n));
  const rows = [cross(y, z2), cross(z2, x), cross(x, y)];
  const scale = dot(x, rows[0]);
  const result = new Float64Array(16);
  rows.forEach((row, n) => {
    for (let k = 0; k < 3; k++) result[n * 4 + k] = row[k] / scale;
    result[n * 4 + 3] = -dot(row, move) / scale;
  });
  result[15] = 1;
  return result;
}

// src/resample.ts
var WGSL = (
  /* wgsl */
  `
struct Settings {
  inputX: u32, inputY: u32, inputZ: u32, channels: u32,
  outputX: u32, outputY: u32, outputZ: u32, nearest: u32,
  axisForX: u32, axisForY: u32, axisForZ: u32, unused: u32,
}
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read> positions: array<f32>;
@group(0) @binding(3) var<storage, read_write> result: array<f32>;

fn readVoxel(x: u32, y: u32, z: u32, channel: u32) -> f32 {
  return source[x + settings.inputX * (y + settings.inputY * (z + settings.inputZ * channel))];
}

fn apply(index: u32) {
  let outputCount = settings.outputX * settings.outputY * settings.outputZ;
  if (index >= outputCount) { return; }
  let x = index % settings.outputX;
  let y = (index / settings.outputX) % settings.outputY;
  let z = index / (settings.outputX * settings.outputY);

  // where this voxel lands in the input
  var position = vec3f(0.0);
  position[settings.axisForX] = positions[x];
  position[settings.axisForY] = positions[settings.outputX + y];
  position[settings.axisForZ] = positions[settings.outputX + settings.outputY + z];

  // stay inside the input like MONAI border padding
  let last = vec3u(settings.inputX - 1u, settings.inputY - 1u, settings.inputZ - 1u);
  position = clamp(position, vec3f(0.0), vec3f(last));

  if (settings.nearest == 1u) {
    let closest = vec3u(round(position));
    for (var channel = 0u; channel < settings.channels; channel++) {
      result[index + outputCount * channel] = readVoxel(closest.x, closest.y, closest.z, channel);
    }
    return;
  }

  // blend the 8 voxels around the position in the same order PyTorch does
  let low = floor(position);
  let lowIndex = vec3u(low);
  let highIndex = min(lowIndex + 1u, last);
  let weightLow = (low + 1.0) - position;
  let weightHigh = position - low;
  for (var channel = 0u; channel < settings.channels; channel++) {
    var value = readVoxel(lowIndex.x, lowIndex.y, lowIndex.z, channel) * (weightLow.z * weightLow.y * weightLow.x);
    value += readVoxel(lowIndex.x, lowIndex.y, highIndex.z, channel) * (weightHigh.z * weightLow.y * weightLow.x);
    value += readVoxel(lowIndex.x, highIndex.y, lowIndex.z, channel) * (weightLow.z * weightHigh.y * weightLow.x);
    value += readVoxel(lowIndex.x, highIndex.y, highIndex.z, channel) * (weightHigh.z * weightHigh.y * weightLow.x);
    value += readVoxel(highIndex.x, lowIndex.y, lowIndex.z, channel) * (weightLow.z * weightLow.y * weightHigh.x);
    value += readVoxel(highIndex.x, lowIndex.y, highIndex.z, channel) * (weightHigh.z * weightLow.y * weightHigh.x);
    value += readVoxel(highIndex.x, highIndex.y, lowIndex.z, channel) * (weightLow.z * weightHigh.y * weightHigh.x);
    value += readVoxel(highIndex.x, highIndex.y, highIndex.z, channel) * (weightHigh.z * weightHigh.y * weightHigh.x);
    result[index + outputCount * channel] = value;
  }
}
`
);
function resample(device2, volume, grid, mode) {
  const outputToInput = multiply(invert(volume.header.affine), grid.affine);
  const outputShape = grid.shape;
  const axisFor = [0, 0, 0];
  const positions = new Float32Array(outputShape[0] + outputShape[1] + outputShape[2]);
  let start = 0;
  for (let outputAxis = 0; outputAxis < 3; outputAxis++) {
    let inputAxis = 0;
    for (let row = 1; row < 3; row++) {
      if (Math.abs(get(outputToInput, row, outputAxis)) > Math.abs(get(outputToInput, inputAxis, outputAxis))) inputAxis = row;
    }
    const step = get(outputToInput, inputAxis, outputAxis);
    for (let row = 0; row < 3; row++) {
      if (row !== inputAxis && Math.abs(get(outputToInput, row, outputAxis)) > 1e-6 * Math.abs(step)) {
        throw new Error("resample only handles grids whose axes line up");
      }
    }
    axisFor[outputAxis] = inputAxis;
    const offset = get(outputToInput, inputAxis, 3);
    for (let n = 0; n < outputShape[outputAxis]; n++) positions[start + n] = step * n + offset;
    start += outputShape[outputAxis];
  }
  const channels = volume.header.channels;
  const [inputX, inputY, inputZ] = volume.header.shape;
  const [outputX, outputY, outputZ] = outputShape;
  const settings = new Uint32Array([
    inputX,
    inputY,
    inputZ,
    channels,
    outputX,
    outputY,
    outputZ,
    mode === "nearest" ? 1 : 0,
    axisFor[0],
    axisFor[1],
    axisFor[2],
    0
  ]);
  const positionBuffer = createBuffer(device2, positions.byteLength);
  device2.queue.writeBuffer(positionBuffer, 0, positions);
  const outputCount = outputX * outputY * outputZ;
  const result = createBuffer(device2, outputCount * channels * 4);
  runKernel(device2, WGSL, settings.buffer, [volume.buffer, positionBuffer, result], outputCount);
  positionBuffer.destroy();
  return {
    header: { shape: [outputX, outputY, outputZ], channels, affine: new Float64Array(grid.affine) },
    buffer: result
  };
}

// src/orient.ts
var LETTERS = {
  R: { axis: 0, sign: 1 },
  L: { axis: 0, sign: -1 },
  A: { axis: 1, sign: 1 },
  P: { axis: 1, sign: -1 },
  S: { axis: 2, sign: 1 },
  I: { axis: 2, sign: -1 }
};
function voxelDirections(affine) {
  const taken = [false, false, false];
  return [0, 1, 2].map((axis) => {
    const direction = column(affine, axis);
    let best = -1;
    for (let row = 0; row < 3; row++) {
      if (!taken[row] && (best < 0 || Math.abs(direction[row]) > Math.abs(direction[best]))) best = row;
    }
    taken[best] = true;
    return { axis: best, sign: direction[best] < 0 ? -1 : 1 };
  });
}
function orient(device2, volume, axcodes) {
  const directions = voxelDirections(volume.header.affine);
  const outputToInput = new Float64Array(16);
  outputToInput[15] = 1;
  const shape = [0, 0, 0];
  for (let outputAxis = 0; outputAxis < 3; outputAxis++) {
    const wanted = LETTERS[axcodes[outputAxis]];
    const inputAxis = directions.findIndex((direction) => direction.axis === wanted.axis);
    const flip = directions[inputAxis].sign !== wanted.sign;
    const size = volume.header.shape[inputAxis];
    shape[outputAxis] = size;
    outputToInput[inputAxis * 4 + outputAxis] = flip ? -1 : 1;
    outputToInput[inputAxis * 4 + 3] = flip ? size - 1 : 0;
  }
  const affine = multiply(volume.header.affine, outputToInput);
  return resample(device2, volume, { shape, affine }, "nearest");
}

// src/spacing.ts
function perpendicular(axes) {
  const result = [];
  for (const axis of axes) {
    let straight = [...axis];
    for (const done of result) {
      const lean = dot(straight, done);
      straight = straight.map((value, n) => value - lean * done[n]);
    }
    const length = Math.hypot(...straight);
    result.push(straight.map((value) => value / length));
  }
  return result;
}
function roundHalfEven(value) {
  const below = Math.floor(value);
  const fraction = value - below;
  if (fraction > 0.5) return below + 1;
  if (fraction < 0.5) return below;
  return below % 2 === 0 ? below : below + 1;
}
function spacingGrid(shape, affine, pixdim) {
  const axes = [0, 1, 2].map((n) => column(affine, n));
  const origin = column(affine, 3);
  const straight = perpendicular(axes);
  const world = (voxel) => origin.map((start2, row) => start2 + axes[0][row] * voxel[0] + axes[1][row] * voxel[1] + axes[2][row] * voxel[2]);
  const onNewGrid = (voxel) => straight.map((axis, n) => dot(axis, world(voxel)) / pixdim[n]);
  const corners = [];
  for (const x of [0, shape[0] - 1]) for (const y of [0, shape[1] - 1]) for (const z2 of [0, shape[2] - 1]) corners.push([x, y, z2]);
  const landed = corners.map(onNewGrid);
  const newShape = [0, 1, 2].map((n) => {
    const values = landed.map((point) => point[n]);
    return roundHalfEven(Math.max(...values) - Math.min(...values) + 1);
  });
  const first = landed.findIndex((point) => landed.every((other) => [0, 1, 2].every((n) => other[n] - point[n] >= -1e-8)));
  const half = [0, 1, 2].map((n) => pixdim[n] * newShape[n] / 2);
  const centered = world(shape.map((size) => size / 2)).map((value, row) => value - dot([straight[0][row], straight[1][row], straight[2][row]], half));
  const start = first >= 0 ? world(corners[first]) : centered;
  const newAffine = new Float64Array(affine);
  for (let n = 0; n < 3; n++) {
    const size = voxelSize(affine, n);
    for (let row = 0; row < 3; row++) newAffine[row * 4 + n] = axes[n][row] / size * pixdim[n];
  }
  for (let row = 0; row < 3; row++) newAffine[row * 4 + 3] = start[row];
  return { shape: newShape, affine: newAffine };
}
function spacing(device2, volume, pixdim, mode) {
  return resample(device2, volume, spacingGrid(volume.header.shape, volume.header.affine, pixdim), mode);
}

// src/volume.ts
function voxelCount(header) {
  return header.shape[0] * header.shape[1] * header.shape[2];
}

// src/scaleIntensity.ts
var WGSL2 = (
  /* wgsl */
  `
struct Settings { aMin: f32, aMax: f32, bMin: f32, bMax: f32, clip: u32, count: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read_write> result: array<f32>;

// same order as MONAI so the numbers match
fn scale(value: f32) -> f32 {
  var scaled = (value - settings.aMin) / (settings.aMax - settings.aMin);
  scaled = scaled * (settings.bMax - settings.bMin) + settings.bMin;
  if (settings.clip == 1u) { scaled = clamp(scaled, settings.bMin, settings.bMax); }
  return scaled;
}

fn apply(index: u32) {
  if (index >= settings.count) { return; }
  result[index] = scale(source[index]);
}
`
);
function scaleIntensity(device2, volume, range) {
  const count = voxelCount(volume.header) * volume.header.channels;
  const settings = new DataView(new ArrayBuffer(24));
  settings.setFloat32(0, range.aMin, true);
  settings.setFloat32(4, range.aMax, true);
  settings.setFloat32(8, range.bMin, true);
  settings.setFloat32(12, range.bMax, true);
  settings.setUint32(16, range.clip ? 1 : 0, true);
  settings.setUint32(20, count, true);
  const result = createBuffer(device2, count * 4);
  runKernel(device2, WGSL2, settings.buffer, [volume.buffer, result], count);
  return { header: volume.header, buffer: result };
}

// src/reduce.ts
var CHUNK = 256;
var WGSL3 = (
  /* wgsl */
  `
struct Settings { count: u32, center: f32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read_write> chunks: array<f32>;

fn apply(chunk: u32) {
  let start = chunk * ${CHUNK}u;
  if (start >= settings.count) { return; }
  let end = min(start + ${CHUNK}u, settings.count);
  var low = source[start];
  var high = low;
  var sum = 0.0;
  var squares = 0.0;
  for (var index = start; index < end; index++) {
    let value = source[index];
    low = min(low, value);
    high = max(high, value);
    sum += value;
    let away = value - settings.center;
    squares += away * away;
  }
  chunks[chunk * 4u] = low;
  chunks[chunk * 4u + 1u] = high;
  chunks[chunk * 4u + 2u] = sum;
  chunks[chunk * 4u + 3u] = squares;
}
`
);

// src/slidingWindow.ts
var CUBE_SETTINGS = (
  /* wgsl */
  `
struct Settings {
  volumeX: u32, volumeY: u32, volumeZ: u32, channels: u32,
  cubeX: u32, cubeY: u32, cubeZ: u32, classes: u32,
  startX: u32, startY: u32, startZ: u32, unused0: u32,
  padX: u32, padY: u32, padZ: u32, unused1: u32,
}
@group(0) @binding(0) var<uniform> settings: Settings;

// where a cube voxel sits in the volume or minus one when it falls in the padding
fn volumeIndex(x: u32, y: u32, z: u32) -> i32 {
  let vx = i32(settings.startX + x) - i32(settings.padX);
  let vy = i32(settings.startY + y) - i32(settings.padY);
  let vz = i32(settings.startZ + z) - i32(settings.padZ);
  if (vx < 0 || vy < 0 || vz < 0) { return -1; }
  if (vx >= i32(settings.volumeX) || vy >= i32(settings.volumeY) || vz >= i32(settings.volumeZ)) { return -1; }
  return vx + i32(settings.volumeX) * (vy + i32(settings.volumeY) * vz);
}
`
);
var CUT = (
  /* wgsl */
  `
${CUBE_SETTINGS}
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read_write> cube: array<f32>;

fn apply(index: u32) {
  let cubeVoxels = settings.cubeX * settings.cubeY * settings.cubeZ;
  if (index >= cubeVoxels * settings.channels) { return; }
  let z = index % settings.cubeZ;
  let y = (index / settings.cubeZ) % settings.cubeY;
  let x = (index / (settings.cubeZ * settings.cubeY)) % settings.cubeX;
  let channel = index / cubeVoxels;
  let voxel = volumeIndex(x, y, z);
  if (voxel < 0) {
    cube[index] = 0.0;
  } else {
    let volumeVoxels = settings.volumeX * settings.volumeY * settings.volumeZ;
    cube[index] = source[u32(voxel) + volumeVoxels * channel];
  }
}
`
);
var ADD = (
  /* wgsl */
  `
${CUBE_SETTINGS}
@group(0) @binding(1) var<storage, read> output: array<f32>;
@group(0) @binding(2) var<storage, read_write> sums: array<f32>;
@group(0) @binding(3) var<storage, read_write> counts: array<f32>;

fn apply(index: u32) {
  let cubeVoxels = settings.cubeX * settings.cubeY * settings.cubeZ;
  if (index >= cubeVoxels) { return; }
  let z = index % settings.cubeZ;
  let y = (index / settings.cubeZ) % settings.cubeY;
  let x = index / (settings.cubeZ * settings.cubeY);
  let voxel = volumeIndex(x, y, z);
  if (voxel < 0) { return; }
  let volumeVoxels = settings.volumeX * settings.volumeY * settings.volumeZ;
  for (var c = 0u; c < settings.classes; c++) {
    sums[u32(voxel) + volumeVoxels * c] += output[index + cubeVoxels * c];
  }
  counts[u32(voxel)] += 1.0;
}
`
);
var AVERAGE = (
  /* wgsl */
  `
struct Settings { voxelCount: u32, classes: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read_write> sums: array<f32>;
@group(0) @binding(2) var<storage, read> counts: array<f32>;

fn apply(index: u32) {
  if (index >= settings.voxelCount * settings.classes) { return; }
  sums[index] = sums[index] / counts[index % settings.voxelCount];
}
`
);
function cubeStarts(length, cubeLength, step) {
  const starts = [];
  for (let start = 0; ; start += step) {
    starts.push(Math.min(start, length - cubeLength));
    if (start + cubeLength >= length) return starts;
  }
}
async function slidingWindow(device2, volume, session2, cubeSize, overlap) {
  const shape = volume.header.shape;
  const channels = volume.header.channels;
  const paddedShape = shape.map((size, axis) => Math.max(size, cubeSize[axis]));
  const padBefore = shape.map((size, axis) => Math.floor(Math.max(cubeSize[axis] - size, 0) / 2));
  const steps = cubeSize.map((size) => Math.max(Math.trunc(size * (1 - overlap)), 1));
  const starts = paddedShape.map((size, axis) => cubeStarts(size, cubeSize[axis], steps[axis]));
  const cubeVoxels = cubeSize[0] * cubeSize[1] * cubeSize[2];
  const volumeVoxels = voxelCount(volume.header);
  const cube = createBuffer(device2, cubeVoxels * channels * 4);
  let sums;
  let counts;
  let classes = 0;
  const settingsFor = (startX, startY, startZ) => new Uint32Array([
    shape[0],
    shape[1],
    shape[2],
    channels,
    cubeSize[0],
    cubeSize[1],
    cubeSize[2],
    classes,
    startX,
    startY,
    startZ,
    0,
    padBefore[0],
    padBefore[1],
    padBefore[2],
    0
  ]).buffer;
  for (const startX of starts[0]) {
    for (const startY of starts[1]) {
      for (const startZ of starts[2]) {
        runKernel(device2, CUT, settingsFor(startX, startY, startZ), [volume.buffer, cube], cubeVoxels * channels);
        const input = Ie.fromGpuBuffer(cube, {
          dataType: "float32",
          dims: [1, channels, cubeSize[0], cubeSize[1], cubeSize[2]]
        });
        const outputs = await session2.run({ [session2.inputNames[0]]: input });
        const output = outputs[session2.outputNames[0]];
        if (!sums || !counts) {
          classes = output.dims[1];
          sums = createBuffer(device2, volumeVoxels * classes * 4);
          counts = createBuffer(device2, volumeVoxels * 4);
        }
        runKernel(device2, ADD, settingsFor(startX, startY, startZ), [output.gpuBuffer, sums, counts], cubeVoxels);
        output.dispose();
      }
    }
  }
  runKernel(device2, AVERAGE, new Uint32Array([volumeVoxels, classes]).buffer, [sums, counts], volumeVoxels * classes);
  cube.destroy();
  counts.destroy();
  return { header: { ...volume.header, channels: classes }, buffer: sums };
}

// src/softmax.ts
var WGSL4 = (
  /* wgsl */
  `
struct Settings { voxelCount: u32, classes: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read_write> result: array<f32>;

fn score(voxel: u32, c: u32) -> f32 {
  return source[voxel + settings.voxelCount * c];
}

fn apply(voxel: u32) {
  if (voxel >= settings.voxelCount) { return; }
  // subtract the largest score first like PyTorch so exp never overflows
  var largest = score(voxel, 0u);
  for (var c = 1u; c < settings.classes; c++) { largest = max(largest, score(voxel, c)); }
  var total = 0.0;
  for (var c = 0u; c < settings.classes; c++) { total += exp(score(voxel, c) - largest); }
  for (var c = 0u; c < settings.classes; c++) {
    result[voxel + settings.voxelCount * c] = exp(score(voxel, c) - largest) / total;
  }
}
`
);
function softmax(device2, volume) {
  const voxels = voxelCount(volume.header);
  const classes = volume.header.channels;
  const result = createBuffer(device2, voxels * classes * 4);
  runKernel(device2, WGSL4, new Uint32Array([voxels, classes]).buffer, [volume.buffer, result], voxels);
  return { header: volume.header, buffer: result };
}

// src/argmax.ts
var WGSL5 = (
  /* wgsl */
  `
struct Settings { voxelCount: u32, classes: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read_write> result: array<f32>;

fn apply(voxel: u32) {
  if (voxel >= settings.voxelCount) { return; }
  // a tie goes to the lower class like PyTorch
  var bestClass = 0u;
  var bestValue = source[voxel];
  for (var c = 1u; c < settings.classes; c++) {
    let value = source[voxel + settings.voxelCount * c];
    if (value > bestValue) {
      bestValue = value;
      bestClass = c;
    }
  }
  result[voxel] = f32(bestClass);
}
`
);
function argmax(device2, volume) {
  const voxels = voxelCount(volume.header);
  const result = createBuffer(device2, voxels * 4);
  runKernel(device2, WGSL5, new Uint32Array([voxels, volume.header.channels]).buffer, [volume.buffer, result], voxels);
  return { header: { ...volume.header, channels: 1 }, buffer: result };
}

// src/engine/onnxModel.ts
var text = new TextDecoder();

// src/nifti.ts
var nifti = __toESM(require_nifti(), 1);
var TYPES = {
  2: Uint8Array,
  4: Int16Array,
  8: Int32Array,
  16: Float32Array,
  64: Float64Array,
  256: Int8Array,
  512: Uint16Array,
  768: Uint32Array
};
function isGzip(bytes) {
  const start = new Uint8Array(bytes, 0, 2);
  return start[0] === 31 && start[1] === 139;
}
async function gunzip(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Response(stream).arrayBuffer();
}
async function loadNifti(file) {
  const bytes = isGzip(file) ? await gunzip(file) : file;
  if (!nifti.isNIFTI(bytes)) throw new Error("not a NIfTI file");
  const header = nifti.readHeader(bytes);
  if (!header) throw new Error("could not read the NIfTI header");
  if (header.sform_code < 1) throw new Error("only NIfTI files with an sform are supported for now");
  if (!header.littleEndian) throw new Error("big endian NIfTI files are not supported");
  if (header.dims[0] > 3 && header.dims[4] > 1) throw new Error("only 3D volumes are supported");
  const Type = TYPES[header.datatypeCode];
  if (!Type) throw new Error(`NIfTI datatype ${header.datatypeCode} is not supported`);
  const image = nifti.readImage(header, bytes);
  const data = Type === Float32Array ? new Float32Array(image) : new Float32Array(new Type(image));
  const slope = header.scl_slope;
  const intercept = Number.isFinite(header.scl_inter) ? header.scl_inter : 0;
  if (Number.isFinite(slope) && slope !== 0 && (slope !== 1 || intercept !== 0)) {
    for (let n = 0; n < data.length; n++) data[n] = data[n] * slope + intercept;
  }
  const affine = new Float64Array(16);
  for (let row = 0; row < 3; row++) {
    for (let column2 = 0; column2 < 4; column2++) affine[row * 4 + column2] = header.affine[row][column2];
  }
  affine[15] = 1;
  const shape = [header.dims[1], header.dims[2], header.dims[3]];
  return { header: { shape, channels: 1, affine }, data };
}

// src/segment.ts
K.wasm.wasmPaths ??= "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/";

// examples/byhand/main.ts
var picker = document.getElementById("scan");
var status = document.getElementById("status");
K.wasm.wasmPaths = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/";
var session = await Pc.create("../../models/spleen_ct/model.onnx", {
  executionProviders: ["webgpu"],
  preferredOutputLocation: "gpu-buffer"
});
var device = await K.webgpu.device;
status.textContent = "pick a scan";
picker.onchange = async () => {
  status.textContent = "segmenting";
  const started = performance.now();
  const scan = await loadNifti(await picker.files[0].arrayBuffer());
  let volume = upload(device, scan);
  function next(newer) {
    volume.buffer.destroy();
    volume = newer;
  }
  next(orient(device, volume, "RAS"));
  next(spacing(device, volume, [1.5, 1.5, 2], "bilinear"));
  next(scaleIntensity(device, volume, { aMin: -57, aMax: 164, bMin: 0, bMax: 1, clip: true }));
  next(await slidingWindow(device, volume, session, [96, 96, 96], 0.5));
  next(softmax(device, volume));
  next(resample(device, volume, scan.header, "bilinear"));
  next(argmax(device, volume));
  const mask = await readback(device, volume);
  volume.buffer.destroy();
  const affine = mask.header.affine;
  const spleenVoxels = mask.data.filter((label) => label === 1).length;
  const milliliters = spleenVoxels * voxelSize(affine, 0) * voxelSize(affine, 1) * voxelSize(affine, 2) / 1e3;
  const seconds = (performance.now() - started) / 1e3;
  status.textContent = `spleen is ${milliliters.toFixed(1)} mL and took ${seconds.toFixed(1)} s`;
};
/*! Bundled license information:

onnxruntime-web/dist/ort.webgpu.bundle.min.mjs:
  (*!
   * ONNX Runtime Web v1.31.1
   * Copyright (c) Microsoft Corporation. All rights reserved.
   * Licensed under the MIT License.
   *)
*/
