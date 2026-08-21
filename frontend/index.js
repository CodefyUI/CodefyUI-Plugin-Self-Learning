(function(){"use strict";try{if(typeof document<"u"){var a=document.createElement("style");a.appendChild(document.createTextNode(".sl-root{--sl-gap: 12px;display:flex;flex-direction:column;gap:var(--sl-gap);padding:14px;font-family:var(--font-sans, system-ui, sans-serif);font-size:13px;line-height:1.6;color:var(--text-primary, #e6e6e6);background:var(--surface-panel, #1e1e22);border:1px solid var(--border-base, #3a3a40);border-radius:10px;width:340px;max-height:70vh;overflow-y:auto;box-shadow:0 8px 28px #00000059}.sl-header{display:flex;align-items:baseline;justify-content:space-between;gap:8px}.sl-title{font-size:14px;font-weight:600;margin:0}.sl-subtitle{margin:0;font-size:12px;color:var(--text-secondary, #a0a0a8)}.sl-close{background:none;border:none;cursor:pointer;padding:2px 6px;color:var(--text-secondary, #a0a0a8);font-size:15px;line-height:1;border-radius:4px}.sl-close:hover{background:var(--surface-hover, #2a2a30);color:var(--text-primary, #e6e6e6)}.sl-facts{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;margin:0}.sl-facts dt{color:var(--text-secondary, #a0a0a8);white-space:nowrap}.sl-facts dd{margin:0;font-variant-numeric:tabular-nums}.sl-note{margin:0;padding:8px 10px;border-radius:6px;font-size:12px;border-left:3px solid var(--border-base, #3a3a40);background:var(--surface-sunken, #17171a)}.sl-note[data-tone=warn]{border-left-color:var(--status-warning, #d8a13a)}.sl-note[data-tone=ok]{border-left-color:var(--status-success, #4a9d5f)}.sl-replay{display:flex;flex-direction:column;gap:8px}.sl-primary{padding:7px 12px;border-radius:6px;cursor:pointer;font-size:13px;font-weight:600;font-family:inherit;color:var(--text-on-accent, #0d0d0f);background:var(--accent-primary, #4ea8de);border:1px solid var(--accent-primary, #4ea8de)}.sl-primary:hover:not(:disabled){filter:brightness(1.08)}.sl-primary:disabled{opacity:.55;cursor:progress}.sl-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}.sl-step{display:grid;grid-template-columns:20px 1fr auto;align-items:baseline;gap:8px;padding:5px 8px;border-radius:5px;font-size:12px;background:var(--surface-sunken, #17171a);border-left:3px solid transparent}.sl-step[data-state=applying],.sl-step[data-state=checking]{border-left-color:var(--accent-primary, #4ea8de)}.sl-step[data-state=ok]{border-left-color:var(--status-success, #4a9d5f)}.sl-step[data-state=failed]{border-left-color:var(--status-error, #d05353)}.sl-step-index{color:var(--text-secondary, #a0a0a8);font-variant-numeric:tabular-nums}.sl-step-title{min-width:0}.sl-step-badge{margin-left:6px;padding:1px 5px;border-radius:3px;font-style:normal;font-size:10.5px;color:var(--text-secondary, #a0a0a8);border:1px solid var(--border-base, #3a3a40)}.sl-step-state{color:var(--text-secondary, #a0a0a8);white-space:nowrap}.sl-step[data-state=ok] .sl-step-state{color:var(--status-success, #4a9d5f)}.sl-step[data-state=failed] .sl-step-state{color:var(--status-error, #d05353)}.sl-shot{color:var(--accent-primary, #4ea8de);text-decoration:none}.sl-shot:hover{text-decoration:underline}")),document.head.appendChild(a)}}catch(e){console.error("vite-plugin-css-injected-by-js",e)}})();
var my = Object.defineProperty;
var gy = (u, c, s) => c in u ? my(u, c, { enumerable: !0, configurable: !0, writable: !0, value: s }) : u[c] = s;
var ku = (u, c, s) => gy(u, typeof c != "symbol" ? c + "" : c, s);
function yy(u) {
  return u && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default") ? u.default : u;
}
var Sf = { exports: {} }, xn = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Kd;
function py() {
  if (Kd) return xn;
  Kd = 1;
  var u = Symbol.for("react.transitional.element"), c = Symbol.for("react.fragment");
  function s(f, r, d) {
    var m = null;
    if (d !== void 0 && (m = "" + d), r.key !== void 0 && (m = "" + r.key), "key" in r) {
      d = {};
      for (var y in r)
        y !== "key" && (d[y] = r[y]);
    } else d = r;
    return r = d.ref, {
      $$typeof: u,
      type: f,
      key: m,
      ref: r !== void 0 ? r : null,
      props: d
    };
  }
  return xn.Fragment = c, xn.jsx = s, xn.jsxs = s, xn;
}
var Jd;
function vy() {
  return Jd || (Jd = 1, Sf.exports = py()), Sf.exports;
}
var ft = vy(), bf = { exports: {} }, J = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kd;
function Sy() {
  if (kd) return J;
  kd = 1;
  var u = Symbol.for("react.transitional.element"), c = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), f = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), d = Symbol.for("react.consumer"), m = Symbol.for("react.context"), y = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), D = Symbol.for("react.lazy"), M = Symbol.for("react.activity"), O = Symbol.iterator;
  function H(b) {
    return b === null || typeof b != "object" ? null : (b = O && b[O] || b["@@iterator"], typeof b == "function" ? b : null);
  }
  var q = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, X = Object.assign, N = {};
  function P(b, w, $) {
    this.props = b, this.context = w, this.refs = N, this.updater = $ || q;
  }
  P.prototype.isReactComponent = {}, P.prototype.setState = function(b, w) {
    if (typeof b != "object" && typeof b != "function" && b != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, b, w, "setState");
  }, P.prototype.forceUpdate = function(b) {
    this.updater.enqueueForceUpdate(this, b, "forceUpdate");
  };
  function k() {
  }
  k.prototype = P.prototype;
  function V(b, w, $) {
    this.props = b, this.context = w, this.refs = N, this.updater = $ || q;
  }
  var tt = V.prototype = new k();
  tt.constructor = V, X(tt, P.prototype), tt.isPureReactComponent = !0;
  var dt = Array.isArray;
  function ct() {
  }
  var L = { H: null, A: null, T: null, S: null }, ht = Object.prototype.hasOwnProperty;
  function _t(b, w, $) {
    var G = $.ref;
    return {
      $$typeof: u,
      type: b,
      key: w,
      ref: G !== void 0 ? G : null,
      props: $
    };
  }
  function Bt(b, w) {
    return _t(b.type, w, b.props);
  }
  function Ft(b) {
    return typeof b == "object" && b !== null && b.$$typeof === u;
  }
  function wt(b) {
    var w = { "=": "=0", ":": "=2" };
    return "$" + b.replace(/[=:]/g, function($) {
      return w[$];
    });
  }
  var Lt = /\/+/g;
  function Pt(b, w) {
    return typeof b == "object" && b !== null && b.key != null ? wt("" + b.key) : w.toString(36);
  }
  function te(b) {
    switch (b.status) {
      case "fulfilled":
        return b.value;
      case "rejected":
        throw b.reason;
      default:
        switch (typeof b.status == "string" ? b.then(ct, ct) : (b.status = "pending", b.then(
          function(w) {
            b.status === "pending" && (b.status = "fulfilled", b.value = w);
          },
          function(w) {
            b.status === "pending" && (b.status = "rejected", b.reason = w);
          }
        )), b.status) {
          case "fulfilled":
            return b.value;
          case "rejected":
            throw b.reason;
        }
    }
    throw b;
  }
  function x(b, w, $, G, F) {
    var et = typeof b;
    (et === "undefined" || et === "boolean") && (b = null);
    var mt = !1;
    if (b === null) mt = !0;
    else
      switch (et) {
        case "bigint":
        case "string":
        case "number":
          mt = !0;
          break;
        case "object":
          switch (b.$$typeof) {
            case u:
            case c:
              mt = !0;
              break;
            case D:
              return mt = b._init, x(
                mt(b._payload),
                w,
                $,
                G,
                F
              );
          }
      }
    if (mt)
      return F = F(b), mt = G === "" ? "." + Pt(b, 0) : G, dt(F) ? ($ = "", mt != null && ($ = mt.replace(Lt, "$&/") + "/"), x(F, w, $, "", function(Ha) {
        return Ha;
      })) : F != null && (Ft(F) && (F = Bt(
        F,
        $ + (F.key == null || b && b.key === F.key ? "" : ("" + F.key).replace(
          Lt,
          "$&/"
        ) + "/") + mt
      )), w.push(F)), 1;
    mt = 0;
    var Wt = G === "" ? "." : G + ":";
    if (dt(b))
      for (var Rt = 0; Rt < b.length; Rt++)
        G = b[Rt], et = Wt + Pt(G, Rt), mt += x(
          G,
          w,
          $,
          et,
          F
        );
    else if (Rt = H(b), typeof Rt == "function")
      for (b = Rt.call(b), Rt = 0; !(G = b.next()).done; )
        G = G.value, et = Wt + Pt(G, Rt++), mt += x(
          G,
          w,
          $,
          et,
          F
        );
    else if (et === "object") {
      if (typeof b.then == "function")
        return x(
          te(b),
          w,
          $,
          G,
          F
        );
      throw w = String(b), Error(
        "Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(b).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return mt;
  }
  function j(b, w, $) {
    if (b == null) return b;
    var G = [], F = 0;
    return x(b, G, "", "", function(et) {
      return w.call($, et, F++);
    }), G;
  }
  function K(b) {
    if (b._status === -1) {
      var w = b._result;
      w = w(), w.then(
        function($) {
          (b._status === 0 || b._status === -1) && (b._status = 1, b._result = $);
        },
        function($) {
          (b._status === 0 || b._status === -1) && (b._status = 2, b._result = $);
        }
      ), b._status === -1 && (b._status = 0, b._result = w);
    }
    if (b._status === 1) return b._result.default;
    throw b._result;
  }
  var pt = typeof reportError == "function" ? reportError : function(b) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var w = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof b == "object" && b !== null && typeof b.message == "string" ? String(b.message) : String(b),
        error: b
      });
      if (!window.dispatchEvent(w)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", b);
      return;
    }
    console.error(b);
  }, Tt = {
    map: j,
    forEach: function(b, w, $) {
      j(
        b,
        function() {
          w.apply(this, arguments);
        },
        $
      );
    },
    count: function(b) {
      var w = 0;
      return j(b, function() {
        w++;
      }), w;
    },
    toArray: function(b) {
      return j(b, function(w) {
        return w;
      }) || [];
    },
    only: function(b) {
      if (!Ft(b))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return b;
    }
  };
  return J.Activity = M, J.Children = Tt, J.Component = P, J.Fragment = s, J.Profiler = r, J.PureComponent = V, J.StrictMode = f, J.Suspense = p, J.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = L, J.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(b) {
      return L.H.useMemoCache(b);
    }
  }, J.cache = function(b) {
    return function() {
      return b.apply(null, arguments);
    };
  }, J.cacheSignal = function() {
    return null;
  }, J.cloneElement = function(b, w, $) {
    if (b == null)
      throw Error(
        "The argument must be a React element, but you passed " + b + "."
      );
    var G = X({}, b.props), F = b.key;
    if (w != null)
      for (et in w.key !== void 0 && (F = "" + w.key), w)
        !ht.call(w, et) || et === "key" || et === "__self" || et === "__source" || et === "ref" && w.ref === void 0 || (G[et] = w[et]);
    var et = arguments.length - 2;
    if (et === 1) G.children = $;
    else if (1 < et) {
      for (var mt = Array(et), Wt = 0; Wt < et; Wt++)
        mt[Wt] = arguments[Wt + 2];
      G.children = mt;
    }
    return _t(b.type, F, G);
  }, J.createContext = function(b) {
    return b = {
      $$typeof: m,
      _currentValue: b,
      _currentValue2: b,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, b.Provider = b, b.Consumer = {
      $$typeof: d,
      _context: b
    }, b;
  }, J.createElement = function(b, w, $) {
    var G, F = {}, et = null;
    if (w != null)
      for (G in w.key !== void 0 && (et = "" + w.key), w)
        ht.call(w, G) && G !== "key" && G !== "__self" && G !== "__source" && (F[G] = w[G]);
    var mt = arguments.length - 2;
    if (mt === 1) F.children = $;
    else if (1 < mt) {
      for (var Wt = Array(mt), Rt = 0; Rt < mt; Rt++)
        Wt[Rt] = arguments[Rt + 2];
      F.children = Wt;
    }
    if (b && b.defaultProps)
      for (G in mt = b.defaultProps, mt)
        F[G] === void 0 && (F[G] = mt[G]);
    return _t(b, et, F);
  }, J.createRef = function() {
    return { current: null };
  }, J.forwardRef = function(b) {
    return { $$typeof: y, render: b };
  }, J.isValidElement = Ft, J.lazy = function(b) {
    return {
      $$typeof: D,
      _payload: { _status: -1, _result: b },
      _init: K
    };
  }, J.memo = function(b, w) {
    return {
      $$typeof: v,
      type: b,
      compare: w === void 0 ? null : w
    };
  }, J.startTransition = function(b) {
    var w = L.T, $ = {};
    L.T = $;
    try {
      var G = b(), F = L.S;
      F !== null && F($, G), typeof G == "object" && G !== null && typeof G.then == "function" && G.then(ct, pt);
    } catch (et) {
      pt(et);
    } finally {
      w !== null && $.types !== null && (w.types = $.types), L.T = w;
    }
  }, J.unstable_useCacheRefresh = function() {
    return L.H.useCacheRefresh();
  }, J.use = function(b) {
    return L.H.use(b);
  }, J.useActionState = function(b, w, $) {
    return L.H.useActionState(b, w, $);
  }, J.useCallback = function(b, w) {
    return L.H.useCallback(b, w);
  }, J.useContext = function(b) {
    return L.H.useContext(b);
  }, J.useDebugValue = function() {
  }, J.useDeferredValue = function(b, w) {
    return L.H.useDeferredValue(b, w);
  }, J.useEffect = function(b, w) {
    return L.H.useEffect(b, w);
  }, J.useEffectEvent = function(b) {
    return L.H.useEffectEvent(b);
  }, J.useId = function() {
    return L.H.useId();
  }, J.useImperativeHandle = function(b, w, $) {
    return L.H.useImperativeHandle(b, w, $);
  }, J.useInsertionEffect = function(b, w) {
    return L.H.useInsertionEffect(b, w);
  }, J.useLayoutEffect = function(b, w) {
    return L.H.useLayoutEffect(b, w);
  }, J.useMemo = function(b, w) {
    return L.H.useMemo(b, w);
  }, J.useOptimistic = function(b, w) {
    return L.H.useOptimistic(b, w);
  }, J.useReducer = function(b, w, $) {
    return L.H.useReducer(b, w, $);
  }, J.useRef = function(b) {
    return L.H.useRef(b);
  }, J.useState = function(b) {
    return L.H.useState(b);
  }, J.useSyncExternalStore = function(b, w, $) {
    return L.H.useSyncExternalStore(
      b,
      w,
      $
    );
  }, J.useTransition = function() {
    return L.H.useTransition();
  }, J.version = "19.2.8", J;
}
var Fd;
function $f() {
  return Fd || (Fd = 1, bf.exports = Sy()), bf.exports;
}
var by = $f();
const Jt = /* @__PURE__ */ yy(by);
var Ef = { exports: {} }, Rn = {}, Tf = { exports: {} }, zf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wd;
function Ey() {
  return Wd || (Wd = 1, (function(u) {
    function c(x, j) {
      var K = x.length;
      x.push(j);
      t: for (; 0 < K; ) {
        var pt = K - 1 >>> 1, Tt = x[pt];
        if (0 < r(Tt, j))
          x[pt] = j, x[K] = Tt, K = pt;
        else break t;
      }
    }
    function s(x) {
      return x.length === 0 ? null : x[0];
    }
    function f(x) {
      if (x.length === 0) return null;
      var j = x[0], K = x.pop();
      if (K !== j) {
        x[0] = K;
        t: for (var pt = 0, Tt = x.length, b = Tt >>> 1; pt < b; ) {
          var w = 2 * (pt + 1) - 1, $ = x[w], G = w + 1, F = x[G];
          if (0 > r($, K))
            G < Tt && 0 > r(F, $) ? (x[pt] = F, x[G] = K, pt = G) : (x[pt] = $, x[w] = K, pt = w);
          else if (G < Tt && 0 > r(F, K))
            x[pt] = F, x[G] = K, pt = G;
          else break t;
        }
      }
      return j;
    }
    function r(x, j) {
      var K = x.sortIndex - j.sortIndex;
      return K !== 0 ? K : x.id - j.id;
    }
    if (u.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      u.unstable_now = function() {
        return d.now();
      };
    } else {
      var m = Date, y = m.now();
      u.unstable_now = function() {
        return m.now() - y;
      };
    }
    var p = [], v = [], D = 1, M = null, O = 3, H = !1, q = !1, X = !1, N = !1, P = typeof setTimeout == "function" ? setTimeout : null, k = typeof clearTimeout == "function" ? clearTimeout : null, V = typeof setImmediate < "u" ? setImmediate : null;
    function tt(x) {
      for (var j = s(v); j !== null; ) {
        if (j.callback === null) f(v);
        else if (j.startTime <= x)
          f(v), j.sortIndex = j.expirationTime, c(p, j);
        else break;
        j = s(v);
      }
    }
    function dt(x) {
      if (X = !1, tt(x), !q)
        if (s(p) !== null)
          q = !0, ct || (ct = !0, wt());
        else {
          var j = s(v);
          j !== null && te(dt, j.startTime - x);
        }
    }
    var ct = !1, L = -1, ht = 5, _t = -1;
    function Bt() {
      return N ? !0 : !(u.unstable_now() - _t < ht);
    }
    function Ft() {
      if (N = !1, ct) {
        var x = u.unstable_now();
        _t = x;
        var j = !0;
        try {
          t: {
            q = !1, X && (X = !1, k(L), L = -1), H = !0;
            var K = O;
            try {
              e: {
                for (tt(x), M = s(p); M !== null && !(M.expirationTime > x && Bt()); ) {
                  var pt = M.callback;
                  if (typeof pt == "function") {
                    M.callback = null, O = M.priorityLevel;
                    var Tt = pt(
                      M.expirationTime <= x
                    );
                    if (x = u.unstable_now(), typeof Tt == "function") {
                      M.callback = Tt, tt(x), j = !0;
                      break e;
                    }
                    M === s(p) && f(p), tt(x);
                  } else f(p);
                  M = s(p);
                }
                if (M !== null) j = !0;
                else {
                  var b = s(v);
                  b !== null && te(
                    dt,
                    b.startTime - x
                  ), j = !1;
                }
              }
              break t;
            } finally {
              M = null, O = K, H = !1;
            }
            j = void 0;
          }
        } finally {
          j ? wt() : ct = !1;
        }
      }
    }
    var wt;
    if (typeof V == "function")
      wt = function() {
        V(Ft);
      };
    else if (typeof MessageChannel < "u") {
      var Lt = new MessageChannel(), Pt = Lt.port2;
      Lt.port1.onmessage = Ft, wt = function() {
        Pt.postMessage(null);
      };
    } else
      wt = function() {
        P(Ft, 0);
      };
    function te(x, j) {
      L = P(function() {
        x(u.unstable_now());
      }, j);
    }
    u.unstable_IdlePriority = 5, u.unstable_ImmediatePriority = 1, u.unstable_LowPriority = 4, u.unstable_NormalPriority = 3, u.unstable_Profiling = null, u.unstable_UserBlockingPriority = 2, u.unstable_cancelCallback = function(x) {
      x.callback = null;
    }, u.unstable_forceFrameRate = function(x) {
      0 > x || 125 < x ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ht = 0 < x ? Math.floor(1e3 / x) : 5;
    }, u.unstable_getCurrentPriorityLevel = function() {
      return O;
    }, u.unstable_next = function(x) {
      switch (O) {
        case 1:
        case 2:
        case 3:
          var j = 3;
          break;
        default:
          j = O;
      }
      var K = O;
      O = j;
      try {
        return x();
      } finally {
        O = K;
      }
    }, u.unstable_requestPaint = function() {
      N = !0;
    }, u.unstable_runWithPriority = function(x, j) {
      switch (x) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          x = 3;
      }
      var K = O;
      O = x;
      try {
        return j();
      } finally {
        O = K;
      }
    }, u.unstable_scheduleCallback = function(x, j, K) {
      var pt = u.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? pt + K : pt) : K = pt, x) {
        case 1:
          var Tt = -1;
          break;
        case 2:
          Tt = 250;
          break;
        case 5:
          Tt = 1073741823;
          break;
        case 4:
          Tt = 1e4;
          break;
        default:
          Tt = 5e3;
      }
      return Tt = K + Tt, x = {
        id: D++,
        callback: j,
        priorityLevel: x,
        startTime: K,
        expirationTime: Tt,
        sortIndex: -1
      }, K > pt ? (x.sortIndex = K, c(v, x), s(p) === null && x === s(v) && (X ? (k(L), L = -1) : X = !0, te(dt, K - pt))) : (x.sortIndex = Tt, c(p, x), q || H || (q = !0, ct || (ct = !0, wt()))), x;
    }, u.unstable_shouldYield = Bt, u.unstable_wrapCallback = function(x) {
      var j = O;
      return function() {
        var K = O;
        O = j;
        try {
          return x.apply(this, arguments);
        } finally {
          O = K;
        }
      };
    };
  })(zf)), zf;
}
var Id;
function Ty() {
  return Id || (Id = 1, Tf.exports = Ey()), Tf.exports;
}
var _f = { exports: {} }, kt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Pd;
function zy() {
  if (Pd) return kt;
  Pd = 1;
  var u = $f();
  function c(p) {
    var v = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var D = 2; D < arguments.length; D++)
        v += "&args[]=" + encodeURIComponent(arguments[D]);
    }
    return "Minified React error #" + p + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var f = {
    d: {
      f: s,
      r: function() {
        throw Error(c(522));
      },
      D: s,
      C: s,
      L: s,
      m: s,
      X: s,
      S: s,
      M: s
    },
    p: 0,
    findDOMNode: null
  }, r = Symbol.for("react.portal");
  function d(p, v, D) {
    var M = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: r,
      key: M == null ? null : "" + M,
      children: p,
      containerInfo: v,
      implementation: D
    };
  }
  var m = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(p, v) {
    if (p === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return kt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, kt.createPortal = function(p, v) {
    var D = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(c(299));
    return d(p, v, null, D);
  }, kt.flushSync = function(p) {
    var v = m.T, D = f.p;
    try {
      if (m.T = null, f.p = 2, p) return p();
    } finally {
      m.T = v, f.p = D, f.d.f();
    }
  }, kt.preconnect = function(p, v) {
    typeof p == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, f.d.C(p, v));
  }, kt.prefetchDNS = function(p) {
    typeof p == "string" && f.d.D(p);
  }, kt.preinit = function(p, v) {
    if (typeof p == "string" && v && typeof v.as == "string") {
      var D = v.as, M = y(D, v.crossOrigin), O = typeof v.integrity == "string" ? v.integrity : void 0, H = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      D === "style" ? f.d.S(
        p,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: M,
          integrity: O,
          fetchPriority: H
        }
      ) : D === "script" && f.d.X(p, {
        crossOrigin: M,
        integrity: O,
        fetchPriority: H,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, kt.preinitModule = function(p, v) {
    if (typeof p == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var D = y(
            v.as,
            v.crossOrigin
          );
          f.d.M(p, {
            crossOrigin: D,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0
          });
        }
      } else v == null && f.d.M(p);
  }, kt.preload = function(p, v) {
    if (typeof p == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var D = v.as, M = y(D, v.crossOrigin);
      f.d.L(p, D, {
        crossOrigin: M,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, kt.preloadModule = function(p, v) {
    if (typeof p == "string")
      if (v) {
        var D = y(v.as, v.crossOrigin);
        f.d.m(p, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: D,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0
        });
      } else f.d.m(p);
  }, kt.requestFormReset = function(p) {
    f.d.r(p);
  }, kt.unstable_batchedUpdates = function(p, v) {
    return p(v);
  }, kt.useFormState = function(p, v, D) {
    return m.H.useFormState(p, v, D);
  }, kt.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, kt.version = "19.2.8", kt;
}
var th;
function _y() {
  if (th) return _f.exports;
  th = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (c) {
        console.error(c);
      }
  }
  return u(), _f.exports = zy(), _f.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var eh;
function Ay() {
  if (eh) return Rn;
  eh = 1;
  var u = Ty(), c = $f(), s = _y();
  function f(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function d(t) {
    var e = t, l = t;
    if (t.alternate) for (; e.return; ) e = e.return;
    else {
      t = e;
      do
        e = t, (e.flags & 4098) !== 0 && (l = e.return), t = e.return;
      while (t);
    }
    return e.tag === 3 ? l : null;
  }
  function m(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function y(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function p(t) {
    if (d(t) !== t)
      throw Error(f(188));
  }
  function v(t) {
    var e = t.alternate;
    if (!e) {
      if (e = d(t), e === null) throw Error(f(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i; ) {
          if (i === l) return p(n), t;
          if (i === a) return p(n), e;
          i = i.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== a.return) l = n, a = i;
      else {
        for (var o = !1, h = n.child; h; ) {
          if (h === l) {
            o = !0, l = n, a = i;
            break;
          }
          if (h === a) {
            o = !0, a = n, l = i;
            break;
          }
          h = h.sibling;
        }
        if (!o) {
          for (h = i.child; h; ) {
            if (h === l) {
              o = !0, l = i, a = n;
              break;
            }
            if (h === a) {
              o = !0, a = i, l = n;
              break;
            }
            h = h.sibling;
          }
          if (!o) throw Error(f(189));
        }
      }
      if (l.alternate !== a) throw Error(f(190));
    }
    if (l.tag !== 3) throw Error(f(188));
    return l.stateNode.current === l ? t : e;
  }
  function D(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = D(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  var M = Object.assign, O = Symbol.for("react.element"), H = Symbol.for("react.transitional.element"), q = Symbol.for("react.portal"), X = Symbol.for("react.fragment"), N = Symbol.for("react.strict_mode"), P = Symbol.for("react.profiler"), k = Symbol.for("react.consumer"), V = Symbol.for("react.context"), tt = Symbol.for("react.forward_ref"), dt = Symbol.for("react.suspense"), ct = Symbol.for("react.suspense_list"), L = Symbol.for("react.memo"), ht = Symbol.for("react.lazy"), _t = Symbol.for("react.activity"), Bt = Symbol.for("react.memo_cache_sentinel"), Ft = Symbol.iterator;
  function wt(t) {
    return t === null || typeof t != "object" ? null : (t = Ft && t[Ft] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Lt = Symbol.for("react.client.reference");
  function Pt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Lt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case X:
        return "Fragment";
      case P:
        return "Profiler";
      case N:
        return "StrictMode";
      case dt:
        return "Suspense";
      case ct:
        return "SuspenseList";
      case _t:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case q:
          return "Portal";
        case V:
          return t.displayName || "Context";
        case k:
          return (t._context.displayName || "Context") + ".Consumer";
        case tt:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case L:
          return e = t.displayName || null, e !== null ? e : Pt(t.type) || "Memo";
        case ht:
          e = t._payload, t = t._init;
          try {
            return Pt(t(e));
          } catch {
          }
      }
    return null;
  }
  var te = Array.isArray, x = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, K = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, pt = [], Tt = -1;
  function b(t) {
    return { current: t };
  }
  function w(t) {
    0 > Tt || (t.current = pt[Tt], pt[Tt] = null, Tt--);
  }
  function $(t, e) {
    Tt++, pt[Tt] = t.current, t.current = e;
  }
  var G = b(null), F = b(null), et = b(null), mt = b(null);
  function Wt(t, e) {
    switch ($(et, e), $(F, t), $(G, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? yd(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = yd(e), t = pd(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    w(G), $(G, t);
  }
  function Rt() {
    w(G), w(F), w(et);
  }
  function Ha(t) {
    t.memoizedState !== null && $(mt, t);
    var e = G.current, l = pd(e, t.type);
    e !== l && ($(F, t), $(G, l));
  }
  function Dn(t) {
    F.current === t && (w(G), w(F)), mt.current === t && (w(mt), An._currentValue = K);
  }
  var ti, Vf;
  function xl(t) {
    if (ti === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ti = e && e[1] || "", Vf = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ti + t + Vf;
  }
  var ei = !1;
  function li(t, e) {
    if (!t || ei) return "";
    ei = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var C = function() {
                throw Error();
              };
              if (Object.defineProperty(C.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(C, []);
                } catch (A) {
                  var _ = A;
                }
                Reflect.construct(t, [], C);
              } else {
                try {
                  C.call();
                } catch (A) {
                  _ = A;
                }
                t.call(C.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (A) {
                _ = A;
              }
              (C = t()) && typeof C.catch == "function" && C.catch(function() {
              });
            }
          } catch (A) {
            if (A && _ && typeof A.stack == "string")
              return [A.stack, _.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = a.DetermineComponentFrameRoot(), o = i[0], h = i[1];
      if (o && h) {
        var g = o.split(`
`), z = h.split(`
`);
        for (n = a = 0; a < g.length && !g[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < z.length && !z[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === g.length || n === z.length)
          for (a = g.length - 1, n = z.length - 1; 1 <= a && 0 <= n && g[a] !== z[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (g[a] !== z[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || g[a] !== z[n]) {
                  var U = `
` + g[a].replace(" at new ", " at ");
                  return t.displayName && U.includes("<anonymous>") && (U = U.replace("<anonymous>", t.displayName)), U;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      ei = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? xl(l) : "";
  }
  function Vh(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return xl(t.type);
      case 16:
        return xl("Lazy");
      case 13:
        return t.child !== e && e !== null ? xl("Suspense Fallback") : xl("Suspense");
      case 19:
        return xl("SuspenseList");
      case 0:
      case 15:
        return li(t.type, !1);
      case 11:
        return li(t.type.render, !1);
      case 1:
        return li(t.type, !0);
      case 31:
        return xl("Activity");
      default:
        return "";
    }
  }
  function Zf(t) {
    try {
      var e = "", l = null;
      do
        e += Vh(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var ai = Object.prototype.hasOwnProperty, ni = u.unstable_scheduleCallback, ui = u.unstable_cancelCallback, Zh = u.unstable_shouldYield, Kh = u.unstable_requestPaint, se = u.unstable_now, Jh = u.unstable_getCurrentPriorityLevel, Kf = u.unstable_ImmediatePriority, Jf = u.unstable_UserBlockingPriority, Cn = u.unstable_NormalPriority, kh = u.unstable_LowPriority, kf = u.unstable_IdlePriority, Fh = u.log, Wh = u.unstable_setDisableYieldValue, ja = null, oe = null;
  function el(t) {
    if (typeof Fh == "function" && Wh(t), oe && typeof oe.setStrictMode == "function")
      try {
        oe.setStrictMode(ja, t);
      } catch {
      }
  }
  var re = Math.clz32 ? Math.clz32 : tm, Ih = Math.log, Ph = Math.LN2;
  function tm(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Ih(t) / Ph | 0) | 0;
  }
  var wn = 256, Nn = 262144, Hn = 4194304;
  function Rl(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function jn(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = t.suspendedLanes, o = t.pingedLanes;
    t = t.warmLanes;
    var h = a & 134217727;
    return h !== 0 ? (a = h & ~i, a !== 0 ? n = Rl(a) : (o &= h, o !== 0 ? n = Rl(o) : l || (l = h & ~t, l !== 0 && (n = Rl(l))))) : (h = a & ~i, h !== 0 ? n = Rl(h) : o !== 0 ? n = Rl(o) : l || (l = a & ~t, l !== 0 && (n = Rl(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & i) === 0 && (i = n & -n, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function qa(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function em(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ff() {
    var t = Hn;
    return Hn <<= 1, (Hn & 62914560) === 0 && (Hn = 4194304), t;
  }
  function ii(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function $a(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function lm(t, e, l, a, n, i) {
    var o = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var h = t.entanglements, g = t.expirationTimes, z = t.hiddenUpdates;
    for (l = o & ~l; 0 < l; ) {
      var U = 31 - re(l), C = 1 << U;
      h[U] = 0, g[U] = -1;
      var _ = z[U];
      if (_ !== null)
        for (z[U] = null, U = 0; U < _.length; U++) {
          var A = _[U];
          A !== null && (A.lane &= -536870913);
        }
      l &= ~C;
    }
    a !== 0 && Wf(t, a, 0), i !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(o & ~e));
  }
  function Wf(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - re(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function If(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - re(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function Pf(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : ci(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function ci(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function fi(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ts() {
    var t = j.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Ld(t.type));
  }
  function es(t, e) {
    var l = j.p;
    try {
      return j.p = t, e();
    } finally {
      j.p = l;
    }
  }
  var ll = Math.random().toString(36).slice(2), Xt = "__reactFiber$" + ll, ee = "__reactProps$" + ll, Jl = "__reactContainer$" + ll, si = "__reactEvents$" + ll, am = "__reactListeners$" + ll, nm = "__reactHandles$" + ll, ls = "__reactResources$" + ll, Ba = "__reactMarker$" + ll;
  function oi(t) {
    delete t[Xt], delete t[ee], delete t[si], delete t[am], delete t[nm];
  }
  function kl(t) {
    var e = t[Xt];
    if (e) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Jl] || l[Xt]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = _d(t); t !== null; ) {
            if (l = t[Xt]) return l;
            t = _d(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Fl(t) {
    if (t = t[Xt] || t[Jl]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function La(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function Wl(t) {
    var e = t[ls];
    return e || (e = t[ls] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Gt(t) {
    t[Ba] = !0;
  }
  var as = /* @__PURE__ */ new Set(), ns = {};
  function Dl(t, e) {
    Il(t, e), Il(t + "Capture", e);
  }
  function Il(t, e) {
    for (ns[t] = e, t = 0; t < e.length; t++)
      as.add(e[t]);
  }
  var um = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), us = {}, is = {};
  function im(t) {
    return ai.call(is, t) ? !0 : ai.call(us, t) ? !1 : um.test(t) ? is[t] = !0 : (us[t] = !0, !1);
  }
  function qn(t, e, l) {
    if (im(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, "" + l);
      }
  }
  function $n(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + l);
    }
  }
  function qe(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, "" + a);
    }
  }
  function be(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function cs(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function cm(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, i = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(o) {
          l = "" + o, i.call(this, o);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(o) {
          l = "" + o;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function ri(t) {
    if (!t._valueTracker) {
      var e = cs(t) ? "checked" : "value";
      t._valueTracker = cm(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function fs(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = cs(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  function Bn(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var fm = /[\n"\\]/g;
  function Ee(t) {
    return t.replace(
      fm,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function di(t, e, l, a, n, i, o, h) {
    t.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.type = o : t.removeAttribute("type"), e != null ? o === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + be(e)) : t.value !== "" + be(e) && (t.value = "" + be(e)) : o !== "submit" && o !== "reset" || t.removeAttribute("value"), e != null ? hi(t, o, be(e)) : l != null ? hi(t, o, be(l)) : a != null && t.removeAttribute("value"), n == null && i != null && (t.defaultChecked = !!i), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? t.name = "" + be(h) : t.removeAttribute("name");
  }
  function ss(t, e, l, a, n, i, o, h) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        ri(t);
        return;
      }
      l = l != null ? "" + be(l) : "", e = e != null ? "" + be(e) : l, h || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = h ? t.checked : !!a, t.defaultChecked = !!a, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.name = o), ri(t);
  }
  function hi(t, e, l) {
    e === "number" && Bn(t.ownerDocument) === t || t.defaultValue === "" + l || (t.defaultValue = "" + l);
  }
  function Pl(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + be(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function os(t, e, l) {
    if (e != null && (e = "" + be(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + be(l) : "";
  }
  function rs(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(f(92));
        if (te(a)) {
          if (1 < a.length) throw Error(f(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = be(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), ri(t);
  }
  function ta(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var sm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ds(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || sm.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function hs(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(f(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "");
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && ds(t, n, a);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && ds(t, i, e[i]);
  }
  function mi(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var om = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), rm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ln(t) {
    return rm.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function $e() {
  }
  var gi = null;
  function yi(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var ea = null, la = null;
  function ms(t) {
    var e = Fl(t);
    if (e && (t = e.stateNode)) {
      var l = t[ee] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (di(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + Ee(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[ee] || null;
                if (!n) throw Error(f(90));
                di(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              a = l[e], a.form === t.form && fs(a);
          }
          break t;
        case "textarea":
          os(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Pl(t, !!l.multiple, e, !1);
      }
    }
  }
  var pi = !1;
  function gs(t, e, l) {
    if (pi) return t(e, l);
    pi = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (pi = !1, (ea !== null || la !== null) && (Ou(), ea && (e = ea, t = la, la = ea = null, ms(e), t)))
        for (e = 0; e < t.length; e++) ms(t[e]);
    }
  }
  function Ga(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[ee] || null;
    if (a === null) return null;
    l = a[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        f(231, e, typeof l)
      );
    return l;
  }
  var Be = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), vi = !1;
  if (Be)
    try {
      var Ya = {};
      Object.defineProperty(Ya, "passive", {
        get: function() {
          vi = !0;
        }
      }), window.addEventListener("test", Ya, Ya), window.removeEventListener("test", Ya, Ya);
    } catch {
      vi = !1;
    }
  var al = null, Si = null, Gn = null;
  function ys() {
    if (Gn) return Gn;
    var t, e = Si, l = e.length, a, n = "value" in al ? al.value : al.textContent, i = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var o = l - t;
    for (a = 1; a <= o && e[l - a] === n[i - a]; a++) ;
    return Gn = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Yn(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Xn() {
    return !0;
  }
  function ps() {
    return !1;
  }
  function le(t) {
    function e(l, a, n, i, o) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = o, this.currentTarget = null;
      for (var h in t)
        t.hasOwnProperty(h) && (l = t[h], this[h] = l ? l(i) : i[h]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Xn : ps, this.isPropagationStopped = ps, this;
    }
    return M(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Xn);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Xn);
      },
      persist: function() {
      },
      isPersistent: Xn
    }), e;
  }
  var Cl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Qn = le(Cl), Xa = M({}, Cl, { view: 0, detail: 0 }), dm = le(Xa), bi, Ei, Qa, Vn = M({}, Xa, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: zi,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Qa && (Qa && t.type === "mousemove" ? (bi = t.screenX - Qa.screenX, Ei = t.screenY - Qa.screenY) : Ei = bi = 0, Qa = t), bi);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Ei;
    }
  }), vs = le(Vn), hm = M({}, Vn, { dataTransfer: 0 }), mm = le(hm), gm = M({}, Xa, { relatedTarget: 0 }), Ti = le(gm), ym = M({}, Cl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), pm = le(ym), vm = M({}, Cl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Sm = le(vm), bm = M({}, Cl, { data: 0 }), Ss = le(bm), Em = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Tm = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, zm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function _m(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = zm[t]) ? !!e[t] : !1;
  }
  function zi() {
    return _m;
  }
  var Am = M({}, Xa, {
    key: function(t) {
      if (t.key) {
        var e = Em[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Yn(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Tm[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: zi,
    charCode: function(t) {
      return t.type === "keypress" ? Yn(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Yn(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Mm = le(Am), Om = M({}, Vn, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), bs = le(Om), Um = M({}, Xa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: zi
  }), xm = le(Um), Rm = M({}, Cl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Dm = le(Rm), Cm = M({}, Vn, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), wm = le(Cm), Nm = M({}, Cl, {
    newState: 0,
    oldState: 0
  }), Hm = le(Nm), jm = [9, 13, 27, 32], _i = Be && "CompositionEvent" in window, Va = null;
  Be && "documentMode" in document && (Va = document.documentMode);
  var qm = Be && "TextEvent" in window && !Va, Es = Be && (!_i || Va && 8 < Va && 11 >= Va), Ts = " ", zs = !1;
  function _s(t, e) {
    switch (t) {
      case "keyup":
        return jm.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function As(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var aa = !1;
  function $m(t, e) {
    switch (t) {
      case "compositionend":
        return As(e);
      case "keypress":
        return e.which !== 32 ? null : (zs = !0, Ts);
      case "textInput":
        return t = e.data, t === Ts && zs ? null : t;
      default:
        return null;
    }
  }
  function Bm(t, e) {
    if (aa)
      return t === "compositionend" || !_i && _s(t, e) ? (t = ys(), Gn = Si = al = null, aa = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Es && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Lm = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Ms(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Lm[t.type] : e === "textarea";
  }
  function Os(t, e, l, a) {
    ea ? la ? la.push(a) : la = [a] : ea = a, e = Nu(e, "onChange"), 0 < e.length && (l = new Qn(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var Za = null, Ka = null;
  function Gm(t) {
    od(t, 0);
  }
  function Zn(t) {
    var e = La(t);
    if (fs(e)) return t;
  }
  function Us(t, e) {
    if (t === "change") return e;
  }
  var xs = !1;
  if (Be) {
    var Ai;
    if (Be) {
      var Mi = "oninput" in document;
      if (!Mi) {
        var Rs = document.createElement("div");
        Rs.setAttribute("oninput", "return;"), Mi = typeof Rs.oninput == "function";
      }
      Ai = Mi;
    } else Ai = !1;
    xs = Ai && (!document.documentMode || 9 < document.documentMode);
  }
  function Ds() {
    Za && (Za.detachEvent("onpropertychange", Cs), Ka = Za = null);
  }
  function Cs(t) {
    if (t.propertyName === "value" && Zn(Ka)) {
      var e = [];
      Os(
        e,
        Ka,
        t,
        yi(t)
      ), gs(Gm, e);
    }
  }
  function Ym(t, e, l) {
    t === "focusin" ? (Ds(), Za = e, Ka = l, Za.attachEvent("onpropertychange", Cs)) : t === "focusout" && Ds();
  }
  function Xm(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Zn(Ka);
  }
  function Qm(t, e) {
    if (t === "click") return Zn(e);
  }
  function Vm(t, e) {
    if (t === "input" || t === "change")
      return Zn(e);
  }
  function Zm(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var de = typeof Object.is == "function" ? Object.is : Zm;
  function Ja(t, e) {
    if (de(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!ai.call(e, n) || !de(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function ws(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Ns(t, e) {
    var l = ws(t);
    t = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = t + l.textContent.length, t <= e && a >= e)
          return { node: l, offset: e - t };
        t = a;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = ws(l);
    }
  }
  function Hs(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Hs(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function js(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Bn(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Bn(t.document);
    }
    return e;
  }
  function Oi(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Km = Be && "documentMode" in document && 11 >= document.documentMode, na = null, Ui = null, ka = null, xi = !1;
  function qs(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    xi || na == null || na !== Bn(a) || (a = na, "selectionStart" in a && Oi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), ka && Ja(ka, a) || (ka = a, a = Nu(Ui, "onSelect"), 0 < a.length && (e = new Qn(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = na)));
  }
  function wl(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var ua = {
    animationend: wl("Animation", "AnimationEnd"),
    animationiteration: wl("Animation", "AnimationIteration"),
    animationstart: wl("Animation", "AnimationStart"),
    transitionrun: wl("Transition", "TransitionRun"),
    transitionstart: wl("Transition", "TransitionStart"),
    transitioncancel: wl("Transition", "TransitionCancel"),
    transitionend: wl("Transition", "TransitionEnd")
  }, Ri = {}, $s = {};
  Be && ($s = document.createElement("div").style, "AnimationEvent" in window || (delete ua.animationend.animation, delete ua.animationiteration.animation, delete ua.animationstart.animation), "TransitionEvent" in window || delete ua.transitionend.transition);
  function Nl(t) {
    if (Ri[t]) return Ri[t];
    if (!ua[t]) return t;
    var e = ua[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in $s)
        return Ri[t] = e[l];
    return t;
  }
  var Bs = Nl("animationend"), Ls = Nl("animationiteration"), Gs = Nl("animationstart"), Jm = Nl("transitionrun"), km = Nl("transitionstart"), Fm = Nl("transitioncancel"), Ys = Nl("transitionend"), Xs = /* @__PURE__ */ new Map(), Di = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Di.push("scrollEnd");
  function Re(t, e) {
    Xs.set(t, e), Dl(e, [t]);
  }
  var Kn = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Te = [], ia = 0, Ci = 0;
  function Jn() {
    for (var t = ia, e = Ci = ia = 0; e < t; ) {
      var l = Te[e];
      Te[e++] = null;
      var a = Te[e];
      Te[e++] = null;
      var n = Te[e];
      Te[e++] = null;
      var i = Te[e];
      if (Te[e++] = null, a !== null && n !== null) {
        var o = a.pending;
        o === null ? n.next = n : (n.next = o.next, o.next = n), a.pending = n;
      }
      i !== 0 && Qs(l, n, i);
    }
  }
  function kn(t, e, l, a) {
    Te[ia++] = t, Te[ia++] = e, Te[ia++] = l, Te[ia++] = a, Ci |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function wi(t, e, l, a) {
    return kn(t, e, l, a), Fn(t);
  }
  function Hl(t, e) {
    return kn(t, null, null, e), Fn(t);
  }
  function Qs(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = t.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (n = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, n && e !== null && (n = 31 - re(l), t = i.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), i) : null;
  }
  function Fn(t) {
    if (50 < vn)
      throw vn = 0, Yc = null, Error(f(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var ca = {};
  function Wm(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function he(t, e, l, a) {
    return new Wm(t, e, l, a);
  }
  function Ni(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Le(t, e) {
    var l = t.alternate;
    return l === null ? (l = he(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 65011712, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function Vs(t, e) {
    t.flags &= 65011714;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Wn(t, e, l, a, n, i) {
    var o = 0;
    if (a = t, typeof t == "function") Ni(t) && (o = 1);
    else if (typeof t == "string")
      o = ly(
        t,
        l,
        G.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (t) {
        case _t:
          return t = he(31, l, e, n), t.elementType = _t, t.lanes = i, t;
        case X:
          return jl(l.children, n, i, e);
        case N:
          o = 8, n |= 24;
          break;
        case P:
          return t = he(12, l, e, n | 2), t.elementType = P, t.lanes = i, t;
        case dt:
          return t = he(13, l, e, n), t.elementType = dt, t.lanes = i, t;
        case ct:
          return t = he(19, l, e, n), t.elementType = ct, t.lanes = i, t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case V:
                o = 10;
                break t;
              case k:
                o = 9;
                break t;
              case tt:
                o = 11;
                break t;
              case L:
                o = 14;
                break t;
              case ht:
                o = 16, a = null;
                break t;
            }
          o = 29, l = Error(
            f(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = he(o, l, e, n), e.elementType = t, e.type = a, e.lanes = i, e;
  }
  function jl(t, e, l, a) {
    return t = he(7, t, a, e), t.lanes = l, t;
  }
  function Hi(t, e, l) {
    return t = he(6, t, null, e), t.lanes = l, t;
  }
  function Zs(t) {
    var e = he(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function ji(t, e, l) {
    return e = he(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var Ks = /* @__PURE__ */ new WeakMap();
  function ze(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Ks.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Zf(e)
      }, Ks.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Zf(e)
    };
  }
  var fa = [], sa = 0, In = null, Fa = 0, _e = [], Ae = 0, nl = null, we = 1, Ne = "";
  function Ge(t, e) {
    fa[sa++] = Fa, fa[sa++] = In, In = t, Fa = e;
  }
  function Js(t, e, l) {
    _e[Ae++] = we, _e[Ae++] = Ne, _e[Ae++] = nl, nl = t;
    var a = we;
    t = Ne;
    var n = 32 - re(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - re(e) + n;
    if (30 < i) {
      var o = n - n % 5;
      i = (a & (1 << o) - 1).toString(32), a >>= o, n -= o, we = 1 << 32 - re(e) + n | l << n | a, Ne = i + t;
    } else
      we = 1 << i | l << n | a, Ne = t;
  }
  function qi(t) {
    t.return !== null && (Ge(t, 1), Js(t, 1, 0));
  }
  function $i(t) {
    for (; t === In; )
      In = fa[--sa], fa[sa] = null, Fa = fa[--sa], fa[sa] = null;
    for (; t === nl; )
      nl = _e[--Ae], _e[Ae] = null, Ne = _e[--Ae], _e[Ae] = null, we = _e[--Ae], _e[Ae] = null;
  }
  function ks(t, e) {
    _e[Ae++] = we, _e[Ae++] = Ne, _e[Ae++] = nl, we = e.id, Ne = e.overflow, nl = t;
  }
  var Qt = null, At = null, it = !1, ul = null, Me = !1, Bi = Error(f(519));
  function il(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Wa(ze(e, t)), Bi;
  }
  function Fs(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[Xt] = t, e[ee] = a, l) {
      case "dialog":
        at("cancel", e), at("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        at("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < bn.length; l++)
          at(bn[l], e);
        break;
      case "source":
        at("error", e);
        break;
      case "img":
      case "image":
      case "link":
        at("error", e), at("load", e);
        break;
      case "details":
        at("toggle", e);
        break;
      case "input":
        at("invalid", e), ss(
          e,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        at("invalid", e);
        break;
      case "textarea":
        at("invalid", e), rs(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || md(e.textContent, l) ? (a.popover != null && (at("beforetoggle", e), at("toggle", e)), a.onScroll != null && at("scroll", e), a.onScrollEnd != null && at("scrollend", e), a.onClick != null && (e.onclick = $e), e = !0) : e = !1, e || il(t, !0);
  }
  function Ws(t) {
    for (Qt = t.return; Qt; )
      switch (Qt.tag) {
        case 5:
        case 31:
        case 13:
          Me = !1;
          return;
        case 27:
        case 3:
          Me = !0;
          return;
        default:
          Qt = Qt.return;
      }
  }
  function oa(t) {
    if (t !== Qt) return !1;
    if (!it) return Ws(t), it = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || af(t.type, t.memoizedProps)), l = !l), l && At && il(t), Ws(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      At = zd(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      At = zd(t);
    } else
      e === 27 ? (e = At, bl(t.type) ? (t = sf, sf = null, At = t) : At = e) : At = Qt ? Ue(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ql() {
    At = Qt = null, it = !1;
  }
  function Li() {
    var t = ul;
    return t !== null && (ie === null ? ie = t : ie.push.apply(
      ie,
      t
    ), ul = null), t;
  }
  function Wa(t) {
    ul === null ? ul = [t] : ul.push(t);
  }
  var Gi = b(null), $l = null, Ye = null;
  function cl(t, e, l) {
    $(Gi, e._currentValue), e._currentValue = l;
  }
  function Xe(t) {
    t._currentValue = Gi.current, w(Gi);
  }
  function Yi(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Xi(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var o = n.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var h = i;
          i = n;
          for (var g = 0; g < e.length; g++)
            if (h.context === e[g]) {
              i.lanes |= l, h = i.alternate, h !== null && (h.lanes |= l), Yi(
                i.return,
                l,
                t
              ), a || (o = null);
              break t;
            }
          i = h.next;
        }
      } else if (n.tag === 18) {
        if (o = n.return, o === null) throw Error(f(341));
        o.lanes |= l, i = o.alternate, i !== null && (i.lanes |= l), Yi(o, l, t), o = null;
      } else o = n.child;
      if (o !== null) o.return = n;
      else
        for (o = n; o !== null; ) {
          if (o === t) {
            o = null;
            break;
          }
          if (n = o.sibling, n !== null) {
            n.return = o.return, o = n;
            break;
          }
          o = o.return;
        }
      n = o;
    }
  }
  function ra(t, e, l, a) {
    t = null;
    for (var n = e, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var o = n.alternate;
        if (o === null) throw Error(f(387));
        if (o = o.memoizedProps, o !== null) {
          var h = n.type;
          de(n.pendingProps.value, o.value) || (t !== null ? t.push(h) : t = [h]);
        }
      } else if (n === mt.current) {
        if (o = n.alternate, o === null) throw Error(f(387));
        o.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(An) : t = [An]);
      }
      n = n.return;
    }
    t !== null && Xi(
      e,
      t,
      l,
      a
    ), e.flags |= 262144;
  }
  function Pn(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!de(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Bl(t) {
    $l = t, Ye = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Vt(t) {
    return Is($l, t);
  }
  function tu(t, e) {
    return $l === null && Bl(t), Is(t, e);
  }
  function Is(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Ye === null) {
      if (t === null) throw Error(f(308));
      Ye = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Ye = Ye.next = e;
    return l;
  }
  var Im = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, Pm = u.unstable_scheduleCallback, tg = u.unstable_NormalPriority, Nt = {
    $$typeof: V,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Qi() {
    return {
      controller: new Im(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ia(t) {
    t.refCount--, t.refCount === 0 && Pm(tg, function() {
      t.controller.abort();
    });
  }
  var Pa = null, Vi = 0, da = 0, ha = null;
  function eg(t, e) {
    if (Pa === null) {
      var l = Pa = [];
      Vi = 0, da = Jc(), ha = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Vi++, e.then(Ps, Ps), e;
  }
  function Ps() {
    if (--Vi === 0 && Pa !== null) {
      ha !== null && (ha.status = "fulfilled");
      var t = Pa;
      Pa = null, da = 0, ha = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function lg(t, e) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var n = 0; n < l.length; n++) (0, l[n])(e);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var to = x.S;
  x.S = function(t, e) {
    $r = se(), typeof e == "object" && e !== null && typeof e.then == "function" && eg(t, e), to !== null && to(t, e);
  };
  var Ll = b(null);
  function Zi() {
    var t = Ll.current;
    return t !== null ? t : zt.pooledCache;
  }
  function eu(t, e) {
    e === null ? $(Ll, Ll.current) : $(Ll, e.pool);
  }
  function eo() {
    var t = Zi();
    return t === null ? null : { parent: Nt._currentValue, pool: t };
  }
  var ma = Error(f(460)), Ki = Error(f(474)), lu = Error(f(542)), au = { then: function() {
  } };
  function lo(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function ao(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then($e, $e), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, uo(t), t;
      default:
        if (typeof e.status == "string") e.then($e, $e);
        else {
          if (t = zt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(f(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, uo(t), t;
        }
        throw Yl = e, ma;
    }
  }
  function Gl(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Yl = l, ma) : l;
    }
  }
  var Yl = null;
  function no() {
    if (Yl === null) throw Error(f(459));
    var t = Yl;
    return Yl = null, t;
  }
  function uo(t) {
    if (t === ma || t === lu)
      throw Error(f(483));
  }
  var ga = null, tn = 0;
  function nu(t) {
    var e = tn;
    return tn += 1, ga === null && (ga = []), ao(ga, t, e);
  }
  function en(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function uu(t, e) {
    throw e.$$typeof === O ? Error(f(525)) : (t = Object.prototype.toString.call(e), Error(
      f(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function io(t) {
    function e(E, S) {
      if (t) {
        var T = E.deletions;
        T === null ? (E.deletions = [S], E.flags |= 16) : T.push(S);
      }
    }
    function l(E, S) {
      if (!t) return null;
      for (; S !== null; )
        e(E, S), S = S.sibling;
      return null;
    }
    function a(E) {
      for (var S = /* @__PURE__ */ new Map(); E !== null; )
        E.key !== null ? S.set(E.key, E) : S.set(E.index, E), E = E.sibling;
      return S;
    }
    function n(E, S) {
      return E = Le(E, S), E.index = 0, E.sibling = null, E;
    }
    function i(E, S, T) {
      return E.index = T, t ? (T = E.alternate, T !== null ? (T = T.index, T < S ? (E.flags |= 67108866, S) : T) : (E.flags |= 67108866, S)) : (E.flags |= 1048576, S);
    }
    function o(E) {
      return t && E.alternate === null && (E.flags |= 67108866), E;
    }
    function h(E, S, T, R) {
      return S === null || S.tag !== 6 ? (S = Hi(T, E.mode, R), S.return = E, S) : (S = n(S, T), S.return = E, S);
    }
    function g(E, S, T, R) {
      var Q = T.type;
      return Q === X ? U(
        E,
        S,
        T.props.children,
        R,
        T.key
      ) : S !== null && (S.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === ht && Gl(Q) === S.type) ? (S = n(S, T.props), en(S, T), S.return = E, S) : (S = Wn(
        T.type,
        T.key,
        T.props,
        null,
        E.mode,
        R
      ), en(S, T), S.return = E, S);
    }
    function z(E, S, T, R) {
      return S === null || S.tag !== 4 || S.stateNode.containerInfo !== T.containerInfo || S.stateNode.implementation !== T.implementation ? (S = ji(T, E.mode, R), S.return = E, S) : (S = n(S, T.children || []), S.return = E, S);
    }
    function U(E, S, T, R, Q) {
      return S === null || S.tag !== 7 ? (S = jl(
        T,
        E.mode,
        R,
        Q
      ), S.return = E, S) : (S = n(S, T), S.return = E, S);
    }
    function C(E, S, T) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return S = Hi(
          "" + S,
          E.mode,
          T
        ), S.return = E, S;
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case H:
            return T = Wn(
              S.type,
              S.key,
              S.props,
              null,
              E.mode,
              T
            ), en(T, S), T.return = E, T;
          case q:
            return S = ji(
              S,
              E.mode,
              T
            ), S.return = E, S;
          case ht:
            return S = Gl(S), C(E, S, T);
        }
        if (te(S) || wt(S))
          return S = jl(
            S,
            E.mode,
            T,
            null
          ), S.return = E, S;
        if (typeof S.then == "function")
          return C(E, nu(S), T);
        if (S.$$typeof === V)
          return C(
            E,
            tu(E, S),
            T
          );
        uu(E, S);
      }
      return null;
    }
    function _(E, S, T, R) {
      var Q = S !== null ? S.key : null;
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return Q !== null ? null : h(E, S, "" + T, R);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case H:
            return T.key === Q ? g(E, S, T, R) : null;
          case q:
            return T.key === Q ? z(E, S, T, R) : null;
          case ht:
            return T = Gl(T), _(E, S, T, R);
        }
        if (te(T) || wt(T))
          return Q !== null ? null : U(E, S, T, R, null);
        if (typeof T.then == "function")
          return _(
            E,
            S,
            nu(T),
            R
          );
        if (T.$$typeof === V)
          return _(
            E,
            S,
            tu(E, T),
            R
          );
        uu(E, T);
      }
      return null;
    }
    function A(E, S, T, R, Q) {
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return E = E.get(T) || null, h(S, E, "" + R, Q);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case H:
            return E = E.get(
              R.key === null ? T : R.key
            ) || null, g(S, E, R, Q);
          case q:
            return E = E.get(
              R.key === null ? T : R.key
            ) || null, z(S, E, R, Q);
          case ht:
            return R = Gl(R), A(
              E,
              S,
              T,
              R,
              Q
            );
        }
        if (te(R) || wt(R))
          return E = E.get(T) || null, U(S, E, R, Q, null);
        if (typeof R.then == "function")
          return A(
            E,
            S,
            T,
            nu(R),
            Q
          );
        if (R.$$typeof === V)
          return A(
            E,
            S,
            T,
            tu(S, R),
            Q
          );
        uu(S, R);
      }
      return null;
    }
    function B(E, S, T, R) {
      for (var Q = null, st = null, Y = S, I = S = 0, ut = null; Y !== null && I < T.length; I++) {
        Y.index > I ? (ut = Y, Y = null) : ut = Y.sibling;
        var ot = _(
          E,
          Y,
          T[I],
          R
        );
        if (ot === null) {
          Y === null && (Y = ut);
          break;
        }
        t && Y && ot.alternate === null && e(E, Y), S = i(ot, S, I), st === null ? Q = ot : st.sibling = ot, st = ot, Y = ut;
      }
      if (I === T.length)
        return l(E, Y), it && Ge(E, I), Q;
      if (Y === null) {
        for (; I < T.length; I++)
          Y = C(E, T[I], R), Y !== null && (S = i(
            Y,
            S,
            I
          ), st === null ? Q = Y : st.sibling = Y, st = Y);
        return it && Ge(E, I), Q;
      }
      for (Y = a(Y); I < T.length; I++)
        ut = A(
          Y,
          E,
          I,
          T[I],
          R
        ), ut !== null && (t && ut.alternate !== null && Y.delete(
          ut.key === null ? I : ut.key
        ), S = i(
          ut,
          S,
          I
        ), st === null ? Q = ut : st.sibling = ut, st = ut);
      return t && Y.forEach(function(Al) {
        return e(E, Al);
      }), it && Ge(E, I), Q;
    }
    function Z(E, S, T, R) {
      if (T == null) throw Error(f(151));
      for (var Q = null, st = null, Y = S, I = S = 0, ut = null, ot = T.next(); Y !== null && !ot.done; I++, ot = T.next()) {
        Y.index > I ? (ut = Y, Y = null) : ut = Y.sibling;
        var Al = _(E, Y, ot.value, R);
        if (Al === null) {
          Y === null && (Y = ut);
          break;
        }
        t && Y && Al.alternate === null && e(E, Y), S = i(Al, S, I), st === null ? Q = Al : st.sibling = Al, st = Al, Y = ut;
      }
      if (ot.done)
        return l(E, Y), it && Ge(E, I), Q;
      if (Y === null) {
        for (; !ot.done; I++, ot = T.next())
          ot = C(E, ot.value, R), ot !== null && (S = i(ot, S, I), st === null ? Q = ot : st.sibling = ot, st = ot);
        return it && Ge(E, I), Q;
      }
      for (Y = a(Y); !ot.done; I++, ot = T.next())
        ot = A(Y, E, I, ot.value, R), ot !== null && (t && ot.alternate !== null && Y.delete(ot.key === null ? I : ot.key), S = i(ot, S, I), st === null ? Q = ot : st.sibling = ot, st = ot);
      return t && Y.forEach(function(hy) {
        return e(E, hy);
      }), it && Ge(E, I), Q;
    }
    function bt(E, S, T, R) {
      if (typeof T == "object" && T !== null && T.type === X && T.key === null && (T = T.props.children), typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case H:
            t: {
              for (var Q = T.key; S !== null; ) {
                if (S.key === Q) {
                  if (Q = T.type, Q === X) {
                    if (S.tag === 7) {
                      l(
                        E,
                        S.sibling
                      ), R = n(
                        S,
                        T.props.children
                      ), R.return = E, E = R;
                      break t;
                    }
                  } else if (S.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === ht && Gl(Q) === S.type) {
                    l(
                      E,
                      S.sibling
                    ), R = n(S, T.props), en(R, T), R.return = E, E = R;
                    break t;
                  }
                  l(E, S);
                  break;
                } else e(E, S);
                S = S.sibling;
              }
              T.type === X ? (R = jl(
                T.props.children,
                E.mode,
                R,
                T.key
              ), R.return = E, E = R) : (R = Wn(
                T.type,
                T.key,
                T.props,
                null,
                E.mode,
                R
              ), en(R, T), R.return = E, E = R);
            }
            return o(E);
          case q:
            t: {
              for (Q = T.key; S !== null; ) {
                if (S.key === Q)
                  if (S.tag === 4 && S.stateNode.containerInfo === T.containerInfo && S.stateNode.implementation === T.implementation) {
                    l(
                      E,
                      S.sibling
                    ), R = n(S, T.children || []), R.return = E, E = R;
                    break t;
                  } else {
                    l(E, S);
                    break;
                  }
                else e(E, S);
                S = S.sibling;
              }
              R = ji(T, E.mode, R), R.return = E, E = R;
            }
            return o(E);
          case ht:
            return T = Gl(T), bt(
              E,
              S,
              T,
              R
            );
        }
        if (te(T))
          return B(
            E,
            S,
            T,
            R
          );
        if (wt(T)) {
          if (Q = wt(T), typeof Q != "function") throw Error(f(150));
          return T = Q.call(T), Z(
            E,
            S,
            T,
            R
          );
        }
        if (typeof T.then == "function")
          return bt(
            E,
            S,
            nu(T),
            R
          );
        if (T.$$typeof === V)
          return bt(
            E,
            S,
            tu(E, T),
            R
          );
        uu(E, T);
      }
      return typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint" ? (T = "" + T, S !== null && S.tag === 6 ? (l(E, S.sibling), R = n(S, T), R.return = E, E = R) : (l(E, S), R = Hi(T, E.mode, R), R.return = E, E = R), o(E)) : l(E, S);
    }
    return function(E, S, T, R) {
      try {
        tn = 0;
        var Q = bt(
          E,
          S,
          T,
          R
        );
        return ga = null, Q;
      } catch (Y) {
        if (Y === ma || Y === lu) throw Y;
        var st = he(29, Y, null, E.mode);
        return st.lanes = R, st.return = E, st;
      } finally {
      }
    };
  }
  var Xl = io(!0), co = io(!1), fl = !1;
  function Ji(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ki(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function sl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ol(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (rt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Fn(t), Qs(t, null, l), e;
    }
    return kn(t, a, e, l), Fn(t);
  }
  function ln(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, If(t, l);
    }
  }
  function Fi(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var o = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = o : i = i.next = o, l = l.next;
        } while (l !== null);
        i === null ? n = i = e : i = i.next = e;
      } else n = i = e;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var Wi = !1;
  function an() {
    if (Wi) {
      var t = ha;
      if (t !== null) throw t;
    }
  }
  function nn(t, e, l, a) {
    Wi = !1;
    var n = t.updateQueue;
    fl = !1;
    var i = n.firstBaseUpdate, o = n.lastBaseUpdate, h = n.shared.pending;
    if (h !== null) {
      n.shared.pending = null;
      var g = h, z = g.next;
      g.next = null, o === null ? i = z : o.next = z, o = g;
      var U = t.alternate;
      U !== null && (U = U.updateQueue, h = U.lastBaseUpdate, h !== o && (h === null ? U.firstBaseUpdate = z : h.next = z, U.lastBaseUpdate = g));
    }
    if (i !== null) {
      var C = n.baseState;
      o = 0, U = z = g = null, h = i;
      do {
        var _ = h.lane & -536870913, A = _ !== h.lane;
        if (A ? (nt & _) === _ : (a & _) === _) {
          _ !== 0 && _ === da && (Wi = !0), U !== null && (U = U.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          t: {
            var B = t, Z = h;
            _ = e;
            var bt = l;
            switch (Z.tag) {
              case 1:
                if (B = Z.payload, typeof B == "function") {
                  C = B.call(bt, C, _);
                  break t;
                }
                C = B;
                break t;
              case 3:
                B.flags = B.flags & -65537 | 128;
              case 0:
                if (B = Z.payload, _ = typeof B == "function" ? B.call(bt, C, _) : B, _ == null) break t;
                C = M({}, C, _);
                break t;
              case 2:
                fl = !0;
            }
          }
          _ = h.callback, _ !== null && (t.flags |= 64, A && (t.flags |= 8192), A = n.callbacks, A === null ? n.callbacks = [_] : A.push(_));
        } else
          A = {
            lane: _,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, U === null ? (z = U = A, g = C) : U = U.next = A, o |= _;
        if (h = h.next, h === null) {
          if (h = n.shared.pending, h === null)
            break;
          A = h, h = A.next, A.next = null, n.lastBaseUpdate = A, n.shared.pending = null;
        }
      } while (!0);
      U === null && (g = C), n.baseState = g, n.firstBaseUpdate = z, n.lastBaseUpdate = U, i === null && (n.shared.lanes = 0), gl |= o, t.lanes = o, t.memoizedState = C;
    }
  }
  function fo(t, e) {
    if (typeof t != "function")
      throw Error(f(191, t));
    t.call(e);
  }
  function so(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        fo(l[t], e);
  }
  var ya = b(null), iu = b(0);
  function oo(t, e) {
    t = Ie, $(iu, t), $(ya, e), Ie = t | e.baseLanes;
  }
  function Ii() {
    $(iu, Ie), $(ya, ya.current);
  }
  function Pi() {
    Ie = iu.current, w(ya), w(iu);
  }
  var me = b(null), Oe = null;
  function rl(t) {
    var e = t.alternate;
    $(Dt, Dt.current & 1), $(me, t), Oe === null && (e === null || ya.current !== null || e.memoizedState !== null) && (Oe = t);
  }
  function tc(t) {
    $(Dt, Dt.current), $(me, t), Oe === null && (Oe = t);
  }
  function ro(t) {
    t.tag === 22 ? ($(Dt, Dt.current), $(me, t), Oe === null && (Oe = t)) : dl();
  }
  function dl() {
    $(Dt, Dt.current), $(me, me.current);
  }
  function ge(t) {
    w(me), Oe === t && (Oe = null), w(Dt);
  }
  var Dt = b(0);
  function cu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || cf(l) || ff(l)))
          return e;
      } else if (e.tag === 19 && (e.memoizedProps.revealOrder === "forwards" || e.memoizedProps.revealOrder === "backwards" || e.memoizedProps.revealOrder === "unstable_legacy-backwards" || e.memoizedProps.revealOrder === "together")) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Qe = 0, W = null, vt = null, Ht = null, fu = !1, pa = !1, Ql = !1, su = 0, un = 0, va = null, ag = 0;
  function Ut() {
    throw Error(f(321));
  }
  function ec(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!de(t[l], e[l])) return !1;
    return !0;
  }
  function lc(t, e, l, a, n, i) {
    return Qe = i, W = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, x.H = t === null || t.memoizedState === null ? ko : pc, Ql = !1, i = l(a, n), Ql = !1, pa && (i = mo(
      e,
      l,
      a,
      n
    )), ho(t), i;
  }
  function ho(t) {
    x.H = sn;
    var e = vt !== null && vt.next !== null;
    if (Qe = 0, Ht = vt = W = null, fu = !1, un = 0, va = null, e) throw Error(f(300));
    t === null || jt || (t = t.dependencies, t !== null && Pn(t) && (jt = !0));
  }
  function mo(t, e, l, a) {
    W = t;
    var n = 0;
    do {
      if (pa && (va = null), un = 0, pa = !1, 25 <= n) throw Error(f(301));
      if (n += 1, Ht = vt = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      x.H = Fo, i = e(l, a);
    } while (pa);
    return i;
  }
  function ng() {
    var t = x.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? cn(e) : e, t = t.useState()[0], (vt !== null ? vt.memoizedState : null) !== t && (W.flags |= 1024), e;
  }
  function ac() {
    var t = su !== 0;
    return su = 0, t;
  }
  function nc(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function uc(t) {
    if (fu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      fu = !1;
    }
    Qe = 0, Ht = vt = W = null, pa = !1, un = su = 0, va = null;
  }
  function It() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ht === null ? W.memoizedState = Ht = t : Ht = Ht.next = t, Ht;
  }
  function Ct() {
    if (vt === null) {
      var t = W.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = vt.next;
    var e = Ht === null ? W.memoizedState : Ht.next;
    if (e !== null)
      Ht = e, vt = t;
    else {
      if (t === null)
        throw W.alternate === null ? Error(f(467)) : Error(f(310));
      vt = t, t = {
        memoizedState: vt.memoizedState,
        baseState: vt.baseState,
        baseQueue: vt.baseQueue,
        queue: vt.queue,
        next: null
      }, Ht === null ? W.memoizedState = Ht = t : Ht = Ht.next = t;
    }
    return Ht;
  }
  function ou() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function cn(t) {
    var e = un;
    return un += 1, va === null && (va = []), t = ao(va, t, e), e = W, (Ht === null ? e.memoizedState : Ht.next) === null && (e = e.alternate, x.H = e === null || e.memoizedState === null ? ko : pc), t;
  }
  function ru(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return cn(t);
      if (t.$$typeof === V) return Vt(t);
    }
    throw Error(f(438, String(t)));
  }
  function ic(t) {
    var e = null, l = W.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = W.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = ou(), W.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = Bt;
    return e.index++, l;
  }
  function Ve(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function du(t) {
    var e = Ct();
    return cc(e, vt, t);
  }
  function cc(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(f(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var o = n.next;
        n.next = i.next, i.next = o;
      }
      e.baseQueue = n = i, a.pending = null;
    }
    if (i = t.baseState, n === null) t.memoizedState = i;
    else {
      e = n.next;
      var h = o = null, g = null, z = e, U = !1;
      do {
        var C = z.lane & -536870913;
        if (C !== z.lane ? (nt & C) === C : (Qe & C) === C) {
          var _ = z.revertLane;
          if (_ === 0)
            g !== null && (g = g.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }), C === da && (U = !0);
          else if ((Qe & _) === _) {
            z = z.next, _ === da && (U = !0);
            continue;
          } else
            C = {
              lane: 0,
              revertLane: z.revertLane,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }, g === null ? (h = g = C, o = i) : g = g.next = C, W.lanes |= _, gl |= _;
          C = z.action, Ql && l(i, C), i = z.hasEagerState ? z.eagerState : l(i, C);
        } else
          _ = {
            lane: C,
            revertLane: z.revertLane,
            gesture: z.gesture,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null
          }, g === null ? (h = g = _, o = i) : g = g.next = _, W.lanes |= C, gl |= C;
        z = z.next;
      } while (z !== null && z !== e);
      if (g === null ? o = i : g.next = h, !de(i, t.memoizedState) && (jt = !0, U && (l = ha, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = o, t.baseQueue = g, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function fc(t) {
    var e = Ct(), l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, i = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var o = n = n.next;
      do
        i = t(i, o.action), o = o.next;
      while (o !== n);
      de(i, e.memoizedState) || (jt = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function go(t, e, l) {
    var a = W, n = Ct(), i = it;
    if (i) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var o = !de(
      (vt || n).memoizedState,
      l
    );
    if (o && (n.memoizedState = l, jt = !0), n = n.queue, rc(vo.bind(null, a, n, t), [
      t
    ]), n.getSnapshot !== e || o || Ht !== null && Ht.memoizedState.tag & 1) {
      if (a.flags |= 2048, Sa(
        9,
        { destroy: void 0 },
        po.bind(
          null,
          a,
          n,
          l,
          e
        ),
        null
      ), zt === null) throw Error(f(349));
      i || (Qe & 127) !== 0 || yo(a, e, l);
    }
    return l;
  }
  function yo(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = W.updateQueue, e === null ? (e = ou(), W.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function po(t, e, l, a) {
    e.value = l, e.getSnapshot = a, So(e) && bo(t);
  }
  function vo(t, e, l) {
    return l(function() {
      So(e) && bo(t);
    });
  }
  function So(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !de(t, l);
    } catch {
      return !0;
    }
  }
  function bo(t) {
    var e = Hl(t, 2);
    e !== null && ce(e, t, 2);
  }
  function sc(t) {
    var e = It();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), Ql) {
        el(!0);
        try {
          l();
        } finally {
          el(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ve,
      lastRenderedState: t
    }, e;
  }
  function Eo(t, e, l, a) {
    return t.baseState = l, cc(
      t,
      vt,
      typeof a == "function" ? a : Ve
    );
  }
  function ug(t, e, l, a, n) {
    if (gu(t)) throw Error(f(485));
    if (t = e.action, t !== null) {
      var i = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(o) {
          i.listeners.push(o);
        }
      };
      x.T !== null ? l(!0) : i.isTransition = !1, a(i), l = e.pending, l === null ? (i.next = e.pending = i, To(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function To(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var i = x.T, o = {};
      x.T = o;
      try {
        var h = l(n, a), g = x.S;
        g !== null && g(o, h), zo(t, e, h);
      } catch (z) {
        oc(t, e, z);
      } finally {
        i !== null && o.types !== null && (i.types = o.types), x.T = i;
      }
    } else
      try {
        i = l(n, a), zo(t, e, i);
      } catch (z) {
        oc(t, e, z);
      }
  }
  function zo(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        _o(t, e, a);
      },
      function(a) {
        return oc(t, e, a);
      }
    ) : _o(t, e, l);
  }
  function _o(t, e, l) {
    e.status = "fulfilled", e.value = l, Ao(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, To(t, l)));
  }
  function oc(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Ao(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Ao(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Mo(t, e) {
    return e;
  }
  function Oo(t, e) {
    if (it) {
      var l = zt.formState;
      if (l !== null) {
        t: {
          var a = W;
          if (it) {
            if (At) {
              e: {
                for (var n = At, i = Me; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break e;
                  }
                  if (n = Ue(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                At = Ue(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            il(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = It(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Mo,
      lastRenderedState: e
    }, l.queue = a, l = Zo.bind(
      null,
      W,
      a
    ), a.dispatch = l, a = sc(!1), i = yc.bind(
      null,
      W,
      !1,
      a.queue
    ), a = It(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = ug.bind(
      null,
      W,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Uo(t) {
    var e = Ct();
    return xo(e, vt, t);
  }
  function xo(t, e, l) {
    if (e = cc(
      t,
      e,
      Mo
    )[0], t = du(Ve)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = cn(e);
      } catch (o) {
        throw o === ma ? lu : o;
      }
    else a = e;
    e = Ct();
    var n = e.queue, i = n.dispatch;
    return l !== e.memoizedState && (W.flags |= 2048, Sa(
      9,
      { destroy: void 0 },
      ig.bind(null, n, l),
      null
    )), [a, i, t];
  }
  function ig(t, e) {
    t.action = e;
  }
  function Ro(t) {
    var e = Ct(), l = vt;
    if (l !== null)
      return xo(e, l, t);
    Ct(), e = e.memoizedState, l = Ct();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Sa(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = W.updateQueue, e === null && (e = ou(), W.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Do() {
    return Ct().memoizedState;
  }
  function hu(t, e, l, a) {
    var n = It();
    W.flags |= t, n.memoizedState = Sa(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function mu(t, e, l, a) {
    var n = Ct();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    vt !== null && a !== null && ec(a, vt.memoizedState.deps) ? n.memoizedState = Sa(e, i, l, a) : (W.flags |= t, n.memoizedState = Sa(
      1 | e,
      i,
      l,
      a
    ));
  }
  function Co(t, e) {
    hu(8390656, 8, t, e);
  }
  function rc(t, e) {
    mu(2048, 8, t, e);
  }
  function cg(t) {
    W.flags |= 4;
    var e = W.updateQueue;
    if (e === null)
      e = ou(), W.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function wo(t) {
    var e = Ct().memoizedState;
    return cg({ ref: e, nextImpl: t }), function() {
      if ((rt & 2) !== 0) throw Error(f(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function No(t, e) {
    return mu(4, 2, t, e);
  }
  function Ho(t, e) {
    return mu(4, 4, t, e);
  }
  function jo(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function qo(t, e, l) {
    l = l != null ? l.concat([t]) : null, mu(4, 4, jo.bind(null, e, t), l);
  }
  function dc() {
  }
  function $o(t, e) {
    var l = Ct();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && ec(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function Bo(t, e) {
    var l = Ct();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && ec(e, a[1]))
      return a[0];
    if (a = t(), Ql) {
      el(!0);
      try {
        t();
      } finally {
        el(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function hc(t, e, l) {
    return l === void 0 || (Qe & 1073741824) !== 0 && (nt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = Lr(), W.lanes |= t, gl |= t, l);
  }
  function Lo(t, e, l, a) {
    return de(l, e) ? l : ya.current !== null ? (t = hc(t, l, a), de(t, e) || (jt = !0), t) : (Qe & 42) === 0 || (Qe & 1073741824) !== 0 && (nt & 261930) === 0 ? (jt = !0, t.memoizedState = l) : (t = Lr(), W.lanes |= t, gl |= t, e);
  }
  function Go(t, e, l, a, n) {
    var i = j.p;
    j.p = i !== 0 && 8 > i ? i : 8;
    var o = x.T, h = {};
    x.T = h, yc(t, !1, e, l);
    try {
      var g = n(), z = x.S;
      if (z !== null && z(h, g), g !== null && typeof g == "object" && typeof g.then == "function") {
        var U = lg(
          g,
          a
        );
        fn(
          t,
          e,
          U,
          ve(t)
        );
      } else
        fn(
          t,
          e,
          a,
          ve(t)
        );
    } catch (C) {
      fn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: C },
        ve()
      );
    } finally {
      j.p = i, o !== null && h.types !== null && (o.types = h.types), x.T = o;
    }
  }
  function fg() {
  }
  function mc(t, e, l, a) {
    if (t.tag !== 5) throw Error(f(476));
    var n = Yo(t).queue;
    Go(
      t,
      n,
      e,
      K,
      l === null ? fg : function() {
        return Xo(t), l(a);
      }
    );
  }
  function Yo(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: K,
      baseState: K,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ve,
        lastRenderedState: K
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ve,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Xo(t) {
    var e = Yo(t);
    e.next === null && (e = t.alternate.memoizedState), fn(
      t,
      e.next.queue,
      {},
      ve()
    );
  }
  function gc() {
    return Vt(An);
  }
  function Qo() {
    return Ct().memoizedState;
  }
  function Vo() {
    return Ct().memoizedState;
  }
  function sg(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = ve();
          t = sl(l);
          var a = ol(e, t, l);
          a !== null && (ce(a, e, l), ln(a, e, l)), e = { cache: Qi() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function og(t, e, l) {
    var a = ve();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, gu(t) ? Ko(e, l) : (l = wi(t, e, l, a), l !== null && (ce(l, t, a), Jo(l, e, a)));
  }
  function Zo(t, e, l) {
    var a = ve();
    fn(t, e, l, a);
  }
  function fn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (gu(t)) Ko(e, n);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var o = e.lastRenderedState, h = i(o, l);
          if (n.hasEagerState = !0, n.eagerState = h, de(h, o))
            return kn(t, e, n, 0), zt === null && Jn(), !1;
        } catch {
        } finally {
        }
      if (l = wi(t, e, n, a), l !== null)
        return ce(l, t, a), Jo(l, e, a), !0;
    }
    return !1;
  }
  function yc(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: Jc(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, gu(t)) {
      if (e) throw Error(f(479));
    } else
      e = wi(
        t,
        l,
        a,
        2
      ), e !== null && ce(e, t, 2);
  }
  function gu(t) {
    var e = t.alternate;
    return t === W || e !== null && e === W;
  }
  function Ko(t, e) {
    pa = fu = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function Jo(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, If(t, l);
    }
  }
  var sn = {
    readContext: Vt,
    use: ru,
    useCallback: Ut,
    useContext: Ut,
    useEffect: Ut,
    useImperativeHandle: Ut,
    useLayoutEffect: Ut,
    useInsertionEffect: Ut,
    useMemo: Ut,
    useReducer: Ut,
    useRef: Ut,
    useState: Ut,
    useDebugValue: Ut,
    useDeferredValue: Ut,
    useTransition: Ut,
    useSyncExternalStore: Ut,
    useId: Ut,
    useHostTransitionStatus: Ut,
    useFormState: Ut,
    useActionState: Ut,
    useOptimistic: Ut,
    useMemoCache: Ut,
    useCacheRefresh: Ut
  };
  sn.useEffectEvent = Ut;
  var ko = {
    readContext: Vt,
    use: ru,
    useCallback: function(t, e) {
      return It().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Vt,
    useEffect: Co,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, hu(
        4194308,
        4,
        jo.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return hu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      hu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = It();
      e = e === void 0 ? null : e;
      var a = t();
      if (Ql) {
        el(!0);
        try {
          t();
        } finally {
          el(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = It();
      if (l !== void 0) {
        var n = l(e);
        if (Ql) {
          el(!0);
          try {
            l(e);
          } finally {
            el(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = og.bind(
        null,
        W,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = It();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = sc(t);
      var e = t.queue, l = Zo.bind(null, W, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: dc,
    useDeferredValue: function(t, e) {
      var l = It();
      return hc(l, t, e);
    },
    useTransition: function() {
      var t = sc(!1);
      return t = Go.bind(
        null,
        W,
        t.queue,
        !0,
        !1
      ), It().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = W, n = It();
      if (it) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = e(), zt === null)
          throw Error(f(349));
        (nt & 127) !== 0 || yo(a, e, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return n.queue = i, Co(vo.bind(null, a, i, t), [
        t
      ]), a.flags |= 2048, Sa(
        9,
        { destroy: void 0 },
        po.bind(
          null,
          a,
          i,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = It(), e = zt.identifierPrefix;
      if (it) {
        var l = Ne, a = we;
        l = (a & ~(1 << 32 - re(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = su++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = ag++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: gc,
    useFormState: Oo,
    useActionState: Oo,
    useOptimistic: function(t) {
      var e = It();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = yc.bind(
        null,
        W,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: ic,
    useCacheRefresh: function() {
      return It().memoizedState = sg.bind(
        null,
        W
      );
    },
    useEffectEvent: function(t) {
      var e = It(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((rt & 2) !== 0)
          throw Error(f(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, pc = {
    readContext: Vt,
    use: ru,
    useCallback: $o,
    useContext: Vt,
    useEffect: rc,
    useImperativeHandle: qo,
    useInsertionEffect: No,
    useLayoutEffect: Ho,
    useMemo: Bo,
    useReducer: du,
    useRef: Do,
    useState: function() {
      return du(Ve);
    },
    useDebugValue: dc,
    useDeferredValue: function(t, e) {
      var l = Ct();
      return Lo(
        l,
        vt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = du(Ve)[0], e = Ct().memoizedState;
      return [
        typeof t == "boolean" ? t : cn(t),
        e
      ];
    },
    useSyncExternalStore: go,
    useId: Qo,
    useHostTransitionStatus: gc,
    useFormState: Uo,
    useActionState: Uo,
    useOptimistic: function(t, e) {
      var l = Ct();
      return Eo(l, vt, t, e);
    },
    useMemoCache: ic,
    useCacheRefresh: Vo
  };
  pc.useEffectEvent = wo;
  var Fo = {
    readContext: Vt,
    use: ru,
    useCallback: $o,
    useContext: Vt,
    useEffect: rc,
    useImperativeHandle: qo,
    useInsertionEffect: No,
    useLayoutEffect: Ho,
    useMemo: Bo,
    useReducer: fc,
    useRef: Do,
    useState: function() {
      return fc(Ve);
    },
    useDebugValue: dc,
    useDeferredValue: function(t, e) {
      var l = Ct();
      return vt === null ? hc(l, t, e) : Lo(
        l,
        vt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = fc(Ve)[0], e = Ct().memoizedState;
      return [
        typeof t == "boolean" ? t : cn(t),
        e
      ];
    },
    useSyncExternalStore: go,
    useId: Qo,
    useHostTransitionStatus: gc,
    useFormState: Ro,
    useActionState: Ro,
    useOptimistic: function(t, e) {
      var l = Ct();
      return vt !== null ? Eo(l, vt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: ic,
    useCacheRefresh: Vo
  };
  Fo.useEffectEvent = wo;
  function vc(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : M({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Sc = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = ve(), n = sl(a);
      n.payload = e, l != null && (n.callback = l), e = ol(t, n, a), e !== null && (ce(e, t, a), ln(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = ve(), n = sl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = ol(t, n, a), e !== null && (ce(e, t, a), ln(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = ve(), a = sl(l);
      a.tag = 2, e != null && (a.callback = e), e = ol(t, a, l), e !== null && (ce(e, t, l), ln(e, t, l));
    }
  };
  function Wo(t, e, l, a, n, i, o) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, i, o) : e.prototype && e.prototype.isPureReactComponent ? !Ja(l, a) || !Ja(n, i) : !0;
  }
  function Io(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && Sc.enqueueReplaceState(e, e.state, null);
  }
  function Vl(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = M({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function Po(t) {
    Kn(t);
  }
  function tr(t) {
    console.error(t);
  }
  function er(t) {
    Kn(t);
  }
  function yu(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function lr(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function bc(t, e, l) {
    return l = sl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      yu(t, e);
    }, l;
  }
  function ar(t) {
    return t = sl(t), t.tag = 3, t;
  }
  function nr(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      t.payload = function() {
        return n(i);
      }, t.callback = function() {
        lr(e, l, a);
      };
    }
    var o = l.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (t.callback = function() {
      lr(e, l, a), typeof n != "function" && (yl === null ? yl = /* @__PURE__ */ new Set([this]) : yl.add(this));
      var h = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function rg(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && ra(
        e,
        l,
        n,
        !0
      ), l = me.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
            return Oe === null ? Uu() : l.alternate === null && xt === 0 && (xt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === au ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), Vc(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === au ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), Vc(t, a, n)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return Vc(t, a, n), Uu(), !1;
    }
    if (it)
      return e = me.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Bi && (t = Error(f(422), { cause: a }), Wa(ze(t, l)))) : (a !== Bi && (e = Error(f(423), {
        cause: a
      }), Wa(
        ze(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = ze(a, l), n = bc(
        t.stateNode,
        a,
        n
      ), Fi(t, n), xt !== 4 && (xt = 2)), !1;
    var i = Error(f(520), { cause: a });
    if (i = ze(i, l), pn === null ? pn = [i] : pn.push(i), xt !== 4 && (xt = 2), e === null) return !0;
    a = ze(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = bc(l.stateNode, a, t), Fi(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (yl === null || !yl.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = ar(n), nr(
              n,
              t,
              l,
              a
            ), Fi(l, n), !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Ec = Error(f(461)), jt = !1;
  function Zt(t, e, l, a) {
    e.child = t === null ? co(e, null, l, a) : Xl(
      e,
      t.child,
      l,
      a
    );
  }
  function ur(t, e, l, a, n) {
    l = l.render;
    var i = e.ref;
    if ("ref" in a) {
      var o = {};
      for (var h in a)
        h !== "ref" && (o[h] = a[h]);
    } else o = a;
    return Bl(e), a = lc(
      t,
      e,
      l,
      o,
      i,
      n
    ), h = ac(), t !== null && !jt ? (nc(t, e, n), Ze(t, e, n)) : (it && h && qi(e), e.flags |= 1, Zt(t, e, a, n), e.child);
  }
  function ir(t, e, l, a, n) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !Ni(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, cr(
        t,
        e,
        i,
        a,
        n
      )) : (t = Wn(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !xc(t, n)) {
      var o = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Ja, l(o, a) && t.ref === e.ref)
        return Ze(t, e, n);
    }
    return e.flags |= 1, t = Le(i, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function cr(t, e, l, a, n) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (Ja(i, a) && t.ref === e.ref)
        if (jt = !1, e.pendingProps = a = i, xc(t, n))
          (t.flags & 131072) !== 0 && (jt = !0);
        else
          return e.lanes = t.lanes, Ze(t, e, n);
    }
    return Tc(
      t,
      e,
      l,
      a,
      n
    );
  }
  function fr(t, e, l, a) {
    var n = a.children, i = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, t !== null) {
          for (a = e.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~i;
        } else a = 0, e.child = null;
        return sr(
          t,
          e,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && eu(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? oo(e, i) : Ii(), ro(e);
      else
        return a = e.lanes = 536870912, sr(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (eu(e, i.cachePool), oo(e, i), dl(), e.memoizedState = null) : (t !== null && eu(e, null), Ii(), dl());
    return Zt(t, e, n, l), e.child;
  }
  function on(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function sr(t, e, l, a, n) {
    var i = Zi();
    return i = i === null ? null : { parent: Nt._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && eu(e, null), Ii(), ro(e), t !== null && ra(t, e, a, !0), e.childLanes = n, null;
  }
  function pu(t, e) {
    return e = Su(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function or(t, e, l) {
    return Xl(e, t.child, null, l), t = pu(e, e.pendingProps), t.flags |= 2, ge(e), e.memoizedState = null, t;
  }
  function dg(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (it) {
        if (a.mode === "hidden")
          return t = pu(e, a), e.lanes = 536870912, on(null, t);
        if (tc(e), (t = At) ? (t = Td(
          t,
          Me
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: nl !== null ? { id: we, overflow: Ne } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Zs(t), l.return = e, e.child = l, Qt = e, At = null)) : t = null, t === null) throw il(e);
        return e.lanes = 536870912, null;
      }
      return pu(e, a);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var o = i.dehydrated;
      if (tc(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = or(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(f(558));
      else if (jt || ra(t, e, l, !1), n = (l & t.childLanes) !== 0, jt || n) {
        if (a = zt, a !== null && (o = Pf(a, l), o !== 0 && o !== i.retryLane))
          throw i.retryLane = o, Hl(t, o), ce(a, t, o), Ec;
        Uu(), e = or(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, At = Ue(o.nextSibling), Qt = e, it = !0, ul = null, Me = !1, t !== null && ks(e, t), e = pu(e, a), e.flags |= 4096;
      return e;
    }
    return t = Le(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function vu(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(f(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Tc(t, e, l, a, n) {
    return Bl(e), l = lc(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = ac(), t !== null && !jt ? (nc(t, e, n), Ze(t, e, n)) : (it && a && qi(e), e.flags |= 1, Zt(t, e, l, n), e.child);
  }
  function rr(t, e, l, a, n, i) {
    return Bl(e), e.updateQueue = null, l = mo(
      e,
      a,
      l,
      n
    ), ho(t), a = ac(), t !== null && !jt ? (nc(t, e, i), Ze(t, e, i)) : (it && a && qi(e), e.flags |= 1, Zt(t, e, l, i), e.child);
  }
  function dr(t, e, l, a, n) {
    if (Bl(e), e.stateNode === null) {
      var i = ca, o = l.contextType;
      typeof o == "object" && o !== null && (i = Vt(o)), i = new l(a, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Sc, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = a, i.state = e.memoizedState, i.refs = {}, Ji(e), o = l.contextType, i.context = typeof o == "object" && o !== null ? Vt(o) : ca, i.state = e.memoizedState, o = l.getDerivedStateFromProps, typeof o == "function" && (vc(
        e,
        l,
        o,
        a
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (o = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), o !== i.state && Sc.enqueueReplaceState(i, i.state, null), nn(e, a, i, n), an(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      i = e.stateNode;
      var h = e.memoizedProps, g = Vl(l, h);
      i.props = g;
      var z = i.context, U = l.contextType;
      o = ca, typeof U == "object" && U !== null && (o = Vt(U));
      var C = l.getDerivedStateFromProps;
      U = typeof C == "function" || typeof i.getSnapshotBeforeUpdate == "function", h = e.pendingProps !== h, U || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (h || z !== o) && Io(
        e,
        i,
        a,
        o
      ), fl = !1;
      var _ = e.memoizedState;
      i.state = _, nn(e, a, i, n), an(), z = e.memoizedState, h || _ !== z || fl ? (typeof C == "function" && (vc(
        e,
        l,
        C,
        a
      ), z = e.memoizedState), (g = fl || Wo(
        e,
        l,
        g,
        a,
        _,
        z,
        o
      )) ? (U || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = z), i.props = a, i.state = z, i.context = o, a = g) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      i = e.stateNode, ki(t, e), o = e.memoizedProps, U = Vl(l, o), i.props = U, C = e.pendingProps, _ = i.context, z = l.contextType, g = ca, typeof z == "object" && z !== null && (g = Vt(z)), h = l.getDerivedStateFromProps, (z = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o !== C || _ !== g) && Io(
        e,
        i,
        a,
        g
      ), fl = !1, _ = e.memoizedState, i.state = _, nn(e, a, i, n), an();
      var A = e.memoizedState;
      o !== C || _ !== A || fl || t !== null && t.dependencies !== null && Pn(t.dependencies) ? (typeof h == "function" && (vc(
        e,
        l,
        h,
        a
      ), A = e.memoizedState), (U = fl || Wo(
        e,
        l,
        U,
        a,
        _,
        A,
        g
      ) || t !== null && t.dependencies !== null && Pn(t.dependencies)) ? (z || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, A, g), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        A,
        g
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && _ === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && _ === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = A), i.props = a, i.state = A, i.context = g, a = U) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && _ === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && _ === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return i = a, vu(t, e), a = (e.flags & 128) !== 0, i || a ? (i = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && a ? (e.child = Xl(
      e,
      t.child,
      null,
      n
    ), e.child = Xl(
      e,
      null,
      l,
      n
    )) : Zt(t, e, l, n), e.memoizedState = i.state, t = e.child) : t = Ze(
      t,
      e,
      n
    ), t;
  }
  function hr(t, e, l, a) {
    return ql(), e.flags |= 256, Zt(t, e, l, a), e.child;
  }
  var zc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function _c(t) {
    return { baseLanes: t, cachePool: eo() };
  }
  function Ac(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= pe), t;
  }
  function mr(t, e, l) {
    var a = e.pendingProps, n = !1, i = (e.flags & 128) !== 0, o;
    if ((o = i) || (o = t !== null && t.memoizedState === null ? !1 : (Dt.current & 2) !== 0), o && (n = !0, e.flags &= -129), o = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (it) {
        if (n ? rl(e) : dl(), (t = At) ? (t = Td(
          t,
          Me
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: nl !== null ? { id: we, overflow: Ne } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Zs(t), l.return = e, e.child = l, Qt = e, At = null)) : t = null, t === null) throw il(e);
        return ff(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      var h = a.children;
      return a = a.fallback, n ? (dl(), n = e.mode, h = Su(
        { mode: "hidden", children: h },
        n
      ), a = jl(
        a,
        n,
        l,
        null
      ), h.return = e, a.return = e, h.sibling = a, e.child = h, a = e.child, a.memoizedState = _c(l), a.childLanes = Ac(
        t,
        o,
        l
      ), e.memoizedState = zc, on(null, a)) : (rl(e), Mc(e, h));
    }
    var g = t.memoizedState;
    if (g !== null && (h = g.dehydrated, h !== null)) {
      if (i)
        e.flags & 256 ? (rl(e), e.flags &= -257, e = Oc(
          t,
          e,
          l
        )) : e.memoizedState !== null ? (dl(), e.child = t.child, e.flags |= 128, e = null) : (dl(), h = a.fallback, n = e.mode, a = Su(
          { mode: "visible", children: a.children },
          n
        ), h = jl(
          h,
          n,
          l,
          null
        ), h.flags |= 2, a.return = e, h.return = e, a.sibling = h, e.child = a, Xl(
          e,
          t.child,
          null,
          l
        ), a = e.child, a.memoizedState = _c(l), a.childLanes = Ac(
          t,
          o,
          l
        ), e.memoizedState = zc, e = on(null, a));
      else if (rl(e), ff(h)) {
        if (o = h.nextSibling && h.nextSibling.dataset, o) var z = o.dgst;
        o = z, a = Error(f(419)), a.stack = "", a.digest = o, Wa({ value: a, source: null, stack: null }), e = Oc(
          t,
          e,
          l
        );
      } else if (jt || ra(t, e, l, !1), o = (l & t.childLanes) !== 0, jt || o) {
        if (o = zt, o !== null && (a = Pf(o, l), a !== 0 && a !== g.retryLane))
          throw g.retryLane = a, Hl(t, a), ce(o, t, a), Ec;
        cf(h) || Uu(), e = Oc(
          t,
          e,
          l
        );
      } else
        cf(h) ? (e.flags |= 192, e.child = t.child, e = null) : (t = g.treeContext, At = Ue(
          h.nextSibling
        ), Qt = e, it = !0, ul = null, Me = !1, t !== null && ks(e, t), e = Mc(
          e,
          a.children
        ), e.flags |= 4096);
      return e;
    }
    return n ? (dl(), h = a.fallback, n = e.mode, g = t.child, z = g.sibling, a = Le(g, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = g.subtreeFlags & 65011712, z !== null ? h = Le(
      z,
      h
    ) : (h = jl(
      h,
      n,
      l,
      null
    ), h.flags |= 2), h.return = e, a.return = e, a.sibling = h, e.child = a, on(null, a), a = e.child, h = t.child.memoizedState, h === null ? h = _c(l) : (n = h.cachePool, n !== null ? (g = Nt._currentValue, n = n.parent !== g ? { parent: g, pool: g } : n) : n = eo(), h = {
      baseLanes: h.baseLanes | l,
      cachePool: n
    }), a.memoizedState = h, a.childLanes = Ac(
      t,
      o,
      l
    ), e.memoizedState = zc, on(t.child, a)) : (rl(e), l = t.child, t = l.sibling, l = Le(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (o = e.deletions, o === null ? (e.deletions = [t], e.flags |= 16) : o.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Mc(t, e) {
    return e = Su(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Su(t, e) {
    return t = he(22, t, null, e), t.lanes = 0, t;
  }
  function Oc(t, e, l) {
    return Xl(e, t.child, null, l), t = Mc(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function gr(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Yi(t.return, e, l);
  }
  function Uc(t, e, l, a, n, i) {
    var o = t.memoizedState;
    o === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: i
    } : (o.isBackwards = e, o.rendering = null, o.renderingStartTime = 0, o.last = a, o.tail = l, o.tailMode = n, o.treeForkCount = i);
  }
  function yr(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var o = Dt.current, h = (o & 2) !== 0;
    if (h ? (o = o & 1 | 2, e.flags |= 128) : o &= 1, $(Dt, o), Zt(t, e, a, l), a = it ? Fa : 0, !h && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && gr(t, l, e);
        else if (t.tag === 19)
          gr(t, l, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (n) {
      case "forwards":
        for (l = e.child, n = null; l !== null; )
          t = l.alternate, t !== null && cu(t) === null && (n = l), l = l.sibling;
        l = n, l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), Uc(
          e,
          !1,
          n,
          l,
          i,
          a
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && cu(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        Uc(
          e,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        Uc(
          e,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function Ze(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), gl |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (ra(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(f(153));
    if (e.child !== null) {
      for (t = e.child, l = Le(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = Le(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function xc(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Pn(t)));
  }
  function hg(t, e, l) {
    switch (e.tag) {
      case 3:
        Wt(e, e.stateNode.containerInfo), cl(e, Nt, t.memoizedState.cache), ql();
        break;
      case 27:
      case 5:
        Ha(e);
        break;
      case 4:
        Wt(e, e.stateNode.containerInfo);
        break;
      case 10:
        cl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, tc(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null)
          return a.dehydrated !== null ? (rl(e), e.flags |= 128, null) : (l & e.child.childLanes) !== 0 ? mr(t, e, l) : (rl(e), t = Ze(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        rl(e);
        break;
      case 19:
        var n = (t.flags & 128) !== 0;
        if (a = (l & e.childLanes) !== 0, a || (ra(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return yr(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), $(Dt, Dt.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, fr(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        cl(e, Nt, t.memoizedState.cache);
    }
    return Ze(t, e, l);
  }
  function pr(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        jt = !0;
      else {
        if (!xc(t, l) && (e.flags & 128) === 0)
          return jt = !1, hg(
            t,
            e,
            l
          );
        jt = (t.flags & 131072) !== 0;
      }
    else
      jt = !1, it && (e.flags & 1048576) !== 0 && Js(e, Fa, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = Gl(e.elementType), e.type = t, typeof t == "function")
            Ni(t) ? (a = Vl(t, a), e.tag = 1, e = dr(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = Tc(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === tt) {
                e.tag = 11, e = ur(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === L) {
                e.tag = 14, e = ir(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              }
            }
            throw e = Pt(t) || t, Error(f(306, e, ""));
          }
        }
        return e;
      case 0:
        return Tc(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = Vl(
          a,
          e.pendingProps
        ), dr(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (Wt(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(f(387));
          a = e.pendingProps;
          var i = e.memoizedState;
          n = i.element, ki(t, e), nn(e, a, null, l);
          var o = e.memoizedState;
          if (a = o.cache, cl(e, Nt, a), a !== i.cache && Xi(
            e,
            [Nt],
            l,
            !0
          ), an(), a = o.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: o.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = hr(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = ze(
                Error(f(424)),
                e
              ), Wa(n), e = hr(
                t,
                e,
                a,
                l
              );
              break t;
            } else {
              switch (t = e.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (At = Ue(t.firstChild), Qt = e, it = !0, ul = null, Me = !0, l = co(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 4096, l = l.sibling;
            }
          else {
            if (ql(), a === n) {
              e = Ze(
                t,
                e,
                l
              );
              break t;
            }
            Zt(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return vu(t, e), t === null ? (l = Ud(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : it || (l = e.type, t = e.pendingProps, a = Hu(
          et.current
        ).createElement(l), a[Xt] = e, a[ee] = t, Kt(a, l, t), Gt(a), e.stateNode = a) : e.memoizedState = Ud(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Ha(e), t === null && it && (a = e.stateNode = Ad(
          e.type,
          e.pendingProps,
          et.current
        ), Qt = e, Me = !0, n = At, bl(e.type) ? (sf = n, At = Ue(a.firstChild)) : At = n), Zt(
          t,
          e,
          e.pendingProps.children,
          l
        ), vu(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && it && ((n = a = At) && (a = Xg(
          a,
          e.type,
          e.pendingProps,
          Me
        ), a !== null ? (e.stateNode = a, Qt = e, At = Ue(a.firstChild), Me = !1, n = !0) : n = !1), n || il(e)), Ha(e), n = e.type, i = e.pendingProps, o = t !== null ? t.memoizedProps : null, a = i.children, af(n, i) ? a = null : o !== null && af(n, o) && (e.flags |= 32), e.memoizedState !== null && (n = lc(
          t,
          e,
          ng,
          null,
          null,
          l
        ), An._currentValue = n), vu(t, e), Zt(t, e, a, l), e.child;
      case 6:
        return t === null && it && ((t = l = At) && (l = Qg(
          l,
          e.pendingProps,
          Me
        ), l !== null ? (e.stateNode = l, Qt = e, At = null, t = !0) : t = !1), t || il(e)), null;
      case 13:
        return mr(t, e, l);
      case 4:
        return Wt(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Xl(
          e,
          null,
          a,
          l
        ) : Zt(t, e, a, l), e.child;
      case 11:
        return ur(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return Zt(
          t,
          e,
          e.pendingProps,
          l
        ), e.child;
      case 8:
        return Zt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return Zt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return a = e.pendingProps, cl(e, e.type, a.value), Zt(t, e, a.children, l), e.child;
      case 9:
        return n = e.type._context, a = e.pendingProps.children, Bl(e), n = Vt(n), a = a(n), e.flags |= 1, Zt(t, e, a, l), e.child;
      case 14:
        return ir(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return cr(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return yr(t, e, l);
      case 31:
        return dg(t, e, l);
      case 22:
        return fr(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return Bl(e), a = Vt(Nt), t === null ? (n = Zi(), n === null && (n = zt, i = Qi(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), e.memoizedState = { parent: a, cache: n }, Ji(e), cl(e, Nt, n)) : ((t.lanes & l) !== 0 && (ki(t, e), nn(e, null, null, l), an()), n = t.memoizedState, i = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), cl(e, Nt, a)) : (a = i.cache, cl(e, Nt, a), a !== n.cache && Xi(
          e,
          [Nt],
          l,
          !0
        ))), Zt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function Ke(t) {
    t.flags |= 4;
  }
  function Rc(t, e, l, a, n) {
    if ((e = (t.mode & 32) !== 0) && (e = !1), e) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Qr()) t.flags |= 8192;
        else
          throw Yl = au, Ki;
    } else t.flags &= -16777217;
  }
  function vr(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !wd(e))
      if (Qr()) t.flags |= 8192;
      else
        throw Yl = au, Ki;
  }
  function bu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Ff() : 536870912, t.lanes |= e, za |= e);
  }
  function rn(t, e) {
    if (!it)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
          break;
        case "collapsed":
          l = t.tail;
          for (var a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
      }
  }
  function Mt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 65011712, a |= n.flags & 65011712, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function mg(t, e, l) {
    var a = e.pendingProps;
    switch ($i(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Mt(e), null;
      case 1:
        return Mt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Xe(Nt), Rt(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (oa(e) ? Ke(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Li())), Mt(e), null;
      case 26:
        var n = e.type, i = e.memoizedState;
        return t === null ? (Ke(e), i !== null ? (Mt(e), vr(e, i)) : (Mt(e), Rc(
          e,
          n,
          null,
          a,
          l
        ))) : i ? i !== t.memoizedState ? (Ke(e), Mt(e), vr(e, i)) : (Mt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Ke(e), Mt(e), Rc(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (Dn(e), l = et.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Ke(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(f(166));
            return Mt(e), null;
          }
          t = G.current, oa(e) ? Fs(e) : (t = Ad(n, a, l), e.stateNode = t, Ke(e));
        }
        return Mt(e), null;
      case 5:
        if (Dn(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Ke(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(f(166));
            return Mt(e), null;
          }
          if (i = G.current, oa(e))
            Fs(e);
          else {
            var o = Hu(
              et.current
            );
            switch (i) {
              case 1:
                i = o.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                i = o.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    i = o.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    i = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    i = o.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof a.is == "string" ? o.createElement("select", {
                      is: a.is
                    }) : o.createElement("select"), a.multiple ? i.multiple = !0 : a.size && (i.size = a.size);
                    break;
                  default:
                    i = typeof a.is == "string" ? o.createElement(n, { is: a.is }) : o.createElement(n);
                }
            }
            i[Xt] = e, i[ee] = a;
            t: for (o = e.child; o !== null; ) {
              if (o.tag === 5 || o.tag === 6)
                i.appendChild(o.stateNode);
              else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                o.child.return = o, o = o.child;
                continue;
              }
              if (o === e) break t;
              for (; o.sibling === null; ) {
                if (o.return === null || o.return === e)
                  break t;
                o = o.return;
              }
              o.sibling.return = o.return, o = o.sibling;
            }
            e.stateNode = i;
            t: switch (Kt(i, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && Ke(e);
          }
        }
        return Mt(e), Rc(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Ke(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(f(166));
          if (t = et.current, oa(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = Qt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[Xt] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || md(t.nodeValue, l)), t || il(e, !0);
          } else
            t = Hu(t).createTextNode(
              a
            ), t[Xt] = e, e.stateNode = t;
        }
        return Mt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = oa(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(f(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[Xt] = e;
            } else
              ql(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Mt(e), t = !1;
          } else
            l = Li(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (ge(e), e) : (ge(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(f(558));
        }
        return Mt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = oa(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(f(317));
              n[Xt] = e;
            } else
              ql(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Mt(e), n = !1;
          } else
            n = Li(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (ge(e), e) : (ge(e), null);
        }
        return ge(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), bu(e, e.updateQueue), Mt(e), null);
      case 4:
        return Rt(), t === null && Ic(e.stateNode.containerInfo), Mt(e), null;
      case 10:
        return Xe(e.type), Mt(e), null;
      case 19:
        if (w(Dt), a = e.memoizedState, a === null) return Mt(e), null;
        if (n = (e.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) rn(a, !1);
          else {
            if (xt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = cu(t), i !== null) {
                  for (e.flags |= 128, rn(a, !1), t = i.updateQueue, e.updateQueue = t, bu(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    Vs(l, t), l = l.sibling;
                  return $(
                    Dt,
                    Dt.current & 1 | 2
                  ), it && Ge(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && se() > Au && (e.flags |= 128, n = !0, rn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = cu(i), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, bu(e, t), rn(a, !0), a.tail === null && a.tailMode === "hidden" && !i.alternate && !it)
                return Mt(e), null;
            } else
              2 * se() - a.renderingStartTime > Au && l !== 536870912 && (e.flags |= 128, n = !0, rn(a, !1), e.lanes = 4194304);
          a.isBackwards ? (i.sibling = e.child, e.child = i) : (t = a.last, t !== null ? t.sibling = i : e.child = i, a.last = i);
        }
        return a.tail !== null ? (t = a.tail, a.rendering = t, a.tail = t.sibling, a.renderingStartTime = se(), t.sibling = null, l = Dt.current, $(
          Dt,
          n ? l & 1 | 2 : l & 1
        ), it && Ge(e, a.treeForkCount), t) : (Mt(e), null);
      case 22:
      case 23:
        return ge(e), Pi(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Mt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Mt(e), l = e.updateQueue, l !== null && bu(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && w(Ll), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Xe(Nt), Mt(e), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(f(156, e.tag));
  }
  function gg(t, e) {
    switch ($i(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Xe(Nt), Rt(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Dn(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (ge(e), e.alternate === null)
            throw Error(f(340));
          ql();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (ge(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(f(340));
          ql();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return w(Dt), null;
      case 4:
        return Rt(), null;
      case 10:
        return Xe(e.type), null;
      case 22:
      case 23:
        return ge(e), Pi(), t !== null && w(Ll), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Xe(Nt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Sr(t, e) {
    switch ($i(e), e.tag) {
      case 3:
        Xe(Nt), Rt();
        break;
      case 26:
      case 27:
      case 5:
        Dn(e);
        break;
      case 4:
        Rt();
        break;
      case 31:
        e.memoizedState !== null && ge(e);
        break;
      case 13:
        ge(e);
        break;
      case 19:
        w(Dt);
        break;
      case 10:
        Xe(e.type);
        break;
      case 22:
      case 23:
        ge(e), Pi(), t !== null && w(Ll);
        break;
      case 24:
        Xe(Nt);
    }
  }
  function dn(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var i = l.create, o = l.inst;
            a = i(), o.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (h) {
      yt(e, e.return, h);
    }
  }
  function hl(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & t) === t) {
            var o = a.inst, h = o.destroy;
            if (h !== void 0) {
              o.destroy = void 0, n = e;
              var g = l, z = h;
              try {
                z();
              } catch (U) {
                yt(
                  n,
                  g,
                  U
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (U) {
      yt(e, e.return, U);
    }
  }
  function br(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        so(e, l);
      } catch (a) {
        yt(t, t.return, a);
      }
    }
  }
  function Er(t, e, l) {
    l.props = Vl(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      yt(t, e, a);
    }
  }
  function hn(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(a) : l.current = a;
      }
    } catch (n) {
      yt(t, e, n);
    }
  }
  function He(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          yt(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          yt(t, e, n);
        }
      else l.current = null;
  }
  function Tr(t) {
    var e = t.type, l = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      yt(t, t.return, n);
    }
  }
  function Dc(t, e, l) {
    try {
      var a = t.stateNode;
      qg(a, t.type, l, e), a[ee] = e;
    } catch (n) {
      yt(t, t.return, n);
    }
  }
  function zr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && bl(t.type) || t.tag === 4;
  }
  function Cc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || zr(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && bl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function wc(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      t = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(t, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(t), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = $e));
    else if (a !== 4 && (a === 27 && bl(t.type) && (l = t.stateNode, e = null), t = t.child, t !== null))
      for (wc(t, e, l), t = t.sibling; t !== null; )
        wc(t, e, l), t = t.sibling;
  }
  function Eu(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      t = t.stateNode, e ? l.insertBefore(t, e) : l.appendChild(t);
    else if (a !== 4 && (a === 27 && bl(t.type) && (l = t.stateNode), t = t.child, t !== null))
      for (Eu(t, e, l), t = t.sibling; t !== null; )
        Eu(t, e, l), t = t.sibling;
  }
  function _r(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      Kt(e, a, l), e[Xt] = t, e[ee] = l;
    } catch (i) {
      yt(t, t.return, i);
    }
  }
  var Je = !1, qt = !1, Nc = !1, Ar = typeof WeakSet == "function" ? WeakSet : Set, Yt = null;
  function yg(t, e) {
    if (t = t.containerInfo, ef = Yu, t = js(t), Oi(t)) {
      if ("selectionStart" in t)
        var l = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          l = (l = t.ownerDocument) && l.defaultView || window;
          var a = l.getSelection && l.getSelection();
          if (a && a.rangeCount !== 0) {
            l = a.anchorNode;
            var n = a.anchorOffset, i = a.focusNode;
            a = a.focusOffset;
            try {
              l.nodeType, i.nodeType;
            } catch {
              l = null;
              break t;
            }
            var o = 0, h = -1, g = -1, z = 0, U = 0, C = t, _ = null;
            e: for (; ; ) {
              for (var A; C !== l || n !== 0 && C.nodeType !== 3 || (h = o + n), C !== i || a !== 0 && C.nodeType !== 3 || (g = o + a), C.nodeType === 3 && (o += C.nodeValue.length), (A = C.firstChild) !== null; )
                _ = C, C = A;
              for (; ; ) {
                if (C === t) break e;
                if (_ === l && ++z === n && (h = o), _ === i && ++U === a && (g = o), (A = C.nextSibling) !== null) break;
                C = _, _ = C.parentNode;
              }
              C = A;
            }
            l = h === -1 || g === -1 ? null : { start: h, end: g };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (lf = { focusedElem: t, selectionRange: l }, Yu = !1, Yt = e; Yt !== null; )
      if (e = Yt, t = e.child, (e.subtreeFlags & 1028) !== 0 && t !== null)
        t.return = e, Yt = t;
      else
        for (; Yt !== null; ) {
          switch (e = Yt, i = e.alternate, t = e.flags, e.tag) {
            case 0:
              if ((t & 4) !== 0 && (t = e.updateQueue, t = t !== null ? t.events : null, t !== null))
                for (l = 0; l < t.length; l++)
                  n = t[l], n.ref.impl = n.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && i !== null) {
                t = void 0, l = e, n = i.memoizedProps, i = i.memoizedState, a = l.stateNode;
                try {
                  var B = Vl(
                    l.type,
                    n
                  );
                  t = a.getSnapshotBeforeUpdate(
                    B,
                    i
                  ), a.__reactInternalSnapshotBeforeUpdate = t;
                } catch (Z) {
                  yt(
                    l,
                    l.return,
                    Z
                  );
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (t = e.stateNode.containerInfo, l = t.nodeType, l === 9)
                  uf(t);
                else if (l === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      uf(t);
                      break;
                    default:
                      t.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((t & 1024) !== 0) throw Error(f(163));
          }
          if (t = e.sibling, t !== null) {
            t.return = e.return, Yt = t;
            break;
          }
          Yt = e.return;
        }
  }
  function Mr(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Fe(t, l), a & 4 && dn(5, l);
        break;
      case 1:
        if (Fe(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (o) {
              yt(l, l.return, o);
            }
          else {
            var n = Vl(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                n,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (o) {
              yt(
                l,
                l.return,
                o
              );
            }
          }
        a & 64 && br(l), a & 512 && hn(l, l.return);
        break;
      case 3:
        if (Fe(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            so(t, e);
          } catch (o) {
            yt(l, l.return, o);
          }
        }
        break;
      case 27:
        e === null && a & 4 && _r(l);
      case 26:
      case 5:
        Fe(t, l), e === null && a & 4 && Tr(l), a & 512 && hn(l, l.return);
        break;
      case 12:
        Fe(t, l);
        break;
      case 31:
        Fe(t, l), a & 4 && xr(t, l);
        break;
      case 13:
        Fe(t, l), a & 4 && Rr(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Ag.bind(
          null,
          l
        ), Vg(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || Je, !a) {
          e = e !== null && e.memoizedState !== null || qt, n = Je;
          var i = qt;
          Je = a, (qt = e) && !i ? We(
            t,
            l,
            (l.subtreeFlags & 8772) !== 0
          ) : Fe(t, l), Je = n, qt = i;
        }
        break;
      case 30:
        break;
      default:
        Fe(t, l);
    }
  }
  function Or(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Or(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && oi(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ot = null, ae = !1;
  function ke(t, e, l) {
    for (l = l.child; l !== null; )
      Ur(t, e, l), l = l.sibling;
  }
  function Ur(t, e, l) {
    if (oe && typeof oe.onCommitFiberUnmount == "function")
      try {
        oe.onCommitFiberUnmount(ja, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        qt || He(l, e), ke(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        qt || He(l, e);
        var a = Ot, n = ae;
        bl(l.type) && (Ot = l.stateNode, ae = !1), ke(
          t,
          e,
          l
        ), Tn(l.stateNode), Ot = a, ae = n;
        break;
      case 5:
        qt || He(l, e);
      case 6:
        if (a = Ot, n = ae, Ot = null, ke(
          t,
          e,
          l
        ), Ot = a, ae = n, Ot !== null)
          if (ae)
            try {
              (Ot.nodeType === 9 ? Ot.body : Ot.nodeName === "HTML" ? Ot.ownerDocument.body : Ot).removeChild(l.stateNode);
            } catch (i) {
              yt(
                l,
                e,
                i
              );
            }
          else
            try {
              Ot.removeChild(l.stateNode);
            } catch (i) {
              yt(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        Ot !== null && (ae ? (t = Ot, bd(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), Da(t)) : bd(Ot, l.stateNode));
        break;
      case 4:
        a = Ot, n = ae, Ot = l.stateNode.containerInfo, ae = !0, ke(
          t,
          e,
          l
        ), Ot = a, ae = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        hl(2, l, e), qt || hl(4, l, e), ke(
          t,
          e,
          l
        );
        break;
      case 1:
        qt || (He(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Er(
          l,
          e,
          a
        )), ke(
          t,
          e,
          l
        );
        break;
      case 21:
        ke(
          t,
          e,
          l
        );
        break;
      case 22:
        qt = (a = qt) || l.memoizedState !== null, ke(
          t,
          e,
          l
        ), qt = a;
        break;
      default:
        ke(
          t,
          e,
          l
        );
    }
  }
  function xr(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Da(t);
      } catch (l) {
        yt(e, e.return, l);
      }
    }
  }
  function Rr(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Da(t);
      } catch (l) {
        yt(e, e.return, l);
      }
  }
  function pg(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Ar()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Ar()), e;
      default:
        throw Error(f(435, t.tag));
    }
  }
  function Tu(t, e) {
    var l = pg(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Mg.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function ne(t, e) {
    var l = e.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a], i = t, o = e, h = o;
        t: for (; h !== null; ) {
          switch (h.tag) {
            case 27:
              if (bl(h.type)) {
                Ot = h.stateNode, ae = !1;
                break t;
              }
              break;
            case 5:
              Ot = h.stateNode, ae = !1;
              break t;
            case 3:
            case 4:
              Ot = h.stateNode.containerInfo, ae = !0;
              break t;
          }
          h = h.return;
        }
        if (Ot === null) throw Error(f(160));
        Ur(i, o, n), Ot = null, ae = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Dr(e, t), e = e.sibling;
  }
  var De = null;
  function Dr(t, e) {
    var l = t.alternate, a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        ne(e, t), ue(t), a & 4 && (hl(3, t, t.return), dn(3, t), hl(5, t, t.return));
        break;
      case 1:
        ne(e, t), ue(t), a & 512 && (qt || l === null || He(l, l.return)), a & 64 && Je && (t = t.updateQueue, t !== null && (a = t.callbacks, a !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
        break;
      case 26:
        var n = De;
        if (ne(e, t), ue(t), a & 512 && (qt || l === null || He(l, l.return)), a & 4) {
          var i = l !== null ? l.memoizedState : null;
          if (a = t.memoizedState, l === null)
            if (a === null)
              if (t.stateNode === null) {
                t: {
                  a = t.type, l = t.memoizedProps, n = n.ownerDocument || n;
                  e: switch (a) {
                    case "title":
                      i = n.getElementsByTagName("title")[0], (!i || i[Ba] || i[Xt] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = n.createElement(a), n.head.insertBefore(
                        i,
                        n.querySelector("head > title")
                      )), Kt(i, a, l), i[Xt] = t, Gt(i), a = i;
                      break t;
                    case "link":
                      var o = Dd(
                        "link",
                        "href",
                        n
                      ).get(a + (l.href || ""));
                      if (o) {
                        for (var h = 0; h < o.length; h++)
                          if (i = o[h], i.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && i.getAttribute("rel") === (l.rel == null ? null : l.rel) && i.getAttribute("title") === (l.title == null ? null : l.title) && i.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                            o.splice(h, 1);
                            break e;
                          }
                      }
                      i = n.createElement(a), Kt(i, a, l), n.head.appendChild(i);
                      break;
                    case "meta":
                      if (o = Dd(
                        "meta",
                        "content",
                        n
                      ).get(a + (l.content || ""))) {
                        for (h = 0; h < o.length; h++)
                          if (i = o[h], i.getAttribute("content") === (l.content == null ? null : "" + l.content) && i.getAttribute("name") === (l.name == null ? null : l.name) && i.getAttribute("property") === (l.property == null ? null : l.property) && i.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && i.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                            o.splice(h, 1);
                            break e;
                          }
                      }
                      i = n.createElement(a), Kt(i, a, l), n.head.appendChild(i);
                      break;
                    default:
                      throw Error(f(468, a));
                  }
                  i[Xt] = t, Gt(i), a = i;
                }
                t.stateNode = a;
              } else
                Cd(
                  n,
                  t.type,
                  t.stateNode
                );
            else
              t.stateNode = Rd(
                n,
                a,
                t.memoizedProps
              );
          else
            i !== a ? (i === null ? l.stateNode !== null && (l = l.stateNode, l.parentNode.removeChild(l)) : i.count--, a === null ? Cd(
              n,
              t.type,
              t.stateNode
            ) : Rd(
              n,
              a,
              t.memoizedProps
            )) : a === null && t.stateNode !== null && Dc(
              t,
              t.memoizedProps,
              l.memoizedProps
            );
        }
        break;
      case 27:
        ne(e, t), ue(t), a & 512 && (qt || l === null || He(l, l.return)), l !== null && a & 4 && Dc(
          t,
          t.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (ne(e, t), ue(t), a & 512 && (qt || l === null || He(l, l.return)), t.flags & 32) {
          n = t.stateNode;
          try {
            ta(n, "");
          } catch (B) {
            yt(t, t.return, B);
          }
        }
        a & 4 && t.stateNode != null && (n = t.memoizedProps, Dc(
          t,
          n,
          l !== null ? l.memoizedProps : n
        )), a & 1024 && (Nc = !0);
        break;
      case 6:
        if (ne(e, t), ue(t), a & 4) {
          if (t.stateNode === null)
            throw Error(f(162));
          a = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = a;
          } catch (B) {
            yt(t, t.return, B);
          }
        }
        break;
      case 3:
        if ($u = null, n = De, De = ju(e.containerInfo), ne(e, t), De = n, ue(t), a & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Da(e.containerInfo);
          } catch (B) {
            yt(t, t.return, B);
          }
        Nc && (Nc = !1, Cr(t));
        break;
      case 4:
        a = De, De = ju(
          t.stateNode.containerInfo
        ), ne(e, t), ue(t), De = a;
        break;
      case 12:
        ne(e, t), ue(t);
        break;
      case 31:
        ne(e, t), ue(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Tu(t, a)));
        break;
      case 13:
        ne(e, t), ue(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (_u = se()), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Tu(t, a)));
        break;
      case 22:
        n = t.memoizedState !== null;
        var g = l !== null && l.memoizedState !== null, z = Je, U = qt;
        if (Je = z || n, qt = U || g, ne(e, t), qt = U, Je = z, ue(t), a & 8192)
          t: for (e = t.stateNode, e._visibility = n ? e._visibility & -2 : e._visibility | 1, n && (l === null || g || Je || qt || Zl(t)), l = null, e = t; ; ) {
            if (e.tag === 5 || e.tag === 26) {
              if (l === null) {
                g = l = e;
                try {
                  if (i = g.stateNode, n)
                    o = i.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none";
                  else {
                    h = g.stateNode;
                    var C = g.memoizedProps.style, _ = C != null && C.hasOwnProperty("display") ? C.display : null;
                    h.style.display = _ == null || typeof _ == "boolean" ? "" : ("" + _).trim();
                  }
                } catch (B) {
                  yt(g, g.return, B);
                }
              }
            } else if (e.tag === 6) {
              if (l === null) {
                g = e;
                try {
                  g.stateNode.nodeValue = n ? "" : g.memoizedProps;
                } catch (B) {
                  yt(g, g.return, B);
                }
              }
            } else if (e.tag === 18) {
              if (l === null) {
                g = e;
                try {
                  var A = g.stateNode;
                  n ? Ed(A, !0) : Ed(g.stateNode, !1);
                } catch (B) {
                  yt(g, g.return, B);
                }
              }
            } else if ((e.tag !== 22 && e.tag !== 23 || e.memoizedState === null || e === t) && e.child !== null) {
              e.child.return = e, e = e.child;
              continue;
            }
            if (e === t) break t;
            for (; e.sibling === null; ) {
              if (e.return === null || e.return === t) break t;
              l === e && (l = null), e = e.return;
            }
            l === e && (l = null), e.sibling.return = e.return, e = e.sibling;
          }
        a & 4 && (a = t.updateQueue, a !== null && (l = a.retryQueue, l !== null && (a.retryQueue = null, Tu(t, l))));
        break;
      case 19:
        ne(e, t), ue(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Tu(t, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        ne(e, t), ue(t);
    }
  }
  function ue(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (zr(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var n = l.stateNode, i = Cc(t);
            Eu(t, i, n);
            break;
          case 5:
            var o = l.stateNode;
            l.flags & 32 && (ta(o, ""), l.flags &= -33);
            var h = Cc(t);
            Eu(t, h, o);
            break;
          case 3:
          case 4:
            var g = l.stateNode.containerInfo, z = Cc(t);
            wc(
              t,
              z,
              g
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (U) {
        yt(t, t.return, U);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Cr(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Cr(e), e.tag === 5 && e.flags & 1024 && e.stateNode.reset(), t = t.sibling;
      }
  }
  function Fe(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Mr(t, e.alternate, e), e = e.sibling;
  }
  function Zl(t) {
    for (t = t.child; t !== null; ) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          hl(4, e, e.return), Zl(e);
          break;
        case 1:
          He(e, e.return);
          var l = e.stateNode;
          typeof l.componentWillUnmount == "function" && Er(
            e,
            e.return,
            l
          ), Zl(e);
          break;
        case 27:
          Tn(e.stateNode);
        case 26:
        case 5:
          He(e, e.return), Zl(e);
          break;
        case 22:
          e.memoizedState === null && Zl(e);
          break;
        case 30:
          Zl(e);
          break;
        default:
          Zl(e);
      }
      t = t.sibling;
    }
  }
  function We(t, e, l) {
    for (l = l && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, i = e, o = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          We(
            n,
            i,
            l
          ), dn(4, i);
          break;
        case 1:
          if (We(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (z) {
              yt(a, a.return, z);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var h = a.stateNode;
            try {
              var g = n.shared.hiddenCallbacks;
              if (g !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < g.length; n++)
                  fo(g[n], h);
            } catch (z) {
              yt(a, a.return, z);
            }
          }
          l && o & 64 && br(i), hn(i, i.return);
          break;
        case 27:
          _r(i);
        case 26:
        case 5:
          We(
            n,
            i,
            l
          ), l && a === null && o & 4 && Tr(i), hn(i, i.return);
          break;
        case 12:
          We(
            n,
            i,
            l
          );
          break;
        case 31:
          We(
            n,
            i,
            l
          ), l && o & 4 && xr(n, i);
          break;
        case 13:
          We(
            n,
            i,
            l
          ), l && o & 4 && Rr(n, i);
          break;
        case 22:
          i.memoizedState === null && We(
            n,
            i,
            l
          ), hn(i, i.return);
          break;
        case 30:
          break;
        default:
          We(
            n,
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Hc(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Ia(l));
  }
  function jc(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Ia(t));
  }
  function Ce(t, e, l, a) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        wr(
          t,
          e,
          l,
          a
        ), e = e.sibling;
  }
  function wr(t, e, l, a) {
    var n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ce(
          t,
          e,
          l,
          a
        ), n & 2048 && dn(9, e);
        break;
      case 1:
        Ce(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        Ce(
          t,
          e,
          l,
          a
        ), n & 2048 && (t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Ia(t)));
        break;
      case 12:
        if (n & 2048) {
          Ce(
            t,
            e,
            l,
            a
          ), t = e.stateNode;
          try {
            var i = e.memoizedProps, o = i.id, h = i.onPostCommit;
            typeof h == "function" && h(
              o,
              e.alternate === null ? "mount" : "update",
              t.passiveEffectDuration,
              -0
            );
          } catch (g) {
            yt(e, e.return, g);
          }
        } else
          Ce(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        Ce(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        Ce(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = e.stateNode, o = e.alternate, e.memoizedState !== null ? i._visibility & 2 ? Ce(
          t,
          e,
          l,
          a
        ) : mn(t, e) : i._visibility & 2 ? Ce(
          t,
          e,
          l,
          a
        ) : (i._visibility |= 2, ba(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        )), n & 2048 && Hc(o, e);
        break;
      case 24:
        Ce(
          t,
          e,
          l,
          a
        ), n & 2048 && jc(e.alternate, e);
        break;
      default:
        Ce(
          t,
          e,
          l,
          a
        );
    }
  }
  function ba(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, o = e, h = l, g = a, z = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          ba(
            i,
            o,
            h,
            g,
            n
          ), dn(8, o);
          break;
        case 23:
          break;
        case 22:
          var U = o.stateNode;
          o.memoizedState !== null ? U._visibility & 2 ? ba(
            i,
            o,
            h,
            g,
            n
          ) : mn(
            i,
            o
          ) : (U._visibility |= 2, ba(
            i,
            o,
            h,
            g,
            n
          )), n && z & 2048 && Hc(
            o.alternate,
            o
          );
          break;
        case 24:
          ba(
            i,
            o,
            h,
            g,
            n
          ), n && z & 2048 && jc(o.alternate, o);
          break;
        default:
          ba(
            i,
            o,
            h,
            g,
            n
          );
      }
      e = e.sibling;
    }
  }
  function mn(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            mn(l, a), n & 2048 && Hc(
              a.alternate,
              a
            );
            break;
          case 24:
            mn(l, a), n & 2048 && jc(a.alternate, a);
            break;
          default:
            mn(l, a);
        }
        e = e.sibling;
      }
  }
  var gn = 8192;
  function Ea(t, e, l) {
    if (t.subtreeFlags & gn)
      for (t = t.child; t !== null; )
        Nr(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function Nr(t, e, l) {
    switch (t.tag) {
      case 26:
        Ea(
          t,
          e,
          l
        ), t.flags & gn && t.memoizedState !== null && ay(
          l,
          De,
          t.memoizedState,
          t.memoizedProps
        );
        break;
      case 5:
        Ea(
          t,
          e,
          l
        );
        break;
      case 3:
      case 4:
        var a = De;
        De = ju(t.stateNode.containerInfo), Ea(
          t,
          e,
          l
        ), De = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = gn, gn = 16777216, Ea(
          t,
          e,
          l
        ), gn = a) : Ea(
          t,
          e,
          l
        ));
        break;
      default:
        Ea(
          t,
          e,
          l
        );
    }
  }
  function Hr(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function yn(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Yt = a, qr(
            a,
            t
          );
        }
      Hr(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        jr(t), t = t.sibling;
  }
  function jr(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        yn(t), t.flags & 2048 && hl(9, t, t.return);
        break;
      case 3:
        yn(t);
        break;
      case 12:
        yn(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, zu(t)) : yn(t);
        break;
      default:
        yn(t);
    }
  }
  function zu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Yt = a, qr(
            a,
            t
          );
        }
      Hr(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          hl(8, e, e.return), zu(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, zu(e));
          break;
        default:
          zu(e);
      }
      t = t.sibling;
    }
  }
  function qr(t, e) {
    for (; Yt !== null; ) {
      var l = Yt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          hl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Ia(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, Yt = a;
      else
        t: for (l = t; Yt !== null; ) {
          a = Yt;
          var n = a.sibling, i = a.return;
          if (Or(a), a === l) {
            Yt = null;
            break t;
          }
          if (n !== null) {
            n.return = i, Yt = n;
            break t;
          }
          Yt = i;
        }
    }
  }
  var vg = {
    getCacheForType: function(t) {
      var e = Vt(Nt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return Vt(Nt).controller.signal;
    }
  }, Sg = typeof WeakMap == "function" ? WeakMap : Map, rt = 0, zt = null, lt = null, nt = 0, gt = 0, ye = null, ml = !1, Ta = !1, qc = !1, Ie = 0, xt = 0, gl = 0, Kl = 0, $c = 0, pe = 0, za = 0, pn = null, ie = null, Bc = !1, _u = 0, $r = 0, Au = 1 / 0, Mu = null, yl = null, $t = 0, pl = null, _a = null, Pe = 0, Lc = 0, Gc = null, Br = null, vn = 0, Yc = null;
  function ve() {
    return (rt & 2) !== 0 && nt !== 0 ? nt & -nt : x.T !== null ? Jc() : ts();
  }
  function Lr() {
    if (pe === 0)
      if ((nt & 536870912) === 0 || it) {
        var t = Nn;
        Nn <<= 1, (Nn & 3932160) === 0 && (Nn = 262144), pe = t;
      } else pe = 536870912;
    return t = me.current, t !== null && (t.flags |= 32), pe;
  }
  function ce(t, e, l) {
    (t === zt && (gt === 2 || gt === 9) || t.cancelPendingCommit !== null) && (Aa(t, 0), vl(
      t,
      nt,
      pe,
      !1
    )), $a(t, l), ((rt & 2) === 0 || t !== zt) && (t === zt && ((rt & 2) === 0 && (Kl |= l), xt === 4 && vl(
      t,
      nt,
      pe,
      !1
    )), je(t));
  }
  function Gr(t, e, l) {
    if ((rt & 6) !== 0) throw Error(f(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || qa(t, e), n = a ? Tg(t, e) : Qc(t, e, !0), i = a;
    do {
      if (n === 0) {
        Ta && !a && vl(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !bg(l)) {
          n = Qc(t, e, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = e, t.errorRecoveryDisabledLanes & i)
            var o = 0;
          else
            o = t.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
          if (o !== 0) {
            e = o;
            t: {
              var h = t;
              n = pn;
              var g = h.current.memoizedState.isDehydrated;
              if (g && (Aa(h, o).flags |= 256), o = Qc(
                h,
                o,
                !1
              ), o !== 2) {
                if (qc && !g) {
                  h.errorRecoveryDisabledLanes |= i, Kl |= i, n = 4;
                  break t;
                }
                i = ie, ie = n, i !== null && (ie === null ? ie = i : ie.push.apply(
                  ie,
                  i
                ));
              }
              n = o;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Aa(t, 0), vl(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, i = n, i) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              vl(
                a,
                e,
                pe,
                !ml
              );
              break t;
            case 2:
              ie = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && (n = _u + 300 - se(), 10 < n)) {
            if (vl(
              a,
              e,
              pe,
              !ml
            ), jn(a, 0, !0) !== 0) break t;
            Pe = e, a.timeoutHandle = vd(
              Yr.bind(
                null,
                a,
                l,
                ie,
                Mu,
                Bc,
                e,
                pe,
                Kl,
                za,
                ml,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          Yr(
            a,
            l,
            ie,
            Mu,
            Bc,
            e,
            pe,
            Kl,
            za,
            ml,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    je(t);
  }
  function Yr(t, e, l, a, n, i, o, h, g, z, U, C, _, A) {
    if (t.timeoutHandle = -1, C = e.subtreeFlags, C & 8192 || (C & 16785408) === 16785408) {
      C = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: $e
      }, Nr(
        e,
        i,
        C
      );
      var B = (i & 62914560) === i ? _u - se() : (i & 4194048) === i ? $r - se() : 0;
      if (B = ny(
        C,
        B
      ), B !== null) {
        Pe = i, t.cancelPendingCommit = B(
          Fr.bind(
            null,
            t,
            e,
            i,
            l,
            a,
            n,
            o,
            h,
            g,
            U,
            C,
            null,
            _,
            A
          )
        ), vl(t, i, o, !z);
        return;
      }
    }
    Fr(
      t,
      e,
      i,
      l,
      a,
      n,
      o,
      h,
      g
    );
  }
  function bg(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!de(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function vl(t, e, l, a) {
    e &= ~$c, e &= ~Kl, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var i = 31 - re(n), o = 1 << i;
      a[i] = -1, n &= ~o;
    }
    l !== 0 && Wf(t, l, e);
  }
  function Ou() {
    return (rt & 6) === 0 ? (Sn(0), !1) : !0;
  }
  function Xc() {
    if (lt !== null) {
      if (gt === 0)
        var t = lt.return;
      else
        t = lt, Ye = $l = null, uc(t), ga = null, tn = 0, t = lt;
      for (; t !== null; )
        Sr(t.alternate, t), t = t.return;
      lt = null;
    }
  }
  function Aa(t, e) {
    var l = t.timeoutHandle;
    l !== -1 && (t.timeoutHandle = -1, Lg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), Pe = 0, Xc(), zt = t, lt = l = Le(t.current, null), nt = e, gt = 0, ye = null, ml = !1, Ta = qa(t, e), qc = !1, za = pe = $c = Kl = gl = xt = 0, ie = pn = null, Bc = !1, (e & 8) !== 0 && (e |= e & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var n = 31 - re(a), i = 1 << n;
        e |= t[n], a &= ~i;
      }
    return Ie = e, Jn(), l;
  }
  function Xr(t, e) {
    W = null, x.H = sn, e === ma || e === lu ? (e = no(), gt = 3) : e === Ki ? (e = no(), gt = 4) : gt = e === Ec ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, ye = e, lt === null && (xt = 1, yu(
      t,
      ze(e, t.current)
    ));
  }
  function Qr() {
    var t = me.current;
    return t === null ? !0 : (nt & 4194048) === nt ? Oe === null : (nt & 62914560) === nt || (nt & 536870912) !== 0 ? t === Oe : !1;
  }
  function Vr() {
    var t = x.H;
    return x.H = sn, t === null ? sn : t;
  }
  function Zr() {
    var t = x.A;
    return x.A = vg, t;
  }
  function Uu() {
    xt = 4, ml || (nt & 4194048) !== nt && me.current !== null || (Ta = !0), (gl & 134217727) === 0 && (Kl & 134217727) === 0 || zt === null || vl(
      zt,
      nt,
      pe,
      !1
    );
  }
  function Qc(t, e, l) {
    var a = rt;
    rt |= 2;
    var n = Vr(), i = Zr();
    (zt !== t || nt !== e) && (Mu = null, Aa(t, e)), e = !1;
    var o = xt;
    t: do
      try {
        if (gt !== 0 && lt !== null) {
          var h = lt, g = ye;
          switch (gt) {
            case 8:
              Xc(), o = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              me.current === null && (e = !0);
              var z = gt;
              if (gt = 0, ye = null, Ma(t, h, g, z), l && Ta) {
                o = 0;
                break t;
              }
              break;
            default:
              z = gt, gt = 0, ye = null, Ma(t, h, g, z);
          }
        }
        Eg(), o = xt;
        break;
      } catch (U) {
        Xr(t, U);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Ye = $l = null, rt = a, x.H = n, x.A = i, lt === null && (zt = null, nt = 0, Jn()), o;
  }
  function Eg() {
    for (; lt !== null; ) Kr(lt);
  }
  function Tg(t, e) {
    var l = rt;
    rt |= 2;
    var a = Vr(), n = Zr();
    zt !== t || nt !== e ? (Mu = null, Au = se() + 500, Aa(t, e)) : Ta = qa(
      t,
      e
    );
    t: do
      try {
        if (gt !== 0 && lt !== null) {
          e = lt;
          var i = ye;
          e: switch (gt) {
            case 1:
              gt = 0, ye = null, Ma(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (lo(i)) {
                gt = 0, ye = null, Jr(e);
                break;
              }
              e = function() {
                gt !== 2 && gt !== 9 || zt !== t || (gt = 7), je(t);
              }, i.then(e, e);
              break t;
            case 3:
              gt = 7;
              break t;
            case 4:
              gt = 5;
              break t;
            case 7:
              lo(i) ? (gt = 0, ye = null, Jr(e)) : (gt = 0, ye = null, Ma(t, e, i, 7));
              break;
            case 5:
              var o = null;
              switch (lt.tag) {
                case 26:
                  o = lt.memoizedState;
                case 5:
                case 27:
                  var h = lt;
                  if (o ? wd(o) : h.stateNode.complete) {
                    gt = 0, ye = null;
                    var g = h.sibling;
                    if (g !== null) lt = g;
                    else {
                      var z = h.return;
                      z !== null ? (lt = z, xu(z)) : lt = null;
                    }
                    break e;
                  }
              }
              gt = 0, ye = null, Ma(t, e, i, 5);
              break;
            case 6:
              gt = 0, ye = null, Ma(t, e, i, 6);
              break;
            case 8:
              Xc(), xt = 6;
              break t;
            default:
              throw Error(f(462));
          }
        }
        zg();
        break;
      } catch (U) {
        Xr(t, U);
      }
    while (!0);
    return Ye = $l = null, x.H = a, x.A = n, rt = l, lt !== null ? 0 : (zt = null, nt = 0, Jn(), xt);
  }
  function zg() {
    for (; lt !== null && !Zh(); )
      Kr(lt);
  }
  function Kr(t) {
    var e = pr(t.alternate, t, Ie);
    t.memoizedProps = t.pendingProps, e === null ? xu(t) : lt = e;
  }
  function Jr(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = rr(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          nt
        );
        break;
      case 11:
        e = rr(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          nt
        );
        break;
      case 5:
        uc(e);
      default:
        Sr(l, e), e = lt = Vs(e, Ie), e = pr(l, e, Ie);
    }
    t.memoizedProps = t.pendingProps, e === null ? xu(t) : lt = e;
  }
  function Ma(t, e, l, a) {
    Ye = $l = null, uc(e), ga = null, tn = 0;
    var n = e.return;
    try {
      if (rg(
        t,
        n,
        e,
        l,
        nt
      )) {
        xt = 1, yu(
          t,
          ze(l, t.current)
        ), lt = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw lt = n, i;
      xt = 1, yu(
        t,
        ze(l, t.current)
      ), lt = null;
      return;
    }
    e.flags & 32768 ? (it || a === 1 ? t = !0 : Ta || (nt & 536870912) !== 0 ? t = !1 : (ml = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = me.current, a !== null && a.tag === 13 && (a.flags |= 16384))), kr(e, t)) : xu(e);
  }
  function xu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        kr(
          e,
          ml
        );
        return;
      }
      t = e.return;
      var l = mg(
        e.alternate,
        e,
        Ie
      );
      if (l !== null) {
        lt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        lt = e;
        return;
      }
      lt = e = t;
    } while (e !== null);
    xt === 0 && (xt = 5);
  }
  function kr(t, e) {
    do {
      var l = gg(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, lt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        lt = t;
        return;
      }
      lt = t = l;
    } while (t !== null);
    xt = 6, lt = null;
  }
  function Fr(t, e, l, a, n, i, o, h, g) {
    t.cancelPendingCommit = null;
    do
      Ru();
    while ($t !== 0);
    if ((rt & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      if (i = e.lanes | e.childLanes, i |= Ci, lm(
        t,
        l,
        i,
        o,
        h,
        g
      ), t === zt && (lt = zt = null, nt = 0), _a = e, pl = t, Pe = l, Lc = i, Gc = n, Br = a, (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Og(Cn, function() {
        return ed(), null;
      })) : (t.callbackNode = null, t.callbackPriority = 0), a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
        a = x.T, x.T = null, n = j.p, j.p = 2, o = rt, rt |= 4;
        try {
          yg(t, e, l);
        } finally {
          rt = o, j.p = n, x.T = a;
        }
      }
      $t = 1, Wr(), Ir(), Pr();
    }
  }
  function Wr() {
    if ($t === 1) {
      $t = 0;
      var t = pl, e = _a, l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        l = x.T, x.T = null;
        var a = j.p;
        j.p = 2;
        var n = rt;
        rt |= 4;
        try {
          Dr(e, t);
          var i = lf, o = js(t.containerInfo), h = i.focusedElem, g = i.selectionRange;
          if (o !== h && h && h.ownerDocument && Hs(
            h.ownerDocument.documentElement,
            h
          )) {
            if (g !== null && Oi(h)) {
              var z = g.start, U = g.end;
              if (U === void 0 && (U = z), "selectionStart" in h)
                h.selectionStart = z, h.selectionEnd = Math.min(
                  U,
                  h.value.length
                );
              else {
                var C = h.ownerDocument || document, _ = C && C.defaultView || window;
                if (_.getSelection) {
                  var A = _.getSelection(), B = h.textContent.length, Z = Math.min(g.start, B), bt = g.end === void 0 ? Z : Math.min(g.end, B);
                  !A.extend && Z > bt && (o = bt, bt = Z, Z = o);
                  var E = Ns(
                    h,
                    Z
                  ), S = Ns(
                    h,
                    bt
                  );
                  if (E && S && (A.rangeCount !== 1 || A.anchorNode !== E.node || A.anchorOffset !== E.offset || A.focusNode !== S.node || A.focusOffset !== S.offset)) {
                    var T = C.createRange();
                    T.setStart(E.node, E.offset), A.removeAllRanges(), Z > bt ? (A.addRange(T), A.extend(S.node, S.offset)) : (T.setEnd(S.node, S.offset), A.addRange(T));
                  }
                }
              }
            }
            for (C = [], A = h; A = A.parentNode; )
              A.nodeType === 1 && C.push({
                element: A,
                left: A.scrollLeft,
                top: A.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < C.length; h++) {
              var R = C[h];
              R.element.scrollLeft = R.left, R.element.scrollTop = R.top;
            }
          }
          Yu = !!ef, lf = ef = null;
        } finally {
          rt = n, j.p = a, x.T = l;
        }
      }
      t.current = e, $t = 2;
    }
  }
  function Ir() {
    if ($t === 2) {
      $t = 0;
      var t = pl, e = _a, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = x.T, x.T = null;
        var a = j.p;
        j.p = 2;
        var n = rt;
        rt |= 4;
        try {
          Mr(t, e.alternate, e);
        } finally {
          rt = n, j.p = a, x.T = l;
        }
      }
      $t = 3;
    }
  }
  function Pr() {
    if ($t === 4 || $t === 3) {
      $t = 0, Kh();
      var t = pl, e = _a, l = Pe, a = Br;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? $t = 5 : ($t = 0, _a = pl = null, td(t, t.pendingLanes));
      var n = t.pendingLanes;
      if (n === 0 && (yl = null), fi(l), e = e.stateNode, oe && typeof oe.onCommitFiberRoot == "function")
        try {
          oe.onCommitFiberRoot(
            ja,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        e = x.T, n = j.p, j.p = 2, x.T = null;
        try {
          for (var i = t.onRecoverableError, o = 0; o < a.length; o++) {
            var h = a[o];
            i(h.value, {
              componentStack: h.stack
            });
          }
        } finally {
          x.T = e, j.p = n;
        }
      }
      (Pe & 3) !== 0 && Ru(), je(t), n = t.pendingLanes, (l & 261930) !== 0 && (n & 42) !== 0 ? t === Yc ? vn++ : (vn = 0, Yc = t) : vn = 0, Sn(0);
    }
  }
  function td(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Ia(e)));
  }
  function Ru() {
    return Wr(), Ir(), Pr(), ed();
  }
  function ed() {
    if ($t !== 5) return !1;
    var t = pl, e = Lc;
    Lc = 0;
    var l = fi(Pe), a = x.T, n = j.p;
    try {
      j.p = 32 > l ? 32 : l, x.T = null, l = Gc, Gc = null;
      var i = pl, o = Pe;
      if ($t = 0, _a = pl = null, Pe = 0, (rt & 6) !== 0) throw Error(f(331));
      var h = rt;
      if (rt |= 4, jr(i.current), wr(
        i,
        i.current,
        o,
        l
      ), rt = h, Sn(0, !1), oe && typeof oe.onPostCommitFiberRoot == "function")
        try {
          oe.onPostCommitFiberRoot(ja, i);
        } catch {
        }
      return !0;
    } finally {
      j.p = n, x.T = a, td(t, e);
    }
  }
  function ld(t, e, l) {
    e = ze(l, e), e = bc(t.stateNode, e, 2), t = ol(t, e, 2), t !== null && ($a(t, 2), je(t));
  }
  function yt(t, e, l) {
    if (t.tag === 3)
      ld(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          ld(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (yl === null || !yl.has(a))) {
            t = ze(l, t), l = ar(2), a = ol(e, l, 2), a !== null && (nr(
              l,
              a,
              e,
              t
            ), $a(a, 2), je(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function Vc(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Sg();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (qc = !0, n.add(l), t = _g.bind(null, t, e, l), e.then(t, t));
  }
  function _g(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, zt === t && (nt & l) === l && (xt === 4 || xt === 3 && (nt & 62914560) === nt && 300 > se() - _u ? (rt & 2) === 0 && Aa(t, 0) : $c |= l, za === nt && (za = 0)), je(t);
  }
  function ad(t, e) {
    e === 0 && (e = Ff()), t = Hl(t, e), t !== null && ($a(t, e), je(t));
  }
  function Ag(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), ad(t, l);
  }
  function Mg(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    a !== null && a.delete(e), ad(t, l);
  }
  function Og(t, e) {
    return ni(t, e);
  }
  var Du = null, Oa = null, Zc = !1, Cu = !1, Kc = !1, Sl = 0;
  function je(t) {
    t !== Oa && t.next === null && (Oa === null ? Du = Oa = t : Oa = Oa.next = t), Cu = !0, Zc || (Zc = !0, xg());
  }
  function Sn(t, e) {
    if (!Kc && Cu) {
      Kc = !0;
      do
        for (var l = !1, a = Du; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var o = a.suspendedLanes, h = a.pingedLanes;
              i = (1 << 31 - re(42 | t) + 1) - 1, i &= n & ~(o & ~h), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, cd(a, i));
          } else
            i = nt, i = jn(
              a,
              a === zt ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || qa(a, i) || (l = !0, cd(a, i));
          a = a.next;
        }
      while (l);
      Kc = !1;
    }
  }
  function Ug() {
    nd();
  }
  function nd() {
    Cu = Zc = !1;
    var t = 0;
    Sl !== 0 && Bg() && (t = Sl);
    for (var e = se(), l = null, a = Du; a !== null; ) {
      var n = a.next, i = ud(a, e);
      i === 0 ? (a.next = null, l === null ? Du = n : l.next = n, n === null && (Oa = l)) : (l = a, (t !== 0 || (i & 3) !== 0) && (Cu = !0)), a = n;
    }
    $t !== 0 && $t !== 5 || Sn(t), Sl !== 0 && (Sl = 0);
  }
  function ud(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var o = 31 - re(i), h = 1 << o, g = n[o];
      g === -1 ? ((h & l) === 0 || (h & a) !== 0) && (n[o] = em(h, e)) : g <= e && (t.expiredLanes |= h), i &= ~h;
    }
    if (e = zt, l = nt, l = jn(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (gt === 2 || gt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && ui(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || qa(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && ui(a), fi(l)) {
        case 2:
        case 8:
          l = Jf;
          break;
        case 32:
          l = Cn;
          break;
        case 268435456:
          l = kf;
          break;
        default:
          l = Cn;
      }
      return a = id.bind(null, t), l = ni(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && ui(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function id(t, e) {
    if ($t !== 0 && $t !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Ru() && t.callbackNode !== l)
      return null;
    var a = nt;
    return a = jn(
      t,
      t === zt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Gr(t, a, e), ud(t, se()), t.callbackNode != null && t.callbackNode === l ? id.bind(null, t) : null);
  }
  function cd(t, e) {
    if (Ru()) return null;
    Gr(t, e, !0);
  }
  function xg() {
    Gg(function() {
      (rt & 6) !== 0 ? ni(
        Kf,
        Ug
      ) : nd();
    });
  }
  function Jc() {
    if (Sl === 0) {
      var t = da;
      t === 0 && (t = wn, wn <<= 1, (wn & 261888) === 0 && (wn = 256)), Sl = t;
    }
    return Sl;
  }
  function fd(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ln("" + t);
  }
  function sd(t, e) {
    var l = e.ownerDocument.createElement("input");
    return l.name = e.name, l.value = e.value, t.id && l.setAttribute("form", t.id), e.parentNode.insertBefore(l, e), t = new FormData(t), l.parentNode.removeChild(l), t;
  }
  function Rg(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var i = fd(
        (n[ee] || null).action
      ), o = a.submitter;
      o && (e = (e = o[ee] || null) ? fd(e.formAction) : o.getAttribute("formAction"), e !== null && (i = e, o = null));
      var h = new Qn(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Sl !== 0) {
                  var g = o ? sd(n, o) : new FormData(n);
                  mc(
                    l,
                    {
                      pending: !0,
                      data: g,
                      method: n.method,
                      action: i
                    },
                    null,
                    g
                  );
                }
              } else
                typeof i == "function" && (h.preventDefault(), g = o ? sd(n, o) : new FormData(n), mc(
                  l,
                  {
                    pending: !0,
                    data: g,
                    method: n.method,
                    action: i
                  },
                  i,
                  g
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var kc = 0; kc < Di.length; kc++) {
    var Fc = Di[kc], Dg = Fc.toLowerCase(), Cg = Fc[0].toUpperCase() + Fc.slice(1);
    Re(
      Dg,
      "on" + Cg
    );
  }
  Re(Bs, "onAnimationEnd"), Re(Ls, "onAnimationIteration"), Re(Gs, "onAnimationStart"), Re("dblclick", "onDoubleClick"), Re("focusin", "onFocus"), Re("focusout", "onBlur"), Re(Jm, "onTransitionRun"), Re(km, "onTransitionStart"), Re(Fm, "onTransitionCancel"), Re(Ys, "onTransitionEnd"), Il("onMouseEnter", ["mouseout", "mouseover"]), Il("onMouseLeave", ["mouseout", "mouseover"]), Il("onPointerEnter", ["pointerout", "pointerover"]), Il("onPointerLeave", ["pointerout", "pointerover"]), Dl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Dl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Dl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Dl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Dl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Dl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var bn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), wg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bn)
  );
  function od(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var o = a.length - 1; 0 <= o; o--) {
            var h = a[o], g = h.instance, z = h.currentTarget;
            if (h = h.listener, g !== i && n.isPropagationStopped())
              break t;
            i = h, n.currentTarget = z;
            try {
              i(n);
            } catch (U) {
              Kn(U);
            }
            n.currentTarget = null, i = g;
          }
        else
          for (o = 0; o < a.length; o++) {
            if (h = a[o], g = h.instance, z = h.currentTarget, h = h.listener, g !== i && n.isPropagationStopped())
              break t;
            i = h, n.currentTarget = z;
            try {
              i(n);
            } catch (U) {
              Kn(U);
            }
            n.currentTarget = null, i = g;
          }
      }
    }
  }
  function at(t, e) {
    var l = e[si];
    l === void 0 && (l = e[si] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (rd(e, t, 2, !1), l.add(a));
  }
  function Wc(t, e, l) {
    var a = 0;
    e && (a |= 4), rd(
      l,
      t,
      a,
      e
    );
  }
  var wu = "_reactListening" + Math.random().toString(36).slice(2);
  function Ic(t) {
    if (!t[wu]) {
      t[wu] = !0, as.forEach(function(l) {
        l !== "selectionchange" && (wg.has(l) || Wc(l, !1, t), Wc(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[wu] || (e[wu] = !0, Wc("selectionchange", !1, e));
    }
  }
  function rd(t, e, l, a) {
    switch (Ld(e)) {
      case 2:
        var n = cy;
        break;
      case 8:
        n = fy;
        break;
      default:
        n = mf;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !vi || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function Pc(t, e, l, a, n) {
    var i = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var o = a.tag;
        if (o === 3 || o === 4) {
          var h = a.stateNode.containerInfo;
          if (h === n) break;
          if (o === 4)
            for (o = a.return; o !== null; ) {
              var g = o.tag;
              if ((g === 3 || g === 4) && o.stateNode.containerInfo === n)
                return;
              o = o.return;
            }
          for (; h !== null; ) {
            if (o = kl(h), o === null) return;
            if (g = o.tag, g === 5 || g === 6 || g === 26 || g === 27) {
              a = i = o;
              continue t;
            }
            h = h.parentNode;
          }
        }
        a = a.return;
      }
    gs(function() {
      var z = i, U = yi(l), C = [];
      t: {
        var _ = Xs.get(t);
        if (_ !== void 0) {
          var A = Qn, B = t;
          switch (t) {
            case "keypress":
              if (Yn(l) === 0) break t;
            case "keydown":
            case "keyup":
              A = Mm;
              break;
            case "focusin":
              B = "focus", A = Ti;
              break;
            case "focusout":
              B = "blur", A = Ti;
              break;
            case "beforeblur":
            case "afterblur":
              A = Ti;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              A = vs;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              A = mm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              A = xm;
              break;
            case Bs:
            case Ls:
            case Gs:
              A = pm;
              break;
            case Ys:
              A = Dm;
              break;
            case "scroll":
            case "scrollend":
              A = dm;
              break;
            case "wheel":
              A = wm;
              break;
            case "copy":
            case "cut":
            case "paste":
              A = Sm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              A = bs;
              break;
            case "toggle":
            case "beforetoggle":
              A = Hm;
          }
          var Z = (e & 4) !== 0, bt = !Z && (t === "scroll" || t === "scrollend"), E = Z ? _ !== null ? _ + "Capture" : null : _;
          Z = [];
          for (var S = z, T; S !== null; ) {
            var R = S;
            if (T = R.stateNode, R = R.tag, R !== 5 && R !== 26 && R !== 27 || T === null || E === null || (R = Ga(S, E), R != null && Z.push(
              En(S, R, T)
            )), bt) break;
            S = S.return;
          }
          0 < Z.length && (_ = new A(
            _,
            B,
            null,
            l,
            U
          ), C.push({ event: _, listeners: Z }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (_ = t === "mouseover" || t === "pointerover", A = t === "mouseout" || t === "pointerout", _ && l !== gi && (B = l.relatedTarget || l.fromElement) && (kl(B) || B[Jl]))
            break t;
          if ((A || _) && (_ = U.window === U ? U : (_ = U.ownerDocument) ? _.defaultView || _.parentWindow : window, A ? (B = l.relatedTarget || l.toElement, A = z, B = B ? kl(B) : null, B !== null && (bt = d(B), Z = B.tag, B !== bt || Z !== 5 && Z !== 27 && Z !== 6) && (B = null)) : (A = null, B = z), A !== B)) {
            if (Z = vs, R = "onMouseLeave", E = "onMouseEnter", S = "mouse", (t === "pointerout" || t === "pointerover") && (Z = bs, R = "onPointerLeave", E = "onPointerEnter", S = "pointer"), bt = A == null ? _ : La(A), T = B == null ? _ : La(B), _ = new Z(
              R,
              S + "leave",
              A,
              l,
              U
            ), _.target = bt, _.relatedTarget = T, R = null, kl(U) === z && (Z = new Z(
              E,
              S + "enter",
              B,
              l,
              U
            ), Z.target = T, Z.relatedTarget = bt, R = Z), bt = R, A && B)
              e: {
                for (Z = Ng, E = A, S = B, T = 0, R = E; R; R = Z(R))
                  T++;
                R = 0;
                for (var Q = S; Q; Q = Z(Q))
                  R++;
                for (; 0 < T - R; )
                  E = Z(E), T--;
                for (; 0 < R - T; )
                  S = Z(S), R--;
                for (; T--; ) {
                  if (E === S || S !== null && E === S.alternate) {
                    Z = E;
                    break e;
                  }
                  E = Z(E), S = Z(S);
                }
                Z = null;
              }
            else Z = null;
            A !== null && dd(
              C,
              _,
              A,
              Z,
              !1
            ), B !== null && bt !== null && dd(
              C,
              bt,
              B,
              Z,
              !0
            );
          }
        }
        t: {
          if (_ = z ? La(z) : window, A = _.nodeName && _.nodeName.toLowerCase(), A === "select" || A === "input" && _.type === "file")
            var st = Us;
          else if (Ms(_))
            if (xs)
              st = Vm;
            else {
              st = Xm;
              var Y = Ym;
            }
          else
            A = _.nodeName, !A || A.toLowerCase() !== "input" || _.type !== "checkbox" && _.type !== "radio" ? z && mi(z.elementType) && (st = Us) : st = Qm;
          if (st && (st = st(t, z))) {
            Os(
              C,
              st,
              l,
              U
            );
            break t;
          }
          Y && Y(t, _, z), t === "focusout" && z && _.type === "number" && z.memoizedProps.value != null && hi(_, "number", _.value);
        }
        switch (Y = z ? La(z) : window, t) {
          case "focusin":
            (Ms(Y) || Y.contentEditable === "true") && (na = Y, Ui = z, ka = null);
            break;
          case "focusout":
            ka = Ui = na = null;
            break;
          case "mousedown":
            xi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            xi = !1, qs(C, l, U);
            break;
          case "selectionchange":
            if (Km) break;
          case "keydown":
          case "keyup":
            qs(C, l, U);
        }
        var I;
        if (_i)
          t: {
            switch (t) {
              case "compositionstart":
                var ut = "onCompositionStart";
                break t;
              case "compositionend":
                ut = "onCompositionEnd";
                break t;
              case "compositionupdate":
                ut = "onCompositionUpdate";
                break t;
            }
            ut = void 0;
          }
        else
          aa ? _s(t, l) && (ut = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (ut = "onCompositionStart");
        ut && (Es && l.locale !== "ko" && (aa || ut !== "onCompositionStart" ? ut === "onCompositionEnd" && aa && (I = ys()) : (al = U, Si = "value" in al ? al.value : al.textContent, aa = !0)), Y = Nu(z, ut), 0 < Y.length && (ut = new Ss(
          ut,
          t,
          null,
          l,
          U
        ), C.push({ event: ut, listeners: Y }), I ? ut.data = I : (I = As(l), I !== null && (ut.data = I)))), (I = qm ? $m(t, l) : Bm(t, l)) && (ut = Nu(z, "onBeforeInput"), 0 < ut.length && (Y = new Ss(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          U
        ), C.push({
          event: Y,
          listeners: ut
        }), Y.data = I)), Rg(
          C,
          t,
          z,
          l,
          U
        );
      }
      od(C, e);
    });
  }
  function En(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Nu(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = Ga(t, l), n != null && a.unshift(
        En(t, n, i)
      ), n = Ga(t, e), n != null && a.push(
        En(t, n, i)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function Ng(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function dd(t, e, l, a, n) {
    for (var i = e._reactName, o = []; l !== null && l !== a; ) {
      var h = l, g = h.alternate, z = h.stateNode;
      if (h = h.tag, g !== null && g === a) break;
      h !== 5 && h !== 26 && h !== 27 || z === null || (g = z, n ? (z = Ga(l, i), z != null && o.unshift(
        En(l, z, g)
      )) : n || (z = Ga(l, i), z != null && o.push(
        En(l, z, g)
      ))), l = l.return;
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var Hg = /\r\n?/g, jg = /\u0000|\uFFFD/g;
  function hd(t) {
    return (typeof t == "string" ? t : "" + t).replace(Hg, `
`).replace(jg, "");
  }
  function md(t, e) {
    return e = hd(e), hd(t) === e;
  }
  function St(t, e, l, a, n, i) {
    switch (l) {
      case "children":
        typeof a == "string" ? e === "body" || e === "textarea" && a === "" || ta(t, a) : (typeof a == "number" || typeof a == "bigint") && e !== "body" && ta(t, "" + a);
        break;
      case "className":
        $n(t, "class", a);
        break;
      case "tabIndex":
        $n(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        $n(t, l, a);
        break;
      case "style":
        hs(t, a, i);
        break;
      case "data":
        if (e !== "object") {
          $n(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Ln("" + a), t.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (l === "formAction" ? (e !== "input" && St(t, e, "name", n.name, n, null), St(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), St(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), St(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (St(t, e, "encType", n.encType, n, null), St(t, e, "method", n.method, n, null), St(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Ln("" + a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = $e);
        break;
      case "onScroll":
        a != null && at("scroll", t);
        break;
      case "onScrollEnd":
        a != null && at("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(f(60));
            t.innerHTML = l;
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = Ln("" + a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "" + a) : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(l) : t.setAttribute(l, a);
        break;
      case "popover":
        at("beforetoggle", t), at("toggle", t), qn(t, "popover", a);
        break;
      case "xlinkActuate":
        qe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        qe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        qe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        qe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        qe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        qe(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        qe(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        qe(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        qe(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        qn(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = om.get(l) || l, qn(t, l, a));
    }
  }
  function tf(t, e, l, a, n, i) {
    switch (l) {
      case "style":
        hs(t, a, i);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(f(60));
            t.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof a == "string" ? ta(t, a) : (typeof a == "number" || typeof a == "bigint") && ta(t, "" + a);
        break;
      case "onScroll":
        a != null && at("scroll", t);
        break;
      case "onScrollEnd":
        a != null && at("scrollend", t);
        break;
      case "onClick":
        a != null && (t.onclick = $e);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!ns.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), e = l.slice(2, n ? l.length - 7 : void 0), i = t[ee] || null, i = i != null ? i[l] : null, typeof i == "function" && t.removeEventListener(e, i, n), typeof a == "function")) {
              typeof i != "function" && i !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(e, a, n);
              break t;
            }
            l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : qn(t, l, a);
          }
    }
  }
  function Kt(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        at("error", t), at("load", t);
        var a = !1, n = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var o = l[i];
            if (o != null)
              switch (i) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, e));
                default:
                  St(t, e, i, o, l, null);
              }
          }
        n && St(t, e, "srcSet", l.srcSet, l, null), a && St(t, e, "src", l.src, l, null);
        return;
      case "input":
        at("invalid", t);
        var h = i = o = n = null, g = null, z = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var U = l[a];
            if (U != null)
              switch (a) {
                case "name":
                  n = U;
                  break;
                case "type":
                  o = U;
                  break;
                case "checked":
                  g = U;
                  break;
                case "defaultChecked":
                  z = U;
                  break;
                case "value":
                  i = U;
                  break;
                case "defaultValue":
                  h = U;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (U != null)
                    throw Error(f(137, e));
                  break;
                default:
                  St(t, e, a, U, l, null);
              }
          }
        ss(
          t,
          i,
          h,
          g,
          z,
          o,
          n,
          !1
        );
        return;
      case "select":
        at("invalid", t), a = o = i = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (h = l[n], h != null))
            switch (n) {
              case "value":
                i = h;
                break;
              case "defaultValue":
                o = h;
                break;
              case "multiple":
                a = h;
              default:
                St(t, e, n, h, l, null);
            }
        e = i, l = o, t.multiple = !!a, e != null ? Pl(t, !!a, e, !1) : l != null && Pl(t, !!a, l, !0);
        return;
      case "textarea":
        at("invalid", t), i = n = a = null;
        for (o in l)
          if (l.hasOwnProperty(o) && (h = l[o], h != null))
            switch (o) {
              case "value":
                a = h;
                break;
              case "defaultValue":
                n = h;
                break;
              case "children":
                i = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(f(91));
                break;
              default:
                St(t, e, o, h, l, null);
            }
        rs(t, a, n, i);
        return;
      case "option":
        for (g in l)
          if (l.hasOwnProperty(g) && (a = l[g], a != null))
            switch (g) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                St(t, e, g, a, l, null);
            }
        return;
      case "dialog":
        at("beforetoggle", t), at("toggle", t), at("cancel", t), at("close", t);
        break;
      case "iframe":
      case "object":
        at("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < bn.length; a++)
          at(bn[a], t);
        break;
      case "image":
        at("error", t), at("load", t);
        break;
      case "details":
        at("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        at("error", t), at("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (z in l)
          if (l.hasOwnProperty(z) && (a = l[z], a != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, e));
              default:
                St(t, e, z, a, l, null);
            }
        return;
      default:
        if (mi(e)) {
          for (U in l)
            l.hasOwnProperty(U) && (a = l[U], a !== void 0 && tf(
              t,
              e,
              U,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (h in l)
      l.hasOwnProperty(h) && (a = l[h], a != null && St(t, e, h, a, l, null));
  }
  function qg(t, e, l, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, i = null, o = null, h = null, g = null, z = null, U = null;
        for (A in l) {
          var C = l[A];
          if (l.hasOwnProperty(A) && C != null)
            switch (A) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                g = C;
              default:
                a.hasOwnProperty(A) || St(t, e, A, null, a, C);
            }
        }
        for (var _ in a) {
          var A = a[_];
          if (C = l[_], a.hasOwnProperty(_) && (A != null || C != null))
            switch (_) {
              case "type":
                i = A;
                break;
              case "name":
                n = A;
                break;
              case "checked":
                z = A;
                break;
              case "defaultChecked":
                U = A;
                break;
              case "value":
                o = A;
                break;
              case "defaultValue":
                h = A;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null)
                  throw Error(f(137, e));
                break;
              default:
                A !== C && St(
                  t,
                  e,
                  _,
                  A,
                  a,
                  C
                );
            }
        }
        di(
          t,
          o,
          h,
          g,
          z,
          U,
          i,
          n
        );
        return;
      case "select":
        A = o = h = _ = null;
        for (i in l)
          if (g = l[i], l.hasOwnProperty(i) && g != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                A = g;
              default:
                a.hasOwnProperty(i) || St(
                  t,
                  e,
                  i,
                  null,
                  a,
                  g
                );
            }
        for (n in a)
          if (i = a[n], g = l[n], a.hasOwnProperty(n) && (i != null || g != null))
            switch (n) {
              case "value":
                _ = i;
                break;
              case "defaultValue":
                h = i;
                break;
              case "multiple":
                o = i;
              default:
                i !== g && St(
                  t,
                  e,
                  n,
                  i,
                  a,
                  g
                );
            }
        e = h, l = o, a = A, _ != null ? Pl(t, !!l, _, !1) : !!a != !!l && (e != null ? Pl(t, !!l, e, !0) : Pl(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        A = _ = null;
        for (h in l)
          if (n = l[h], l.hasOwnProperty(h) && n != null && !a.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                St(t, e, h, null, a, n);
            }
        for (o in a)
          if (n = a[o], i = l[o], a.hasOwnProperty(o) && (n != null || i != null))
            switch (o) {
              case "value":
                _ = n;
                break;
              case "defaultValue":
                A = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(f(91));
                break;
              default:
                n !== i && St(t, e, o, n, a, i);
            }
        os(t, _, A);
        return;
      case "option":
        for (var B in l)
          if (_ = l[B], l.hasOwnProperty(B) && _ != null && !a.hasOwnProperty(B))
            switch (B) {
              case "selected":
                t.selected = !1;
                break;
              default:
                St(
                  t,
                  e,
                  B,
                  null,
                  a,
                  _
                );
            }
        for (g in a)
          if (_ = a[g], A = l[g], a.hasOwnProperty(g) && _ !== A && (_ != null || A != null))
            switch (g) {
              case "selected":
                t.selected = _ && typeof _ != "function" && typeof _ != "symbol";
                break;
              default:
                St(
                  t,
                  e,
                  g,
                  _,
                  a,
                  A
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var Z in l)
          _ = l[Z], l.hasOwnProperty(Z) && _ != null && !a.hasOwnProperty(Z) && St(t, e, Z, null, a, _);
        for (z in a)
          if (_ = a[z], A = l[z], a.hasOwnProperty(z) && _ !== A && (_ != null || A != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null)
                  throw Error(f(137, e));
                break;
              default:
                St(
                  t,
                  e,
                  z,
                  _,
                  a,
                  A
                );
            }
        return;
      default:
        if (mi(e)) {
          for (var bt in l)
            _ = l[bt], l.hasOwnProperty(bt) && _ !== void 0 && !a.hasOwnProperty(bt) && tf(
              t,
              e,
              bt,
              void 0,
              a,
              _
            );
          for (U in a)
            _ = a[U], A = l[U], !a.hasOwnProperty(U) || _ === A || _ === void 0 && A === void 0 || tf(
              t,
              e,
              U,
              _,
              a,
              A
            );
          return;
        }
    }
    for (var E in l)
      _ = l[E], l.hasOwnProperty(E) && _ != null && !a.hasOwnProperty(E) && St(t, e, E, null, a, _);
    for (C in a)
      _ = a[C], A = l[C], !a.hasOwnProperty(C) || _ === A || _ == null && A == null || St(t, e, C, _, a, A);
  }
  function gd(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function $g() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, o = n.initiatorType, h = n.duration;
        if (i && h && gd(o)) {
          for (o = 0, h = n.responseEnd, a += 1; a < l.length; a++) {
            var g = l[a], z = g.startTime;
            if (z > h) break;
            var U = g.transferSize, C = g.initiatorType;
            U && gd(C) && (g = g.responseEnd, o += U * (g < h ? 1 : (h - z) / (g - z)));
          }
          if (--a, e += 8 * (i + o) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var ef = null, lf = null;
  function Hu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function yd(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function pd(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function af(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var nf = null;
  function Bg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === nf ? !1 : (nf = t, !0) : (nf = null, !1);
  }
  var vd = typeof setTimeout == "function" ? setTimeout : void 0, Lg = typeof clearTimeout == "function" ? clearTimeout : void 0, Sd = typeof Promise == "function" ? Promise : void 0, Gg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Sd < "u" ? function(t) {
    return Sd.resolve(null).then(t).catch(Yg);
  } : vd;
  function Yg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function bl(t) {
    return t === "head";
  }
  function bd(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), Da(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Tn(t.ownerDocument.documentElement);
        else if (l === "head") {
          l = t.ownerDocument.head, Tn(l);
          for (var i = l.firstChild; i; ) {
            var o = i.nextSibling, h = i.nodeName;
            i[Ba] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = o;
          }
        } else
          l === "body" && Tn(t.ownerDocument.body);
      l = n;
    } while (l);
    Da(e);
  }
  function Ed(t, e) {
    var l = t;
    t = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = a;
    } while (l);
  }
  function uf(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          uf(l), oi(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function Xg(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Ba])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (i = t.getAttribute("rel"), i === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (i !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (i = t.getAttribute("src"), (i !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === i)
          return t;
      } else return t;
      if (t = Ue(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Qg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Ue(t.nextSibling), t === null)) return null;
    return t;
  }
  function Td(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ue(t.nextSibling), t === null)) return null;
    return t;
  }
  function cf(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function ff(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Vg(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var a = function() {
        e(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function Ue(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var sf = null;
  function zd(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return Ue(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function _d(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Ad(t, e, l) {
    switch (e = Hu(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(f(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(f(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(f(454));
        return t;
      default:
        throw Error(f(451));
    }
  }
  function Tn(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    oi(t);
  }
  var xe = /* @__PURE__ */ new Map(), Md = /* @__PURE__ */ new Set();
  function ju(t) {
    return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
  }
  var tl = j.d;
  j.d = {
    f: Zg,
    r: Kg,
    D: Jg,
    C: kg,
    L: Fg,
    m: Wg,
    X: Pg,
    S: Ig,
    M: ty
  };
  function Zg() {
    var t = tl.f(), e = Ou();
    return t || e;
  }
  function Kg(t) {
    var e = Fl(t);
    e !== null && e.tag === 5 && e.type === "form" ? Xo(e) : tl.r(t);
  }
  var Ua = typeof document > "u" ? null : document;
  function Od(t, e, l) {
    var a = Ua;
    if (a && typeof e == "string" && e) {
      var n = Ee(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Md.has(n) || (Md.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), Kt(e, "link", t), Gt(e), a.head.appendChild(e)));
    }
  }
  function Jg(t) {
    tl.D(t), Od("dns-prefetch", t, null);
  }
  function kg(t, e) {
    tl.C(t, e), Od("preconnect", t, e);
  }
  function Fg(t, e, l) {
    tl.L(t, e, l);
    var a = Ua;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Ee(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Ee(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Ee(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Ee(t) + '"]';
      var i = n;
      switch (e) {
        case "style":
          i = xa(t);
          break;
        case "script":
          i = Ra(t);
      }
      xe.has(i) || (t = M(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), xe.set(i, t), a.querySelector(n) !== null || e === "style" && a.querySelector(zn(i)) || e === "script" && a.querySelector(_n(i)) || (e = a.createElement("link"), Kt(e, "link", t), Gt(e), a.head.appendChild(e)));
    }
  }
  function Wg(t, e) {
    tl.m(t, e);
    var l = Ua;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Ee(a) + '"][href="' + Ee(t) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Ra(t);
      }
      if (!xe.has(i) && (t = M({ rel: "modulepreload", href: t }, e), xe.set(i, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(_n(i)))
              return;
        }
        a = l.createElement("link"), Kt(a, "link", t), Gt(a), l.head.appendChild(a);
      }
    }
  }
  function Ig(t, e, l) {
    tl.S(t, e, l);
    var a = Ua;
    if (a && t) {
      var n = Wl(a).hoistableStyles, i = xa(t);
      e = e || "default";
      var o = n.get(i);
      if (!o) {
        var h = { loading: 0, preload: null };
        if (o = a.querySelector(
          zn(i)
        ))
          h.loading = 5;
        else {
          t = M(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = xe.get(i)) && of(t, l);
          var g = o = a.createElement("link");
          Gt(g), Kt(g, "link", t), g._p = new Promise(function(z, U) {
            g.onload = z, g.onerror = U;
          }), g.addEventListener("load", function() {
            h.loading |= 1;
          }), g.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, qu(o, e, a);
        }
        o = {
          type: "stylesheet",
          instance: o,
          count: 1,
          state: h
        }, n.set(i, o);
      }
    }
  }
  function Pg(t, e) {
    tl.X(t, e);
    var l = Ua;
    if (l && t) {
      var a = Wl(l).hoistableScripts, n = Ra(t), i = a.get(n);
      i || (i = l.querySelector(_n(n)), i || (t = M({ src: t, async: !0 }, e), (e = xe.get(n)) && rf(t, e), i = l.createElement("script"), Gt(i), Kt(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function ty(t, e) {
    tl.M(t, e);
    var l = Ua;
    if (l && t) {
      var a = Wl(l).hoistableScripts, n = Ra(t), i = a.get(n);
      i || (i = l.querySelector(_n(n)), i || (t = M({ src: t, async: !0, type: "module" }, e), (e = xe.get(n)) && rf(t, e), i = l.createElement("script"), Gt(i), Kt(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function Ud(t, e, l, a) {
    var n = (n = et.current) ? ju(n) : null;
    if (!n) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (e = xa(l.href), l = Wl(
          n
        ).hoistableStyles, a = l.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = xa(l.href);
          var i = Wl(
            n
          ).hoistableStyles, o = i.get(t);
          if (o || (n = n.ownerDocument || n, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, o), (i = n.querySelector(
            zn(t)
          )) && !i._p && (o.instance = i, o.state.loading = 5), xe.has(t) || (l = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, xe.set(t, l), i || ey(
            n,
            t,
            l,
            o.state
          ))), e && a === null)
            throw Error(f(528, ""));
          return o;
        }
        if (e && a !== null)
          throw Error(f(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (e = Ra(l), l = Wl(
          n
        ).hoistableScripts, a = l.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(f(444, t));
    }
  }
  function xa(t) {
    return 'href="' + Ee(t) + '"';
  }
  function zn(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function xd(t) {
    return M({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function ey(t, e, l, a) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? a.loading = 1 : (e = t.createElement("link"), a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    }), Kt(e, "link", l), Gt(e), t.head.appendChild(e));
  }
  function Ra(t) {
    return '[src="' + Ee(t) + '"]';
  }
  function _n(t) {
    return "script[async]" + t;
  }
  function Rd(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Ee(l.href) + '"]'
          );
          if (a)
            return e.instance = a, Gt(a), a;
          var n = M({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Gt(a), Kt(a, "style", n), qu(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = xa(l.href);
          var i = t.querySelector(
            zn(n)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, Gt(i), i;
          a = xd(l), (n = xe.get(n)) && of(a, n), i = (t.ownerDocument || t).createElement("link"), Gt(i);
          var o = i;
          return o._p = new Promise(function(h, g) {
            o.onload = h, o.onerror = g;
          }), Kt(i, "link", a), e.state.loading |= 4, qu(i, l.precedence, t), e.instance = i;
        case "script":
          return i = Ra(l.src), (n = t.querySelector(
            _n(i)
          )) ? (e.instance = n, Gt(n), n) : (a = l, (n = xe.get(i)) && (a = M({}, l), rf(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Gt(n), Kt(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, qu(a, l.precedence, t));
    return e.instance;
  }
  function qu(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, o = 0; o < a.length; o++) {
      var h = a[o];
      if (h.dataset.precedence === e) i = h;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function of(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function rf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var $u = null;
  function Dd(t, e, l) {
    if ($u === null) {
      var a = /* @__PURE__ */ new Map(), n = $u = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = $u, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[Ba] || i[Xt] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = i.getAttribute(e) || "";
        o = t + o;
        var h = a.get(o);
        h ? h.push(i) : a.set(o, [i]);
      }
    }
    return a;
  }
  function Cd(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function ly(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        switch (e.rel) {
          case "stylesheet":
            return t = e.disabled, typeof e.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function wd(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function ay(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = xa(a.href), i = e.querySelector(
          zn(n)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Bu.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, Gt(i);
          return;
        }
        i = e.ownerDocument || e, a = xd(a), (n = xe.get(n)) && of(a, n), i = i.createElement("link"), Gt(i);
        var o = i;
        o._p = new Promise(function(h, g) {
          o.onload = h, o.onerror = g;
        }), Kt(i, "link", a), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = Bu.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var df = 0;
  function ny(t, e) {
    return t.stylesheets && t.count === 0 && Gu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Gu(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && df === 0 && (df = 62500 * $g());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Gu(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > df ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function Bu() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Gu(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        this.unsuspend = null, t();
      }
    }
  }
  var Lu = null;
  function Gu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Lu = /* @__PURE__ */ new Map(), e.forEach(uy, t), Lu = null, Bu.call(t));
  }
  function uy(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Lu.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Lu.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var o = n[i];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (l.set(o.dataset.precedence, o), a = o);
        }
        a && l.set(null, a);
      }
      n = e.instance, o = n.getAttribute("data-precedence"), i = l.get(o) || a, i === a && l.set(null, n), l.set(o, n), this.count++, a = Bu.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var An = {
    $$typeof: V,
    Provider: null,
    Consumer: null,
    _currentValue: K,
    _currentValue2: K,
    _threadCount: 0
  };
  function iy(t, e, l, a, n, i, o, h, g) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ii(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ii(0), this.hiddenUpdates = ii(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = g, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Nd(t, e, l, a, n, i, o, h, g, z, U, C) {
    return t = new iy(
      t,
      e,
      l,
      o,
      g,
      z,
      U,
      C,
      h
    ), e = 1, i === !0 && (e |= 24), i = he(3, null, null, e), t.current = i, i.stateNode = t, e = Qi(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, Ji(i), t;
  }
  function Hd(t) {
    return t ? (t = ca, t) : ca;
  }
  function jd(t, e, l, a, n, i) {
    n = Hd(n), a.context === null ? a.context = n : a.pendingContext = n, a = sl(e), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = ol(t, a, e), l !== null && (ce(l, t, e), ln(l, t, e));
  }
  function qd(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function hf(t, e) {
    qd(t, e), (t = t.alternate) && qd(t, e);
  }
  function $d(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Hl(t, 67108864);
      e !== null && ce(e, t, 67108864), hf(t, 67108864);
    }
  }
  function Bd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ve();
      e = ci(e);
      var l = Hl(t, e);
      l !== null && ce(l, t, e), hf(t, e);
    }
  }
  var Yu = !0;
  function cy(t, e, l, a) {
    var n = x.T;
    x.T = null;
    var i = j.p;
    try {
      j.p = 2, mf(t, e, l, a);
    } finally {
      j.p = i, x.T = n;
    }
  }
  function fy(t, e, l, a) {
    var n = x.T;
    x.T = null;
    var i = j.p;
    try {
      j.p = 8, mf(t, e, l, a);
    } finally {
      j.p = i, x.T = n;
    }
  }
  function mf(t, e, l, a) {
    if (Yu) {
      var n = gf(a);
      if (n === null)
        Pc(
          t,
          e,
          a,
          Xu,
          l
        ), Gd(t, a);
      else if (oy(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (Gd(t, a), e & 4 && -1 < sy.indexOf(t)) {
        for (; n !== null; ) {
          var i = Fl(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var o = Rl(i.pendingLanes);
                  if (o !== 0) {
                    var h = i;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; o; ) {
                      var g = 1 << 31 - re(o);
                      h.entanglements[1] |= g, o &= ~g;
                    }
                    je(i), (rt & 6) === 0 && (Au = se() + 500, Sn(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = Hl(i, 2), h !== null && ce(h, i, 2), Ou(), hf(i, 2);
            }
          if (i = gf(a), i === null && Pc(
            t,
            e,
            a,
            Xu,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        Pc(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function gf(t) {
    return t = yi(t), yf(t);
  }
  var Xu = null;
  function yf(t) {
    if (Xu = null, t = kl(t), t !== null) {
      var e = d(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = m(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = y(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Xu = t, null;
  }
  function Ld(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Jh()) {
          case Kf:
            return 2;
          case Jf:
            return 8;
          case Cn:
          case kh:
            return 32;
          case kf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var pf = !1, El = null, Tl = null, zl = null, Mn = /* @__PURE__ */ new Map(), On = /* @__PURE__ */ new Map(), _l = [], sy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Gd(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        El = null;
        break;
      case "dragenter":
      case "dragleave":
        Tl = null;
        break;
      case "mouseover":
      case "mouseout":
        zl = null;
        break;
      case "pointerover":
      case "pointerout":
        Mn.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        On.delete(e.pointerId);
    }
  }
  function Un(t, e, l, a, n, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, e !== null && (e = Fl(e), e !== null && $d(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function oy(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return El = Un(
          El,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Tl = Un(
          Tl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return zl = Un(
          zl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return Mn.set(
          i,
          Un(
            Mn.get(i) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, On.set(
          i,
          Un(
            On.get(i) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function Yd(t) {
    var e = kl(t.target);
    if (e !== null) {
      var l = d(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = m(l), e !== null) {
            t.blockedOn = e, es(t.priority, function() {
              Bd(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = y(l), e !== null) {
            t.blockedOn = e, es(t.priority, function() {
              Bd(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Qu(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = gf(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        gi = a, l.target.dispatchEvent(a), gi = null;
      } else
        return e = Fl(l), e !== null && $d(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function Xd(t, e, l) {
    Qu(t) && l.delete(e);
  }
  function ry() {
    pf = !1, El !== null && Qu(El) && (El = null), Tl !== null && Qu(Tl) && (Tl = null), zl !== null && Qu(zl) && (zl = null), Mn.forEach(Xd), On.forEach(Xd);
  }
  function Vu(t, e) {
    t.blockedOn === e && (t.blockedOn = null, pf || (pf = !0, u.unstable_scheduleCallback(
      u.unstable_NormalPriority,
      ry
    )));
  }
  var Zu = null;
  function Qd(t) {
    Zu !== t && (Zu = t, u.unstable_scheduleCallback(
      u.unstable_NormalPriority,
      function() {
        Zu === t && (Zu = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (yf(a || l) === null)
              continue;
            break;
          }
          var i = Fl(l);
          i !== null && (t.splice(e, 3), e -= 3, mc(
            i,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function Da(t) {
    function e(g) {
      return Vu(g, t);
    }
    El !== null && Vu(El, t), Tl !== null && Vu(Tl, t), zl !== null && Vu(zl, t), Mn.forEach(e), On.forEach(e);
    for (var l = 0; l < _l.length; l++) {
      var a = _l[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < _l.length && (l = _l[0], l.blockedOn === null); )
      Yd(l), l.blockedOn === null && _l.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], o = n[ee] || null;
        if (typeof i == "function")
          o || Qd(l);
        else if (o) {
          var h = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, o = i[ee] || null)
              h = o.formAction;
            else if (yf(n) !== null) continue;
          } else h = o.action;
          typeof h == "function" ? l[a + 1] = h : (l.splice(a, 3), a -= 3), Qd(l);
        }
      }
  }
  function Vd() {
    function t(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(o) {
            return n = o;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), n !== null && (n(), n = null);
      };
    }
  }
  function vf(t) {
    this._internalRoot = t;
  }
  Ku.prototype.render = vf.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(f(409));
    var l = e.current, a = ve();
    jd(l, a, t, e, null, null);
  }, Ku.prototype.unmount = vf.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      jd(t.current, 2, null, t, null, null), Ou(), e[Jl] = null;
    }
  };
  function Ku(t) {
    this._internalRoot = t;
  }
  Ku.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = ts();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < _l.length && e !== 0 && e < _l[l].priority; l++) ;
      _l.splice(l, 0, t), l === 0 && Yd(t);
    }
  };
  var Zd = c.version;
  if (Zd !== "19.2.8")
    throw Error(
      f(
        527,
        Zd,
        "19.2.8"
      )
    );
  j.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
    return t = v(e), t = t !== null ? D(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var dy = {
    bundleType: 0,
    version: "19.2.8",
    rendererPackageName: "react-dom",
    currentDispatcherRef: x,
    reconcilerVersion: "19.2.8"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ju = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ju.isDisabled && Ju.supportsFiber)
      try {
        ja = Ju.inject(
          dy
        ), oe = Ju;
      } catch {
      }
  }
  return Rn.createRoot = function(t, e) {
    if (!r(t)) throw Error(f(299));
    var l = !1, a = "", n = Po, i = tr, o = er;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (o = e.onRecoverableError)), e = Nd(
      t,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      i,
      o,
      Vd
    ), t[Jl] = e.current, Ic(t), new vf(e);
  }, Rn.hydrateRoot = function(t, e, l) {
    if (!r(t)) throw Error(f(299));
    var a = !1, n = "", i = Po, o = tr, h = er, g = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (o = l.onCaughtError), l.onRecoverableError !== void 0 && (h = l.onRecoverableError), l.formState !== void 0 && (g = l.formState)), e = Nd(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      g,
      i,
      o,
      h,
      Vd
    ), e.context = Hd(null), l = e.current, a = ve(), a = ci(a), n = sl(a), n.callback = null, ol(l, n, a), l = a, e.current.lanes = l, $a(e, l), je(e), t[Jl] = e.current, Ic(t), new Ku(e);
  }, Rn.version = "19.2.8", Rn;
}
var lh;
function My() {
  if (lh) return Ef.exports;
  lh = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (c) {
        console.error(c);
      }
  }
  return u(), Ef.exports = Ay(), Ef.exports;
}
var Oy = My();
const Uy = "self-learning", xy = "0.1.0", ah = 4, Ry = "codefyui-locale";
function Bf() {
  var u;
  try {
    const c = window.localStorage.getItem(Ry);
    if (c === "en" || c === "zh-TW") return c;
  } catch {
  }
  return (u = navigator.language) != null && u.startsWith("zh") ? "zh-TW" : "en";
}
const nh = {
  "panel.title": "Self-Learning",
  "panel.subtitle": "Turn a problem into a step-by-step lesson",
  "toolbar.tooltip": "Self-Learning — lesson generator",
  "status.ready": "Ready",
  "status.apiVersion": "Editor plugin API",
  "status.nodeTypes": "Node types available",
  "status.graph": "Canvas",
  "status.graphCount": "{nodes} nodes, {edges} edges",
  "status.location": "You are",
  "status.atTopLevel": "on the graph",
  "status.insideBlock": "inside {path}",
  "gate.tooOld": "This plugin needs a newer CodefyUI: plugin API {required} or later, but this editor reports {actual}.",
  "canvas.busyWarning": "The canvas is not empty. Generating a lesson replaces it — open a new tab first.",
  "canvas.empty": "Canvas is empty - ready to generate.",
  "replay.run": "Replay the demo lesson",
  "replay.running": "Replaying...",
  "replay.subtitle": "Builds the fixture lesson on the canvas, one step at a time.",
  "replay.blocked": "Step out of the block first - edits would land inside it.",
  "replay.backedUp": "Your canvas was saved as {name}. Open it from File > Load to get it back.",
  "replay.backupFailed": "Could not back up your canvas ({error}), so nothing was touched.",
  "replay.compileFailed": "The demo lesson did not pass its own checks: {first}",
  "replay.finished": "Replayed {ok} of {total} steps.",
  "step.pending": "waiting",
  "step.applying": "placing nodes",
  "step.checking": "checking",
  "step.ok": "ok",
  "step.failed": "failed",
  "step.milestone": "milestone",
  "step.mayFail": "expected to report errors",
  "shot.taking": "Photographing step {n} of {total}...",
  "shot.done": "Took {n} screenshots.",
  "shot.failed": "Screenshots failed: {error}",
  "shot.open": "Open",
  "export.building": "Packaging the lesson...",
  "export.ready": "Lesson ready: {n} files.",
  "export.download": "Download the lesson",
  "export.failed": "Could not package the lesson: {error}",
  "run.milestone": "Running the milestone..."
}, Dy = {
  "panel.title": "自學教材",
  "panel.subtitle": "把一個題目變成一步一步的教材",
  "toolbar.tooltip": "自學教材產生器",
  "status.ready": "就緒",
  "status.apiVersion": "編輯器外掛介面版本",
  "status.nodeTypes": "可用節點種類",
  "status.graph": "畫布",
  "status.graphCount": "{nodes} 個節點、{edges} 條連線",
  "status.location": "你目前在",
  "status.atTopLevel": "主圖層",
  "status.insideBlock": "{path} 區塊裡",
  "gate.tooOld": "這個外掛需要較新的 CodefyUI：外掛介面要 {required} 版以上，但這個編輯器回報的是 {actual}。",
  "canvas.busyWarning": "畫布上還有東西。產生教材會蓋掉它——請先開一個新分頁。",
  "canvas.empty": "畫布是空的，可以開始產生。",
  "replay.run": "重播示範課程",
  "replay.running": "重播中...",
  "replay.subtitle": "把示範課程一步一步蓋在畫布上。",
  "replay.blocked": "請先離開區塊——在區塊裡編輯會蓋在裡面。",
  "replay.backedUp": "你原本的畫布已存成 {name}，可以從「檔案 > 載入」拿回來。",
  "replay.backupFailed": "備份失敗（{error}），所以什麼都沒有動。",
  "replay.compileFailed": "示範課程沒通過自己的檢查：{first}",
  "replay.finished": "{total} 步中完成了 {ok} 步。",
  "step.pending": "等待中",
  "step.applying": "放節點",
  "step.checking": "檢查中",
  "step.ok": "完成",
  "step.failed": "失敗",
  "step.milestone": "里程碑",
  "step.mayFail": "這一步預期會報錯",
  "shot.taking": "正在拍第 {n} 步，共 {total} 步...",
  "shot.done": "拍好 {n} 張截圖。",
  "shot.failed": "截圖失敗：{error}",
  "shot.open": "開啟",
  "export.building": "正在打包教材...",
  "export.ready": "教材完成，共 {n} 個檔案。",
  "export.download": "下載教材",
  "export.failed": "打包失敗：{error}",
  "run.milestone": "正在執行里程碑..."
};
function Lf(u) {
  const c = u === "en" ? nh : Dy;
  return function(f, r) {
    const d = c[f] ?? nh[f];
    return r ? d.replace(
      /\{(\w+)\}/g,
      (m, y) => y in r ? String(r[y]) : m
    ) : d;
  };
}
const Cy = "Train a CNN on MNIST", wy = "Load MNIST, batch it, define a small CNN, and train it for a capped number of steps while plotting the loss.", Ny = [{ id: "start", type: "Start", position: { x: -280, y: 200 }, data: { params: {} } }, { id: "dataset", type: "Dataset", position: { x: -40, y: 200 }, data: { params: { name: "MNIST", split: "train", data_dir: "./data" } } }, { id: "dataloader", type: "DataLoader", position: { x: 220, y: 200 }, data: { params: { batch_size: 64, shuffle: !0, num_workers: 0 } } }, { id: "model", type: "SequentialModel", position: { x: 480, y: 20 }, data: { params: { layers: '{"version":2,"nodes":[{"id":"in","type":"Input","ports":[{"id":"p_x","name":"x"}]},{"id":"c1","type":"Conv2d","params":{"in_channels":1,"out_channels":32,"kernel_size":3,"padding":1}},{"id":"r1","type":"ReLU"},{"id":"p1","type":"MaxPool2d","params":{"kernel_size":2,"stride":2}},{"id":"c2","type":"Conv2d","params":{"in_channels":32,"out_channels":64,"kernel_size":3,"padding":1}},{"id":"r2","type":"ReLU"},{"id":"p2","type":"MaxPool2d","params":{"kernel_size":2,"stride":2}},{"id":"f","type":"Flatten"},{"id":"l1","type":"Linear","params":{"in_features":3136,"out_features":128}},{"id":"r3","type":"ReLU"},{"id":"l2","type":"Linear","params":{"in_features":128,"out_features":10}},{"id":"out","type":"Output","ports":[{"id":"p_y","name":"y"}]}],"edges":[{"id":"e1","source":"in","sourceHandle":"p_x","target":"c1"},{"id":"e2","source":"c1","target":"r1"},{"id":"e3","source":"r1","target":"p1"},{"id":"e4","source":"p1","target":"c2"},{"id":"e5","source":"c2","target":"r2"},{"id":"e6","source":"r2","target":"p2"},{"id":"e7","source":"p2","target":"f"},{"id":"e8","source":"f","target":"l1"},{"id":"e9","source":"l1","target":"r3"},{"id":"e10","source":"r3","target":"l2"},{"id":"e11","source":"l2","target":"out","targetHandle":"p_y"}]}' } } }, { id: "loss", type: "Loss", position: { x: 480, y: 380 }, data: { params: { type: "CrossEntropyLoss" } } }, { id: "optimizer", type: "Optimizer", position: { x: 740, y: 20 }, data: { params: { type: "Adam", lr: 1e-3 } } }, { id: "train_loop", type: "TrainingLoop", position: { x: 1e3, y: 200 }, data: { params: { epochs: 1, device: "cpu", max_steps: 50 } } }, { id: "viz", type: "Visualize", position: { x: 1260, y: 200 }, data: { params: { title: "Training loss", plot_type: "line" } } }], Hy = [{ id: "e_trigger", source: "start", sourceHandle: "trigger", target: "dataset", targetHandle: "__trigger", type: "trigger" }, { id: "e_ds", source: "dataset", sourceHandle: "dataset", target: "dataloader", targetHandle: "dataset" }, { id: "e_dl", source: "dataloader", sourceHandle: "dataloader", target: "train_loop", targetHandle: "dataloader" }, { id: "e_model", source: "model", sourceHandle: "model", target: "train_loop", targetHandle: "model" }, { id: "e_optmodel", source: "model", sourceHandle: "model", target: "optimizer", targetHandle: "model" }, { id: "e_loss", source: "loss", sourceHandle: "loss_fn", target: "train_loop", targetHandle: "loss_fn" }, { id: "e_opt", source: "optimizer", sourceHandle: "optimizer", target: "train_loop", targetHandle: "optimizer" }, { id: "e_losses", source: "train_loop", sourceHandle: "losses", target: "viz", targetHandle: "data" }], jy = [], qy = [], $y = [], By = {
  name: Cy,
  description: wy,
  nodes: Ny,
  edges: Hy,
  presets: jy,
  segmentGroups: qy,
  subgraphs: $y
}, Ly = ["A hand-written stand-in for what the decompose phase will later ask an LLM for.", "It exists so that everything downstream of the model - deriving the step", "operations, replaying them, verifying milestones, screenshotting, and emitting", "the lesson - can be built and tested before any LLM is wired up. When the model", "finally arrives, the model is the only new variable.", "", "Refs are the type-derived names planRefs() assigns to mnist-cnn.graph.json.", "The groups follow the canonical order (start, dataset, dataloader, model, loss,", "optimizer, train_loop, viz), so this fixture is expected to PASS every", "mechanical check - which is what makes it useful as the green baseline."], Gy = "用 MNIST 訓練一個小型卷積網路", Yy = "載入 MNIST 手寫數字資料集，分批送進一個小型卷積網路（convolutional neural network，CNN），用交叉熵損失（cross entropy loss）與 Adam 最佳化器訓練它，並把訓練過程中的損失畫出來。", Xy = "修過一學期 Python、第一次接觸深度學習的大學部學生", Qy = 35, Vy = ["知道什麼是陣列與迴圈", "看得懂「訓練資料」與「測試資料」的差別"], Zy = [{ id: "goal-pipeline", text: "說得出一個訓練流程由哪幾塊組成，以及它們的先後順序", steps: ["step-01-data", "step-02-batching", "step-05-training"] }, { id: "goal-objective", text: "分得清「模型」「損失函數」「最佳化器」各自負責什麼", steps: ["step-03-model", "step-04-objective"] }, { id: "goal-evidence", text: "會用損失曲線判斷模型到底有沒有在學", steps: ["step-06-visualise"] }], Ky = [{ id: "step-01-data", title: "先有資料：放上起點與資料集", summary: "Start 決定流程從哪裡開始，Dataset 負責把 MNIST 拿進來。", body: "每一張 CodefyUI 的圖都要有一個 Start 節點，它是流程的起點（entry point）——沒有它，按下執行時系統不知道該從哪一格開始算。\n\n接著放 Dataset，把 `name` 設成 MNIST、`split` 設成 train。MNIST 是六萬張 28×28 的手寫數字灰階圖，每一張都附一個 0 到 9 的正確答案；`split` 選 train 表示我們現在只拿訓練用的那一份，把測試用的那一份留著，等模型訓練完再拿出來考它。\n\n把 Start 的觸發輸出接到 Dataset。這條線跟其他線不一樣：它不搬資料，只表示「先做這一格」。", refs: ["start", "dataset"], checkpoint: "validate", expectedCanvas: "畫布上有兩格：Start 和 Dataset，中間一條觸發線。", terms: [{ zh: "起點", en: "entry point", gloss: "圖開始執行的第一個節點。" }, { zh: "資料集", en: "dataset", gloss: "一批帶著正確答案的資料，用來訓練或評估模型。" }] }, { id: "step-02-batching", title: "分批：加上 DataLoader", summary: "一次餵六萬張會爆記憶體，所以把資料切成小批。", body: `DataLoader 把資料集切成一小批一小批（batch）送出去。這裡把 \`batch_size\` 設成 64，意思是每次拿 64 張圖一起算。

為什麼不一次全部丟進去？兩個理由。一是記憶體裝不下；二是每算完一批就更新一次模型，模型在一輪之內就能被修正很多次，學得比較快。

\`shuffle\` 打開，讓每一輪的順序都不一樣——如果每次都照同樣順序看資料，模型有機會把順序本身背起來，那不是我們要的。

把 Dataset 的輸出接到 DataLoader 的輸入。`, refs: ["dataloader"], checkpoint: "validate", expectedCanvas: "Dataset 後面多了一格 DataLoader，兩者之間一條資料線。", terms: [{ zh: "批次", en: "batch", gloss: "一次一起送進模型計算的一小群樣本。" }] }, { id: "step-03-model", title: "模型：一個小型卷積網路", summary: "SequentialModel 裡面已經疊好一組卷積層，先看懂它的形狀。", body: `放上 SequentialModel。它的內容是一疊按順序執行的層（layer）：兩組「卷積（convolution）→ ReLU → 最大池化（max pooling）」，接著攤平成一維，再走兩層全連接層（fully connected layer），最後輸出 10 個數字。

這 10 個數字對應 0 到 9 十個答案，哪一個最大就代表模型認為答案是哪個。

卷積層負責找出圖上的局部花樣——邊緣、轉角、筆畫的方向；池化層把圖縮小，讓後面的層看到更大的範圍。這一步先不用動任何參數，之後的練習題會請你自己補。`, refs: ["sequentialmodel"], checkpoint: "validate", expectedCanvas: "畫布上多了一格 SequentialModel，還沒有接線。", terms: [{ zh: "層", en: "layer", gloss: "神經網路裡的一段運算，輸入一組數字、輸出另一組。" }, { zh: "卷積", en: "convolution", gloss: "用一個小視窗滑過整張圖，找出局部花樣的運算。" }, { zh: "池化", en: "pooling", gloss: "把一小塊區域壓成一個值，讓圖變小、視野變大。" }] }, { id: "step-04-objective", title: "目標與方法：損失函數與最佳化器", summary: "Loss 說「錯多少」，Optimizer 說「那要怎麼改」。", body: `訓練需要兩樣東西，很容易搞混，所以分開講。

Loss（損失函數，loss function）是計分板：模型猜完之後，它算出這次猜得有多離譜，得到一個數字。分類問題用交叉熵損失（cross entropy loss），它會特別懲罰「很有自信但猜錯」的情況。

Optimizer（最佳化器，optimizer）是修改的人：拿到「錯多少」之後，決定每個參數該往哪個方向、動多少。這裡用 Adam，\`lr\`（學習率，learning rate）0.001 是每一步要走多大。太大會衝過頭，太小會走很久。

Optimizer 需要知道它在改哪個模型，所以把 SequentialModel 的輸出也接一條到 Optimizer。`, refs: ["loss", "optimizer"], checkpoint: "validate", expectedCanvas: "多了 Loss 和 Optimizer 兩格，SequentialModel 有一條線接到 Optimizer。", terms: [{ zh: "損失函數", en: "loss function", gloss: "把「猜得多離譜」變成一個數字的算法。" }, { zh: "最佳化器", en: "optimizer", gloss: "根據損失決定每個參數該怎麼調整的算法。" }, { zh: "學習率", en: "learning rate", gloss: "每一次調整參數時要走多大一步。" }] }, { id: "step-05-training", title: "接起來：訓練迴圈", summary: "TrainingLoop 把資料、模型、損失、最佳化器四條線收在一起，這一步按執行就會真的開始訓練。", body: "TrainingLoop 是把前面所有東西接起來的地方。它有四個必接的輸入：`dataloader`（資料從哪來）、`model`（要訓練誰）、`loss_fn`（怎麼算錯）、`optimizer`（怎麼改）。四條都接上，訓練才成立——少一條，執行時會直接告訴你哪一個沒接。\n\n`epochs` 設 1，表示把訓練資料完整看過一遍；`max_steps` 設 50，表示這堂課只跑 50 批就停，免得等太久。真正要訓練出好模型時會把這個上限拿掉。\n\n現在按執行。你會看到損失從一開始的兩點多掉下來——那就是模型正在學。", refs: ["trainingloop"], checkpoint: "run", expectedCanvas: "TrainingLoop 的四個輸入都接上了，執行後節點邊框轉為完成狀態。", expectedMetrics: [{ name: "train_loss", max: 2, note: "隨機猜十個類別的損失大約是 ln(10) ≈ 2.30；50 批之後應該明顯低於這個數字。" }], terms: [{ zh: "訓練輪", en: "epoch", gloss: "把訓練資料完整看過一遍。" }] }, { id: "step-06-visualise", title: "看見它在學：把損失畫出來", summary: "數字掉下來不夠有說服力，畫成曲線才看得出趨勢。", body: "TrainingLoop 除了輸出訓練好的模型，還會輸出每一步的損失。把 `losses` 接到 Visualize，`plot_type` 選 line，就會得到一條損失曲線。\n\n這條曲線是判斷訓練有沒有出問題最快的方法。往下掉代表在學；平的代表學不動（可能學習率太小，或是接線接錯）；上上下下劇烈跳動通常代表學習率太大。\n\n再按一次執行，這次你會同時得到訓練結果跟那張圖。", refs: ["visualize"], checkpoint: "run", expectedCanvas: "TrainingLoop 的 losses 輸出接到 Visualize，執行後可以在結果面板看到損失曲線。", expectedMetrics: [{ name: "train_loss", max: 2 }], terms: [{ zh: "損失曲線", en: "loss curve", gloss: "把每一步的損失照時間畫出來的折線圖。" }] }], Jy = { removeRefs: ["dataloader", "optimizer"], brief: "這張起始圖故意少了兩格。畫布上其他節點都已經擺好、線也接了一部分，但資料集後面少了「分批」那一格，模型跟訓練迴圈之間少了「決定怎麼修改參數」那一格。把它們補回去、接上線，讓整張圖能跑起來。", hints: ["資料集一次給出全部六萬張，訓練迴圈要的是一批一批。中間少了誰？", "訓練迴圈的 optimizer 輸入是空的。那一格還需要知道它要改的是哪個模型，所以它自己也有一個輸入要接。"], rationales: { dataloader: "把 DataLoader 拿掉，學生才會發現「資料集」跟「一批資料」不是同一件事——這是初學者最常混在一起的兩個概念。", optimizer: "Optimizer 有一個容易被忽略的輸入：它必須連到模型本身。少了這一條，學生會以為最佳化器只跟損失有關。" } }, ky = {
  _comment: Ly,
  title: Gy,
  problemRestated: Yy,
  audience: Xy,
  estimatedMinutes: Qy,
  prerequisites: Vy,
  goals: Zy,
  steps: Ky,
  exercise: Jy
};
function Fy(u) {
  const s = u.slice(u.lastIndexOf(":") + 1).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  return s ? /^[a-z]/.test(s) ? s : `n_${s}` : "node";
}
function xh(u) {
  const c = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ Object.create(null), f = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  for (const d of u.nodes) {
    const m = Fy(d.type);
    let y = r.get(m) ?? 1, p = m;
    for (; f.has(p); )
      y += 1, p = `${m}_${y}`;
    r.set(m, y), f.add(p), c[d.id] = p, s[p] = d.id;
  }
  return { byNodeId: c, byRef: s };
}
function Wy(u, c) {
  const s = /* @__PURE__ */ new Set();
  for (const r of u)
    r.op === "add_node" && r.ref && s.add(r.ref);
  const f = (r, d, m) => {
    if (s.has(r)) return r;
    const y = c.get(r);
    if (y !== void 0) return y;
    throw new Error(
      `op ${d} (${m}) names '${r}', which no batch has bound to a real node id; refusing the batch rather than half-applying it`
    );
  };
  return u.map((r, d) => {
    switch (r.op) {
      case "connect":
        return {
          ...r,
          source: f(r.source, d, r.op),
          target: f(r.target, d, r.op)
        };
      case "set_params":
      case "remove_node":
        return { ...r, node_id: f(r.node_id, d, r.op) };
      case "remove_edge":
        return {
          ...r,
          source: f(r.source, d, r.op),
          target: f(r.target, d, r.op)
        };
      // add_node NAMES a ref rather than referring to one, and clear_graph and
      // auto_layout say nothing about individual nodes at all; they still get
      // copied so a caller can never reach the input array through the output.
      case "add_node":
      case "clear_graph":
      case "auto_layout":
        return { ...r };
    }
  });
}
function Iy(u, c, s) {
  const f = new Map(c.results.map((r) => [r.index, r]));
  u.forEach((r, d) => {
    if (r.op !== "add_node" || !r.ref) return;
    const m = f.get(d);
    if (m && !m.ok) return;
    const y = c.refs[r.ref] ?? (m == null ? void 0 : m.node_id);
    y !== void 0 && s.set(r.ref, y);
  });
}
const uh = {
  "zh-TW": {
    title: "解答說明",
    intro: (u) => `這份練習故意拿掉了 ${u} 個節點。以下依照學生應該補回去的順序列出。`,
    noGaps: "這一課沒有設計練習題。",
    warning: "提醒：起始圖**本來就通不過驗證**，缺的節點補齊之前一定會報錯。這是練習的一部分，不是檔案壞了。",
    gap: (u, c, s) => `第 ${u} 個缺口：${c}（${s}）`,
    params: "參數",
    noParams: "這個節點沒有要設定的參數。",
    edges: "要接的線",
    noEdges: "這個節點沒有連線。",
    incoming: (u, c, s) => `從 ${u} 的 ${c} 接進本節點的 ${s}`,
    outgoing: (u, c, s) => `從本節點的 ${u} 接到 ${c} 的 ${s}`,
    why: "為什麼挖這裡",
    hint: "提示",
    // Full-width, and with no space after it: a Chinese colon already carries
    // its own spacing, and an ASCII one reads as a stray keystroke.
    labelSeparator: "："
  },
  en: {
    title: "Answer key",
    intro: (u) => `This exercise deliberately removes ${u} node${u === 1 ? "" : "s"}, listed in the order a student should restore them.`,
    noGaps: "This lesson has no exercise.",
    warning: "Note: the starter graph is **expected** to fail validation until the gaps are filled. That is the exercise, not a broken file.",
    gap: (u, c, s) => `Gap ${u}: ${c} (${s})`,
    params: "Parameters",
    noParams: "This node has no parameters to set.",
    edges: "Connections to restore",
    noEdges: "This node has no connections.",
    incoming: (u, c, s) => `from ${u}.${c} into this node's ${s}`,
    outgoing: (u, c, s) => `from this node's ${u} into ${c}.${s}`,
    why: "Why this gap",
    hint: "Hint",
    labelSeparator: ": "
  }
};
function Py(u) {
  return uh[u] ?? uh["zh-TW"];
}
function tp(u) {
  const c = Py(u.locale), { removed: s, hints: f } = u.exercise, r = ep(u), d = [`# ${c.title}${c.labelSeparator}${u.title}`, ""];
  return s.length === 0 ? (d.push(c.noGaps, ""), d.join(`
`)) : (d.push(c.intro(s.length), "", c.warning, ""), s.forEach((m, y) => {
    d.push(`## ${c.gap(y + 1, m.ref, m.nodeType)}`, ""), d.push(...ap(m, c)), d.push(...np(m, c, r)), m.rationale && d.push(`**${c.why}**${c.labelSeparator}${m.rationale}`, "");
    const p = f[y];
    p && d.push(`**${c.hint}**${c.labelSeparator}${p}`, "");
  }), d.join(`
`));
}
function ep(u) {
  const { byNodeId: c } = xh(u.finalGraph);
  return (s) => c[s] ?? s;
}
const lp = 80;
function ap(u, c) {
  const s = Object.entries(u.params).map(
    ([d, m]) => [d, ip(m)]
  );
  if (s.length === 0) return [c.noParams, ""];
  const f = s.filter(([, d]) => ih(d)), r = s.filter(([, d]) => !ih(d));
  return [
    `**${c.params}**`,
    "",
    ...f.map(([d, m]) => `- \`${d}\` = \`${m}\``),
    "",
    ...r.flatMap(([d, m]) => [`\`${d}\` =`, "", "```", m, "```", ""])
  ];
}
function ih(u) {
  return u.length <= lp && !u.includes(`
`);
}
function np(u, c, s) {
  return u.edges.length === 0 ? [c.noEdges, ""] : [
    `**${c.edges}**`,
    "",
    ...u.edges.map((f) => `- ${up(f, c, s)}`),
    ""
  ];
}
function up(u, c, s) {
  return u.outgoing ? c.outgoing(u.sourceHandle, s(u.target), u.targetHandle) : c.incoming(s(u.source), u.sourceHandle, u.targetHandle);
}
function ip(u) {
  const c = typeof u == "string" ? u : JSON.stringify(u);
  return c === void 0 ? String(u) : c;
}
function Rh(u, c, s) {
  const f = [...c].sort((d, m) => m.zh.length - d.zh.length);
  let r = !1;
  return u.split(`
`).map((d) => cp.test(d) ? (r = !r, d) : r ? d : fp(d, f, s)).join(`
`);
}
const cp = /^\s{0,3}(```|~~~)/, Af = /(`+)[\s\S]*?\1/g;
function fp(u, c, s) {
  let f = "", r = 0;
  Af.lastIndex = 0;
  for (let d = Af.exec(u); d !== null; d = Af.exec(u))
    f += ch(u.slice(r, d.index), c, s), f += d[0], r = d.index + d[0].length;
  return f + ch(u.slice(r), c, s);
}
const Mf = /[（(][^）)]*[）)]/g;
function sp(u) {
  const c = [];
  Mf.lastIndex = 0;
  for (let s = Mf.exec(u); s !== null; s = Mf.exec(u))
    c.push({ start: s.index, end: s.index + s[0].length, lower: s[0].toLowerCase() });
  return c;
}
function op(u, c, s, f) {
  const r = f.toLowerCase();
  return u.some(
    (d) => (
      // Straight after the term, or wrapped around it.
      (d.start === s || d.start < c && d.end >= s) && d.lower.includes(r)
    )
  );
}
function ch(u, c, s) {
  const f = sp(u);
  let r = "", d = 0;
  for (; d < u.length; ) {
    const m = c.find((v) => u.startsWith(v.zh, d));
    if (!m) {
      r += u[d], d += 1;
      continue;
    }
    const y = d + m.zh.length, p = s.has(m.zh) || op(f, d, y, m.en);
    r += p ? m.zh : `${m.zh}（${m.en}）`, s.add(m.zh), d = y;
  }
  return r;
}
const fh = {
  "zh-TW": {
    problem: "這堂課要解決的問題",
    goals: "學習目標",
    goalSteps: (u) => `（步驟 ${u}）`,
    listSeparator: "、",
    step: (u, c) => `步驟 ${u}：${c}`,
    canvas: "畫布應該長這樣",
    labelSeparator: "：",
    metrics: "預期數值",
    recorded: "實際執行結果",
    runSummary: (u, c, s) => `${u}，花了 ${c} 秒。${s}`,
    note: (u) => `（${u}）`,
    runStatus: {
      succeeded: "成功",
      failed: "失敗",
      cancelled: "被取消",
      interrupted: "被中斷",
      timeout: "逾時"
    },
    notVerified: "這一步沒有通過驗證",
    mayFail: "這一步執行會報錯，這是故意的",
    refusedOp: "操作被拒絕",
    graphCheck: "圖檢查",
    runResult: "執行結果",
    unmet: "沒有達到的預期",
    exercise: "練習",
    hint: (u) => `提示 ${u}`,
    files: "檔案",
    starterFile: "起始圖",
    answerKeyFile: "解答說明",
    answerGraphFile: "完整的圖"
  },
  en: {
    problem: "The problem",
    goals: "Learning goals",
    goalSteps: (u) => ` (steps ${u})`,
    listSeparator: ", ",
    step: (u, c) => `Step ${u}: ${c}`,
    canvas: "What the canvas should look like",
    labelSeparator: ": ",
    metrics: "Expected metrics",
    recorded: "What the run recorded",
    runSummary: (u, c, s) => `${u}, took ${c} s. ${s}`,
    note: (u) => ` (${u})`,
    runStatus: {
      succeeded: "succeeded",
      failed: "failed",
      cancelled: "cancelled",
      interrupted: "interrupted",
      timeout: "timed out"
    },
    notVerified: "This step did not pass verification",
    mayFail: "Running now reports an error, on purpose",
    refusedOp: "Operation refused",
    graphCheck: "Graph check",
    runResult: "Run",
    unmet: "Expectation that did not hold",
    exercise: "Exercise",
    hint: (u) => `Hint ${u}`,
    files: "Files",
    starterFile: "Starter graph",
    answerKeyFile: "Answer key",
    answerGraphFile: "The complete graph"
  }
};
function rp(u) {
  return fh[u] ?? fh["zh-TW"];
}
const dp = "images/";
function hp(u, c = {}) {
  const s = gp(c.assetPath ?? dp), f = rp(u.locale), r = new Map(u.steps.map((m) => [m.id, m.index])), d = /* @__PURE__ */ new Set();
  return [
    Tp(u),
    `# ${u.title}`,
    "",
    `## ${f.problem}`,
    "",
    u.problemRestated,
    "",
    `## ${f.goals}`,
    "",
    ...u.goals.map((m) => Ep(m, r, f)),
    "",
    ...u.steps.map((m) => yp(m, u, f, d, s)),
    mp(u, f)
  ].join(`
`);
}
function mp(u, c) {
  const s = Gf(u.id), f = [`## ${c.exercise}`, "", u.exercise.brief, ""];
  return u.exercise.hints.forEach((r, d) => {
    f.push("<details>", `<summary>${c.hint(d + 1)}</summary>`, "", r, "", "</details>", "");
  }), f.push(
    `**${c.files}**`,
    "",
    `- ${c.starterFile}${c.labelSeparator}\`${s.starter}\``,
    `- ${c.answerKeyFile}${c.labelSeparator}\`${s.answerKey}\``,
    `- ${c.answerGraphFile}${c.labelSeparator}\`${s.answerGraph}\``,
    ""
  ), f.join(`
`);
}
function Gf(u) {
  return {
    starter: `${u}.starter.json`,
    answerGraph: `${u}.answer.json`,
    // Not prefixed by the lesson id: a teacher opens one archive at a time,
    // and `answer-key.md` says what it is at a glance.
    answerKey: "answer-key.md"
  };
}
function gp(u) {
  return u === "" || u.endsWith("/") ? u : `${u}/`;
}
function yp(u, c, s, f, r) {
  var v;
  const d = [
    `## ${s.step(u.index, u.title)}`,
    "",
    `> ${u.summary}`,
    "",
    Rh(u.body, c.glossary, f),
    ""
  ];
  u.screenshot && d.push(`![${u.screenshot.alt}](${r}${u.screenshot.asset})`, ""), d.push(`**${s.canvas}**${s.labelSeparator}${u.expected.canvas}`, ""), u.expected.metrics && u.expected.metrics.length > 0 && d.push(`**${s.metrics}**`, "", ...u.expected.metrics.map((D) => Sp(D, s)), "");
  const m = pp(u, s);
  m && d.push(m, "");
  const y = vp(u, s);
  y && d.push(y, "");
  const p = (v = u.verification) == null ? void 0 : v.run;
  if (p) {
    const D = Object.entries(p.finalMetrics).map(([O, H]) => `${O} = ${H}`).join(s.listSeparator), M = s.runSummary(s.runStatus[p.status], bp(p.durationMs), D);
    d.push(`**${s.recorded}**${s.labelSeparator}${M}`, "");
  }
  return d.join(`
`);
}
function pp(u, c) {
  var f, r;
  if (u.checkpoint.kind !== "may-fail" || u.verification && u.verification.outcome !== "ok") return null;
  const s = ((r = (f = u.verification) == null ? void 0 : f.validate) == null ? void 0 : r.errors) ?? [];
  return Dh([
    `**${c.mayFail}**${c.labelSeparator}${u.checkpoint.because}`,
    ...s.length === 0 ? [] : ["", ...s.map((d) => `- ${c.graphCheck}${c.labelSeparator}${d}`)]
  ]);
}
function Dh(u) {
  return u.map((c) => c === "" ? ">" : `> ${c}`).join(`
`);
}
function vp(u, c) {
  var r;
  const s = u.verification;
  if (!s || s.outcome === "ok") return null;
  const f = [];
  for (const d of s.applied.failed)
    f.push(`- ${c.refusedOp}${c.labelSeparator}${d.op.op} — ${d.error}`);
  for (const d of ((r = s.validate) == null ? void 0 : r.errors) ?? [])
    f.push(`- ${c.graphCheck}${c.labelSeparator}${d}`);
  if (s.run) {
    f.push(`- ${c.runResult}${c.labelSeparator}${c.runStatus[s.run.status]}`);
    for (const d of s.run.unmet)
      f.push(`- ${c.unmet}${c.labelSeparator}${d}`);
  }
  return Dh([`**${c.notVerified}**`, "", ...f]);
}
function Sp(u, c) {
  const s = [];
  u.min !== void 0 && s.push(`≥ ${u.min}`), u.max !== void 0 && s.push(`≤ ${u.max}`);
  const f = s.length > 0 ? ` ${s.join(", ")}` : "";
  return `- ${u.name}${f}${u.note ? c.note(u.note) : ""}`;
}
function bp(u) {
  return (u / 1e3).toFixed(1);
}
function Ep(u, c, s) {
  const f = u.steps.map((r) => c.get(r)).filter((r) => r !== void 0);
  return f.length === 0 ? `- ${u.text}` : `- ${u.text}${s.goalSteps(f.join(s.listSeparator))}`;
}
function Tp(u) {
  return `${[
    "---",
    `title: ${Of(u.title)}`,
    `audience: ${Of(u.audience)}`,
    `estimatedMinutes: ${u.estimatedMinutes}`,
    "prerequisites:",
    ...u.prerequisites.map((s) => `  - ${Of(s)}`),
    "---"
  ].join(`
`)}
`;
}
function Of(u) {
  return `"${u.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}
const sh = {
  "zh-TW": {
    audience: (u) => `對象：${u}`,
    minutes: (u) => `約 ${u} 分鐘`,
    prerequisites: (u) => `先備知識：${u}`,
    listSeparator: "、",
    problem: "這堂課要解決的問題",
    goals: "學習目標",
    goalSteps: (u) => `（步驟 ${u}）`,
    step: (u, c) => `步驟 ${u}：${c}`,
    canvas: "畫布應該長這樣",
    labelSeparator: "：",
    metrics: "預期數值",
    recorded: "實際執行結果",
    runSummary: (u, c, s) => `${u}，花了 ${c} 秒。${s}`,
    note: (u) => `（${u}）`,
    runStatus: {
      succeeded: "成功",
      failed: "失敗",
      cancelled: "被取消",
      interrupted: "被中斷",
      timeout: "逾時"
    },
    notVerified: "這一步沒有通過驗證",
    mayFail: "這一步執行會報錯，這是故意的",
    refusedOp: "操作被拒絕",
    graphCheck: "圖檢查",
    runResult: "執行結果",
    unmet: "沒有達到的預期",
    exercise: "練習",
    hint: (u) => `提示 ${u}`,
    files: "檔案",
    starterFile: "起始圖",
    answerKeyFile: "解答說明",
    answerGraphFile: "完整的圖"
  },
  en: {
    audience: (u) => `Audience: ${u}`,
    minutes: (u) => `about ${u} minutes`,
    prerequisites: (u) => `Prerequisites: ${u}`,
    listSeparator: ", ",
    problem: "The problem",
    goals: "Learning goals",
    goalSteps: (u) => ` (steps ${u})`,
    step: (u, c) => `Step ${u}: ${c}`,
    canvas: "What the canvas should look like",
    labelSeparator: ": ",
    metrics: "Expected metrics",
    recorded: "What the run recorded",
    runSummary: (u, c, s) => `${u}, took ${c} s. ${s}`,
    note: (u) => ` (${u})`,
    runStatus: {
      succeeded: "succeeded",
      failed: "failed",
      cancelled: "cancelled",
      interrupted: "interrupted",
      timeout: "timed out"
    },
    notVerified: "This step did not pass verification",
    mayFail: "Running now reports an error, on purpose",
    refusedOp: "Operation refused",
    graphCheck: "Graph check",
    runResult: "Run",
    unmet: "Expectation that did not hold",
    exercise: "Exercise",
    hint: (u) => `Hint ${u}`,
    files: "Files",
    starterFile: "Starter graph",
    answerKeyFile: "Answer key",
    answerGraphFile: "The complete graph"
  }
};
function zp(u) {
  return sh[u] ?? sh["zh-TW"];
}
const _p = `
@page { size: A4; margin: 18mm 16mm; }

* { -webkit-print-color-adjust: exact; print-color-adjust: exact; box-sizing: border-box; }

body {
  font-family: "Noto Sans TC","PingFang TC","Microsoft JhengHei","Heiti TC", system-ui, sans-serif;
  line-height: 1.75;
  font-size: 11pt;
  color: #14171f;
  background: #ffffff;
  margin: 0;
}

h1 { font-size: 20pt; margin: 0 0 0.4em; }
h2 { font-size: 14pt; margin: 1.6em 0 0.5em; }
h3 { font-size: 12pt; margin: 1.2em 0 0.4em; }
h1,h2,h3 { break-after: avoid; }

p { margin: 0 0 0.8em; orphans: 2; widows: 2; }
code { font-family: "Cascadia Mono", Consolas, "Courier New", monospace; font-size: 0.92em;
       background: #f0f1f4; padding: 0.1em 0.3em; border-radius: 3px; }
pre { background: #f0f1f4; padding: 0.8em 1em; border-radius: 6px; overflow-wrap: anywhere;
      white-space: pre-wrap; break-inside: avoid; }
pre code { background: none; padding: 0; }

.meta { color: #5a6072; font-size: 9.5pt; margin: 0 0 1.5em; }
.meta span + span::before { content: " · "; }

.summary { color: #3c4255; font-style: normal; margin: 0 0 0.9em;
           border-left: 3px solid #c9ced9; padding-left: 0.8em; }

.step { break-inside: avoid; }
.step { margin: 0 0 1.8em; }
.shot { margin: 0.9em 0; break-inside: avoid; }
.shot img { max-width: 100%; height: auto; border: 1px solid #d7dae2; border-radius: 6px; }
.shot figcaption { color: #5a6072; font-size: 9pt; margin-top: 0.35em; }
.shot .missing { color: #5a6072; font-size: 9.5pt; border: 1px dashed #c9ced9;
                 border-radius: 6px; padding: 0.8em; }

.expected { background: #f4f6fa; border-radius: 6px; padding: 0.6em 0.9em; margin: 0.8em 0; }
.metrics { margin: 0.4em 0 0; padding-left: 1.2em; }
.warn { border-left: 4px solid #b4520a; background: #fdf3ea; padding: 0.7em 0.9em;
        border-radius: 0 6px 6px 0; margin: 0.9em 0; }
.warn ul { margin: 0.4em 0 0; padding-left: 1.2em; }
.note { border-left: 4px solid #2c6cb0; background: #eef4fb; padding: 0.7em 0.9em;
        border-radius: 0 6px 6px 0; margin: 0.9em 0; }

.hint { break-inside: avoid; margin: 0.6em 0; }
.hint h3 { margin: 0 0 0.2em; }
.files { color: #3c4255; }
`;
function Ap(u, c) {
  const s = zp(u.locale), f = new Map(u.steps.map((m) => [m.id, m.index])), r = /* @__PURE__ */ new Set(), d = [
    `<h1>${Et(u.title)}</h1>`,
    `<p class="meta"><span>${Et(s.audience(u.audience))}</span><span>${Et(s.minutes(u.estimatedMinutes))}</span></p>`,
    ...u.prerequisites.length === 0 ? [] : [
      `<p class="meta">${Et(
        s.prerequisites(u.prerequisites.join(s.listSeparator))
      )}</p>`
    ],
    `<h2>${Et(s.problem)}</h2>`,
    ...Fu(u.problemRestated),
    `<h2>${Et(s.goals)}</h2>`,
    "<ul>",
    ...u.goals.map((m) => Op(m, f, s)),
    "</ul>",
    ...u.steps.map((m) => Up(m, u, s, r, c)),
    ...Mp(u, s)
  ];
  return [
    "<!DOCTYPE html>",
    `<html lang="${Et(u.locale)}">`,
    "<head>",
    '<meta charset="utf-8">',
    `<title>${Et(u.title)}</title>`,
    "<style>",
    _p.trim(),
    "</style>",
    "</head>",
    "<body>",
    ...d,
    "</body>",
    "</html>",
    ""
  ].join(`
`);
}
function Mp(u, c) {
  const s = Gf(u.id);
  return [
    // Its own class as well as `step`, so the print rules apply but a count of
    // the lesson's steps is not quietly one too high.
    '<section class="step exercise">',
    `<h2>${Et(c.exercise)}</h2>`,
    ...Fu(u.exercise.brief),
    ...u.exercise.hints.flatMap((f, r) => [
      '<div class="hint">',
      `<h3>${Et(c.hint(r + 1))}</h3>`,
      ...Fu(f),
      "</div>"
    ]),
    `<p class="files"><strong>${Et(c.files)}</strong></p>`,
    ...Yf([
      `${c.starterFile}${c.labelSeparator}${s.starter}`,
      `${c.answerKeyFile}${c.labelSeparator}${s.answerKey}`,
      `${c.answerGraphFile}${c.labelSeparator}${s.answerGraph}`
    ]),
    "</section>"
  ];
}
function Op(u, c, s) {
  const f = u.steps.map((d) => c.get(d)).filter((d) => d !== void 0), r = f.length === 0 ? "" : s.goalSteps(f.join(s.listSeparator));
  return `<li>${Et(u.text + r)}</li>`;
}
function Up(u, c, s, f, r) {
  return [
    '<section class="step">',
    `<h2>${Et(s.step(u.index, u.title))}</h2>`,
    `<p class="summary">${Et(u.summary)}</p>`,
    ...Fu(Rh(u.body, c.glossary, f)),
    ...wp(u, r),
    `<p class="expected"><strong>${Et(s.canvas)}</strong>${Et(s.labelSeparator + u.expected.canvas)}</p>`,
    ...Dp(u, s),
    ...xp(u, s),
    ...Rp(u, s),
    ...Cp(u, s),
    "</section>"
  ].join(`
`);
}
function xp(u, c) {
  var f, r;
  if (u.checkpoint.kind !== "may-fail") return [];
  if (u.verification && u.verification.outcome !== "ok") return [];
  const s = ((r = (f = u.verification) == null ? void 0 : f.validate) == null ? void 0 : r.errors) ?? [];
  return [
    '<div class="note">',
    `<p><strong>${Et(c.mayFail)}</strong>${Et(c.labelSeparator + u.checkpoint.because)}</p>`,
    ...Yf(s.map((d) => c.graphCheck + c.labelSeparator + d)),
    "</div>"
  ];
}
function Rp(u, c) {
  var r;
  const s = u.verification;
  if (!s || s.outcome === "ok") return [];
  const f = [
    ...s.applied.failed.map(
      (d) => `${c.refusedOp}${c.labelSeparator}${d.op.op} - ${d.error}`
    ),
    ...(((r = s.validate) == null ? void 0 : r.errors) ?? []).map(
      (d) => `${c.graphCheck}${c.labelSeparator}${d}`
    )
  ];
  return s.run && (f.push(`${c.runResult}${c.labelSeparator}${c.runStatus[s.run.status]}`), f.push(...s.run.unmet.map((d) => `${c.unmet}${c.labelSeparator}${d}`))), [
    '<div class="warn">',
    `<p><strong>${Et(c.notVerified)}</strong></p>`,
    ...Yf(f),
    "</div>"
  ];
}
function Yf(u) {
  return u.length === 0 ? [] : ["<ul>", ...u.map((c) => `<li>${Et(c)}</li>`), "</ul>"];
}
function Dp(u, c) {
  const s = u.expected.metrics ?? [];
  if (s.length === 0) return [];
  const f = s.map((r) => {
    const d = [];
    r.min !== void 0 && d.push(`≥ ${r.min}`), r.max !== void 0 && d.push(`≤ ${r.max}`);
    const m = d.length === 0 ? "" : ` ${d.join(", ")}`, y = r.note ? c.note(r.note) : "";
    return `<li>${Et(r.name + m + y)}</li>`;
  });
  return [
    '<div class="note">',
    `<strong>${Et(c.metrics)}</strong>`,
    '<ul class="metrics">',
    ...f,
    "</ul>",
    "</div>"
  ];
}
function Cp(u, c) {
  var d;
  const s = (d = u.verification) == null ? void 0 : d.run;
  if (!s) return [];
  const f = Object.entries(s.finalMetrics).map(([m, y]) => `${m} = ${y}`).join(c.listSeparator), r = c.runSummary(c.runStatus[s.status], (s.durationMs / 1e3).toFixed(1), f);
  return [
    `<p class="recorded"><strong>${Et(c.recorded)}</strong>${Et(c.labelSeparator + r)}</p>`
  ];
}
function wp(u, c) {
  const s = u.screenshot;
  if (!s) return [];
  const f = c(s.asset);
  return f === void 0 ? ['<div class="shot">', `<p class="missing">${Et(s.alt)}</p>`, "</div>"] : [
    '<div class="shot">',
    `<img src="${Et(f)}" alt="${Et(s.alt)}" width="${s.width}" height="${s.height}">`,
    "</div>"
  ];
}
function Fu(u) {
  const c = [];
  let s = [], f = null;
  const r = () => {
    s.length !== 0 && (c.push(`<p>${Np(s.join("<br>"))}</p>`), s = []);
  }, d = () => {
    f !== null && (c.push(`<pre><code>${f.join(`
`)}</code></pre>`), f = null);
  };
  for (const m of Et(u).split(`
`)) {
    if (/^\s{0,3}(```|~~~)/.test(m)) {
      f === null ? (r(), f = []) : d();
      continue;
    }
    if (f !== null) {
      f.push(m);
      continue;
    }
    if (m.trim() === "") {
      r();
      continue;
    }
    s.push(m);
  }
  return d(), r(), c;
}
function Np(u) {
  return u.replace(/(`+)([\s\S]*?)\1/g, (c, s, f) => `<code>${f}</code>`);
}
function Et(u) {
  return u.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const Hp = jp();
function jp() {
  const u = new Uint32Array(256);
  for (let c = 0; c < 256; c++) {
    let s = c;
    for (let f = 0; f < 8; f++)
      s = s & 1 ? s >>> 1 ^ 3988292384 : s >>> 1;
    u[c] = s >>> 0;
  }
  return u;
}
function qp(u) {
  let c = 4294967295;
  for (let s = 0; s < u.length; s++)
    c = c >>> 8 ^ Hp[(c ^ u[s]) & 255];
  return (c ^ 4294967295) >>> 0;
}
const $p = 67324752, Bp = 33639248, Lp = 101010256, Hf = 30, jf = 46, Ch = 22, Uf = 20, oh = 2048, rh = 0;
function Gp(u, c) {
  const s = Qp(c), f = new TextEncoder(), r = u.map((O) => f.encode(O.path));
  Yp(u, r);
  const d = u.map((O) => qp(O.bytes)), m = [], y = [];
  let p = 0;
  for (const [O, H] of u.entries()) {
    const q = r[O];
    y.push(p);
    const X = new Uint8Array(Hf), N = new DataView(X.buffer);
    N.setUint32(0, $p, !0), N.setUint16(4, Uf, !0), N.setUint16(6, oh, !0), N.setUint16(8, rh, !0), N.setUint16(10, s.time, !0), N.setUint16(12, s.date, !0), N.setUint32(14, d[O], !0), N.setUint32(18, H.bytes.length, !0), N.setUint32(22, H.bytes.length, !0), N.setUint16(26, q.length, !0), N.setUint16(28, 0, !0), m.push(X, q, H.bytes), p += Hf + q.length + H.bytes.length;
  }
  const v = p;
  for (const [O, H] of u.entries()) {
    const q = r[O], X = new Uint8Array(jf), N = new DataView(X.buffer);
    N.setUint32(0, Bp, !0), N.setUint16(4, Uf, !0), N.setUint16(6, Uf, !0), N.setUint16(8, oh, !0), N.setUint16(10, rh, !0), N.setUint16(12, s.time, !0), N.setUint16(14, s.date, !0), N.setUint32(16, d[O], !0), N.setUint32(20, H.bytes.length, !0), N.setUint32(24, H.bytes.length, !0), N.setUint16(28, q.length, !0), N.setUint16(30, 0, !0), N.setUint16(32, 0, !0), N.setUint16(34, 0, !0), N.setUint16(36, 0, !0), N.setUint32(38, 0, !0), N.setUint32(42, y[O], !0), m.push(X, q), p += jf + q.length;
  }
  const D = new Uint8Array(Ch), M = new DataView(D.buffer);
  return M.setUint32(0, Lp, !0), M.setUint16(4, 0, !0), M.setUint16(6, 0, !0), M.setUint16(8, u.length, !0), M.setUint16(10, u.length, !0), M.setUint32(12, p - v, !0), M.setUint32(16, v, !0), M.setUint16(20, 0, !0), m.push(D), Vp(m);
}
function Yp(u, c) {
  if (u.length > 65535)
    throw new Error(
      `zip: ${u.length} entries exceeds the 65535 a non-ZIP64 archive can record.`
    );
  const s = /* @__PURE__ */ new Set();
  for (const [r, d] of u.entries()) {
    if (Xp(d.path), s.has(d.path))
      throw new Error(`zip: duplicate path ${d.path}.`);
    if (s.add(d.path), c[r].length > 65535)
      throw new Error(
        `zip: path is ${c[r].length} bytes as UTF-8, past the 65535 a name field can state.`
      );
  }
  const f = u.reduce(
    (r, d, m) => r + Hf + jf + 2 * c[m].length + d.bytes.length,
    Ch
  );
  if (f > 4294967295)
    throw new Error(
      `zip: archive would be ${f} bytes, past the 4 GiB a non-ZIP64 archive can address.`
    );
}
function Xp(u) {
  if (u === "")
    throw new Error("zip: an entry path may not be empty.");
  if (u.includes("\\"))
    throw new Error(`zip: path ${u} contains a backslash; separators are forward slashes.`);
  if (/[\u0000-\u001f\u007f]/.test(u))
    throw new Error(`zip: path ${JSON.stringify(u)} contains a control character.`);
  for (const c of u.split("/")) {
    if (c === "")
      throw new Error(
        `zip: path ${u} has an empty segment; it must be relative and name a file.`
      );
    if (c === "." || c === "..")
      throw new Error(`zip: path ${u} contains a ${c} segment.`);
  }
}
function Qp(u) {
  const c = u.getUTCFullYear();
  if (Number.isNaN(c))
    throw new Error("zip: the archive timestamp is not a valid Date.");
  if (c < 1980 || c > 2107)
    throw new Error(
      `zip: ${c} is outside the 1980 to 2107 range a DOS timestamp can represent.`
    );
  const s = c - 1980 << 9 | u.getUTCMonth() + 1 << 5 | u.getUTCDate(), f = u.getUTCHours() << 11 | u.getUTCMinutes() << 5 | u.getUTCSeconds() >> 1;
  return { date: s, time: f };
}
function Vp(u) {
  const c = u.reduce((r, d) => r + d.length, 0), s = new Uint8Array(c);
  let f = 0;
  for (const r of u)
    s.set(r, f), f += r.length;
  return s;
}
const Zp = /^[A-Za-z0-9._-]+$/;
function Kp(u, c) {
  wh(u);
  const s = c.getUTCFullYear();
  if (Number.isNaN(s))
    throw new Error("archive: the build timestamp is not a valid Date.");
  const f = String(c.getUTCMonth() + 1).padStart(2, "0"), r = String(c.getUTCDate()).padStart(2, "0");
  return `lesson-${u}-${s}${f}${r}.zip`;
}
function wh(u) {
  if (!Zp.test(u))
    throw new Error(
      `archive: lesson id ${JSON.stringify(u)} is not a slug; it may only contain letters, digits, dot, hyphen and underscore.`
    );
}
const Jp = /[:*?"<>|]/, kp = /* @__PURE__ */ new Set([
  "con",
  "prn",
  "aux",
  "nul",
  ...Array.from({ length: 9 }, (u, c) => `com${c + 1}`),
  ...Array.from({ length: 9 }, (u, c) => `lpt${c + 1}`)
]);
function Fp(u, c) {
  if (wh(u.lessonId), u.files.length === 0)
    throw new Error("archive: a lesson archive with no files in it is not worth downloading.");
  const s = /* @__PURE__ */ new Map();
  for (const f of u.files) {
    Wp(f.path);
    const r = f.path.toLowerCase(), d = s.get(r);
    if (d !== void 0)
      throw new Error(
        `archive: ${d} and ${f.path} differ only in case, and would overwrite each other on Windows and macOS.`
      );
    s.set(r, f.path);
  }
  return Gp(u.files, c);
}
function Wp(u) {
  for (const c of u.split("/")) {
    if (Jp.test(c))
      throw new Error(
        `archive: ${u} contains a character Windows cannot put in a filename.`
      );
    if (c.endsWith(".") || c.endsWith(" "))
      throw new Error(
        `archive: ${u} has a segment ending in a dot or a space, which Windows would silently rename.`
      );
    const s = c.split(".")[0].toLowerCase();
    if (kp.has(s))
      throw new Error(`archive: ${u} uses ${s}, which is a reserved device name on Windows.`);
  }
}
const Ip = new TextEncoder(), Ml = (u) => Ip.encode(u);
function Pp(u, c, s) {
  var d;
  const f = Gf(u.id), r = [
    { path: "README.txt", bytes: Ml(e0(u, f)) },
    { path: "lesson.md", bytes: Ml(hp(u)) },
    {
      path: "lesson.html",
      // The printable page must carry its own pictures: it is opened straight
      // from the extracted folder, where a relative path into images/ works
      // but an emailed single file would not.
      bytes: Ml(Ap(u, (m) => s(m) || void 0))
    },
    { path: "lesson.json", bytes: Ml(`${JSON.stringify(u, null, 2)}
`) },
    { path: "graph.json", bytes: Ml(`${JSON.stringify(u.finalGraph, null, 2)}
`) },
    { path: f.starter, bytes: Ml(`${JSON.stringify(u.exercise.starterGraph, null, 2)}
`) },
    { path: f.answerGraph, bytes: Ml(`${JSON.stringify(u.exercise.answerGraph, null, 2)}
`) },
    { path: f.answerKey, bytes: Ml(tp(u)) }
  ];
  for (const m of u.steps) {
    const y = (d = m.screenshot) == null ? void 0 : d.asset;
    if (!y) continue;
    const p = c.get(y);
    p && r.push({ path: y, bytes: p });
  }
  return r;
}
function t0(u, c, s, f) {
  const r = Pp(u, c, s);
  return {
    name: Kp(u.id, f),
    bytes: Fp({ lessonId: u.id, files: r }, f)
  };
}
const dh = {
  "zh-TW": (u, c) => `${u.title}

這個資料夾裡有什麼

  lesson.md          教材本體，用任何 Markdown 閱讀器打開
  lesson.html        可列印版。用瀏覽器打開，按 Ctrl+P，選「另存為 PDF」
  lesson.json        機器可讀的教材，可以再匯入回產生器
  graph.json         完成的圖，已經確認跑得起來
  ${c.starter}${" ".repeat(Math.max(1, 19 - c.starter.length))}給學生的起始圖，故意留了缺口
  ${c.answerGraph}${" ".repeat(Math.max(1, 19 - c.answerGraph.length))}完整的圖，也就是練習的答案
  ${c.answerKey}${" ".repeat(Math.max(1, 19 - c.answerKey.length))}拿掉了哪些節點、參數是什麼、為什麼挖那裡
  images/            每一個步驟的截圖

起始圖本來就通不過驗證，缺的節點補齊之前一定會報錯。那是練習的一部分。

在 CodefyUI 裡用「檔案 > 載入」開啟 .json 檔。
`,
  en: (u, c) => `${u.title}

What is in this folder

  lesson.md          the lesson itself; open it in any Markdown reader
  lesson.html        printable. Open in a browser, press Ctrl+P, "Save as PDF"
  lesson.json        the machine-readable lesson, re-importable
  graph.json         the finished graph, confirmed to run
  ${c.starter}       the student's starter graph, with deliberate gaps
  ${c.answerGraph}   the complete graph, which is the exercise's answer
  ${c.answerKey}     which nodes were removed, their settings, and why
  images/            one screenshot per step

The starter graph is expected to fail validation until the gaps are filled.
That is the exercise, not a broken file.

Open a .json file in CodefyUI with File > Load.
`
};
function e0(u, c) {
  return (dh[u.locale] ?? dh["zh-TW"])(u, c);
}
function l0(u) {
  const c = [], s = h0(u), f = /* @__PURE__ */ new Map();
  for (const [y, p] of u.groups.entries())
    for (const v of p.refs) {
      const D = f.get(v);
      D ? D.push(y) : f.set(v, [y]);
    }
  const r = [...f].filter(([, y]) => y.length > 1);
  for (const [y, p] of r) {
    const v = [...new Set(p)];
    c.push({
      code: "partition",
      message: v.length > 1 ? `Steps ${v.join(" and ")} both introduce '${y}'; exactly one step may.` : `Step ${v[0]} introduces '${y}' more than once.`,
      steps: v,
      refs: [y]
    });
  }
  const d = new Set(s);
  for (const [y, p] of f) {
    if (d.has(y)) continue;
    const v = [...new Set(p)];
    c.push({
      code: "partition",
      message: `Step ${v.join(" and ")} introduces '${y}', which is not a node in the graph.`,
      steps: v,
      refs: [y]
    });
  }
  const m = s.filter((y) => !f.has(y));
  return m.length > 0 && c.push({
    code: "partition",
    message: `No step introduces ${Nh(m)}, so the lesson never builds ${m.length === 1 ? "it" : "them"}.`,
    steps: [],
    refs: m
  }), c;
}
function a0(u) {
  const c = [], s = new Map(u.canonicalOrder.map((f, r) => [f, r]));
  for (const [f, r] of u.groups.entries()) {
    const d = r.refs.map((p) => s.get(p)).filter((p) => p !== void 0);
    if (d.length === 0) continue;
    const m = new Set(d), y = [];
    for (let p = Math.min(...d); p <= Math.max(...d); p += 1) {
      if (m.has(p)) continue;
      const v = u.canonicalOrder[p];
      v !== void 0 && y.push(v);
    }
    y.length !== 0 && c.push({
      code: "contiguity",
      message: `Step ${f} is not one run of the build order: it reaches past ${Nh(y)}, which ${y.length === 1 ? "it does" : "they do"} not introduce.`,
      steps: [f],
      refs: y
    });
  }
  return c;
}
function n0(u) {
  const c = [], s = u.graph.edges.filter((m) => !u0(m)), f = i0(u), r = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set();
  for (const [m, y] of u.groups.entries()) {
    for (const p of y.refs) r.add(p);
    for (const p of s) {
      const v = u.byNodeId[p.target];
      if (v === void 0 || !r.has(v)) continue;
      const D = u.byNodeId[p.source];
      if (D !== void 0 && r.has(D) || d.has(p.id)) continue;
      d.add(p.id);
      const M = D ?? p.source, O = D === void 0 ? void 0 : f.get(D);
      c.push({
        code: "prefix-closure",
        message: O === void 0 ? `Step ${m} introduces '${v}', but its input '${M}' is in no step at all.` : `Step ${m} introduces '${v}' before '${M}', which feeds it in step ${O}.`,
        steps: [m],
        refs: [M, v]
      });
    }
  }
  return c;
}
function u0(u) {
  return u.sourceHandle === "trigger";
}
function i0(u) {
  const c = /* @__PURE__ */ new Map();
  for (const [s, f] of u.groups.entries())
    for (const r of f.refs)
      c.has(r) || c.set(r, s);
  return c;
}
const hh = 3;
function c0(u) {
  var d;
  const c = u.groups.map((m) => m.refs.length), s = f0(c);
  if (s <= 0) return [];
  const f = hh * s, r = [];
  for (const [m, y] of c.entries())
    y <= f || r.push({
      code: "balance",
      message: `Step ${m} introduces ${y} nodes, more than ${hh}x the median step of ${s}; split it.`,
      steps: [m],
      refs: [...((d = u.groups[m]) == null ? void 0 : d.refs) ?? []]
    });
  return r;
}
function f0(u) {
  if (u.length === 0) return 0;
  const c = [...u].sort((f, r) => f - r), s = Math.floor(c.length / 2);
  return c.length % 2 === 1 ? c[s] ?? 0 : ((c[s - 1] ?? 0) + (c[s] ?? 0)) / 2;
}
function s0(u, c) {
  const s = [], f = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
  for (const y of c.graph.nodes) {
    const p = c.byNodeId[y.id];
    p !== void 0 && f.set(p, y.type), r.add(y.type), r.add(xf(y.type));
  }
  const d = [...r].sort((y, p) => p.length - y.length || y.localeCompare(p)), m = /* @__PURE__ */ new Set();
  for (const [y, p] of u.entries()) {
    for (const D of p.refs) {
      const M = f.get(D);
      M !== void 0 && (m.add(M), m.add(xf(M)));
    }
    let v = o0(p.body);
    for (const D of d) {
      if (m.has(D)) continue;
      const M = new RegExp(
        String.raw`(?<![\w-])` + r0(D) + String.raw`(?![\w-])`,
        "g"
      );
      if (!M.test(v)) continue;
      v = v.replace(M, (H) => " ".repeat(H.length));
      const O = [];
      for (const [H, q] of f)
        m.has(q) || (q === D || xf(q) === D) && O.push(H);
      s.push({
        code: "prose-grounding",
        message: `Step ${y} names '${D}', which no step up to here puts on the canvas.`,
        steps: [y],
        refs: O
      });
    }
  }
  return s;
}
function xf(u) {
  const c = u.lastIndexOf(":");
  return c >= 0 ? u.slice(c + 1) : u;
}
function o0(u) {
  const c = (s) => s.replace(/[^\n]/g, " ");
  return u.replace(/^[ \t]*(```|~~~)[\s\S]*?^[ \t]*\1[ \t]*$/gm, c).replace(/(`+)[\s\S]*?\1/g, c);
}
function r0(u) {
  return u.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function d0(u, c) {
  return [
    ...l0(u),
    ...a0(u),
    ...n0(u),
    ...c0(u),
    ...s0(c, u)
  ];
}
function h0(u) {
  const c = [];
  for (const s of u.graph.nodes) {
    const f = u.byNodeId[s.id];
    f !== void 0 && c.push(f);
  }
  return c;
}
function Nh(u) {
  return u.map((c) => `'${c}'`).join(", ");
}
const m0 = "trigger", g0 = "__trigger";
function y0(u) {
  const { graph: c, byRef: s, groups: f } = u, r = new Map(c.nodes.map((H) => [H.id, H])), d = [], m = /* @__PURE__ */ new Set(), y = (H) => {
    const q = s[H], X = q === void 0 ? void 0 : r.get(q);
    return X || (m.has(H) || (m.add(H), d.push(
      q === void 0 ? `ref '${H}' is not one of the graph's refs; they are: ${Object.keys(s).join(", ") || "(none)"}` : `ref '${H}' points at node id '${q}', which is not in the proven graph`
    )), null);
  }, p = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map();
  f.forEach((H, q) => {
    for (const X of H.refs) {
      const N = y(X);
      N && (p.set(N.id, q), v.set(N.id, X), D.set(N.id, [...D.get(N.id) ?? [], { ref: X, group: q }]));
    }
  });
  for (const H of c.nodes) {
    const q = D.get(H.id) ?? [];
    if (q.length === 0)
      d.push(
        `node '${H.id}' (${H.type}) is in the proven graph but no group introduces it`
      );
    else if (q.length > 1) {
      const X = q.map((N) => `'${N.ref}' in group ${N.group + 1}`).join(", ");
      d.push(
        `node '${H.id}' (${H.type}) is introduced by more than one group: ${X}`
      );
    }
  }
  for (const H of c.edges)
    for (const q of [H.source, H.target])
      r.has(q) || d.push(
        `edge '${H.id}' reaches node '${q}', which is not in the proven graph`
      );
  if (f.forEach((H, q) => {
    for (const X of H.setParams ?? []) {
      const N = y(X.ref);
      if (!N) continue;
      const P = p.get(N.id);
      if (P !== void 0 && P > q) {
        const k = X.keys.map((V) => `'${V}'`).join(", ");
        d.push(
          `group ${q + 1} reveals ${k} of ref '${X.ref}', but '${X.ref}' is not introduced until group ${P + 1}`
        );
      }
      for (const k of X.keys)
        if (!Object.prototype.hasOwnProperty.call(N.data.params, k)) {
          const V = Object.keys(N.data.params).join(", ") || "(none)";
          d.push(
            `group ${q + 1} defers parameter '${k}' of ref '${X.ref}' (node '${N.id}'), but that node has no such parameter; it has: ${V}`
          );
        }
    }
  }), d.length > 0) throw new p0(d);
  const M = /* @__PURE__ */ new Map();
  for (const H of f)
    for (const q of H.setParams ?? []) {
      const X = M.get(q.ref) ?? /* @__PURE__ */ new Set();
      for (const N of q.keys) X.add(N);
      M.set(q.ref, X);
    }
  const O = f.map((H) => {
    const q = H.refs.map((N) => {
      const P = r.get(s[N]), k = M.get(N), V = Object.fromEntries(
        Object.entries(P.data.params).filter(([dt]) => !(k != null && k.has(dt)))
      ), tt = {
        op: "add_node",
        ref: N,
        node_type: P.type,
        position: { x: P.position.x, y: P.position.y }
      };
      return Object.keys(V).length > 0 && (tt.params = V), tt;
    }), X = [];
    for (const N of H.setParams ?? []) {
      const P = r.get(s[N.ref]);
      q.push({
        op: "set_params",
        node_id: N.ref,
        params: Object.fromEntries(N.keys.map((k) => [k, P.data.params[k]]))
      }), X.includes(N.ref) || X.push(N.ref);
    }
    return { ops: q, introduces: [...H.refs], reveals: X };
  });
  for (const H of c.edges) {
    const q = Math.max(p.get(H.source), p.get(H.target)), X = H.sourceHandle === m0;
    O[q].ops.push({
      op: "connect",
      source: v.get(H.source),
      source_handle: H.sourceHandle,
      target: v.get(H.target),
      target_handle: X ? g0 : H.targetHandle
    });
  }
  return O;
}
class p0 extends Error {
  constructor(s) {
    super(`cannot derive lesson steps from this grouping:
- ${s.join(`
- `)}`);
    ku(this, "problems");
    this.name = "DeriveError", this.problems = s;
  }
}
function v0(u) {
  const s = [...u.nodes].sort((y, p) => y.position.x !== p.position.x ? y.position.x - p.position.x : y.position.y !== p.position.y ? y.position.y - p.position.y : y.id < p.id ? -1 : y.id > p.id ? 1 : 0).map((y) => y.id), f = new Set(s), r = u.edges.filter((y) => f.has(y.source) && f.has(y.target)), d = new Map(s.map((y, p) => [y, p]));
  return r.every((y) => d.get(y.source) < d.get(y.target)) ? { order: s, usedFallback: !1 } : S0(s, r);
}
function S0(u, c) {
  const s = new Map(u.map((p) => [p, 0])), f = new Map(u.map((p) => [p, []])), r = /* @__PURE__ */ new Set();
  for (const p of c) {
    const v = `${p.source}\0${p.target}`;
    r.has(v) || (r.add(v), f.get(p.source).push(p.target), s.set(p.target, s.get(p.target) + 1));
  }
  const d = u.filter((p) => s.get(p) === 0), m = [];
  for (; d.length > 0; ) {
    const p = d.shift();
    m.push(p);
    for (const v of f.get(p)) {
      const D = s.get(v) - 1;
      if (s.set(v, D), D === 0) {
        const M = d.findIndex((O) => u.indexOf(O) > u.indexOf(v));
        M === -1 ? d.push(v) : d.splice(M, 0, v);
      }
    }
  }
  if (m.length === u.length) return { order: m, usedFallback: !0 };
  const y = u.filter((p) => !m.includes(p));
  return { order: [...m, ...y], usedFallback: !0, cycle: y };
}
const b0 = {
  // CPU and a fixed seed by default: a lesson has to produce the same numbers
  // on the teacher's laptop and in the student's classroom, and a milestone
  // that quietly picked up a GPU would not.
  runOptions: { device: "cpu", seed: 7, deterministic: !0 },
  runTimeoutMs: 3e5
};
function E0(u, c = {}) {
  const { runOptions: s, runTimeoutMs: f } = { ...b0, ...c }, r = xh(u.graph), d = v0(u.graph), m = u.draft.steps.map((O) => ({ refs: O.refs })), y = {
    graph: u.graph,
    byRef: r.byRef,
    byNodeId: r.byNodeId,
    canonicalOrder: d.order.map((O) => r.byNodeId[O]),
    groups: m
  }, p = d0(
    y,
    u.draft.steps.map((O) => ({ body: O.body, refs: O.refs }))
  );
  if (p.length > 0) return { steps: [], issues: p, refs: r, order: d };
  const v = u.draft.steps.map(
    (O) => O.setParams ? { refs: O.refs, setParams: O.setParams } : { refs: O.refs }
  ), D = y0({ graph: u.graph, byRef: r.byRef, groups: v });
  return { steps: u.draft.steps.map((O, H) => {
    const q = D[H];
    return {
      id: O.id,
      // One-based, so a step number in a report is the number a reader counts.
      index: H + 1,
      title: O.title,
      summary: O.summary,
      body: O.body,
      ops: q.ops,
      introduces: q.introduces,
      reveals: q.reveals,
      checkpoint: T0(O.checkpoint, O.mayFailBecause, s, f),
      expected: O.expectedMetrics ? { canvas: O.expectedCanvas, metrics: O.expectedMetrics } : { canvas: O.expectedCanvas }
    };
  }), issues: [], refs: r, order: d };
}
function T0(u, c, s, f) {
  switch (u) {
    case "run":
      return { kind: "run", options: s, timeoutMs: f };
    case "may-fail":
      return {
        kind: "may-fail",
        because: c ?? "the graph is deliberately incomplete at this point"
      };
    case "skip":
      return { kind: "skip" };
    default:
      return { kind: "validate" };
  }
}
function z0(u) {
  const c = (f) => String(f).padStart(2, "0");
  return `__selflearn_backup_${`${u.getUTCFullYear()}-${c(u.getUTCMonth() + 1)}-${c(u.getUTCDate())}_${c(u.getUTCHours())}${c(u.getUTCMinutes())}-${c(u.getUTCSeconds())}`}`;
}
async function _0(u, c, s) {
  const f = z0(s);
  try {
    const r = await u.http.fetch("/api/graph/save", {
      method: "POST",
      headers: { "content-type": "application/json" },
      // A copy, so the user's own graph object keeps the name they gave it.
      body: JSON.stringify({ ...c, name: f })
    });
    return r.ok ? { ok: !0, name: f } : { ok: !1, error: `save returned HTTP ${r.status}` };
  } catch (r) {
    return { ok: !1, error: r instanceof Error ? r.message : String(r) };
  }
}
function A0(u, c) {
  if (u.match(/^[a-z]+:\/\//i))
    return u;
  if (u.match(/^\/\//))
    return window.location.protocol + u;
  if (u.match(/^[a-z]+:/i))
    return u;
  const s = document.implementation.createHTMLDocument(), f = s.createElement("base"), r = s.createElement("a");
  return s.head.appendChild(f), s.body.appendChild(r), c && (f.href = c), r.href = u, r.href;
}
const M0 = /* @__PURE__ */ (() => {
  let u = 0;
  const c = () => (
    // eslint-disable-next-line no-bitwise
    `0000${(Math.random() * 36 ** 4 << 0).toString(36)}`.slice(-4)
  );
  return () => (u += 1, `u${c()}${u}`);
})();
function Ol(u) {
  const c = [];
  for (let s = 0, f = u.length; s < f; s++)
    c.push(u[s]);
  return c;
}
let Ca = null;
function Hh(u = {}) {
  return Ca || (u.includeStyleProperties ? (Ca = u.includeStyleProperties, Ca) : (Ca = Ol(window.getComputedStyle(document.documentElement)), Ca));
}
function Wu(u, c) {
  const f = (u.ownerDocument.defaultView || window).getComputedStyle(u).getPropertyValue(c);
  return f ? parseFloat(f.replace("px", "")) : 0;
}
function O0(u) {
  const c = Wu(u, "border-left-width"), s = Wu(u, "border-right-width");
  return u.clientWidth + c + s;
}
function U0(u) {
  const c = Wu(u, "border-top-width"), s = Wu(u, "border-bottom-width");
  return u.clientHeight + c + s;
}
function jh(u, c = {}) {
  const s = c.width || O0(u), f = c.height || U0(u);
  return { width: s, height: f };
}
function x0() {
  let u, c;
  try {
    c = process;
  } catch {
  }
  const s = c && c.env ? c.env.devicePixelRatio : null;
  return s && (u = parseInt(s, 10), Number.isNaN(u) && (u = 1)), u || window.devicePixelRatio || 1;
}
const Se = 16384;
function R0(u) {
  (u.width > Se || u.height > Se) && (u.width > Se && u.height > Se ? u.width > u.height ? (u.height *= Se / u.width, u.width = Se) : (u.width *= Se / u.height, u.height = Se) : u.width > Se ? (u.height *= Se / u.width, u.width = Se) : (u.width *= Se / u.height, u.height = Se));
}
function D0(u, c = {}) {
  return u.toBlob ? new Promise((s) => {
    u.toBlob(s, c.type ? c.type : "image/png", c.quality ? c.quality : 1);
  }) : new Promise((s) => {
    const f = window.atob(u.toDataURL(c.type ? c.type : void 0, c.quality ? c.quality : void 0).split(",")[1]), r = f.length, d = new Uint8Array(r);
    for (let m = 0; m < r; m += 1)
      d[m] = f.charCodeAt(m);
    s(new Blob([d], {
      type: c.type ? c.type : "image/png"
    }));
  });
}
function Iu(u) {
  return new Promise((c, s) => {
    const f = new Image();
    f.onload = () => {
      f.decode().then(() => {
        requestAnimationFrame(() => c(f));
      });
    }, f.onerror = s, f.crossOrigin = "anonymous", f.decoding = "async", f.src = u;
  });
}
async function C0(u) {
  return Promise.resolve().then(() => new XMLSerializer().serializeToString(u)).then(encodeURIComponent).then((c) => `data:image/svg+xml;charset=utf-8,${c}`);
}
async function w0(u, c, s) {
  const f = "http://www.w3.org/2000/svg", r = document.createElementNS(f, "svg"), d = document.createElementNS(f, "foreignObject");
  return r.setAttribute("width", `${c}`), r.setAttribute("height", `${s}`), r.setAttribute("viewBox", `0 0 ${c} ${s}`), d.setAttribute("width", "100%"), d.setAttribute("height", "100%"), d.setAttribute("x", "0"), d.setAttribute("y", "0"), d.setAttribute("externalResourcesRequired", "true"), r.appendChild(d), d.appendChild(u), C0(r);
}
const fe = (u, c) => {
  if (u instanceof c)
    return !0;
  const s = Object.getPrototypeOf(u);
  return s === null ? !1 : s.constructor.name === c.name || fe(s, c);
};
function N0(u) {
  const c = u.getPropertyValue("content");
  return `${u.cssText} content: '${c.replace(/'|"/g, "")}';`;
}
function H0(u, c) {
  return Hh(c).map((s) => {
    const f = u.getPropertyValue(s), r = u.getPropertyPriority(s);
    return `${s}: ${f}${r ? " !important" : ""};`;
  }).join(" ");
}
function j0(u, c, s, f) {
  const r = `.${u}:${c}`, d = s.cssText ? N0(s) : H0(s, f);
  return document.createTextNode(`${r}{${d}}`);
}
function mh(u, c, s, f) {
  const r = window.getComputedStyle(u, s), d = r.getPropertyValue("content");
  if (d === "" || d === "none")
    return;
  const m = M0();
  try {
    c.className = `${c.className} ${m}`;
  } catch {
    return;
  }
  const y = document.createElement("style");
  y.appendChild(j0(m, s, r, f)), c.appendChild(y);
}
function q0(u, c, s) {
  mh(u, c, ":before", s), mh(u, c, ":after", s);
}
const gh = "application/font-woff", yh = "image/jpeg", $0 = {
  woff: gh,
  woff2: gh,
  ttf: "application/font-truetype",
  eot: "application/vnd.ms-fontobject",
  png: "image/png",
  jpg: yh,
  jpeg: yh,
  gif: "image/gif",
  tiff: "image/tiff",
  svg: "image/svg+xml",
  webp: "image/webp"
};
function B0(u) {
  const c = /\.([^./]*?)$/g.exec(u);
  return c ? c[1] : "";
}
function Xf(u) {
  const c = B0(u).toLowerCase();
  return $0[c] || "";
}
function L0(u) {
  return u.split(/,/)[1];
}
function qf(u) {
  return u.search(/^(data:)/) !== -1;
}
function G0(u, c) {
  return `data:${c};base64,${u}`;
}
async function qh(u, c, s) {
  const f = await fetch(u, c);
  if (f.status === 404)
    throw new Error(`Resource "${f.url}" not found`);
  const r = await f.blob();
  return new Promise((d, m) => {
    const y = new FileReader();
    y.onerror = m, y.onloadend = () => {
      try {
        d(s({ res: f, result: y.result }));
      } catch (p) {
        m(p);
      }
    }, y.readAsDataURL(r);
  });
}
const Rf = {};
function Y0(u, c, s) {
  let f = u.replace(/\?.*/, "");
  return s && (f = u), /ttf|otf|eot|woff2?/i.test(f) && (f = f.replace(/.*\//, "")), c ? `[${c}]${f}` : f;
}
async function Qf(u, c, s) {
  const f = Y0(u, c, s.includeQueryParams);
  if (Rf[f] != null)
    return Rf[f];
  s.cacheBust && (u += (/\?/.test(u) ? "&" : "?") + (/* @__PURE__ */ new Date()).getTime());
  let r;
  try {
    const d = await qh(u, s.fetchRequestInit, ({ res: m, result: y }) => (c || (c = m.headers.get("Content-Type") || ""), L0(y)));
    r = G0(d, c);
  } catch (d) {
    r = s.imagePlaceholder || "";
    let m = `Failed to fetch resource: ${u}`;
    d && (m = typeof d == "string" ? d : d.message), m && console.warn(m);
  }
  return Rf[f] = r, r;
}
async function X0(u) {
  const c = u.toDataURL();
  return c === "data:," ? u.cloneNode(!1) : Iu(c);
}
async function Q0(u, c) {
  if (u.currentSrc) {
    const d = document.createElement("canvas"), m = d.getContext("2d");
    d.width = u.clientWidth, d.height = u.clientHeight, m == null || m.drawImage(u, 0, 0, d.width, d.height);
    const y = d.toDataURL();
    return Iu(y);
  }
  const s = u.poster, f = Xf(s), r = await Qf(s, f, c);
  return Iu(r);
}
async function V0(u, c) {
  var s;
  try {
    if (!((s = u == null ? void 0 : u.contentDocument) === null || s === void 0) && s.body)
      return await Pu(u.contentDocument.body, c, !0);
  } catch {
  }
  return u.cloneNode(!1);
}
async function Z0(u, c) {
  return fe(u, HTMLCanvasElement) ? X0(u) : fe(u, HTMLVideoElement) ? Q0(u, c) : fe(u, HTMLIFrameElement) ? V0(u, c) : u.cloneNode($h(u));
}
const K0 = (u) => u.tagName != null && u.tagName.toUpperCase() === "SLOT", $h = (u) => u.tagName != null && u.tagName.toUpperCase() === "SVG";
async function J0(u, c, s) {
  var f, r;
  if ($h(c))
    return c;
  let d = [];
  return K0(u) && u.assignedNodes ? d = Ol(u.assignedNodes()) : fe(u, HTMLIFrameElement) && (!((f = u.contentDocument) === null || f === void 0) && f.body) ? d = Ol(u.contentDocument.body.childNodes) : d = Ol(((r = u.shadowRoot) !== null && r !== void 0 ? r : u).childNodes), d.length === 0 || fe(u, HTMLVideoElement) || await d.reduce((m, y) => m.then(() => Pu(y, s)).then((p) => {
    p && c.appendChild(p);
  }), Promise.resolve()), c;
}
function k0(u, c, s) {
  const f = c.style;
  if (!f)
    return;
  const r = window.getComputedStyle(u);
  r.cssText ? (f.cssText = r.cssText, f.transformOrigin = r.transformOrigin) : Hh(s).forEach((d) => {
    let m = r.getPropertyValue(d);
    d === "font-size" && m.endsWith("px") && (m = `${Math.floor(parseFloat(m.substring(0, m.length - 2))) - 0.1}px`), fe(u, HTMLIFrameElement) && d === "display" && m === "inline" && (m = "block"), d === "d" && c.getAttribute("d") && (m = `path(${c.getAttribute("d")})`), f.setProperty(d, m, r.getPropertyPriority(d));
  });
}
function F0(u, c) {
  fe(u, HTMLTextAreaElement) && (c.innerHTML = u.value), fe(u, HTMLInputElement) && c.setAttribute("value", u.value);
}
function W0(u, c) {
  if (fe(u, HTMLSelectElement)) {
    const f = Array.from(c.children).find((r) => u.value === r.getAttribute("value"));
    f && f.setAttribute("selected", "");
  }
}
function I0(u, c, s) {
  return fe(c, Element) && (k0(u, c, s), q0(u, c, s), F0(u, c), W0(u, c)), c;
}
async function P0(u, c) {
  const s = u.querySelectorAll ? u.querySelectorAll("use") : [];
  if (s.length === 0)
    return u;
  const f = {};
  for (let d = 0; d < s.length; d++) {
    const y = s[d].getAttribute("xlink:href");
    if (y) {
      const p = u.querySelector(y), v = document.querySelector(y);
      !p && v && !f[y] && (f[y] = await Pu(v, c, !0));
    }
  }
  const r = Object.values(f);
  if (r.length) {
    const d = "http://www.w3.org/1999/xhtml", m = document.createElementNS(d, "svg");
    m.setAttribute("xmlns", d), m.style.position = "absolute", m.style.width = "0", m.style.height = "0", m.style.overflow = "hidden", m.style.display = "none";
    const y = document.createElementNS(d, "defs");
    m.appendChild(y);
    for (let p = 0; p < r.length; p++)
      y.appendChild(r[p]);
    u.appendChild(m);
  }
  return u;
}
async function Pu(u, c, s) {
  return !s && c.filter && !c.filter(u) ? null : Promise.resolve(u).then((f) => Z0(f, c)).then((f) => J0(u, f, c)).then((f) => I0(u, f, c)).then((f) => P0(f, c));
}
const Bh = /url\((['"]?)([^'"]+?)\1\)/g, tv = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g, ev = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;
function lv(u) {
  const c = u.replace(/([.*+?^${}()|\[\]\/\\])/g, "\\$1");
  return new RegExp(`(url\\(['"]?)(${c})(['"]?\\))`, "g");
}
function av(u) {
  const c = [];
  return u.replace(Bh, (s, f, r) => (c.push(r), s)), c.filter((s) => !qf(s));
}
async function nv(u, c, s, f, r) {
  try {
    const d = s ? A0(c, s) : c, m = Xf(c);
    let y;
    return r || (y = await Qf(d, m, f)), u.replace(lv(c), `$1${y}$3`);
  } catch {
  }
  return u;
}
function uv(u, { preferredFontFormat: c }) {
  return c ? u.replace(ev, (s) => {
    for (; ; ) {
      const [f, , r] = tv.exec(s) || [];
      if (!r)
        return "";
      if (r === c)
        return `src: ${f};`;
    }
  }) : u;
}
function Lh(u) {
  return u.search(Bh) !== -1;
}
async function Gh(u, c, s) {
  if (!Lh(u))
    return u;
  const f = uv(u, s);
  return av(f).reduce((d, m) => d.then((y) => nv(y, m, c, s)), Promise.resolve(f));
}
async function wa(u, c, s) {
  var f;
  const r = (f = c.style) === null || f === void 0 ? void 0 : f.getPropertyValue(u);
  if (r) {
    const d = await Gh(r, null, s);
    return c.style.setProperty(u, d, c.style.getPropertyPriority(u)), !0;
  }
  return !1;
}
async function iv(u, c) {
  await wa("background", u, c) || await wa("background-image", u, c), await wa("mask", u, c) || await wa("-webkit-mask", u, c) || await wa("mask-image", u, c) || await wa("-webkit-mask-image", u, c);
}
async function cv(u, c) {
  const s = fe(u, HTMLImageElement);
  if (!(s && !qf(u.src)) && !(fe(u, SVGImageElement) && !qf(u.href.baseVal)))
    return;
  const f = s ? u.src : u.href.baseVal, r = await Qf(f, Xf(f), c);
  await new Promise((d, m) => {
    u.onload = d, u.onerror = c.onImageErrorHandler ? (...p) => {
      try {
        d(c.onImageErrorHandler(...p));
      } catch (v) {
        m(v);
      }
    } : m;
    const y = u;
    y.decode && (y.decode = d), y.loading === "lazy" && (y.loading = "eager"), s ? (u.srcset = "", u.src = r) : u.href.baseVal = r;
  });
}
async function fv(u, c) {
  const f = Ol(u.childNodes).map((r) => Yh(r, c));
  await Promise.all(f).then(() => u);
}
async function Yh(u, c) {
  fe(u, Element) && (await iv(u, c), await cv(u, c), await fv(u, c));
}
function sv(u, c) {
  const { style: s } = u;
  c.backgroundColor && (s.backgroundColor = c.backgroundColor), c.width && (s.width = `${c.width}px`), c.height && (s.height = `${c.height}px`);
  const f = c.style;
  return f != null && Object.keys(f).forEach((r) => {
    s[r] = f[r];
  }), u;
}
const ph = {};
async function vh(u) {
  let c = ph[u];
  if (c != null)
    return c;
  const f = await (await fetch(u)).text();
  return c = { url: u, cssText: f }, ph[u] = c, c;
}
async function Sh(u, c) {
  let s = u.cssText;
  const f = /url\(["']?([^"')]+)["']?\)/g, d = (s.match(/url\([^)]+\)/g) || []).map(async (m) => {
    let y = m.replace(f, "$1");
    return y.startsWith("https://") || (y = new URL(y, u.url).href), qh(y, c.fetchRequestInit, ({ result: p }) => (s = s.replace(m, `url(${p})`), [m, p]));
  });
  return Promise.all(d).then(() => s);
}
function bh(u) {
  if (u == null)
    return [];
  const c = [], s = /(\/\*[\s\S]*?\*\/)/gi;
  let f = u.replace(s, "");
  const r = new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})", "gi");
  for (; ; ) {
    const p = r.exec(f);
    if (p === null)
      break;
    c.push(p[0]);
  }
  f = f.replace(r, "");
  const d = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi, m = "((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})", y = new RegExp(m, "gi");
  for (; ; ) {
    let p = d.exec(f);
    if (p === null) {
      if (p = y.exec(f), p === null)
        break;
      d.lastIndex = y.lastIndex;
    } else
      y.lastIndex = d.lastIndex;
    c.push(p[0]);
  }
  return c;
}
async function ov(u, c) {
  const s = [], f = [];
  return u.forEach((r) => {
    if ("cssRules" in r)
      try {
        Ol(r.cssRules || []).forEach((d, m) => {
          if (d.type === CSSRule.IMPORT_RULE) {
            let y = m + 1;
            const p = d.href, v = vh(p).then((D) => Sh(D, c)).then((D) => bh(D).forEach((M) => {
              try {
                r.insertRule(M, M.startsWith("@import") ? y += 1 : r.cssRules.length);
              } catch (O) {
                console.error("Error inserting rule from remote css", {
                  rule: M,
                  error: O
                });
              }
            })).catch((D) => {
              console.error("Error loading remote css", D.toString());
            });
            f.push(v);
          }
        });
      } catch (d) {
        const m = u.find((y) => y.href == null) || document.styleSheets[0];
        r.href != null && f.push(vh(r.href).then((y) => Sh(y, c)).then((y) => bh(y).forEach((p) => {
          m.insertRule(p, m.cssRules.length);
        })).catch((y) => {
          console.error("Error loading remote stylesheet", y);
        })), console.error("Error inlining remote css file", d);
      }
  }), Promise.all(f).then(() => (u.forEach((r) => {
    if ("cssRules" in r)
      try {
        Ol(r.cssRules || []).forEach((d) => {
          s.push(d);
        });
      } catch (d) {
        console.error(`Error while reading CSS rules from ${r.href}`, d);
      }
  }), s));
}
function rv(u) {
  return u.filter((c) => c.type === CSSRule.FONT_FACE_RULE).filter((c) => Lh(c.style.getPropertyValue("src")));
}
async function dv(u, c) {
  if (u.ownerDocument == null)
    throw new Error("Provided element is not within a Document");
  const s = Ol(u.ownerDocument.styleSheets), f = await ov(s, c);
  return rv(f);
}
function Xh(u) {
  return u.trim().replace(/["']/g, "");
}
function hv(u) {
  const c = /* @__PURE__ */ new Set();
  function s(f) {
    (f.style.fontFamily || getComputedStyle(f).fontFamily).split(",").forEach((d) => {
      c.add(Xh(d));
    }), Array.from(f.children).forEach((d) => {
      d instanceof HTMLElement && s(d);
    });
  }
  return s(u), c;
}
async function mv(u, c) {
  const s = await dv(u, c), f = hv(u);
  return (await Promise.all(s.filter((d) => f.has(Xh(d.style.fontFamily))).map((d) => {
    const m = d.parentStyleSheet ? d.parentStyleSheet.href : null;
    return Gh(d.cssText, m, c);
  }))).join(`
`);
}
async function gv(u, c) {
  const s = c.fontEmbedCSS != null ? c.fontEmbedCSS : c.skipFonts ? null : await mv(u, c);
  if (s) {
    const f = document.createElement("style"), r = document.createTextNode(s);
    f.appendChild(r), u.firstChild ? u.insertBefore(f, u.firstChild) : u.appendChild(f);
  }
}
async function yv(u, c = {}) {
  const { width: s, height: f } = jh(u, c), r = await Pu(u, c, !0);
  return await gv(r, c), await Yh(r, c), sv(r, c), await w0(r, s, f);
}
async function pv(u, c = {}) {
  const { width: s, height: f } = jh(u, c), r = await yv(u, c), d = await Iu(r), m = document.createElement("canvas"), y = m.getContext("2d"), p = c.pixelRatio || x0(), v = c.canvasWidth || s, D = c.canvasHeight || f;
  return m.width = v * p, m.height = D * p, c.skipAutoScale || R0(m), m.style.width = `${v}`, m.style.height = `${D}`, c.backgroundColor && (y.fillStyle = c.backgroundColor, y.fillRect(0, 0, m.width, m.height)), y.drawImage(d, 0, 0, m.width, m.height), m;
}
async function vv(u, c = {}) {
  const s = await pv(u, c);
  return await D0(s);
}
function Sv(u, c, s) {
  const f = u.filter((M) => M.width > 0 && M.height > 0);
  if (f.length === 0) return null;
  let r = 1 / 0, d = 1 / 0, m = -1 / 0, y = -1 / 0;
  for (const M of f)
    r = Math.min(r, M.x), d = Math.min(d, M.y), m = Math.max(m, M.x + M.width), y = Math.max(y, M.y + M.height);
  r = r - c.x - s.margin, d = d - c.y - s.margin, m = m - c.x + s.margin, y = y - c.y + s.margin, r = Math.max(0, r), d = Math.max(0, d), m = Math.min(c.width, m), y = Math.min(c.height, y);
  const p = s.pixelRatio, v = Math.round(r * p), D = Math.round(d * p);
  return {
    x: v,
    y: D,
    width: Math.round(m * p) - v,
    height: Math.round(y * p) - D
  };
}
function bv(u, c = document) {
  const s = [];
  for (const r of u)
    for (const d of c.querySelectorAll(r))
      d.style && (s.push({
        element: d,
        value: d.style.getPropertyValue("visibility"),
        priority: d.style.getPropertyPriority("visibility")
      }), d.style.setProperty("visibility", "hidden", "important"));
  let f = !1;
  return () => {
    if (!f) {
      f = !0;
      for (const { element: r, value: d, priority: m } of s)
        d ? r.style.setProperty("visibility", d, m) : r.style.removeProperty("visibility");
    }
  };
}
const Ev = ".react-flow", Eh = ".react-flow__node", Tv = ".react-flow__edge", zv = ".react-flow__controls-fitview", _v = ".react-flow__controls, .react-flow__minimap, .react-flow__attribution, .react-flow__background", Av = {
  margin: 32,
  pixelRatio: 2,
  maxAttempts: 6,
  visibleWaitMs: 12e4
};
class Ul extends Error {
}
function Mv(u = {}) {
  const c = { ...Av, ...u };
  let s = null, f = null;
  return {
    async prepare(r) {
      const d = Th();
      await Ov(c.visibleWaitMs);
      for (let m = 0; m < c.maxAttempts; m += 1) {
        Uv(), await zh();
        const y = [...document.querySelectorAll(Eh)];
        if (y.length !== r) continue;
        const p = y.map((D) => _h(D.getBoundingClientRect()));
        if (p.some((D) => D.width === 0 || D.height === 0)) continue;
        const v = _h(d.getBoundingClientRect());
        if (xv(p, v) && (s = Sv(p, v, c), s))
          return;
      }
      throw new Ul(
        `Could not get all ${r} nodes on screen after ${c.maxAttempts} attempts. The canvas may be under load, or the graph may be too large for the minimum zoom.`
      );
    },
    async capture(r) {
      const d = Th();
      if (!s) throw new Ul("capture() was called before prepare()");
      const m = f = bv([
        ...r.nodes.map((y) => `${Eh}[data-id="${Ah(y)}"]`),
        ...r.edges.map((y) => `${Tv}[data-id="${Ah(y)}"]`)
      ]);
      await zh();
      try {
        const y = await vv(d, {
          pixelRatio: c.pixelRatio,
          // The editor imports KaTeX's stylesheet, which brings about sixty
          // @font-face rules with it. html-to-image would fetch every one of
          // those font files and base64 them into the clone, which is
          // megabytes per picture and the most likely cause of an
          // intermittently blank image. KaTeX only renders inside tooltips
          // and panels, never on a node card, so skipping fonts costs the
          // picture nothing.
          skipFonts: !0,
          // A denylist, deliberately: an allowlist would drop React Flow's
          // <defs> full of arrow markers and every edge would lose its head.
          filter: (p) => !(p instanceof Element) || !p.matches(_v)
        });
        if (!y) throw new Ul("the canvas produced no image");
        return await Rv(y, s);
      } finally {
        m(), f = null;
      }
    },
    release() {
      f == null || f(), f = null;
    }
  };
}
function Ov(u) {
  return document.visibilityState === "visible" ? Promise.resolve() : new Promise((c, s) => {
    const f = (m) => {
      clearTimeout(d), document.removeEventListener("visibilitychange", r), m();
    }, r = () => {
      document.visibilityState === "visible" && f(c);
    }, d = setTimeout(
      () => f(() => s(new Ul(
        "Still waiting for the editor tab to come back to the front. A background tab is never laid out by the browser, so a screenshot taken there would be missing nodes - switch to this tab and run it again."
      ))),
      u
    );
    document.addEventListener("visibilitychange", r);
  });
}
function Th() {
  const u = document.querySelector(Ev);
  if (!u) throw new Ul("no canvas on the page");
  return u;
}
function Uv() {
  var u;
  (u = document.querySelector(zv)) == null || u.click();
}
function zh() {
  return new Promise((u) => {
    requestAnimationFrame(() => requestAnimationFrame(() => u()));
  });
}
function _h(u) {
  return { x: u.x, y: u.y, width: u.width, height: u.height };
}
function xv(u, c) {
  return u.every(
    (f) => f.x >= c.x - 1 && f.y >= c.y - 1 && f.x + f.width <= c.x + c.width + 1 && f.y + f.height <= c.y + c.height + 1
  );
}
function Ah(u) {
  const c = CSS.escape;
  return c ? c(u) : u.replace(/["\\]/g, "\\$&");
}
async function Rv(u, c) {
  const s = URL.createObjectURL(u);
  try {
    const f = await Dv(s), r = document.createElement("canvas");
    r.width = c.width, r.height = c.height;
    const d = r.getContext("2d");
    if (!d) throw new Ul("could not get a 2d context to crop with");
    d.drawImage(
      f,
      c.x,
      c.y,
      c.width,
      c.height,
      0,
      0,
      c.width,
      c.height
    );
    const m = await Cv(r);
    return {
      bytes: new Uint8Array(await m.arrayBuffer()),
      width: c.width,
      height: c.height
    };
  } finally {
    URL.revokeObjectURL(s);
  }
}
function Dv(u) {
  return new Promise((c, s) => {
    const f = new Image();
    f.onload = () => c(f), f.onerror = () => s(new Ul("the captured image would not decode")), f.src = u;
  });
}
function Cv(u) {
  return new Promise((c, s) => {
    u.toBlob((f) => {
      f ? c(f) : s(new Ul("the cropped image would not encode"));
    }, "image/png");
  });
}
function wv(u, c, s = "application/zip") {
  const f = new Blob([u.slice().buffer], { type: s }), r = URL.createObjectURL(f), d = document.createElement("a");
  d.href = r, d.download = c, d.style.display = "none", document.body.append(d), d.click(), d.remove(), setTimeout(() => URL.revokeObjectURL(r), 3e4);
}
function Nv(u, c = "image/png") {
  let s = "";
  for (let r = 0; r < u.length; r += 32768)
    s += String.fromCharCode(...u.subarray(r, r + 32768));
  return `data:${c};base64,${btoa(s)}`;
}
class Qh extends Error {
  constructor(s) {
    super(
      `Refusing to edit the canvas: the block ${s.join(" > ")} is open, and edits would land inside it. Step out to the graph first.`
    );
    ku(this, "path");
    this.name = "BlockOpenError", this.path = s;
  }
}
function Hv(u) {
  const c = () => {
    const s = u.graph.getView();
    return { atTopLevel: s.atTopLevel, path: s.path.map((f) => f.name) };
  };
  return {
    snapshot: () => u.graph.getGraph(),
    definitions: () => u.graph.getNodeDefinitions(),
    location: c,
    apply(s) {
      const f = c();
      if (!f.atTopLevel) throw new Qh(f.path);
      return u.graph.applyOperations(s);
    }
  };
}
const jv = 2, qv = 250;
function $v(u, c = {}) {
  const s = c.now ?? (() => Date.now()), f = c.sleep ?? ((D) => new Promise((M) => setTimeout(M, D))), r = c.waitSeconds ?? jv, d = c.pollIntervalMs ?? qv, m = (D) => `/api/runs/${encodeURIComponent(D)}`;
  async function y(D) {
    try {
      await u.http.fetch(`${m(D)}/cancel`, { method: "POST" });
    } catch {
    }
  }
  async function p(D, M, O) {
    try {
      const H = await u.http.fetch(
        `${m(D)}/events?cursor=${M}&wait=${O}`
      );
      if (!H.ok) return [];
      const q = await Df(H);
      return Array.isArray(q == null ? void 0 : q.events) ? q.events : [];
    } catch {
      return [];
    }
  }
  async function v(D) {
    try {
      const M = await u.http.fetch(m(D));
      return M.ok ? await Df(M) : void 0;
    } catch {
      return;
    }
  }
  return {
    async run(D, M, O) {
      var ht, _t;
      const H = s(), q = () => s() - H, X = {}, N = (Bt) => {
        var Ft;
        return (Ft = O.onProgress) == null ? void 0 : Ft.call(O, { ...Bt, metrics: { ...X } });
      };
      if ((ht = O.signal) != null && ht.aborted) throw Mh(O.signal);
      const P = (Bt) => ({
        runId: "",
        status: "failed",
        durationMs: q(),
        finalMetrics: {},
        error: Bt
      });
      let k;
      try {
        k = await u.http.fetch("/api/runs", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            graph: D,
            options: Bv(M),
            name: Gv(D)
          })
        });
      } catch (Bt) {
        return P(`run submit failed: ${Kv(Bt)}`);
      }
      if (!k.ok)
        return P(
          `run submit returned HTTP ${k.status}: ${await Jv(k)}`
        );
      const V = await Df(k), tt = Na(V == null ? void 0 : V.run_id);
      if (!tt)
        return P("run submit returned no run_id");
      let dt = 0, ct, L;
      for (; !ct; ) {
        if ((_t = O.signal) != null && _t.aborted)
          throw await y(tt), Mh(O.signal);
        const Bt = O.timeoutMs - q();
        if (Bt <= 0) {
          await y(tt), ct = {
            status: "timeout",
            error: `run did not finish within ${O.timeoutMs}ms; cancelled`
          };
          break;
        }
        const Ft = await p(
          tt,
          dt,
          Xv(Math.min(r, Bt / 1e3))
        );
        for (const Lt of Ft)
          if (typeof Lt.cursor == "number" && (dt = Math.max(dt, Lt.cursor)), Lt.type === "node_status")
            N({ nodeId: Na(Lt.node_id), status: Na(Lt.status) });
          else if (Lt.type === "metric") {
            for (const Pt of Yv(Lt.points)) {
              const te = Na(Pt.name);
              te && typeof Pt.value == "number" && Number.isFinite(Pt.value) && (X[te] = Pt.value);
            }
            N({});
          } else Lt.type === "run_finished" && (ct = {
            status: Oh(String(Lt.status ?? "failed")),
            error: Na(Lt.error)
          });
        if (ct) break;
        const wt = await v(tt);
        if (wt && !Vv(wt.status)) {
          ct = { status: Oh(String(wt.status)), error: Na(wt.error) }, L = wt;
          break;
        }
        await f(d);
      }
      return L ?? (L = await v(tt)), {
        runId: tt,
        status: ct.status,
        durationMs: q(),
        finalMetrics: L ? Zv(L.final_metrics) : { ...X },
        ...ct.error ? { error: ct.error } : {}
      };
    },
    cancel: y
  };
}
function Bv(u) {
  const c = { device: u.device };
  return typeof u.seed == "number" && (c.seed = u.seed), typeof u.deterministic == "boolean" && (c.deterministic = u.deterministic), typeof u.verbose == "boolean" && (c.verbose = u.verbose), c;
}
const Lv = 64;
function Gv(u) {
  return `self-learning: ${(typeof u.name == "string" ? u.name.trim() : "") || "milestone"}`.slice(0, Lv);
}
function Yv(u) {
  return Array.isArray(u) ? u : [];
}
function Mh(u) {
  return u.reason ?? new Error("run aborted");
}
function Xv(u) {
  return String(Math.round(Math.max(0, u) * 1e3) / 1e3);
}
function Na(u) {
  return typeof u == "string" && u.trim() ? u : void 0;
}
const Qv = [
  "succeeded",
  "failed",
  "cancelled",
  "interrupted"
];
function Oh(u) {
  return Qv.includes(u) ? u : "failed";
}
function Vv(u) {
  return u === "running" || u === "queued";
}
function Zv(u) {
  const c = {};
  if (u && typeof u == "object")
    for (const [s, f] of Object.entries(u))
      typeof f == "number" && Number.isFinite(f) && (c[s] = f);
  return c;
}
async function Df(u) {
  try {
    return await u.json();
  } catch {
    return;
  }
}
function Kv(u) {
  return u instanceof Error ? u.message : String(u);
}
async function Jv(u) {
  try {
    return (await u.text()).slice(0, 200);
  } catch {
    return "(no body)";
  }
}
function kv(u) {
  return {
    async validate(c) {
      let s;
      try {
        s = await u.http.fetch("/api/graph/validate", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(c)
        });
      } catch (d) {
        return { valid: !1, errors: [`validate request failed: ${Fv(d)}`] };
      }
      if (!s.ok)
        return {
          valid: !1,
          errors: [`validate returned HTTP ${s.status}: ${await Wv(s)}`]
        };
      let f;
      try {
        f = await s.json();
      } catch {
        return { valid: !1, errors: ["validate returned a body that is not JSON"] };
      }
      const r = f;
      return {
        valid: r.valid === !0,
        errors: Array.isArray(r.errors) ? r.errors.map(String) : []
      };
    }
  };
}
function Fv(u) {
  return u instanceof Error ? u.message : String(u);
}
async function Wv(u) {
  try {
    return (await u.text()).slice(0, 200);
  } catch {
    return "(no body)";
  }
}
const Iv = /* @__PURE__ */ new Set(["Start"]);
function Cf(u) {
  const c = u.lastIndexOf(":");
  return c >= 0 ? u.slice(c + 1) : u;
}
function Pv(u, c, s, f = {}) {
  const r = l1(f.count), d = new Map(u.nodes.map((v) => [v.id, v])), m = t1(u), y = new Set((f.protect ?? []).map(Cf)), p = [];
  return s.forEach((v, D) => {
    const M = d.get(v);
    if (M === void 0 || Iv.has(Cf(M.type)) || y.has(Cf(M.type)) || D === s.length - 1) return;
    const O = c.byNodeId[v];
    O !== void 0 && p.push({ ref: O, at: D, edges: m.get(v) ?? 0 });
  }), e1(p, r, s.length);
}
function t1(u) {
  const c = /* @__PURE__ */ new Map(), s = (f) => c.set(f, (c.get(f) ?? 0) + 1);
  for (const f of u.edges)
    s(f.source), s(f.target);
  return c;
}
function Uh(u, c, s) {
  const f = (c - 1) / 2, r = f <= 0 ? 1 : 1 - Math.abs(u.at - f) / f, d = s <= 0 ? 0 : u.edges / s;
  return r + d;
}
function e1(u, c, s) {
  const f = u.reduce((m, y) => Math.max(m, y.edges), 0), r = [...u].sort((m, y) => {
    const p = Uh(y, s, f) - Uh(m, s, f);
    return p !== 0 ? p : m.at - y.at;
  }), d = [];
  for (const m of r) {
    if (d.length >= c) break;
    d.some((y) => Math.abs(y.at - m.at) <= 1) || d.push(m);
  }
  return d.sort((m, y) => m.at - y.at).map((m) => m.ref);
}
function l1(u) {
  return u === void 0 || !Number.isFinite(u) ? 2 : Math.min(4, Math.max(2, Math.round(u)));
}
function a1(u, c, s, f) {
  const r = new Map(u.nodes.map((v) => [v.id, v])), d = s.map((v) => {
    const D = c.byRef[v], M = typeof D == "string" ? r.get(D) : void 0;
    if (M === void 0)
      throw new Error(
        `hole '${v}' names no node in this graph; the refs it has are: ${Object.keys(c.byRef).join(", ") || "(none)"}`
      );
    return { ref: v, node: M };
  }), m = new Set(d.map((v) => v.node.id)), y = [];
  for (const { ref: v, node: D } of d)
    y.push({
      ref: v,
      nodeId: D.id,
      nodeType: D.type,
      params: wf(D.data.params),
      position: { ...D.position },
      edges: n1(u, D.id),
      rationale: u1(f, v)
    });
  return { starterGraph: {
    // Everything else about the document travels with it — the name, and in
    // particular `subgraphs`, where the block definitions live. A starter
    // graph that kept only nodes and edges would open with every block empty.
    ...u,
    nodes: wf(u.nodes.filter((v) => !m.has(v.id))),
    edges: wf(u.edges.filter((v) => !m.has(v.source) && !m.has(v.target)))
  }, removed: y };
}
function n1(u, c) {
  const s = [];
  for (const f of u.edges) {
    const r = f.source === c;
    !r && f.target !== c || s.push({
      source: f.source,
      sourceHandle: f.sourceHandle,
      target: f.target,
      targetHandle: f.targetHandle,
      outgoing: r
    });
  }
  return s;
}
function wf(u) {
  return JSON.parse(JSON.stringify(u));
}
function u1(u, c) {
  if (!Object.prototype.hasOwnProperty.call(u, c)) return "";
  const s = u[c];
  return typeof s == "string" ? s : "";
}
const i1 = "codefyui.self-learning.lesson", c1 = 1;
function f1(u) {
  if (u.compiled.issues.length > 0)
    throw new Error(
      `assembleLesson: the decomposition did not pass its checks (${u.compiled.issues.length}): ` + u.compiled.issues.map((f) => f.message).join("; ")
    );
  const c = d1(u.draft.title, u.at), s = u.compiled.steps.map(
    (f, r) => s1(f, u.report[r], u.images.get(f.id))
  );
  return {
    format: i1,
    version: c1,
    id: c,
    locale: u.locale,
    title: u.draft.title,
    problem: u.problem,
    problemRestated: u.draft.problemRestated,
    audience: u.draft.audience,
    estimatedMinutes: u.draft.estimatedMinutes,
    prerequisites: u.draft.prerequisites,
    goals: u.draft.goals,
    glossary: o1(u.draft),
    steps: s,
    finalGraph: u.graph,
    exercise: r1(u),
    provenance: {
      createdAt: u.at.toISOString(),
      pluginVersion: xy,
      codefyuiApiVersion: 4,
      llm: {
        provider: u.provenance.provider,
        model: u.provenance.model,
        ...u.provenance.reasoningEffort ? { reasoningEffort: u.provenance.reasoningEffort } : {}
      },
      build: {
        toolRounds: u.provenance.toolRounds,
        validateCalls: u.provenance.validateCalls,
        runCalls: u.provenance.runCalls,
        repairs: u.provenance.repairs
      },
      // A lesson only replays faithfully against a compatible catalog, so
      // recording its shape is what lets a future failure be explained rather
      // than merely observed.
      catalog: { nodeCount: u.graph.nodes.length, hash: h1(u.graph) }
    }
  };
}
function s1(u, c, s) {
  const f = { ...u };
  return c && (f.verification = c), s && (f.screenshot = {
    asset: `images/step-${String(u.index).padStart(2, "0")}.png`,
    width: s.width,
    height: s.height,
    // The alt text is what a reader gets when the picture is missing, so it
    // has to say what the picture was of rather than "step 3".
    alt: `${u.title} — ${u.expected.canvas || u.summary}`,
    highlight: u.introduces
  }), f;
}
function o1(u) {
  const c = /* @__PURE__ */ new Set(), s = [];
  for (const f of u.steps)
    for (const r of f.terms ?? [])
      c.has(r.zh) || (c.add(r.zh), s.push({ ...r, firstUsedIn: f.id }));
  return s;
}
function r1(u) {
  const { refs: c, order: s } = u.compiled, f = u.draft.exercise.removeRefs, r = f.length > 0 ? f : Pv(u.graph, c, s.order), { starterGraph: d, removed: m } = a1(
    u.graph,
    c,
    r,
    u.draft.exercise.rationales ?? {}
  );
  return {
    starterGraph: d,
    // Duplicated rather than referenced, so the answer file still stands alone
    // when it is handed out separately from the lesson.
    answerGraph: u.graph,
    removed: m,
    brief: u.draft.exercise.brief,
    hints: u.draft.exercise.hints,
    placeholders: "none"
  };
}
function d1(u, c) {
  const s = u.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, ""), f = `${c.getUTCFullYear()}${String(c.getUTCMonth() + 1).padStart(2, "0")}${String(c.getUTCDate()).padStart(2, "0")}`;
  return s ? `${s}-${f}` : `lesson-${f}`;
}
function h1(u) {
  const c = [...new Set(u.nodes.map((f) => f.type))].sort().join(",");
  let s = 0;
  for (let f = 0; f < c.length; f += 1)
    s = Math.imul(s, 31) + c.charCodeAt(f) | 0;
  return (s >>> 0).toString(16).padStart(8, "0");
}
function m1(u, c) {
  const s = new Set(c);
  return u.filter((f) => s.has(f.source) || s.has(f.target)).map((f) => f.id);
}
function g1(u, c, s) {
  const f = /* @__PURE__ */ new Set();
  for (let r = 0; r <= s && r < c.length; r += 1)
    for (const d of c[r]) f.add(d);
  return u.filter((r) => !f.has(r));
}
class y1 extends Error {
  constructor(s) {
    super(
      `The replay never created ${s.join(", ")}, so ${s.length === 1 ? "it" : "they"} would appear in every screenshot including the first. Refusing to photograph a lesson that would silently show the finished graph on step one.`
    );
    ku(this, "refs");
    this.name = "UnboundRefError", this.refs = s;
  }
}
async function p1(u, c) {
  const { capture: s, graph: f, bindings: r, onProgress: d, signal: m } = c, y = u.flatMap((M) => M.introduces).filter((M) => !r.has(M));
  if (y.length > 0) throw new y1([...new Set(y)]);
  const p = f.nodes.map((M) => M.id), v = u.map((M) => M.introduces.map((O) => r.get(O))), D = /* @__PURE__ */ new Map();
  await s.prepare(p.length);
  try {
    for (const [M, O] of u.entries()) {
      if (m != null && m.aborted) break;
      const H = g1(p, v, M);
      D.set(O.id, await s.capture({
        nodes: H,
        edges: m1(f.edges, H)
      })), d == null || d(O.id, M);
    }
  } finally {
    s.release();
  }
  return D;
}
function v1(u, c) {
  if (!u || u.length === 0) return [];
  const s = [];
  for (const f of u) {
    const r = c[f.name];
    if (r === void 0) {
      s.push(
        `${f.name}: the run recorded no such metric` + (f.note ? ` (${f.note})` : "")
      );
      continue;
    }
    const d = f.min !== void 0 && r < f.min, m = f.max !== void 0 && r > f.max;
    if (!d && !m) continue;
    const y = d ? `at least ${f.min}` : `at most ${f.max}`;
    s.push(
      `${f.name}: expected ${y}, got ${r}` + (f.note ? ` (${f.note})` : "")
    );
  }
  return s;
}
const S1 = (u) => new Promise((c) => setTimeout(c, u));
async function b1(u, c) {
  var M;
  const { graph: s, validate: f, onProgress: r, signal: d, paceMs: m, pace: y = S1, run: p } = c, v = [], D = c.bindings ?? /* @__PURE__ */ new Map();
  r == null || r({ phase: "clearing" }), s.apply([{ op: "clear_graph" }]);
  for (const O of u) {
    if (d != null && d.aborted) break;
    r == null || r({ phase: "applying", stepId: O.id, stepIndex: O.index });
    const H = Wy(O.ops, D), q = s.apply(H);
    Iy(H, q, D);
    const X = q.results.filter((k) => !k.ok).map((k) => ({ index: k.index, op: H[k.index], error: k.error ?? "refused" })), N = {
      attemptedAt: (/* @__PURE__ */ new Date()).toISOString(),
      applied: { ok: q.results.length - X.length, failed: X },
      outcome: "ok"
    };
    if (X.length > 0) {
      N.outcome = "hard-fail", v.push(N), r == null || r({ phase: "done", stepId: O.id, stepIndex: O.index });
      break;
    }
    if (O.checkpoint.kind !== "skip") {
      r == null || r({ phase: "checking", stepId: O.id, stepIndex: O.index });
      const k = await f.validate(s.snapshot());
      if (N.validate = k, !k.valid && O.checkpoint.kind !== "may-fail") {
        N.outcome = "hard-fail", v.push(N), r == null || r({ phase: "done", stepId: O.id, stepIndex: O.index });
        break;
      }
      if (O.checkpoint.kind === "run" && p) {
        r == null || r({ phase: "running", stepId: O.id, stepIndex: O.index });
        const V = await p.run(s.snapshot(), O.checkpoint.options, {
          timeoutMs: O.checkpoint.timeoutMs,
          ...d ? { signal: d } : {}
        }), tt = v1((M = O.expected) == null ? void 0 : M.metrics, V.finalMetrics);
        if (N.run = {
          runId: V.runId,
          status: V.status,
          durationMs: V.durationMs,
          finalMetrics: V.finalMetrics,
          unmet: tt
        }, V.status !== "succeeded") {
          N.outcome = "hard-fail", v.push(N), r == null || r({ phase: "done", stepId: O.id, stepIndex: O.index });
          break;
        }
        tt.length > 0 && (N.outcome = "soft-fail");
      }
    }
    v.push(N), r == null || r({ phase: "done", stepId: O.id, stepIndex: O.index });
    const P = O === u[u.length - 1];
    m && m > 0 && !P && !(d != null && d.aborted) && await y(m);
  }
  return v;
}
const E1 = By, Nf = ky, T1 = 900, z1 = 8;
function _1({ api: u, t: c }) {
  const [s, f] = Jt.useState(!1), [r, d] = Jt.useState({}), [m, y] = Jt.useState(null), [p, v] = Jt.useState(/* @__PURE__ */ new Map()), [D, M] = Jt.useState(null), O = Jt.useMemo(
    () => E0({ graph: E1, draft: Nf }),
    []
  );
  Jt.useEffect(
    () => () => {
      for (const N of p.values()) URL.revokeObjectURL(N);
    },
    [p]
  );
  async function H() {
    f(!0), y(null), d({}), M(null);
    try {
      const N = Hv(u);
      if (!N.location().atTopLevel) {
        u.ui.toast(c("replay.blocked"), "warning");
        return;
      }
      if (O.issues.length > 0) {
        u.ui.toast(c("replay.compileFailed", { first: O.issues[0].message }), "error");
        return;
      }
      const P = N.snapshot();
      if (P.nodes.length > 0 || P.edges.length > 0) {
        const L = await _0(u, P, /* @__PURE__ */ new Date());
        if (!L.ok) {
          u.ui.toast(c("replay.backupFailed", { error: L.error }), "error");
          return;
        }
        u.ui.toast(c("replay.backedUp", { name: L.name }), "info");
      }
      const k = O.steps.map((L) => ({
        id: L.id,
        index: L.index,
        ops: L.ops,
        checkpoint: L.checkpoint,
        expected: L.expected
      })), V = /* @__PURE__ */ new Map(), tt = await b1(k, {
        graph: N,
        validate: kv(u),
        run: $v(u),
        bindings: V,
        paceMs: T1,
        onProgress: (L) => {
          if (L.phase === "clearing" || !L.stepId) return;
          const ht = L.stepId, _t = L.phase === "done" ? "ok" : L.phase === "running" ? "running" : L.phase === "checking" ? "checking" : "applying";
          d((Bt) => ({ ...Bt, [ht]: Bt[ht] === "failed" ? "failed" : _t }));
        }
      });
      tt.forEach((L, ht) => {
        L.outcome === "hard-fail" && d((_t) => ({ ..._t, [O.steps[ht].id]: "failed" }));
      });
      const dt = tt.filter((L) => L.outcome !== "hard-fail").length;
      if (y(c("replay.finished", { ok: dt, total: O.steps.length })), dt < O.steps.length) return;
      const ct = await q(N.snapshot(), V);
      ct && await X(N.snapshot(), tt, ct);
    } catch (N) {
      N instanceof Qh ? u.ui.toast(c("replay.blocked"), "warning") : u.ui.toast(String(N instanceof Error ? N.message : N), "error");
    } finally {
      f(!1);
    }
  }
  async function q(N, P) {
    const k = Mv();
    try {
      const V = await p1(
        O.steps.map((dt) => ({ id: dt.id, introduces: dt.introduces })),
        {
          capture: k,
          graph: N,
          bindings: P,
          onProgress: (dt, ct) => y(c("shot.taking", { n: ct + 1, total: O.steps.length }))
        }
      ), tt = /* @__PURE__ */ new Map();
      for (const [dt, ct] of V) tt.set(dt, A1(ct));
      return v(tt), y(c("shot.done", { n: tt.size })), V;
    } catch (V) {
      return u.ui.toast(
        c("shot.failed", { error: V instanceof Error ? V.message : String(V) }),
        "error"
      ), null;
    } finally {
      k.release();
    }
  }
  async function X(N, P, k) {
    y(c("export.building"));
    try {
      const V = /* @__PURE__ */ new Date(), tt = f1({
        problem: Nf.problemRestated,
        locale: "zh-TW",
        graph: N,
        draft: Nf,
        compiled: O,
        report: P,
        images: new Map(
          [...k].map(([ht, _t]) => [ht, { width: _t.width, height: _t.height }])
        ),
        provenance: {
          provider: "fixture",
          model: "hand-written",
          toolRounds: 0,
          validateCalls: O.steps.length,
          runCalls: 2,
          repairs: 0
        },
        at: V
      }), dt = /* @__PURE__ */ new Map();
      for (const ht of tt.steps) {
        const _t = k.get(ht.id);
        ht.screenshot && _t && dt.set(ht.screenshot.asset, _t.bytes);
      }
      const ct = t0(
        tt,
        dt,
        (ht) => {
          const _t = dt.get(ht);
          return _t ? Nv(_t) : "";
        },
        V
      ), L = dt.size + z1;
      M({ name: ct.name, bytes: ct.bytes, fileCount: L }), y(c("export.ready", { n: L }));
    } catch (V) {
      u.ui.toast(
        c("export.failed", { error: V instanceof Error ? V.message : String(V) }),
        "error"
      );
    }
  }
  return /* @__PURE__ */ ft.jsxs("section", { className: "sl-replay", children: [
    /* @__PURE__ */ ft.jsx("button", { className: "sl-primary", onClick: H, disabled: s, children: c(s ? "replay.running" : "replay.run") }),
    /* @__PURE__ */ ft.jsx("p", { className: "sl-subtitle", children: c("replay.subtitle") }),
    /* @__PURE__ */ ft.jsx("ol", { className: "sl-steps", children: O.steps.map((N) => /* @__PURE__ */ ft.jsx(
      M1,
      {
        step: N,
        state: r[N.id] ?? "pending",
        shot: p.get(N.id),
        t: c
      },
      N.id
    )) }),
    m && /* @__PURE__ */ ft.jsx("p", { className: "sl-note", "data-tone": "ok", children: m }),
    D && /* @__PURE__ */ ft.jsx("button", { className: "sl-primary", onClick: () => wv(D.bytes, D.name), children: c("export.download") })
  ] });
}
function A1(u) {
  return URL.createObjectURL(new Blob([u.bytes.slice().buffer], { type: "image/png" }));
}
function M1({ step: u, state: c, shot: s, t: f }) {
  const r = u.checkpoint.kind === "run" ? f("step.milestone") : u.checkpoint.kind === "may-fail" ? f("step.mayFail") : null, d = f(c === "running" ? "run.milestone" : `step.${c}`);
  return /* @__PURE__ */ ft.jsxs("li", { className: "sl-step", "data-state": c, children: [
    /* @__PURE__ */ ft.jsx("span", { className: "sl-step-index", children: u.index }),
    /* @__PURE__ */ ft.jsxs("span", { className: "sl-step-title", children: [
      u.title,
      r && /* @__PURE__ */ ft.jsx("em", { className: "sl-step-badge", children: r })
    ] }),
    /* @__PURE__ */ ft.jsx("span", { className: "sl-step-state", children: s ? /* @__PURE__ */ ft.jsx("a", { className: "sl-shot", href: s, target: "_blank", rel: "noreferrer", children: f("shot.open") }) : d })
  ] });
}
function O1({ api: u, onClose: c }) {
  const s = Jt.useMemo(() => Lf(Bf()), []), [f, r] = Jt.useState(0);
  Jt.useEffect(() => u.graph.onGraphChanged(() => r((M) => M + 1)), [u]);
  const d = Jt.useMemo(() => u.graph.getGraph(), [u, f]), m = Jt.useMemo(() => u.graph.getView(), [u, f]), y = Jt.useMemo(() => u.graph.getNodeDefinitions().length, [u, f]), p = d.nodes.length, v = d.edges.length, D = p === 0 && v === 0;
  return /* @__PURE__ */ ft.jsxs("div", { className: "sl-root", children: [
    /* @__PURE__ */ ft.jsxs("div", { className: "sl-header", children: [
      /* @__PURE__ */ ft.jsxs("div", { children: [
        /* @__PURE__ */ ft.jsx("h2", { className: "sl-title", children: s("panel.title") }),
        /* @__PURE__ */ ft.jsx("p", { className: "sl-subtitle", children: s("panel.subtitle") })
      ] }),
      /* @__PURE__ */ ft.jsx("button", { className: "sl-close", onClick: c, "aria-label": "close", title: "close", children: "✕" })
    ] }),
    /* @__PURE__ */ ft.jsxs("dl", { className: "sl-facts", children: [
      /* @__PURE__ */ ft.jsx("dt", { children: s("status.apiVersion") }),
      /* @__PURE__ */ ft.jsx("dd", { children: u.apiVersion }),
      /* @__PURE__ */ ft.jsx("dt", { children: s("status.nodeTypes") }),
      /* @__PURE__ */ ft.jsx("dd", { children: y }),
      /* @__PURE__ */ ft.jsx("dt", { children: s("status.graph") }),
      /* @__PURE__ */ ft.jsx("dd", { children: s("status.graphCount", { nodes: p, edges: v }) }),
      /* @__PURE__ */ ft.jsx("dt", { children: s("status.location") }),
      /* @__PURE__ */ ft.jsx("dd", { children: m.atTopLevel ? s("status.atTopLevel") : s("status.insideBlock", { path: m.path.map((M) => M.name).join(" > ") }) })
    ] }),
    /* @__PURE__ */ ft.jsx("p", { className: "sl-note", "data-tone": D ? "ok" : "warn", children: s(D ? "canvas.empty" : "canvas.busyWarning") }),
    /* @__PURE__ */ ft.jsx(_1, { api: u, t: s })
  ] });
}
function U1({ api: u, host: c }) {
  const [s, f] = Jt.useState(!0);
  return Jt.useEffect(() => {
    c.style.display = s ? "" : "none";
  }, [c, s]), Jt.useEffect(() => u.ui.addToolbarButton({
    id: Uy,
    icon: "◈",
    tooltip: Lf(Bf())("toolbar.tooltip"),
    onClick: () => f((d) => !d)
  }), [u]), s ? /* @__PURE__ */ ft.jsx(O1, { api: u, onClose: () => f(!1) }) : null;
}
const R1 = (u) => {
  const c = Lf(Bf());
  if (u.apiVersion < ah || typeof u.graph.getView != "function") {
    u.ui.toast(
      c("gate.tooOld", { required: ah, actual: u.apiVersion }),
      "error"
    );
    return;
  }
  const s = u.ui.addFloatingWidget({ id: "main" });
  s.setAttribute("aria-label", c("panel.title")), Oy.createRoot(s).render(
    /* @__PURE__ */ ft.jsx(Jt.StrictMode, { children: /* @__PURE__ */ ft.jsx(U1, { api: u, host: s }) })
  );
};
export {
  R1 as default
};
