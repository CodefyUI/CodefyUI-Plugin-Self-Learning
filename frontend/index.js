(function(){"use strict";try{if(typeof document<"u"){var a=document.createElement("style");a.appendChild(document.createTextNode(".sl-root{--sl-gap: 12px;display:flex;flex-direction:column;gap:var(--sl-gap);padding:14px;font-family:var(--font-sans, system-ui, sans-serif);font-size:13px;line-height:1.6;color:var(--text-primary, #e6e6e6);background:var(--surface-panel, #1e1e22);border:1px solid var(--border-base, #3a3a40);border-radius:10px;width:340px;max-height:70vh;overflow-y:auto;box-shadow:0 8px 28px #00000059}.sl-header{display:flex;align-items:baseline;justify-content:space-between;gap:8px}.sl-title{font-size:14px;font-weight:600;margin:0}.sl-subtitle{margin:0;font-size:12px;color:var(--text-secondary, #a0a0a8)}.sl-close{background:none;border:none;cursor:pointer;padding:2px 6px;color:var(--text-secondary, #a0a0a8);font-size:15px;line-height:1;border-radius:4px}.sl-close:hover{background:var(--surface-hover, #2a2a30);color:var(--text-primary, #e6e6e6)}.sl-facts{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;margin:0}.sl-facts dt{color:var(--text-secondary, #a0a0a8);white-space:nowrap}.sl-facts dd{margin:0;font-variant-numeric:tabular-nums}.sl-note{margin:0;padding:8px 10px;border-radius:6px;font-size:12px;border-left:3px solid var(--border-base, #3a3a40);background:var(--surface-sunken, #17171a)}.sl-note[data-tone=warn]{border-left-color:var(--status-warning, #d8a13a)}.sl-note[data-tone=ok]{border-left-color:var(--status-success, #4a9d5f)}.sl-replay{display:flex;flex-direction:column;gap:8px}.sl-primary{padding:7px 12px;border-radius:6px;cursor:pointer;font-size:13px;font-weight:600;font-family:inherit;color:var(--text-on-accent, #0d0d0f);background:var(--accent-primary, #4ea8de);border:1px solid var(--accent-primary, #4ea8de)}.sl-primary:hover:not(:disabled){filter:brightness(1.08)}.sl-primary:disabled{opacity:.55;cursor:progress}.sl-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}.sl-step{display:grid;grid-template-columns:20px 1fr auto;align-items:baseline;gap:8px;padding:5px 8px;border-radius:5px;font-size:12px;background:var(--surface-sunken, #17171a);border-left:3px solid transparent}.sl-step[data-state=applying],.sl-step[data-state=checking]{border-left-color:var(--accent-primary, #4ea8de)}.sl-step[data-state=ok]{border-left-color:var(--status-success, #4a9d5f)}.sl-step[data-state=failed]{border-left-color:var(--status-error, #d05353)}.sl-step-index{color:var(--text-secondary, #a0a0a8);font-variant-numeric:tabular-nums}.sl-step-title{min-width:0}.sl-step-badge{margin-left:6px;padding:1px 5px;border-radius:3px;font-style:normal;font-size:10.5px;color:var(--text-secondary, #a0a0a8);border:1px solid var(--border-base, #3a3a40)}.sl-step-state{color:var(--text-secondary, #a0a0a8);white-space:nowrap}.sl-step[data-state=ok] .sl-step-state{color:var(--status-success, #4a9d5f)}.sl-step[data-state=failed] .sl-step-state{color:var(--status-error, #d05353)}.sl-shot{color:var(--accent-primary, #4ea8de);text-decoration:none}.sl-shot:hover{text-decoration:underline}")),document.head.appendChild(a)}}catch(e){console.error("vite-plugin-css-injected-by-js",e)}})();
var By = Object.defineProperty;
var jy = (i, f, r) => f in i ? By(i, f, { enumerable: !0, configurable: !0, writable: !0, value: r }) : i[f] = r;
var Ku = (i, f, r) => jy(i, typeof f != "symbol" ? f + "" : f, r);
function Yy(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var yf = { exports: {} }, Mn = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Cd;
function Gy() {
  if (Cd) return Mn;
  Cd = 1;
  var i = Symbol.for("react.transitional.element"), f = Symbol.for("react.fragment");
  function r(s, d, m) {
    var b = null;
    if (m !== void 0 && (b = "" + m), d.key !== void 0 && (b = "" + d.key), "key" in d) {
      m = {};
      for (var S in d)
        S !== "key" && (m[S] = d[S]);
    } else m = d;
    return d = m.ref, {
      $$typeof: i,
      type: s,
      key: b,
      ref: d !== void 0 ? d : null,
      props: m
    };
  }
  return Mn.Fragment = f, Mn.jsx = r, Mn.jsxs = r, Mn;
}
var Hd;
function Ly() {
  return Hd || (Hd = 1, yf.exports = Gy()), yf.exports;
}
var it = Ly(), gf = { exports: {} }, J = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xd;
function Xy() {
  if (xd) return J;
  xd = 1;
  var i = Symbol.for("react.transitional.element"), f = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), m = Symbol.for("react.consumer"), b = Symbol.for("react.context"), S = Symbol.for("react.forward_ref"), v = Symbol.for("react.suspense"), E = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), H = Symbol.for("react.activity"), B = Symbol.iterator;
  function x(g) {
    return g === null || typeof g != "object" ? null : (g = B && g[B] || g["@@iterator"], typeof g == "function" ? g : null);
  }
  var Y = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, K = Object.assign, w = {};
  function ct(g, R, q) {
    this.props = g, this.context = R, this.refs = w, this.updater = q || Y;
  }
  ct.prototype.isReactComponent = {}, ct.prototype.setState = function(g, R) {
    if (typeof g != "object" && typeof g != "function" && g != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, g, R, "setState");
  }, ct.prototype.forceUpdate = function(g) {
    this.updater.enqueueForceUpdate(this, g, "forceUpdate");
  };
  function ft() {
  }
  ft.prototype = ct.prototype;
  function V(g, R, q) {
    this.props = g, this.context = R, this.refs = w, this.updater = q || Y;
  }
  var Ot = V.prototype = new ft();
  Ot.constructor = V, K(Ot, ct.prototype), Ot.isPureReactComponent = !0;
  var Xt = Array.isArray;
  function Ht() {
  }
  var lt = { H: null, A: null, T: null, S: null }, Kt = Object.prototype.hasOwnProperty;
  function Oe(g, R, q) {
    var G = q.ref;
    return {
      $$typeof: i,
      type: g,
      key: R,
      ref: G !== void 0 ? G : null,
      props: q
    };
  }
  function Zl(g, R) {
    return Oe(g.type, R, g.props);
  }
  function De(g) {
    return typeof g == "object" && g !== null && g.$$typeof === i;
  }
  function Jt(g) {
    var R = { "=": "=0", ":": "=2" };
    return "$" + g.replace(/[=:]/g, function(q) {
      return R[q];
    });
  }
  var Al = /\/+/g;
  function xe(g, R) {
    return typeof g == "object" && g !== null && g.key != null ? Jt("" + g.key) : R.toString(36);
  }
  function ze(g) {
    switch (g.status) {
      case "fulfilled":
        return g.value;
      case "rejected":
        throw g.reason;
      default:
        switch (typeof g.status == "string" ? g.then(Ht, Ht) : (g.status = "pending", g.then(
          function(R) {
            g.status === "pending" && (g.status = "fulfilled", g.value = R);
          },
          function(R) {
            g.status === "pending" && (g.status = "rejected", g.reason = R);
          }
        )), g.status) {
          case "fulfilled":
            return g.value;
          case "rejected":
            throw g.reason;
        }
    }
    throw g;
  }
  function O(g, R, q, G, $) {
    var F = typeof g;
    (F === "undefined" || F === "boolean") && (g = null);
    var ot = !1;
    if (g === null) ot = !0;
    else
      switch (F) {
        case "bigint":
        case "string":
        case "number":
          ot = !0;
          break;
        case "object":
          switch (g.$$typeof) {
            case i:
            case f:
              ot = !0;
              break;
            case C:
              return ot = g._init, O(
                ot(g._payload),
                R,
                q,
                G,
                $
              );
          }
      }
    if (ot)
      return $ = $(g), ot = G === "" ? "." + xe(g, 0) : G, Xt($) ? (q = "", ot != null && (q = ot.replace(Al, "$&/") + "/"), O($, R, q, "", function(Ha) {
        return Ha;
      })) : $ != null && (De($) && ($ = Zl(
        $,
        q + ($.key == null || g && g.key === $.key ? "" : ("" + $.key).replace(
          Al,
          "$&/"
        ) + "/") + ot
      )), R.push($)), 1;
    ot = 0;
    var Qt = G === "" ? "." : G + ":";
    if (Xt(g))
      for (var _t = 0; _t < g.length; _t++)
        G = g[_t], F = Qt + xe(G, _t), ot += O(
          G,
          R,
          q,
          F,
          $
        );
    else if (_t = x(g), typeof _t == "function")
      for (g = _t.call(g), _t = 0; !(G = g.next()).done; )
        G = G.value, F = Qt + xe(G, _t++), ot += O(
          G,
          R,
          q,
          F,
          $
        );
    else if (F === "object") {
      if (typeof g.then == "function")
        return O(
          ze(g),
          R,
          q,
          G,
          $
        );
      throw R = String(g), Error(
        "Objects are not valid as a React child (found: " + (R === "[object Object]" ? "object with keys {" + Object.keys(g).join(", ") + "}" : R) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ot;
  }
  function N(g, R, q) {
    if (g == null) return g;
    var G = [], $ = 0;
    return O(g, G, "", "", function(F) {
      return R.call(q, F, $++);
    }), G;
  }
  function Z(g) {
    if (g._status === -1) {
      var R = g._result;
      R = R(), R.then(
        function(q) {
          (g._status === 0 || g._status === -1) && (g._status = 1, g._result = q);
        },
        function(q) {
          (g._status === 0 || g._status === -1) && (g._status = 2, g._result = q);
        }
      ), g._status === -1 && (g._status = 0, g._result = R);
    }
    if (g._status === 1) return g._result.default;
    throw g._result;
  }
  var ht = typeof reportError == "function" ? reportError : function(g) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var R = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof g == "object" && g !== null && typeof g.message == "string" ? String(g.message) : String(g),
        error: g
      });
      if (!window.dispatchEvent(R)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", g);
      return;
    }
    console.error(g);
  }, vt = {
    map: N,
    forEach: function(g, R, q) {
      N(
        g,
        function() {
          R.apply(this, arguments);
        },
        q
      );
    },
    count: function(g) {
      var R = 0;
      return N(g, function() {
        R++;
      }), R;
    },
    toArray: function(g) {
      return N(g, function(R) {
        return R;
      }) || [];
    },
    only: function(g) {
      if (!De(g))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return g;
    }
  };
  return J.Activity = H, J.Children = vt, J.Component = ct, J.Fragment = r, J.Profiler = d, J.PureComponent = V, J.StrictMode = s, J.Suspense = v, J.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = lt, J.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(g) {
      return lt.H.useMemoCache(g);
    }
  }, J.cache = function(g) {
    return function() {
      return g.apply(null, arguments);
    };
  }, J.cacheSignal = function() {
    return null;
  }, J.cloneElement = function(g, R, q) {
    if (g == null)
      throw Error(
        "The argument must be a React element, but you passed " + g + "."
      );
    var G = K({}, g.props), $ = g.key;
    if (R != null)
      for (F in R.key !== void 0 && ($ = "" + R.key), R)
        !Kt.call(R, F) || F === "key" || F === "__self" || F === "__source" || F === "ref" && R.ref === void 0 || (G[F] = R[F]);
    var F = arguments.length - 2;
    if (F === 1) G.children = q;
    else if (1 < F) {
      for (var ot = Array(F), Qt = 0; Qt < F; Qt++)
        ot[Qt] = arguments[Qt + 2];
      G.children = ot;
    }
    return Oe(g.type, $, G);
  }, J.createContext = function(g) {
    return g = {
      $$typeof: b,
      _currentValue: g,
      _currentValue2: g,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, g.Provider = g, g.Consumer = {
      $$typeof: m,
      _context: g
    }, g;
  }, J.createElement = function(g, R, q) {
    var G, $ = {}, F = null;
    if (R != null)
      for (G in R.key !== void 0 && (F = "" + R.key), R)
        Kt.call(R, G) && G !== "key" && G !== "__self" && G !== "__source" && ($[G] = R[G]);
    var ot = arguments.length - 2;
    if (ot === 1) $.children = q;
    else if (1 < ot) {
      for (var Qt = Array(ot), _t = 0; _t < ot; _t++)
        Qt[_t] = arguments[_t + 2];
      $.children = Qt;
    }
    if (g && g.defaultProps)
      for (G in ot = g.defaultProps, ot)
        $[G] === void 0 && ($[G] = ot[G]);
    return Oe(g, F, $);
  }, J.createRef = function() {
    return { current: null };
  }, J.forwardRef = function(g) {
    return { $$typeof: S, render: g };
  }, J.isValidElement = De, J.lazy = function(g) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: g },
      _init: Z
    };
  }, J.memo = function(g, R) {
    return {
      $$typeof: E,
      type: g,
      compare: R === void 0 ? null : R
    };
  }, J.startTransition = function(g) {
    var R = lt.T, q = {};
    lt.T = q;
    try {
      var G = g(), $ = lt.S;
      $ !== null && $(q, G), typeof G == "object" && G !== null && typeof G.then == "function" && G.then(Ht, ht);
    } catch (F) {
      ht(F);
    } finally {
      R !== null && q.types !== null && (R.types = q.types), lt.T = R;
    }
  }, J.unstable_useCacheRefresh = function() {
    return lt.H.useCacheRefresh();
  }, J.use = function(g) {
    return lt.H.use(g);
  }, J.useActionState = function(g, R, q) {
    return lt.H.useActionState(g, R, q);
  }, J.useCallback = function(g, R) {
    return lt.H.useCallback(g, R);
  }, J.useContext = function(g) {
    return lt.H.useContext(g);
  }, J.useDebugValue = function() {
  }, J.useDeferredValue = function(g, R) {
    return lt.H.useDeferredValue(g, R);
  }, J.useEffect = function(g, R) {
    return lt.H.useEffect(g, R);
  }, J.useEffectEvent = function(g) {
    return lt.H.useEffectEvent(g);
  }, J.useId = function() {
    return lt.H.useId();
  }, J.useImperativeHandle = function(g, R, q) {
    return lt.H.useImperativeHandle(g, R, q);
  }, J.useInsertionEffect = function(g, R) {
    return lt.H.useInsertionEffect(g, R);
  }, J.useLayoutEffect = function(g, R) {
    return lt.H.useLayoutEffect(g, R);
  }, J.useMemo = function(g, R) {
    return lt.H.useMemo(g, R);
  }, J.useOptimistic = function(g, R) {
    return lt.H.useOptimistic(g, R);
  }, J.useReducer = function(g, R, q) {
    return lt.H.useReducer(g, R, q);
  }, J.useRef = function(g) {
    return lt.H.useRef(g);
  }, J.useState = function(g) {
    return lt.H.useState(g);
  }, J.useSyncExternalStore = function(g, R, q) {
    return lt.H.useSyncExternalStore(
      g,
      R,
      q
    );
  }, J.useTransition = function() {
    return lt.H.useTransition();
  }, J.version = "19.2.8", J;
}
var Nd;
function _f() {
  return Nd || (Nd = 1, gf.exports = Xy()), gf.exports;
}
var wy = _f();
const Zt = /* @__PURE__ */ Yy(wy);
var vf = { exports: {} }, On = {}, pf = { exports: {} }, Sf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qd;
function Qy() {
  return qd || (qd = 1, (function(i) {
    function f(O, N) {
      var Z = O.length;
      O.push(N);
      t: for (; 0 < Z; ) {
        var ht = Z - 1 >>> 1, vt = O[ht];
        if (0 < d(vt, N))
          O[ht] = N, O[Z] = vt, Z = ht;
        else break t;
      }
    }
    function r(O) {
      return O.length === 0 ? null : O[0];
    }
    function s(O) {
      if (O.length === 0) return null;
      var N = O[0], Z = O.pop();
      if (Z !== N) {
        O[0] = Z;
        t: for (var ht = 0, vt = O.length, g = vt >>> 1; ht < g; ) {
          var R = 2 * (ht + 1) - 1, q = O[R], G = R + 1, $ = O[G];
          if (0 > d(q, Z))
            G < vt && 0 > d($, q) ? (O[ht] = $, O[G] = Z, ht = G) : (O[ht] = q, O[R] = Z, ht = R);
          else if (G < vt && 0 > d($, Z))
            O[ht] = $, O[G] = Z, ht = G;
          else break t;
        }
      }
      return N;
    }
    function d(O, N) {
      var Z = O.sortIndex - N.sortIndex;
      return Z !== 0 ? Z : O.id - N.id;
    }
    if (i.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var m = performance;
      i.unstable_now = function() {
        return m.now();
      };
    } else {
      var b = Date, S = b.now();
      i.unstable_now = function() {
        return b.now() - S;
      };
    }
    var v = [], E = [], C = 1, H = null, B = 3, x = !1, Y = !1, K = !1, w = !1, ct = typeof setTimeout == "function" ? setTimeout : null, ft = typeof clearTimeout == "function" ? clearTimeout : null, V = typeof setImmediate < "u" ? setImmediate : null;
    function Ot(O) {
      for (var N = r(E); N !== null; ) {
        if (N.callback === null) s(E);
        else if (N.startTime <= O)
          s(E), N.sortIndex = N.expirationTime, f(v, N);
        else break;
        N = r(E);
      }
    }
    function Xt(O) {
      if (K = !1, Ot(O), !Y)
        if (r(v) !== null)
          Y = !0, Ht || (Ht = !0, Jt());
        else {
          var N = r(E);
          N !== null && ze(Xt, N.startTime - O);
        }
    }
    var Ht = !1, lt = -1, Kt = 5, Oe = -1;
    function Zl() {
      return w ? !0 : !(i.unstable_now() - Oe < Kt);
    }
    function De() {
      if (w = !1, Ht) {
        var O = i.unstable_now();
        Oe = O;
        var N = !0;
        try {
          t: {
            Y = !1, K && (K = !1, ft(lt), lt = -1), x = !0;
            var Z = B;
            try {
              e: {
                for (Ot(O), H = r(v); H !== null && !(H.expirationTime > O && Zl()); ) {
                  var ht = H.callback;
                  if (typeof ht == "function") {
                    H.callback = null, B = H.priorityLevel;
                    var vt = ht(
                      H.expirationTime <= O
                    );
                    if (O = i.unstable_now(), typeof vt == "function") {
                      H.callback = vt, Ot(O), N = !0;
                      break e;
                    }
                    H === r(v) && s(v), Ot(O);
                  } else s(v);
                  H = r(v);
                }
                if (H !== null) N = !0;
                else {
                  var g = r(E);
                  g !== null && ze(
                    Xt,
                    g.startTime - O
                  ), N = !1;
                }
              }
              break t;
            } finally {
              H = null, B = Z, x = !1;
            }
            N = void 0;
          }
        } finally {
          N ? Jt() : Ht = !1;
        }
      }
    }
    var Jt;
    if (typeof V == "function")
      Jt = function() {
        V(De);
      };
    else if (typeof MessageChannel < "u") {
      var Al = new MessageChannel(), xe = Al.port2;
      Al.port1.onmessage = De, Jt = function() {
        xe.postMessage(null);
      };
    } else
      Jt = function() {
        ct(De, 0);
      };
    function ze(O, N) {
      lt = ct(function() {
        O(i.unstable_now());
      }, N);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, i.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Kt = 0 < O ? Math.floor(1e3 / O) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return B;
    }, i.unstable_next = function(O) {
      switch (B) {
        case 1:
        case 2:
        case 3:
          var N = 3;
          break;
        default:
          N = B;
      }
      var Z = B;
      B = N;
      try {
        return O();
      } finally {
        B = Z;
      }
    }, i.unstable_requestPaint = function() {
      w = !0;
    }, i.unstable_runWithPriority = function(O, N) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var Z = B;
      B = O;
      try {
        return N();
      } finally {
        B = Z;
      }
    }, i.unstable_scheduleCallback = function(O, N, Z) {
      var ht = i.unstable_now();
      switch (typeof Z == "object" && Z !== null ? (Z = Z.delay, Z = typeof Z == "number" && 0 < Z ? ht + Z : ht) : Z = ht, O) {
        case 1:
          var vt = -1;
          break;
        case 2:
          vt = 250;
          break;
        case 5:
          vt = 1073741823;
          break;
        case 4:
          vt = 1e4;
          break;
        default:
          vt = 5e3;
      }
      return vt = Z + vt, O = {
        id: C++,
        callback: N,
        priorityLevel: O,
        startTime: Z,
        expirationTime: vt,
        sortIndex: -1
      }, Z > ht ? (O.sortIndex = Z, f(E, O), r(v) === null && O === r(E) && (K ? (ft(lt), lt = -1) : K = !0, ze(Xt, Z - ht))) : (O.sortIndex = vt, f(v, O), Y || x || (Y = !0, Ht || (Ht = !0, Jt()))), O;
    }, i.unstable_shouldYield = Zl, i.unstable_wrapCallback = function(O) {
      var N = B;
      return function() {
        var Z = B;
        B = N;
        try {
          return O.apply(this, arguments);
        } finally {
          B = Z;
        }
      };
    };
  })(Sf)), Sf;
}
var Bd;
function Vy() {
  return Bd || (Bd = 1, pf.exports = Qy()), pf.exports;
}
var bf = { exports: {} }, wt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jd;
function Zy() {
  if (jd) return wt;
  jd = 1;
  var i = _f();
  function f(v) {
    var E = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      E += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var C = 2; C < arguments.length; C++)
        E += "&args[]=" + encodeURIComponent(arguments[C]);
    }
    return "Minified React error #" + v + "; visit " + E + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var s = {
    d: {
      f: r,
      r: function() {
        throw Error(f(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, d = Symbol.for("react.portal");
  function m(v, E, C) {
    var H = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: H == null ? null : "" + H,
      children: v,
      containerInfo: E,
      implementation: C
    };
  }
  var b = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function S(v, E) {
    if (v === "font") return "";
    if (typeof E == "string")
      return E === "use-credentials" ? E : "";
  }
  return wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, wt.createPortal = function(v, E) {
    var C = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!E || E.nodeType !== 1 && E.nodeType !== 9 && E.nodeType !== 11)
      throw Error(f(299));
    return m(v, E, null, C);
  }, wt.flushSync = function(v) {
    var E = b.T, C = s.p;
    try {
      if (b.T = null, s.p = 2, v) return v();
    } finally {
      b.T = E, s.p = C, s.d.f();
    }
  }, wt.preconnect = function(v, E) {
    typeof v == "string" && (E ? (E = E.crossOrigin, E = typeof E == "string" ? E === "use-credentials" ? E : "" : void 0) : E = null, s.d.C(v, E));
  }, wt.prefetchDNS = function(v) {
    typeof v == "string" && s.d.D(v);
  }, wt.preinit = function(v, E) {
    if (typeof v == "string" && E && typeof E.as == "string") {
      var C = E.as, H = S(C, E.crossOrigin), B = typeof E.integrity == "string" ? E.integrity : void 0, x = typeof E.fetchPriority == "string" ? E.fetchPriority : void 0;
      C === "style" ? s.d.S(
        v,
        typeof E.precedence == "string" ? E.precedence : void 0,
        {
          crossOrigin: H,
          integrity: B,
          fetchPriority: x
        }
      ) : C === "script" && s.d.X(v, {
        crossOrigin: H,
        integrity: B,
        fetchPriority: x,
        nonce: typeof E.nonce == "string" ? E.nonce : void 0
      });
    }
  }, wt.preinitModule = function(v, E) {
    if (typeof v == "string")
      if (typeof E == "object" && E !== null) {
        if (E.as == null || E.as === "script") {
          var C = S(
            E.as,
            E.crossOrigin
          );
          s.d.M(v, {
            crossOrigin: C,
            integrity: typeof E.integrity == "string" ? E.integrity : void 0,
            nonce: typeof E.nonce == "string" ? E.nonce : void 0
          });
        }
      } else E == null && s.d.M(v);
  }, wt.preload = function(v, E) {
    if (typeof v == "string" && typeof E == "object" && E !== null && typeof E.as == "string") {
      var C = E.as, H = S(C, E.crossOrigin);
      s.d.L(v, C, {
        crossOrigin: H,
        integrity: typeof E.integrity == "string" ? E.integrity : void 0,
        nonce: typeof E.nonce == "string" ? E.nonce : void 0,
        type: typeof E.type == "string" ? E.type : void 0,
        fetchPriority: typeof E.fetchPriority == "string" ? E.fetchPriority : void 0,
        referrerPolicy: typeof E.referrerPolicy == "string" ? E.referrerPolicy : void 0,
        imageSrcSet: typeof E.imageSrcSet == "string" ? E.imageSrcSet : void 0,
        imageSizes: typeof E.imageSizes == "string" ? E.imageSizes : void 0,
        media: typeof E.media == "string" ? E.media : void 0
      });
    }
  }, wt.preloadModule = function(v, E) {
    if (typeof v == "string")
      if (E) {
        var C = S(E.as, E.crossOrigin);
        s.d.m(v, {
          as: typeof E.as == "string" && E.as !== "script" ? E.as : void 0,
          crossOrigin: C,
          integrity: typeof E.integrity == "string" ? E.integrity : void 0
        });
      } else s.d.m(v);
  }, wt.requestFormReset = function(v) {
    s.d.r(v);
  }, wt.unstable_batchedUpdates = function(v, E) {
    return v(E);
  }, wt.useFormState = function(v, E, C) {
    return b.H.useFormState(v, E, C);
  }, wt.useFormStatus = function() {
    return b.H.useHostTransitionStatus();
  }, wt.version = "19.2.8", wt;
}
var Yd;
function Ky() {
  if (Yd) return bf.exports;
  Yd = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (f) {
        console.error(f);
      }
  }
  return i(), bf.exports = Zy(), bf.exports;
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
var Gd;
function Jy() {
  if (Gd) return On;
  Gd = 1;
  var i = Vy(), f = _f(), r = Ky();
  function s(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function m(t) {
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
  function b(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function S(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function v(t) {
    if (m(t) !== t)
      throw Error(s(188));
  }
  function E(t) {
    var e = t.alternate;
    if (!e) {
      if (e = m(t), e === null) throw Error(s(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return v(n), t;
          if (u === a) return v(n), e;
          u = u.sibling;
        }
        throw Error(s(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var c = !1, o = n.child; o; ) {
          if (o === l) {
            c = !0, l = n, a = u;
            break;
          }
          if (o === a) {
            c = !0, a = n, l = u;
            break;
          }
          o = o.sibling;
        }
        if (!c) {
          for (o = u.child; o; ) {
            if (o === l) {
              c = !0, l = u, a = n;
              break;
            }
            if (o === a) {
              c = !0, a = u, l = n;
              break;
            }
            o = o.sibling;
          }
          if (!c) throw Error(s(189));
        }
      }
      if (l.alternate !== a) throw Error(s(190));
    }
    if (l.tag !== 3) throw Error(s(188));
    return l.stateNode.current === l ? t : e;
  }
  function C(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = C(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  var H = Object.assign, B = Symbol.for("react.element"), x = Symbol.for("react.transitional.element"), Y = Symbol.for("react.portal"), K = Symbol.for("react.fragment"), w = Symbol.for("react.strict_mode"), ct = Symbol.for("react.profiler"), ft = Symbol.for("react.consumer"), V = Symbol.for("react.context"), Ot = Symbol.for("react.forward_ref"), Xt = Symbol.for("react.suspense"), Ht = Symbol.for("react.suspense_list"), lt = Symbol.for("react.memo"), Kt = Symbol.for("react.lazy"), Oe = Symbol.for("react.activity"), Zl = Symbol.for("react.memo_cache_sentinel"), De = Symbol.iterator;
  function Jt(t) {
    return t === null || typeof t != "object" ? null : (t = De && t[De] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Al = Symbol.for("react.client.reference");
  function xe(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Al ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case K:
        return "Fragment";
      case ct:
        return "Profiler";
      case w:
        return "StrictMode";
      case Xt:
        return "Suspense";
      case Ht:
        return "SuspenseList";
      case Oe:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Y:
          return "Portal";
        case V:
          return t.displayName || "Context";
        case ft:
          return (t._context.displayName || "Context") + ".Consumer";
        case Ot:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case lt:
          return e = t.displayName || null, e !== null ? e : xe(t.type) || "Memo";
        case Kt:
          e = t._payload, t = t._init;
          try {
            return xe(t(e));
          } catch {
          }
      }
    return null;
  }
  var ze = Array.isArray, O = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, N = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Z = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ht = [], vt = -1;
  function g(t) {
    return { current: t };
  }
  function R(t) {
    0 > vt || (t.current = ht[vt], ht[vt] = null, vt--);
  }
  function q(t, e) {
    vt++, ht[vt] = t.current, t.current = e;
  }
  var G = g(null), $ = g(null), F = g(null), ot = g(null);
  function Qt(t, e) {
    switch (q(F, e), q($, t), q(G, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? td(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = td(e), t = ed(e, t);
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
    R(G), q(G, t);
  }
  function _t() {
    R(G), R($), R(F);
  }
  function Ha(t) {
    t.memoizedState !== null && q(ot, t);
    var e = G.current, l = ed(e, t.type);
    e !== l && (q($, t), q(G, l));
  }
  function Dn(t) {
    $.current === t && (R(G), R($)), ot.current === t && (R(ot), Tn._currentValue = Z);
  }
  var Wu, Uf;
  function Ml(t) {
    if (Wu === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Wu = e && e[1] || "", Uf = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Wu + t + Uf;
  }
  var Fu = !1;
  function Iu(t, e) {
    if (!t || Fu) return "";
    Fu = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var U = function() {
                throw Error();
              };
              if (Object.defineProperty(U.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(U, []);
                } catch (A) {
                  var _ = A;
                }
                Reflect.construct(t, [], U);
              } else {
                try {
                  U.call();
                } catch (A) {
                  _ = A;
                }
                t.call(U.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (A) {
                _ = A;
              }
              (U = t()) && typeof U.catch == "function" && U.catch(function() {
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
      var u = a.DetermineComponentFrameRoot(), c = u[0], o = u[1];
      if (c && o) {
        var h = c.split(`
`), z = o.split(`
`);
        for (n = a = 0; a < h.length && !h[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < z.length && !z[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === h.length || n === z.length)
          for (a = h.length - 1, n = z.length - 1; 1 <= a && 0 <= n && h[a] !== z[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (h[a] !== z[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || h[a] !== z[n]) {
                  var M = `
` + h[a].replace(" at new ", " at ");
                  return t.displayName && M.includes("<anonymous>") && (M = M.replace("<anonymous>", t.displayName)), M;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Fu = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Ml(l) : "";
  }
  function hh(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ml(t.type);
      case 16:
        return Ml("Lazy");
      case 13:
        return t.child !== e && e !== null ? Ml("Suspense Fallback") : Ml("Suspense");
      case 19:
        return Ml("SuspenseList");
      case 0:
      case 15:
        return Iu(t.type, !1);
      case 11:
        return Iu(t.type.render, !1);
      case 1:
        return Iu(t.type, !0);
      case 31:
        return Ml("Activity");
      default:
        return "";
    }
  }
  function Rf(t) {
    try {
      var e = "", l = null;
      do
        e += hh(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Pu = Object.prototype.hasOwnProperty, ti = i.unstable_scheduleCallback, ei = i.unstable_cancelCallback, mh = i.unstable_shouldYield, yh = i.unstable_requestPaint, le = i.unstable_now, gh = i.unstable_getCurrentPriorityLevel, Cf = i.unstable_ImmediatePriority, Hf = i.unstable_UserBlockingPriority, Un = i.unstable_NormalPriority, vh = i.unstable_LowPriority, xf = i.unstable_IdlePriority, ph = i.log, Sh = i.unstable_setDisableYieldValue, xa = null, ae = null;
  function Ie(t) {
    if (typeof ph == "function" && Sh(t), ae && typeof ae.setStrictMode == "function")
      try {
        ae.setStrictMode(xa, t);
      } catch {
      }
  }
  var ne = Math.clz32 ? Math.clz32 : Th, bh = Math.log, Eh = Math.LN2;
  function Th(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (bh(t) / Eh | 0) | 0;
  }
  var Rn = 256, Cn = 262144, Hn = 4194304;
  function Ol(t) {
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
  function xn(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var o = a & 134217727;
    return o !== 0 ? (a = o & ~u, a !== 0 ? n = Ol(a) : (c &= o, c !== 0 ? n = Ol(c) : l || (l = o & ~t, l !== 0 && (n = Ol(l))))) : (o = a & ~u, o !== 0 ? n = Ol(o) : c !== 0 ? n = Ol(c) : l || (l = a & ~t, l !== 0 && (n = Ol(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function Na(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function zh(t, e) {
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
  function Nf() {
    var t = Hn;
    return Hn <<= 1, (Hn & 62914560) === 0 && (Hn = 4194304), t;
  }
  function li(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function qa(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function _h(t, e, l, a, n, u) {
    var c = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var o = t.entanglements, h = t.expirationTimes, z = t.hiddenUpdates;
    for (l = c & ~l; 0 < l; ) {
      var M = 31 - ne(l), U = 1 << M;
      o[M] = 0, h[M] = -1;
      var _ = z[M];
      if (_ !== null)
        for (z[M] = null, M = 0; M < _.length; M++) {
          var A = _[M];
          A !== null && (A.lane &= -536870913);
        }
      l &= ~U;
    }
    a !== 0 && qf(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(c & ~e));
  }
  function qf(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - ne(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function Bf(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - ne(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function jf(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : ai(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function ai(t) {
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
  function ni(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Yf() {
    var t = N.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : _d(t.type));
  }
  function Gf(t, e) {
    var l = N.p;
    try {
      return N.p = t, e();
    } finally {
      N.p = l;
    }
  }
  var Pe = Math.random().toString(36).slice(2), Bt = "__reactFiber$" + Pe, $t = "__reactProps$" + Pe, Kl = "__reactContainer$" + Pe, ui = "__reactEvents$" + Pe, Ah = "__reactListeners$" + Pe, Mh = "__reactHandles$" + Pe, Lf = "__reactResources$" + Pe, Ba = "__reactMarker$" + Pe;
  function ii(t) {
    delete t[Bt], delete t[$t], delete t[ui], delete t[Ah], delete t[Mh];
  }
  function Jl(t) {
    var e = t[Bt];
    if (e) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Kl] || l[Bt]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = fd(t); t !== null; ) {
            if (l = t[Bt]) return l;
            t = fd(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function $l(t) {
    if (t = t[Bt] || t[Kl]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function ja(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(s(33));
  }
  function kl(t) {
    var e = t[Lf];
    return e || (e = t[Lf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Nt(t) {
    t[Ba] = !0;
  }
  var Xf = /* @__PURE__ */ new Set(), wf = {};
  function Dl(t, e) {
    Wl(t, e), Wl(t + "Capture", e);
  }
  function Wl(t, e) {
    for (wf[t] = e, t = 0; t < e.length; t++)
      Xf.add(e[t]);
  }
  var Oh = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Qf = {}, Vf = {};
  function Dh(t) {
    return Pu.call(Vf, t) ? !0 : Pu.call(Qf, t) ? !1 : Oh.test(t) ? Vf[t] = !0 : (Qf[t] = !0, !1);
  }
  function Nn(t, e, l) {
    if (Dh(e))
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
  function qn(t, e, l) {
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
  function Ne(t, e, l, a) {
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
  function he(t) {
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
  function Zf(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Uh(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(c) {
          l = "" + c, u.call(this, c);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(c) {
          l = "" + c;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function ci(t) {
    if (!t._valueTracker) {
      var e = Zf(t) ? "checked" : "value";
      t._valueTracker = Uh(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Kf(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = Zf(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  function Bn(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var Rh = /[\n"\\]/g;
  function me(t) {
    return t.replace(
      Rh,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function fi(t, e, l, a, n, u, c, o) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), e != null ? c === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + he(e)) : t.value !== "" + he(e) && (t.value = "" + he(e)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), e != null ? si(t, c, he(e)) : l != null ? si(t, c, he(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.name = "" + he(o) : t.removeAttribute("name");
  }
  function Jf(t, e, l, a, n, u, c, o) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        ci(t);
        return;
      }
      l = l != null ? "" + he(l) : "", e = e != null ? "" + he(e) : l, o || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = o ? t.checked : !!a, t.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), ci(t);
  }
  function si(t, e, l) {
    e === "number" && Bn(t.ownerDocument) === t || t.defaultValue === "" + l || (t.defaultValue = "" + l);
  }
  function Fl(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + he(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function $f(t, e, l) {
    if (e != null && (e = "" + he(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + he(l) : "";
  }
  function kf(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(s(92));
        if (ze(a)) {
          if (1 < a.length) throw Error(s(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = he(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), ci(t);
  }
  function Il(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Ch = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Wf(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || Ch.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Ff(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(s(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "");
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && Wf(t, n, a);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && Wf(t, u, e[u]);
  }
  function oi(t) {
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
  var Hh = /* @__PURE__ */ new Map([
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
  ]), xh = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function jn(t) {
    return xh.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function qe() {
  }
  var ri = null;
  function di(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Pl = null, ta = null;
  function If(t) {
    var e = $l(t);
    if (e && (t = e.stateNode)) {
      var l = t[$t] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (fi(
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
              'input[name="' + me(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[$t] || null;
                if (!n) throw Error(s(90));
                fi(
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
              a = l[e], a.form === t.form && Kf(a);
          }
          break t;
        case "textarea":
          $f(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Fl(t, !!l.multiple, e, !1);
      }
    }
  }
  var hi = !1;
  function Pf(t, e, l) {
    if (hi) return t(e, l);
    hi = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (hi = !1, (Pl !== null || ta !== null) && (_u(), Pl && (e = Pl, t = ta, ta = Pl = null, If(e), t)))
        for (e = 0; e < t.length; e++) If(t[e]);
    }
  }
  function Ya(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[$t] || null;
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
        s(231, e, typeof l)
      );
    return l;
  }
  var Be = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), mi = !1;
  if (Be)
    try {
      var Ga = {};
      Object.defineProperty(Ga, "passive", {
        get: function() {
          mi = !0;
        }
      }), window.addEventListener("test", Ga, Ga), window.removeEventListener("test", Ga, Ga);
    } catch {
      mi = !1;
    }
  var tl = null, yi = null, Yn = null;
  function ts() {
    if (Yn) return Yn;
    var t, e = yi, l = e.length, a, n = "value" in tl ? tl.value : tl.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var c = l - t;
    for (a = 1; a <= c && e[l - a] === n[u - a]; a++) ;
    return Yn = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Gn(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Ln() {
    return !0;
  }
  function es() {
    return !1;
  }
  function kt(t) {
    function e(l, a, n, u, c) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = c, this.currentTarget = null;
      for (var o in t)
        t.hasOwnProperty(o) && (l = t[o], this[o] = l ? l(u) : u[o]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Ln : es, this.isPropagationStopped = es, this;
    }
    return H(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Ln);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Ln);
      },
      persist: function() {
      },
      isPersistent: Ln
    }), e;
  }
  var Ul = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Xn = kt(Ul), La = H({}, Ul, { view: 0, detail: 0 }), Nh = kt(La), gi, vi, Xa, wn = H({}, La, {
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
    getModifierState: Si,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Xa && (Xa && t.type === "mousemove" ? (gi = t.screenX - Xa.screenX, vi = t.screenY - Xa.screenY) : vi = gi = 0, Xa = t), gi);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : vi;
    }
  }), ls = kt(wn), qh = H({}, wn, { dataTransfer: 0 }), Bh = kt(qh), jh = H({}, La, { relatedTarget: 0 }), pi = kt(jh), Yh = H({}, Ul, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Gh = kt(Yh), Lh = H({}, Ul, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Xh = kt(Lh), wh = H({}, Ul, { data: 0 }), as = kt(wh), Qh = {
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
  }, Vh = {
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
  }, Zh = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Kh(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Zh[t]) ? !!e[t] : !1;
  }
  function Si() {
    return Kh;
  }
  var Jh = H({}, La, {
    key: function(t) {
      if (t.key) {
        var e = Qh[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Gn(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Vh[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Si,
    charCode: function(t) {
      return t.type === "keypress" ? Gn(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Gn(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), $h = kt(Jh), kh = H({}, wn, {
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
  }), ns = kt(kh), Wh = H({}, La, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Si
  }), Fh = kt(Wh), Ih = H({}, Ul, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ph = kt(Ih), tm = H({}, wn, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), em = kt(tm), lm = H({}, Ul, {
    newState: 0,
    oldState: 0
  }), am = kt(lm), nm = [9, 13, 27, 32], bi = Be && "CompositionEvent" in window, wa = null;
  Be && "documentMode" in document && (wa = document.documentMode);
  var um = Be && "TextEvent" in window && !wa, us = Be && (!bi || wa && 8 < wa && 11 >= wa), is = " ", cs = !1;
  function fs(t, e) {
    switch (t) {
      case "keyup":
        return nm.indexOf(e.keyCode) !== -1;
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
  function ss(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var ea = !1;
  function im(t, e) {
    switch (t) {
      case "compositionend":
        return ss(e);
      case "keypress":
        return e.which !== 32 ? null : (cs = !0, is);
      case "textInput":
        return t = e.data, t === is && cs ? null : t;
      default:
        return null;
    }
  }
  function cm(t, e) {
    if (ea)
      return t === "compositionend" || !bi && fs(t, e) ? (t = ts(), Yn = yi = tl = null, ea = !1, t) : null;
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
        return us && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var fm = {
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
  function os(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!fm[t.type] : e === "textarea";
  }
  function rs(t, e, l, a) {
    Pl ? ta ? ta.push(a) : ta = [a] : Pl = a, e = Cu(e, "onChange"), 0 < e.length && (l = new Xn(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var Qa = null, Va = null;
  function sm(t) {
    $r(t, 0);
  }
  function Qn(t) {
    var e = ja(t);
    if (Kf(e)) return t;
  }
  function ds(t, e) {
    if (t === "change") return e;
  }
  var hs = !1;
  if (Be) {
    var Ei;
    if (Be) {
      var Ti = "oninput" in document;
      if (!Ti) {
        var ms = document.createElement("div");
        ms.setAttribute("oninput", "return;"), Ti = typeof ms.oninput == "function";
      }
      Ei = Ti;
    } else Ei = !1;
    hs = Ei && (!document.documentMode || 9 < document.documentMode);
  }
  function ys() {
    Qa && (Qa.detachEvent("onpropertychange", gs), Va = Qa = null);
  }
  function gs(t) {
    if (t.propertyName === "value" && Qn(Va)) {
      var e = [];
      rs(
        e,
        Va,
        t,
        di(t)
      ), Pf(sm, e);
    }
  }
  function om(t, e, l) {
    t === "focusin" ? (ys(), Qa = e, Va = l, Qa.attachEvent("onpropertychange", gs)) : t === "focusout" && ys();
  }
  function rm(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Qn(Va);
  }
  function dm(t, e) {
    if (t === "click") return Qn(e);
  }
  function hm(t, e) {
    if (t === "input" || t === "change")
      return Qn(e);
  }
  function mm(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var ue = typeof Object.is == "function" ? Object.is : mm;
  function Za(t, e) {
    if (ue(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!Pu.call(e, n) || !ue(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function vs(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function ps(t, e) {
    var l = vs(t);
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
      l = vs(l);
    }
  }
  function Ss(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Ss(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function bs(t) {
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
  function zi(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var ym = Be && "documentMode" in document && 11 >= document.documentMode, la = null, _i = null, Ka = null, Ai = !1;
  function Es(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Ai || la == null || la !== Bn(a) || (a = la, "selectionStart" in a && zi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Ka && Za(Ka, a) || (Ka = a, a = Cu(_i, "onSelect"), 0 < a.length && (e = new Xn(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = la)));
  }
  function Rl(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var aa = {
    animationend: Rl("Animation", "AnimationEnd"),
    animationiteration: Rl("Animation", "AnimationIteration"),
    animationstart: Rl("Animation", "AnimationStart"),
    transitionrun: Rl("Transition", "TransitionRun"),
    transitionstart: Rl("Transition", "TransitionStart"),
    transitioncancel: Rl("Transition", "TransitionCancel"),
    transitionend: Rl("Transition", "TransitionEnd")
  }, Mi = {}, Ts = {};
  Be && (Ts = document.createElement("div").style, "AnimationEvent" in window || (delete aa.animationend.animation, delete aa.animationiteration.animation, delete aa.animationstart.animation), "TransitionEvent" in window || delete aa.transitionend.transition);
  function Cl(t) {
    if (Mi[t]) return Mi[t];
    if (!aa[t]) return t;
    var e = aa[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Ts)
        return Mi[t] = e[l];
    return t;
  }
  var zs = Cl("animationend"), _s = Cl("animationiteration"), As = Cl("animationstart"), gm = Cl("transitionrun"), vm = Cl("transitionstart"), pm = Cl("transitioncancel"), Ms = Cl("transitionend"), Os = /* @__PURE__ */ new Map(), Oi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Oi.push("scrollEnd");
  function _e(t, e) {
    Os.set(t, e), Dl(e, [t]);
  }
  var Vn = typeof reportError == "function" ? reportError : function(t) {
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
  }, ye = [], na = 0, Di = 0;
  function Zn() {
    for (var t = na, e = Di = na = 0; e < t; ) {
      var l = ye[e];
      ye[e++] = null;
      var a = ye[e];
      ye[e++] = null;
      var n = ye[e];
      ye[e++] = null;
      var u = ye[e];
      if (ye[e++] = null, a !== null && n !== null) {
        var c = a.pending;
        c === null ? n.next = n : (n.next = c.next, c.next = n), a.pending = n;
      }
      u !== 0 && Ds(l, n, u);
    }
  }
  function Kn(t, e, l, a) {
    ye[na++] = t, ye[na++] = e, ye[na++] = l, ye[na++] = a, Di |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Ui(t, e, l, a) {
    return Kn(t, e, l, a), Jn(t);
  }
  function Hl(t, e) {
    return Kn(t, null, null, e), Jn(t);
  }
  function Ds(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - ne(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function Jn(t) {
    if (50 < yn)
      throw yn = 0, Yc = null, Error(s(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var ua = {};
  function Sm(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ie(t, e, l, a) {
    return new Sm(t, e, l, a);
  }
  function Ri(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function je(t, e) {
    var l = t.alternate;
    return l === null ? (l = ie(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 65011712, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function Us(t, e) {
    t.flags &= 65011714;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function $n(t, e, l, a, n, u) {
    var c = 0;
    if (a = t, typeof t == "function") Ri(t) && (c = 1);
    else if (typeof t == "string")
      c = _y(
        t,
        l,
        G.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (t) {
        case Oe:
          return t = ie(31, l, e, n), t.elementType = Oe, t.lanes = u, t;
        case K:
          return xl(l.children, n, u, e);
        case w:
          c = 8, n |= 24;
          break;
        case ct:
          return t = ie(12, l, e, n | 2), t.elementType = ct, t.lanes = u, t;
        case Xt:
          return t = ie(13, l, e, n), t.elementType = Xt, t.lanes = u, t;
        case Ht:
          return t = ie(19, l, e, n), t.elementType = Ht, t.lanes = u, t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case V:
                c = 10;
                break t;
              case ft:
                c = 9;
                break t;
              case Ot:
                c = 11;
                break t;
              case lt:
                c = 14;
                break t;
              case Kt:
                c = 16, a = null;
                break t;
            }
          c = 29, l = Error(
            s(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = ie(c, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function xl(t, e, l, a) {
    return t = ie(7, t, a, e), t.lanes = l, t;
  }
  function Ci(t, e, l) {
    return t = ie(6, t, null, e), t.lanes = l, t;
  }
  function Rs(t) {
    var e = ie(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Hi(t, e, l) {
    return e = ie(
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
  var Cs = /* @__PURE__ */ new WeakMap();
  function ge(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Cs.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Rf(e)
      }, Cs.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Rf(e)
    };
  }
  var ia = [], ca = 0, kn = null, Ja = 0, ve = [], pe = 0, el = null, Ue = 1, Re = "";
  function Ye(t, e) {
    ia[ca++] = Ja, ia[ca++] = kn, kn = t, Ja = e;
  }
  function Hs(t, e, l) {
    ve[pe++] = Ue, ve[pe++] = Re, ve[pe++] = el, el = t;
    var a = Ue;
    t = Re;
    var n = 32 - ne(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - ne(e) + n;
    if (30 < u) {
      var c = n - n % 5;
      u = (a & (1 << c) - 1).toString(32), a >>= c, n -= c, Ue = 1 << 32 - ne(e) + n | l << n | a, Re = u + t;
    } else
      Ue = 1 << u | l << n | a, Re = t;
  }
  function xi(t) {
    t.return !== null && (Ye(t, 1), Hs(t, 1, 0));
  }
  function Ni(t) {
    for (; t === kn; )
      kn = ia[--ca], ia[ca] = null, Ja = ia[--ca], ia[ca] = null;
    for (; t === el; )
      el = ve[--pe], ve[pe] = null, Re = ve[--pe], ve[pe] = null, Ue = ve[--pe], ve[pe] = null;
  }
  function xs(t, e) {
    ve[pe++] = Ue, ve[pe++] = Re, ve[pe++] = el, Ue = e.id, Re = e.overflow, el = t;
  }
  var jt = null, St = null, at = !1, ll = null, Se = !1, qi = Error(s(519));
  function al(t) {
    var e = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw $a(ge(e, t)), qi;
  }
  function Ns(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[Bt] = t, e[$t] = a, l) {
      case "dialog":
        P("cancel", e), P("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        P("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < vn.length; l++)
          P(vn[l], e);
        break;
      case "source":
        P("error", e);
        break;
      case "img":
      case "image":
      case "link":
        P("error", e), P("load", e);
        break;
      case "details":
        P("toggle", e);
        break;
      case "input":
        P("invalid", e), Jf(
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
        P("invalid", e);
        break;
      case "textarea":
        P("invalid", e), kf(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || Ir(e.textContent, l) ? (a.popover != null && (P("beforetoggle", e), P("toggle", e)), a.onScroll != null && P("scroll", e), a.onScrollEnd != null && P("scrollend", e), a.onClick != null && (e.onclick = qe), e = !0) : e = !1, e || al(t, !0);
  }
  function qs(t) {
    for (jt = t.return; jt; )
      switch (jt.tag) {
        case 5:
        case 31:
        case 13:
          Se = !1;
          return;
        case 27:
        case 3:
          Se = !0;
          return;
        default:
          jt = jt.return;
      }
  }
  function fa(t) {
    if (t !== jt) return !1;
    if (!at) return qs(t), at = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Pc(t.type, t.memoizedProps)), l = !l), l && St && al(t), qs(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(317));
      St = cd(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(317));
      St = cd(t);
    } else
      e === 27 ? (e = St, vl(t.type) ? (t = nf, nf = null, St = t) : St = e) : St = jt ? Ee(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Nl() {
    St = jt = null, at = !1;
  }
  function Bi() {
    var t = ll;
    return t !== null && (Pt === null ? Pt = t : Pt.push.apply(
      Pt,
      t
    ), ll = null), t;
  }
  function $a(t) {
    ll === null ? ll = [t] : ll.push(t);
  }
  var ji = g(null), ql = null, Ge = null;
  function nl(t, e, l) {
    q(ji, e._currentValue), e._currentValue = l;
  }
  function Le(t) {
    t._currentValue = ji.current, R(ji);
  }
  function Yi(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Gi(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var c = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var o = u;
          u = n;
          for (var h = 0; h < e.length; h++)
            if (o.context === e[h]) {
              u.lanes |= l, o = u.alternate, o !== null && (o.lanes |= l), Yi(
                u.return,
                l,
                t
              ), a || (c = null);
              break t;
            }
          u = o.next;
        }
      } else if (n.tag === 18) {
        if (c = n.return, c === null) throw Error(s(341));
        c.lanes |= l, u = c.alternate, u !== null && (u.lanes |= l), Yi(c, l, t), c = null;
      } else c = n.child;
      if (c !== null) c.return = n;
      else
        for (c = n; c !== null; ) {
          if (c === t) {
            c = null;
            break;
          }
          if (n = c.sibling, n !== null) {
            n.return = c.return, c = n;
            break;
          }
          c = c.return;
        }
      n = c;
    }
  }
  function sa(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var c = n.alternate;
        if (c === null) throw Error(s(387));
        if (c = c.memoizedProps, c !== null) {
          var o = n.type;
          ue(n.pendingProps.value, c.value) || (t !== null ? t.push(o) : t = [o]);
        }
      } else if (n === ot.current) {
        if (c = n.alternate, c === null) throw Error(s(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(Tn) : t = [Tn]);
      }
      n = n.return;
    }
    t !== null && Gi(
      e,
      t,
      l,
      a
    ), e.flags |= 262144;
  }
  function Wn(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!ue(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Bl(t) {
    ql = t, Ge = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Yt(t) {
    return Bs(ql, t);
  }
  function Fn(t, e) {
    return ql === null && Bl(t), Bs(t, e);
  }
  function Bs(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Ge === null) {
      if (t === null) throw Error(s(308));
      Ge = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Ge = Ge.next = e;
    return l;
  }
  var bm = typeof AbortController < "u" ? AbortController : function() {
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
  }, Em = i.unstable_scheduleCallback, Tm = i.unstable_NormalPriority, Dt = {
    $$typeof: V,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Li() {
    return {
      controller: new bm(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function ka(t) {
    t.refCount--, t.refCount === 0 && Em(Tm, function() {
      t.controller.abort();
    });
  }
  var Wa = null, Xi = 0, oa = 0, ra = null;
  function zm(t, e) {
    if (Wa === null) {
      var l = Wa = [];
      Xi = 0, oa = Vc(), ra = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Xi++, e.then(js, js), e;
  }
  function js() {
    if (--Xi === 0 && Wa !== null) {
      ra !== null && (ra.status = "fulfilled");
      var t = Wa;
      Wa = null, oa = 0, ra = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function _m(t, e) {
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
  var Ys = O.S;
  O.S = function(t, e) {
    Tr = le(), typeof e == "object" && e !== null && typeof e.then == "function" && zm(t, e), Ys !== null && Ys(t, e);
  };
  var jl = g(null);
  function wi() {
    var t = jl.current;
    return t !== null ? t : pt.pooledCache;
  }
  function In(t, e) {
    e === null ? q(jl, jl.current) : q(jl, e.pool);
  }
  function Gs() {
    var t = wi();
    return t === null ? null : { parent: Dt._currentValue, pool: t };
  }
  var da = Error(s(460)), Qi = Error(s(474)), Pn = Error(s(542)), tu = { then: function() {
  } };
  function Ls(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Xs(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(qe, qe), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Qs(t), t;
      default:
        if (typeof e.status == "string") e.then(qe, qe);
        else {
          if (t = pt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(s(482));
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
            throw t = e.reason, Qs(t), t;
        }
        throw Gl = e, da;
    }
  }
  function Yl(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Gl = l, da) : l;
    }
  }
  var Gl = null;
  function ws() {
    if (Gl === null) throw Error(s(459));
    var t = Gl;
    return Gl = null, t;
  }
  function Qs(t) {
    if (t === da || t === Pn)
      throw Error(s(483));
  }
  var ha = null, Fa = 0;
  function eu(t) {
    var e = Fa;
    return Fa += 1, ha === null && (ha = []), Xs(ha, t, e);
  }
  function Ia(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function lu(t, e) {
    throw e.$$typeof === B ? Error(s(525)) : (t = Object.prototype.toString.call(e), Error(
      s(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Vs(t) {
    function e(p, y) {
      if (t) {
        var T = p.deletions;
        T === null ? (p.deletions = [y], p.flags |= 16) : T.push(y);
      }
    }
    function l(p, y) {
      if (!t) return null;
      for (; y !== null; )
        e(p, y), y = y.sibling;
      return null;
    }
    function a(p) {
      for (var y = /* @__PURE__ */ new Map(); p !== null; )
        p.key !== null ? y.set(p.key, p) : y.set(p.index, p), p = p.sibling;
      return y;
    }
    function n(p, y) {
      return p = je(p, y), p.index = 0, p.sibling = null, p;
    }
    function u(p, y, T) {
      return p.index = T, t ? (T = p.alternate, T !== null ? (T = T.index, T < y ? (p.flags |= 67108866, y) : T) : (p.flags |= 67108866, y)) : (p.flags |= 1048576, y);
    }
    function c(p) {
      return t && p.alternate === null && (p.flags |= 67108866), p;
    }
    function o(p, y, T, D) {
      return y === null || y.tag !== 6 ? (y = Ci(T, p.mode, D), y.return = p, y) : (y = n(y, T), y.return = p, y);
    }
    function h(p, y, T, D) {
      var X = T.type;
      return X === K ? M(
        p,
        y,
        T.props.children,
        D,
        T.key
      ) : y !== null && (y.elementType === X || typeof X == "object" && X !== null && X.$$typeof === Kt && Yl(X) === y.type) ? (y = n(y, T.props), Ia(y, T), y.return = p, y) : (y = $n(
        T.type,
        T.key,
        T.props,
        null,
        p.mode,
        D
      ), Ia(y, T), y.return = p, y);
    }
    function z(p, y, T, D) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== T.containerInfo || y.stateNode.implementation !== T.implementation ? (y = Hi(T, p.mode, D), y.return = p, y) : (y = n(y, T.children || []), y.return = p, y);
    }
    function M(p, y, T, D, X) {
      return y === null || y.tag !== 7 ? (y = xl(
        T,
        p.mode,
        D,
        X
      ), y.return = p, y) : (y = n(y, T), y.return = p, y);
    }
    function U(p, y, T) {
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return y = Ci(
          "" + y,
          p.mode,
          T
        ), y.return = p, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case x:
            return T = $n(
              y.type,
              y.key,
              y.props,
              null,
              p.mode,
              T
            ), Ia(T, y), T.return = p, T;
          case Y:
            return y = Hi(
              y,
              p.mode,
              T
            ), y.return = p, y;
          case Kt:
            return y = Yl(y), U(p, y, T);
        }
        if (ze(y) || Jt(y))
          return y = xl(
            y,
            p.mode,
            T,
            null
          ), y.return = p, y;
        if (typeof y.then == "function")
          return U(p, eu(y), T);
        if (y.$$typeof === V)
          return U(
            p,
            Fn(p, y),
            T
          );
        lu(p, y);
      }
      return null;
    }
    function _(p, y, T, D) {
      var X = y !== null ? y.key : null;
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return X !== null ? null : o(p, y, "" + T, D);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case x:
            return T.key === X ? h(p, y, T, D) : null;
          case Y:
            return T.key === X ? z(p, y, T, D) : null;
          case Kt:
            return T = Yl(T), _(p, y, T, D);
        }
        if (ze(T) || Jt(T))
          return X !== null ? null : M(p, y, T, D, null);
        if (typeof T.then == "function")
          return _(
            p,
            y,
            eu(T),
            D
          );
        if (T.$$typeof === V)
          return _(
            p,
            y,
            Fn(p, T),
            D
          );
        lu(p, T);
      }
      return null;
    }
    function A(p, y, T, D, X) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return p = p.get(T) || null, o(y, p, "" + D, X);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case x:
            return p = p.get(
              D.key === null ? T : D.key
            ) || null, h(y, p, D, X);
          case Y:
            return p = p.get(
              D.key === null ? T : D.key
            ) || null, z(y, p, D, X);
          case Kt:
            return D = Yl(D), A(
              p,
              y,
              T,
              D,
              X
            );
        }
        if (ze(D) || Jt(D))
          return p = p.get(T) || null, M(y, p, D, X, null);
        if (typeof D.then == "function")
          return A(
            p,
            y,
            T,
            eu(D),
            X
          );
        if (D.$$typeof === V)
          return A(
            p,
            y,
            T,
            Fn(y, D),
            X
          );
        lu(y, D);
      }
      return null;
    }
    function j(p, y, T, D) {
      for (var X = null, nt = null, L = y, W = y = 0, et = null; L !== null && W < T.length; W++) {
        L.index > W ? (et = L, L = null) : et = L.sibling;
        var ut = _(
          p,
          L,
          T[W],
          D
        );
        if (ut === null) {
          L === null && (L = et);
          break;
        }
        t && L && ut.alternate === null && e(p, L), y = u(ut, y, W), nt === null ? X = ut : nt.sibling = ut, nt = ut, L = et;
      }
      if (W === T.length)
        return l(p, L), at && Ye(p, W), X;
      if (L === null) {
        for (; W < T.length; W++)
          L = U(p, T[W], D), L !== null && (y = u(
            L,
            y,
            W
          ), nt === null ? X = L : nt.sibling = L, nt = L);
        return at && Ye(p, W), X;
      }
      for (L = a(L); W < T.length; W++)
        et = A(
          L,
          p,
          W,
          T[W],
          D
        ), et !== null && (t && et.alternate !== null && L.delete(
          et.key === null ? W : et.key
        ), y = u(
          et,
          y,
          W
        ), nt === null ? X = et : nt.sibling = et, nt = et);
      return t && L.forEach(function(Tl) {
        return e(p, Tl);
      }), at && Ye(p, W), X;
    }
    function Q(p, y, T, D) {
      if (T == null) throw Error(s(151));
      for (var X = null, nt = null, L = y, W = y = 0, et = null, ut = T.next(); L !== null && !ut.done; W++, ut = T.next()) {
        L.index > W ? (et = L, L = null) : et = L.sibling;
        var Tl = _(p, L, ut.value, D);
        if (Tl === null) {
          L === null && (L = et);
          break;
        }
        t && L && Tl.alternate === null && e(p, L), y = u(Tl, y, W), nt === null ? X = Tl : nt.sibling = Tl, nt = Tl, L = et;
      }
      if (ut.done)
        return l(p, L), at && Ye(p, W), X;
      if (L === null) {
        for (; !ut.done; W++, ut = T.next())
          ut = U(p, ut.value, D), ut !== null && (y = u(ut, y, W), nt === null ? X = ut : nt.sibling = ut, nt = ut);
        return at && Ye(p, W), X;
      }
      for (L = a(L); !ut.done; W++, ut = T.next())
        ut = A(L, p, W, ut.value, D), ut !== null && (t && ut.alternate !== null && L.delete(ut.key === null ? W : ut.key), y = u(ut, y, W), nt === null ? X = ut : nt.sibling = ut, nt = ut);
      return t && L.forEach(function(qy) {
        return e(p, qy);
      }), at && Ye(p, W), X;
    }
    function gt(p, y, T, D) {
      if (typeof T == "object" && T !== null && T.type === K && T.key === null && (T = T.props.children), typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case x:
            t: {
              for (var X = T.key; y !== null; ) {
                if (y.key === X) {
                  if (X = T.type, X === K) {
                    if (y.tag === 7) {
                      l(
                        p,
                        y.sibling
                      ), D = n(
                        y,
                        T.props.children
                      ), D.return = p, p = D;
                      break t;
                    }
                  } else if (y.elementType === X || typeof X == "object" && X !== null && X.$$typeof === Kt && Yl(X) === y.type) {
                    l(
                      p,
                      y.sibling
                    ), D = n(y, T.props), Ia(D, T), D.return = p, p = D;
                    break t;
                  }
                  l(p, y);
                  break;
                } else e(p, y);
                y = y.sibling;
              }
              T.type === K ? (D = xl(
                T.props.children,
                p.mode,
                D,
                T.key
              ), D.return = p, p = D) : (D = $n(
                T.type,
                T.key,
                T.props,
                null,
                p.mode,
                D
              ), Ia(D, T), D.return = p, p = D);
            }
            return c(p);
          case Y:
            t: {
              for (X = T.key; y !== null; ) {
                if (y.key === X)
                  if (y.tag === 4 && y.stateNode.containerInfo === T.containerInfo && y.stateNode.implementation === T.implementation) {
                    l(
                      p,
                      y.sibling
                    ), D = n(y, T.children || []), D.return = p, p = D;
                    break t;
                  } else {
                    l(p, y);
                    break;
                  }
                else e(p, y);
                y = y.sibling;
              }
              D = Hi(T, p.mode, D), D.return = p, p = D;
            }
            return c(p);
          case Kt:
            return T = Yl(T), gt(
              p,
              y,
              T,
              D
            );
        }
        if (ze(T))
          return j(
            p,
            y,
            T,
            D
          );
        if (Jt(T)) {
          if (X = Jt(T), typeof X != "function") throw Error(s(150));
          return T = X.call(T), Q(
            p,
            y,
            T,
            D
          );
        }
        if (typeof T.then == "function")
          return gt(
            p,
            y,
            eu(T),
            D
          );
        if (T.$$typeof === V)
          return gt(
            p,
            y,
            Fn(p, T),
            D
          );
        lu(p, T);
      }
      return typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint" ? (T = "" + T, y !== null && y.tag === 6 ? (l(p, y.sibling), D = n(y, T), D.return = p, p = D) : (l(p, y), D = Ci(T, p.mode, D), D.return = p, p = D), c(p)) : l(p, y);
    }
    return function(p, y, T, D) {
      try {
        Fa = 0;
        var X = gt(
          p,
          y,
          T,
          D
        );
        return ha = null, X;
      } catch (L) {
        if (L === da || L === Pn) throw L;
        var nt = ie(29, L, null, p.mode);
        return nt.lanes = D, nt.return = p, nt;
      } finally {
      }
    };
  }
  var Ll = Vs(!0), Zs = Vs(!1), ul = !1;
  function Vi(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Zi(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function il(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function cl(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (st & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Jn(t), Ds(t, null, l), e;
    }
    return Kn(t, a, e, l), Jn(t);
  }
  function Pa(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, Bf(t, l);
    }
  }
  function Ki(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var c = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = c : u = u.next = c, l = l.next;
        } while (l !== null);
        u === null ? n = u = e : u = u.next = e;
      } else n = u = e;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var Ji = !1;
  function tn() {
    if (Ji) {
      var t = ra;
      if (t !== null) throw t;
    }
  }
  function en(t, e, l, a) {
    Ji = !1;
    var n = t.updateQueue;
    ul = !1;
    var u = n.firstBaseUpdate, c = n.lastBaseUpdate, o = n.shared.pending;
    if (o !== null) {
      n.shared.pending = null;
      var h = o, z = h.next;
      h.next = null, c === null ? u = z : c.next = z, c = h;
      var M = t.alternate;
      M !== null && (M = M.updateQueue, o = M.lastBaseUpdate, o !== c && (o === null ? M.firstBaseUpdate = z : o.next = z, M.lastBaseUpdate = h));
    }
    if (u !== null) {
      var U = n.baseState;
      c = 0, M = z = h = null, o = u;
      do {
        var _ = o.lane & -536870913, A = _ !== o.lane;
        if (A ? (tt & _) === _ : (a & _) === _) {
          _ !== 0 && _ === oa && (Ji = !0), M !== null && (M = M.next = {
            lane: 0,
            tag: o.tag,
            payload: o.payload,
            callback: null,
            next: null
          });
          t: {
            var j = t, Q = o;
            _ = e;
            var gt = l;
            switch (Q.tag) {
              case 1:
                if (j = Q.payload, typeof j == "function") {
                  U = j.call(gt, U, _);
                  break t;
                }
                U = j;
                break t;
              case 3:
                j.flags = j.flags & -65537 | 128;
              case 0:
                if (j = Q.payload, _ = typeof j == "function" ? j.call(gt, U, _) : j, _ == null) break t;
                U = H({}, U, _);
                break t;
              case 2:
                ul = !0;
            }
          }
          _ = o.callback, _ !== null && (t.flags |= 64, A && (t.flags |= 8192), A = n.callbacks, A === null ? n.callbacks = [_] : A.push(_));
        } else
          A = {
            lane: _,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null
          }, M === null ? (z = M = A, h = U) : M = M.next = A, c |= _;
        if (o = o.next, o === null) {
          if (o = n.shared.pending, o === null)
            break;
          A = o, o = A.next, A.next = null, n.lastBaseUpdate = A, n.shared.pending = null;
        }
      } while (!0);
      M === null && (h = U), n.baseState = h, n.firstBaseUpdate = z, n.lastBaseUpdate = M, u === null && (n.shared.lanes = 0), dl |= c, t.lanes = c, t.memoizedState = U;
    }
  }
  function Ks(t, e) {
    if (typeof t != "function")
      throw Error(s(191, t));
    t.call(e);
  }
  function Js(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        Ks(l[t], e);
  }
  var ma = g(null), au = g(0);
  function $s(t, e) {
    t = ke, q(au, t), q(ma, e), ke = t | e.baseLanes;
  }
  function $i() {
    q(au, ke), q(ma, ma.current);
  }
  function ki() {
    ke = au.current, R(ma), R(au);
  }
  var ce = g(null), be = null;
  function fl(t) {
    var e = t.alternate;
    q(At, At.current & 1), q(ce, t), be === null && (e === null || ma.current !== null || e.memoizedState !== null) && (be = t);
  }
  function Wi(t) {
    q(At, At.current), q(ce, t), be === null && (be = t);
  }
  function ks(t) {
    t.tag === 22 ? (q(At, At.current), q(ce, t), be === null && (be = t)) : sl();
  }
  function sl() {
    q(At, At.current), q(ce, ce.current);
  }
  function fe(t) {
    R(ce), be === t && (be = null), R(At);
  }
  var At = g(0);
  function nu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || lf(l) || af(l)))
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
  var Xe = 0, k = null, mt = null, Ut = null, uu = !1, ya = !1, Xl = !1, iu = 0, ln = 0, ga = null, Am = 0;
  function Tt() {
    throw Error(s(321));
  }
  function Fi(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!ue(t[l], e[l])) return !1;
    return !0;
  }
  function Ii(t, e, l, a, n, u) {
    return Xe = u, k = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, O.H = t === null || t.memoizedState === null ? xo : hc, Xl = !1, u = l(a, n), Xl = !1, ya && (u = Fs(
      e,
      l,
      a,
      n
    )), Ws(t), u;
  }
  function Ws(t) {
    O.H = un;
    var e = mt !== null && mt.next !== null;
    if (Xe = 0, Ut = mt = k = null, uu = !1, ln = 0, ga = null, e) throw Error(s(300));
    t === null || Rt || (t = t.dependencies, t !== null && Wn(t) && (Rt = !0));
  }
  function Fs(t, e, l, a) {
    k = t;
    var n = 0;
    do {
      if (ya && (ga = null), ln = 0, ya = !1, 25 <= n) throw Error(s(301));
      if (n += 1, Ut = mt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      O.H = No, u = e(l, a);
    } while (ya);
    return u;
  }
  function Mm() {
    var t = O.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? an(e) : e, t = t.useState()[0], (mt !== null ? mt.memoizedState : null) !== t && (k.flags |= 1024), e;
  }
  function Pi() {
    var t = iu !== 0;
    return iu = 0, t;
  }
  function tc(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function ec(t) {
    if (uu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      uu = !1;
    }
    Xe = 0, Ut = mt = k = null, ya = !1, ln = iu = 0, ga = null;
  }
  function Vt() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ut === null ? k.memoizedState = Ut = t : Ut = Ut.next = t, Ut;
  }
  function Mt() {
    if (mt === null) {
      var t = k.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = mt.next;
    var e = Ut === null ? k.memoizedState : Ut.next;
    if (e !== null)
      Ut = e, mt = t;
    else {
      if (t === null)
        throw k.alternate === null ? Error(s(467)) : Error(s(310));
      mt = t, t = {
        memoizedState: mt.memoizedState,
        baseState: mt.baseState,
        baseQueue: mt.baseQueue,
        queue: mt.queue,
        next: null
      }, Ut === null ? k.memoizedState = Ut = t : Ut = Ut.next = t;
    }
    return Ut;
  }
  function cu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function an(t) {
    var e = ln;
    return ln += 1, ga === null && (ga = []), t = Xs(ga, t, e), e = k, (Ut === null ? e.memoizedState : Ut.next) === null && (e = e.alternate, O.H = e === null || e.memoizedState === null ? xo : hc), t;
  }
  function fu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return an(t);
      if (t.$$typeof === V) return Yt(t);
    }
    throw Error(s(438, String(t)));
  }
  function lc(t) {
    var e = null, l = k.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = k.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = cu(), k.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = Zl;
    return e.index++, l;
  }
  function we(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function su(t) {
    var e = Mt();
    return ac(e, mt, t);
  }
  function ac(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(s(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var c = n.next;
        n.next = u.next, u.next = c;
      }
      e.baseQueue = n = u, a.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      e = n.next;
      var o = c = null, h = null, z = e, M = !1;
      do {
        var U = z.lane & -536870913;
        if (U !== z.lane ? (tt & U) === U : (Xe & U) === U) {
          var _ = z.revertLane;
          if (_ === 0)
            h !== null && (h = h.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }), U === oa && (M = !0);
          else if ((Xe & _) === _) {
            z = z.next, _ === oa && (M = !0);
            continue;
          } else
            U = {
              lane: 0,
              revertLane: z.revertLane,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }, h === null ? (o = h = U, c = u) : h = h.next = U, k.lanes |= _, dl |= _;
          U = z.action, Xl && l(u, U), u = z.hasEagerState ? z.eagerState : l(u, U);
        } else
          _ = {
            lane: U,
            revertLane: z.revertLane,
            gesture: z.gesture,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null
          }, h === null ? (o = h = _, c = u) : h = h.next = _, k.lanes |= U, dl |= U;
        z = z.next;
      } while (z !== null && z !== e);
      if (h === null ? c = u : h.next = o, !ue(u, t.memoizedState) && (Rt = !0, M && (l = ra, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = c, t.baseQueue = h, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function nc(t) {
    var e = Mt(), l = e.queue;
    if (l === null) throw Error(s(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var c = n = n.next;
      do
        u = t(u, c.action), c = c.next;
      while (c !== n);
      ue(u, e.memoizedState) || (Rt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function Is(t, e, l) {
    var a = k, n = Mt(), u = at;
    if (u) {
      if (l === void 0) throw Error(s(407));
      l = l();
    } else l = e();
    var c = !ue(
      (mt || n).memoizedState,
      l
    );
    if (c && (n.memoizedState = l, Rt = !0), n = n.queue, cc(eo.bind(null, a, n, t), [
      t
    ]), n.getSnapshot !== e || c || Ut !== null && Ut.memoizedState.tag & 1) {
      if (a.flags |= 2048, va(
        9,
        { destroy: void 0 },
        to.bind(
          null,
          a,
          n,
          l,
          e
        ),
        null
      ), pt === null) throw Error(s(349));
      u || (Xe & 127) !== 0 || Ps(a, e, l);
    }
    return l;
  }
  function Ps(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = k.updateQueue, e === null ? (e = cu(), k.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function to(t, e, l, a) {
    e.value = l, e.getSnapshot = a, lo(e) && ao(t);
  }
  function eo(t, e, l) {
    return l(function() {
      lo(e) && ao(t);
    });
  }
  function lo(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !ue(t, l);
    } catch {
      return !0;
    }
  }
  function ao(t) {
    var e = Hl(t, 2);
    e !== null && te(e, t, 2);
  }
  function uc(t) {
    var e = Vt();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), Xl) {
        Ie(!0);
        try {
          l();
        } finally {
          Ie(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: we,
      lastRenderedState: t
    }, e;
  }
  function no(t, e, l, a) {
    return t.baseState = l, ac(
      t,
      mt,
      typeof a == "function" ? a : we
    );
  }
  function Om(t, e, l, a, n) {
    if (du(t)) throw Error(s(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          u.listeners.push(c);
        }
      };
      O.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, uo(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function uo(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = O.T, c = {};
      O.T = c;
      try {
        var o = l(n, a), h = O.S;
        h !== null && h(c, o), io(t, e, o);
      } catch (z) {
        ic(t, e, z);
      } finally {
        u !== null && c.types !== null && (u.types = c.types), O.T = u;
      }
    } else
      try {
        u = l(n, a), io(t, e, u);
      } catch (z) {
        ic(t, e, z);
      }
  }
  function io(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        co(t, e, a);
      },
      function(a) {
        return ic(t, e, a);
      }
    ) : co(t, e, l);
  }
  function co(t, e, l) {
    e.status = "fulfilled", e.value = l, fo(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, uo(t, l)));
  }
  function ic(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, fo(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function fo(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function so(t, e) {
    return e;
  }
  function oo(t, e) {
    if (at) {
      var l = pt.formState;
      if (l !== null) {
        t: {
          var a = k;
          if (at) {
            if (St) {
              e: {
                for (var n = St, u = Se; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (n = Ee(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                St = Ee(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            al(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = Vt(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: so,
      lastRenderedState: e
    }, l.queue = a, l = Ro.bind(
      null,
      k,
      a
    ), a.dispatch = l, a = uc(!1), u = dc.bind(
      null,
      k,
      !1,
      a.queue
    ), a = Vt(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = Om.bind(
      null,
      k,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function ro(t) {
    var e = Mt();
    return ho(e, mt, t);
  }
  function ho(t, e, l) {
    if (e = ac(
      t,
      e,
      so
    )[0], t = su(we)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = an(e);
      } catch (c) {
        throw c === da ? Pn : c;
      }
    else a = e;
    e = Mt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (k.flags |= 2048, va(
      9,
      { destroy: void 0 },
      Dm.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function Dm(t, e) {
    t.action = e;
  }
  function mo(t) {
    var e = Mt(), l = mt;
    if (l !== null)
      return ho(e, l, t);
    Mt(), e = e.memoizedState, l = Mt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function va(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = k.updateQueue, e === null && (e = cu(), k.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function yo() {
    return Mt().memoizedState;
  }
  function ou(t, e, l, a) {
    var n = Vt();
    k.flags |= t, n.memoizedState = va(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function ru(t, e, l, a) {
    var n = Mt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    mt !== null && a !== null && Fi(a, mt.memoizedState.deps) ? n.memoizedState = va(e, u, l, a) : (k.flags |= t, n.memoizedState = va(
      1 | e,
      u,
      l,
      a
    ));
  }
  function go(t, e) {
    ou(8390656, 8, t, e);
  }
  function cc(t, e) {
    ru(2048, 8, t, e);
  }
  function Um(t) {
    k.flags |= 4;
    var e = k.updateQueue;
    if (e === null)
      e = cu(), k.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function vo(t) {
    var e = Mt().memoizedState;
    return Um({ ref: e, nextImpl: t }), function() {
      if ((st & 2) !== 0) throw Error(s(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function po(t, e) {
    return ru(4, 2, t, e);
  }
  function So(t, e) {
    return ru(4, 4, t, e);
  }
  function bo(t, e) {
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
  function Eo(t, e, l) {
    l = l != null ? l.concat([t]) : null, ru(4, 4, bo.bind(null, e, t), l);
  }
  function fc() {
  }
  function To(t, e) {
    var l = Mt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && Fi(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function zo(t, e) {
    var l = Mt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && Fi(e, a[1]))
      return a[0];
    if (a = t(), Xl) {
      Ie(!0);
      try {
        t();
      } finally {
        Ie(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function sc(t, e, l) {
    return l === void 0 || (Xe & 1073741824) !== 0 && (tt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = _r(), k.lanes |= t, dl |= t, l);
  }
  function _o(t, e, l, a) {
    return ue(l, e) ? l : ma.current !== null ? (t = sc(t, l, a), ue(t, e) || (Rt = !0), t) : (Xe & 42) === 0 || (Xe & 1073741824) !== 0 && (tt & 261930) === 0 ? (Rt = !0, t.memoizedState = l) : (t = _r(), k.lanes |= t, dl |= t, e);
  }
  function Ao(t, e, l, a, n) {
    var u = N.p;
    N.p = u !== 0 && 8 > u ? u : 8;
    var c = O.T, o = {};
    O.T = o, dc(t, !1, e, l);
    try {
      var h = n(), z = O.S;
      if (z !== null && z(o, h), h !== null && typeof h == "object" && typeof h.then == "function") {
        var M = _m(
          h,
          a
        );
        nn(
          t,
          e,
          M,
          re(t)
        );
      } else
        nn(
          t,
          e,
          a,
          re(t)
        );
    } catch (U) {
      nn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: U },
        re()
      );
    } finally {
      N.p = u, c !== null && o.types !== null && (c.types = o.types), O.T = c;
    }
  }
  function Rm() {
  }
  function oc(t, e, l, a) {
    if (t.tag !== 5) throw Error(s(476));
    var n = Mo(t).queue;
    Ao(
      t,
      n,
      e,
      Z,
      l === null ? Rm : function() {
        return Oo(t), l(a);
      }
    );
  }
  function Mo(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Z,
      baseState: Z,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: we,
        lastRenderedState: Z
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
        lastRenderedReducer: we,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Oo(t) {
    var e = Mo(t);
    e.next === null && (e = t.alternate.memoizedState), nn(
      t,
      e.next.queue,
      {},
      re()
    );
  }
  function rc() {
    return Yt(Tn);
  }
  function Do() {
    return Mt().memoizedState;
  }
  function Uo() {
    return Mt().memoizedState;
  }
  function Cm(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = re();
          t = il(l);
          var a = cl(e, t, l);
          a !== null && (te(a, e, l), Pa(a, e, l)), e = { cache: Li() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Hm(t, e, l) {
    var a = re();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, du(t) ? Co(e, l) : (l = Ui(t, e, l, a), l !== null && (te(l, t, a), Ho(l, e, a)));
  }
  function Ro(t, e, l) {
    var a = re();
    nn(t, e, l, a);
  }
  function nn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (du(t)) Co(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var c = e.lastRenderedState, o = u(c, l);
          if (n.hasEagerState = !0, n.eagerState = o, ue(o, c))
            return Kn(t, e, n, 0), pt === null && Zn(), !1;
        } catch {
        } finally {
        }
      if (l = Ui(t, e, n, a), l !== null)
        return te(l, t, a), Ho(l, e, a), !0;
    }
    return !1;
  }
  function dc(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: Vc(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, du(t)) {
      if (e) throw Error(s(479));
    } else
      e = Ui(
        t,
        l,
        a,
        2
      ), e !== null && te(e, t, 2);
  }
  function du(t) {
    var e = t.alternate;
    return t === k || e !== null && e === k;
  }
  function Co(t, e) {
    ya = uu = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function Ho(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, Bf(t, l);
    }
  }
  var un = {
    readContext: Yt,
    use: fu,
    useCallback: Tt,
    useContext: Tt,
    useEffect: Tt,
    useImperativeHandle: Tt,
    useLayoutEffect: Tt,
    useInsertionEffect: Tt,
    useMemo: Tt,
    useReducer: Tt,
    useRef: Tt,
    useState: Tt,
    useDebugValue: Tt,
    useDeferredValue: Tt,
    useTransition: Tt,
    useSyncExternalStore: Tt,
    useId: Tt,
    useHostTransitionStatus: Tt,
    useFormState: Tt,
    useActionState: Tt,
    useOptimistic: Tt,
    useMemoCache: Tt,
    useCacheRefresh: Tt
  };
  un.useEffectEvent = Tt;
  var xo = {
    readContext: Yt,
    use: fu,
    useCallback: function(t, e) {
      return Vt().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Yt,
    useEffect: go,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, ou(
        4194308,
        4,
        bo.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return ou(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      ou(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = Vt();
      e = e === void 0 ? null : e;
      var a = t();
      if (Xl) {
        Ie(!0);
        try {
          t();
        } finally {
          Ie(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = Vt();
      if (l !== void 0) {
        var n = l(e);
        if (Xl) {
          Ie(!0);
          try {
            l(e);
          } finally {
            Ie(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = Hm.bind(
        null,
        k,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = Vt();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = uc(t);
      var e = t.queue, l = Ro.bind(null, k, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: fc,
    useDeferredValue: function(t, e) {
      var l = Vt();
      return sc(l, t, e);
    },
    useTransition: function() {
      var t = uc(!1);
      return t = Ao.bind(
        null,
        k,
        t.queue,
        !0,
        !1
      ), Vt().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = k, n = Vt();
      if (at) {
        if (l === void 0)
          throw Error(s(407));
        l = l();
      } else {
        if (l = e(), pt === null)
          throw Error(s(349));
        (tt & 127) !== 0 || Ps(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, go(eo.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, va(
        9,
        { destroy: void 0 },
        to.bind(
          null,
          a,
          u,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = Vt(), e = pt.identifierPrefix;
      if (at) {
        var l = Re, a = Ue;
        l = (a & ~(1 << 32 - ne(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = iu++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Am++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: rc,
    useFormState: oo,
    useActionState: oo,
    useOptimistic: function(t) {
      var e = Vt();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = dc.bind(
        null,
        k,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: lc,
    useCacheRefresh: function() {
      return Vt().memoizedState = Cm.bind(
        null,
        k
      );
    },
    useEffectEvent: function(t) {
      var e = Vt(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((st & 2) !== 0)
          throw Error(s(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, hc = {
    readContext: Yt,
    use: fu,
    useCallback: To,
    useContext: Yt,
    useEffect: cc,
    useImperativeHandle: Eo,
    useInsertionEffect: po,
    useLayoutEffect: So,
    useMemo: zo,
    useReducer: su,
    useRef: yo,
    useState: function() {
      return su(we);
    },
    useDebugValue: fc,
    useDeferredValue: function(t, e) {
      var l = Mt();
      return _o(
        l,
        mt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = su(we)[0], e = Mt().memoizedState;
      return [
        typeof t == "boolean" ? t : an(t),
        e
      ];
    },
    useSyncExternalStore: Is,
    useId: Do,
    useHostTransitionStatus: rc,
    useFormState: ro,
    useActionState: ro,
    useOptimistic: function(t, e) {
      var l = Mt();
      return no(l, mt, t, e);
    },
    useMemoCache: lc,
    useCacheRefresh: Uo
  };
  hc.useEffectEvent = vo;
  var No = {
    readContext: Yt,
    use: fu,
    useCallback: To,
    useContext: Yt,
    useEffect: cc,
    useImperativeHandle: Eo,
    useInsertionEffect: po,
    useLayoutEffect: So,
    useMemo: zo,
    useReducer: nc,
    useRef: yo,
    useState: function() {
      return nc(we);
    },
    useDebugValue: fc,
    useDeferredValue: function(t, e) {
      var l = Mt();
      return mt === null ? sc(l, t, e) : _o(
        l,
        mt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = nc(we)[0], e = Mt().memoizedState;
      return [
        typeof t == "boolean" ? t : an(t),
        e
      ];
    },
    useSyncExternalStore: Is,
    useId: Do,
    useHostTransitionStatus: rc,
    useFormState: mo,
    useActionState: mo,
    useOptimistic: function(t, e) {
      var l = Mt();
      return mt !== null ? no(l, mt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: lc,
    useCacheRefresh: Uo
  };
  No.useEffectEvent = vo;
  function mc(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : H({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var yc = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = re(), n = il(a);
      n.payload = e, l != null && (n.callback = l), e = cl(t, n, a), e !== null && (te(e, t, a), Pa(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = re(), n = il(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = cl(t, n, a), e !== null && (te(e, t, a), Pa(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = re(), a = il(l);
      a.tag = 2, e != null && (a.callback = e), e = cl(t, a, l), e !== null && (te(e, t, l), Pa(e, t, l));
    }
  };
  function qo(t, e, l, a, n, u, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, c) : e.prototype && e.prototype.isPureReactComponent ? !Za(l, a) || !Za(n, u) : !0;
  }
  function Bo(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && yc.enqueueReplaceState(e, e.state, null);
  }
  function wl(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = H({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function jo(t) {
    Vn(t);
  }
  function Yo(t) {
    console.error(t);
  }
  function Go(t) {
    Vn(t);
  }
  function hu(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Lo(t, e, l) {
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
  function gc(t, e, l) {
    return l = il(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      hu(t, e);
    }, l;
  }
  function Xo(t) {
    return t = il(t), t.tag = 3, t;
  }
  function wo(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        Lo(e, l, a);
      };
    }
    var c = l.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      Lo(e, l, a), typeof n != "function" && (hl === null ? hl = /* @__PURE__ */ new Set([this]) : hl.add(this));
      var o = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: o !== null ? o : ""
      });
    });
  }
  function xm(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && sa(
        e,
        l,
        n,
        !0
      ), l = ce.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
            return be === null ? Au() : l.alternate === null && zt === 0 && (zt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === tu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), Xc(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === tu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), Xc(t, a, n)), !1;
        }
        throw Error(s(435, l.tag));
      }
      return Xc(t, a, n), Au(), !1;
    }
    if (at)
      return e = ce.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== qi && (t = Error(s(422), { cause: a }), $a(ge(t, l)))) : (a !== qi && (e = Error(s(423), {
        cause: a
      }), $a(
        ge(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = ge(a, l), n = gc(
        t.stateNode,
        a,
        n
      ), Ki(t, n), zt !== 4 && (zt = 2)), !1;
    var u = Error(s(520), { cause: a });
    if (u = ge(u, l), mn === null ? mn = [u] : mn.push(u), zt !== 4 && (zt = 2), e === null) return !0;
    a = ge(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = gc(l.stateNode, a, t), Ki(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (hl === null || !hl.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Xo(n), wo(
              n,
              t,
              l,
              a
            ), Ki(l, n), !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var vc = Error(s(461)), Rt = !1;
  function Gt(t, e, l, a) {
    e.child = t === null ? Zs(e, null, l, a) : Ll(
      e,
      t.child,
      l,
      a
    );
  }
  function Qo(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var c = {};
      for (var o in a)
        o !== "ref" && (c[o] = a[o]);
    } else c = a;
    return Bl(e), a = Ii(
      t,
      e,
      l,
      c,
      u,
      n
    ), o = Pi(), t !== null && !Rt ? (tc(t, e, n), Qe(t, e, n)) : (at && o && xi(e), e.flags |= 1, Gt(t, e, a, n), e.child);
  }
  function Vo(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Ri(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, Zo(
        t,
        e,
        u,
        a,
        n
      )) : (t = $n(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Ac(t, n)) {
      var c = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Za, l(c, a) && t.ref === e.ref)
        return Qe(t, e, n);
    }
    return e.flags |= 1, t = je(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Zo(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Za(u, a) && t.ref === e.ref)
        if (Rt = !1, e.pendingProps = a = u, Ac(t, n))
          (t.flags & 131072) !== 0 && (Rt = !0);
        else
          return e.lanes = t.lanes, Qe(t, e, n);
    }
    return pc(
      t,
      e,
      l,
      a,
      n
    );
  }
  function Ko(t, e, l, a) {
    var n = a.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, t !== null) {
          for (a = e.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, e.child = null;
        return Jo(
          t,
          e,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && In(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? $s(e, u) : $i(), ks(e);
      else
        return a = e.lanes = 536870912, Jo(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (In(e, u.cachePool), $s(e, u), sl(), e.memoizedState = null) : (t !== null && In(e, null), $i(), sl());
    return Gt(t, e, n, l), e.child;
  }
  function cn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Jo(t, e, l, a, n) {
    var u = wi();
    return u = u === null ? null : { parent: Dt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && In(e, null), $i(), ks(e), t !== null && sa(t, e, a, !0), e.childLanes = n, null;
  }
  function mu(t, e) {
    return e = gu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function $o(t, e, l) {
    return Ll(e, t.child, null, l), t = mu(e, e.pendingProps), t.flags |= 2, fe(e), e.memoizedState = null, t;
  }
  function Nm(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (at) {
        if (a.mode === "hidden")
          return t = mu(e, a), e.lanes = 536870912, cn(null, t);
        if (Wi(e), (t = St) ? (t = id(
          t,
          Se
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: el !== null ? { id: Ue, overflow: Re } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Rs(t), l.return = e, e.child = l, jt = e, St = null)) : t = null, t === null) throw al(e);
        return e.lanes = 536870912, null;
      }
      return mu(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var c = u.dehydrated;
      if (Wi(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = $o(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(s(558));
      else if (Rt || sa(t, e, l, !1), n = (l & t.childLanes) !== 0, Rt || n) {
        if (a = pt, a !== null && (c = jf(a, l), c !== 0 && c !== u.retryLane))
          throw u.retryLane = c, Hl(t, c), te(a, t, c), vc;
        Au(), e = $o(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, St = Ee(c.nextSibling), jt = e, at = !0, ll = null, Se = !1, t !== null && xs(e, t), e = mu(e, a), e.flags |= 4096;
      return e;
    }
    return t = je(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function yu(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(s(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function pc(t, e, l, a, n) {
    return Bl(e), l = Ii(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = Pi(), t !== null && !Rt ? (tc(t, e, n), Qe(t, e, n)) : (at && a && xi(e), e.flags |= 1, Gt(t, e, l, n), e.child);
  }
  function ko(t, e, l, a, n, u) {
    return Bl(e), e.updateQueue = null, l = Fs(
      e,
      a,
      l,
      n
    ), Ws(t), a = Pi(), t !== null && !Rt ? (tc(t, e, u), Qe(t, e, u)) : (at && a && xi(e), e.flags |= 1, Gt(t, e, l, u), e.child);
  }
  function Wo(t, e, l, a, n) {
    if (Bl(e), e.stateNode === null) {
      var u = ua, c = l.contextType;
      typeof c == "object" && c !== null && (u = Yt(c)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = yc, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, Vi(e), c = l.contextType, u.context = typeof c == "object" && c !== null ? Yt(c) : ua, u.state = e.memoizedState, c = l.getDerivedStateFromProps, typeof c == "function" && (mc(
        e,
        l,
        c,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (c = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), c !== u.state && yc.enqueueReplaceState(u, u.state, null), en(e, a, u, n), tn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var o = e.memoizedProps, h = wl(l, o);
      u.props = h;
      var z = u.context, M = l.contextType;
      c = ua, typeof M == "object" && M !== null && (c = Yt(M));
      var U = l.getDerivedStateFromProps;
      M = typeof U == "function" || typeof u.getSnapshotBeforeUpdate == "function", o = e.pendingProps !== o, M || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o || z !== c) && Bo(
        e,
        u,
        a,
        c
      ), ul = !1;
      var _ = e.memoizedState;
      u.state = _, en(e, a, u, n), tn(), z = e.memoizedState, o || _ !== z || ul ? (typeof U == "function" && (mc(
        e,
        l,
        U,
        a
      ), z = e.memoizedState), (h = ul || qo(
        e,
        l,
        h,
        a,
        _,
        z,
        c
      )) ? (M || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = z), u.props = a, u.state = z, u.context = c, a = h) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Zi(t, e), c = e.memoizedProps, M = wl(l, c), u.props = M, U = e.pendingProps, _ = u.context, z = l.contextType, h = ua, typeof z == "object" && z !== null && (h = Yt(z)), o = l.getDerivedStateFromProps, (z = typeof o == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c !== U || _ !== h) && Bo(
        e,
        u,
        a,
        h
      ), ul = !1, _ = e.memoizedState, u.state = _, en(e, a, u, n), tn();
      var A = e.memoizedState;
      c !== U || _ !== A || ul || t !== null && t.dependencies !== null && Wn(t.dependencies) ? (typeof o == "function" && (mc(
        e,
        l,
        o,
        a
      ), A = e.memoizedState), (M = ul || qo(
        e,
        l,
        M,
        a,
        _,
        A,
        h
      ) || t !== null && t.dependencies !== null && Wn(t.dependencies)) ? (z || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, A, h), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        A,
        h
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && _ === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && _ === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = A), u.props = a, u.state = A, u.context = h, a = M) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && _ === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && _ === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, yu(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = Ll(
      e,
      t.child,
      null,
      n
    ), e.child = Ll(
      e,
      null,
      l,
      n
    )) : Gt(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = Qe(
      t,
      e,
      n
    ), t;
  }
  function Fo(t, e, l, a) {
    return Nl(), e.flags |= 256, Gt(t, e, l, a), e.child;
  }
  var Sc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function bc(t) {
    return { baseLanes: t, cachePool: Gs() };
  }
  function Ec(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= oe), t;
  }
  function Io(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, c;
    if ((c = u) || (c = t !== null && t.memoizedState === null ? !1 : (At.current & 2) !== 0), c && (n = !0, e.flags &= -129), c = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (at) {
        if (n ? fl(e) : sl(), (t = St) ? (t = id(
          t,
          Se
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: el !== null ? { id: Ue, overflow: Re } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Rs(t), l.return = e, e.child = l, jt = e, St = null)) : t = null, t === null) throw al(e);
        return af(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      var o = a.children;
      return a = a.fallback, n ? (sl(), n = e.mode, o = gu(
        { mode: "hidden", children: o },
        n
      ), a = xl(
        a,
        n,
        l,
        null
      ), o.return = e, a.return = e, o.sibling = a, e.child = o, a = e.child, a.memoizedState = bc(l), a.childLanes = Ec(
        t,
        c,
        l
      ), e.memoizedState = Sc, cn(null, a)) : (fl(e), Tc(e, o));
    }
    var h = t.memoizedState;
    if (h !== null && (o = h.dehydrated, o !== null)) {
      if (u)
        e.flags & 256 ? (fl(e), e.flags &= -257, e = zc(
          t,
          e,
          l
        )) : e.memoizedState !== null ? (sl(), e.child = t.child, e.flags |= 128, e = null) : (sl(), o = a.fallback, n = e.mode, a = gu(
          { mode: "visible", children: a.children },
          n
        ), o = xl(
          o,
          n,
          l,
          null
        ), o.flags |= 2, a.return = e, o.return = e, a.sibling = o, e.child = a, Ll(
          e,
          t.child,
          null,
          l
        ), a = e.child, a.memoizedState = bc(l), a.childLanes = Ec(
          t,
          c,
          l
        ), e.memoizedState = Sc, e = cn(null, a));
      else if (fl(e), af(o)) {
        if (c = o.nextSibling && o.nextSibling.dataset, c) var z = c.dgst;
        c = z, a = Error(s(419)), a.stack = "", a.digest = c, $a({ value: a, source: null, stack: null }), e = zc(
          t,
          e,
          l
        );
      } else if (Rt || sa(t, e, l, !1), c = (l & t.childLanes) !== 0, Rt || c) {
        if (c = pt, c !== null && (a = jf(c, l), a !== 0 && a !== h.retryLane))
          throw h.retryLane = a, Hl(t, a), te(c, t, a), vc;
        lf(o) || Au(), e = zc(
          t,
          e,
          l
        );
      } else
        lf(o) ? (e.flags |= 192, e.child = t.child, e = null) : (t = h.treeContext, St = Ee(
          o.nextSibling
        ), jt = e, at = !0, ll = null, Se = !1, t !== null && xs(e, t), e = Tc(
          e,
          a.children
        ), e.flags |= 4096);
      return e;
    }
    return n ? (sl(), o = a.fallback, n = e.mode, h = t.child, z = h.sibling, a = je(h, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = h.subtreeFlags & 65011712, z !== null ? o = je(
      z,
      o
    ) : (o = xl(
      o,
      n,
      l,
      null
    ), o.flags |= 2), o.return = e, a.return = e, a.sibling = o, e.child = a, cn(null, a), a = e.child, o = t.child.memoizedState, o === null ? o = bc(l) : (n = o.cachePool, n !== null ? (h = Dt._currentValue, n = n.parent !== h ? { parent: h, pool: h } : n) : n = Gs(), o = {
      baseLanes: o.baseLanes | l,
      cachePool: n
    }), a.memoizedState = o, a.childLanes = Ec(
      t,
      c,
      l
    ), e.memoizedState = Sc, cn(t.child, a)) : (fl(e), l = t.child, t = l.sibling, l = je(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (c = e.deletions, c === null ? (e.deletions = [t], e.flags |= 16) : c.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Tc(t, e) {
    return e = gu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function gu(t, e) {
    return t = ie(22, t, null, e), t.lanes = 0, t;
  }
  function zc(t, e, l) {
    return Ll(e, t.child, null, l), t = Tc(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Po(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Yi(t.return, e, l);
  }
  function _c(t, e, l, a, n, u) {
    var c = t.memoizedState;
    c === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (c.isBackwards = e, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = l, c.tailMode = n, c.treeForkCount = u);
  }
  function tr(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var c = At.current, o = (c & 2) !== 0;
    if (o ? (c = c & 1 | 2, e.flags |= 128) : c &= 1, q(At, c), Gt(t, e, a, l), a = at ? Ja : 0, !o && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Po(t, l, e);
        else if (t.tag === 19)
          Po(t, l, e);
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
          t = l.alternate, t !== null && nu(t) === null && (n = l), l = l.sibling;
        l = n, l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), _c(
          e,
          !1,
          n,
          l,
          u,
          a
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && nu(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        _c(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        _c(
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
  function Qe(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), dl |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (sa(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(s(153));
    if (e.child !== null) {
      for (t = e.child, l = je(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = je(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Ac(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Wn(t)));
  }
  function qm(t, e, l) {
    switch (e.tag) {
      case 3:
        Qt(e, e.stateNode.containerInfo), nl(e, Dt, t.memoizedState.cache), Nl();
        break;
      case 27:
      case 5:
        Ha(e);
        break;
      case 4:
        Qt(e, e.stateNode.containerInfo);
        break;
      case 10:
        nl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Wi(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null)
          return a.dehydrated !== null ? (fl(e), e.flags |= 128, null) : (l & e.child.childLanes) !== 0 ? Io(t, e, l) : (fl(e), t = Qe(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        fl(e);
        break;
      case 19:
        var n = (t.flags & 128) !== 0;
        if (a = (l & e.childLanes) !== 0, a || (sa(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return tr(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), q(At, At.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Ko(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        nl(e, Dt, t.memoizedState.cache);
    }
    return Qe(t, e, l);
  }
  function er(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Rt = !0;
      else {
        if (!Ac(t, l) && (e.flags & 128) === 0)
          return Rt = !1, qm(
            t,
            e,
            l
          );
        Rt = (t.flags & 131072) !== 0;
      }
    else
      Rt = !1, at && (e.flags & 1048576) !== 0 && Hs(e, Ja, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = Yl(e.elementType), e.type = t, typeof t == "function")
            Ri(t) ? (a = wl(t, a), e.tag = 1, e = Wo(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = pc(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === Ot) {
                e.tag = 11, e = Qo(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === lt) {
                e.tag = 14, e = Vo(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              }
            }
            throw e = xe(t) || t, Error(s(306, e, ""));
          }
        }
        return e;
      case 0:
        return pc(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = wl(
          a,
          e.pendingProps
        ), Wo(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (Qt(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(s(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, Zi(t, e), en(e, a, null, l);
          var c = e.memoizedState;
          if (a = c.cache, nl(e, Dt, a), a !== u.cache && Gi(
            e,
            [Dt],
            l,
            !0
          ), tn(), a = c.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = Fo(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = ge(
                Error(s(424)),
                e
              ), $a(n), e = Fo(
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
              for (St = Ee(t.firstChild), jt = e, at = !0, ll = null, Se = !0, l = Zs(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 4096, l = l.sibling;
            }
          else {
            if (Nl(), a === n) {
              e = Qe(
                t,
                e,
                l
              );
              break t;
            }
            Gt(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return yu(t, e), t === null ? (l = dd(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : at || (l = e.type, t = e.pendingProps, a = Hu(
          F.current
        ).createElement(l), a[Bt] = e, a[$t] = t, Lt(a, l, t), Nt(a), e.stateNode = a) : e.memoizedState = dd(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Ha(e), t === null && at && (a = e.stateNode = sd(
          e.type,
          e.pendingProps,
          F.current
        ), jt = e, Se = !0, n = St, vl(e.type) ? (nf = n, St = Ee(a.firstChild)) : St = n), Gt(
          t,
          e,
          e.pendingProps.children,
          l
        ), yu(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && at && ((n = a = St) && (a = ry(
          a,
          e.type,
          e.pendingProps,
          Se
        ), a !== null ? (e.stateNode = a, jt = e, St = Ee(a.firstChild), Se = !1, n = !0) : n = !1), n || al(e)), Ha(e), n = e.type, u = e.pendingProps, c = t !== null ? t.memoizedProps : null, a = u.children, Pc(n, u) ? a = null : c !== null && Pc(n, c) && (e.flags |= 32), e.memoizedState !== null && (n = Ii(
          t,
          e,
          Mm,
          null,
          null,
          l
        ), Tn._currentValue = n), yu(t, e), Gt(t, e, a, l), e.child;
      case 6:
        return t === null && at && ((t = l = St) && (l = dy(
          l,
          e.pendingProps,
          Se
        ), l !== null ? (e.stateNode = l, jt = e, St = null, t = !0) : t = !1), t || al(e)), null;
      case 13:
        return Io(t, e, l);
      case 4:
        return Qt(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Ll(
          e,
          null,
          a,
          l
        ) : Gt(t, e, a, l), e.child;
      case 11:
        return Qo(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return Gt(
          t,
          e,
          e.pendingProps,
          l
        ), e.child;
      case 8:
        return Gt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return Gt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return a = e.pendingProps, nl(e, e.type, a.value), Gt(t, e, a.children, l), e.child;
      case 9:
        return n = e.type._context, a = e.pendingProps.children, Bl(e), n = Yt(n), a = a(n), e.flags |= 1, Gt(t, e, a, l), e.child;
      case 14:
        return Vo(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return Zo(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return tr(t, e, l);
      case 31:
        return Nm(t, e, l);
      case 22:
        return Ko(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return Bl(e), a = Yt(Dt), t === null ? (n = wi(), n === null && (n = pt, u = Li(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, Vi(e), nl(e, Dt, n)) : ((t.lanes & l) !== 0 && (Zi(t, e), en(e, null, null, l), tn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), nl(e, Dt, a)) : (a = u.cache, nl(e, Dt, a), a !== n.cache && Gi(
          e,
          [Dt],
          l,
          !0
        ))), Gt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(s(156, e.tag));
  }
  function Ve(t) {
    t.flags |= 4;
  }
  function Mc(t, e, l, a, n) {
    if ((e = (t.mode & 32) !== 0) && (e = !1), e) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Dr()) t.flags |= 8192;
        else
          throw Gl = tu, Qi;
    } else t.flags &= -16777217;
  }
  function lr(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !vd(e))
      if (Dr()) t.flags |= 8192;
      else
        throw Gl = tu, Qi;
  }
  function vu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Nf() : 536870912, t.lanes |= e, Ea |= e);
  }
  function fn(t, e) {
    if (!at)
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
  function bt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 65011712, a |= n.flags & 65011712, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function Bm(t, e, l) {
    var a = e.pendingProps;
    switch (Ni(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return bt(e), null;
      case 1:
        return bt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Le(Dt), _t(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (fa(e) ? Ve(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Bi())), bt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (Ve(e), u !== null ? (bt(e), lr(e, u)) : (bt(e), Mc(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (Ve(e), bt(e), lr(e, u)) : (bt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Ve(e), bt(e), Mc(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (Dn(e), l = F.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Ve(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(s(166));
            return bt(e), null;
          }
          t = G.current, fa(e) ? Ns(e) : (t = sd(n, a, l), e.stateNode = t, Ve(e));
        }
        return bt(e), null;
      case 5:
        if (Dn(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Ve(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(s(166));
            return bt(e), null;
          }
          if (u = G.current, fa(e))
            Ns(e);
          else {
            var c = Hu(
              F.current
            );
            switch (u) {
              case 1:
                u = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = c.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? c.createElement(n, { is: a.is }) : c.createElement(n);
                }
            }
            u[Bt] = e, u[$t] = a;
            t: for (c = e.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                u.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === e) break t;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === e)
                  break t;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            e.stateNode = u;
            t: switch (Lt(u, n, a), n) {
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
            a && Ve(e);
          }
        }
        return bt(e), Mc(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Ve(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(s(166));
          if (t = F.current, fa(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = jt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[Bt] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Ir(t.nodeValue, l)), t || al(e, !0);
          } else
            t = Hu(t).createTextNode(
              a
            ), t[Bt] = e, e.stateNode = t;
        }
        return bt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = fa(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(s(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(557));
              t[Bt] = e;
            } else
              Nl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            bt(e), t = !1;
          } else
            l = Bi(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (fe(e), e) : (fe(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(s(558));
        }
        return bt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = fa(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(s(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(s(317));
              n[Bt] = e;
            } else
              Nl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            bt(e), n = !1;
          } else
            n = Bi(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (fe(e), e) : (fe(e), null);
        }
        return fe(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), vu(e, e.updateQueue), bt(e), null);
      case 4:
        return _t(), t === null && $c(e.stateNode.containerInfo), bt(e), null;
      case 10:
        return Le(e.type), bt(e), null;
      case 19:
        if (R(At), a = e.memoizedState, a === null) return bt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) fn(a, !1);
          else {
            if (zt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = nu(t), u !== null) {
                  for (e.flags |= 128, fn(a, !1), t = u.updateQueue, e.updateQueue = t, vu(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    Us(l, t), l = l.sibling;
                  return q(
                    At,
                    At.current & 1 | 2
                  ), at && Ye(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && le() > Tu && (e.flags |= 128, n = !0, fn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = nu(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, vu(e, t), fn(a, !0), a.tail === null && a.tailMode === "hidden" && !u.alternate && !at)
                return bt(e), null;
            } else
              2 * le() - a.renderingStartTime > Tu && l !== 536870912 && (e.flags |= 128, n = !0, fn(a, !1), e.lanes = 4194304);
          a.isBackwards ? (u.sibling = e.child, e.child = u) : (t = a.last, t !== null ? t.sibling = u : e.child = u, a.last = u);
        }
        return a.tail !== null ? (t = a.tail, a.rendering = t, a.tail = t.sibling, a.renderingStartTime = le(), t.sibling = null, l = At.current, q(
          At,
          n ? l & 1 | 2 : l & 1
        ), at && Ye(e, a.treeForkCount), t) : (bt(e), null);
      case 22:
      case 23:
        return fe(e), ki(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (bt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : bt(e), l = e.updateQueue, l !== null && vu(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && R(jl), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Le(Dt), bt(e), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(s(156, e.tag));
  }
  function jm(t, e) {
    switch (Ni(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Le(Dt), _t(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Dn(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (fe(e), e.alternate === null)
            throw Error(s(340));
          Nl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (fe(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(s(340));
          Nl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return R(At), null;
      case 4:
        return _t(), null;
      case 10:
        return Le(e.type), null;
      case 22:
      case 23:
        return fe(e), ki(), t !== null && R(jl), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Le(Dt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ar(t, e) {
    switch (Ni(e), e.tag) {
      case 3:
        Le(Dt), _t();
        break;
      case 26:
      case 27:
      case 5:
        Dn(e);
        break;
      case 4:
        _t();
        break;
      case 31:
        e.memoizedState !== null && fe(e);
        break;
      case 13:
        fe(e);
        break;
      case 19:
        R(At);
        break;
      case 10:
        Le(e.type);
        break;
      case 22:
      case 23:
        fe(e), ki(), t !== null && R(jl);
        break;
      case 24:
        Le(Dt);
    }
  }
  function sn(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create, c = l.inst;
            a = u(), c.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (o) {
      dt(e, e.return, o);
    }
  }
  function ol(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var c = a.inst, o = c.destroy;
            if (o !== void 0) {
              c.destroy = void 0, n = e;
              var h = l, z = o;
              try {
                z();
              } catch (M) {
                dt(
                  n,
                  h,
                  M
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (M) {
      dt(e, e.return, M);
    }
  }
  function nr(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Js(e, l);
      } catch (a) {
        dt(t, t.return, a);
      }
    }
  }
  function ur(t, e, l) {
    l.props = wl(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      dt(t, e, a);
    }
  }
  function on(t, e) {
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
      dt(t, e, n);
    }
  }
  function Ce(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          dt(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          dt(t, e, n);
        }
      else l.current = null;
  }
  function ir(t) {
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
      dt(t, t.return, n);
    }
  }
  function Oc(t, e, l) {
    try {
      var a = t.stateNode;
      uy(a, t.type, l, e), a[$t] = e;
    } catch (n) {
      dt(t, t.return, n);
    }
  }
  function cr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && vl(t.type) || t.tag === 4;
  }
  function Dc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || cr(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && vl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Uc(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      t = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(t, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(t), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = qe));
    else if (a !== 4 && (a === 27 && vl(t.type) && (l = t.stateNode, e = null), t = t.child, t !== null))
      for (Uc(t, e, l), t = t.sibling; t !== null; )
        Uc(t, e, l), t = t.sibling;
  }
  function pu(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      t = t.stateNode, e ? l.insertBefore(t, e) : l.appendChild(t);
    else if (a !== 4 && (a === 27 && vl(t.type) && (l = t.stateNode), t = t.child, t !== null))
      for (pu(t, e, l), t = t.sibling; t !== null; )
        pu(t, e, l), t = t.sibling;
  }
  function fr(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      Lt(e, a, l), e[Bt] = t, e[$t] = l;
    } catch (u) {
      dt(t, t.return, u);
    }
  }
  var Ze = !1, Ct = !1, Rc = !1, sr = typeof WeakSet == "function" ? WeakSet : Set, qt = null;
  function Ym(t, e) {
    if (t = t.containerInfo, Fc = Gu, t = bs(t), zi(t)) {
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
            var n = a.anchorOffset, u = a.focusNode;
            a = a.focusOffset;
            try {
              l.nodeType, u.nodeType;
            } catch {
              l = null;
              break t;
            }
            var c = 0, o = -1, h = -1, z = 0, M = 0, U = t, _ = null;
            e: for (; ; ) {
              for (var A; U !== l || n !== 0 && U.nodeType !== 3 || (o = c + n), U !== u || a !== 0 && U.nodeType !== 3 || (h = c + a), U.nodeType === 3 && (c += U.nodeValue.length), (A = U.firstChild) !== null; )
                _ = U, U = A;
              for (; ; ) {
                if (U === t) break e;
                if (_ === l && ++z === n && (o = c), _ === u && ++M === a && (h = c), (A = U.nextSibling) !== null) break;
                U = _, _ = U.parentNode;
              }
              U = A;
            }
            l = o === -1 || h === -1 ? null : { start: o, end: h };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Ic = { focusedElem: t, selectionRange: l }, Gu = !1, qt = e; qt !== null; )
      if (e = qt, t = e.child, (e.subtreeFlags & 1028) !== 0 && t !== null)
        t.return = e, qt = t;
      else
        for (; qt !== null; ) {
          switch (e = qt, u = e.alternate, t = e.flags, e.tag) {
            case 0:
              if ((t & 4) !== 0 && (t = e.updateQueue, t = t !== null ? t.events : null, t !== null))
                for (l = 0; l < t.length; l++)
                  n = t[l], n.ref.impl = n.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && u !== null) {
                t = void 0, l = e, n = u.memoizedProps, u = u.memoizedState, a = l.stateNode;
                try {
                  var j = wl(
                    l.type,
                    n
                  );
                  t = a.getSnapshotBeforeUpdate(
                    j,
                    u
                  ), a.__reactInternalSnapshotBeforeUpdate = t;
                } catch (Q) {
                  dt(
                    l,
                    l.return,
                    Q
                  );
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (t = e.stateNode.containerInfo, l = t.nodeType, l === 9)
                  ef(t);
                else if (l === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      ef(t);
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
              if ((t & 1024) !== 0) throw Error(s(163));
          }
          if (t = e.sibling, t !== null) {
            t.return = e.return, qt = t;
            break;
          }
          qt = e.return;
        }
  }
  function or(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Je(t, l), a & 4 && sn(5, l);
        break;
      case 1:
        if (Je(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (c) {
              dt(l, l.return, c);
            }
          else {
            var n = wl(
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
            } catch (c) {
              dt(
                l,
                l.return,
                c
              );
            }
          }
        a & 64 && nr(l), a & 512 && on(l, l.return);
        break;
      case 3:
        if (Je(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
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
            Js(t, e);
          } catch (c) {
            dt(l, l.return, c);
          }
        }
        break;
      case 27:
        e === null && a & 4 && fr(l);
      case 26:
      case 5:
        Je(t, l), e === null && a & 4 && ir(l), a & 512 && on(l, l.return);
        break;
      case 12:
        Je(t, l);
        break;
      case 31:
        Je(t, l), a & 4 && hr(t, l);
        break;
      case 13:
        Je(t, l), a & 4 && mr(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Jm.bind(
          null,
          l
        ), hy(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || Ze, !a) {
          e = e !== null && e.memoizedState !== null || Ct, n = Ze;
          var u = Ct;
          Ze = a, (Ct = e) && !u ? $e(
            t,
            l,
            (l.subtreeFlags & 8772) !== 0
          ) : Je(t, l), Ze = n, Ct = u;
        }
        break;
      case 30:
        break;
      default:
        Je(t, l);
    }
  }
  function rr(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, rr(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && ii(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Et = null, Wt = !1;
  function Ke(t, e, l) {
    for (l = l.child; l !== null; )
      dr(t, e, l), l = l.sibling;
  }
  function dr(t, e, l) {
    if (ae && typeof ae.onCommitFiberUnmount == "function")
      try {
        ae.onCommitFiberUnmount(xa, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Ct || Ce(l, e), Ke(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Ct || Ce(l, e);
        var a = Et, n = Wt;
        vl(l.type) && (Et = l.stateNode, Wt = !1), Ke(
          t,
          e,
          l
        ), Sn(l.stateNode), Et = a, Wt = n;
        break;
      case 5:
        Ct || Ce(l, e);
      case 6:
        if (a = Et, n = Wt, Et = null, Ke(
          t,
          e,
          l
        ), Et = a, Wt = n, Et !== null)
          if (Wt)
            try {
              (Et.nodeType === 9 ? Et.body : Et.nodeName === "HTML" ? Et.ownerDocument.body : Et).removeChild(l.stateNode);
            } catch (u) {
              dt(
                l,
                e,
                u
              );
            }
          else
            try {
              Et.removeChild(l.stateNode);
            } catch (u) {
              dt(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Et !== null && (Wt ? (t = Et, nd(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), Ua(t)) : nd(Et, l.stateNode));
        break;
      case 4:
        a = Et, n = Wt, Et = l.stateNode.containerInfo, Wt = !0, Ke(
          t,
          e,
          l
        ), Et = a, Wt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ol(2, l, e), Ct || ol(4, l, e), Ke(
          t,
          e,
          l
        );
        break;
      case 1:
        Ct || (Ce(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && ur(
          l,
          e,
          a
        )), Ke(
          t,
          e,
          l
        );
        break;
      case 21:
        Ke(
          t,
          e,
          l
        );
        break;
      case 22:
        Ct = (a = Ct) || l.memoizedState !== null, Ke(
          t,
          e,
          l
        ), Ct = a;
        break;
      default:
        Ke(
          t,
          e,
          l
        );
    }
  }
  function hr(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Ua(t);
      } catch (l) {
        dt(e, e.return, l);
      }
    }
  }
  function mr(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Ua(t);
      } catch (l) {
        dt(e, e.return, l);
      }
  }
  function Gm(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new sr()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new sr()), e;
      default:
        throw Error(s(435, t.tag));
    }
  }
  function Su(t, e) {
    var l = Gm(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = $m.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function Ft(t, e) {
    var l = e.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a], u = t, c = e, o = c;
        t: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (vl(o.type)) {
                Et = o.stateNode, Wt = !1;
                break t;
              }
              break;
            case 5:
              Et = o.stateNode, Wt = !1;
              break t;
            case 3:
            case 4:
              Et = o.stateNode.containerInfo, Wt = !0;
              break t;
          }
          o = o.return;
        }
        if (Et === null) throw Error(s(160));
        dr(u, c, n), Et = null, Wt = !1, u = n.alternate, u !== null && (u.return = null), n.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        yr(e, t), e = e.sibling;
  }
  var Ae = null;
  function yr(t, e) {
    var l = t.alternate, a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Ft(e, t), It(t), a & 4 && (ol(3, t, t.return), sn(3, t), ol(5, t, t.return));
        break;
      case 1:
        Ft(e, t), It(t), a & 512 && (Ct || l === null || Ce(l, l.return)), a & 64 && Ze && (t = t.updateQueue, t !== null && (a = t.callbacks, a !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
        break;
      case 26:
        var n = Ae;
        if (Ft(e, t), It(t), a & 512 && (Ct || l === null || Ce(l, l.return)), a & 4) {
          var u = l !== null ? l.memoizedState : null;
          if (a = t.memoizedState, l === null)
            if (a === null)
              if (t.stateNode === null) {
                t: {
                  a = t.type, l = t.memoizedProps, n = n.ownerDocument || n;
                  e: switch (a) {
                    case "title":
                      u = n.getElementsByTagName("title")[0], (!u || u[Ba] || u[Bt] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = n.createElement(a), n.head.insertBefore(
                        u,
                        n.querySelector("head > title")
                      )), Lt(u, a, l), u[Bt] = t, Nt(u), a = u;
                      break t;
                    case "link":
                      var c = yd(
                        "link",
                        "href",
                        n
                      ).get(a + (l.href || ""));
                      if (c) {
                        for (var o = 0; o < c.length; o++)
                          if (u = c[o], u.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && u.getAttribute("rel") === (l.rel == null ? null : l.rel) && u.getAttribute("title") === (l.title == null ? null : l.title) && u.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                            c.splice(o, 1);
                            break e;
                          }
                      }
                      u = n.createElement(a), Lt(u, a, l), n.head.appendChild(u);
                      break;
                    case "meta":
                      if (c = yd(
                        "meta",
                        "content",
                        n
                      ).get(a + (l.content || ""))) {
                        for (o = 0; o < c.length; o++)
                          if (u = c[o], u.getAttribute("content") === (l.content == null ? null : "" + l.content) && u.getAttribute("name") === (l.name == null ? null : l.name) && u.getAttribute("property") === (l.property == null ? null : l.property) && u.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && u.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                            c.splice(o, 1);
                            break e;
                          }
                      }
                      u = n.createElement(a), Lt(u, a, l), n.head.appendChild(u);
                      break;
                    default:
                      throw Error(s(468, a));
                  }
                  u[Bt] = t, Nt(u), a = u;
                }
                t.stateNode = a;
              } else
                gd(
                  n,
                  t.type,
                  t.stateNode
                );
            else
              t.stateNode = md(
                n,
                a,
                t.memoizedProps
              );
          else
            u !== a ? (u === null ? l.stateNode !== null && (l = l.stateNode, l.parentNode.removeChild(l)) : u.count--, a === null ? gd(
              n,
              t.type,
              t.stateNode
            ) : md(
              n,
              a,
              t.memoizedProps
            )) : a === null && t.stateNode !== null && Oc(
              t,
              t.memoizedProps,
              l.memoizedProps
            );
        }
        break;
      case 27:
        Ft(e, t), It(t), a & 512 && (Ct || l === null || Ce(l, l.return)), l !== null && a & 4 && Oc(
          t,
          t.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (Ft(e, t), It(t), a & 512 && (Ct || l === null || Ce(l, l.return)), t.flags & 32) {
          n = t.stateNode;
          try {
            Il(n, "");
          } catch (j) {
            dt(t, t.return, j);
          }
        }
        a & 4 && t.stateNode != null && (n = t.memoizedProps, Oc(
          t,
          n,
          l !== null ? l.memoizedProps : n
        )), a & 1024 && (Rc = !0);
        break;
      case 6:
        if (Ft(e, t), It(t), a & 4) {
          if (t.stateNode === null)
            throw Error(s(162));
          a = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = a;
          } catch (j) {
            dt(t, t.return, j);
          }
        }
        break;
      case 3:
        if (qu = null, n = Ae, Ae = xu(e.containerInfo), Ft(e, t), Ae = n, It(t), a & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Ua(e.containerInfo);
          } catch (j) {
            dt(t, t.return, j);
          }
        Rc && (Rc = !1, gr(t));
        break;
      case 4:
        a = Ae, Ae = xu(
          t.stateNode.containerInfo
        ), Ft(e, t), It(t), Ae = a;
        break;
      case 12:
        Ft(e, t), It(t);
        break;
      case 31:
        Ft(e, t), It(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Su(t, a)));
        break;
      case 13:
        Ft(e, t), It(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Eu = le()), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Su(t, a)));
        break;
      case 22:
        n = t.memoizedState !== null;
        var h = l !== null && l.memoizedState !== null, z = Ze, M = Ct;
        if (Ze = z || n, Ct = M || h, Ft(e, t), Ct = M, Ze = z, It(t), a & 8192)
          t: for (e = t.stateNode, e._visibility = n ? e._visibility & -2 : e._visibility | 1, n && (l === null || h || Ze || Ct || Ql(t)), l = null, e = t; ; ) {
            if (e.tag === 5 || e.tag === 26) {
              if (l === null) {
                h = l = e;
                try {
                  if (u = h.stateNode, n)
                    c = u.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none";
                  else {
                    o = h.stateNode;
                    var U = h.memoizedProps.style, _ = U != null && U.hasOwnProperty("display") ? U.display : null;
                    o.style.display = _ == null || typeof _ == "boolean" ? "" : ("" + _).trim();
                  }
                } catch (j) {
                  dt(h, h.return, j);
                }
              }
            } else if (e.tag === 6) {
              if (l === null) {
                h = e;
                try {
                  h.stateNode.nodeValue = n ? "" : h.memoizedProps;
                } catch (j) {
                  dt(h, h.return, j);
                }
              }
            } else if (e.tag === 18) {
              if (l === null) {
                h = e;
                try {
                  var A = h.stateNode;
                  n ? ud(A, !0) : ud(h.stateNode, !1);
                } catch (j) {
                  dt(h, h.return, j);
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
        a & 4 && (a = t.updateQueue, a !== null && (l = a.retryQueue, l !== null && (a.retryQueue = null, Su(t, l))));
        break;
      case 19:
        Ft(e, t), It(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Su(t, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Ft(e, t), It(t);
    }
  }
  function It(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (cr(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        if (l == null) throw Error(s(160));
        switch (l.tag) {
          case 27:
            var n = l.stateNode, u = Dc(t);
            pu(t, u, n);
            break;
          case 5:
            var c = l.stateNode;
            l.flags & 32 && (Il(c, ""), l.flags &= -33);
            var o = Dc(t);
            pu(t, o, c);
            break;
          case 3:
          case 4:
            var h = l.stateNode.containerInfo, z = Dc(t);
            Uc(
              t,
              z,
              h
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (M) {
        dt(t, t.return, M);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function gr(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        gr(e), e.tag === 5 && e.flags & 1024 && e.stateNode.reset(), t = t.sibling;
      }
  }
  function Je(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        or(t, e.alternate, e), e = e.sibling;
  }
  function Ql(t) {
    for (t = t.child; t !== null; ) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ol(4, e, e.return), Ql(e);
          break;
        case 1:
          Ce(e, e.return);
          var l = e.stateNode;
          typeof l.componentWillUnmount == "function" && ur(
            e,
            e.return,
            l
          ), Ql(e);
          break;
        case 27:
          Sn(e.stateNode);
        case 26:
        case 5:
          Ce(e, e.return), Ql(e);
          break;
        case 22:
          e.memoizedState === null && Ql(e);
          break;
        case 30:
          Ql(e);
          break;
        default:
          Ql(e);
      }
      t = t.sibling;
    }
  }
  function $e(t, e, l) {
    for (l = l && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, c = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          $e(
            n,
            u,
            l
          ), sn(4, u);
          break;
        case 1:
          if ($e(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (z) {
              dt(a, a.return, z);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var o = a.stateNode;
            try {
              var h = n.shared.hiddenCallbacks;
              if (h !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < h.length; n++)
                  Ks(h[n], o);
            } catch (z) {
              dt(a, a.return, z);
            }
          }
          l && c & 64 && nr(u), on(u, u.return);
          break;
        case 27:
          fr(u);
        case 26:
        case 5:
          $e(
            n,
            u,
            l
          ), l && a === null && c & 4 && ir(u), on(u, u.return);
          break;
        case 12:
          $e(
            n,
            u,
            l
          );
          break;
        case 31:
          $e(
            n,
            u,
            l
          ), l && c & 4 && hr(n, u);
          break;
        case 13:
          $e(
            n,
            u,
            l
          ), l && c & 4 && mr(n, u);
          break;
        case 22:
          u.memoizedState === null && $e(
            n,
            u,
            l
          ), on(u, u.return);
          break;
        case 30:
          break;
        default:
          $e(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Cc(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && ka(l));
  }
  function Hc(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && ka(t));
  }
  function Me(t, e, l, a) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        vr(
          t,
          e,
          l,
          a
        ), e = e.sibling;
  }
  function vr(t, e, l, a) {
    var n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Me(
          t,
          e,
          l,
          a
        ), n & 2048 && sn(9, e);
        break;
      case 1:
        Me(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        Me(
          t,
          e,
          l,
          a
        ), n & 2048 && (t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && ka(t)));
        break;
      case 12:
        if (n & 2048) {
          Me(
            t,
            e,
            l,
            a
          ), t = e.stateNode;
          try {
            var u = e.memoizedProps, c = u.id, o = u.onPostCommit;
            typeof o == "function" && o(
              c,
              e.alternate === null ? "mount" : "update",
              t.passiveEffectDuration,
              -0
            );
          } catch (h) {
            dt(e, e.return, h);
          }
        } else
          Me(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        Me(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        Me(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        u = e.stateNode, c = e.alternate, e.memoizedState !== null ? u._visibility & 2 ? Me(
          t,
          e,
          l,
          a
        ) : rn(t, e) : u._visibility & 2 ? Me(
          t,
          e,
          l,
          a
        ) : (u._visibility |= 2, pa(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        )), n & 2048 && Cc(c, e);
        break;
      case 24:
        Me(
          t,
          e,
          l,
          a
        ), n & 2048 && Hc(e.alternate, e);
        break;
      default:
        Me(
          t,
          e,
          l,
          a
        );
    }
  }
  function pa(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, c = e, o = l, h = a, z = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          pa(
            u,
            c,
            o,
            h,
            n
          ), sn(8, c);
          break;
        case 23:
          break;
        case 22:
          var M = c.stateNode;
          c.memoizedState !== null ? M._visibility & 2 ? pa(
            u,
            c,
            o,
            h,
            n
          ) : rn(
            u,
            c
          ) : (M._visibility |= 2, pa(
            u,
            c,
            o,
            h,
            n
          )), n && z & 2048 && Cc(
            c.alternate,
            c
          );
          break;
        case 24:
          pa(
            u,
            c,
            o,
            h,
            n
          ), n && z & 2048 && Hc(c.alternate, c);
          break;
        default:
          pa(
            u,
            c,
            o,
            h,
            n
          );
      }
      e = e.sibling;
    }
  }
  function rn(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            rn(l, a), n & 2048 && Cc(
              a.alternate,
              a
            );
            break;
          case 24:
            rn(l, a), n & 2048 && Hc(a.alternate, a);
            break;
          default:
            rn(l, a);
        }
        e = e.sibling;
      }
  }
  var dn = 8192;
  function Sa(t, e, l) {
    if (t.subtreeFlags & dn)
      for (t = t.child; t !== null; )
        pr(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function pr(t, e, l) {
    switch (t.tag) {
      case 26:
        Sa(
          t,
          e,
          l
        ), t.flags & dn && t.memoizedState !== null && Ay(
          l,
          Ae,
          t.memoizedState,
          t.memoizedProps
        );
        break;
      case 5:
        Sa(
          t,
          e,
          l
        );
        break;
      case 3:
      case 4:
        var a = Ae;
        Ae = xu(t.stateNode.containerInfo), Sa(
          t,
          e,
          l
        ), Ae = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = dn, dn = 16777216, Sa(
          t,
          e,
          l
        ), dn = a) : Sa(
          t,
          e,
          l
        ));
        break;
      default:
        Sa(
          t,
          e,
          l
        );
    }
  }
  function Sr(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function hn(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          qt = a, Er(
            a,
            t
          );
        }
      Sr(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        br(t), t = t.sibling;
  }
  function br(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        hn(t), t.flags & 2048 && ol(9, t, t.return);
        break;
      case 3:
        hn(t);
        break;
      case 12:
        hn(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, bu(t)) : hn(t);
        break;
      default:
        hn(t);
    }
  }
  function bu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          qt = a, Er(
            a,
            t
          );
        }
      Sr(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          ol(8, e, e.return), bu(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, bu(e));
          break;
        default:
          bu(e);
      }
      t = t.sibling;
    }
  }
  function Er(t, e) {
    for (; qt !== null; ) {
      var l = qt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          ol(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          ka(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, qt = a;
      else
        t: for (l = t; qt !== null; ) {
          a = qt;
          var n = a.sibling, u = a.return;
          if (rr(a), a === l) {
            qt = null;
            break t;
          }
          if (n !== null) {
            n.return = u, qt = n;
            break t;
          }
          qt = u;
        }
    }
  }
  var Lm = {
    getCacheForType: function(t) {
      var e = Yt(Dt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return Yt(Dt).controller.signal;
    }
  }, Xm = typeof WeakMap == "function" ? WeakMap : Map, st = 0, pt = null, I = null, tt = 0, rt = 0, se = null, rl = !1, ba = !1, xc = !1, ke = 0, zt = 0, dl = 0, Vl = 0, Nc = 0, oe = 0, Ea = 0, mn = null, Pt = null, qc = !1, Eu = 0, Tr = 0, Tu = 1 / 0, zu = null, hl = null, xt = 0, ml = null, Ta = null, We = 0, Bc = 0, jc = null, zr = null, yn = 0, Yc = null;
  function re() {
    return (st & 2) !== 0 && tt !== 0 ? tt & -tt : O.T !== null ? Vc() : Yf();
  }
  function _r() {
    if (oe === 0)
      if ((tt & 536870912) === 0 || at) {
        var t = Cn;
        Cn <<= 1, (Cn & 3932160) === 0 && (Cn = 262144), oe = t;
      } else oe = 536870912;
    return t = ce.current, t !== null && (t.flags |= 32), oe;
  }
  function te(t, e, l) {
    (t === pt && (rt === 2 || rt === 9) || t.cancelPendingCommit !== null) && (za(t, 0), yl(
      t,
      tt,
      oe,
      !1
    )), qa(t, l), ((st & 2) === 0 || t !== pt) && (t === pt && ((st & 2) === 0 && (Vl |= l), zt === 4 && yl(
      t,
      tt,
      oe,
      !1
    )), He(t));
  }
  function Ar(t, e, l) {
    if ((st & 6) !== 0) throw Error(s(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Na(t, e), n = a ? Vm(t, e) : Lc(t, e, !0), u = a;
    do {
      if (n === 0) {
        ba && !a && yl(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !wm(l)) {
          n = Lc(t, e, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var c = 0;
          else
            c = t.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            e = c;
            t: {
              var o = t;
              n = mn;
              var h = o.current.memoizedState.isDehydrated;
              if (h && (za(o, c).flags |= 256), c = Lc(
                o,
                c,
                !1
              ), c !== 2) {
                if (xc && !h) {
                  o.errorRecoveryDisabledLanes |= u, Vl |= u, n = 4;
                  break t;
                }
                u = Pt, Pt = n, u !== null && (Pt === null ? Pt = u : Pt.push.apply(
                  Pt,
                  u
                ));
              }
              n = c;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          za(t, 0), yl(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              yl(
                a,
                e,
                oe,
                !rl
              );
              break t;
            case 2:
              Pt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((e & 62914560) === e && (n = Eu + 300 - le(), 10 < n)) {
            if (yl(
              a,
              e,
              oe,
              !rl
            ), xn(a, 0, !0) !== 0) break t;
            We = e, a.timeoutHandle = ld(
              Mr.bind(
                null,
                a,
                l,
                Pt,
                zu,
                qc,
                e,
                oe,
                Vl,
                Ea,
                rl,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          Mr(
            a,
            l,
            Pt,
            zu,
            qc,
            e,
            oe,
            Vl,
            Ea,
            rl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    He(t);
  }
  function Mr(t, e, l, a, n, u, c, o, h, z, M, U, _, A) {
    if (t.timeoutHandle = -1, U = e.subtreeFlags, U & 8192 || (U & 16785408) === 16785408) {
      U = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: qe
      }, pr(
        e,
        u,
        U
      );
      var j = (u & 62914560) === u ? Eu - le() : (u & 4194048) === u ? Tr - le() : 0;
      if (j = My(
        U,
        j
      ), j !== null) {
        We = u, t.cancelPendingCommit = j(
          Nr.bind(
            null,
            t,
            e,
            u,
            l,
            a,
            n,
            c,
            o,
            h,
            M,
            U,
            null,
            _,
            A
          )
        ), yl(t, u, c, !z);
        return;
      }
    }
    Nr(
      t,
      e,
      u,
      l,
      a,
      n,
      c,
      o,
      h
    );
  }
  function wm(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!ue(u(), n)) return !1;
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
  function yl(t, e, l, a) {
    e &= ~Nc, e &= ~Vl, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - ne(n), c = 1 << u;
      a[u] = -1, n &= ~c;
    }
    l !== 0 && qf(t, l, e);
  }
  function _u() {
    return (st & 6) === 0 ? (gn(0), !1) : !0;
  }
  function Gc() {
    if (I !== null) {
      if (rt === 0)
        var t = I.return;
      else
        t = I, Ge = ql = null, ec(t), ha = null, Fa = 0, t = I;
      for (; t !== null; )
        ar(t.alternate, t), t = t.return;
      I = null;
    }
  }
  function za(t, e) {
    var l = t.timeoutHandle;
    l !== -1 && (t.timeoutHandle = -1, fy(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), We = 0, Gc(), pt = t, I = l = je(t.current, null), tt = e, rt = 0, se = null, rl = !1, ba = Na(t, e), xc = !1, Ea = oe = Nc = Vl = dl = zt = 0, Pt = mn = null, qc = !1, (e & 8) !== 0 && (e |= e & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var n = 31 - ne(a), u = 1 << n;
        e |= t[n], a &= ~u;
      }
    return ke = e, Zn(), l;
  }
  function Or(t, e) {
    k = null, O.H = un, e === da || e === Pn ? (e = ws(), rt = 3) : e === Qi ? (e = ws(), rt = 4) : rt = e === vc ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, se = e, I === null && (zt = 1, hu(
      t,
      ge(e, t.current)
    ));
  }
  function Dr() {
    var t = ce.current;
    return t === null ? !0 : (tt & 4194048) === tt ? be === null : (tt & 62914560) === tt || (tt & 536870912) !== 0 ? t === be : !1;
  }
  function Ur() {
    var t = O.H;
    return O.H = un, t === null ? un : t;
  }
  function Rr() {
    var t = O.A;
    return O.A = Lm, t;
  }
  function Au() {
    zt = 4, rl || (tt & 4194048) !== tt && ce.current !== null || (ba = !0), (dl & 134217727) === 0 && (Vl & 134217727) === 0 || pt === null || yl(
      pt,
      tt,
      oe,
      !1
    );
  }
  function Lc(t, e, l) {
    var a = st;
    st |= 2;
    var n = Ur(), u = Rr();
    (pt !== t || tt !== e) && (zu = null, za(t, e)), e = !1;
    var c = zt;
    t: do
      try {
        if (rt !== 0 && I !== null) {
          var o = I, h = se;
          switch (rt) {
            case 8:
              Gc(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ce.current === null && (e = !0);
              var z = rt;
              if (rt = 0, se = null, _a(t, o, h, z), l && ba) {
                c = 0;
                break t;
              }
              break;
            default:
              z = rt, rt = 0, se = null, _a(t, o, h, z);
          }
        }
        Qm(), c = zt;
        break;
      } catch (M) {
        Or(t, M);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Ge = ql = null, st = a, O.H = n, O.A = u, I === null && (pt = null, tt = 0, Zn()), c;
  }
  function Qm() {
    for (; I !== null; ) Cr(I);
  }
  function Vm(t, e) {
    var l = st;
    st |= 2;
    var a = Ur(), n = Rr();
    pt !== t || tt !== e ? (zu = null, Tu = le() + 500, za(t, e)) : ba = Na(
      t,
      e
    );
    t: do
      try {
        if (rt !== 0 && I !== null) {
          e = I;
          var u = se;
          e: switch (rt) {
            case 1:
              rt = 0, se = null, _a(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (Ls(u)) {
                rt = 0, se = null, Hr(e);
                break;
              }
              e = function() {
                rt !== 2 && rt !== 9 || pt !== t || (rt = 7), He(t);
              }, u.then(e, e);
              break t;
            case 3:
              rt = 7;
              break t;
            case 4:
              rt = 5;
              break t;
            case 7:
              Ls(u) ? (rt = 0, se = null, Hr(e)) : (rt = 0, se = null, _a(t, e, u, 7));
              break;
            case 5:
              var c = null;
              switch (I.tag) {
                case 26:
                  c = I.memoizedState;
                case 5:
                case 27:
                  var o = I;
                  if (c ? vd(c) : o.stateNode.complete) {
                    rt = 0, se = null;
                    var h = o.sibling;
                    if (h !== null) I = h;
                    else {
                      var z = o.return;
                      z !== null ? (I = z, Mu(z)) : I = null;
                    }
                    break e;
                  }
              }
              rt = 0, se = null, _a(t, e, u, 5);
              break;
            case 6:
              rt = 0, se = null, _a(t, e, u, 6);
              break;
            case 8:
              Gc(), zt = 6;
              break t;
            default:
              throw Error(s(462));
          }
        }
        Zm();
        break;
      } catch (M) {
        Or(t, M);
      }
    while (!0);
    return Ge = ql = null, O.H = a, O.A = n, st = l, I !== null ? 0 : (pt = null, tt = 0, Zn(), zt);
  }
  function Zm() {
    for (; I !== null && !mh(); )
      Cr(I);
  }
  function Cr(t) {
    var e = er(t.alternate, t, ke);
    t.memoizedProps = t.pendingProps, e === null ? Mu(t) : I = e;
  }
  function Hr(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = ko(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          tt
        );
        break;
      case 11:
        e = ko(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          tt
        );
        break;
      case 5:
        ec(e);
      default:
        ar(l, e), e = I = Us(e, ke), e = er(l, e, ke);
    }
    t.memoizedProps = t.pendingProps, e === null ? Mu(t) : I = e;
  }
  function _a(t, e, l, a) {
    Ge = ql = null, ec(e), ha = null, Fa = 0;
    var n = e.return;
    try {
      if (xm(
        t,
        n,
        e,
        l,
        tt
      )) {
        zt = 1, hu(
          t,
          ge(l, t.current)
        ), I = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw I = n, u;
      zt = 1, hu(
        t,
        ge(l, t.current)
      ), I = null;
      return;
    }
    e.flags & 32768 ? (at || a === 1 ? t = !0 : ba || (tt & 536870912) !== 0 ? t = !1 : (rl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ce.current, a !== null && a.tag === 13 && (a.flags |= 16384))), xr(e, t)) : Mu(e);
  }
  function Mu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        xr(
          e,
          rl
        );
        return;
      }
      t = e.return;
      var l = Bm(
        e.alternate,
        e,
        ke
      );
      if (l !== null) {
        I = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        I = e;
        return;
      }
      I = e = t;
    } while (e !== null);
    zt === 0 && (zt = 5);
  }
  function xr(t, e) {
    do {
      var l = jm(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, I = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        I = t;
        return;
      }
      I = t = l;
    } while (t !== null);
    zt = 6, I = null;
  }
  function Nr(t, e, l, a, n, u, c, o, h) {
    t.cancelPendingCommit = null;
    do
      Ou();
    while (xt !== 0);
    if ((st & 6) !== 0) throw Error(s(327));
    if (e !== null) {
      if (e === t.current) throw Error(s(177));
      if (u = e.lanes | e.childLanes, u |= Di, _h(
        t,
        l,
        u,
        c,
        o,
        h
      ), t === pt && (I = pt = null, tt = 0), Ta = e, ml = t, We = l, Bc = u, jc = n, zr = a, (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, km(Un, function() {
        return Gr(), null;
      })) : (t.callbackNode = null, t.callbackPriority = 0), a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
        a = O.T, O.T = null, n = N.p, N.p = 2, c = st, st |= 4;
        try {
          Ym(t, e, l);
        } finally {
          st = c, N.p = n, O.T = a;
        }
      }
      xt = 1, qr(), Br(), jr();
    }
  }
  function qr() {
    if (xt === 1) {
      xt = 0;
      var t = ml, e = Ta, l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        l = O.T, O.T = null;
        var a = N.p;
        N.p = 2;
        var n = st;
        st |= 4;
        try {
          yr(e, t);
          var u = Ic, c = bs(t.containerInfo), o = u.focusedElem, h = u.selectionRange;
          if (c !== o && o && o.ownerDocument && Ss(
            o.ownerDocument.documentElement,
            o
          )) {
            if (h !== null && zi(o)) {
              var z = h.start, M = h.end;
              if (M === void 0 && (M = z), "selectionStart" in o)
                o.selectionStart = z, o.selectionEnd = Math.min(
                  M,
                  o.value.length
                );
              else {
                var U = o.ownerDocument || document, _ = U && U.defaultView || window;
                if (_.getSelection) {
                  var A = _.getSelection(), j = o.textContent.length, Q = Math.min(h.start, j), gt = h.end === void 0 ? Q : Math.min(h.end, j);
                  !A.extend && Q > gt && (c = gt, gt = Q, Q = c);
                  var p = ps(
                    o,
                    Q
                  ), y = ps(
                    o,
                    gt
                  );
                  if (p && y && (A.rangeCount !== 1 || A.anchorNode !== p.node || A.anchorOffset !== p.offset || A.focusNode !== y.node || A.focusOffset !== y.offset)) {
                    var T = U.createRange();
                    T.setStart(p.node, p.offset), A.removeAllRanges(), Q > gt ? (A.addRange(T), A.extend(y.node, y.offset)) : (T.setEnd(y.node, y.offset), A.addRange(T));
                  }
                }
              }
            }
            for (U = [], A = o; A = A.parentNode; )
              A.nodeType === 1 && U.push({
                element: A,
                left: A.scrollLeft,
                top: A.scrollTop
              });
            for (typeof o.focus == "function" && o.focus(), o = 0; o < U.length; o++) {
              var D = U[o];
              D.element.scrollLeft = D.left, D.element.scrollTop = D.top;
            }
          }
          Gu = !!Fc, Ic = Fc = null;
        } finally {
          st = n, N.p = a, O.T = l;
        }
      }
      t.current = e, xt = 2;
    }
  }
  function Br() {
    if (xt === 2) {
      xt = 0;
      var t = ml, e = Ta, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = O.T, O.T = null;
        var a = N.p;
        N.p = 2;
        var n = st;
        st |= 4;
        try {
          or(t, e.alternate, e);
        } finally {
          st = n, N.p = a, O.T = l;
        }
      }
      xt = 3;
    }
  }
  function jr() {
    if (xt === 4 || xt === 3) {
      xt = 0, yh();
      var t = ml, e = Ta, l = We, a = zr;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? xt = 5 : (xt = 0, Ta = ml = null, Yr(t, t.pendingLanes));
      var n = t.pendingLanes;
      if (n === 0 && (hl = null), ni(l), e = e.stateNode, ae && typeof ae.onCommitFiberRoot == "function")
        try {
          ae.onCommitFiberRoot(
            xa,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        e = O.T, n = N.p, N.p = 2, O.T = null;
        try {
          for (var u = t.onRecoverableError, c = 0; c < a.length; c++) {
            var o = a[c];
            u(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          O.T = e, N.p = n;
        }
      }
      (We & 3) !== 0 && Ou(), He(t), n = t.pendingLanes, (l & 261930) !== 0 && (n & 42) !== 0 ? t === Yc ? yn++ : (yn = 0, Yc = t) : yn = 0, gn(0);
    }
  }
  function Yr(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, ka(e)));
  }
  function Ou() {
    return qr(), Br(), jr(), Gr();
  }
  function Gr() {
    if (xt !== 5) return !1;
    var t = ml, e = Bc;
    Bc = 0;
    var l = ni(We), a = O.T, n = N.p;
    try {
      N.p = 32 > l ? 32 : l, O.T = null, l = jc, jc = null;
      var u = ml, c = We;
      if (xt = 0, Ta = ml = null, We = 0, (st & 6) !== 0) throw Error(s(331));
      var o = st;
      if (st |= 4, br(u.current), vr(
        u,
        u.current,
        c,
        l
      ), st = o, gn(0, !1), ae && typeof ae.onPostCommitFiberRoot == "function")
        try {
          ae.onPostCommitFiberRoot(xa, u);
        } catch {
        }
      return !0;
    } finally {
      N.p = n, O.T = a, Yr(t, e);
    }
  }
  function Lr(t, e, l) {
    e = ge(l, e), e = gc(t.stateNode, e, 2), t = cl(t, e, 2), t !== null && (qa(t, 2), He(t));
  }
  function dt(t, e, l) {
    if (t.tag === 3)
      Lr(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Lr(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (hl === null || !hl.has(a))) {
            t = ge(l, t), l = Xo(2), a = cl(e, l, 2), a !== null && (wo(
              l,
              a,
              e,
              t
            ), qa(a, 2), He(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function Xc(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Xm();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (xc = !0, n.add(l), t = Km.bind(null, t, e, l), e.then(t, t));
  }
  function Km(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, pt === t && (tt & l) === l && (zt === 4 || zt === 3 && (tt & 62914560) === tt && 300 > le() - Eu ? (st & 2) === 0 && za(t, 0) : Nc |= l, Ea === tt && (Ea = 0)), He(t);
  }
  function Xr(t, e) {
    e === 0 && (e = Nf()), t = Hl(t, e), t !== null && (qa(t, e), He(t));
  }
  function Jm(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Xr(t, l);
  }
  function $m(t, e) {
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
        throw Error(s(314));
    }
    a !== null && a.delete(e), Xr(t, l);
  }
  function km(t, e) {
    return ti(t, e);
  }
  var Du = null, Aa = null, wc = !1, Uu = !1, Qc = !1, gl = 0;
  function He(t) {
    t !== Aa && t.next === null && (Aa === null ? Du = Aa = t : Aa = Aa.next = t), Uu = !0, wc || (wc = !0, Fm());
  }
  function gn(t, e) {
    if (!Qc && Uu) {
      Qc = !0;
      do
        for (var l = !1, a = Du; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var c = a.suspendedLanes, o = a.pingedLanes;
              u = (1 << 31 - ne(42 | t) + 1) - 1, u &= n & ~(c & ~o), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Zr(a, u));
          } else
            u = tt, u = xn(
              a,
              a === pt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || Na(a, u) || (l = !0, Zr(a, u));
          a = a.next;
        }
      while (l);
      Qc = !1;
    }
  }
  function Wm() {
    wr();
  }
  function wr() {
    Uu = wc = !1;
    var t = 0;
    gl !== 0 && cy() && (t = gl);
    for (var e = le(), l = null, a = Du; a !== null; ) {
      var n = a.next, u = Qr(a, e);
      u === 0 ? (a.next = null, l === null ? Du = n : l.next = n, n === null && (Aa = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Uu = !0)), a = n;
    }
    xt !== 0 && xt !== 5 || gn(t), gl !== 0 && (gl = 0);
  }
  function Qr(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var c = 31 - ne(u), o = 1 << c, h = n[c];
      h === -1 ? ((o & l) === 0 || (o & a) !== 0) && (n[c] = zh(o, e)) : h <= e && (t.expiredLanes |= o), u &= ~o;
    }
    if (e = pt, l = tt, l = xn(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (rt === 2 || rt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && ei(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Na(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && ei(a), ni(l)) {
        case 2:
        case 8:
          l = Hf;
          break;
        case 32:
          l = Un;
          break;
        case 268435456:
          l = xf;
          break;
        default:
          l = Un;
      }
      return a = Vr.bind(null, t), l = ti(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && ei(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Vr(t, e) {
    if (xt !== 0 && xt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Ou() && t.callbackNode !== l)
      return null;
    var a = tt;
    return a = xn(
      t,
      t === pt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Ar(t, a, e), Qr(t, le()), t.callbackNode != null && t.callbackNode === l ? Vr.bind(null, t) : null);
  }
  function Zr(t, e) {
    if (Ou()) return null;
    Ar(t, e, !0);
  }
  function Fm() {
    sy(function() {
      (st & 6) !== 0 ? ti(
        Cf,
        Wm
      ) : wr();
    });
  }
  function Vc() {
    if (gl === 0) {
      var t = oa;
      t === 0 && (t = Rn, Rn <<= 1, (Rn & 261888) === 0 && (Rn = 256)), gl = t;
    }
    return gl;
  }
  function Kr(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : jn("" + t);
  }
  function Jr(t, e) {
    var l = e.ownerDocument.createElement("input");
    return l.name = e.name, l.value = e.value, t.id && l.setAttribute("form", t.id), e.parentNode.insertBefore(l, e), t = new FormData(t), l.parentNode.removeChild(l), t;
  }
  function Im(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = Kr(
        (n[$t] || null).action
      ), c = a.submitter;
      c && (e = (e = c[$t] || null) ? Kr(e.formAction) : c.getAttribute("formAction"), e !== null && (u = e, c = null));
      var o = new Xn(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: o,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (gl !== 0) {
                  var h = c ? Jr(n, c) : new FormData(n);
                  oc(
                    l,
                    {
                      pending: !0,
                      data: h,
                      method: n.method,
                      action: u
                    },
                    null,
                    h
                  );
                }
              } else
                typeof u == "function" && (o.preventDefault(), h = c ? Jr(n, c) : new FormData(n), oc(
                  l,
                  {
                    pending: !0,
                    data: h,
                    method: n.method,
                    action: u
                  },
                  u,
                  h
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var Zc = 0; Zc < Oi.length; Zc++) {
    var Kc = Oi[Zc], Pm = Kc.toLowerCase(), ty = Kc[0].toUpperCase() + Kc.slice(1);
    _e(
      Pm,
      "on" + ty
    );
  }
  _e(zs, "onAnimationEnd"), _e(_s, "onAnimationIteration"), _e(As, "onAnimationStart"), _e("dblclick", "onDoubleClick"), _e("focusin", "onFocus"), _e("focusout", "onBlur"), _e(gm, "onTransitionRun"), _e(vm, "onTransitionStart"), _e(pm, "onTransitionCancel"), _e(Ms, "onTransitionEnd"), Wl("onMouseEnter", ["mouseout", "mouseover"]), Wl("onMouseLeave", ["mouseout", "mouseover"]), Wl("onPointerEnter", ["pointerout", "pointerover"]), Wl("onPointerLeave", ["pointerout", "pointerover"]), Dl(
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
  var vn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), ey = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(vn)
  );
  function $r(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var c = a.length - 1; 0 <= c; c--) {
            var o = a[c], h = o.instance, z = o.currentTarget;
            if (o = o.listener, h !== u && n.isPropagationStopped())
              break t;
            u = o, n.currentTarget = z;
            try {
              u(n);
            } catch (M) {
              Vn(M);
            }
            n.currentTarget = null, u = h;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (o = a[c], h = o.instance, z = o.currentTarget, o = o.listener, h !== u && n.isPropagationStopped())
              break t;
            u = o, n.currentTarget = z;
            try {
              u(n);
            } catch (M) {
              Vn(M);
            }
            n.currentTarget = null, u = h;
          }
      }
    }
  }
  function P(t, e) {
    var l = e[ui];
    l === void 0 && (l = e[ui] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (kr(e, t, 2, !1), l.add(a));
  }
  function Jc(t, e, l) {
    var a = 0;
    e && (a |= 4), kr(
      l,
      t,
      a,
      e
    );
  }
  var Ru = "_reactListening" + Math.random().toString(36).slice(2);
  function $c(t) {
    if (!t[Ru]) {
      t[Ru] = !0, Xf.forEach(function(l) {
        l !== "selectionchange" && (ey.has(l) || Jc(l, !1, t), Jc(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ru] || (e[Ru] = !0, Jc("selectionchange", !1, e));
    }
  }
  function kr(t, e, l, a) {
    switch (_d(e)) {
      case 2:
        var n = Uy;
        break;
      case 8:
        n = Ry;
        break;
      default:
        n = of;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !mi || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function kc(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var o = a.stateNode.containerInfo;
          if (o === n) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var h = c.tag;
              if ((h === 3 || h === 4) && c.stateNode.containerInfo === n)
                return;
              c = c.return;
            }
          for (; o !== null; ) {
            if (c = Jl(o), c === null) return;
            if (h = c.tag, h === 5 || h === 6 || h === 26 || h === 27) {
              a = u = c;
              continue t;
            }
            o = o.parentNode;
          }
        }
        a = a.return;
      }
    Pf(function() {
      var z = u, M = di(l), U = [];
      t: {
        var _ = Os.get(t);
        if (_ !== void 0) {
          var A = Xn, j = t;
          switch (t) {
            case "keypress":
              if (Gn(l) === 0) break t;
            case "keydown":
            case "keyup":
              A = $h;
              break;
            case "focusin":
              j = "focus", A = pi;
              break;
            case "focusout":
              j = "blur", A = pi;
              break;
            case "beforeblur":
            case "afterblur":
              A = pi;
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
              A = ls;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              A = Bh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              A = Fh;
              break;
            case zs:
            case _s:
            case As:
              A = Gh;
              break;
            case Ms:
              A = Ph;
              break;
            case "scroll":
            case "scrollend":
              A = Nh;
              break;
            case "wheel":
              A = em;
              break;
            case "copy":
            case "cut":
            case "paste":
              A = Xh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              A = ns;
              break;
            case "toggle":
            case "beforetoggle":
              A = am;
          }
          var Q = (e & 4) !== 0, gt = !Q && (t === "scroll" || t === "scrollend"), p = Q ? _ !== null ? _ + "Capture" : null : _;
          Q = [];
          for (var y = z, T; y !== null; ) {
            var D = y;
            if (T = D.stateNode, D = D.tag, D !== 5 && D !== 26 && D !== 27 || T === null || p === null || (D = Ya(y, p), D != null && Q.push(
              pn(y, D, T)
            )), gt) break;
            y = y.return;
          }
          0 < Q.length && (_ = new A(
            _,
            j,
            null,
            l,
            M
          ), U.push({ event: _, listeners: Q }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (_ = t === "mouseover" || t === "pointerover", A = t === "mouseout" || t === "pointerout", _ && l !== ri && (j = l.relatedTarget || l.fromElement) && (Jl(j) || j[Kl]))
            break t;
          if ((A || _) && (_ = M.window === M ? M : (_ = M.ownerDocument) ? _.defaultView || _.parentWindow : window, A ? (j = l.relatedTarget || l.toElement, A = z, j = j ? Jl(j) : null, j !== null && (gt = m(j), Q = j.tag, j !== gt || Q !== 5 && Q !== 27 && Q !== 6) && (j = null)) : (A = null, j = z), A !== j)) {
            if (Q = ls, D = "onMouseLeave", p = "onMouseEnter", y = "mouse", (t === "pointerout" || t === "pointerover") && (Q = ns, D = "onPointerLeave", p = "onPointerEnter", y = "pointer"), gt = A == null ? _ : ja(A), T = j == null ? _ : ja(j), _ = new Q(
              D,
              y + "leave",
              A,
              l,
              M
            ), _.target = gt, _.relatedTarget = T, D = null, Jl(M) === z && (Q = new Q(
              p,
              y + "enter",
              j,
              l,
              M
            ), Q.target = T, Q.relatedTarget = gt, D = Q), gt = D, A && j)
              e: {
                for (Q = ly, p = A, y = j, T = 0, D = p; D; D = Q(D))
                  T++;
                D = 0;
                for (var X = y; X; X = Q(X))
                  D++;
                for (; 0 < T - D; )
                  p = Q(p), T--;
                for (; 0 < D - T; )
                  y = Q(y), D--;
                for (; T--; ) {
                  if (p === y || y !== null && p === y.alternate) {
                    Q = p;
                    break e;
                  }
                  p = Q(p), y = Q(y);
                }
                Q = null;
              }
            else Q = null;
            A !== null && Wr(
              U,
              _,
              A,
              Q,
              !1
            ), j !== null && gt !== null && Wr(
              U,
              gt,
              j,
              Q,
              !0
            );
          }
        }
        t: {
          if (_ = z ? ja(z) : window, A = _.nodeName && _.nodeName.toLowerCase(), A === "select" || A === "input" && _.type === "file")
            var nt = ds;
          else if (os(_))
            if (hs)
              nt = hm;
            else {
              nt = rm;
              var L = om;
            }
          else
            A = _.nodeName, !A || A.toLowerCase() !== "input" || _.type !== "checkbox" && _.type !== "radio" ? z && oi(z.elementType) && (nt = ds) : nt = dm;
          if (nt && (nt = nt(t, z))) {
            rs(
              U,
              nt,
              l,
              M
            );
            break t;
          }
          L && L(t, _, z), t === "focusout" && z && _.type === "number" && z.memoizedProps.value != null && si(_, "number", _.value);
        }
        switch (L = z ? ja(z) : window, t) {
          case "focusin":
            (os(L) || L.contentEditable === "true") && (la = L, _i = z, Ka = null);
            break;
          case "focusout":
            Ka = _i = la = null;
            break;
          case "mousedown":
            Ai = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ai = !1, Es(U, l, M);
            break;
          case "selectionchange":
            if (ym) break;
          case "keydown":
          case "keyup":
            Es(U, l, M);
        }
        var W;
        if (bi)
          t: {
            switch (t) {
              case "compositionstart":
                var et = "onCompositionStart";
                break t;
              case "compositionend":
                et = "onCompositionEnd";
                break t;
              case "compositionupdate":
                et = "onCompositionUpdate";
                break t;
            }
            et = void 0;
          }
        else
          ea ? fs(t, l) && (et = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (et = "onCompositionStart");
        et && (us && l.locale !== "ko" && (ea || et !== "onCompositionStart" ? et === "onCompositionEnd" && ea && (W = ts()) : (tl = M, yi = "value" in tl ? tl.value : tl.textContent, ea = !0)), L = Cu(z, et), 0 < L.length && (et = new as(
          et,
          t,
          null,
          l,
          M
        ), U.push({ event: et, listeners: L }), W ? et.data = W : (W = ss(l), W !== null && (et.data = W)))), (W = um ? im(t, l) : cm(t, l)) && (et = Cu(z, "onBeforeInput"), 0 < et.length && (L = new as(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          M
        ), U.push({
          event: L,
          listeners: et
        }), L.data = W)), Im(
          U,
          t,
          z,
          l,
          M
        );
      }
      $r(U, e);
    });
  }
  function pn(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Cu(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = Ya(t, l), n != null && a.unshift(
        pn(t, n, u)
      ), n = Ya(t, e), n != null && a.push(
        pn(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function ly(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Wr(t, e, l, a, n) {
    for (var u = e._reactName, c = []; l !== null && l !== a; ) {
      var o = l, h = o.alternate, z = o.stateNode;
      if (o = o.tag, h !== null && h === a) break;
      o !== 5 && o !== 26 && o !== 27 || z === null || (h = z, n ? (z = Ya(l, u), z != null && c.unshift(
        pn(l, z, h)
      )) : n || (z = Ya(l, u), z != null && c.push(
        pn(l, z, h)
      ))), l = l.return;
    }
    c.length !== 0 && t.push({ event: e, listeners: c });
  }
  var ay = /\r\n?/g, ny = /\u0000|\uFFFD/g;
  function Fr(t) {
    return (typeof t == "string" ? t : "" + t).replace(ay, `
`).replace(ny, "");
  }
  function Ir(t, e) {
    return e = Fr(e), Fr(t) === e;
  }
  function yt(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        typeof a == "string" ? e === "body" || e === "textarea" && a === "" || Il(t, a) : (typeof a == "number" || typeof a == "bigint") && e !== "body" && Il(t, "" + a);
        break;
      case "className":
        qn(t, "class", a);
        break;
      case "tabIndex":
        qn(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        qn(t, l, a);
        break;
      case "style":
        Ff(t, a, u);
        break;
      case "data":
        if (e !== "object") {
          qn(t, "data", a);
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
        a = jn("" + a), t.setAttribute(l, a);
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
          typeof u == "function" && (l === "formAction" ? (e !== "input" && yt(t, e, "name", n.name, n, null), yt(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), yt(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), yt(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (yt(t, e, "encType", n.encType, n, null), yt(t, e, "method", n.method, n, null), yt(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = jn("" + a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = qe);
        break;
      case "onScroll":
        a != null && P("scroll", t);
        break;
      case "onScrollEnd":
        a != null && P("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(s(60));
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
        l = jn("" + a), t.setAttributeNS(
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
        P("beforetoggle", t), P("toggle", t), Nn(t, "popover", a);
        break;
      case "xlinkActuate":
        Ne(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Ne(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Ne(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Ne(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Ne(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Ne(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Ne(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Ne(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Ne(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Nn(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = Hh.get(l) || l, Nn(t, l, a));
    }
  }
  function Wc(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        Ff(t, a, u);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(s(60));
            t.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof a == "string" ? Il(t, a) : (typeof a == "number" || typeof a == "bigint") && Il(t, "" + a);
        break;
      case "onScroll":
        a != null && P("scroll", t);
        break;
      case "onScrollEnd":
        a != null && P("scrollend", t);
        break;
      case "onClick":
        a != null && (t.onclick = qe);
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
        if (!wf.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), e = l.slice(2, n ? l.length - 7 : void 0), u = t[$t] || null, u = u != null ? u[l] : null, typeof u == "function" && t.removeEventListener(e, u, n), typeof a == "function")) {
              typeof u != "function" && u !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(e, a, n);
              break t;
            }
            l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Nn(t, l, a);
          }
    }
  }
  function Lt(t, e, l) {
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
        P("error", t), P("load", t);
        var a = !1, n = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var c = l[u];
            if (c != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, e));
                default:
                  yt(t, e, u, c, l, null);
              }
          }
        n && yt(t, e, "srcSet", l.srcSet, l, null), a && yt(t, e, "src", l.src, l, null);
        return;
      case "input":
        P("invalid", t);
        var o = u = c = n = null, h = null, z = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var M = l[a];
            if (M != null)
              switch (a) {
                case "name":
                  n = M;
                  break;
                case "type":
                  c = M;
                  break;
                case "checked":
                  h = M;
                  break;
                case "defaultChecked":
                  z = M;
                  break;
                case "value":
                  u = M;
                  break;
                case "defaultValue":
                  o = M;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (M != null)
                    throw Error(s(137, e));
                  break;
                default:
                  yt(t, e, a, M, l, null);
              }
          }
        Jf(
          t,
          u,
          o,
          h,
          z,
          c,
          n,
          !1
        );
        return;
      case "select":
        P("invalid", t), a = c = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (o = l[n], o != null))
            switch (n) {
              case "value":
                u = o;
                break;
              case "defaultValue":
                c = o;
                break;
              case "multiple":
                a = o;
              default:
                yt(t, e, n, o, l, null);
            }
        e = u, l = c, t.multiple = !!a, e != null ? Fl(t, !!a, e, !1) : l != null && Fl(t, !!a, l, !0);
        return;
      case "textarea":
        P("invalid", t), u = n = a = null;
        for (c in l)
          if (l.hasOwnProperty(c) && (o = l[c], o != null))
            switch (c) {
              case "value":
                a = o;
                break;
              case "defaultValue":
                n = o;
                break;
              case "children":
                u = o;
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(s(91));
                break;
              default:
                yt(t, e, c, o, l, null);
            }
        kf(t, a, n, u);
        return;
      case "option":
        for (h in l)
          if (l.hasOwnProperty(h) && (a = l[h], a != null))
            switch (h) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                yt(t, e, h, a, l, null);
            }
        return;
      case "dialog":
        P("beforetoggle", t), P("toggle", t), P("cancel", t), P("close", t);
        break;
      case "iframe":
      case "object":
        P("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < vn.length; a++)
          P(vn[a], t);
        break;
      case "image":
        P("error", t), P("load", t);
        break;
      case "details":
        P("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        P("error", t), P("load", t);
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
                throw Error(s(137, e));
              default:
                yt(t, e, z, a, l, null);
            }
        return;
      default:
        if (oi(e)) {
          for (M in l)
            l.hasOwnProperty(M) && (a = l[M], a !== void 0 && Wc(
              t,
              e,
              M,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (o in l)
      l.hasOwnProperty(o) && (a = l[o], a != null && yt(t, e, o, a, l, null));
  }
  function uy(t, e, l, a) {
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
        var n = null, u = null, c = null, o = null, h = null, z = null, M = null;
        for (A in l) {
          var U = l[A];
          if (l.hasOwnProperty(A) && U != null)
            switch (A) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                h = U;
              default:
                a.hasOwnProperty(A) || yt(t, e, A, null, a, U);
            }
        }
        for (var _ in a) {
          var A = a[_];
          if (U = l[_], a.hasOwnProperty(_) && (A != null || U != null))
            switch (_) {
              case "type":
                u = A;
                break;
              case "name":
                n = A;
                break;
              case "checked":
                z = A;
                break;
              case "defaultChecked":
                M = A;
                break;
              case "value":
                c = A;
                break;
              case "defaultValue":
                o = A;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null)
                  throw Error(s(137, e));
                break;
              default:
                A !== U && yt(
                  t,
                  e,
                  _,
                  A,
                  a,
                  U
                );
            }
        }
        fi(
          t,
          c,
          o,
          h,
          z,
          M,
          u,
          n
        );
        return;
      case "select":
        A = c = o = _ = null;
        for (u in l)
          if (h = l[u], l.hasOwnProperty(u) && h != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                A = h;
              default:
                a.hasOwnProperty(u) || yt(
                  t,
                  e,
                  u,
                  null,
                  a,
                  h
                );
            }
        for (n in a)
          if (u = a[n], h = l[n], a.hasOwnProperty(n) && (u != null || h != null))
            switch (n) {
              case "value":
                _ = u;
                break;
              case "defaultValue":
                o = u;
                break;
              case "multiple":
                c = u;
              default:
                u !== h && yt(
                  t,
                  e,
                  n,
                  u,
                  a,
                  h
                );
            }
        e = o, l = c, a = A, _ != null ? Fl(t, !!l, _, !1) : !!a != !!l && (e != null ? Fl(t, !!l, e, !0) : Fl(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        A = _ = null;
        for (o in l)
          if (n = l[o], l.hasOwnProperty(o) && n != null && !a.hasOwnProperty(o))
            switch (o) {
              case "value":
                break;
              case "children":
                break;
              default:
                yt(t, e, o, null, a, n);
            }
        for (c in a)
          if (n = a[c], u = l[c], a.hasOwnProperty(c) && (n != null || u != null))
            switch (c) {
              case "value":
                _ = n;
                break;
              case "defaultValue":
                A = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(s(91));
                break;
              default:
                n !== u && yt(t, e, c, n, a, u);
            }
        $f(t, _, A);
        return;
      case "option":
        for (var j in l)
          if (_ = l[j], l.hasOwnProperty(j) && _ != null && !a.hasOwnProperty(j))
            switch (j) {
              case "selected":
                t.selected = !1;
                break;
              default:
                yt(
                  t,
                  e,
                  j,
                  null,
                  a,
                  _
                );
            }
        for (h in a)
          if (_ = a[h], A = l[h], a.hasOwnProperty(h) && _ !== A && (_ != null || A != null))
            switch (h) {
              case "selected":
                t.selected = _ && typeof _ != "function" && typeof _ != "symbol";
                break;
              default:
                yt(
                  t,
                  e,
                  h,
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
        for (var Q in l)
          _ = l[Q], l.hasOwnProperty(Q) && _ != null && !a.hasOwnProperty(Q) && yt(t, e, Q, null, a, _);
        for (z in a)
          if (_ = a[z], A = l[z], a.hasOwnProperty(z) && _ !== A && (_ != null || A != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null)
                  throw Error(s(137, e));
                break;
              default:
                yt(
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
        if (oi(e)) {
          for (var gt in l)
            _ = l[gt], l.hasOwnProperty(gt) && _ !== void 0 && !a.hasOwnProperty(gt) && Wc(
              t,
              e,
              gt,
              void 0,
              a,
              _
            );
          for (M in a)
            _ = a[M], A = l[M], !a.hasOwnProperty(M) || _ === A || _ === void 0 && A === void 0 || Wc(
              t,
              e,
              M,
              _,
              a,
              A
            );
          return;
        }
    }
    for (var p in l)
      _ = l[p], l.hasOwnProperty(p) && _ != null && !a.hasOwnProperty(p) && yt(t, e, p, null, a, _);
    for (U in a)
      _ = a[U], A = l[U], !a.hasOwnProperty(U) || _ === A || _ == null && A == null || yt(t, e, U, _, a, A);
  }
  function Pr(t) {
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
  function iy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, c = n.initiatorType, o = n.duration;
        if (u && o && Pr(c)) {
          for (c = 0, o = n.responseEnd, a += 1; a < l.length; a++) {
            var h = l[a], z = h.startTime;
            if (z > o) break;
            var M = h.transferSize, U = h.initiatorType;
            M && Pr(U) && (h = h.responseEnd, c += M * (h < o ? 1 : (o - z) / (h - z)));
          }
          if (--a, e += 8 * (u + c) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Fc = null, Ic = null;
  function Hu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function td(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ed(t, e) {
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
  function Pc(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var tf = null;
  function cy() {
    var t = window.event;
    return t && t.type === "popstate" ? t === tf ? !1 : (tf = t, !0) : (tf = null, !1);
  }
  var ld = typeof setTimeout == "function" ? setTimeout : void 0, fy = typeof clearTimeout == "function" ? clearTimeout : void 0, ad = typeof Promise == "function" ? Promise : void 0, sy = typeof queueMicrotask == "function" ? queueMicrotask : typeof ad < "u" ? function(t) {
    return ad.resolve(null).then(t).catch(oy);
  } : ld;
  function oy(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function vl(t) {
    return t === "head";
  }
  function nd(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), Ua(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Sn(t.ownerDocument.documentElement);
        else if (l === "head") {
          l = t.ownerDocument.head, Sn(l);
          for (var u = l.firstChild; u; ) {
            var c = u.nextSibling, o = u.nodeName;
            u[Ba] || o === "SCRIPT" || o === "STYLE" || o === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = c;
          }
        } else
          l === "body" && Sn(t.ownerDocument.body);
      l = n;
    } while (l);
    Ua(e);
  }
  function ud(t, e) {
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
  function ef(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ef(l), ii(l);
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
  function ry(t, e, l, a) {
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
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Ee(t.nextSibling), t === null) break;
    }
    return null;
  }
  function dy(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Ee(t.nextSibling), t === null)) return null;
    return t;
  }
  function id(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ee(t.nextSibling), t === null)) return null;
    return t;
  }
  function lf(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function af(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function hy(t, e) {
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
  function Ee(t) {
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
  var nf = null;
  function cd(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return Ee(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function fd(t) {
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
  function sd(t, e, l) {
    switch (e = Hu(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(s(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(s(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(s(454));
        return t;
      default:
        throw Error(s(451));
    }
  }
  function Sn(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    ii(t);
  }
  var Te = /* @__PURE__ */ new Map(), od = /* @__PURE__ */ new Set();
  function xu(t) {
    return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Fe = N.d;
  N.d = {
    f: my,
    r: yy,
    D: gy,
    C: vy,
    L: py,
    m: Sy,
    X: Ey,
    S: by,
    M: Ty
  };
  function my() {
    var t = Fe.f(), e = _u();
    return t || e;
  }
  function yy(t) {
    var e = $l(t);
    e !== null && e.tag === 5 && e.type === "form" ? Oo(e) : Fe.r(t);
  }
  var Ma = typeof document > "u" ? null : document;
  function rd(t, e, l) {
    var a = Ma;
    if (a && typeof e == "string" && e) {
      var n = me(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), od.has(n) || (od.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), Lt(e, "link", t), Nt(e), a.head.appendChild(e)));
    }
  }
  function gy(t) {
    Fe.D(t), rd("dns-prefetch", t, null);
  }
  function vy(t, e) {
    Fe.C(t, e), rd("preconnect", t, e);
  }
  function py(t, e, l) {
    Fe.L(t, e, l);
    var a = Ma;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + me(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + me(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + me(
        l.imageSizes
      ) + '"]')) : n += '[href="' + me(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = Oa(t);
          break;
        case "script":
          u = Da(t);
      }
      Te.has(u) || (t = H(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Te.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(bn(u)) || e === "script" && a.querySelector(En(u)) || (e = a.createElement("link"), Lt(e, "link", t), Nt(e), a.head.appendChild(e)));
    }
  }
  function Sy(t, e) {
    Fe.m(t, e);
    var l = Ma;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + me(a) + '"][href="' + me(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Da(t);
      }
      if (!Te.has(u) && (t = H({ rel: "modulepreload", href: t }, e), Te.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(En(u)))
              return;
        }
        a = l.createElement("link"), Lt(a, "link", t), Nt(a), l.head.appendChild(a);
      }
    }
  }
  function by(t, e, l) {
    Fe.S(t, e, l);
    var a = Ma;
    if (a && t) {
      var n = kl(a).hoistableStyles, u = Oa(t);
      e = e || "default";
      var c = n.get(u);
      if (!c) {
        var o = { loading: 0, preload: null };
        if (c = a.querySelector(
          bn(u)
        ))
          o.loading = 5;
        else {
          t = H(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Te.get(u)) && uf(t, l);
          var h = c = a.createElement("link");
          Nt(h), Lt(h, "link", t), h._p = new Promise(function(z, M) {
            h.onload = z, h.onerror = M;
          }), h.addEventListener("load", function() {
            o.loading |= 1;
          }), h.addEventListener("error", function() {
            o.loading |= 2;
          }), o.loading |= 4, Nu(c, e, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: o
        }, n.set(u, c);
      }
    }
  }
  function Ey(t, e) {
    Fe.X(t, e);
    var l = Ma;
    if (l && t) {
      var a = kl(l).hoistableScripts, n = Da(t), u = a.get(n);
      u || (u = l.querySelector(En(n)), u || (t = H({ src: t, async: !0 }, e), (e = Te.get(n)) && cf(t, e), u = l.createElement("script"), Nt(u), Lt(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Ty(t, e) {
    Fe.M(t, e);
    var l = Ma;
    if (l && t) {
      var a = kl(l).hoistableScripts, n = Da(t), u = a.get(n);
      u || (u = l.querySelector(En(n)), u || (t = H({ src: t, async: !0, type: "module" }, e), (e = Te.get(n)) && cf(t, e), u = l.createElement("script"), Nt(u), Lt(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function dd(t, e, l, a) {
    var n = (n = F.current) ? xu(n) : null;
    if (!n) throw Error(s(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (e = Oa(l.href), l = kl(
          n
        ).hoistableStyles, a = l.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = Oa(l.href);
          var u = kl(
            n
          ).hoistableStyles, c = u.get(t);
          if (c || (n = n.ownerDocument || n, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, c), (u = n.querySelector(
            bn(t)
          )) && !u._p && (c.instance = u, c.state.loading = 5), Te.has(t) || (l = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Te.set(t, l), u || zy(
            n,
            t,
            l,
            c.state
          ))), e && a === null)
            throw Error(s(528, ""));
          return c;
        }
        if (e && a !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (e = Da(l), l = kl(
          n
        ).hoistableScripts, a = l.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(s(444, t));
    }
  }
  function Oa(t) {
    return 'href="' + me(t) + '"';
  }
  function bn(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function hd(t) {
    return H({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function zy(t, e, l, a) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? a.loading = 1 : (e = t.createElement("link"), a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    }), Lt(e, "link", l), Nt(e), t.head.appendChild(e));
  }
  function Da(t) {
    return '[src="' + me(t) + '"]';
  }
  function En(t) {
    return "script[async]" + t;
  }
  function md(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + me(l.href) + '"]'
          );
          if (a)
            return e.instance = a, Nt(a), a;
          var n = H({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Nt(a), Lt(a, "style", n), Nu(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = Oa(l.href);
          var u = t.querySelector(
            bn(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Nt(u), u;
          a = hd(l), (n = Te.get(n)) && uf(a, n), u = (t.ownerDocument || t).createElement("link"), Nt(u);
          var c = u;
          return c._p = new Promise(function(o, h) {
            c.onload = o, c.onerror = h;
          }), Lt(u, "link", a), e.state.loading |= 4, Nu(u, l.precedence, t), e.instance = u;
        case "script":
          return u = Da(l.src), (n = t.querySelector(
            En(u)
          )) ? (e.instance = n, Nt(n), n) : (a = l, (n = Te.get(u)) && (a = H({}, l), cf(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Nt(n), Lt(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(s(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Nu(a, l.precedence, t));
    return e.instance;
  }
  function Nu(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, c = 0; c < a.length; c++) {
      var o = a[c];
      if (o.dataset.precedence === e) u = o;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function uf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function cf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var qu = null;
  function yd(t, e, l) {
    if (qu === null) {
      var a = /* @__PURE__ */ new Map(), n = qu = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = qu, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[Ba] || u[Bt] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = u.getAttribute(e) || "";
        c = t + c;
        var o = a.get(c);
        o ? o.push(u) : a.set(c, [u]);
      }
    }
    return a;
  }
  function gd(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function _y(t, e, l) {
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
  function vd(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Ay(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = Oa(a.href), u = e.querySelector(
          bn(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Bu.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Nt(u);
          return;
        }
        u = e.ownerDocument || e, a = hd(a), (n = Te.get(n)) && uf(a, n), u = u.createElement("link"), Nt(u);
        var c = u;
        c._p = new Promise(function(o, h) {
          c.onload = o, c.onerror = h;
        }), Lt(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = Bu.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var ff = 0;
  function My(t, e) {
    return t.stylesheets && t.count === 0 && Yu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Yu(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && ff === 0 && (ff = 62500 * iy());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Yu(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > ff ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function Bu() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Yu(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        this.unsuspend = null, t();
      }
    }
  }
  var ju = null;
  function Yu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, ju = /* @__PURE__ */ new Map(), e.forEach(Oy, t), ju = null, Bu.call(t));
  }
  function Oy(t, e) {
    if (!(e.state.loading & 4)) {
      var l = ju.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), ju.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var c = n[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (l.set(c.dataset.precedence, c), a = c);
        }
        a && l.set(null, a);
      }
      n = e.instance, c = n.getAttribute("data-precedence"), u = l.get(c) || a, u === a && l.set(null, n), l.set(c, n), this.count++, a = Bu.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Tn = {
    $$typeof: V,
    Provider: null,
    Consumer: null,
    _currentValue: Z,
    _currentValue2: Z,
    _threadCount: 0
  };
  function Dy(t, e, l, a, n, u, c, o, h) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = li(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = li(0), this.hiddenUpdates = li(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = h, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function pd(t, e, l, a, n, u, c, o, h, z, M, U) {
    return t = new Dy(
      t,
      e,
      l,
      c,
      h,
      z,
      M,
      U,
      o
    ), e = 1, u === !0 && (e |= 24), u = ie(3, null, null, e), t.current = u, u.stateNode = t, e = Li(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, Vi(u), t;
  }
  function Sd(t) {
    return t ? (t = ua, t) : ua;
  }
  function bd(t, e, l, a, n, u) {
    n = Sd(n), a.context === null ? a.context = n : a.pendingContext = n, a = il(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = cl(t, a, e), l !== null && (te(l, t, e), Pa(l, t, e));
  }
  function Ed(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function sf(t, e) {
    Ed(t, e), (t = t.alternate) && Ed(t, e);
  }
  function Td(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Hl(t, 67108864);
      e !== null && te(e, t, 67108864), sf(t, 67108864);
    }
  }
  function zd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = re();
      e = ai(e);
      var l = Hl(t, e);
      l !== null && te(l, t, e), sf(t, e);
    }
  }
  var Gu = !0;
  function Uy(t, e, l, a) {
    var n = O.T;
    O.T = null;
    var u = N.p;
    try {
      N.p = 2, of(t, e, l, a);
    } finally {
      N.p = u, O.T = n;
    }
  }
  function Ry(t, e, l, a) {
    var n = O.T;
    O.T = null;
    var u = N.p;
    try {
      N.p = 8, of(t, e, l, a);
    } finally {
      N.p = u, O.T = n;
    }
  }
  function of(t, e, l, a) {
    if (Gu) {
      var n = rf(a);
      if (n === null)
        kc(
          t,
          e,
          a,
          Lu,
          l
        ), Ad(t, a);
      else if (Hy(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (Ad(t, a), e & 4 && -1 < Cy.indexOf(t)) {
        for (; n !== null; ) {
          var u = $l(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var c = Ol(u.pendingLanes);
                  if (c !== 0) {
                    var o = u;
                    for (o.pendingLanes |= 2, o.entangledLanes |= 2; c; ) {
                      var h = 1 << 31 - ne(c);
                      o.entanglements[1] |= h, c &= ~h;
                    }
                    He(u), (st & 6) === 0 && (Tu = le() + 500, gn(0));
                  }
                }
                break;
              case 31:
              case 13:
                o = Hl(u, 2), o !== null && te(o, u, 2), _u(), sf(u, 2);
            }
          if (u = rf(a), u === null && kc(
            t,
            e,
            a,
            Lu,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        kc(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function rf(t) {
    return t = di(t), df(t);
  }
  var Lu = null;
  function df(t) {
    if (Lu = null, t = Jl(t), t !== null) {
      var e = m(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = b(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = S(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Lu = t, null;
  }
  function _d(t) {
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
        switch (gh()) {
          case Cf:
            return 2;
          case Hf:
            return 8;
          case Un:
          case vh:
            return 32;
          case xf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var hf = !1, pl = null, Sl = null, bl = null, zn = /* @__PURE__ */ new Map(), _n = /* @__PURE__ */ new Map(), El = [], Cy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ad(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        pl = null;
        break;
      case "dragenter":
      case "dragleave":
        Sl = null;
        break;
      case "mouseover":
      case "mouseout":
        bl = null;
        break;
      case "pointerover":
      case "pointerout":
        zn.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        _n.delete(e.pointerId);
    }
  }
  function An(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = $l(e), e !== null && Td(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function Hy(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return pl = An(
          pl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Sl = An(
          Sl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return bl = An(
          bl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return zn.set(
          u,
          An(
            zn.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, _n.set(
          u,
          An(
            _n.get(u) || null,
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
  function Md(t) {
    var e = Jl(t.target);
    if (e !== null) {
      var l = m(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = b(l), e !== null) {
            t.blockedOn = e, Gf(t.priority, function() {
              zd(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = S(l), e !== null) {
            t.blockedOn = e, Gf(t.priority, function() {
              zd(l);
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
  function Xu(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = rf(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        ri = a, l.target.dispatchEvent(a), ri = null;
      } else
        return e = $l(l), e !== null && Td(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function Od(t, e, l) {
    Xu(t) && l.delete(e);
  }
  function xy() {
    hf = !1, pl !== null && Xu(pl) && (pl = null), Sl !== null && Xu(Sl) && (Sl = null), bl !== null && Xu(bl) && (bl = null), zn.forEach(Od), _n.forEach(Od);
  }
  function wu(t, e) {
    t.blockedOn === e && (t.blockedOn = null, hf || (hf = !0, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      xy
    )));
  }
  var Qu = null;
  function Dd(t) {
    Qu !== t && (Qu = t, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      function() {
        Qu === t && (Qu = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (df(a || l) === null)
              continue;
            break;
          }
          var u = $l(l);
          u !== null && (t.splice(e, 3), e -= 3, oc(
            u,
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
  function Ua(t) {
    function e(h) {
      return wu(h, t);
    }
    pl !== null && wu(pl, t), Sl !== null && wu(Sl, t), bl !== null && wu(bl, t), zn.forEach(e), _n.forEach(e);
    for (var l = 0; l < El.length; l++) {
      var a = El[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < El.length && (l = El[0], l.blockedOn === null); )
      Md(l), l.blockedOn === null && El.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], c = n[$t] || null;
        if (typeof u == "function")
          c || Dd(l);
        else if (c) {
          var o = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, c = u[$t] || null)
              o = c.formAction;
            else if (df(n) !== null) continue;
          } else o = c.action;
          typeof o == "function" ? l[a + 1] = o : (l.splice(a, 3), a -= 3), Dd(l);
        }
      }
  }
  function Ud() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(c) {
            return n = c;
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
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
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
  function mf(t) {
    this._internalRoot = t;
  }
  Vu.prototype.render = mf.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(s(409));
    var l = e.current, a = re();
    bd(l, a, t, e, null, null);
  }, Vu.prototype.unmount = mf.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      bd(t.current, 2, null, t, null, null), _u(), e[Kl] = null;
    }
  };
  function Vu(t) {
    this._internalRoot = t;
  }
  Vu.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Yf();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < El.length && e !== 0 && e < El[l].priority; l++) ;
      El.splice(l, 0, t), l === 0 && Md(t);
    }
  };
  var Rd = f.version;
  if (Rd !== "19.2.8")
    throw Error(
      s(
        527,
        Rd,
        "19.2.8"
      )
    );
  N.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(s(188)) : (t = Object.keys(t).join(","), Error(s(268, t)));
    return t = E(e), t = t !== null ? C(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Ny = {
    bundleType: 0,
    version: "19.2.8",
    rendererPackageName: "react-dom",
    currentDispatcherRef: O,
    reconcilerVersion: "19.2.8"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Zu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Zu.isDisabled && Zu.supportsFiber)
      try {
        xa = Zu.inject(
          Ny
        ), ae = Zu;
      } catch {
      }
  }
  return On.createRoot = function(t, e) {
    if (!d(t)) throw Error(s(299));
    var l = !1, a = "", n = jo, u = Yo, c = Go;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError)), e = pd(
      t,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      u,
      c,
      Ud
    ), t[Kl] = e.current, $c(t), new mf(e);
  }, On.hydrateRoot = function(t, e, l) {
    if (!d(t)) throw Error(s(299));
    var a = !1, n = "", u = jo, c = Yo, o = Go, h = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (c = l.onCaughtError), l.onRecoverableError !== void 0 && (o = l.onRecoverableError), l.formState !== void 0 && (h = l.formState)), e = pd(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      h,
      u,
      c,
      o,
      Ud
    ), e.context = Sd(null), l = e.current, a = re(), a = ai(a), n = il(a), n.callback = null, cl(l, n, a), l = a, e.current.lanes = l, qa(e, l), He(e), t[Kl] = e.current, $c(t), new Vu(e);
  }, On.version = "19.2.8", On;
}
var Ld;
function $y() {
  if (Ld) return vf.exports;
  Ld = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (f) {
        console.error(f);
      }
  }
  return i(), vf.exports = Jy(), vf.exports;
}
var ky = $y();
const Wy = "self-learning", Xd = 4, Fy = "codefyui-locale";
function Af() {
  var i;
  try {
    const f = window.localStorage.getItem(Fy);
    if (f === "en" || f === "zh-TW") return f;
  } catch {
  }
  return (i = navigator.language) != null && i.startsWith("zh") ? "zh-TW" : "en";
}
const wd = {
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
  "shot.open": "Open"
}, Iy = {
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
  "shot.open": "開啟"
};
function Mf(i) {
  const f = i === "en" ? wd : Iy;
  return function(s, d) {
    const m = f[s] ?? wd[s];
    return d ? m.replace(
      /\{(\w+)\}/g,
      (b, S) => S in d ? String(d[S]) : b
    ) : m;
  };
}
const Py = "Train a CNN on MNIST", tg = "Load MNIST, batch it, define a small CNN, and train it for a capped number of steps while plotting the loss.", eg = [{ id: "start", type: "Start", position: { x: -280, y: 200 }, data: { params: {} } }, { id: "dataset", type: "Dataset", position: { x: -40, y: 200 }, data: { params: { name: "MNIST", split: "train", data_dir: "./data" } } }, { id: "dataloader", type: "DataLoader", position: { x: 220, y: 200 }, data: { params: { batch_size: 64, shuffle: !0, num_workers: 0 } } }, { id: "model", type: "SequentialModel", position: { x: 480, y: 20 }, data: { params: { layers: '{"version":2,"nodes":[{"id":"in","type":"Input","ports":[{"id":"p_x","name":"x"}]},{"id":"c1","type":"Conv2d","params":{"in_channels":1,"out_channels":32,"kernel_size":3,"padding":1}},{"id":"r1","type":"ReLU"},{"id":"p1","type":"MaxPool2d","params":{"kernel_size":2,"stride":2}},{"id":"c2","type":"Conv2d","params":{"in_channels":32,"out_channels":64,"kernel_size":3,"padding":1}},{"id":"r2","type":"ReLU"},{"id":"p2","type":"MaxPool2d","params":{"kernel_size":2,"stride":2}},{"id":"f","type":"Flatten"},{"id":"l1","type":"Linear","params":{"in_features":3136,"out_features":128}},{"id":"r3","type":"ReLU"},{"id":"l2","type":"Linear","params":{"in_features":128,"out_features":10}},{"id":"out","type":"Output","ports":[{"id":"p_y","name":"y"}]}],"edges":[{"id":"e1","source":"in","sourceHandle":"p_x","target":"c1"},{"id":"e2","source":"c1","target":"r1"},{"id":"e3","source":"r1","target":"p1"},{"id":"e4","source":"p1","target":"c2"},{"id":"e5","source":"c2","target":"r2"},{"id":"e6","source":"r2","target":"p2"},{"id":"e7","source":"p2","target":"f"},{"id":"e8","source":"f","target":"l1"},{"id":"e9","source":"l1","target":"r3"},{"id":"e10","source":"r3","target":"l2"},{"id":"e11","source":"l2","target":"out","targetHandle":"p_y"}]}' } } }, { id: "loss", type: "Loss", position: { x: 480, y: 380 }, data: { params: { type: "CrossEntropyLoss" } } }, { id: "optimizer", type: "Optimizer", position: { x: 740, y: 20 }, data: { params: { type: "Adam", lr: 1e-3 } } }, { id: "train_loop", type: "TrainingLoop", position: { x: 1e3, y: 200 }, data: { params: { epochs: 1, device: "cpu", max_steps: 50 } } }, { id: "viz", type: "Visualize", position: { x: 1260, y: 200 }, data: { params: { title: "Training loss", plot_type: "line" } } }], lg = [{ id: "e_trigger", source: "start", sourceHandle: "trigger", target: "dataset", targetHandle: "__trigger", type: "trigger" }, { id: "e_ds", source: "dataset", sourceHandle: "dataset", target: "dataloader", targetHandle: "dataset" }, { id: "e_dl", source: "dataloader", sourceHandle: "dataloader", target: "train_loop", targetHandle: "dataloader" }, { id: "e_model", source: "model", sourceHandle: "model", target: "train_loop", targetHandle: "model" }, { id: "e_optmodel", source: "model", sourceHandle: "model", target: "optimizer", targetHandle: "model" }, { id: "e_loss", source: "loss", sourceHandle: "loss_fn", target: "train_loop", targetHandle: "loss_fn" }, { id: "e_opt", source: "optimizer", sourceHandle: "optimizer", target: "train_loop", targetHandle: "optimizer" }, { id: "e_losses", source: "train_loop", sourceHandle: "losses", target: "viz", targetHandle: "data" }], ag = [], ng = [], ug = [], ig = {
  name: Py,
  description: tg,
  nodes: eg,
  edges: lg,
  presets: ag,
  segmentGroups: ng,
  subgraphs: ug
}, cg = ["A hand-written stand-in for what the decompose phase will later ask an LLM for.", "It exists so that everything downstream of the model - deriving the step", "operations, replaying them, verifying milestones, screenshotting, and emitting", "the lesson - can be built and tested before any LLM is wired up. When the model", "finally arrives, the model is the only new variable.", "", "Refs are the type-derived names planRefs() assigns to mnist-cnn.graph.json.", "The groups follow the canonical order (start, dataset, dataloader, model, loss,", "optimizer, train_loop, viz), so this fixture is expected to PASS every", "mechanical check - which is what makes it useful as the green baseline."], fg = "用 MNIST 訓練一個小型卷積網路", sg = "載入 MNIST 手寫數字資料集，分批送進一個小型卷積網路（convolutional neural network，CNN），用交叉熵損失（cross entropy loss）與 Adam 最佳化器訓練它，並把訓練過程中的損失畫出來。", og = "修過一學期 Python、第一次接觸深度學習的大學部學生", rg = 35, dg = ["知道什麼是陣列與迴圈", "看得懂「訓練資料」與「測試資料」的差別"], hg = [{ id: "goal-pipeline", text: "說得出一個訓練流程由哪幾塊組成，以及它們的先後順序", steps: ["step-01-data", "step-02-batching", "step-05-training"] }, { id: "goal-objective", text: "分得清「模型」「損失函數」「最佳化器」各自負責什麼", steps: ["step-03-model", "step-04-objective"] }, { id: "goal-evidence", text: "會用損失曲線判斷模型到底有沒有在學", steps: ["step-06-visualise"] }], mg = [{ id: "step-01-data", title: "先有資料：放上起點與資料集", summary: "Start 決定流程從哪裡開始，Dataset 負責把 MNIST 拿進來。", body: "每一張 CodefyUI 的圖都要有一個 Start 節點，它是流程的起點（entry point）——沒有它，按下執行時系統不知道該從哪一格開始算。\n\n接著放 Dataset，把 `name` 設成 MNIST、`split` 設成 train。MNIST 是六萬張 28×28 的手寫數字灰階圖，每一張都附一個 0 到 9 的正確答案；`split` 選 train 表示我們現在只拿訓練用的那一份，把測試用的那一份留著，等模型訓練完再拿出來考它。\n\n把 Start 的觸發輸出接到 Dataset。這條線跟其他線不一樣：它不搬資料，只表示「先做這一格」。", refs: ["start", "dataset"], checkpoint: "validate", expectedCanvas: "畫布上有兩格：Start 和 Dataset，中間一條觸發線。", terms: [{ zh: "起點", en: "entry point", gloss: "圖開始執行的第一個節點。" }, { zh: "資料集", en: "dataset", gloss: "一批帶著正確答案的資料，用來訓練或評估模型。" }] }, { id: "step-02-batching", title: "分批：加上 DataLoader", summary: "一次餵六萬張會爆記憶體，所以把資料切成小批。", body: `DataLoader 把資料集切成一小批一小批（batch）送出去。這裡把 \`batch_size\` 設成 64，意思是每次拿 64 張圖一起算。

為什麼不一次全部丟進去？兩個理由。一是記憶體裝不下；二是每算完一批就更新一次模型，模型在一輪之內就能被修正很多次，學得比較快。

\`shuffle\` 打開，讓每一輪的順序都不一樣——如果每次都照同樣順序看資料，模型有機會把順序本身背起來，那不是我們要的。

把 Dataset 的輸出接到 DataLoader 的輸入。`, refs: ["dataloader"], checkpoint: "validate", expectedCanvas: "Dataset 後面多了一格 DataLoader，兩者之間一條資料線。", terms: [{ zh: "批次", en: "batch", gloss: "一次一起送進模型計算的一小群樣本。" }] }, { id: "step-03-model", title: "模型：一個小型卷積網路", summary: "SequentialModel 裡面已經疊好一組卷積層，先看懂它的形狀。", body: `放上 SequentialModel。它的內容是一疊按順序執行的層（layer）：兩組「卷積（convolution）→ ReLU → 最大池化（max pooling）」，接著攤平成一維，再走兩層全連接層（fully connected layer），最後輸出 10 個數字。

這 10 個數字對應 0 到 9 十個答案，哪一個最大就代表模型認為答案是哪個。

卷積層負責找出圖上的局部花樣——邊緣、轉角、筆畫的方向；池化層把圖縮小，讓後面的層看到更大的範圍。這一步先不用動任何參數，之後的練習題會請你自己補。`, refs: ["sequentialmodel"], checkpoint: "validate", expectedCanvas: "畫布上多了一格 SequentialModel，還沒有接線。", terms: [{ zh: "層", en: "layer", gloss: "神經網路裡的一段運算，輸入一組數字、輸出另一組。" }, { zh: "卷積", en: "convolution", gloss: "用一個小視窗滑過整張圖，找出局部花樣的運算。" }, { zh: "池化", en: "pooling", gloss: "把一小塊區域壓成一個值，讓圖變小、視野變大。" }] }, { id: "step-04-objective", title: "目標與方法：損失函數與最佳化器", summary: "Loss 說「錯多少」，Optimizer 說「那要怎麼改」。", body: `訓練需要兩樣東西，很容易搞混，所以分開講。

Loss（損失函數，loss function）是計分板：模型猜完之後，它算出這次猜得有多離譜，得到一個數字。分類問題用交叉熵損失（cross entropy loss），它會特別懲罰「很有自信但猜錯」的情況。

Optimizer（最佳化器，optimizer）是修改的人：拿到「錯多少」之後，決定每個參數該往哪個方向、動多少。這裡用 Adam，\`lr\`（學習率，learning rate）0.001 是每一步要走多大。太大會衝過頭，太小會走很久。

Optimizer 需要知道它在改哪個模型，所以把 SequentialModel 的輸出也接一條到 Optimizer。`, refs: ["loss", "optimizer"], checkpoint: "validate", expectedCanvas: "多了 Loss 和 Optimizer 兩格，SequentialModel 有一條線接到 Optimizer。", terms: [{ zh: "損失函數", en: "loss function", gloss: "把「猜得多離譜」變成一個數字的算法。" }, { zh: "最佳化器", en: "optimizer", gloss: "根據損失決定每個參數該怎麼調整的算法。" }, { zh: "學習率", en: "learning rate", gloss: "每一次調整參數時要走多大一步。" }] }, { id: "step-05-training", title: "接起來：訓練迴圈", summary: "TrainingLoop 把資料、模型、損失、最佳化器四條線收在一起，這一步按執行就會真的開始訓練。", body: "TrainingLoop 是把前面所有東西接起來的地方。它有四個必接的輸入：`dataloader`（資料從哪來）、`model`（要訓練誰）、`loss_fn`（怎麼算錯）、`optimizer`（怎麼改）。四條都接上，訓練才成立——少一條，執行時會直接告訴你哪一個沒接。\n\n`epochs` 設 1，表示把訓練資料完整看過一遍；`max_steps` 設 50，表示這堂課只跑 50 批就停，免得等太久。真正要訓練出好模型時會把這個上限拿掉。\n\n現在按執行。你會看到損失從一開始的兩點多掉下來——那就是模型正在學。", refs: ["trainingloop"], checkpoint: "run", expectedCanvas: "TrainingLoop 的四個輸入都接上了，執行後節點邊框轉為完成狀態。", expectedMetrics: [{ name: "train_loss", max: 2, note: "隨機猜十個類別的損失大約是 ln(10) ≈ 2.30；50 批之後應該明顯低於這個數字。" }], terms: [{ zh: "訓練輪", en: "epoch", gloss: "把訓練資料完整看過一遍。" }] }, { id: "step-06-visualise", title: "看見它在學：把損失畫出來", summary: "數字掉下來不夠有說服力，畫成曲線才看得出趨勢。", body: "TrainingLoop 除了輸出訓練好的模型，還會輸出每一步的損失。把 `losses` 接到 Visualize，`plot_type` 選 line，就會得到一條損失曲線。\n\n這條曲線是判斷訓練有沒有出問題最快的方法。往下掉代表在學；平的代表學不動（可能學習率太小，或是接線接錯）；上上下下劇烈跳動通常代表學習率太大。\n\n再按一次執行，這次你會同時得到訓練結果跟那張圖。", refs: ["visualize"], checkpoint: "run", expectedCanvas: "TrainingLoop 的 losses 輸出接到 Visualize，執行後可以在結果面板看到損失曲線。", expectedMetrics: [{ name: "train_loss", max: 2 }], terms: [{ zh: "損失曲線", en: "loss curve", gloss: "把每一步的損失照時間畫出來的折線圖。" }] }], yg = { removeRefs: ["dataloader", "optimizer"], brief: "這張起始圖故意少了兩格。畫布上其他節點都已經擺好、線也接了一部分，但資料集後面少了「分批」那一格，模型跟訓練迴圈之間少了「決定怎麼修改參數」那一格。把它們補回去、接上線，讓整張圖能跑起來。", hints: ["資料集一次給出全部六萬張，訓練迴圈要的是一批一批。中間少了誰？", "訓練迴圈的 optimizer 輸入是空的。那一格還需要知道它要改的是哪個模型，所以它自己也有一個輸入要接。"], rationales: { dataloader: "把 DataLoader 拿掉，學生才會發現「資料集」跟「一批資料」不是同一件事——這是初學者最常混在一起的兩個概念。", optimizer: "Optimizer 有一個容易被忽略的輸入：它必須連到模型本身。少了這一條，學生會以為最佳化器只跟損失有關。" } }, gg = {
  _comment: cg,
  title: fg,
  problemRestated: sg,
  audience: og,
  estimatedMinutes: rg,
  prerequisites: dg,
  goals: hg,
  steps: mg,
  exercise: yg
};
function vg(i) {
  const f = [], r = Dg(i), s = /* @__PURE__ */ new Map();
  for (const [S, v] of i.groups.entries())
    for (const E of v.refs) {
      const C = s.get(E);
      C ? C.push(S) : s.set(E, [S]);
    }
  const d = [...s].filter(([, S]) => S.length > 1);
  for (const [S, v] of d) {
    const E = [...new Set(v)];
    f.push({
      code: "partition",
      message: E.length > 1 ? `Steps ${E.join(" and ")} both introduce '${S}'; exactly one step may.` : `Step ${E[0]} introduces '${S}' more than once.`,
      steps: E,
      refs: [S]
    });
  }
  const m = new Set(r);
  for (const [S, v] of s) {
    if (m.has(S)) continue;
    const E = [...new Set(v)];
    f.push({
      code: "partition",
      message: `Step ${E.join(" and ")} introduces '${S}', which is not a node in the graph.`,
      steps: E,
      refs: [S]
    });
  }
  const b = r.filter((S) => !s.has(S));
  return b.length > 0 && f.push({
    code: "partition",
    message: `No step introduces ${lh(b)}, so the lesson never builds ${b.length === 1 ? "it" : "them"}.`,
    steps: [],
    refs: b
  }), f;
}
function pg(i) {
  const f = [], r = new Map(i.canonicalOrder.map((s, d) => [s, d]));
  for (const [s, d] of i.groups.entries()) {
    const m = d.refs.map((v) => r.get(v)).filter((v) => v !== void 0);
    if (m.length === 0) continue;
    const b = new Set(m), S = [];
    for (let v = Math.min(...m); v <= Math.max(...m); v += 1) {
      if (b.has(v)) continue;
      const E = i.canonicalOrder[v];
      E !== void 0 && S.push(E);
    }
    S.length !== 0 && f.push({
      code: "contiguity",
      message: `Step ${s} is not one run of the build order: it reaches past ${lh(S)}, which ${S.length === 1 ? "it does" : "they do"} not introduce.`,
      steps: [s],
      refs: S
    });
  }
  return f;
}
function Sg(i) {
  const f = [], r = i.graph.edges.filter((b) => !bg(b)), s = Eg(i), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  for (const [b, S] of i.groups.entries()) {
    for (const v of S.refs) d.add(v);
    for (const v of r) {
      const E = i.byNodeId[v.target];
      if (E === void 0 || !d.has(E)) continue;
      const C = i.byNodeId[v.source];
      if (C !== void 0 && d.has(C) || m.has(v.id)) continue;
      m.add(v.id);
      const H = C ?? v.source, B = C === void 0 ? void 0 : s.get(C);
      f.push({
        code: "prefix-closure",
        message: B === void 0 ? `Step ${b} introduces '${E}', but its input '${H}' is in no step at all.` : `Step ${b} introduces '${E}' before '${H}', which feeds it in step ${B}.`,
        steps: [b],
        refs: [H, E]
      });
    }
  }
  return f;
}
function bg(i) {
  return i.sourceHandle === "trigger";
}
function Eg(i) {
  const f = /* @__PURE__ */ new Map();
  for (const [r, s] of i.groups.entries())
    for (const d of s.refs)
      f.has(d) || f.set(d, r);
  return f;
}
const Qd = 3;
function Tg(i) {
  var m;
  const f = i.groups.map((b) => b.refs.length), r = zg(f);
  if (r <= 0) return [];
  const s = Qd * r, d = [];
  for (const [b, S] of f.entries())
    S <= s || d.push({
      code: "balance",
      message: `Step ${b} introduces ${S} nodes, more than ${Qd}x the median step of ${r}; split it.`,
      steps: [b],
      refs: [...((m = i.groups[b]) == null ? void 0 : m.refs) ?? []]
    });
  return d;
}
function zg(i) {
  if (i.length === 0) return 0;
  const f = [...i].sort((s, d) => s - d), r = Math.floor(f.length / 2);
  return f.length % 2 === 1 ? f[r] ?? 0 : ((f[r - 1] ?? 0) + (f[r] ?? 0)) / 2;
}
function _g(i, f) {
  const r = [], s = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set();
  for (const S of f.graph.nodes) {
    const v = f.byNodeId[S.id];
    v !== void 0 && s.set(v, S.type), d.add(S.type), d.add(Ef(S.type));
  }
  const m = [...d].sort((S, v) => v.length - S.length || S.localeCompare(v)), b = /* @__PURE__ */ new Set();
  for (const [S, v] of i.entries()) {
    for (const C of v.refs) {
      const H = s.get(C);
      H !== void 0 && (b.add(H), b.add(Ef(H)));
    }
    let E = Ag(v.body);
    for (const C of m) {
      if (b.has(C)) continue;
      const H = new RegExp(
        String.raw`(?<![\w-])` + Mg(C) + String.raw`(?![\w-])`,
        "g"
      );
      if (!H.test(E)) continue;
      E = E.replace(H, (x) => " ".repeat(x.length));
      const B = [];
      for (const [x, Y] of s)
        b.has(Y) || (Y === C || Ef(Y) === C) && B.push(x);
      r.push({
        code: "prose-grounding",
        message: `Step ${S} names '${C}', which no step up to here puts on the canvas.`,
        steps: [S],
        refs: B
      });
    }
  }
  return r;
}
function Ef(i) {
  const f = i.lastIndexOf(":");
  return f >= 0 ? i.slice(f + 1) : i;
}
function Ag(i) {
  const f = (r) => r.replace(/[^\n]/g, " ");
  return i.replace(/^[ \t]*(```|~~~)[\s\S]*?^[ \t]*\1[ \t]*$/gm, f).replace(/(`+)[\s\S]*?\1/g, f);
}
function Mg(i) {
  return i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Og(i, f) {
  return [
    ...vg(i),
    ...pg(i),
    ...Sg(i),
    ...Tg(i),
    ..._g(f, i)
  ];
}
function Dg(i) {
  const f = [];
  for (const r of i.graph.nodes) {
    const s = i.byNodeId[r.id];
    s !== void 0 && f.push(s);
  }
  return f;
}
function lh(i) {
  return i.map((f) => `'${f}'`).join(", ");
}
const Ug = "trigger", Rg = "__trigger";
function Cg(i) {
  const { graph: f, byRef: r, groups: s } = i, d = new Map(f.nodes.map((x) => [x.id, x])), m = [], b = /* @__PURE__ */ new Set(), S = (x) => {
    const Y = r[x], K = Y === void 0 ? void 0 : d.get(Y);
    return K || (b.has(x) || (b.add(x), m.push(
      Y === void 0 ? `ref '${x}' is not one of the graph's refs; they are: ${Object.keys(r).join(", ") || "(none)"}` : `ref '${x}' points at node id '${Y}', which is not in the proven graph`
    )), null);
  }, v = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), C = /* @__PURE__ */ new Map();
  s.forEach((x, Y) => {
    for (const K of x.refs) {
      const w = S(K);
      w && (v.set(w.id, Y), E.set(w.id, K), C.set(w.id, [...C.get(w.id) ?? [], { ref: K, group: Y }]));
    }
  });
  for (const x of f.nodes) {
    const Y = C.get(x.id) ?? [];
    if (Y.length === 0)
      m.push(
        `node '${x.id}' (${x.type}) is in the proven graph but no group introduces it`
      );
    else if (Y.length > 1) {
      const K = Y.map((w) => `'${w.ref}' in group ${w.group + 1}`).join(", ");
      m.push(
        `node '${x.id}' (${x.type}) is introduced by more than one group: ${K}`
      );
    }
  }
  for (const x of f.edges)
    for (const Y of [x.source, x.target])
      d.has(Y) || m.push(
        `edge '${x.id}' reaches node '${Y}', which is not in the proven graph`
      );
  if (s.forEach((x, Y) => {
    for (const K of x.setParams ?? []) {
      const w = S(K.ref);
      if (!w) continue;
      const ct = v.get(w.id);
      if (ct !== void 0 && ct > Y) {
        const ft = K.keys.map((V) => `'${V}'`).join(", ");
        m.push(
          `group ${Y + 1} reveals ${ft} of ref '${K.ref}', but '${K.ref}' is not introduced until group ${ct + 1}`
        );
      }
      for (const ft of K.keys)
        if (!Object.prototype.hasOwnProperty.call(w.data.params, ft)) {
          const V = Object.keys(w.data.params).join(", ") || "(none)";
          m.push(
            `group ${Y + 1} defers parameter '${ft}' of ref '${K.ref}' (node '${w.id}'), but that node has no such parameter; it has: ${V}`
          );
        }
    }
  }), m.length > 0) throw new Hg(m);
  const H = /* @__PURE__ */ new Map();
  for (const x of s)
    for (const Y of x.setParams ?? []) {
      const K = H.get(Y.ref) ?? /* @__PURE__ */ new Set();
      for (const w of Y.keys) K.add(w);
      H.set(Y.ref, K);
    }
  const B = s.map((x) => {
    const Y = x.refs.map((w) => {
      const ct = d.get(r[w]), ft = H.get(w), V = Object.fromEntries(
        Object.entries(ct.data.params).filter(([Xt]) => !(ft != null && ft.has(Xt)))
      ), Ot = {
        op: "add_node",
        ref: w,
        node_type: ct.type,
        position: { x: ct.position.x, y: ct.position.y }
      };
      return Object.keys(V).length > 0 && (Ot.params = V), Ot;
    }), K = [];
    for (const w of x.setParams ?? []) {
      const ct = d.get(r[w.ref]);
      Y.push({
        op: "set_params",
        node_id: w.ref,
        params: Object.fromEntries(w.keys.map((ft) => [ft, ct.data.params[ft]]))
      }), K.includes(w.ref) || K.push(w.ref);
    }
    return { ops: Y, introduces: [...x.refs], reveals: K };
  });
  for (const x of f.edges) {
    const Y = Math.max(v.get(x.source), v.get(x.target)), K = x.sourceHandle === Ug;
    B[Y].ops.push({
      op: "connect",
      source: E.get(x.source),
      source_handle: x.sourceHandle,
      target: E.get(x.target),
      target_handle: K ? Rg : x.targetHandle
    });
  }
  return B;
}
class Hg extends Error {
  constructor(r) {
    super(`cannot derive lesson steps from this grouping:
- ${r.join(`
- `)}`);
    Ku(this, "problems");
    this.name = "DeriveError", this.problems = r;
  }
}
function xg(i) {
  const r = [...i.nodes].sort((S, v) => S.position.x !== v.position.x ? S.position.x - v.position.x : S.position.y !== v.position.y ? S.position.y - v.position.y : S.id < v.id ? -1 : S.id > v.id ? 1 : 0).map((S) => S.id), s = new Set(r), d = i.edges.filter((S) => s.has(S.source) && s.has(S.target)), m = new Map(r.map((S, v) => [S, v]));
  return d.every((S) => m.get(S.source) < m.get(S.target)) ? { order: r, usedFallback: !1 } : Ng(r, d);
}
function Ng(i, f) {
  const r = new Map(i.map((v) => [v, 0])), s = new Map(i.map((v) => [v, []])), d = /* @__PURE__ */ new Set();
  for (const v of f) {
    const E = `${v.source}\0${v.target}`;
    d.has(E) || (d.add(E), s.get(v.source).push(v.target), r.set(v.target, r.get(v.target) + 1));
  }
  const m = i.filter((v) => r.get(v) === 0), b = [];
  for (; m.length > 0; ) {
    const v = m.shift();
    b.push(v);
    for (const E of s.get(v)) {
      const C = r.get(E) - 1;
      if (r.set(E, C), C === 0) {
        const H = m.findIndex((B) => i.indexOf(B) > i.indexOf(E));
        H === -1 ? m.push(E) : m.splice(H, 0, E);
      }
    }
  }
  if (b.length === i.length) return { order: b, usedFallback: !0 };
  const S = i.filter((v) => !b.includes(v));
  return { order: [...b, ...S], usedFallback: !0, cycle: S };
}
function qg(i) {
  const r = i.slice(i.lastIndexOf(":") + 1).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  return r ? /^[a-z]/.test(r) ? r : `n_${r}` : "node";
}
function Bg(i) {
  const f = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map();
  for (const m of i.nodes) {
    const b = qg(m.type);
    let S = d.get(b) ?? 1, v = b;
    for (; s.has(v); )
      S += 1, v = `${b}_${S}`;
    d.set(b, S), s.add(v), f[m.id] = v, r[v] = m.id;
  }
  return { byNodeId: f, byRef: r };
}
function jg(i, f) {
  const r = /* @__PURE__ */ new Set();
  for (const d of i)
    d.op === "add_node" && d.ref && r.add(d.ref);
  const s = (d, m, b) => {
    if (r.has(d)) return d;
    const S = f.get(d);
    if (S !== void 0) return S;
    throw new Error(
      `op ${m} (${b}) names '${d}', which no batch has bound to a real node id; refusing the batch rather than half-applying it`
    );
  };
  return i.map((d, m) => {
    switch (d.op) {
      case "connect":
        return {
          ...d,
          source: s(d.source, m, d.op),
          target: s(d.target, m, d.op)
        };
      case "set_params":
      case "remove_node":
        return { ...d, node_id: s(d.node_id, m, d.op) };
      case "remove_edge":
        return {
          ...d,
          source: s(d.source, m, d.op),
          target: s(d.target, m, d.op)
        };
      // add_node NAMES a ref rather than referring to one, and clear_graph and
      // auto_layout say nothing about individual nodes at all; they still get
      // copied so a caller can never reach the input array through the output.
      case "add_node":
      case "clear_graph":
      case "auto_layout":
        return { ...d };
    }
  });
}
function Yg(i, f, r) {
  const s = new Map(f.results.map((d) => [d.index, d]));
  i.forEach((d, m) => {
    if (d.op !== "add_node" || !d.ref) return;
    const b = s.get(m);
    if (b && !b.ok) return;
    const S = f.refs[d.ref] ?? (b == null ? void 0 : b.node_id);
    S !== void 0 && r.set(d.ref, S);
  });
}
const Gg = {
  // CPU and a fixed seed by default: a lesson has to produce the same numbers
  // on the teacher's laptop and in the student's classroom, and a milestone
  // that quietly picked up a GPU would not.
  runOptions: { device: "cpu", seed: 7, deterministic: !0 },
  runTimeoutMs: 3e5
};
function Lg(i, f = {}) {
  const { runOptions: r, runTimeoutMs: s } = { ...Gg, ...f }, d = Bg(i.graph), m = xg(i.graph), b = i.draft.steps.map((B) => ({ refs: B.refs })), S = {
    graph: i.graph,
    byRef: d.byRef,
    byNodeId: d.byNodeId,
    canonicalOrder: m.order.map((B) => d.byNodeId[B]),
    groups: b
  }, v = Og(
    S,
    i.draft.steps.map((B) => ({ body: B.body, refs: B.refs }))
  );
  if (v.length > 0) return { steps: [], issues: v, refs: d, order: m };
  const E = i.draft.steps.map(
    (B) => B.setParams ? { refs: B.refs, setParams: B.setParams } : { refs: B.refs }
  ), C = Cg({ graph: i.graph, byRef: d.byRef, groups: E });
  return { steps: i.draft.steps.map((B, x) => {
    const Y = C[x];
    return {
      id: B.id,
      // One-based, so a step number in a report is the number a reader counts.
      index: x + 1,
      title: B.title,
      summary: B.summary,
      body: B.body,
      ops: Y.ops,
      introduces: Y.introduces,
      reveals: Y.reveals,
      checkpoint: Xg(B.checkpoint, B.mayFailBecause, r, s),
      expected: B.expectedMetrics ? { canvas: B.expectedCanvas, metrics: B.expectedMetrics } : { canvas: B.expectedCanvas }
    };
  }), issues: [], refs: d, order: m };
}
function Xg(i, f, r, s) {
  switch (i) {
    case "run":
      return { kind: "run", options: r, timeoutMs: s };
    case "may-fail":
      return {
        kind: "may-fail",
        because: f ?? "the graph is deliberately incomplete at this point"
      };
    case "skip":
      return { kind: "skip" };
    default:
      return { kind: "validate" };
  }
}
function wg(i) {
  const f = (s) => String(s).padStart(2, "0");
  return `__selflearn_backup_${`${i.getUTCFullYear()}-${f(i.getUTCMonth() + 1)}-${f(i.getUTCDate())}_${f(i.getUTCHours())}${f(i.getUTCMinutes())}-${f(i.getUTCSeconds())}`}`;
}
async function Qg(i, f, r) {
  const s = wg(r);
  try {
    const d = await i.http.fetch("/api/graph/save", {
      method: "POST",
      headers: { "content-type": "application/json" },
      // A copy, so the user's own graph object keeps the name they gave it.
      body: JSON.stringify({ ...f, name: s })
    });
    return d.ok ? { ok: !0, name: s } : { ok: !1, error: `save returned HTTP ${d.status}` };
  } catch (d) {
    return { ok: !1, error: d instanceof Error ? d.message : String(d) };
  }
}
class ah extends Error {
  constructor(r) {
    super(
      `Refusing to edit the canvas: the block ${r.join(" > ")} is open, and edits would land inside it. Step out to the graph first.`
    );
    Ku(this, "path");
    this.name = "BlockOpenError", this.path = r;
  }
}
function Vg(i) {
  const f = () => {
    const r = i.graph.getView();
    return { atTopLevel: r.atTopLevel, path: r.path.map((s) => s.name) };
  };
  return {
    snapshot: () => i.graph.getGraph(),
    definitions: () => i.graph.getNodeDefinitions(),
    location: f,
    apply(r) {
      const s = f();
      if (!s.atTopLevel) throw new ah(s.path);
      return i.graph.applyOperations(r);
    }
  };
}
function Zg(i) {
  return {
    async validate(f) {
      let r;
      try {
        r = await i.http.fetch("/api/graph/validate", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(f)
        });
      } catch (m) {
        return { valid: !1, errors: [`validate request failed: ${Kg(m)}`] };
      }
      if (!r.ok)
        return {
          valid: !1,
          errors: [`validate returned HTTP ${r.status}: ${await Jg(r)}`]
        };
      let s;
      try {
        s = await r.json();
      } catch {
        return { valid: !1, errors: ["validate returned a body that is not JSON"] };
      }
      const d = s;
      return {
        valid: d.valid === !0,
        errors: Array.isArray(d.errors) ? d.errors.map(String) : []
      };
    }
  };
}
function Kg(i) {
  return i instanceof Error ? i.message : String(i);
}
async function Jg(i) {
  try {
    return (await i.text()).slice(0, 200);
  } catch {
    return "(no body)";
  }
}
function $g(i, f) {
  const r = new Set(f);
  return i.filter((s) => r.has(s.source) || r.has(s.target)).map((s) => s.id);
}
function kg(i, f, r) {
  const s = /* @__PURE__ */ new Set();
  for (let d = 0; d <= r && d < f.length; d += 1)
    for (const m of f[d]) s.add(m);
  return i.filter((d) => !s.has(d));
}
class Wg extends Error {
  constructor(r) {
    super(
      `The replay never created ${r.join(", ")}, so ${r.length === 1 ? "it" : "they"} would appear in every screenshot including the first. Refusing to photograph a lesson that would silently show the finished graph on step one.`
    );
    Ku(this, "refs");
    this.name = "UnboundRefError", this.refs = r;
  }
}
async function Fg(i, f) {
  const { capture: r, graph: s, bindings: d, onProgress: m, signal: b } = f, S = i.flatMap((H) => H.introduces).filter((H) => !d.has(H));
  if (S.length > 0) throw new Wg([...new Set(S)]);
  const v = s.nodes.map((H) => H.id), E = i.map((H) => H.introduces.map((B) => d.get(B))), C = /* @__PURE__ */ new Map();
  await r.prepare(v.length);
  try {
    for (const [H, B] of i.entries()) {
      if (b != null && b.aborted) break;
      const x = kg(v, E, H);
      C.set(B.id, await r.capture({
        nodes: x,
        edges: $g(s.edges, x)
      })), m == null || m(B.id, H);
    }
  } finally {
    r.release();
  }
  return C;
}
function Ig(i, f) {
  if (i.match(/^[a-z]+:\/\//i))
    return i;
  if (i.match(/^\/\//))
    return window.location.protocol + i;
  if (i.match(/^[a-z]+:/i))
    return i;
  const r = document.implementation.createHTMLDocument(), s = r.createElement("base"), d = r.createElement("a");
  return r.head.appendChild(s), r.body.appendChild(d), f && (s.href = f), d.href = i, d.href;
}
const Pg = /* @__PURE__ */ (() => {
  let i = 0;
  const f = () => (
    // eslint-disable-next-line no-bitwise
    `0000${(Math.random() * 36 ** 4 << 0).toString(36)}`.slice(-4)
  );
  return () => (i += 1, `u${f()}${i}`);
})();
function _l(i) {
  const f = [];
  for (let r = 0, s = i.length; r < s; r++)
    f.push(i[r]);
  return f;
}
let Ra = null;
function nh(i = {}) {
  return Ra || (i.includeStyleProperties ? (Ra = i.includeStyleProperties, Ra) : (Ra = _l(window.getComputedStyle(document.documentElement)), Ra));
}
function Ju(i, f) {
  const s = (i.ownerDocument.defaultView || window).getComputedStyle(i).getPropertyValue(f);
  return s ? parseFloat(s.replace("px", "")) : 0;
}
function t0(i) {
  const f = Ju(i, "border-left-width"), r = Ju(i, "border-right-width");
  return i.clientWidth + f + r;
}
function e0(i) {
  const f = Ju(i, "border-top-width"), r = Ju(i, "border-bottom-width");
  return i.clientHeight + f + r;
}
function uh(i, f = {}) {
  const r = f.width || t0(i), s = f.height || e0(i);
  return { width: r, height: s };
}
function l0() {
  let i, f;
  try {
    f = process;
  } catch {
  }
  const r = f && f.env ? f.env.devicePixelRatio : null;
  return r && (i = parseInt(r, 10), Number.isNaN(i) && (i = 1)), i || window.devicePixelRatio || 1;
}
const de = 16384;
function a0(i) {
  (i.width > de || i.height > de) && (i.width > de && i.height > de ? i.width > i.height ? (i.height *= de / i.width, i.width = de) : (i.width *= de / i.height, i.height = de) : i.width > de ? (i.height *= de / i.width, i.width = de) : (i.width *= de / i.height, i.height = de));
}
function n0(i, f = {}) {
  return i.toBlob ? new Promise((r) => {
    i.toBlob(r, f.type ? f.type : "image/png", f.quality ? f.quality : 1);
  }) : new Promise((r) => {
    const s = window.atob(i.toDataURL(f.type ? f.type : void 0, f.quality ? f.quality : void 0).split(",")[1]), d = s.length, m = new Uint8Array(d);
    for (let b = 0; b < d; b += 1)
      m[b] = s.charCodeAt(b);
    r(new Blob([m], {
      type: f.type ? f.type : "image/png"
    }));
  });
}
function $u(i) {
  return new Promise((f, r) => {
    const s = new Image();
    s.onload = () => {
      s.decode().then(() => {
        requestAnimationFrame(() => f(s));
      });
    }, s.onerror = r, s.crossOrigin = "anonymous", s.decoding = "async", s.src = i;
  });
}
async function u0(i) {
  return Promise.resolve().then(() => new XMLSerializer().serializeToString(i)).then(encodeURIComponent).then((f) => `data:image/svg+xml;charset=utf-8,${f}`);
}
async function i0(i, f, r) {
  const s = "http://www.w3.org/2000/svg", d = document.createElementNS(s, "svg"), m = document.createElementNS(s, "foreignObject");
  return d.setAttribute("width", `${f}`), d.setAttribute("height", `${r}`), d.setAttribute("viewBox", `0 0 ${f} ${r}`), m.setAttribute("width", "100%"), m.setAttribute("height", "100%"), m.setAttribute("x", "0"), m.setAttribute("y", "0"), m.setAttribute("externalResourcesRequired", "true"), d.appendChild(m), m.appendChild(i), u0(d);
}
const ee = (i, f) => {
  if (i instanceof f)
    return !0;
  const r = Object.getPrototypeOf(i);
  return r === null ? !1 : r.constructor.name === f.name || ee(r, f);
};
function c0(i) {
  const f = i.getPropertyValue("content");
  return `${i.cssText} content: '${f.replace(/'|"/g, "")}';`;
}
function f0(i, f) {
  return nh(f).map((r) => {
    const s = i.getPropertyValue(r), d = i.getPropertyPriority(r);
    return `${r}: ${s}${d ? " !important" : ""};`;
  }).join(" ");
}
function s0(i, f, r, s) {
  const d = `.${i}:${f}`, m = r.cssText ? c0(r) : f0(r, s);
  return document.createTextNode(`${d}{${m}}`);
}
function Vd(i, f, r, s) {
  const d = window.getComputedStyle(i, r), m = d.getPropertyValue("content");
  if (m === "" || m === "none")
    return;
  const b = Pg();
  try {
    f.className = `${f.className} ${b}`;
  } catch {
    return;
  }
  const S = document.createElement("style");
  S.appendChild(s0(b, r, d, s)), f.appendChild(S);
}
function o0(i, f, r) {
  Vd(i, f, ":before", r), Vd(i, f, ":after", r);
}
const Zd = "application/font-woff", Kd = "image/jpeg", r0 = {
  woff: Zd,
  woff2: Zd,
  ttf: "application/font-truetype",
  eot: "application/vnd.ms-fontobject",
  png: "image/png",
  jpg: Kd,
  jpeg: Kd,
  gif: "image/gif",
  tiff: "image/tiff",
  svg: "image/svg+xml",
  webp: "image/webp"
};
function d0(i) {
  const f = /\.([^./]*?)$/g.exec(i);
  return f ? f[1] : "";
}
function Of(i) {
  const f = d0(i).toLowerCase();
  return r0[f] || "";
}
function h0(i) {
  return i.split(/,/)[1];
}
function zf(i) {
  return i.search(/^(data:)/) !== -1;
}
function m0(i, f) {
  return `data:${f};base64,${i}`;
}
async function ih(i, f, r) {
  const s = await fetch(i, f);
  if (s.status === 404)
    throw new Error(`Resource "${s.url}" not found`);
  const d = await s.blob();
  return new Promise((m, b) => {
    const S = new FileReader();
    S.onerror = b, S.onloadend = () => {
      try {
        m(r({ res: s, result: S.result }));
      } catch (v) {
        b(v);
      }
    }, S.readAsDataURL(d);
  });
}
const Tf = {};
function y0(i, f, r) {
  let s = i.replace(/\?.*/, "");
  return r && (s = i), /ttf|otf|eot|woff2?/i.test(s) && (s = s.replace(/.*\//, "")), f ? `[${f}]${s}` : s;
}
async function Df(i, f, r) {
  const s = y0(i, f, r.includeQueryParams);
  if (Tf[s] != null)
    return Tf[s];
  r.cacheBust && (i += (/\?/.test(i) ? "&" : "?") + (/* @__PURE__ */ new Date()).getTime());
  let d;
  try {
    const m = await ih(i, r.fetchRequestInit, ({ res: b, result: S }) => (f || (f = b.headers.get("Content-Type") || ""), h0(S)));
    d = m0(m, f);
  } catch (m) {
    d = r.imagePlaceholder || "";
    let b = `Failed to fetch resource: ${i}`;
    m && (b = typeof m == "string" ? m : m.message), b && console.warn(b);
  }
  return Tf[s] = d, d;
}
async function g0(i) {
  const f = i.toDataURL();
  return f === "data:," ? i.cloneNode(!1) : $u(f);
}
async function v0(i, f) {
  if (i.currentSrc) {
    const m = document.createElement("canvas"), b = m.getContext("2d");
    m.width = i.clientWidth, m.height = i.clientHeight, b == null || b.drawImage(i, 0, 0, m.width, m.height);
    const S = m.toDataURL();
    return $u(S);
  }
  const r = i.poster, s = Of(r), d = await Df(r, s, f);
  return $u(d);
}
async function p0(i, f) {
  var r;
  try {
    if (!((r = i == null ? void 0 : i.contentDocument) === null || r === void 0) && r.body)
      return await ku(i.contentDocument.body, f, !0);
  } catch {
  }
  return i.cloneNode(!1);
}
async function S0(i, f) {
  return ee(i, HTMLCanvasElement) ? g0(i) : ee(i, HTMLVideoElement) ? v0(i, f) : ee(i, HTMLIFrameElement) ? p0(i, f) : i.cloneNode(ch(i));
}
const b0 = (i) => i.tagName != null && i.tagName.toUpperCase() === "SLOT", ch = (i) => i.tagName != null && i.tagName.toUpperCase() === "SVG";
async function E0(i, f, r) {
  var s, d;
  if (ch(f))
    return f;
  let m = [];
  return b0(i) && i.assignedNodes ? m = _l(i.assignedNodes()) : ee(i, HTMLIFrameElement) && (!((s = i.contentDocument) === null || s === void 0) && s.body) ? m = _l(i.contentDocument.body.childNodes) : m = _l(((d = i.shadowRoot) !== null && d !== void 0 ? d : i).childNodes), m.length === 0 || ee(i, HTMLVideoElement) || await m.reduce((b, S) => b.then(() => ku(S, r)).then((v) => {
    v && f.appendChild(v);
  }), Promise.resolve()), f;
}
function T0(i, f, r) {
  const s = f.style;
  if (!s)
    return;
  const d = window.getComputedStyle(i);
  d.cssText ? (s.cssText = d.cssText, s.transformOrigin = d.transformOrigin) : nh(r).forEach((m) => {
    let b = d.getPropertyValue(m);
    m === "font-size" && b.endsWith("px") && (b = `${Math.floor(parseFloat(b.substring(0, b.length - 2))) - 0.1}px`), ee(i, HTMLIFrameElement) && m === "display" && b === "inline" && (b = "block"), m === "d" && f.getAttribute("d") && (b = `path(${f.getAttribute("d")})`), s.setProperty(m, b, d.getPropertyPriority(m));
  });
}
function z0(i, f) {
  ee(i, HTMLTextAreaElement) && (f.innerHTML = i.value), ee(i, HTMLInputElement) && f.setAttribute("value", i.value);
}
function _0(i, f) {
  if (ee(i, HTMLSelectElement)) {
    const s = Array.from(f.children).find((d) => i.value === d.getAttribute("value"));
    s && s.setAttribute("selected", "");
  }
}
function A0(i, f, r) {
  return ee(f, Element) && (T0(i, f, r), o0(i, f, r), z0(i, f), _0(i, f)), f;
}
async function M0(i, f) {
  const r = i.querySelectorAll ? i.querySelectorAll("use") : [];
  if (r.length === 0)
    return i;
  const s = {};
  for (let m = 0; m < r.length; m++) {
    const S = r[m].getAttribute("xlink:href");
    if (S) {
      const v = i.querySelector(S), E = document.querySelector(S);
      !v && E && !s[S] && (s[S] = await ku(E, f, !0));
    }
  }
  const d = Object.values(s);
  if (d.length) {
    const m = "http://www.w3.org/1999/xhtml", b = document.createElementNS(m, "svg");
    b.setAttribute("xmlns", m), b.style.position = "absolute", b.style.width = "0", b.style.height = "0", b.style.overflow = "hidden", b.style.display = "none";
    const S = document.createElementNS(m, "defs");
    b.appendChild(S);
    for (let v = 0; v < d.length; v++)
      S.appendChild(d[v]);
    i.appendChild(b);
  }
  return i;
}
async function ku(i, f, r) {
  return !r && f.filter && !f.filter(i) ? null : Promise.resolve(i).then((s) => S0(s, f)).then((s) => E0(i, s, f)).then((s) => A0(i, s, f)).then((s) => M0(s, f));
}
const fh = /url\((['"]?)([^'"]+?)\1\)/g, O0 = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g, D0 = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;
function U0(i) {
  const f = i.replace(/([.*+?^${}()|\[\]\/\\])/g, "\\$1");
  return new RegExp(`(url\\(['"]?)(${f})(['"]?\\))`, "g");
}
function R0(i) {
  const f = [];
  return i.replace(fh, (r, s, d) => (f.push(d), r)), f.filter((r) => !zf(r));
}
async function C0(i, f, r, s, d) {
  try {
    const m = r ? Ig(f, r) : f, b = Of(f);
    let S;
    return d || (S = await Df(m, b, s)), i.replace(U0(f), `$1${S}$3`);
  } catch {
  }
  return i;
}
function H0(i, { preferredFontFormat: f }) {
  return f ? i.replace(D0, (r) => {
    for (; ; ) {
      const [s, , d] = O0.exec(r) || [];
      if (!d)
        return "";
      if (d === f)
        return `src: ${s};`;
    }
  }) : i;
}
function sh(i) {
  return i.search(fh) !== -1;
}
async function oh(i, f, r) {
  if (!sh(i))
    return i;
  const s = H0(i, r);
  return R0(s).reduce((m, b) => m.then((S) => C0(S, b, f, r)), Promise.resolve(s));
}
async function Ca(i, f, r) {
  var s;
  const d = (s = f.style) === null || s === void 0 ? void 0 : s.getPropertyValue(i);
  if (d) {
    const m = await oh(d, null, r);
    return f.style.setProperty(i, m, f.style.getPropertyPriority(i)), !0;
  }
  return !1;
}
async function x0(i, f) {
  await Ca("background", i, f) || await Ca("background-image", i, f), await Ca("mask", i, f) || await Ca("-webkit-mask", i, f) || await Ca("mask-image", i, f) || await Ca("-webkit-mask-image", i, f);
}
async function N0(i, f) {
  const r = ee(i, HTMLImageElement);
  if (!(r && !zf(i.src)) && !(ee(i, SVGImageElement) && !zf(i.href.baseVal)))
    return;
  const s = r ? i.src : i.href.baseVal, d = await Df(s, Of(s), f);
  await new Promise((m, b) => {
    i.onload = m, i.onerror = f.onImageErrorHandler ? (...v) => {
      try {
        m(f.onImageErrorHandler(...v));
      } catch (E) {
        b(E);
      }
    } : b;
    const S = i;
    S.decode && (S.decode = m), S.loading === "lazy" && (S.loading = "eager"), r ? (i.srcset = "", i.src = d) : i.href.baseVal = d;
  });
}
async function q0(i, f) {
  const s = _l(i.childNodes).map((d) => rh(d, f));
  await Promise.all(s).then(() => i);
}
async function rh(i, f) {
  ee(i, Element) && (await x0(i, f), await N0(i, f), await q0(i, f));
}
function B0(i, f) {
  const { style: r } = i;
  f.backgroundColor && (r.backgroundColor = f.backgroundColor), f.width && (r.width = `${f.width}px`), f.height && (r.height = `${f.height}px`);
  const s = f.style;
  return s != null && Object.keys(s).forEach((d) => {
    r[d] = s[d];
  }), i;
}
const Jd = {};
async function $d(i) {
  let f = Jd[i];
  if (f != null)
    return f;
  const s = await (await fetch(i)).text();
  return f = { url: i, cssText: s }, Jd[i] = f, f;
}
async function kd(i, f) {
  let r = i.cssText;
  const s = /url\(["']?([^"')]+)["']?\)/g, m = (r.match(/url\([^)]+\)/g) || []).map(async (b) => {
    let S = b.replace(s, "$1");
    return S.startsWith("https://") || (S = new URL(S, i.url).href), ih(S, f.fetchRequestInit, ({ result: v }) => (r = r.replace(b, `url(${v})`), [b, v]));
  });
  return Promise.all(m).then(() => r);
}
function Wd(i) {
  if (i == null)
    return [];
  const f = [], r = /(\/\*[\s\S]*?\*\/)/gi;
  let s = i.replace(r, "");
  const d = new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})", "gi");
  for (; ; ) {
    const v = d.exec(s);
    if (v === null)
      break;
    f.push(v[0]);
  }
  s = s.replace(d, "");
  const m = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi, b = "((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})", S = new RegExp(b, "gi");
  for (; ; ) {
    let v = m.exec(s);
    if (v === null) {
      if (v = S.exec(s), v === null)
        break;
      m.lastIndex = S.lastIndex;
    } else
      S.lastIndex = m.lastIndex;
    f.push(v[0]);
  }
  return f;
}
async function j0(i, f) {
  const r = [], s = [];
  return i.forEach((d) => {
    if ("cssRules" in d)
      try {
        _l(d.cssRules || []).forEach((m, b) => {
          if (m.type === CSSRule.IMPORT_RULE) {
            let S = b + 1;
            const v = m.href, E = $d(v).then((C) => kd(C, f)).then((C) => Wd(C).forEach((H) => {
              try {
                d.insertRule(H, H.startsWith("@import") ? S += 1 : d.cssRules.length);
              } catch (B) {
                console.error("Error inserting rule from remote css", {
                  rule: H,
                  error: B
                });
              }
            })).catch((C) => {
              console.error("Error loading remote css", C.toString());
            });
            s.push(E);
          }
        });
      } catch (m) {
        const b = i.find((S) => S.href == null) || document.styleSheets[0];
        d.href != null && s.push($d(d.href).then((S) => kd(S, f)).then((S) => Wd(S).forEach((v) => {
          b.insertRule(v, b.cssRules.length);
        })).catch((S) => {
          console.error("Error loading remote stylesheet", S);
        })), console.error("Error inlining remote css file", m);
      }
  }), Promise.all(s).then(() => (i.forEach((d) => {
    if ("cssRules" in d)
      try {
        _l(d.cssRules || []).forEach((m) => {
          r.push(m);
        });
      } catch (m) {
        console.error(`Error while reading CSS rules from ${d.href}`, m);
      }
  }), r));
}
function Y0(i) {
  return i.filter((f) => f.type === CSSRule.FONT_FACE_RULE).filter((f) => sh(f.style.getPropertyValue("src")));
}
async function G0(i, f) {
  if (i.ownerDocument == null)
    throw new Error("Provided element is not within a Document");
  const r = _l(i.ownerDocument.styleSheets), s = await j0(r, f);
  return Y0(s);
}
function dh(i) {
  return i.trim().replace(/["']/g, "");
}
function L0(i) {
  const f = /* @__PURE__ */ new Set();
  function r(s) {
    (s.style.fontFamily || getComputedStyle(s).fontFamily).split(",").forEach((m) => {
      f.add(dh(m));
    }), Array.from(s.children).forEach((m) => {
      m instanceof HTMLElement && r(m);
    });
  }
  return r(i), f;
}
async function X0(i, f) {
  const r = await G0(i, f), s = L0(i);
  return (await Promise.all(r.filter((m) => s.has(dh(m.style.fontFamily))).map((m) => {
    const b = m.parentStyleSheet ? m.parentStyleSheet.href : null;
    return oh(m.cssText, b, f);
  }))).join(`
`);
}
async function w0(i, f) {
  const r = f.fontEmbedCSS != null ? f.fontEmbedCSS : f.skipFonts ? null : await X0(i, f);
  if (r) {
    const s = document.createElement("style"), d = document.createTextNode(r);
    s.appendChild(d), i.firstChild ? i.insertBefore(s, i.firstChild) : i.appendChild(s);
  }
}
async function Q0(i, f = {}) {
  const { width: r, height: s } = uh(i, f), d = await ku(i, f, !0);
  return await w0(d, f), await rh(d, f), B0(d, f), await i0(d, r, s);
}
async function V0(i, f = {}) {
  const { width: r, height: s } = uh(i, f), d = await Q0(i, f), m = await $u(d), b = document.createElement("canvas"), S = b.getContext("2d"), v = f.pixelRatio || l0(), E = f.canvasWidth || r, C = f.canvasHeight || s;
  return b.width = E * v, b.height = C * v, f.skipAutoScale || a0(b), b.style.width = `${E}`, b.style.height = `${C}`, f.backgroundColor && (S.fillStyle = f.backgroundColor, S.fillRect(0, 0, b.width, b.height)), S.drawImage(m, 0, 0, b.width, b.height), b;
}
async function Z0(i, f = {}) {
  const r = await V0(i, f);
  return await n0(r);
}
function K0(i, f, r) {
  const s = i.filter((H) => H.width > 0 && H.height > 0);
  if (s.length === 0) return null;
  let d = 1 / 0, m = 1 / 0, b = -1 / 0, S = -1 / 0;
  for (const H of s)
    d = Math.min(d, H.x), m = Math.min(m, H.y), b = Math.max(b, H.x + H.width), S = Math.max(S, H.y + H.height);
  d = d - f.x - r.margin, m = m - f.y - r.margin, b = b - f.x + r.margin, S = S - f.y + r.margin, d = Math.max(0, d), m = Math.max(0, m), b = Math.min(f.width, b), S = Math.min(f.height, S);
  const v = r.pixelRatio, E = Math.round(d * v), C = Math.round(m * v);
  return {
    x: E,
    y: C,
    width: Math.round(b * v) - E,
    height: Math.round(S * v) - C
  };
}
function J0(i, f = document) {
  const r = [];
  for (const d of i)
    for (const m of f.querySelectorAll(d))
      m.style && (r.push({
        element: m,
        value: m.style.getPropertyValue("visibility"),
        priority: m.style.getPropertyPriority("visibility")
      }), m.style.setProperty("visibility", "hidden", "important"));
  let s = !1;
  return () => {
    if (!s) {
      s = !0;
      for (const { element: d, value: m, priority: b } of r)
        m ? d.style.setProperty("visibility", m, b) : d.style.removeProperty("visibility");
    }
  };
}
const $0 = ".react-flow", Fd = ".react-flow__node", k0 = ".react-flow__edge", W0 = ".react-flow__controls-fitview", F0 = ".react-flow__controls, .react-flow__minimap, .react-flow__attribution, .react-flow__background", I0 = {
  margin: 32,
  pixelRatio: 2,
  maxAttempts: 6
};
class zl extends Error {
}
function P0(i = {}) {
  const f = { ...I0, ...i };
  let r = null, s = null;
  return {
    async prepare(d) {
      const m = Id();
      if (document.visibilityState !== "visible")
        throw new zl(
          "The editor tab has to be visible to photograph the canvas: a background tab is never measured, so the picture would be missing nodes."
        );
      for (let b = 0; b < f.maxAttempts; b += 1) {
        tv(), await Pd();
        const S = [...document.querySelectorAll(Fd)];
        if (S.length !== d) continue;
        const v = S.map((C) => th(C.getBoundingClientRect()));
        if (v.some((C) => C.width === 0 || C.height === 0)) continue;
        const E = th(m.getBoundingClientRect());
        if (ev(v, E) && (r = K0(v, E, f), r))
          return;
      }
      throw new zl(
        `Could not get all ${d} nodes on screen after ${f.maxAttempts} attempts. The canvas may be under load, or the graph may be too large for the minimum zoom.`
      );
    },
    async capture(d) {
      const m = Id();
      if (!r) throw new zl("capture() was called before prepare()");
      const b = s = J0([
        ...d.nodes.map((S) => `${Fd}[data-id="${eh(S)}"]`),
        ...d.edges.map((S) => `${k0}[data-id="${eh(S)}"]`)
      ]);
      await Pd();
      try {
        const S = await Z0(m, {
          pixelRatio: f.pixelRatio,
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
          filter: (v) => !(v instanceof Element) || !v.matches(F0)
        });
        if (!S) throw new zl("the canvas produced no image");
        return await lv(S, r);
      } finally {
        b(), s = null;
      }
    },
    release() {
      s == null || s(), s = null;
    }
  };
}
function Id() {
  const i = document.querySelector($0);
  if (!i) throw new zl("no canvas on the page");
  return i;
}
function tv() {
  var i;
  (i = document.querySelector(W0)) == null || i.click();
}
function Pd() {
  return new Promise((i) => {
    requestAnimationFrame(() => requestAnimationFrame(() => i()));
  });
}
function th(i) {
  return { x: i.x, y: i.y, width: i.width, height: i.height };
}
function ev(i, f) {
  return i.every(
    (s) => s.x >= f.x - 1 && s.y >= f.y - 1 && s.x + s.width <= f.x + f.width + 1 && s.y + s.height <= f.y + f.height + 1
  );
}
function eh(i) {
  const f = CSS.escape;
  return f ? f(i) : i.replace(/["\\]/g, "\\$&");
}
async function lv(i, f) {
  const r = URL.createObjectURL(i);
  try {
    const s = await av(r), d = document.createElement("canvas");
    d.width = f.width, d.height = f.height;
    const m = d.getContext("2d");
    if (!m) throw new zl("could not get a 2d context to crop with");
    m.drawImage(
      s,
      f.x,
      f.y,
      f.width,
      f.height,
      0,
      0,
      f.width,
      f.height
    );
    const b = await nv(d);
    return {
      bytes: new Uint8Array(await b.arrayBuffer()),
      width: f.width,
      height: f.height
    };
  } finally {
    URL.revokeObjectURL(r);
  }
}
function av(i) {
  return new Promise((f, r) => {
    const s = new Image();
    s.onload = () => f(s), s.onerror = () => r(new zl("the captured image would not decode")), s.src = i;
  });
}
function nv(i) {
  return new Promise((f, r) => {
    i.toBlob((s) => {
      s ? f(s) : r(new zl("the cropped image would not encode"));
    }, "image/png");
  });
}
const uv = (i) => new Promise((f) => setTimeout(f, i));
async function iv(i, f) {
  const { graph: r, validate: s, onProgress: d, signal: m, paceMs: b, pace: S = uv } = f, v = [], E = f.bindings ?? /* @__PURE__ */ new Map();
  d == null || d({ phase: "clearing" }), r.apply([{ op: "clear_graph" }]);
  for (const C of i) {
    if (m != null && m.aborted) break;
    d == null || d({ phase: "applying", stepId: C.id, stepIndex: C.index });
    const H = jg(C.ops, E), B = r.apply(H);
    Yg(H, B, E);
    const x = B.results.filter((w) => !w.ok).map((w) => ({ index: w.index, op: H[w.index], error: w.error ?? "refused" })), Y = {
      attemptedAt: (/* @__PURE__ */ new Date()).toISOString(),
      applied: { ok: B.results.length - x.length, failed: x },
      outcome: "ok"
    };
    if (x.length > 0) {
      Y.outcome = "hard-fail", v.push(Y), d == null || d({ phase: "done", stepId: C.id, stepIndex: C.index });
      break;
    }
    if (C.checkpoint.kind !== "skip") {
      d == null || d({ phase: "checking", stepId: C.id, stepIndex: C.index });
      const w = await s.validate(r.snapshot());
      if (Y.validate = w, !w.valid && C.checkpoint.kind !== "may-fail") {
        Y.outcome = "hard-fail", v.push(Y), d == null || d({ phase: "done", stepId: C.id, stepIndex: C.index });
        break;
      }
    }
    v.push(Y), d == null || d({ phase: "done", stepId: C.id, stepIndex: C.index });
    const K = C === i[i.length - 1];
    b && b > 0 && !K && !(m != null && m.aborted) && await S(b);
  }
  return v;
}
const cv = ig, fv = gg, sv = 900;
function ov({ api: i, t: f }) {
  const [r, s] = Zt.useState(!1), [d, m] = Zt.useState({}), [b, S] = Zt.useState(null), [v, E] = Zt.useState(/* @__PURE__ */ new Map()), C = Zt.useMemo(
    () => Lg({ graph: cv, draft: fv }),
    []
  );
  async function H() {
    s(!0), S(null), m({});
    try {
      const x = Vg(i);
      if (!x.location().atTopLevel) {
        i.ui.toast(f("replay.blocked"), "warning");
        return;
      }
      if (C.issues.length > 0) {
        i.ui.toast(f("replay.compileFailed", { first: C.issues[0].message }), "error");
        return;
      }
      const Y = x.snapshot();
      if (Y.nodes.length > 0 || Y.edges.length > 0) {
        const V = await Qg(i, Y, /* @__PURE__ */ new Date());
        if (!V.ok) {
          i.ui.toast(f("replay.backupFailed", { error: V.error }), "error");
          return;
        }
        i.ui.toast(f("replay.backedUp", { name: V.name }), "info");
      }
      const K = C.steps.map((V) => ({
        id: V.id,
        index: V.index,
        ops: V.ops,
        checkpoint: V.checkpoint
      })), w = /* @__PURE__ */ new Map(), ct = await iv(K, {
        graph: x,
        bindings: w,
        validate: Zg(i),
        // Watchable, not fast. The verification passes run the same walk with
        // no pace at all; here the pause IS the feature.
        paceMs: sv,
        onProgress: (V) => {
          if (V.phase === "clearing" || !V.stepId) return;
          const Ot = V.stepId, Xt = V.phase === "done" ? "ok" : V.phase === "checking" ? "checking" : "applying";
          m((Ht) => ({ ...Ht, [Ot]: Ht[Ot] === "failed" ? "failed" : Xt }));
        }
      });
      ct.forEach((V, Ot) => {
        if (V.outcome === "hard-fail") {
          const Xt = C.steps[Ot].id;
          m((Ht) => ({ ...Ht, [Xt]: "failed" }));
        }
      });
      const ft = ct.filter((V) => V.outcome === "ok").length;
      S(f("replay.finished", { ok: ft, total: C.steps.length })), ft === C.steps.length && await B(x.snapshot(), w);
    } catch (x) {
      x instanceof ah ? i.ui.toast(f("replay.blocked"), "warning") : i.ui.toast(String(x instanceof Error ? x.message : x), "error");
    } finally {
      s(!1);
    }
  }
  async function B(x, Y) {
    const K = P0();
    try {
      const w = await Fg(
        C.steps.map((ft) => ({ id: ft.id, introduces: ft.introduces })),
        {
          capture: K,
          graph: x,
          bindings: Y,
          onProgress: (ft, V) => S(f("shot.taking", { n: V + 1, total: C.steps.length }))
        }
      ), ct = /* @__PURE__ */ new Map();
      for (const [ft, V] of w) ct.set(ft, rv(V));
      E((ft) => {
        for (const V of ft.values()) URL.revokeObjectURL(V);
        return ct;
      }), S(f("shot.done", { n: ct.size }));
    } catch (w) {
      i.ui.toast(f("shot.failed", { error: w instanceof Error ? w.message : String(w) }), "error");
    } finally {
      K.release();
    }
  }
  return /* @__PURE__ */ it.jsxs("section", { className: "sl-replay", children: [
    /* @__PURE__ */ it.jsx("button", { className: "sl-primary", onClick: H, disabled: r, children: f(r ? "replay.running" : "replay.run") }),
    /* @__PURE__ */ it.jsx("p", { className: "sl-subtitle", children: f("replay.subtitle") }),
    /* @__PURE__ */ it.jsx("ol", { className: "sl-steps", children: C.steps.map((x) => /* @__PURE__ */ it.jsx(
      dv,
      {
        step: x,
        state: d[x.id] ?? "pending",
        shot: v.get(x.id),
        t: f
      },
      x.id
    )) }),
    b && /* @__PURE__ */ it.jsx("p", { className: "sl-note", "data-tone": "ok", children: b })
  ] });
}
function rv(i) {
  return URL.createObjectURL(new Blob([i.bytes.slice().buffer], { type: "image/png" }));
}
function dv({ step: i, state: f, shot: r, t: s }) {
  const d = i.checkpoint.kind === "run" ? s("step.milestone") : i.checkpoint.kind === "may-fail" ? s("step.mayFail") : null;
  return /* @__PURE__ */ it.jsxs("li", { className: "sl-step", "data-state": f, children: [
    /* @__PURE__ */ it.jsx("span", { className: "sl-step-index", children: i.index }),
    /* @__PURE__ */ it.jsxs("span", { className: "sl-step-title", children: [
      i.title,
      d && /* @__PURE__ */ it.jsx("em", { className: "sl-step-badge", children: d })
    ] }),
    /* @__PURE__ */ it.jsx("span", { className: "sl-step-state", children: r ? /* @__PURE__ */ it.jsx("a", { className: "sl-shot", href: r, target: "_blank", rel: "noreferrer", children: s("shot.open") }) : s(`step.${f}`) })
  ] });
}
function hv({ api: i, onClose: f }) {
  const r = Zt.useMemo(() => Mf(Af()), []), [s, d] = Zt.useState(0);
  Zt.useEffect(() => i.graph.onGraphChanged(() => d((H) => H + 1)), [i]);
  const m = Zt.useMemo(() => i.graph.getGraph(), [i, s]), b = Zt.useMemo(() => i.graph.getView(), [i, s]), S = Zt.useMemo(() => i.graph.getNodeDefinitions().length, [i, s]), v = m.nodes.length, E = m.edges.length, C = v === 0 && E === 0;
  return /* @__PURE__ */ it.jsxs("div", { className: "sl-root", children: [
    /* @__PURE__ */ it.jsxs("div", { className: "sl-header", children: [
      /* @__PURE__ */ it.jsxs("div", { children: [
        /* @__PURE__ */ it.jsx("h2", { className: "sl-title", children: r("panel.title") }),
        /* @__PURE__ */ it.jsx("p", { className: "sl-subtitle", children: r("panel.subtitle") })
      ] }),
      /* @__PURE__ */ it.jsx("button", { className: "sl-close", onClick: f, "aria-label": "close", title: "close", children: "✕" })
    ] }),
    /* @__PURE__ */ it.jsxs("dl", { className: "sl-facts", children: [
      /* @__PURE__ */ it.jsx("dt", { children: r("status.apiVersion") }),
      /* @__PURE__ */ it.jsx("dd", { children: i.apiVersion }),
      /* @__PURE__ */ it.jsx("dt", { children: r("status.nodeTypes") }),
      /* @__PURE__ */ it.jsx("dd", { children: S }),
      /* @__PURE__ */ it.jsx("dt", { children: r("status.graph") }),
      /* @__PURE__ */ it.jsx("dd", { children: r("status.graphCount", { nodes: v, edges: E }) }),
      /* @__PURE__ */ it.jsx("dt", { children: r("status.location") }),
      /* @__PURE__ */ it.jsx("dd", { children: b.atTopLevel ? r("status.atTopLevel") : r("status.insideBlock", { path: b.path.map((H) => H.name).join(" > ") }) })
    ] }),
    /* @__PURE__ */ it.jsx("p", { className: "sl-note", "data-tone": C ? "ok" : "warn", children: r(C ? "canvas.empty" : "canvas.busyWarning") }),
    /* @__PURE__ */ it.jsx(ov, { api: i, t: r })
  ] });
}
function mv({ api: i, host: f }) {
  const [r, s] = Zt.useState(!0);
  return Zt.useEffect(() => {
    f.style.display = r ? "" : "none";
  }, [f, r]), Zt.useEffect(() => i.ui.addToolbarButton({
    id: Wy,
    icon: "◈",
    tooltip: Mf(Af())("toolbar.tooltip"),
    onClick: () => s((m) => !m)
  }), [i]), r ? /* @__PURE__ */ it.jsx(hv, { api: i, onClose: () => s(!1) }) : null;
}
const gv = (i) => {
  const f = Mf(Af());
  if (i.apiVersion < Xd || typeof i.graph.getView != "function") {
    i.ui.toast(
      f("gate.tooOld", { required: Xd, actual: i.apiVersion }),
      "error"
    );
    return;
  }
  const r = i.ui.addFloatingWidget({ id: "main" });
  r.setAttribute("aria-label", f("panel.title")), ky.createRoot(r).render(
    /* @__PURE__ */ it.jsx(Zt.StrictMode, { children: /* @__PURE__ */ it.jsx(mv, { api: i, host: r }) })
  );
};
export {
  gv as default
};
