(function(){"use strict";try{if(typeof document<"u"){var a=document.createElement("style");a.appendChild(document.createTextNode(".sl-root{--sl-gap: 12px;display:flex;flex-direction:column;gap:var(--sl-gap);padding:14px;font-family:var(--font-sans, system-ui, sans-serif);font-size:13px;line-height:1.6;color:var(--text-primary, #e6e6e6);background:var(--surface-panel, #1e1e22);border:1px solid var(--border-base, #3a3a40);border-radius:10px;width:340px;max-height:70vh;overflow-y:auto;box-shadow:0 8px 28px #00000059}.sl-header{display:flex;align-items:baseline;justify-content:space-between;gap:8px}.sl-title{font-size:14px;font-weight:600;margin:0}.sl-subtitle{margin:0;font-size:12px;color:var(--text-secondary, #a0a0a8)}.sl-close{background:none;border:none;cursor:pointer;padding:2px 6px;color:var(--text-secondary, #a0a0a8);font-size:15px;line-height:1;border-radius:4px}.sl-close:hover{background:var(--surface-hover, #2a2a30);color:var(--text-primary, #e6e6e6)}.sl-facts{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;margin:0}.sl-facts dt{color:var(--text-secondary, #a0a0a8);white-space:nowrap}.sl-facts dd{margin:0;font-variant-numeric:tabular-nums}.sl-note{margin:0;padding:8px 10px;border-radius:6px;font-size:12px;border-left:3px solid var(--border-base, #3a3a40);background:var(--surface-sunken, #17171a)}.sl-note[data-tone=warn]{border-left-color:var(--status-warning, #d8a13a)}.sl-note[data-tone=ok]{border-left-color:var(--status-success, #4a9d5f)}.sl-replay{display:flex;flex-direction:column;gap:8px}.sl-primary{padding:7px 12px;border-radius:6px;cursor:pointer;font-size:13px;font-weight:600;font-family:inherit;color:var(--text-on-accent, #0d0d0f);background:var(--accent-primary, #4ea8de);border:1px solid var(--accent-primary, #4ea8de)}.sl-primary:hover:not(:disabled){filter:brightness(1.08)}.sl-primary:disabled{opacity:.55;cursor:progress}.sl-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}.sl-step{display:grid;grid-template-columns:20px 1fr auto;align-items:baseline;gap:8px;padding:5px 8px;border-radius:5px;font-size:12px;background:var(--surface-sunken, #17171a);border-left:3px solid transparent}.sl-step[data-state=applying],.sl-step[data-state=checking]{border-left-color:var(--accent-primary, #4ea8de)}.sl-step[data-state=ok]{border-left-color:var(--status-success, #4a9d5f)}.sl-step[data-state=failed]{border-left-color:var(--status-error, #d05353)}.sl-step-index{color:var(--text-secondary, #a0a0a8);font-variant-numeric:tabular-nums}.sl-step-title{min-width:0}.sl-step-badge{margin-left:6px;padding:1px 5px;border-radius:3px;font-style:normal;font-size:10.5px;color:var(--text-secondary, #a0a0a8);border:1px solid var(--border-base, #3a3a40)}.sl-step-state{color:var(--text-secondary, #a0a0a8);white-space:nowrap}.sl-step[data-state=ok] .sl-step-state{color:var(--status-success, #4a9d5f)}.sl-step[data-state=failed] .sl-step-state{color:var(--status-error, #d05353)}")),document.head.appendChild(a)}}catch(e){console.error("vite-plugin-css-injected-by-js",e)}})();
var eh = Object.defineProperty;
var ah = (o, T, S) => T in o ? eh(o, T, { enumerable: !0, configurable: !0, writable: !0, value: S }) : o[T] = S;
var uf = (o, T, S) => ah(o, typeof T != "symbol" ? T + "" : T, S);
function uh(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o;
}
var nf = { exports: {} }, Su = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var pr;
function nh() {
  if (pr) return Su;
  pr = 1;
  var o = Symbol.for("react.transitional.element"), T = Symbol.for("react.fragment");
  function S(s, z, U) {
    var N = null;
    if (U !== void 0 && (N = "" + U), z.key !== void 0 && (N = "" + z.key), "key" in z) {
      U = {};
      for (var D in z)
        D !== "key" && (U[D] = z[D]);
    } else U = z;
    return z = U.ref, {
      $$typeof: o,
      type: s,
      key: N,
      ref: z !== void 0 ? z : null,
      props: U
    };
  }
  return Su.Fragment = T, Su.jsx = S, Su.jsxs = S, Su;
}
var Sr;
function ih() {
  return Sr || (Sr = 1, nf.exports = nh()), nf.exports;
}
var it = ih(), cf = { exports: {} }, K = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var br;
function ch() {
  if (br) return K;
  br = 1;
  var o = Symbol.for("react.transitional.element"), T = Symbol.for("react.portal"), S = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), z = Symbol.for("react.profiler"), U = Symbol.for("react.consumer"), N = Symbol.for("react.context"), D = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), R = Symbol.for("react.lazy"), H = Symbol.for("react.activity"), Y = Symbol.iterator;
  function B(r) {
    return r === null || typeof r != "object" ? null : (r = Y && r[Y] || r["@@iterator"], typeof r == "function" ? r : null);
  }
  var j = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, V = Object.assign, k = {};
  function ft(r, M, q) {
    this.props = r, this.context = M, this.refs = k, this.updater = q || j;
  }
  ft.prototype.isReactComponent = {}, ft.prototype.setState = function(r, M) {
    if (typeof r != "object" && typeof r != "function" && r != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, r, M, "setState");
  }, ft.prototype.forceUpdate = function(r) {
    this.updater.enqueueForceUpdate(this, r, "forceUpdate");
  };
  function Ot() {
  }
  Ot.prototype = ft.prototype;
  function bt(r, M, q) {
    this.props = r, this.context = M, this.refs = k, this.updater = q || j;
  }
  var Xt = bt.prototype = new Ot();
  Xt.constructor = bt, V(Xt, ft.prototype), Xt.isPureReactComponent = !0;
  var ol = Array.isArray;
  function Lt() {
  }
  var lt = { H: null, A: null, T: null, S: null }, Vt = Object.prototype.hasOwnProperty;
  function Al(r, M, q) {
    var G = q.ref;
    return {
      $$typeof: o,
      type: r,
      key: M,
      ref: G !== void 0 ? G : null,
      props: q
    };
  }
  function Qe(r, M) {
    return Al(r.type, M, r.props);
  }
  function Ol(r) {
    return typeof r == "object" && r !== null && r.$$typeof === o;
  }
  function Kt(r) {
    var M = { "=": "=0", ":": "=2" };
    return "$" + r.replace(/[=:]/g, function(q) {
      return M[q];
    });
  }
  var ze = /\/+/g;
  function Hl(r, M) {
    return typeof r == "object" && r !== null && r.key != null ? Kt("" + r.key) : M.toString(36);
  }
  function zl(r) {
    switch (r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw r.reason;
      default:
        switch (typeof r.status == "string" ? r.then(Lt, Lt) : (r.status = "pending", r.then(
          function(M) {
            r.status === "pending" && (r.status = "fulfilled", r.value = M);
          },
          function(M) {
            r.status === "pending" && (r.status = "rejected", r.reason = M);
          }
        )), r.status) {
          case "fulfilled":
            return r.value;
          case "rejected":
            throw r.reason;
        }
    }
    throw r;
  }
  function _(r, M, q, G, J) {
    var W = typeof r;
    (W === "undefined" || W === "boolean") && (r = null);
    var ct = !1;
    if (r === null) ct = !0;
    else
      switch (W) {
        case "bigint":
        case "string":
        case "number":
          ct = !0;
          break;
        case "object":
          switch (r.$$typeof) {
            case o:
            case T:
              ct = !0;
              break;
            case R:
              return ct = r._init, _(
                ct(r._payload),
                M,
                q,
                G,
                J
              );
          }
      }
    if (ct)
      return J = J(r), ct = G === "" ? "." + Hl(r, 0) : G, ol(J) ? (q = "", ct != null && (q = ct.replace(ze, "$&/") + "/"), _(J, M, q, "", function(Oa) {
        return Oa;
      })) : J != null && (Ol(J) && (J = Qe(
        J,
        q + (J.key == null || r && r.key === J.key ? "" : ("" + J.key).replace(
          ze,
          "$&/"
        ) + "/") + ct
      )), M.push(J)), 1;
    ct = 0;
    var Qt = G === "" ? "." : G + ":";
    if (ol(r))
      for (var Et = 0; Et < r.length; Et++)
        G = r[Et], W = Qt + Hl(G, Et), ct += _(
          G,
          M,
          q,
          W,
          J
        );
    else if (Et = B(r), typeof Et == "function")
      for (r = Et.call(r), Et = 0; !(G = r.next()).done; )
        G = G.value, W = Qt + Hl(G, Et++), ct += _(
          G,
          M,
          q,
          W,
          J
        );
    else if (W === "object") {
      if (typeof r.then == "function")
        return _(
          zl(r),
          M,
          q,
          G,
          J
        );
      throw M = String(r), Error(
        "Objects are not valid as a React child (found: " + (M === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : M) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ct;
  }
  function C(r, M, q) {
    if (r == null) return r;
    var G = [], J = 0;
    return _(r, G, "", "", function(W) {
      return M.call(q, W, J++);
    }), G;
  }
  function L(r) {
    if (r._status === -1) {
      var M = r._result;
      M = M(), M.then(
        function(q) {
          (r._status === 0 || r._status === -1) && (r._status = 1, r._result = q);
        },
        function(q) {
          (r._status === 0 || r._status === -1) && (r._status = 2, r._result = q);
        }
      ), r._status === -1 && (r._status = 0, r._result = M);
    }
    if (r._status === 1) return r._result.default;
    throw r._result;
  }
  var dt = typeof reportError == "function" ? reportError : function(r) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var M = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof r == "object" && r !== null && typeof r.message == "string" ? String(r.message) : String(r),
        error: r
      });
      if (!window.dispatchEvent(M)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", r);
      return;
    }
    console.error(r);
  }, mt = {
    map: C,
    forEach: function(r, M, q) {
      C(
        r,
        function() {
          M.apply(this, arguments);
        },
        q
      );
    },
    count: function(r) {
      var M = 0;
      return C(r, function() {
        M++;
      }), M;
    },
    toArray: function(r) {
      return C(r, function(M) {
        return M;
      }) || [];
    },
    only: function(r) {
      if (!Ol(r))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return r;
    }
  };
  return K.Activity = H, K.Children = mt, K.Component = ft, K.Fragment = S, K.Profiler = z, K.PureComponent = bt, K.StrictMode = s, K.Suspense = g, K.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = lt, K.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(r) {
      return lt.H.useMemoCache(r);
    }
  }, K.cache = function(r) {
    return function() {
      return r.apply(null, arguments);
    };
  }, K.cacheSignal = function() {
    return null;
  }, K.cloneElement = function(r, M, q) {
    if (r == null)
      throw Error(
        "The argument must be a React element, but you passed " + r + "."
      );
    var G = V({}, r.props), J = r.key;
    if (M != null)
      for (W in M.key !== void 0 && (J = "" + M.key), M)
        !Vt.call(M, W) || W === "key" || W === "__self" || W === "__source" || W === "ref" && M.ref === void 0 || (G[W] = M[W]);
    var W = arguments.length - 2;
    if (W === 1) G.children = q;
    else if (1 < W) {
      for (var ct = Array(W), Qt = 0; Qt < W; Qt++)
        ct[Qt] = arguments[Qt + 2];
      G.children = ct;
    }
    return Al(r.type, J, G);
  }, K.createContext = function(r) {
    return r = {
      $$typeof: N,
      _currentValue: r,
      _currentValue2: r,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, r.Provider = r, r.Consumer = {
      $$typeof: U,
      _context: r
    }, r;
  }, K.createElement = function(r, M, q) {
    var G, J = {}, W = null;
    if (M != null)
      for (G in M.key !== void 0 && (W = "" + M.key), M)
        Vt.call(M, G) && G !== "key" && G !== "__self" && G !== "__source" && (J[G] = M[G]);
    var ct = arguments.length - 2;
    if (ct === 1) J.children = q;
    else if (1 < ct) {
      for (var Qt = Array(ct), Et = 0; Et < ct; Et++)
        Qt[Et] = arguments[Et + 2];
      J.children = Qt;
    }
    if (r && r.defaultProps)
      for (G in ct = r.defaultProps, ct)
        J[G] === void 0 && (J[G] = ct[G]);
    return Al(r, W, J);
  }, K.createRef = function() {
    return { current: null };
  }, K.forwardRef = function(r) {
    return { $$typeof: D, render: r };
  }, K.isValidElement = Ol, K.lazy = function(r) {
    return {
      $$typeof: R,
      _payload: { _status: -1, _result: r },
      _init: L
    };
  }, K.memo = function(r, M) {
    return {
      $$typeof: p,
      type: r,
      compare: M === void 0 ? null : M
    };
  }, K.startTransition = function(r) {
    var M = lt.T, q = {};
    lt.T = q;
    try {
      var G = r(), J = lt.S;
      J !== null && J(q, G), typeof G == "object" && G !== null && typeof G.then == "function" && G.then(Lt, dt);
    } catch (W) {
      dt(W);
    } finally {
      M !== null && q.types !== null && (M.types = q.types), lt.T = M;
    }
  }, K.unstable_useCacheRefresh = function() {
    return lt.H.useCacheRefresh();
  }, K.use = function(r) {
    return lt.H.use(r);
  }, K.useActionState = function(r, M, q) {
    return lt.H.useActionState(r, M, q);
  }, K.useCallback = function(r, M) {
    return lt.H.useCallback(r, M);
  }, K.useContext = function(r) {
    return lt.H.useContext(r);
  }, K.useDebugValue = function() {
  }, K.useDeferredValue = function(r, M) {
    return lt.H.useDeferredValue(r, M);
  }, K.useEffect = function(r, M) {
    return lt.H.useEffect(r, M);
  }, K.useEffectEvent = function(r) {
    return lt.H.useEffectEvent(r);
  }, K.useId = function() {
    return lt.H.useId();
  }, K.useImperativeHandle = function(r, M, q) {
    return lt.H.useImperativeHandle(r, M, q);
  }, K.useInsertionEffect = function(r, M) {
    return lt.H.useInsertionEffect(r, M);
  }, K.useLayoutEffect = function(r, M) {
    return lt.H.useLayoutEffect(r, M);
  }, K.useMemo = function(r, M) {
    return lt.H.useMemo(r, M);
  }, K.useOptimistic = function(r, M) {
    return lt.H.useOptimistic(r, M);
  }, K.useReducer = function(r, M, q) {
    return lt.H.useReducer(r, M, q);
  }, K.useRef = function(r) {
    return lt.H.useRef(r);
  }, K.useState = function(r) {
    return lt.H.useState(r);
  }, K.useSyncExternalStore = function(r, M, q) {
    return lt.H.useSyncExternalStore(
      r,
      M,
      q
    );
  }, K.useTransition = function() {
    return lt.H.useTransition();
  }, K.version = "19.2.8", K;
}
var zr;
function yf() {
  return zr || (zr = 1, cf.exports = ch()), cf.exports;
}
var fh = yf();
const Pt = /* @__PURE__ */ uh(fh);
var ff = { exports: {} }, bu = {}, sf = { exports: {} }, of = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Tr;
function sh() {
  return Tr || (Tr = 1, (function(o) {
    function T(_, C) {
      var L = _.length;
      _.push(C);
      t: for (; 0 < L; ) {
        var dt = L - 1 >>> 1, mt = _[dt];
        if (0 < z(mt, C))
          _[dt] = C, _[L] = mt, L = dt;
        else break t;
      }
    }
    function S(_) {
      return _.length === 0 ? null : _[0];
    }
    function s(_) {
      if (_.length === 0) return null;
      var C = _[0], L = _.pop();
      if (L !== C) {
        _[0] = L;
        t: for (var dt = 0, mt = _.length, r = mt >>> 1; dt < r; ) {
          var M = 2 * (dt + 1) - 1, q = _[M], G = M + 1, J = _[G];
          if (0 > z(q, L))
            G < mt && 0 > z(J, q) ? (_[dt] = J, _[G] = L, dt = G) : (_[dt] = q, _[M] = L, dt = M);
          else if (G < mt && 0 > z(J, L))
            _[dt] = J, _[G] = L, dt = G;
          else break t;
        }
      }
      return C;
    }
    function z(_, C) {
      var L = _.sortIndex - C.sortIndex;
      return L !== 0 ? L : _.id - C.id;
    }
    if (o.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var U = performance;
      o.unstable_now = function() {
        return U.now();
      };
    } else {
      var N = Date, D = N.now();
      o.unstable_now = function() {
        return N.now() - D;
      };
    }
    var g = [], p = [], R = 1, H = null, Y = 3, B = !1, j = !1, V = !1, k = !1, ft = typeof setTimeout == "function" ? setTimeout : null, Ot = typeof clearTimeout == "function" ? clearTimeout : null, bt = typeof setImmediate < "u" ? setImmediate : null;
    function Xt(_) {
      for (var C = S(p); C !== null; ) {
        if (C.callback === null) s(p);
        else if (C.startTime <= _)
          s(p), C.sortIndex = C.expirationTime, T(g, C);
        else break;
        C = S(p);
      }
    }
    function ol(_) {
      if (V = !1, Xt(_), !j)
        if (S(g) !== null)
          j = !0, Lt || (Lt = !0, Kt());
        else {
          var C = S(p);
          C !== null && zl(ol, C.startTime - _);
        }
    }
    var Lt = !1, lt = -1, Vt = 5, Al = -1;
    function Qe() {
      return k ? !0 : !(o.unstable_now() - Al < Vt);
    }
    function Ol() {
      if (k = !1, Lt) {
        var _ = o.unstable_now();
        Al = _;
        var C = !0;
        try {
          t: {
            j = !1, V && (V = !1, Ot(lt), lt = -1), B = !0;
            var L = Y;
            try {
              l: {
                for (Xt(_), H = S(g); H !== null && !(H.expirationTime > _ && Qe()); ) {
                  var dt = H.callback;
                  if (typeof dt == "function") {
                    H.callback = null, Y = H.priorityLevel;
                    var mt = dt(
                      H.expirationTime <= _
                    );
                    if (_ = o.unstable_now(), typeof mt == "function") {
                      H.callback = mt, Xt(_), C = !0;
                      break l;
                    }
                    H === S(g) && s(g), Xt(_);
                  } else s(g);
                  H = S(g);
                }
                if (H !== null) C = !0;
                else {
                  var r = S(p);
                  r !== null && zl(
                    ol,
                    r.startTime - _
                  ), C = !1;
                }
              }
              break t;
            } finally {
              H = null, Y = L, B = !1;
            }
            C = void 0;
          }
        } finally {
          C ? Kt() : Lt = !1;
        }
      }
    }
    var Kt;
    if (typeof bt == "function")
      Kt = function() {
        bt(Ol);
      };
    else if (typeof MessageChannel < "u") {
      var ze = new MessageChannel(), Hl = ze.port2;
      ze.port1.onmessage = Ol, Kt = function() {
        Hl.postMessage(null);
      };
    } else
      Kt = function() {
        ft(Ol, 0);
      };
    function zl(_, C) {
      lt = ft(function() {
        _(o.unstable_now());
      }, C);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(_) {
      _.callback = null;
    }, o.unstable_forceFrameRate = function(_) {
      0 > _ || 125 < _ ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Vt = 0 < _ ? Math.floor(1e3 / _) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return Y;
    }, o.unstable_next = function(_) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
          var C = 3;
          break;
        default:
          C = Y;
      }
      var L = Y;
      Y = C;
      try {
        return _();
      } finally {
        Y = L;
      }
    }, o.unstable_requestPaint = function() {
      k = !0;
    }, o.unstable_runWithPriority = function(_, C) {
      switch (_) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          _ = 3;
      }
      var L = Y;
      Y = _;
      try {
        return C();
      } finally {
        Y = L;
      }
    }, o.unstable_scheduleCallback = function(_, C, L) {
      var dt = o.unstable_now();
      switch (typeof L == "object" && L !== null ? (L = L.delay, L = typeof L == "number" && 0 < L ? dt + L : dt) : L = dt, _) {
        case 1:
          var mt = -1;
          break;
        case 2:
          mt = 250;
          break;
        case 5:
          mt = 1073741823;
          break;
        case 4:
          mt = 1e4;
          break;
        default:
          mt = 5e3;
      }
      return mt = L + mt, _ = {
        id: R++,
        callback: C,
        priorityLevel: _,
        startTime: L,
        expirationTime: mt,
        sortIndex: -1
      }, L > dt ? (_.sortIndex = L, T(p, _), S(g) === null && _ === S(p) && (V ? (Ot(lt), lt = -1) : V = !0, zl(ol, L - dt))) : (_.sortIndex = mt, T(g, _), j || B || (j = !0, Lt || (Lt = !0, Kt()))), _;
    }, o.unstable_shouldYield = Qe, o.unstable_wrapCallback = function(_) {
      var C = Y;
      return function() {
        var L = Y;
        Y = C;
        try {
          return _.apply(this, arguments);
        } finally {
          Y = L;
        }
      };
    };
  })(of)), of;
}
var Er;
function oh() {
  return Er || (Er = 1, sf.exports = sh()), sf.exports;
}
var df = { exports: {} }, Gt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var _r;
function dh() {
  if (_r) return Gt;
  _r = 1;
  var o = yf();
  function T(g) {
    var p = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var R = 2; R < arguments.length; R++)
        p += "&args[]=" + encodeURIComponent(arguments[R]);
    }
    return "Minified React error #" + g + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function S() {
  }
  var s = {
    d: {
      f: S,
      r: function() {
        throw Error(T(522));
      },
      D: S,
      C: S,
      L: S,
      m: S,
      X: S,
      S,
      M: S
    },
    p: 0,
    findDOMNode: null
  }, z = Symbol.for("react.portal");
  function U(g, p, R) {
    var H = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: z,
      key: H == null ? null : "" + H,
      children: g,
      containerInfo: p,
      implementation: R
    };
  }
  var N = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function D(g, p) {
    if (g === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return Gt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, Gt.createPortal = function(g, p) {
    var R = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(T(299));
    return U(g, p, null, R);
  }, Gt.flushSync = function(g) {
    var p = N.T, R = s.p;
    try {
      if (N.T = null, s.p = 2, g) return g();
    } finally {
      N.T = p, s.p = R, s.d.f();
    }
  }, Gt.preconnect = function(g, p) {
    typeof g == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, s.d.C(g, p));
  }, Gt.prefetchDNS = function(g) {
    typeof g == "string" && s.d.D(g);
  }, Gt.preinit = function(g, p) {
    if (typeof g == "string" && p && typeof p.as == "string") {
      var R = p.as, H = D(R, p.crossOrigin), Y = typeof p.integrity == "string" ? p.integrity : void 0, B = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      R === "style" ? s.d.S(
        g,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: H,
          integrity: Y,
          fetchPriority: B
        }
      ) : R === "script" && s.d.X(g, {
        crossOrigin: H,
        integrity: Y,
        fetchPriority: B,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, Gt.preinitModule = function(g, p) {
    if (typeof g == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var R = D(
            p.as,
            p.crossOrigin
          );
          s.d.M(g, {
            crossOrigin: R,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0
          });
        }
      } else p == null && s.d.M(g);
  }, Gt.preload = function(g, p) {
    if (typeof g == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var R = p.as, H = D(R, p.crossOrigin);
      s.d.L(g, R, {
        crossOrigin: H,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, Gt.preloadModule = function(g, p) {
    if (typeof g == "string")
      if (p) {
        var R = D(p.as, p.crossOrigin);
        s.d.m(g, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: R,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0
        });
      } else s.d.m(g);
  }, Gt.requestFormReset = function(g) {
    s.d.r(g);
  }, Gt.unstable_batchedUpdates = function(g, p) {
    return g(p);
  }, Gt.useFormState = function(g, p, R) {
    return N.H.useFormState(g, p, R);
  }, Gt.useFormStatus = function() {
    return N.H.useHostTransitionStatus();
  }, Gt.version = "19.2.8", Gt;
}
var Ar;
function rh() {
  if (Ar) return df.exports;
  Ar = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (T) {
        console.error(T);
      }
  }
  return o(), df.exports = dh(), df.exports;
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
var Or;
function yh() {
  if (Or) return bu;
  Or = 1;
  var o = oh(), T = yf(), S = rh();
  function s(t) {
    var l = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      l += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        l += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + t + "; visit " + l + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function z(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function U(t) {
    var l = t, e = t;
    if (t.alternate) for (; l.return; ) l = l.return;
    else {
      t = l;
      do
        l = t, (l.flags & 4098) !== 0 && (e = l.return), t = l.return;
      while (t);
    }
    return l.tag === 3 ? e : null;
  }
  function N(t) {
    if (t.tag === 13) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function D(t) {
    if (t.tag === 31) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function g(t) {
    if (U(t) !== t)
      throw Error(s(188));
  }
  function p(t) {
    var l = t.alternate;
    if (!l) {
      if (l = U(t), l === null) throw Error(s(188));
      return l !== t ? null : t;
    }
    for (var e = t, a = l; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (a = u.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return g(u), t;
          if (n === a) return g(u), l;
          n = n.sibling;
        }
        throw Error(s(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var i = !1, c = u.child; c; ) {
          if (c === e) {
            i = !0, e = u, a = n;
            break;
          }
          if (c === a) {
            i = !0, a = u, e = n;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = n.child; c; ) {
            if (c === e) {
              i = !0, e = n, a = u;
              break;
            }
            if (c === a) {
              i = !0, a = n, e = u;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(s(189));
        }
      }
      if (e.alternate !== a) throw Error(s(190));
    }
    if (e.tag !== 3) throw Error(s(188));
    return e.stateNode.current === e ? t : l;
  }
  function R(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t;
    for (t = t.child; t !== null; ) {
      if (l = R(t), l !== null) return l;
      t = t.sibling;
    }
    return null;
  }
  var H = Object.assign, Y = Symbol.for("react.element"), B = Symbol.for("react.transitional.element"), j = Symbol.for("react.portal"), V = Symbol.for("react.fragment"), k = Symbol.for("react.strict_mode"), ft = Symbol.for("react.profiler"), Ot = Symbol.for("react.consumer"), bt = Symbol.for("react.context"), Xt = Symbol.for("react.forward_ref"), ol = Symbol.for("react.suspense"), Lt = Symbol.for("react.suspense_list"), lt = Symbol.for("react.memo"), Vt = Symbol.for("react.lazy"), Al = Symbol.for("react.activity"), Qe = Symbol.for("react.memo_cache_sentinel"), Ol = Symbol.iterator;
  function Kt(t) {
    return t === null || typeof t != "object" ? null : (t = Ol && t[Ol] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var ze = Symbol.for("react.client.reference");
  function Hl(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === ze ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case V:
        return "Fragment";
      case ft:
        return "Profiler";
      case k:
        return "StrictMode";
      case ol:
        return "Suspense";
      case Lt:
        return "SuspenseList";
      case Al:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case j:
          return "Portal";
        case bt:
          return t.displayName || "Context";
        case Ot:
          return (t._context.displayName || "Context") + ".Consumer";
        case Xt:
          var l = t.render;
          return t = t.displayName, t || (t = l.displayName || l.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case lt:
          return l = t.displayName || null, l !== null ? l : Hl(t.type) || "Memo";
        case Vt:
          l = t._payload, t = t._init;
          try {
            return Hl(t(l));
          } catch {
          }
      }
    return null;
  }
  var zl = Array.isArray, _ = T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, C = S.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, L = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, dt = [], mt = -1;
  function r(t) {
    return { current: t };
  }
  function M(t) {
    0 > mt || (t.current = dt[mt], dt[mt] = null, mt--);
  }
  function q(t, l) {
    mt++, dt[mt] = t.current, t.current = l;
  }
  var G = r(null), J = r(null), W = r(null), ct = r(null);
  function Qt(t, l) {
    switch (q(W, l), q(J, t), q(G, null), l.nodeType) {
      case 9:
      case 11:
        t = (t = l.documentElement) && (t = t.namespaceURI) ? Qd(t) : 0;
        break;
      default:
        if (t = l.tagName, l = l.namespaceURI)
          l = Qd(l), t = Zd(l, t);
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
    M(G), q(G, t);
  }
  function Et() {
    M(G), M(J), M(W);
  }
  function Oa(t) {
    t.memoizedState !== null && q(ct, t);
    var l = G.current, e = Zd(l, t.type);
    l !== e && (q(J, t), q(G, e));
  }
  function zu(t) {
    J.current === t && (M(G), M(J)), ct.current === t && (M(ct), mu._currentValue = L);
  }
  var Xn, vf;
  function Te(t) {
    if (Xn === void 0)
      try {
        throw Error();
      } catch (e) {
        var l = e.stack.trim().match(/\n( *(at )?)/);
        Xn = l && l[1] || "", vf = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Xn + t + vf;
  }
  var Qn = !1;
  function Zn(t, l) {
    if (!t || Qn) return "";
    Qn = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (l) {
              var O = function() {
                throw Error();
              };
              if (Object.defineProperty(O.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(O, []);
                } catch (b) {
                  var v = b;
                }
                Reflect.construct(t, [], O);
              } else {
                try {
                  O.call();
                } catch (b) {
                  v = b;
                }
                t.call(O.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (b) {
                v = b;
              }
              (O = t()) && typeof O.catch == "function" && O.catch(function() {
              });
            }
          } catch (b) {
            if (b && v && typeof b.stack == "string")
              return [b.stack, v.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), i = n[0], c = n[1];
      if (i && c) {
        var f = i.split(`
`), m = c.split(`
`);
        for (u = a = 0; a < f.length && !f[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < m.length && !m[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === f.length || u === m.length)
          for (a = f.length - 1, u = m.length - 1; 1 <= a && 0 <= u && f[a] !== m[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (f[a] !== m[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || f[a] !== m[u]) {
                  var E = `
` + f[a].replace(" at new ", " at ");
                  return t.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", t.displayName)), E;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Qn = !1, Error.prepareStackTrace = e;
    }
    return (e = t ? t.displayName || t.name : "") ? Te(e) : "";
  }
  function Cr(t, l) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Te(t.type);
      case 16:
        return Te("Lazy");
      case 13:
        return t.child !== l && l !== null ? Te("Suspense Fallback") : Te("Suspense");
      case 19:
        return Te("SuspenseList");
      case 0:
      case 15:
        return Zn(t.type, !1);
      case 11:
        return Zn(t.type.render, !1);
      case 1:
        return Zn(t.type, !0);
      case 31:
        return Te("Activity");
      default:
        return "";
    }
  }
  function gf(t) {
    try {
      var l = "", e = null;
      do
        l += Cr(t, e), e = t, t = t.return;
      while (t);
      return l;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Ln = Object.prototype.hasOwnProperty, Vn = o.unstable_scheduleCallback, Kn = o.unstable_cancelCallback, qr = o.unstable_shouldYield, Br = o.unstable_requestPaint, tl = o.unstable_now, jr = o.unstable_getCurrentPriorityLevel, pf = o.unstable_ImmediatePriority, Sf = o.unstable_UserBlockingPriority, Tu = o.unstable_NormalPriority, Yr = o.unstable_LowPriority, bf = o.unstable_IdlePriority, xr = o.log, Gr = o.unstable_setDisableYieldValue, Ma = null, ll = null;
  function Wl(t) {
    if (typeof xr == "function" && Gr(t), ll && typeof ll.setStrictMode == "function")
      try {
        ll.setStrictMode(Ma, t);
      } catch {
      }
  }
  var el = Math.clz32 ? Math.clz32 : Zr, Xr = Math.log, Qr = Math.LN2;
  function Zr(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Xr(t) / Qr | 0) | 0;
  }
  var Eu = 256, _u = 262144, Au = 4194304;
  function Ee(t) {
    var l = t & 42;
    if (l !== 0) return l;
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
  function Ou(t, l, e) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~n, a !== 0 ? u = Ee(a) : (i &= c, i !== 0 ? u = Ee(i) : e || (e = c & ~t, e !== 0 && (u = Ee(e))))) : (c = a & ~n, c !== 0 ? u = Ee(c) : i !== 0 ? u = Ee(i) : e || (e = a & ~t, e !== 0 && (u = Ee(e)))), u === 0 ? 0 : l !== 0 && l !== u && (l & n) === 0 && (n = u & -u, e = l & -l, n >= e || n === 32 && (e & 4194048) !== 0) ? l : u;
  }
  function Da(t, l) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0;
  }
  function Lr(t, l) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return l + 250;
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
        return l + 5e3;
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
  function zf() {
    var t = Au;
    return Au <<= 1, (Au & 62914560) === 0 && (Au = 4194304), t;
  }
  function Jn(t) {
    for (var l = [], e = 0; 31 > e; e++) l.push(t);
    return l;
  }
  function Ua(t, l) {
    t.pendingLanes |= l, l !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Vr(t, l, e, a, u, n) {
    var i = t.pendingLanes;
    t.pendingLanes = e, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= e, t.entangledLanes &= e, t.errorRecoveryDisabledLanes &= e, t.shellSuspendCounter = 0;
    var c = t.entanglements, f = t.expirationTimes, m = t.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var E = 31 - el(e), O = 1 << E;
      c[E] = 0, f[E] = -1;
      var v = m[E];
      if (v !== null)
        for (m[E] = null, E = 0; E < v.length; E++) {
          var b = v[E];
          b !== null && (b.lane &= -536870913);
        }
      e &= ~O;
    }
    a !== 0 && Tf(t, a, 0), n !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= n & ~(i & ~l));
  }
  function Tf(t, l, e) {
    t.pendingLanes |= l, t.suspendedLanes &= ~l;
    var a = 31 - el(l);
    t.entangledLanes |= l, t.entanglements[a] = t.entanglements[a] | 1073741824 | e & 261930;
  }
  function Ef(t, l) {
    var e = t.entangledLanes |= l;
    for (t = t.entanglements; e; ) {
      var a = 31 - el(e), u = 1 << a;
      u & l | t[a] & l && (t[a] |= l), e &= ~u;
    }
  }
  function _f(t, l) {
    var e = l & -l;
    return e = (e & 42) !== 0 ? 1 : wn(e), (e & (t.suspendedLanes | l)) !== 0 ? 0 : e;
  }
  function wn(t) {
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
  function $n(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Af() {
    var t = C.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : dr(t.type));
  }
  function Of(t, l) {
    var e = C.p;
    try {
      return C.p = t, l();
    } finally {
      C.p = e;
    }
  }
  var Fl = Math.random().toString(36).slice(2), qt = "__reactFiber$" + Fl, Jt = "__reactProps$" + Fl, Ze = "__reactContainer$" + Fl, kn = "__reactEvents$" + Fl, Kr = "__reactListeners$" + Fl, Jr = "__reactHandles$" + Fl, Mf = "__reactResources$" + Fl, Na = "__reactMarker$" + Fl;
  function Wn(t) {
    delete t[qt], delete t[Jt], delete t[kn], delete t[Kr], delete t[Jr];
  }
  function Le(t) {
    var l = t[qt];
    if (l) return l;
    for (var e = t.parentNode; e; ) {
      if (l = e[Ze] || e[qt]) {
        if (e = l.alternate, l.child !== null || e !== null && e.child !== null)
          for (t = kd(t); t !== null; ) {
            if (e = t[qt]) return e;
            t = kd(t);
          }
        return l;
      }
      t = e, e = t.parentNode;
    }
    return null;
  }
  function Ve(t) {
    if (t = t[qt] || t[Ze]) {
      var l = t.tag;
      if (l === 5 || l === 6 || l === 13 || l === 31 || l === 26 || l === 27 || l === 3)
        return t;
    }
    return null;
  }
  function Ha(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t.stateNode;
    throw Error(s(33));
  }
  function Ke(t) {
    var l = t[Mf];
    return l || (l = t[Mf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), l;
  }
  function Rt(t) {
    t[Na] = !0;
  }
  var Df = /* @__PURE__ */ new Set(), Uf = {};
  function _e(t, l) {
    Je(t, l), Je(t + "Capture", l);
  }
  function Je(t, l) {
    for (Uf[t] = l, t = 0; t < l.length; t++)
      Df.add(l[t]);
  }
  var wr = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Nf = {}, Hf = {};
  function $r(t) {
    return Ln.call(Hf, t) ? !0 : Ln.call(Nf, t) ? !1 : wr.test(t) ? Hf[t] = !0 : (Nf[t] = !0, !1);
  }
  function Mu(t, l, e) {
    if ($r(l))
      if (e === null) t.removeAttribute(l);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(l);
            return;
          case "boolean":
            var a = l.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(l);
              return;
            }
        }
        t.setAttribute(l, "" + e);
      }
  }
  function Du(t, l, e) {
    if (e === null) t.removeAttribute(l);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttribute(l, "" + e);
    }
  }
  function Rl(t, l, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttributeNS(l, e, "" + a);
    }
  }
  function dl(t) {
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
  function Rf(t) {
    var l = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (l === "checkbox" || l === "radio");
  }
  function kr(t, l, e) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      l
    );
    if (!t.hasOwnProperty(l) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(t, l, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(t, l, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[l];
        }
      };
    }
  }
  function Fn(t) {
    if (!t._valueTracker) {
      var l = Rf(t) ? "checked" : "value";
      t._valueTracker = kr(
        t,
        l,
        "" + t[l]
      );
    }
  }
  function Cf(t) {
    if (!t) return !1;
    var l = t._valueTracker;
    if (!l) return !0;
    var e = l.getValue(), a = "";
    return t && (a = Rf(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== e ? (l.setValue(t), !0) : !1;
  }
  function Uu(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var Wr = /[\n"\\]/g;
  function rl(t) {
    return t.replace(
      Wr,
      function(l) {
        return "\\" + l.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function In(t, l, e, a, u, n, i, c) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), l != null ? i === "number" ? (l === 0 && t.value === "" || t.value != l) && (t.value = "" + dl(l)) : t.value !== "" + dl(l) && (t.value = "" + dl(l)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), l != null ? Pn(t, i, dl(l)) : e != null ? Pn(t, i, dl(e)) : a != null && t.removeAttribute("value"), u == null && n != null && (t.defaultChecked = !!n), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.name = "" + dl(c) : t.removeAttribute("name");
  }
  function qf(t, l, e, a, u, n, i, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (t.type = n), l != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || l != null)) {
        Fn(t);
        return;
      }
      e = e != null ? "" + dl(e) : "", l = l != null ? "" + dl(l) : e, c || l === t.value || (t.value = l), t.defaultValue = l;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = c ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), Fn(t);
  }
  function Pn(t, l, e) {
    l === "number" && Uu(t.ownerDocument) === t || t.defaultValue === "" + e || (t.defaultValue = "" + e);
  }
  function we(t, l, e, a) {
    if (t = t.options, l) {
      l = {};
      for (var u = 0; u < e.length; u++)
        l["$" + e[u]] = !0;
      for (e = 0; e < t.length; e++)
        u = l.hasOwnProperty("$" + t[e].value), t[e].selected !== u && (t[e].selected = u), u && a && (t[e].defaultSelected = !0);
    } else {
      for (e = "" + dl(e), l = null, u = 0; u < t.length; u++) {
        if (t[u].value === e) {
          t[u].selected = !0, a && (t[u].defaultSelected = !0);
          return;
        }
        l !== null || t[u].disabled || (l = t[u]);
      }
      l !== null && (l.selected = !0);
    }
  }
  function Bf(t, l, e) {
    if (l != null && (l = "" + dl(l), l !== t.value && (t.value = l), e == null)) {
      t.defaultValue !== l && (t.defaultValue = l);
      return;
    }
    t.defaultValue = e != null ? "" + dl(e) : "";
  }
  function jf(t, l, e, a) {
    if (l == null) {
      if (a != null) {
        if (e != null) throw Error(s(92));
        if (zl(a)) {
          if (1 < a.length) throw Error(s(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), l = e;
    }
    e = dl(l), t.defaultValue = e, a = t.textContent, a === e && a !== "" && a !== null && (t.value = a), Fn(t);
  }
  function $e(t, l) {
    if (l) {
      var e = t.firstChild;
      if (e && e === t.lastChild && e.nodeType === 3) {
        e.nodeValue = l;
        return;
      }
    }
    t.textContent = l;
  }
  var Fr = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Yf(t, l, e) {
    var a = l.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "" : a ? t.setProperty(l, e) : typeof e != "number" || e === 0 || Fr.has(l) ? l === "float" ? t.cssFloat = e : t[l] = ("" + e).trim() : t[l] = e + "px";
  }
  function xf(t, l, e) {
    if (l != null && typeof l != "object")
      throw Error(s(62));
    if (t = t.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || l != null && l.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "");
      for (var u in l)
        a = l[u], l.hasOwnProperty(u) && e[u] !== a && Yf(t, u, a);
    } else
      for (var n in l)
        l.hasOwnProperty(n) && Yf(t, n, l[n]);
  }
  function ti(t) {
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
  var Ir = /* @__PURE__ */ new Map([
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
  ]), Pr = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Nu(t) {
    return Pr.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Cl() {
  }
  var li = null;
  function ei(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var ke = null, We = null;
  function Gf(t) {
    var l = Ve(t);
    if (l && (t = l.stateNode)) {
      var e = t[Jt] || null;
      t: switch (t = l.stateNode, l.type) {
        case "input":
          if (In(
            t,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), l = e.name, e.type === "radio" && l != null) {
            for (e = t; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + rl(
                "" + l
              ) + '"][type="radio"]'
            ), l = 0; l < e.length; l++) {
              var a = e[l];
              if (a !== t && a.form === t.form) {
                var u = a[Jt] || null;
                if (!u) throw Error(s(90));
                In(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (l = 0; l < e.length; l++)
              a = e[l], a.form === t.form && Cf(a);
          }
          break t;
        case "textarea":
          Bf(t, e.value, e.defaultValue);
          break t;
        case "select":
          l = e.value, l != null && we(t, !!e.multiple, l, !1);
      }
    }
  }
  var ai = !1;
  function Xf(t, l, e) {
    if (ai) return t(l, e);
    ai = !0;
    try {
      var a = t(l);
      return a;
    } finally {
      if (ai = !1, (ke !== null || We !== null) && (pn(), ke && (l = ke, t = We, We = ke = null, Gf(l), t)))
        for (l = 0; l < t.length; l++) Gf(t[l]);
    }
  }
  function Ra(t, l) {
    var e = t.stateNode;
    if (e === null) return null;
    var a = e[Jt] || null;
    if (a === null) return null;
    e = a[l];
    t: switch (l) {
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
    if (e && typeof e != "function")
      throw Error(
        s(231, l, typeof e)
      );
    return e;
  }
  var ql = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ui = !1;
  if (ql)
    try {
      var Ca = {};
      Object.defineProperty(Ca, "passive", {
        get: function() {
          ui = !0;
        }
      }), window.addEventListener("test", Ca, Ca), window.removeEventListener("test", Ca, Ca);
    } catch {
      ui = !1;
    }
  var Il = null, ni = null, Hu = null;
  function Qf() {
    if (Hu) return Hu;
    var t, l = ni, e = l.length, a, u = "value" in Il ? Il.value : Il.textContent, n = u.length;
    for (t = 0; t < e && l[t] === u[t]; t++) ;
    var i = e - t;
    for (a = 1; a <= i && l[e - a] === u[n - a]; a++) ;
    return Hu = u.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Ru(t) {
    var l = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && l === 13 && (t = 13)) : t = l, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Cu() {
    return !0;
  }
  function Zf() {
    return !1;
  }
  function wt(t) {
    function l(e, a, u, n, i) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var c in t)
        t.hasOwnProperty(c) && (e = t[c], this[c] = e ? e(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Cu : Zf, this.isPropagationStopped = Zf, this;
    }
    return H(l.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Cu);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Cu);
      },
      persist: function() {
      },
      isPersistent: Cu
    }), l;
  }
  var Ae = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, qu = wt(Ae), qa = H({}, Ae, { view: 0, detail: 0 }), ty = wt(qa), ii, ci, Ba, Bu = H({}, qa, {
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
    getModifierState: si,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Ba && (Ba && t.type === "mousemove" ? (ii = t.screenX - Ba.screenX, ci = t.screenY - Ba.screenY) : ci = ii = 0, Ba = t), ii);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : ci;
    }
  }), Lf = wt(Bu), ly = H({}, Bu, { dataTransfer: 0 }), ey = wt(ly), ay = H({}, qa, { relatedTarget: 0 }), fi = wt(ay), uy = H({}, Ae, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ny = wt(uy), iy = H({}, Ae, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), cy = wt(iy), fy = H({}, Ae, { data: 0 }), Vf = wt(fy), sy = {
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
  }, oy = {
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
  }, dy = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function ry(t) {
    var l = this.nativeEvent;
    return l.getModifierState ? l.getModifierState(t) : (t = dy[t]) ? !!l[t] : !1;
  }
  function si() {
    return ry;
  }
  var yy = H({}, qa, {
    key: function(t) {
      if (t.key) {
        var l = sy[t.key] || t.key;
        if (l !== "Unidentified") return l;
      }
      return t.type === "keypress" ? (t = Ru(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? oy[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: si,
    charCode: function(t) {
      return t.type === "keypress" ? Ru(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Ru(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), hy = wt(yy), my = H({}, Bu, {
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
  }), Kf = wt(my), vy = H({}, qa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: si
  }), gy = wt(vy), py = H({}, Ae, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Sy = wt(py), by = H({}, Bu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), zy = wt(by), Ty = H({}, Ae, {
    newState: 0,
    oldState: 0
  }), Ey = wt(Ty), _y = [9, 13, 27, 32], oi = ql && "CompositionEvent" in window, ja = null;
  ql && "documentMode" in document && (ja = document.documentMode);
  var Ay = ql && "TextEvent" in window && !ja, Jf = ql && (!oi || ja && 8 < ja && 11 >= ja), wf = " ", $f = !1;
  function kf(t, l) {
    switch (t) {
      case "keyup":
        return _y.indexOf(l.keyCode) !== -1;
      case "keydown":
        return l.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Wf(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Fe = !1;
  function Oy(t, l) {
    switch (t) {
      case "compositionend":
        return Wf(l);
      case "keypress":
        return l.which !== 32 ? null : ($f = !0, wf);
      case "textInput":
        return t = l.data, t === wf && $f ? null : t;
      default:
        return null;
    }
  }
  function My(t, l) {
    if (Fe)
      return t === "compositionend" || !oi && kf(t, l) ? (t = Qf(), Hu = ni = Il = null, Fe = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(l.ctrlKey || l.altKey || l.metaKey) || l.ctrlKey && l.altKey) {
          if (l.char && 1 < l.char.length)
            return l.char;
          if (l.which) return String.fromCharCode(l.which);
        }
        return null;
      case "compositionend":
        return Jf && l.locale !== "ko" ? null : l.data;
      default:
        return null;
    }
  }
  var Dy = {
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
  function Ff(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l === "input" ? !!Dy[t.type] : l === "textarea";
  }
  function If(t, l, e, a) {
    ke ? We ? We.push(a) : We = [a] : ke = a, l = An(l, "onChange"), 0 < l.length && (e = new qu(
      "onChange",
      "change",
      null,
      e,
      a
    ), t.push({ event: e, listeners: l }));
  }
  var Ya = null, xa = null;
  function Uy(t) {
    Bd(t, 0);
  }
  function ju(t) {
    var l = Ha(t);
    if (Cf(l)) return t;
  }
  function Pf(t, l) {
    if (t === "change") return l;
  }
  var ts = !1;
  if (ql) {
    var di;
    if (ql) {
      var ri = "oninput" in document;
      if (!ri) {
        var ls = document.createElement("div");
        ls.setAttribute("oninput", "return;"), ri = typeof ls.oninput == "function";
      }
      di = ri;
    } else di = !1;
    ts = di && (!document.documentMode || 9 < document.documentMode);
  }
  function es() {
    Ya && (Ya.detachEvent("onpropertychange", as), xa = Ya = null);
  }
  function as(t) {
    if (t.propertyName === "value" && ju(xa)) {
      var l = [];
      If(
        l,
        xa,
        t,
        ei(t)
      ), Xf(Uy, l);
    }
  }
  function Ny(t, l, e) {
    t === "focusin" ? (es(), Ya = l, xa = e, Ya.attachEvent("onpropertychange", as)) : t === "focusout" && es();
  }
  function Hy(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return ju(xa);
  }
  function Ry(t, l) {
    if (t === "click") return ju(l);
  }
  function Cy(t, l) {
    if (t === "input" || t === "change")
      return ju(l);
  }
  function qy(t, l) {
    return t === l && (t !== 0 || 1 / t === 1 / l) || t !== t && l !== l;
  }
  var al = typeof Object.is == "function" ? Object.is : qy;
  function Ga(t, l) {
    if (al(t, l)) return !0;
    if (typeof t != "object" || t === null || typeof l != "object" || l === null)
      return !1;
    var e = Object.keys(t), a = Object.keys(l);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Ln.call(l, u) || !al(t[u], l[u]))
        return !1;
    }
    return !0;
  }
  function us(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function ns(t, l) {
    var e = us(t);
    t = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = t + e.textContent.length, t <= l && a >= l)
          return { node: e, offset: l - t };
        t = a;
      }
      t: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break t;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = us(e);
    }
  }
  function is(t, l) {
    return t && l ? t === l ? !0 : t && t.nodeType === 3 ? !1 : l && l.nodeType === 3 ? is(t, l.parentNode) : "contains" in t ? t.contains(l) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(l) & 16) : !1 : !1;
  }
  function cs(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var l = Uu(t.document); l instanceof t.HTMLIFrameElement; ) {
      try {
        var e = typeof l.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) t = l.contentWindow;
      else break;
      l = Uu(t.document);
    }
    return l;
  }
  function yi(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l && (l === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || l === "textarea" || t.contentEditable === "true");
  }
  var By = ql && "documentMode" in document && 11 >= document.documentMode, Ie = null, hi = null, Xa = null, mi = !1;
  function fs(t, l, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    mi || Ie == null || Ie !== Uu(a) || (a = Ie, "selectionStart" in a && yi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Xa && Ga(Xa, a) || (Xa = a, a = An(hi, "onSelect"), 0 < a.length && (l = new qu(
      "onSelect",
      "select",
      null,
      l,
      e
    ), t.push({ event: l, listeners: a }), l.target = Ie)));
  }
  function Oe(t, l) {
    var e = {};
    return e[t.toLowerCase()] = l.toLowerCase(), e["Webkit" + t] = "webkit" + l, e["Moz" + t] = "moz" + l, e;
  }
  var Pe = {
    animationend: Oe("Animation", "AnimationEnd"),
    animationiteration: Oe("Animation", "AnimationIteration"),
    animationstart: Oe("Animation", "AnimationStart"),
    transitionrun: Oe("Transition", "TransitionRun"),
    transitionstart: Oe("Transition", "TransitionStart"),
    transitioncancel: Oe("Transition", "TransitionCancel"),
    transitionend: Oe("Transition", "TransitionEnd")
  }, vi = {}, ss = {};
  ql && (ss = document.createElement("div").style, "AnimationEvent" in window || (delete Pe.animationend.animation, delete Pe.animationiteration.animation, delete Pe.animationstart.animation), "TransitionEvent" in window || delete Pe.transitionend.transition);
  function Me(t) {
    if (vi[t]) return vi[t];
    if (!Pe[t]) return t;
    var l = Pe[t], e;
    for (e in l)
      if (l.hasOwnProperty(e) && e in ss)
        return vi[t] = l[e];
    return t;
  }
  var os = Me("animationend"), ds = Me("animationiteration"), rs = Me("animationstart"), jy = Me("transitionrun"), Yy = Me("transitionstart"), xy = Me("transitioncancel"), ys = Me("transitionend"), hs = /* @__PURE__ */ new Map(), gi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  gi.push("scrollEnd");
  function Tl(t, l) {
    hs.set(t, l), _e(l, [t]);
  }
  var Yu = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var l = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(l)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, yl = [], ta = 0, pi = 0;
  function xu() {
    for (var t = ta, l = pi = ta = 0; l < t; ) {
      var e = yl[l];
      yl[l++] = null;
      var a = yl[l];
      yl[l++] = null;
      var u = yl[l];
      yl[l++] = null;
      var n = yl[l];
      if (yl[l++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && ms(e, u, n);
    }
  }
  function Gu(t, l, e, a) {
    yl[ta++] = t, yl[ta++] = l, yl[ta++] = e, yl[ta++] = a, pi |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Si(t, l, e, a) {
    return Gu(t, l, e, a), Xu(t);
  }
  function De(t, l) {
    return Gu(t, null, null, l), Xu(t);
  }
  function ms(t, l, e) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = t.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (t = n.stateNode, t === null || t._visibility & 1 || (u = !0)), t = n, n = n.return;
    return t.tag === 3 ? (n = t.stateNode, u && l !== null && (u = 31 - el(e), t = n.hiddenUpdates, a = t[u], a === null ? t[u] = [l] : a.push(l), l.lane = e | 536870912), n) : null;
  }
  function Xu(t) {
    if (50 < fu)
      throw fu = 0, Dc = null, Error(s(185));
    for (var l = t.return; l !== null; )
      t = l, l = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var la = {};
  function Gy(t, l, e, a) {
    this.tag = t, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = l, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ul(t, l, e, a) {
    return new Gy(t, l, e, a);
  }
  function bi(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Bl(t, l) {
    var e = t.alternate;
    return e === null ? (e = ul(
      t.tag,
      l,
      t.key,
      t.mode
    ), e.elementType = t.elementType, e.type = t.type, e.stateNode = t.stateNode, e.alternate = t, t.alternate = e) : (e.pendingProps = l, e.type = t.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = t.flags & 65011712, e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, l = t.dependencies, e.dependencies = l === null ? null : { lanes: l.lanes, firstContext: l.firstContext }, e.sibling = t.sibling, e.index = t.index, e.ref = t.ref, e.refCleanup = t.refCleanup, e;
  }
  function vs(t, l) {
    t.flags &= 65011714;
    var e = t.alternate;
    return e === null ? (t.childLanes = 0, t.lanes = l, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, t.type = e.type, l = e.dependencies, t.dependencies = l === null ? null : {
      lanes: l.lanes,
      firstContext: l.firstContext
    }), t;
  }
  function Qu(t, l, e, a, u, n) {
    var i = 0;
    if (a = t, typeof t == "function") bi(t) && (i = 1);
    else if (typeof t == "string")
      i = V0(
        t,
        e,
        G.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (t) {
        case Al:
          return t = ul(31, e, l, u), t.elementType = Al, t.lanes = n, t;
        case V:
          return Ue(e.children, u, n, l);
        case k:
          i = 8, u |= 24;
          break;
        case ft:
          return t = ul(12, e, l, u | 2), t.elementType = ft, t.lanes = n, t;
        case ol:
          return t = ul(13, e, l, u), t.elementType = ol, t.lanes = n, t;
        case Lt:
          return t = ul(19, e, l, u), t.elementType = Lt, t.lanes = n, t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case bt:
                i = 10;
                break t;
              case Ot:
                i = 9;
                break t;
              case Xt:
                i = 11;
                break t;
              case lt:
                i = 14;
                break t;
              case Vt:
                i = 16, a = null;
                break t;
            }
          i = 29, e = Error(
            s(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return l = ul(i, e, l, u), l.elementType = t, l.type = a, l.lanes = n, l;
  }
  function Ue(t, l, e, a) {
    return t = ul(7, t, a, l), t.lanes = e, t;
  }
  function zi(t, l, e) {
    return t = ul(6, t, null, l), t.lanes = e, t;
  }
  function gs(t) {
    var l = ul(18, null, null, 0);
    return l.stateNode = t, l;
  }
  function Ti(t, l, e) {
    return l = ul(
      4,
      t.children !== null ? t.children : [],
      t.key,
      l
    ), l.lanes = e, l.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, l;
  }
  var ps = /* @__PURE__ */ new WeakMap();
  function hl(t, l) {
    if (typeof t == "object" && t !== null) {
      var e = ps.get(t);
      return e !== void 0 ? e : (l = {
        value: t,
        source: l,
        stack: gf(l)
      }, ps.set(t, l), l);
    }
    return {
      value: t,
      source: l,
      stack: gf(l)
    };
  }
  var ea = [], aa = 0, Zu = null, Qa = 0, ml = [], vl = 0, Pl = null, Ml = 1, Dl = "";
  function jl(t, l) {
    ea[aa++] = Qa, ea[aa++] = Zu, Zu = t, Qa = l;
  }
  function Ss(t, l, e) {
    ml[vl++] = Ml, ml[vl++] = Dl, ml[vl++] = Pl, Pl = t;
    var a = Ml;
    t = Dl;
    var u = 32 - el(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - el(l) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, Ml = 1 << 32 - el(l) + u | e << u | a, Dl = n + t;
    } else
      Ml = 1 << n | e << u | a, Dl = t;
  }
  function Ei(t) {
    t.return !== null && (jl(t, 1), Ss(t, 1, 0));
  }
  function _i(t) {
    for (; t === Zu; )
      Zu = ea[--aa], ea[aa] = null, Qa = ea[--aa], ea[aa] = null;
    for (; t === Pl; )
      Pl = ml[--vl], ml[vl] = null, Dl = ml[--vl], ml[vl] = null, Ml = ml[--vl], ml[vl] = null;
  }
  function bs(t, l) {
    ml[vl++] = Ml, ml[vl++] = Dl, ml[vl++] = Pl, Ml = l.id, Dl = l.overflow, Pl = t;
  }
  var Bt = null, gt = null, et = !1, te = null, gl = !1, Ai = Error(s(519));
  function le(t) {
    var l = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Za(hl(l, t)), Ai;
  }
  function zs(t) {
    var l = t.stateNode, e = t.type, a = t.memoizedProps;
    switch (l[qt] = t, l[Jt] = a, e) {
      case "dialog":
        I("cancel", l), I("close", l);
        break;
      case "iframe":
      case "object":
      case "embed":
        I("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < ou.length; e++)
          I(ou[e], l);
        break;
      case "source":
        I("error", l);
        break;
      case "img":
      case "image":
      case "link":
        I("error", l), I("load", l);
        break;
      case "details":
        I("toggle", l);
        break;
      case "input":
        I("invalid", l), qf(
          l,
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
        I("invalid", l);
        break;
      case "textarea":
        I("invalid", l), jf(l, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || l.textContent === "" + e || a.suppressHydrationWarning === !0 || Gd(l.textContent, e) ? (a.popover != null && (I("beforetoggle", l), I("toggle", l)), a.onScroll != null && I("scroll", l), a.onScrollEnd != null && I("scrollend", l), a.onClick != null && (l.onclick = Cl), l = !0) : l = !1, l || le(t, !0);
  }
  function Ts(t) {
    for (Bt = t.return; Bt; )
      switch (Bt.tag) {
        case 5:
        case 31:
        case 13:
          gl = !1;
          return;
        case 27:
        case 3:
          gl = !0;
          return;
        default:
          Bt = Bt.return;
      }
  }
  function ua(t) {
    if (t !== Bt) return !1;
    if (!et) return Ts(t), et = !0, !1;
    var l = t.tag, e;
    if ((e = l !== 3 && l !== 27) && ((e = l === 5) && (e = t.type, e = !(e !== "form" && e !== "button") || Lc(t.type, t.memoizedProps)), e = !e), e && gt && le(t), Ts(t), l === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(317));
      gt = $d(t);
    } else if (l === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(317));
      gt = $d(t);
    } else
      l === 27 ? (l = gt, me(t.type) ? (t = $c, $c = null, gt = t) : gt = l) : gt = Bt ? Sl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Ne() {
    gt = Bt = null, et = !1;
  }
  function Oi() {
    var t = te;
    return t !== null && (Ft === null ? Ft = t : Ft.push.apply(
      Ft,
      t
    ), te = null), t;
  }
  function Za(t) {
    te === null ? te = [t] : te.push(t);
  }
  var Mi = r(null), He = null, Yl = null;
  function ee(t, l, e) {
    q(Mi, l._currentValue), l._currentValue = e;
  }
  function xl(t) {
    t._currentValue = Mi.current, M(Mi);
  }
  function Di(t, l, e) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & l) !== l ? (t.childLanes |= l, a !== null && (a.childLanes |= l)) : a !== null && (a.childLanes & l) !== l && (a.childLanes |= l), t === e) break;
      t = t.return;
    }
  }
  function Ui(t, l, e, a) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        t: for (; n !== null; ) {
          var c = n;
          n = u;
          for (var f = 0; f < l.length; f++)
            if (c.context === l[f]) {
              n.lanes |= e, c = n.alternate, c !== null && (c.lanes |= e), Di(
                n.return,
                e,
                t
              ), a || (i = null);
              break t;
            }
          n = c.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(s(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Di(i, e, t), i = null;
      } else i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === t) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function na(t, l, e, a) {
    t = null;
    for (var u = l, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(s(387));
        if (i = i.memoizedProps, i !== null) {
          var c = u.type;
          al(u.pendingProps.value, i.value) || (t !== null ? t.push(c) : t = [c]);
        }
      } else if (u === ct.current) {
        if (i = u.alternate, i === null) throw Error(s(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(mu) : t = [mu]);
      }
      u = u.return;
    }
    t !== null && Ui(
      l,
      t,
      e,
      a
    ), l.flags |= 262144;
  }
  function Lu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!al(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Re(t) {
    He = t, Yl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function jt(t) {
    return Es(He, t);
  }
  function Vu(t, l) {
    return He === null && Re(t), Es(t, l);
  }
  function Es(t, l) {
    var e = l._currentValue;
    if (l = { context: l, memoizedValue: e, next: null }, Yl === null) {
      if (t === null) throw Error(s(308));
      Yl = l, t.dependencies = { lanes: 0, firstContext: l }, t.flags |= 524288;
    } else Yl = Yl.next = l;
    return e;
  }
  var Xy = typeof AbortController < "u" ? AbortController : function() {
    var t = [], l = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      l.aborted = !0, t.forEach(function(e) {
        return e();
      });
    };
  }, Qy = o.unstable_scheduleCallback, Zy = o.unstable_NormalPriority, Mt = {
    $$typeof: bt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ni() {
    return {
      controller: new Xy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function La(t) {
    t.refCount--, t.refCount === 0 && Qy(Zy, function() {
      t.controller.abort();
    });
  }
  var Va = null, Hi = 0, ia = 0, ca = null;
  function Ly(t, l) {
    if (Va === null) {
      var e = Va = [];
      Hi = 0, ia = qc(), ca = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Hi++, l.then(_s, _s), l;
  }
  function _s() {
    if (--Hi === 0 && Va !== null) {
      ca !== null && (ca.status = "fulfilled");
      var t = Va;
      Va = null, ia = 0, ca = null;
      for (var l = 0; l < t.length; l++) (0, t[l])();
    }
  }
  function Vy(t, l) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = l;
        for (var u = 0; u < e.length; u++) (0, e[u])(l);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var As = _.S;
  _.S = function(t, l) {
    sd = tl(), typeof l == "object" && l !== null && typeof l.then == "function" && Ly(t, l), As !== null && As(t, l);
  };
  var Ce = r(null);
  function Ri() {
    var t = Ce.current;
    return t !== null ? t : vt.pooledCache;
  }
  function Ku(t, l) {
    l === null ? q(Ce, Ce.current) : q(Ce, l.pool);
  }
  function Os() {
    var t = Ri();
    return t === null ? null : { parent: Mt._currentValue, pool: t };
  }
  var fa = Error(s(460)), Ci = Error(s(474)), Ju = Error(s(542)), wu = { then: function() {
  } };
  function Ms(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Ds(t, l, e) {
    switch (e = t[e], e === void 0 ? t.push(l) : e !== l && (l.then(Cl, Cl), l = e), l.status) {
      case "fulfilled":
        return l.value;
      case "rejected":
        throw t = l.reason, Ns(t), t;
      default:
        if (typeof l.status == "string") l.then(Cl, Cl);
        else {
          if (t = vt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(s(482));
          t = l, t.status = "pending", t.then(
            function(a) {
              if (l.status === "pending") {
                var u = l;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (l.status === "pending") {
                var u = l;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (l.status) {
          case "fulfilled":
            return l.value;
          case "rejected":
            throw t = l.reason, Ns(t), t;
        }
        throw Be = l, fa;
    }
  }
  function qe(t) {
    try {
      var l = t._init;
      return l(t._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (Be = e, fa) : e;
    }
  }
  var Be = null;
  function Us() {
    if (Be === null) throw Error(s(459));
    var t = Be;
    return Be = null, t;
  }
  function Ns(t) {
    if (t === fa || t === Ju)
      throw Error(s(483));
  }
  var sa = null, Ka = 0;
  function $u(t) {
    var l = Ka;
    return Ka += 1, sa === null && (sa = []), Ds(sa, t, l);
  }
  function Ja(t, l) {
    l = l.props.ref, t.ref = l !== void 0 ? l : null;
  }
  function ku(t, l) {
    throw l.$$typeof === Y ? Error(s(525)) : (t = Object.prototype.toString.call(l), Error(
      s(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(l).join(", ") + "}" : t
      )
    ));
  }
  function Hs(t) {
    function l(y, d) {
      if (t) {
        var h = y.deletions;
        h === null ? (y.deletions = [d], y.flags |= 16) : h.push(d);
      }
    }
    function e(y, d) {
      if (!t) return null;
      for (; d !== null; )
        l(y, d), d = d.sibling;
      return null;
    }
    function a(y) {
      for (var d = /* @__PURE__ */ new Map(); y !== null; )
        y.key !== null ? d.set(y.key, y) : d.set(y.index, y), y = y.sibling;
      return d;
    }
    function u(y, d) {
      return y = Bl(y, d), y.index = 0, y.sibling = null, y;
    }
    function n(y, d, h) {
      return y.index = h, t ? (h = y.alternate, h !== null ? (h = h.index, h < d ? (y.flags |= 67108866, d) : h) : (y.flags |= 67108866, d)) : (y.flags |= 1048576, d);
    }
    function i(y) {
      return t && y.alternate === null && (y.flags |= 67108866), y;
    }
    function c(y, d, h, A) {
      return d === null || d.tag !== 6 ? (d = zi(h, y.mode, A), d.return = y, d) : (d = u(d, h), d.return = y, d);
    }
    function f(y, d, h, A) {
      var Q = h.type;
      return Q === V ? E(
        y,
        d,
        h.props.children,
        A,
        h.key
      ) : d !== null && (d.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === Vt && qe(Q) === d.type) ? (d = u(d, h.props), Ja(d, h), d.return = y, d) : (d = Qu(
        h.type,
        h.key,
        h.props,
        null,
        y.mode,
        A
      ), Ja(d, h), d.return = y, d);
    }
    function m(y, d, h, A) {
      return d === null || d.tag !== 4 || d.stateNode.containerInfo !== h.containerInfo || d.stateNode.implementation !== h.implementation ? (d = Ti(h, y.mode, A), d.return = y, d) : (d = u(d, h.children || []), d.return = y, d);
    }
    function E(y, d, h, A, Q) {
      return d === null || d.tag !== 7 ? (d = Ue(
        h,
        y.mode,
        A,
        Q
      ), d.return = y, d) : (d = u(d, h), d.return = y, d);
    }
    function O(y, d, h) {
      if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
        return d = zi(
          "" + d,
          y.mode,
          h
        ), d.return = y, d;
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case B:
            return h = Qu(
              d.type,
              d.key,
              d.props,
              null,
              y.mode,
              h
            ), Ja(h, d), h.return = y, h;
          case j:
            return d = Ti(
              d,
              y.mode,
              h
            ), d.return = y, d;
          case Vt:
            return d = qe(d), O(y, d, h);
        }
        if (zl(d) || Kt(d))
          return d = Ue(
            d,
            y.mode,
            h,
            null
          ), d.return = y, d;
        if (typeof d.then == "function")
          return O(y, $u(d), h);
        if (d.$$typeof === bt)
          return O(
            y,
            Vu(y, d),
            h
          );
        ku(y, d);
      }
      return null;
    }
    function v(y, d, h, A) {
      var Q = d !== null ? d.key : null;
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return Q !== null ? null : c(y, d, "" + h, A);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case B:
            return h.key === Q ? f(y, d, h, A) : null;
          case j:
            return h.key === Q ? m(y, d, h, A) : null;
          case Vt:
            return h = qe(h), v(y, d, h, A);
        }
        if (zl(h) || Kt(h))
          return Q !== null ? null : E(y, d, h, A, null);
        if (typeof h.then == "function")
          return v(
            y,
            d,
            $u(h),
            A
          );
        if (h.$$typeof === bt)
          return v(
            y,
            d,
            Vu(y, h),
            A
          );
        ku(y, h);
      }
      return null;
    }
    function b(y, d, h, A, Q) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return y = y.get(h) || null, c(d, y, "" + A, Q);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case B:
            return y = y.get(
              A.key === null ? h : A.key
            ) || null, f(d, y, A, Q);
          case j:
            return y = y.get(
              A.key === null ? h : A.key
            ) || null, m(d, y, A, Q);
          case Vt:
            return A = qe(A), b(
              y,
              d,
              h,
              A,
              Q
            );
        }
        if (zl(A) || Kt(A))
          return y = y.get(h) || null, E(d, y, A, Q, null);
        if (typeof A.then == "function")
          return b(
            y,
            d,
            h,
            $u(A),
            Q
          );
        if (A.$$typeof === bt)
          return b(
            y,
            d,
            h,
            Vu(d, A),
            Q
          );
        ku(d, A);
      }
      return null;
    }
    function x(y, d, h, A) {
      for (var Q = null, at = null, X = d, $ = d = 0, tt = null; X !== null && $ < h.length; $++) {
        X.index > $ ? (tt = X, X = null) : tt = X.sibling;
        var ut = v(
          y,
          X,
          h[$],
          A
        );
        if (ut === null) {
          X === null && (X = tt);
          break;
        }
        t && X && ut.alternate === null && l(y, X), d = n(ut, d, $), at === null ? Q = ut : at.sibling = ut, at = ut, X = tt;
      }
      if ($ === h.length)
        return e(y, X), et && jl(y, $), Q;
      if (X === null) {
        for (; $ < h.length; $++)
          X = O(y, h[$], A), X !== null && (d = n(
            X,
            d,
            $
          ), at === null ? Q = X : at.sibling = X, at = X);
        return et && jl(y, $), Q;
      }
      for (X = a(X); $ < h.length; $++)
        tt = b(
          X,
          y,
          $,
          h[$],
          A
        ), tt !== null && (t && tt.alternate !== null && X.delete(
          tt.key === null ? $ : tt.key
        ), d = n(
          tt,
          d,
          $
        ), at === null ? Q = tt : at.sibling = tt, at = tt);
      return t && X.forEach(function(be) {
        return l(y, be);
      }), et && jl(y, $), Q;
    }
    function Z(y, d, h, A) {
      if (h == null) throw Error(s(151));
      for (var Q = null, at = null, X = d, $ = d = 0, tt = null, ut = h.next(); X !== null && !ut.done; $++, ut = h.next()) {
        X.index > $ ? (tt = X, X = null) : tt = X.sibling;
        var be = v(y, X, ut.value, A);
        if (be === null) {
          X === null && (X = tt);
          break;
        }
        t && X && be.alternate === null && l(y, X), d = n(be, d, $), at === null ? Q = be : at.sibling = be, at = be, X = tt;
      }
      if (ut.done)
        return e(y, X), et && jl(y, $), Q;
      if (X === null) {
        for (; !ut.done; $++, ut = h.next())
          ut = O(y, ut.value, A), ut !== null && (d = n(ut, d, $), at === null ? Q = ut : at.sibling = ut, at = ut);
        return et && jl(y, $), Q;
      }
      for (X = a(X); !ut.done; $++, ut = h.next())
        ut = b(X, y, $, ut.value, A), ut !== null && (t && ut.alternate !== null && X.delete(ut.key === null ? $ : ut.key), d = n(ut, d, $), at === null ? Q = ut : at.sibling = ut, at = ut);
      return t && X.forEach(function(lh) {
        return l(y, lh);
      }), et && jl(y, $), Q;
    }
    function ht(y, d, h, A) {
      if (typeof h == "object" && h !== null && h.type === V && h.key === null && (h = h.props.children), typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case B:
            t: {
              for (var Q = h.key; d !== null; ) {
                if (d.key === Q) {
                  if (Q = h.type, Q === V) {
                    if (d.tag === 7) {
                      e(
                        y,
                        d.sibling
                      ), A = u(
                        d,
                        h.props.children
                      ), A.return = y, y = A;
                      break t;
                    }
                  } else if (d.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === Vt && qe(Q) === d.type) {
                    e(
                      y,
                      d.sibling
                    ), A = u(d, h.props), Ja(A, h), A.return = y, y = A;
                    break t;
                  }
                  e(y, d);
                  break;
                } else l(y, d);
                d = d.sibling;
              }
              h.type === V ? (A = Ue(
                h.props.children,
                y.mode,
                A,
                h.key
              ), A.return = y, y = A) : (A = Qu(
                h.type,
                h.key,
                h.props,
                null,
                y.mode,
                A
              ), Ja(A, h), A.return = y, y = A);
            }
            return i(y);
          case j:
            t: {
              for (Q = h.key; d !== null; ) {
                if (d.key === Q)
                  if (d.tag === 4 && d.stateNode.containerInfo === h.containerInfo && d.stateNode.implementation === h.implementation) {
                    e(
                      y,
                      d.sibling
                    ), A = u(d, h.children || []), A.return = y, y = A;
                    break t;
                  } else {
                    e(y, d);
                    break;
                  }
                else l(y, d);
                d = d.sibling;
              }
              A = Ti(h, y.mode, A), A.return = y, y = A;
            }
            return i(y);
          case Vt:
            return h = qe(h), ht(
              y,
              d,
              h,
              A
            );
        }
        if (zl(h))
          return x(
            y,
            d,
            h,
            A
          );
        if (Kt(h)) {
          if (Q = Kt(h), typeof Q != "function") throw Error(s(150));
          return h = Q.call(h), Z(
            y,
            d,
            h,
            A
          );
        }
        if (typeof h.then == "function")
          return ht(
            y,
            d,
            $u(h),
            A
          );
        if (h.$$typeof === bt)
          return ht(
            y,
            d,
            Vu(y, h),
            A
          );
        ku(y, h);
      }
      return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, d !== null && d.tag === 6 ? (e(y, d.sibling), A = u(d, h), A.return = y, y = A) : (e(y, d), A = zi(h, y.mode, A), A.return = y, y = A), i(y)) : e(y, d);
    }
    return function(y, d, h, A) {
      try {
        Ka = 0;
        var Q = ht(
          y,
          d,
          h,
          A
        );
        return sa = null, Q;
      } catch (X) {
        if (X === fa || X === Ju) throw X;
        var at = ul(29, X, null, y.mode);
        return at.lanes = A, at.return = y, at;
      } finally {
      }
    };
  }
  var je = Hs(!0), Rs = Hs(!1), ae = !1;
  function qi(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Bi(t, l) {
    t = t.updateQueue, l.updateQueue === t && (l.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function ue(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ne(t, l, e) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (nt & 2) !== 0) {
      var u = a.pending;
      return u === null ? l.next = l : (l.next = u.next, u.next = l), a.pending = l, l = Xu(t), ms(t, null, e), l;
    }
    return Gu(t, a, l, e), Xu(t);
  }
  function wa(t, l, e) {
    if (l = l.updateQueue, l !== null && (l = l.shared, (e & 4194048) !== 0)) {
      var a = l.lanes;
      a &= t.pendingLanes, e |= a, l.lanes = e, Ef(t, e);
    }
  }
  function ji(t, l) {
    var e = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, e = e.next;
        } while (e !== null);
        n === null ? u = n = l : n = n.next = l;
      } else u = n = l;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = e;
      return;
    }
    t = e.lastBaseUpdate, t === null ? e.firstBaseUpdate = l : t.next = l, e.lastBaseUpdate = l;
  }
  var Yi = !1;
  function $a() {
    if (Yi) {
      var t = ca;
      if (t !== null) throw t;
    }
  }
  function ka(t, l, e, a) {
    Yi = !1;
    var u = t.updateQueue;
    ae = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, c = u.shared.pending;
    if (c !== null) {
      u.shared.pending = null;
      var f = c, m = f.next;
      f.next = null, i === null ? n = m : i.next = m, i = f;
      var E = t.alternate;
      E !== null && (E = E.updateQueue, c = E.lastBaseUpdate, c !== i && (c === null ? E.firstBaseUpdate = m : c.next = m, E.lastBaseUpdate = f));
    }
    if (n !== null) {
      var O = u.baseState;
      i = 0, E = m = f = null, c = n;
      do {
        var v = c.lane & -536870913, b = v !== c.lane;
        if (b ? (P & v) === v : (a & v) === v) {
          v !== 0 && v === ia && (Yi = !0), E !== null && (E = E.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          t: {
            var x = t, Z = c;
            v = l;
            var ht = e;
            switch (Z.tag) {
              case 1:
                if (x = Z.payload, typeof x == "function") {
                  O = x.call(ht, O, v);
                  break t;
                }
                O = x;
                break t;
              case 3:
                x.flags = x.flags & -65537 | 128;
              case 0:
                if (x = Z.payload, v = typeof x == "function" ? x.call(ht, O, v) : x, v == null) break t;
                O = H({}, O, v);
                break t;
              case 2:
                ae = !0;
            }
          }
          v = c.callback, v !== null && (t.flags |= 64, b && (t.flags |= 8192), b = u.callbacks, b === null ? u.callbacks = [v] : b.push(v));
        } else
          b = {
            lane: v,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, E === null ? (m = E = b, f = O) : E = E.next = b, i |= v;
        if (c = c.next, c === null) {
          if (c = u.shared.pending, c === null)
            break;
          b = c, c = b.next, b.next = null, u.lastBaseUpdate = b, u.shared.pending = null;
        }
      } while (!0);
      E === null && (f = O), u.baseState = f, u.firstBaseUpdate = m, u.lastBaseUpdate = E, n === null && (u.shared.lanes = 0), oe |= i, t.lanes = i, t.memoizedState = O;
    }
  }
  function Cs(t, l) {
    if (typeof t != "function")
      throw Error(s(191, t));
    t.call(l);
  }
  function qs(t, l) {
    var e = t.callbacks;
    if (e !== null)
      for (t.callbacks = null, t = 0; t < e.length; t++)
        Cs(e[t], l);
  }
  var oa = r(null), Wu = r(0);
  function Bs(t, l) {
    t = wl, q(Wu, t), q(oa, l), wl = t | l.baseLanes;
  }
  function xi() {
    q(Wu, wl), q(oa, oa.current);
  }
  function Gi() {
    wl = Wu.current, M(oa), M(Wu);
  }
  var nl = r(null), pl = null;
  function ie(t) {
    var l = t.alternate;
    q(_t, _t.current & 1), q(nl, t), pl === null && (l === null || oa.current !== null || l.memoizedState !== null) && (pl = t);
  }
  function Xi(t) {
    q(_t, _t.current), q(nl, t), pl === null && (pl = t);
  }
  function js(t) {
    t.tag === 22 ? (q(_t, _t.current), q(nl, t), pl === null && (pl = t)) : ce();
  }
  function ce() {
    q(_t, _t.current), q(nl, nl.current);
  }
  function il(t) {
    M(nl), pl === t && (pl = null), M(_t);
  }
  var _t = r(0);
  function Fu(t) {
    for (var l = t; l !== null; ) {
      if (l.tag === 13) {
        var e = l.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || Jc(e) || wc(e)))
          return l;
      } else if (l.tag === 19 && (l.memoizedProps.revealOrder === "forwards" || l.memoizedProps.revealOrder === "backwards" || l.memoizedProps.revealOrder === "unstable_legacy-backwards" || l.memoizedProps.revealOrder === "together")) {
        if ((l.flags & 128) !== 0) return l;
      } else if (l.child !== null) {
        l.child.return = l, l = l.child;
        continue;
      }
      if (l === t) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === t) return null;
        l = l.return;
      }
      l.sibling.return = l.return, l = l.sibling;
    }
    return null;
  }
  var Gl = 0, w = null, rt = null, Dt = null, Iu = !1, da = !1, Ye = !1, Pu = 0, Wa = 0, ra = null, Ky = 0;
  function zt() {
    throw Error(s(321));
  }
  function Qi(t, l) {
    if (l === null) return !1;
    for (var e = 0; e < l.length && e < t.length; e++)
      if (!al(t[e], l[e])) return !1;
    return !0;
  }
  function Zi(t, l, e, a, u, n) {
    return Gl = n, w = l, l.memoizedState = null, l.updateQueue = null, l.lanes = 0, _.H = t === null || t.memoizedState === null ? bo : ac, Ye = !1, n = e(a, u), Ye = !1, da && (n = xs(
      l,
      e,
      a,
      u
    )), Ys(t), n;
  }
  function Ys(t) {
    _.H = Pa;
    var l = rt !== null && rt.next !== null;
    if (Gl = 0, Dt = rt = w = null, Iu = !1, Wa = 0, ra = null, l) throw Error(s(300));
    t === null || Ut || (t = t.dependencies, t !== null && Lu(t) && (Ut = !0));
  }
  function xs(t, l, e, a) {
    w = t;
    var u = 0;
    do {
      if (da && (ra = null), Wa = 0, da = !1, 25 <= u) throw Error(s(301));
      if (u += 1, Dt = rt = null, t.updateQueue != null) {
        var n = t.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      _.H = zo, n = l(e, a);
    } while (da);
    return n;
  }
  function Jy() {
    var t = _.H, l = t.useState()[0];
    return l = typeof l.then == "function" ? Fa(l) : l, t = t.useState()[0], (rt !== null ? rt.memoizedState : null) !== t && (w.flags |= 1024), l;
  }
  function Li() {
    var t = Pu !== 0;
    return Pu = 0, t;
  }
  function Vi(t, l, e) {
    l.updateQueue = t.updateQueue, l.flags &= -2053, t.lanes &= ~e;
  }
  function Ki(t) {
    if (Iu) {
      for (t = t.memoizedState; t !== null; ) {
        var l = t.queue;
        l !== null && (l.pending = null), t = t.next;
      }
      Iu = !1;
    }
    Gl = 0, Dt = rt = w = null, da = !1, Wa = Pu = 0, ra = null;
  }
  function Zt() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Dt === null ? w.memoizedState = Dt = t : Dt = Dt.next = t, Dt;
  }
  function At() {
    if (rt === null) {
      var t = w.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = rt.next;
    var l = Dt === null ? w.memoizedState : Dt.next;
    if (l !== null)
      Dt = l, rt = t;
    else {
      if (t === null)
        throw w.alternate === null ? Error(s(467)) : Error(s(310));
      rt = t, t = {
        memoizedState: rt.memoizedState,
        baseState: rt.baseState,
        baseQueue: rt.baseQueue,
        queue: rt.queue,
        next: null
      }, Dt === null ? w.memoizedState = Dt = t : Dt = Dt.next = t;
    }
    return Dt;
  }
  function tn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Fa(t) {
    var l = Wa;
    return Wa += 1, ra === null && (ra = []), t = Ds(ra, t, l), l = w, (Dt === null ? l.memoizedState : Dt.next) === null && (l = l.alternate, _.H = l === null || l.memoizedState === null ? bo : ac), t;
  }
  function ln(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Fa(t);
      if (t.$$typeof === bt) return jt(t);
    }
    throw Error(s(438, String(t)));
  }
  function Ji(t) {
    var l = null, e = w.updateQueue;
    if (e !== null && (l = e.memoCache), l == null) {
      var a = w.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (l = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (l == null && (l = { data: [], index: 0 }), e === null && (e = tn(), w.updateQueue = e), e.memoCache = l, e = l.data[l.index], e === void 0)
      for (e = l.data[l.index] = Array(t), a = 0; a < t; a++)
        e[a] = Qe;
    return l.index++, e;
  }
  function Xl(t, l) {
    return typeof l == "function" ? l(t) : l;
  }
  function en(t) {
    var l = At();
    return wi(l, rt, t);
  }
  function wi(t, l, e) {
    var a = t.queue;
    if (a === null) throw Error(s(311));
    a.lastRenderedReducer = e;
    var u = t.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      l.baseQueue = u = n, a.pending = null;
    }
    if (n = t.baseState, u === null) t.memoizedState = n;
    else {
      l = u.next;
      var c = i = null, f = null, m = l, E = !1;
      do {
        var O = m.lane & -536870913;
        if (O !== m.lane ? (P & O) === O : (Gl & O) === O) {
          var v = m.revertLane;
          if (v === 0)
            f !== null && (f = f.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }), O === ia && (E = !0);
          else if ((Gl & v) === v) {
            m = m.next, v === ia && (E = !0);
            continue;
          } else
            O = {
              lane: 0,
              revertLane: m.revertLane,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }, f === null ? (c = f = O, i = n) : f = f.next = O, w.lanes |= v, oe |= v;
          O = m.action, Ye && e(n, O), n = m.hasEagerState ? m.eagerState : e(n, O);
        } else
          v = {
            lane: O,
            revertLane: m.revertLane,
            gesture: m.gesture,
            action: m.action,
            hasEagerState: m.hasEagerState,
            eagerState: m.eagerState,
            next: null
          }, f === null ? (c = f = v, i = n) : f = f.next = v, w.lanes |= O, oe |= O;
        m = m.next;
      } while (m !== null && m !== l);
      if (f === null ? i = n : f.next = c, !al(n, t.memoizedState) && (Ut = !0, E && (e = ca, e !== null)))
        throw e;
      t.memoizedState = n, t.baseState = i, t.baseQueue = f, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function $i(t) {
    var l = At(), e = l.queue;
    if (e === null) throw Error(s(311));
    e.lastRenderedReducer = t;
    var a = e.dispatch, u = e.pending, n = l.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = u = u.next;
      do
        n = t(n, i.action), i = i.next;
      while (i !== u);
      al(n, l.memoizedState) || (Ut = !0), l.memoizedState = n, l.baseQueue === null && (l.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function Gs(t, l, e) {
    var a = w, u = At(), n = et;
    if (n) {
      if (e === void 0) throw Error(s(407));
      e = e();
    } else e = l();
    var i = !al(
      (rt || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, Ut = !0), u = u.queue, Fi(Zs.bind(null, a, u, t), [
      t
    ]), u.getSnapshot !== l || i || Dt !== null && Dt.memoizedState.tag & 1) {
      if (a.flags |= 2048, ya(
        9,
        { destroy: void 0 },
        Qs.bind(
          null,
          a,
          u,
          e,
          l
        ),
        null
      ), vt === null) throw Error(s(349));
      n || (Gl & 127) !== 0 || Xs(a, l, e);
    }
    return e;
  }
  function Xs(t, l, e) {
    t.flags |= 16384, t = { getSnapshot: l, value: e }, l = w.updateQueue, l === null ? (l = tn(), w.updateQueue = l, l.stores = [t]) : (e = l.stores, e === null ? l.stores = [t] : e.push(t));
  }
  function Qs(t, l, e, a) {
    l.value = e, l.getSnapshot = a, Ls(l) && Vs(t);
  }
  function Zs(t, l, e) {
    return e(function() {
      Ls(l) && Vs(t);
    });
  }
  function Ls(t) {
    var l = t.getSnapshot;
    t = t.value;
    try {
      var e = l();
      return !al(t, e);
    } catch {
      return !0;
    }
  }
  function Vs(t) {
    var l = De(t, 2);
    l !== null && It(l, t, 2);
  }
  function ki(t) {
    var l = Zt();
    if (typeof t == "function") {
      var e = t;
      if (t = e(), Ye) {
        Wl(!0);
        try {
          e();
        } finally {
          Wl(!1);
        }
      }
    }
    return l.memoizedState = l.baseState = t, l.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Xl,
      lastRenderedState: t
    }, l;
  }
  function Ks(t, l, e, a) {
    return t.baseState = e, wi(
      t,
      rt,
      typeof a == "function" ? a : Xl
    );
  }
  function wy(t, l, e, a, u) {
    if (nn(t)) throw Error(s(485));
    if (t = l.action, t !== null) {
      var n = {
        payload: u,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      _.T !== null ? e(!0) : n.isTransition = !1, a(n), e = l.pending, e === null ? (n.next = l.pending = n, Js(l, n)) : (n.next = e.next, l.pending = e.next = n);
    }
  }
  function Js(t, l) {
    var e = l.action, a = l.payload, u = t.state;
    if (l.isTransition) {
      var n = _.T, i = {};
      _.T = i;
      try {
        var c = e(u, a), f = _.S;
        f !== null && f(i, c), ws(t, l, c);
      } catch (m) {
        Wi(t, l, m);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), _.T = n;
      }
    } else
      try {
        n = e(u, a), ws(t, l, n);
      } catch (m) {
        Wi(t, l, m);
      }
  }
  function ws(t, l, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        $s(t, l, a);
      },
      function(a) {
        return Wi(t, l, a);
      }
    ) : $s(t, l, e);
  }
  function $s(t, l, e) {
    l.status = "fulfilled", l.value = e, ks(l), t.state = e, l = t.pending, l !== null && (e = l.next, e === l ? t.pending = null : (e = e.next, l.next = e, Js(t, e)));
  }
  function Wi(t, l, e) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        l.status = "rejected", l.reason = e, ks(l), l = l.next;
      while (l !== a);
    }
    t.action = null;
  }
  function ks(t) {
    t = t.listeners;
    for (var l = 0; l < t.length; l++) (0, t[l])();
  }
  function Ws(t, l) {
    return l;
  }
  function Fs(t, l) {
    if (et) {
      var e = vt.formState;
      if (e !== null) {
        t: {
          var a = w;
          if (et) {
            if (gt) {
              l: {
                for (var u = gt, n = gl; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break l;
                  }
                  if (u = Sl(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break l;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                gt = Sl(
                  u.nextSibling
                ), a = u.data === "F!";
                break t;
              }
            }
            le(a);
          }
          a = !1;
        }
        a && (l = e[0]);
      }
    }
    return e = Zt(), e.memoizedState = e.baseState = l, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ws,
      lastRenderedState: l
    }, e.queue = a, e = go.bind(
      null,
      w,
      a
    ), a.dispatch = e, a = ki(!1), n = ec.bind(
      null,
      w,
      !1,
      a.queue
    ), a = Zt(), u = {
      state: l,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = u, e = wy.bind(
      null,
      w,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = t, [l, e, !1];
  }
  function Is(t) {
    var l = At();
    return Ps(l, rt, t);
  }
  function Ps(t, l, e) {
    if (l = wi(
      t,
      l,
      Ws
    )[0], t = en(Xl)[0], typeof l == "object" && l !== null && typeof l.then == "function")
      try {
        var a = Fa(l);
      } catch (i) {
        throw i === fa ? Ju : i;
      }
    else a = l;
    l = At();
    var u = l.queue, n = u.dispatch;
    return e !== l.memoizedState && (w.flags |= 2048, ya(
      9,
      { destroy: void 0 },
      $y.bind(null, u, e),
      null
    )), [a, n, t];
  }
  function $y(t, l) {
    t.action = l;
  }
  function to(t) {
    var l = At(), e = rt;
    if (e !== null)
      return Ps(l, e, t);
    At(), l = l.memoizedState, e = At();
    var a = e.queue.dispatch;
    return e.memoizedState = t, [l, a, !1];
  }
  function ya(t, l, e, a) {
    return t = { tag: t, create: e, deps: a, inst: l, next: null }, l = w.updateQueue, l === null && (l = tn(), w.updateQueue = l), e = l.lastEffect, e === null ? l.lastEffect = t.next = t : (a = e.next, e.next = t, t.next = a, l.lastEffect = t), t;
  }
  function lo() {
    return At().memoizedState;
  }
  function an(t, l, e, a) {
    var u = Zt();
    w.flags |= t, u.memoizedState = ya(
      1 | l,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function un(t, l, e, a) {
    var u = At();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    rt !== null && a !== null && Qi(a, rt.memoizedState.deps) ? u.memoizedState = ya(l, n, e, a) : (w.flags |= t, u.memoizedState = ya(
      1 | l,
      n,
      e,
      a
    ));
  }
  function eo(t, l) {
    an(8390656, 8, t, l);
  }
  function Fi(t, l) {
    un(2048, 8, t, l);
  }
  function ky(t) {
    w.flags |= 4;
    var l = w.updateQueue;
    if (l === null)
      l = tn(), w.updateQueue = l, l.events = [t];
    else {
      var e = l.events;
      e === null ? l.events = [t] : e.push(t);
    }
  }
  function ao(t) {
    var l = At().memoizedState;
    return ky({ ref: l, nextImpl: t }), function() {
      if ((nt & 2) !== 0) throw Error(s(440));
      return l.impl.apply(void 0, arguments);
    };
  }
  function uo(t, l) {
    return un(4, 2, t, l);
  }
  function no(t, l) {
    return un(4, 4, t, l);
  }
  function io(t, l) {
    if (typeof l == "function") {
      t = t();
      var e = l(t);
      return function() {
        typeof e == "function" ? e() : l(null);
      };
    }
    if (l != null)
      return t = t(), l.current = t, function() {
        l.current = null;
      };
  }
  function co(t, l, e) {
    e = e != null ? e.concat([t]) : null, un(4, 4, io.bind(null, l, t), e);
  }
  function Ii() {
  }
  function fo(t, l) {
    var e = At();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    return l !== null && Qi(l, a[1]) ? a[0] : (e.memoizedState = [t, l], t);
  }
  function so(t, l) {
    var e = At();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    if (l !== null && Qi(l, a[1]))
      return a[0];
    if (a = t(), Ye) {
      Wl(!0);
      try {
        t();
      } finally {
        Wl(!1);
      }
    }
    return e.memoizedState = [a, l], a;
  }
  function Pi(t, l, e) {
    return e === void 0 || (Gl & 1073741824) !== 0 && (P & 261930) === 0 ? t.memoizedState = l : (t.memoizedState = e, t = dd(), w.lanes |= t, oe |= t, e);
  }
  function oo(t, l, e, a) {
    return al(e, l) ? e : oa.current !== null ? (t = Pi(t, e, a), al(t, l) || (Ut = !0), t) : (Gl & 42) === 0 || (Gl & 1073741824) !== 0 && (P & 261930) === 0 ? (Ut = !0, t.memoizedState = e) : (t = dd(), w.lanes |= t, oe |= t, l);
  }
  function ro(t, l, e, a, u) {
    var n = C.p;
    C.p = n !== 0 && 8 > n ? n : 8;
    var i = _.T, c = {};
    _.T = c, ec(t, !1, l, e);
    try {
      var f = u(), m = _.S;
      if (m !== null && m(c, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var E = Vy(
          f,
          a
        );
        Ia(
          t,
          l,
          E,
          sl(t)
        );
      } else
        Ia(
          t,
          l,
          a,
          sl(t)
        );
    } catch (O) {
      Ia(
        t,
        l,
        { then: function() {
        }, status: "rejected", reason: O },
        sl()
      );
    } finally {
      C.p = n, i !== null && c.types !== null && (i.types = c.types), _.T = i;
    }
  }
  function Wy() {
  }
  function tc(t, l, e, a) {
    if (t.tag !== 5) throw Error(s(476));
    var u = yo(t).queue;
    ro(
      t,
      u,
      l,
      L,
      e === null ? Wy : function() {
        return ho(t), e(a);
      }
    );
  }
  function yo(t) {
    var l = t.memoizedState;
    if (l !== null) return l;
    l = {
      memoizedState: L,
      baseState: L,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Xl,
        lastRenderedState: L
      },
      next: null
    };
    var e = {};
    return l.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Xl,
        lastRenderedState: e
      },
      next: null
    }, t.memoizedState = l, t = t.alternate, t !== null && (t.memoizedState = l), l;
  }
  function ho(t) {
    var l = yo(t);
    l.next === null && (l = t.alternate.memoizedState), Ia(
      t,
      l.next.queue,
      {},
      sl()
    );
  }
  function lc() {
    return jt(mu);
  }
  function mo() {
    return At().memoizedState;
  }
  function vo() {
    return At().memoizedState;
  }
  function Fy(t) {
    for (var l = t.return; l !== null; ) {
      switch (l.tag) {
        case 24:
        case 3:
          var e = sl();
          t = ue(e);
          var a = ne(l, t, e);
          a !== null && (It(a, l, e), wa(a, l, e)), l = { cache: Ni() }, t.payload = l;
          return;
      }
      l = l.return;
    }
  }
  function Iy(t, l, e) {
    var a = sl();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, nn(t) ? po(l, e) : (e = Si(t, l, e, a), e !== null && (It(e, t, a), So(e, l, a)));
  }
  function go(t, l, e) {
    var a = sl();
    Ia(t, l, e, a);
  }
  function Ia(t, l, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (nn(t)) po(l, u);
    else {
      var n = t.alternate;
      if (t.lanes === 0 && (n === null || n.lanes === 0) && (n = l.lastRenderedReducer, n !== null))
        try {
          var i = l.lastRenderedState, c = n(i, e);
          if (u.hasEagerState = !0, u.eagerState = c, al(c, i))
            return Gu(t, l, u, 0), vt === null && xu(), !1;
        } catch {
        } finally {
        }
      if (e = Si(t, l, u, a), e !== null)
        return It(e, t, a), So(e, l, a), !0;
    }
    return !1;
  }
  function ec(t, l, e, a) {
    if (a = {
      lane: 2,
      revertLane: qc(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, nn(t)) {
      if (l) throw Error(s(479));
    } else
      l = Si(
        t,
        e,
        a,
        2
      ), l !== null && It(l, t, 2);
  }
  function nn(t) {
    var l = t.alternate;
    return t === w || l !== null && l === w;
  }
  function po(t, l) {
    da = Iu = !0;
    var e = t.pending;
    e === null ? l.next = l : (l.next = e.next, e.next = l), t.pending = l;
  }
  function So(t, l, e) {
    if ((e & 4194048) !== 0) {
      var a = l.lanes;
      a &= t.pendingLanes, e |= a, l.lanes = e, Ef(t, e);
    }
  }
  var Pa = {
    readContext: jt,
    use: ln,
    useCallback: zt,
    useContext: zt,
    useEffect: zt,
    useImperativeHandle: zt,
    useLayoutEffect: zt,
    useInsertionEffect: zt,
    useMemo: zt,
    useReducer: zt,
    useRef: zt,
    useState: zt,
    useDebugValue: zt,
    useDeferredValue: zt,
    useTransition: zt,
    useSyncExternalStore: zt,
    useId: zt,
    useHostTransitionStatus: zt,
    useFormState: zt,
    useActionState: zt,
    useOptimistic: zt,
    useMemoCache: zt,
    useCacheRefresh: zt
  };
  Pa.useEffectEvent = zt;
  var bo = {
    readContext: jt,
    use: ln,
    useCallback: function(t, l) {
      return Zt().memoizedState = [
        t,
        l === void 0 ? null : l
      ], t;
    },
    useContext: jt,
    useEffect: eo,
    useImperativeHandle: function(t, l, e) {
      e = e != null ? e.concat([t]) : null, an(
        4194308,
        4,
        io.bind(null, l, t),
        e
      );
    },
    useLayoutEffect: function(t, l) {
      return an(4194308, 4, t, l);
    },
    useInsertionEffect: function(t, l) {
      an(4, 2, t, l);
    },
    useMemo: function(t, l) {
      var e = Zt();
      l = l === void 0 ? null : l;
      var a = t();
      if (Ye) {
        Wl(!0);
        try {
          t();
        } finally {
          Wl(!1);
        }
      }
      return e.memoizedState = [a, l], a;
    },
    useReducer: function(t, l, e) {
      var a = Zt();
      if (e !== void 0) {
        var u = e(l);
        if (Ye) {
          Wl(!0);
          try {
            e(l);
          } finally {
            Wl(!1);
          }
        }
      } else u = l;
      return a.memoizedState = a.baseState = u, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: u
      }, a.queue = t, t = t.dispatch = Iy.bind(
        null,
        w,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var l = Zt();
      return t = { current: t }, l.memoizedState = t;
    },
    useState: function(t) {
      t = ki(t);
      var l = t.queue, e = go.bind(null, w, l);
      return l.dispatch = e, [t.memoizedState, e];
    },
    useDebugValue: Ii,
    useDeferredValue: function(t, l) {
      var e = Zt();
      return Pi(e, t, l);
    },
    useTransition: function() {
      var t = ki(!1);
      return t = ro.bind(
        null,
        w,
        t.queue,
        !0,
        !1
      ), Zt().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, l, e) {
      var a = w, u = Zt();
      if (et) {
        if (e === void 0)
          throw Error(s(407));
        e = e();
      } else {
        if (e = l(), vt === null)
          throw Error(s(349));
        (P & 127) !== 0 || Xs(a, l, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: l };
      return u.queue = n, eo(Zs.bind(null, a, n, t), [
        t
      ]), a.flags |= 2048, ya(
        9,
        { destroy: void 0 },
        Qs.bind(
          null,
          a,
          n,
          e,
          l
        ),
        null
      ), e;
    },
    useId: function() {
      var t = Zt(), l = vt.identifierPrefix;
      if (et) {
        var e = Dl, a = Ml;
        e = (a & ~(1 << 32 - el(a) - 1)).toString(32) + e, l = "_" + l + "R_" + e, e = Pu++, 0 < e && (l += "H" + e.toString(32)), l += "_";
      } else
        e = Ky++, l = "_" + l + "r_" + e.toString(32) + "_";
      return t.memoizedState = l;
    },
    useHostTransitionStatus: lc,
    useFormState: Fs,
    useActionState: Fs,
    useOptimistic: function(t) {
      var l = Zt();
      l.memoizedState = l.baseState = t;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return l.queue = e, l = ec.bind(
        null,
        w,
        !0,
        e
      ), e.dispatch = l, [t, l];
    },
    useMemoCache: Ji,
    useCacheRefresh: function() {
      return Zt().memoizedState = Fy.bind(
        null,
        w
      );
    },
    useEffectEvent: function(t) {
      var l = Zt(), e = { impl: t };
      return l.memoizedState = e, function() {
        if ((nt & 2) !== 0)
          throw Error(s(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, ac = {
    readContext: jt,
    use: ln,
    useCallback: fo,
    useContext: jt,
    useEffect: Fi,
    useImperativeHandle: co,
    useInsertionEffect: uo,
    useLayoutEffect: no,
    useMemo: so,
    useReducer: en,
    useRef: lo,
    useState: function() {
      return en(Xl);
    },
    useDebugValue: Ii,
    useDeferredValue: function(t, l) {
      var e = At();
      return oo(
        e,
        rt.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = en(Xl)[0], l = At().memoizedState;
      return [
        typeof t == "boolean" ? t : Fa(t),
        l
      ];
    },
    useSyncExternalStore: Gs,
    useId: mo,
    useHostTransitionStatus: lc,
    useFormState: Is,
    useActionState: Is,
    useOptimistic: function(t, l) {
      var e = At();
      return Ks(e, rt, t, l);
    },
    useMemoCache: Ji,
    useCacheRefresh: vo
  };
  ac.useEffectEvent = ao;
  var zo = {
    readContext: jt,
    use: ln,
    useCallback: fo,
    useContext: jt,
    useEffect: Fi,
    useImperativeHandle: co,
    useInsertionEffect: uo,
    useLayoutEffect: no,
    useMemo: so,
    useReducer: $i,
    useRef: lo,
    useState: function() {
      return $i(Xl);
    },
    useDebugValue: Ii,
    useDeferredValue: function(t, l) {
      var e = At();
      return rt === null ? Pi(e, t, l) : oo(
        e,
        rt.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = $i(Xl)[0], l = At().memoizedState;
      return [
        typeof t == "boolean" ? t : Fa(t),
        l
      ];
    },
    useSyncExternalStore: Gs,
    useId: mo,
    useHostTransitionStatus: lc,
    useFormState: to,
    useActionState: to,
    useOptimistic: function(t, l) {
      var e = At();
      return rt !== null ? Ks(e, rt, t, l) : (e.baseState = t, [t, e.queue.dispatch]);
    },
    useMemoCache: Ji,
    useCacheRefresh: vo
  };
  zo.useEffectEvent = ao;
  function uc(t, l, e, a) {
    l = t.memoizedState, e = e(a, l), e = e == null ? l : H({}, l, e), t.memoizedState = e, t.lanes === 0 && (t.updateQueue.baseState = e);
  }
  var nc = {
    enqueueSetState: function(t, l, e) {
      t = t._reactInternals;
      var a = sl(), u = ue(a);
      u.payload = l, e != null && (u.callback = e), l = ne(t, u, a), l !== null && (It(l, t, a), wa(l, t, a));
    },
    enqueueReplaceState: function(t, l, e) {
      t = t._reactInternals;
      var a = sl(), u = ue(a);
      u.tag = 1, u.payload = l, e != null && (u.callback = e), l = ne(t, u, a), l !== null && (It(l, t, a), wa(l, t, a));
    },
    enqueueForceUpdate: function(t, l) {
      t = t._reactInternals;
      var e = sl(), a = ue(e);
      a.tag = 2, l != null && (a.callback = l), l = ne(t, a, e), l !== null && (It(l, t, e), wa(l, t, e));
    }
  };
  function To(t, l, e, a, u, n, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, n, i) : l.prototype && l.prototype.isPureReactComponent ? !Ga(e, a) || !Ga(u, n) : !0;
  }
  function Eo(t, l, e, a) {
    t = l.state, typeof l.componentWillReceiveProps == "function" && l.componentWillReceiveProps(e, a), typeof l.UNSAFE_componentWillReceiveProps == "function" && l.UNSAFE_componentWillReceiveProps(e, a), l.state !== t && nc.enqueueReplaceState(l, l.state, null);
  }
  function xe(t, l) {
    var e = l;
    if ("ref" in l) {
      e = {};
      for (var a in l)
        a !== "ref" && (e[a] = l[a]);
    }
    if (t = t.defaultProps) {
      e === l && (e = H({}, e));
      for (var u in t)
        e[u] === void 0 && (e[u] = t[u]);
    }
    return e;
  }
  function _o(t) {
    Yu(t);
  }
  function Ao(t) {
    console.error(t);
  }
  function Oo(t) {
    Yu(t);
  }
  function cn(t, l) {
    try {
      var e = t.onUncaughtError;
      e(l.value, { componentStack: l.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Mo(t, l, e) {
    try {
      var a = t.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: l.tag === 1 ? l.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function ic(t, l, e) {
    return e = ue(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      cn(t, l);
    }, e;
  }
  function Do(t) {
    return t = ue(t), t.tag = 3, t;
  }
  function Uo(t, l, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      t.payload = function() {
        return u(n);
      }, t.callback = function() {
        Mo(l, e, a);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      Mo(l, e, a), typeof u != "function" && (de === null ? de = /* @__PURE__ */ new Set([this]) : de.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Py(t, l, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (l = e.alternate, l !== null && na(
        l,
        e,
        u,
        !0
      ), e = nl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
            return pl === null ? Sn() : e.alternate === null && Tt === 0 && (Tt = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === wu ? e.flags |= 16384 : (l = e.updateQueue, l === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : l.add(a), Hc(t, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === wu ? e.flags |= 16384 : (l = e.updateQueue, l === null ? (l = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = l) : (e = l.retryQueue, e === null ? l.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Hc(t, a, u)), !1;
        }
        throw Error(s(435, e.tag));
      }
      return Hc(t, a, u), Sn(), !1;
    }
    if (et)
      return l = nl.current, l !== null ? ((l.flags & 65536) === 0 && (l.flags |= 256), l.flags |= 65536, l.lanes = u, a !== Ai && (t = Error(s(422), { cause: a }), Za(hl(t, e)))) : (a !== Ai && (l = Error(s(423), {
        cause: a
      }), Za(
        hl(l, e)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, a = hl(a, e), u = ic(
        t.stateNode,
        a,
        u
      ), ji(t, u), Tt !== 4 && (Tt = 2)), !1;
    var n = Error(s(520), { cause: a });
    if (n = hl(n, e), cu === null ? cu = [n] : cu.push(n), Tt !== 4 && (Tt = 2), l === null) return !0;
    a = hl(a, e), e = l;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, t = u & -u, e.lanes |= t, t = ic(e.stateNode, a, t), ji(e, t), !1;
        case 1:
          if (l = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof l.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (de === null || !de.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = Do(u), Uo(
              u,
              t,
              e,
              a
            ), ji(e, u), !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var cc = Error(s(461)), Ut = !1;
  function Yt(t, l, e, a) {
    l.child = t === null ? Rs(l, null, e, a) : je(
      l,
      t.child,
      e,
      a
    );
  }
  function No(t, l, e, a, u) {
    e = e.render;
    var n = l.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return Re(l), a = Zi(
      t,
      l,
      e,
      i,
      n,
      u
    ), c = Li(), t !== null && !Ut ? (Vi(t, l, u), Ql(t, l, u)) : (et && c && Ei(l), l.flags |= 1, Yt(t, l, a, u), l.child);
  }
  function Ho(t, l, e, a, u) {
    if (t === null) {
      var n = e.type;
      return typeof n == "function" && !bi(n) && n.defaultProps === void 0 && e.compare === null ? (l.tag = 15, l.type = n, Ro(
        t,
        l,
        n,
        a,
        u
      )) : (t = Qu(
        e.type,
        null,
        a,
        l,
        l.mode,
        u
      ), t.ref = l.ref, t.return = l, l.child = t);
    }
    if (n = t.child, !mc(t, u)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Ga, e(i, a) && t.ref === l.ref)
        return Ql(t, l, u);
    }
    return l.flags |= 1, t = Bl(n, a), t.ref = l.ref, t.return = l, l.child = t;
  }
  function Ro(t, l, e, a, u) {
    if (t !== null) {
      var n = t.memoizedProps;
      if (Ga(n, a) && t.ref === l.ref)
        if (Ut = !1, l.pendingProps = a = n, mc(t, u))
          (t.flags & 131072) !== 0 && (Ut = !0);
        else
          return l.lanes = t.lanes, Ql(t, l, u);
    }
    return fc(
      t,
      l,
      e,
      a,
      u
    );
  }
  function Co(t, l, e, a) {
    var u = a.children, n = t !== null ? t.memoizedState : null;
    if (t === null && l.stateNode === null && (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((l.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, t !== null) {
          for (a = l.child = t.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, l.child = null;
        return qo(
          t,
          l,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        l.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Ku(
          l,
          n !== null ? n.cachePool : null
        ), n !== null ? Bs(l, n) : xi(), js(l);
      else
        return a = l.lanes = 536870912, qo(
          t,
          l,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Ku(l, n.cachePool), Bs(l, n), ce(), l.memoizedState = null) : (t !== null && Ku(l, null), xi(), ce());
    return Yt(t, l, u, e), l.child;
  }
  function tu(t, l) {
    return t !== null && t.tag === 22 || l.stateNode !== null || (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.sibling;
  }
  function qo(t, l, e, a, u) {
    var n = Ri();
    return n = n === null ? null : { parent: Mt._currentValue, pool: n }, l.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, t !== null && Ku(l, null), xi(), js(l), t !== null && na(t, l, a, !0), l.childLanes = u, null;
  }
  function fn(t, l) {
    return l = on(
      { mode: l.mode, children: l.children },
      t.mode
    ), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Bo(t, l, e) {
    return je(l, t.child, null, e), t = fn(l, l.pendingProps), t.flags |= 2, il(l), l.memoizedState = null, t;
  }
  function t0(t, l, e) {
    var a = l.pendingProps, u = (l.flags & 128) !== 0;
    if (l.flags &= -129, t === null) {
      if (et) {
        if (a.mode === "hidden")
          return t = fn(l, a), l.lanes = 536870912, tu(null, t);
        if (Xi(l), (t = gt) ? (t = wd(
          t,
          gl
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: Pl !== null ? { id: Ml, overflow: Dl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = gs(t), e.return = l, l.child = e, Bt = l, gt = null)) : t = null, t === null) throw le(l);
        return l.lanes = 536870912, null;
      }
      return fn(l, a);
    }
    var n = t.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Xi(l), u)
        if (l.flags & 256)
          l.flags &= -257, l = Bo(
            t,
            l,
            e
          );
        else if (l.memoizedState !== null)
          l.child = t.child, l.flags |= 128, l = null;
        else throw Error(s(558));
      else if (Ut || na(t, l, e, !1), u = (e & t.childLanes) !== 0, Ut || u) {
        if (a = vt, a !== null && (i = _f(a, e), i !== 0 && i !== n.retryLane))
          throw n.retryLane = i, De(t, i), It(a, t, i), cc;
        Sn(), l = Bo(
          t,
          l,
          e
        );
      } else
        t = n.treeContext, gt = Sl(i.nextSibling), Bt = l, et = !0, te = null, gl = !1, t !== null && bs(l, t), l = fn(l, a), l.flags |= 4096;
      return l;
    }
    return t = Bl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function sn(t, l) {
    var e = l.ref;
    if (e === null)
      t !== null && t.ref !== null && (l.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(s(284));
      (t === null || t.ref !== e) && (l.flags |= 4194816);
    }
  }
  function fc(t, l, e, a, u) {
    return Re(l), e = Zi(
      t,
      l,
      e,
      a,
      void 0,
      u
    ), a = Li(), t !== null && !Ut ? (Vi(t, l, u), Ql(t, l, u)) : (et && a && Ei(l), l.flags |= 1, Yt(t, l, e, u), l.child);
  }
  function jo(t, l, e, a, u, n) {
    return Re(l), l.updateQueue = null, e = xs(
      l,
      a,
      e,
      u
    ), Ys(t), a = Li(), t !== null && !Ut ? (Vi(t, l, n), Ql(t, l, n)) : (et && a && Ei(l), l.flags |= 1, Yt(t, l, e, n), l.child);
  }
  function Yo(t, l, e, a, u) {
    if (Re(l), l.stateNode === null) {
      var n = la, i = e.contextType;
      typeof i == "object" && i !== null && (n = jt(i)), n = new e(a, n), l.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = nc, l.stateNode = n, n._reactInternals = l, n = l.stateNode, n.props = a, n.state = l.memoizedState, n.refs = {}, qi(l), i = e.contextType, n.context = typeof i == "object" && i !== null ? jt(i) : la, n.state = l.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (uc(
        l,
        e,
        i,
        a
      ), n.state = l.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && nc.enqueueReplaceState(n, n.state, null), ka(l, a, n, u), $a(), n.state = l.memoizedState), typeof n.componentDidMount == "function" && (l.flags |= 4194308), a = !0;
    } else if (t === null) {
      n = l.stateNode;
      var c = l.memoizedProps, f = xe(e, c);
      n.props = f;
      var m = n.context, E = e.contextType;
      i = la, typeof E == "object" && E !== null && (i = jt(E));
      var O = e.getDerivedStateFromProps;
      E = typeof O == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = l.pendingProps !== c, E || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || m !== i) && Eo(
        l,
        n,
        a,
        i
      ), ae = !1;
      var v = l.memoizedState;
      n.state = v, ka(l, a, n, u), $a(), m = l.memoizedState, c || v !== m || ae ? (typeof O == "function" && (uc(
        l,
        e,
        O,
        a
      ), m = l.memoizedState), (f = ae || To(
        l,
        e,
        f,
        a,
        v,
        m,
        i
      )) ? (E || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (l.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (l.flags |= 4194308), l.memoizedProps = a, l.memoizedState = m), n.props = a, n.state = m, n.context = i, a = f) : (typeof n.componentDidMount == "function" && (l.flags |= 4194308), a = !1);
    } else {
      n = l.stateNode, Bi(t, l), i = l.memoizedProps, E = xe(e, i), n.props = E, O = l.pendingProps, v = n.context, m = e.contextType, f = la, typeof m == "object" && m !== null && (f = jt(m)), c = e.getDerivedStateFromProps, (m = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== O || v !== f) && Eo(
        l,
        n,
        a,
        f
      ), ae = !1, v = l.memoizedState, n.state = v, ka(l, a, n, u), $a();
      var b = l.memoizedState;
      i !== O || v !== b || ae || t !== null && t.dependencies !== null && Lu(t.dependencies) ? (typeof c == "function" && (uc(
        l,
        e,
        c,
        a
      ), b = l.memoizedState), (E = ae || To(
        l,
        e,
        E,
        a,
        v,
        b,
        f
      ) || t !== null && t.dependencies !== null && Lu(t.dependencies)) ? (m || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, b, f), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        b,
        f
      )), typeof n.componentDidUpdate == "function" && (l.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (l.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === t.memoizedProps && v === t.memoizedState || (l.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && v === t.memoizedState || (l.flags |= 1024), l.memoizedProps = a, l.memoizedState = b), n.props = a, n.state = b, n.context = f, a = E) : (typeof n.componentDidUpdate != "function" || i === t.memoizedProps && v === t.memoizedState || (l.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && v === t.memoizedState || (l.flags |= 1024), a = !1);
    }
    return n = a, sn(t, l), a = (l.flags & 128) !== 0, n || a ? (n = l.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), l.flags |= 1, t !== null && a ? (l.child = je(
      l,
      t.child,
      null,
      u
    ), l.child = je(
      l,
      null,
      e,
      u
    )) : Yt(t, l, e, u), l.memoizedState = n.state, t = l.child) : t = Ql(
      t,
      l,
      u
    ), t;
  }
  function xo(t, l, e, a) {
    return Ne(), l.flags |= 256, Yt(t, l, e, a), l.child;
  }
  var sc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function oc(t) {
    return { baseLanes: t, cachePool: Os() };
  }
  function dc(t, l, e) {
    return t = t !== null ? t.childLanes & ~e : 0, l && (t |= fl), t;
  }
  function Go(t, l, e) {
    var a = l.pendingProps, u = !1, n = (l.flags & 128) !== 0, i;
    if ((i = n) || (i = t !== null && t.memoizedState === null ? !1 : (_t.current & 2) !== 0), i && (u = !0, l.flags &= -129), i = (l.flags & 32) !== 0, l.flags &= -33, t === null) {
      if (et) {
        if (u ? ie(l) : ce(), (t = gt) ? (t = wd(
          t,
          gl
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: Pl !== null ? { id: Ml, overflow: Dl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = gs(t), e.return = l, l.child = e, Bt = l, gt = null)) : t = null, t === null) throw le(l);
        return wc(t) ? l.lanes = 32 : l.lanes = 536870912, null;
      }
      var c = a.children;
      return a = a.fallback, u ? (ce(), u = l.mode, c = on(
        { mode: "hidden", children: c },
        u
      ), a = Ue(
        a,
        u,
        e,
        null
      ), c.return = l, a.return = l, c.sibling = a, l.child = c, a = l.child, a.memoizedState = oc(e), a.childLanes = dc(
        t,
        i,
        e
      ), l.memoizedState = sc, tu(null, a)) : (ie(l), rc(l, c));
    }
    var f = t.memoizedState;
    if (f !== null && (c = f.dehydrated, c !== null)) {
      if (n)
        l.flags & 256 ? (ie(l), l.flags &= -257, l = yc(
          t,
          l,
          e
        )) : l.memoizedState !== null ? (ce(), l.child = t.child, l.flags |= 128, l = null) : (ce(), c = a.fallback, u = l.mode, a = on(
          { mode: "visible", children: a.children },
          u
        ), c = Ue(
          c,
          u,
          e,
          null
        ), c.flags |= 2, a.return = l, c.return = l, a.sibling = c, l.child = a, je(
          l,
          t.child,
          null,
          e
        ), a = l.child, a.memoizedState = oc(e), a.childLanes = dc(
          t,
          i,
          e
        ), l.memoizedState = sc, l = tu(null, a));
      else if (ie(l), wc(c)) {
        if (i = c.nextSibling && c.nextSibling.dataset, i) var m = i.dgst;
        i = m, a = Error(s(419)), a.stack = "", a.digest = i, Za({ value: a, source: null, stack: null }), l = yc(
          t,
          l,
          e
        );
      } else if (Ut || na(t, l, e, !1), i = (e & t.childLanes) !== 0, Ut || i) {
        if (i = vt, i !== null && (a = _f(i, e), a !== 0 && a !== f.retryLane))
          throw f.retryLane = a, De(t, a), It(i, t, a), cc;
        Jc(c) || Sn(), l = yc(
          t,
          l,
          e
        );
      } else
        Jc(c) ? (l.flags |= 192, l.child = t.child, l = null) : (t = f.treeContext, gt = Sl(
          c.nextSibling
        ), Bt = l, et = !0, te = null, gl = !1, t !== null && bs(l, t), l = rc(
          l,
          a.children
        ), l.flags |= 4096);
      return l;
    }
    return u ? (ce(), c = a.fallback, u = l.mode, f = t.child, m = f.sibling, a = Bl(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 65011712, m !== null ? c = Bl(
      m,
      c
    ) : (c = Ue(
      c,
      u,
      e,
      null
    ), c.flags |= 2), c.return = l, a.return = l, a.sibling = c, l.child = a, tu(null, a), a = l.child, c = t.child.memoizedState, c === null ? c = oc(e) : (u = c.cachePool, u !== null ? (f = Mt._currentValue, u = u.parent !== f ? { parent: f, pool: f } : u) : u = Os(), c = {
      baseLanes: c.baseLanes | e,
      cachePool: u
    }), a.memoizedState = c, a.childLanes = dc(
      t,
      i,
      e
    ), l.memoizedState = sc, tu(t.child, a)) : (ie(l), e = t.child, t = e.sibling, e = Bl(e, {
      mode: "visible",
      children: a.children
    }), e.return = l, e.sibling = null, t !== null && (i = l.deletions, i === null ? (l.deletions = [t], l.flags |= 16) : i.push(t)), l.child = e, l.memoizedState = null, e);
  }
  function rc(t, l) {
    return l = on(
      { mode: "visible", children: l },
      t.mode
    ), l.return = t, t.child = l;
  }
  function on(t, l) {
    return t = ul(22, t, null, l), t.lanes = 0, t;
  }
  function yc(t, l, e) {
    return je(l, t.child, null, e), t = rc(
      l,
      l.pendingProps.children
    ), t.flags |= 2, l.memoizedState = null, t;
  }
  function Xo(t, l, e) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l), Di(t.return, l, e);
  }
  function hc(t, l, e, a, u, n) {
    var i = t.memoizedState;
    i === null ? t.memoizedState = {
      isBackwards: l,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (i.isBackwards = l, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = e, i.tailMode = u, i.treeForkCount = n);
  }
  function Qo(t, l, e) {
    var a = l.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var i = _t.current, c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, l.flags |= 128) : i &= 1, q(_t, i), Yt(t, l, a, e), a = et ? Qa : 0, !c && t !== null && (t.flags & 128) !== 0)
      t: for (t = l.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Xo(t, e, l);
        else if (t.tag === 19)
          Xo(t, e, l);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === l) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (u) {
      case "forwards":
        for (e = l.child, u = null; e !== null; )
          t = e.alternate, t !== null && Fu(t) === null && (u = e), e = e.sibling;
        e = u, e === null ? (u = l.child, l.child = null) : (u = e.sibling, e.sibling = null), hc(
          l,
          !1,
          u,
          e,
          n,
          a
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (e = null, u = l.child, l.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && Fu(t) === null) {
            l.child = u;
            break;
          }
          t = u.sibling, u.sibling = e, e = u, u = t;
        }
        hc(
          l,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        hc(
          l,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      default:
        l.memoizedState = null;
    }
    return l.child;
  }
  function Ql(t, l, e) {
    if (t !== null && (l.dependencies = t.dependencies), oe |= l.lanes, (e & l.childLanes) === 0)
      if (t !== null) {
        if (na(
          t,
          l,
          e,
          !1
        ), (e & l.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && l.child !== t.child)
      throw Error(s(153));
    if (l.child !== null) {
      for (t = l.child, e = Bl(t, t.pendingProps), l.child = e, e.return = l; t.sibling !== null; )
        t = t.sibling, e = e.sibling = Bl(t, t.pendingProps), e.return = l;
      e.sibling = null;
    }
    return l.child;
  }
  function mc(t, l) {
    return (t.lanes & l) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Lu(t)));
  }
  function l0(t, l, e) {
    switch (l.tag) {
      case 3:
        Qt(l, l.stateNode.containerInfo), ee(l, Mt, t.memoizedState.cache), Ne();
        break;
      case 27:
      case 5:
        Oa(l);
        break;
      case 4:
        Qt(l, l.stateNode.containerInfo);
        break;
      case 10:
        ee(
          l,
          l.type,
          l.memoizedProps.value
        );
        break;
      case 31:
        if (l.memoizedState !== null)
          return l.flags |= 128, Xi(l), null;
        break;
      case 13:
        var a = l.memoizedState;
        if (a !== null)
          return a.dehydrated !== null ? (ie(l), l.flags |= 128, null) : (e & l.child.childLanes) !== 0 ? Go(t, l, e) : (ie(l), t = Ql(
            t,
            l,
            e
          ), t !== null ? t.sibling : null);
        ie(l);
        break;
      case 19:
        var u = (t.flags & 128) !== 0;
        if (a = (e & l.childLanes) !== 0, a || (na(
          t,
          l,
          e,
          !1
        ), a = (e & l.childLanes) !== 0), u) {
          if (a)
            return Qo(
              t,
              l,
              e
            );
          l.flags |= 128;
        }
        if (u = l.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), q(_t, _t.current), a) break;
        return null;
      case 22:
        return l.lanes = 0, Co(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        ee(l, Mt, t.memoizedState.cache);
    }
    return Ql(t, l, e);
  }
  function Zo(t, l, e) {
    if (t !== null)
      if (t.memoizedProps !== l.pendingProps)
        Ut = !0;
      else {
        if (!mc(t, e) && (l.flags & 128) === 0)
          return Ut = !1, l0(
            t,
            l,
            e
          );
        Ut = (t.flags & 131072) !== 0;
      }
    else
      Ut = !1, et && (l.flags & 1048576) !== 0 && Ss(l, Qa, l.index);
    switch (l.lanes = 0, l.tag) {
      case 16:
        t: {
          var a = l.pendingProps;
          if (t = qe(l.elementType), l.type = t, typeof t == "function")
            bi(t) ? (a = xe(t, a), l.tag = 1, l = Yo(
              null,
              l,
              t,
              a,
              e
            )) : (l.tag = 0, l = fc(
              null,
              l,
              t,
              a,
              e
            ));
          else {
            if (t != null) {
              var u = t.$$typeof;
              if (u === Xt) {
                l.tag = 11, l = No(
                  null,
                  l,
                  t,
                  a,
                  e
                );
                break t;
              } else if (u === lt) {
                l.tag = 14, l = Ho(
                  null,
                  l,
                  t,
                  a,
                  e
                );
                break t;
              }
            }
            throw l = Hl(t) || t, Error(s(306, l, ""));
          }
        }
        return l;
      case 0:
        return fc(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 1:
        return a = l.type, u = xe(
          a,
          l.pendingProps
        ), Yo(
          t,
          l,
          a,
          u,
          e
        );
      case 3:
        t: {
          if (Qt(
            l,
            l.stateNode.containerInfo
          ), t === null) throw Error(s(387));
          a = l.pendingProps;
          var n = l.memoizedState;
          u = n.element, Bi(t, l), ka(l, a, null, e);
          var i = l.memoizedState;
          if (a = i.cache, ee(l, Mt, a), a !== n.cache && Ui(
            l,
            [Mt],
            e,
            !0
          ), $a(), a = i.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, l.updateQueue.baseState = n, l.memoizedState = n, l.flags & 256) {
              l = xo(
                t,
                l,
                a,
                e
              );
              break t;
            } else if (a !== u) {
              u = hl(
                Error(s(424)),
                l
              ), Za(u), l = xo(
                t,
                l,
                a,
                e
              );
              break t;
            } else {
              switch (t = l.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (gt = Sl(t.firstChild), Bt = l, et = !0, te = null, gl = !0, e = Rs(
                l,
                null,
                a,
                e
              ), l.child = e; e; )
                e.flags = e.flags & -3 | 4096, e = e.sibling;
            }
          else {
            if (Ne(), a === u) {
              l = Ql(
                t,
                l,
                e
              );
              break t;
            }
            Yt(t, l, a, e);
          }
          l = l.child;
        }
        return l;
      case 26:
        return sn(t, l), t === null ? (e = Pd(
          l.type,
          null,
          l.pendingProps,
          null
        )) ? l.memoizedState = e : et || (e = l.type, t = l.pendingProps, a = On(
          W.current
        ).createElement(e), a[qt] = l, a[Jt] = t, xt(a, e, t), Rt(a), l.stateNode = a) : l.memoizedState = Pd(
          l.type,
          t.memoizedProps,
          l.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Oa(l), t === null && et && (a = l.stateNode = Wd(
          l.type,
          l.pendingProps,
          W.current
        ), Bt = l, gl = !0, u = gt, me(l.type) ? ($c = u, gt = Sl(a.firstChild)) : gt = u), Yt(
          t,
          l,
          l.pendingProps.children,
          e
        ), sn(t, l), t === null && (l.flags |= 4194304), l.child;
      case 5:
        return t === null && et && ((u = a = gt) && (a = H0(
          a,
          l.type,
          l.pendingProps,
          gl
        ), a !== null ? (l.stateNode = a, Bt = l, gt = Sl(a.firstChild), gl = !1, u = !0) : u = !1), u || le(l)), Oa(l), u = l.type, n = l.pendingProps, i = t !== null ? t.memoizedProps : null, a = n.children, Lc(u, n) ? a = null : i !== null && Lc(u, i) && (l.flags |= 32), l.memoizedState !== null && (u = Zi(
          t,
          l,
          Jy,
          null,
          null,
          e
        ), mu._currentValue = u), sn(t, l), Yt(t, l, a, e), l.child;
      case 6:
        return t === null && et && ((t = e = gt) && (e = R0(
          e,
          l.pendingProps,
          gl
        ), e !== null ? (l.stateNode = e, Bt = l, gt = null, t = !0) : t = !1), t || le(l)), null;
      case 13:
        return Go(t, l, e);
      case 4:
        return Qt(
          l,
          l.stateNode.containerInfo
        ), a = l.pendingProps, t === null ? l.child = je(
          l,
          null,
          a,
          e
        ) : Yt(t, l, a, e), l.child;
      case 11:
        return No(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 7:
        return Yt(
          t,
          l,
          l.pendingProps,
          e
        ), l.child;
      case 8:
        return Yt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 12:
        return Yt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 10:
        return a = l.pendingProps, ee(l, l.type, a.value), Yt(t, l, a.children, e), l.child;
      case 9:
        return u = l.type._context, a = l.pendingProps.children, Re(l), u = jt(u), a = a(u), l.flags |= 1, Yt(t, l, a, e), l.child;
      case 14:
        return Ho(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 15:
        return Ro(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 19:
        return Qo(t, l, e);
      case 31:
        return t0(t, l, e);
      case 22:
        return Co(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        return Re(l), a = jt(Mt), t === null ? (u = Ri(), u === null && (u = vt, n = Ni(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), l.memoizedState = { parent: a, cache: u }, qi(l), ee(l, Mt, u)) : ((t.lanes & e) !== 0 && (Bi(t, l), ka(l, null, null, e), $a()), u = t.memoizedState, n = l.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, l.memoizedState = u, l.lanes === 0 && (l.memoizedState = l.updateQueue.baseState = u), ee(l, Mt, a)) : (a = n.cache, ee(l, Mt, a), a !== u.cache && Ui(
          l,
          [Mt],
          e,
          !0
        ))), Yt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 29:
        throw l.pendingProps;
    }
    throw Error(s(156, l.tag));
  }
  function Zl(t) {
    t.flags |= 4;
  }
  function vc(t, l, e, a, u) {
    if ((l = (t.mode & 32) !== 0) && (l = !1), l) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (md()) t.flags |= 8192;
        else
          throw Be = wu, Ci;
    } else t.flags &= -16777217;
  }
  function Lo(t, l) {
    if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !ur(l))
      if (md()) t.flags |= 8192;
      else
        throw Be = wu, Ci;
  }
  function dn(t, l) {
    l !== null && (t.flags |= 4), t.flags & 16384 && (l = t.tag !== 22 ? zf() : 536870912, t.lanes |= l, ga |= l);
  }
  function lu(t, l) {
    if (!et)
      switch (t.tailMode) {
        case "hidden":
          l = t.tail;
          for (var e = null; l !== null; )
            l.alternate !== null && (e = l), l = l.sibling;
          e === null ? t.tail = null : e.sibling = null;
          break;
        case "collapsed":
          e = t.tail;
          for (var a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? l || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
      }
  }
  function pt(t) {
    var l = t.alternate !== null && t.alternate.child === t.child, e = 0, a = 0;
    if (l)
      for (var u = t.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 65011712, a |= u.flags & 65011712, u.return = t, u = u.sibling;
    else
      for (u = t.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= a, t.childLanes = e, l;
  }
  function e0(t, l, e) {
    var a = l.pendingProps;
    switch (_i(l), l.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return pt(l), null;
      case 1:
        return pt(l), null;
      case 3:
        return e = l.stateNode, a = null, t !== null && (a = t.memoizedState.cache), l.memoizedState.cache !== a && (l.flags |= 2048), xl(Mt), Et(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (t === null || t.child === null) && (ua(l) ? Zl(l) : t === null || t.memoizedState.isDehydrated && (l.flags & 256) === 0 || (l.flags |= 1024, Oi())), pt(l), null;
      case 26:
        var u = l.type, n = l.memoizedState;
        return t === null ? (Zl(l), n !== null ? (pt(l), Lo(l, n)) : (pt(l), vc(
          l,
          u,
          null,
          a,
          e
        ))) : n ? n !== t.memoizedState ? (Zl(l), pt(l), Lo(l, n)) : (pt(l), l.flags &= -16777217) : (t = t.memoizedProps, t !== a && Zl(l), pt(l), vc(
          l,
          u,
          t,
          a,
          e
        )), null;
      case 27:
        if (zu(l), e = W.current, u = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== a && Zl(l);
        else {
          if (!a) {
            if (l.stateNode === null)
              throw Error(s(166));
            return pt(l), null;
          }
          t = G.current, ua(l) ? zs(l) : (t = Wd(u, a, e), l.stateNode = t, Zl(l));
        }
        return pt(l), null;
      case 5:
        if (zu(l), u = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== a && Zl(l);
        else {
          if (!a) {
            if (l.stateNode === null)
              throw Error(s(166));
            return pt(l), null;
          }
          if (n = G.current, ua(l))
            zs(l);
          else {
            var i = On(
              W.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? i.createElement(u, { is: a.is }) : i.createElement(u);
                }
            }
            n[qt] = l, n[Jt] = a;
            t: for (i = l.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === l) break t;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === l)
                  break t;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            l.stateNode = n;
            t: switch (xt(n, u, a), u) {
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
            a && Zl(l);
          }
        }
        return pt(l), vc(
          l,
          l.type,
          t === null ? null : t.memoizedProps,
          l.pendingProps,
          e
        ), null;
      case 6:
        if (t && l.stateNode != null)
          t.memoizedProps !== a && Zl(l);
        else {
          if (typeof a != "string" && l.stateNode === null)
            throw Error(s(166));
          if (t = W.current, ua(l)) {
            if (t = l.stateNode, e = l.memoizedProps, a = null, u = Bt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            t[qt] = l, t = !!(t.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || Gd(t.nodeValue, e)), t || le(l, !0);
          } else
            t = On(t).createTextNode(
              a
            ), t[qt] = l, l.stateNode = t;
        }
        return pt(l), null;
      case 31:
        if (e = l.memoizedState, t === null || t.memoizedState !== null) {
          if (a = ua(l), e !== null) {
            if (t === null) {
              if (!a) throw Error(s(318));
              if (t = l.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(557));
              t[qt] = l;
            } else
              Ne(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            pt(l), t = !1;
          } else
            e = Oi(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = e), t = !0;
          if (!t)
            return l.flags & 256 ? (il(l), l) : (il(l), null);
          if ((l.flags & 128) !== 0)
            throw Error(s(558));
        }
        return pt(l), null;
      case 13:
        if (a = l.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = ua(l), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(s(318));
              if (u = l.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(s(317));
              u[qt] = l;
            } else
              Ne(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            pt(l), u = !1;
          } else
            u = Oi(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return l.flags & 256 ? (il(l), l) : (il(l), null);
        }
        return il(l), (l.flags & 128) !== 0 ? (l.lanes = e, l) : (e = a !== null, t = t !== null && t.memoizedState !== null, e && (a = l.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== t && e && (l.child.flags |= 8192), dn(l, l.updateQueue), pt(l), null);
      case 4:
        return Et(), t === null && xc(l.stateNode.containerInfo), pt(l), null;
      case 10:
        return xl(l.type), pt(l), null;
      case 19:
        if (M(_t), a = l.memoizedState, a === null) return pt(l), null;
        if (u = (l.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) lu(a, !1);
          else {
            if (Tt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = l.child; t !== null; ) {
                if (n = Fu(t), n !== null) {
                  for (l.flags |= 128, lu(a, !1), t = n.updateQueue, l.updateQueue = t, dn(l, t), l.subtreeFlags = 0, t = e, e = l.child; e !== null; )
                    vs(e, t), e = e.sibling;
                  return q(
                    _t,
                    _t.current & 1 | 2
                  ), et && jl(l, a.treeForkCount), l.child;
                }
                t = t.sibling;
              }
            a.tail !== null && tl() > vn && (l.flags |= 128, u = !0, lu(a, !1), l.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = Fu(n), t !== null) {
              if (l.flags |= 128, u = !0, t = t.updateQueue, l.updateQueue = t, dn(l, t), lu(a, !0), a.tail === null && a.tailMode === "hidden" && !n.alternate && !et)
                return pt(l), null;
            } else
              2 * tl() - a.renderingStartTime > vn && e !== 536870912 && (l.flags |= 128, u = !0, lu(a, !1), l.lanes = 4194304);
          a.isBackwards ? (n.sibling = l.child, l.child = n) : (t = a.last, t !== null ? t.sibling = n : l.child = n, a.last = n);
        }
        return a.tail !== null ? (t = a.tail, a.rendering = t, a.tail = t.sibling, a.renderingStartTime = tl(), t.sibling = null, e = _t.current, q(
          _t,
          u ? e & 1 | 2 : e & 1
        ), et && jl(l, a.treeForkCount), t) : (pt(l), null);
      case 22:
      case 23:
        return il(l), Gi(), a = l.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (l.flags |= 8192) : a && (l.flags |= 8192), a ? (e & 536870912) !== 0 && (l.flags & 128) === 0 && (pt(l), l.subtreeFlags & 6 && (l.flags |= 8192)) : pt(l), e = l.updateQueue, e !== null && dn(l, e.retryQueue), e = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), a = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), a !== e && (l.flags |= 2048), t !== null && M(Ce), null;
      case 24:
        return e = null, t !== null && (e = t.memoizedState.cache), l.memoizedState.cache !== e && (l.flags |= 2048), xl(Mt), pt(l), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(s(156, l.tag));
  }
  function a0(t, l) {
    switch (_i(l), l.tag) {
      case 1:
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 3:
        return xl(Mt), Et(), t = l.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (l.flags = t & -65537 | 128, l) : null;
      case 26:
      case 27:
      case 5:
        return zu(l), null;
      case 31:
        if (l.memoizedState !== null) {
          if (il(l), l.alternate === null)
            throw Error(s(340));
          Ne();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 13:
        if (il(l), t = l.memoizedState, t !== null && t.dehydrated !== null) {
          if (l.alternate === null)
            throw Error(s(340));
          Ne();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 19:
        return M(_t), null;
      case 4:
        return Et(), null;
      case 10:
        return xl(l.type), null;
      case 22:
      case 23:
        return il(l), Gi(), t !== null && M(Ce), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 24:
        return xl(Mt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Vo(t, l) {
    switch (_i(l), l.tag) {
      case 3:
        xl(Mt), Et();
        break;
      case 26:
      case 27:
      case 5:
        zu(l);
        break;
      case 4:
        Et();
        break;
      case 31:
        l.memoizedState !== null && il(l);
        break;
      case 13:
        il(l);
        break;
      case 19:
        M(_t);
        break;
      case 10:
        xl(l.type);
        break;
      case 22:
      case 23:
        il(l), Gi(), t !== null && M(Ce);
        break;
      case 24:
        xl(Mt);
    }
  }
  function eu(t, l) {
    try {
      var e = l.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & t) === t) {
            a = void 0;
            var n = e.create, i = e.inst;
            a = n(), i.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (c) {
      ot(l, l.return, c);
    }
  }
  function fe(t, l, e) {
    try {
      var a = l.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & t) === t) {
            var i = a.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, u = l;
              var f = e, m = c;
              try {
                m();
              } catch (E) {
                ot(
                  u,
                  f,
                  E
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (E) {
      ot(l, l.return, E);
    }
  }
  function Ko(t) {
    var l = t.updateQueue;
    if (l !== null) {
      var e = t.stateNode;
      try {
        qs(l, e);
      } catch (a) {
        ot(t, t.return, a);
      }
    }
  }
  function Jo(t, l, e) {
    e.props = xe(
      t.type,
      t.memoizedProps
    ), e.state = t.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      ot(t, l, a);
    }
  }
  function au(t, l) {
    try {
      var e = t.ref;
      if (e !== null) {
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
        typeof e == "function" ? t.refCleanup = e(a) : e.current = a;
      }
    } catch (u) {
      ot(t, l, u);
    }
  }
  function Ul(t, l) {
    var e = t.ref, a = t.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          ot(t, l, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          ot(t, l, u);
        }
      else e.current = null;
  }
  function wo(t) {
    var l = t.type, e = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (l) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break t;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      ot(t, t.return, u);
    }
  }
  function gc(t, l, e) {
    try {
      var a = t.stateNode;
      A0(a, t.type, e, l), a[Jt] = l;
    } catch (u) {
      ot(t, t.return, u);
    }
  }
  function $o(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && me(t.type) || t.tag === 4;
  }
  function pc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || $o(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && me(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Sc(t, l, e) {
    var a = t.tag;
    if (a === 5 || a === 6)
      t = t.stateNode, l ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(t, l) : (l = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, l.appendChild(t), e = e._reactRootContainer, e != null || l.onclick !== null || (l.onclick = Cl));
    else if (a !== 4 && (a === 27 && me(t.type) && (e = t.stateNode, l = null), t = t.child, t !== null))
      for (Sc(t, l, e), t = t.sibling; t !== null; )
        Sc(t, l, e), t = t.sibling;
  }
  function rn(t, l, e) {
    var a = t.tag;
    if (a === 5 || a === 6)
      t = t.stateNode, l ? e.insertBefore(t, l) : e.appendChild(t);
    else if (a !== 4 && (a === 27 && me(t.type) && (e = t.stateNode), t = t.child, t !== null))
      for (rn(t, l, e), t = t.sibling; t !== null; )
        rn(t, l, e), t = t.sibling;
  }
  function ko(t) {
    var l = t.stateNode, e = t.memoizedProps;
    try {
      for (var a = t.type, u = l.attributes; u.length; )
        l.removeAttributeNode(u[0]);
      xt(l, a, e), l[qt] = t, l[Jt] = e;
    } catch (n) {
      ot(t, t.return, n);
    }
  }
  var Ll = !1, Nt = !1, bc = !1, Wo = typeof WeakSet == "function" ? WeakSet : Set, Ct = null;
  function u0(t, l) {
    if (t = t.containerInfo, Qc = Cn, t = cs(t), yi(t)) {
      if ("selectionStart" in t)
        var e = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          e = (e = t.ownerDocument) && e.defaultView || window;
          var a = e.getSelection && e.getSelection();
          if (a && a.rangeCount !== 0) {
            e = a.anchorNode;
            var u = a.anchorOffset, n = a.focusNode;
            a = a.focusOffset;
            try {
              e.nodeType, n.nodeType;
            } catch {
              e = null;
              break t;
            }
            var i = 0, c = -1, f = -1, m = 0, E = 0, O = t, v = null;
            l: for (; ; ) {
              for (var b; O !== e || u !== 0 && O.nodeType !== 3 || (c = i + u), O !== n || a !== 0 && O.nodeType !== 3 || (f = i + a), O.nodeType === 3 && (i += O.nodeValue.length), (b = O.firstChild) !== null; )
                v = O, O = b;
              for (; ; ) {
                if (O === t) break l;
                if (v === e && ++m === u && (c = i), v === n && ++E === a && (f = i), (b = O.nextSibling) !== null) break;
                O = v, v = O.parentNode;
              }
              O = b;
            }
            e = c === -1 || f === -1 ? null : { start: c, end: f };
          } else e = null;
        }
      e = e || { start: 0, end: 0 };
    } else e = null;
    for (Zc = { focusedElem: t, selectionRange: e }, Cn = !1, Ct = l; Ct !== null; )
      if (l = Ct, t = l.child, (l.subtreeFlags & 1028) !== 0 && t !== null)
        t.return = l, Ct = t;
      else
        for (; Ct !== null; ) {
          switch (l = Ct, n = l.alternate, t = l.flags, l.tag) {
            case 0:
              if ((t & 4) !== 0 && (t = l.updateQueue, t = t !== null ? t.events : null, t !== null))
                for (e = 0; e < t.length; e++)
                  u = t[e], u.ref.impl = u.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && n !== null) {
                t = void 0, e = l, u = n.memoizedProps, n = n.memoizedState, a = e.stateNode;
                try {
                  var x = xe(
                    e.type,
                    u
                  );
                  t = a.getSnapshotBeforeUpdate(
                    x,
                    n
                  ), a.__reactInternalSnapshotBeforeUpdate = t;
                } catch (Z) {
                  ot(
                    e,
                    e.return,
                    Z
                  );
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (t = l.stateNode.containerInfo, e = t.nodeType, e === 9)
                  Kc(t);
                else if (e === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Kc(t);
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
          if (t = l.sibling, t !== null) {
            t.return = l.return, Ct = t;
            break;
          }
          Ct = l.return;
        }
  }
  function Fo(t, l, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Kl(t, e), a & 4 && eu(5, e);
        break;
      case 1:
        if (Kl(t, e), a & 4)
          if (t = e.stateNode, l === null)
            try {
              t.componentDidMount();
            } catch (i) {
              ot(e, e.return, i);
            }
          else {
            var u = xe(
              e.type,
              l.memoizedProps
            );
            l = l.memoizedState;
            try {
              t.componentDidUpdate(
                u,
                l,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              ot(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && Ko(e), a & 512 && au(e, e.return);
        break;
      case 3:
        if (Kl(t, e), a & 64 && (t = e.updateQueue, t !== null)) {
          if (l = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                l = e.child.stateNode;
                break;
              case 1:
                l = e.child.stateNode;
            }
          try {
            qs(t, l);
          } catch (i) {
            ot(e, e.return, i);
          }
        }
        break;
      case 27:
        l === null && a & 4 && ko(e);
      case 26:
      case 5:
        Kl(t, e), l === null && a & 4 && wo(e), a & 512 && au(e, e.return);
        break;
      case 12:
        Kl(t, e);
        break;
      case 31:
        Kl(t, e), a & 4 && td(t, e);
        break;
      case 13:
        Kl(t, e), a & 4 && ld(t, e), a & 64 && (t = e.memoizedState, t !== null && (t = t.dehydrated, t !== null && (e = y0.bind(
          null,
          e
        ), C0(t, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Ll, !a) {
          l = l !== null && l.memoizedState !== null || Nt, u = Ll;
          var n = Nt;
          Ll = a, (Nt = l) && !n ? Jl(
            t,
            e,
            (e.subtreeFlags & 8772) !== 0
          ) : Kl(t, e), Ll = u, Nt = n;
        }
        break;
      case 30:
        break;
      default:
        Kl(t, e);
    }
  }
  function Io(t) {
    var l = t.alternate;
    l !== null && (t.alternate = null, Io(l)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (l = t.stateNode, l !== null && Wn(l)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var St = null, $t = !1;
  function Vl(t, l, e) {
    for (e = e.child; e !== null; )
      Po(t, l, e), e = e.sibling;
  }
  function Po(t, l, e) {
    if (ll && typeof ll.onCommitFiberUnmount == "function")
      try {
        ll.onCommitFiberUnmount(Ma, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        Nt || Ul(e, l), Vl(
          t,
          l,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        Nt || Ul(e, l);
        var a = St, u = $t;
        me(e.type) && (St = e.stateNode, $t = !1), Vl(
          t,
          l,
          e
        ), ru(e.stateNode), St = a, $t = u;
        break;
      case 5:
        Nt || Ul(e, l);
      case 6:
        if (a = St, u = $t, St = null, Vl(
          t,
          l,
          e
        ), St = a, $t = u, St !== null)
          if ($t)
            try {
              (St.nodeType === 9 ? St.body : St.nodeName === "HTML" ? St.ownerDocument.body : St).removeChild(e.stateNode);
            } catch (n) {
              ot(
                e,
                l,
                n
              );
            }
          else
            try {
              St.removeChild(e.stateNode);
            } catch (n) {
              ot(
                e,
                l,
                n
              );
            }
        break;
      case 18:
        St !== null && ($t ? (t = St, Kd(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          e.stateNode
        ), Aa(t)) : Kd(St, e.stateNode));
        break;
      case 4:
        a = St, u = $t, St = e.stateNode.containerInfo, $t = !0, Vl(
          t,
          l,
          e
        ), St = a, $t = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        fe(2, e, l), Nt || fe(4, e, l), Vl(
          t,
          l,
          e
        );
        break;
      case 1:
        Nt || (Ul(e, l), a = e.stateNode, typeof a.componentWillUnmount == "function" && Jo(
          e,
          l,
          a
        )), Vl(
          t,
          l,
          e
        );
        break;
      case 21:
        Vl(
          t,
          l,
          e
        );
        break;
      case 22:
        Nt = (a = Nt) || e.memoizedState !== null, Vl(
          t,
          l,
          e
        ), Nt = a;
        break;
      default:
        Vl(
          t,
          l,
          e
        );
    }
  }
  function td(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Aa(t);
      } catch (e) {
        ot(l, l.return, e);
      }
    }
  }
  function ld(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Aa(t);
      } catch (e) {
        ot(l, l.return, e);
      }
  }
  function n0(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var l = t.stateNode;
        return l === null && (l = t.stateNode = new Wo()), l;
      case 22:
        return t = t.stateNode, l = t._retryCache, l === null && (l = t._retryCache = new Wo()), l;
      default:
        throw Error(s(435, t.tag));
    }
  }
  function yn(t, l) {
    var e = n0(t);
    l.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = h0.bind(null, t, a);
        a.then(u, u);
      }
    });
  }
  function kt(t, l) {
    var e = l.deletions;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a], n = t, i = l, c = i;
        t: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (me(c.type)) {
                St = c.stateNode, $t = !1;
                break t;
              }
              break;
            case 5:
              St = c.stateNode, $t = !1;
              break t;
            case 3:
            case 4:
              St = c.stateNode.containerInfo, $t = !0;
              break t;
          }
          c = c.return;
        }
        if (St === null) throw Error(s(160));
        Po(n, i, u), St = null, $t = !1, n = u.alternate, n !== null && (n.return = null), u.return = null;
      }
    if (l.subtreeFlags & 13886)
      for (l = l.child; l !== null; )
        ed(l, t), l = l.sibling;
  }
  var El = null;
  function ed(t, l) {
    var e = t.alternate, a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        kt(l, t), Wt(t), a & 4 && (fe(3, t, t.return), eu(3, t), fe(5, t, t.return));
        break;
      case 1:
        kt(l, t), Wt(t), a & 512 && (Nt || e === null || Ul(e, e.return)), a & 64 && Ll && (t = t.updateQueue, t !== null && (a = t.callbacks, a !== null && (e = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = e === null ? a : e.concat(a))));
        break;
      case 26:
        var u = El;
        if (kt(l, t), Wt(t), a & 512 && (Nt || e === null || Ul(e, e.return)), a & 4) {
          var n = e !== null ? e.memoizedState : null;
          if (a = t.memoizedState, e === null)
            if (a === null)
              if (t.stateNode === null) {
                t: {
                  a = t.type, e = t.memoizedProps, u = u.ownerDocument || u;
                  l: switch (a) {
                    case "title":
                      n = u.getElementsByTagName("title")[0], (!n || n[Na] || n[qt] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(a), u.head.insertBefore(
                        n,
                        u.querySelector("head > title")
                      )), xt(n, a, e), n[qt] = t, Rt(n), a = n;
                      break t;
                    case "link":
                      var i = er(
                        "link",
                        "href",
                        u
                      ).get(a + (e.href || ""));
                      if (i) {
                        for (var c = 0; c < i.length; c++)
                          if (n = i[c], n.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && n.getAttribute("rel") === (e.rel == null ? null : e.rel) && n.getAttribute("title") === (e.title == null ? null : e.title) && n.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                            i.splice(c, 1);
                            break l;
                          }
                      }
                      n = u.createElement(a), xt(n, a, e), u.head.appendChild(n);
                      break;
                    case "meta":
                      if (i = er(
                        "meta",
                        "content",
                        u
                      ).get(a + (e.content || ""))) {
                        for (c = 0; c < i.length; c++)
                          if (n = i[c], n.getAttribute("content") === (e.content == null ? null : "" + e.content) && n.getAttribute("name") === (e.name == null ? null : e.name) && n.getAttribute("property") === (e.property == null ? null : e.property) && n.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && n.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                            i.splice(c, 1);
                            break l;
                          }
                      }
                      n = u.createElement(a), xt(n, a, e), u.head.appendChild(n);
                      break;
                    default:
                      throw Error(s(468, a));
                  }
                  n[qt] = t, Rt(n), a = n;
                }
                t.stateNode = a;
              } else
                ar(
                  u,
                  t.type,
                  t.stateNode
                );
            else
              t.stateNode = lr(
                u,
                a,
                t.memoizedProps
              );
          else
            n !== a ? (n === null ? e.stateNode !== null && (e = e.stateNode, e.parentNode.removeChild(e)) : n.count--, a === null ? ar(
              u,
              t.type,
              t.stateNode
            ) : lr(
              u,
              a,
              t.memoizedProps
            )) : a === null && t.stateNode !== null && gc(
              t,
              t.memoizedProps,
              e.memoizedProps
            );
        }
        break;
      case 27:
        kt(l, t), Wt(t), a & 512 && (Nt || e === null || Ul(e, e.return)), e !== null && a & 4 && gc(
          t,
          t.memoizedProps,
          e.memoizedProps
        );
        break;
      case 5:
        if (kt(l, t), Wt(t), a & 512 && (Nt || e === null || Ul(e, e.return)), t.flags & 32) {
          u = t.stateNode;
          try {
            $e(u, "");
          } catch (x) {
            ot(t, t.return, x);
          }
        }
        a & 4 && t.stateNode != null && (u = t.memoizedProps, gc(
          t,
          u,
          e !== null ? e.memoizedProps : u
        )), a & 1024 && (bc = !0);
        break;
      case 6:
        if (kt(l, t), Wt(t), a & 4) {
          if (t.stateNode === null)
            throw Error(s(162));
          a = t.memoizedProps, e = t.stateNode;
          try {
            e.nodeValue = a;
          } catch (x) {
            ot(t, t.return, x);
          }
        }
        break;
      case 3:
        if (Un = null, u = El, El = Mn(l.containerInfo), kt(l, t), El = u, Wt(t), a & 4 && e !== null && e.memoizedState.isDehydrated)
          try {
            Aa(l.containerInfo);
          } catch (x) {
            ot(t, t.return, x);
          }
        bc && (bc = !1, ad(t));
        break;
      case 4:
        a = El, El = Mn(
          t.stateNode.containerInfo
        ), kt(l, t), Wt(t), El = a;
        break;
      case 12:
        kt(l, t), Wt(t);
        break;
      case 31:
        kt(l, t), Wt(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, yn(t, a)));
        break;
      case 13:
        kt(l, t), Wt(t), t.child.flags & 8192 && t.memoizedState !== null != (e !== null && e.memoizedState !== null) && (mn = tl()), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, yn(t, a)));
        break;
      case 22:
        u = t.memoizedState !== null;
        var f = e !== null && e.memoizedState !== null, m = Ll, E = Nt;
        if (Ll = m || u, Nt = E || f, kt(l, t), Nt = E, Ll = m, Wt(t), a & 8192)
          t: for (l = t.stateNode, l._visibility = u ? l._visibility & -2 : l._visibility | 1, u && (e === null || f || Ll || Nt || Ge(t)), e = null, l = t; ; ) {
            if (l.tag === 5 || l.tag === 26) {
              if (e === null) {
                f = e = l;
                try {
                  if (n = f.stateNode, u)
                    i = n.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
                  else {
                    c = f.stateNode;
                    var O = f.memoizedProps.style, v = O != null && O.hasOwnProperty("display") ? O.display : null;
                    c.style.display = v == null || typeof v == "boolean" ? "" : ("" + v).trim();
                  }
                } catch (x) {
                  ot(f, f.return, x);
                }
              }
            } else if (l.tag === 6) {
              if (e === null) {
                f = l;
                try {
                  f.stateNode.nodeValue = u ? "" : f.memoizedProps;
                } catch (x) {
                  ot(f, f.return, x);
                }
              }
            } else if (l.tag === 18) {
              if (e === null) {
                f = l;
                try {
                  var b = f.stateNode;
                  u ? Jd(b, !0) : Jd(f.stateNode, !1);
                } catch (x) {
                  ot(f, f.return, x);
                }
              }
            } else if ((l.tag !== 22 && l.tag !== 23 || l.memoizedState === null || l === t) && l.child !== null) {
              l.child.return = l, l = l.child;
              continue;
            }
            if (l === t) break t;
            for (; l.sibling === null; ) {
              if (l.return === null || l.return === t) break t;
              e === l && (e = null), l = l.return;
            }
            e === l && (e = null), l.sibling.return = l.return, l = l.sibling;
          }
        a & 4 && (a = t.updateQueue, a !== null && (e = a.retryQueue, e !== null && (a.retryQueue = null, yn(t, e))));
        break;
      case 19:
        kt(l, t), Wt(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, yn(t, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        kt(l, t), Wt(t);
    }
  }
  function Wt(t) {
    var l = t.flags;
    if (l & 2) {
      try {
        for (var e, a = t.return; a !== null; ) {
          if ($o(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        if (e == null) throw Error(s(160));
        switch (e.tag) {
          case 27:
            var u = e.stateNode, n = pc(t);
            rn(t, n, u);
            break;
          case 5:
            var i = e.stateNode;
            e.flags & 32 && ($e(i, ""), e.flags &= -33);
            var c = pc(t);
            rn(t, c, i);
            break;
          case 3:
          case 4:
            var f = e.stateNode.containerInfo, m = pc(t);
            Sc(
              t,
              m,
              f
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (E) {
        ot(t, t.return, E);
      }
      t.flags &= -3;
    }
    l & 4096 && (t.flags &= -4097);
  }
  function ad(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var l = t;
        ad(l), l.tag === 5 && l.flags & 1024 && l.stateNode.reset(), t = t.sibling;
      }
  }
  function Kl(t, l) {
    if (l.subtreeFlags & 8772)
      for (l = l.child; l !== null; )
        Fo(t, l.alternate, l), l = l.sibling;
  }
  function Ge(t) {
    for (t = t.child; t !== null; ) {
      var l = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          fe(4, l, l.return), Ge(l);
          break;
        case 1:
          Ul(l, l.return);
          var e = l.stateNode;
          typeof e.componentWillUnmount == "function" && Jo(
            l,
            l.return,
            e
          ), Ge(l);
          break;
        case 27:
          ru(l.stateNode);
        case 26:
        case 5:
          Ul(l, l.return), Ge(l);
          break;
        case 22:
          l.memoizedState === null && Ge(l);
          break;
        case 30:
          Ge(l);
          break;
        default:
          Ge(l);
      }
      t = t.sibling;
    }
  }
  function Jl(t, l, e) {
    for (e = e && (l.subtreeFlags & 8772) !== 0, l = l.child; l !== null; ) {
      var a = l.alternate, u = t, n = l, i = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Jl(
            u,
            n,
            e
          ), eu(4, n);
          break;
        case 1:
          if (Jl(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (m) {
              ot(a, a.return, m);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var c = a.stateNode;
            try {
              var f = u.shared.hiddenCallbacks;
              if (f !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < f.length; u++)
                  Cs(f[u], c);
            } catch (m) {
              ot(a, a.return, m);
            }
          }
          e && i & 64 && Ko(n), au(n, n.return);
          break;
        case 27:
          ko(n);
        case 26:
        case 5:
          Jl(
            u,
            n,
            e
          ), e && a === null && i & 4 && wo(n), au(n, n.return);
          break;
        case 12:
          Jl(
            u,
            n,
            e
          );
          break;
        case 31:
          Jl(
            u,
            n,
            e
          ), e && i & 4 && td(u, n);
          break;
        case 13:
          Jl(
            u,
            n,
            e
          ), e && i & 4 && ld(u, n);
          break;
        case 22:
          n.memoizedState === null && Jl(
            u,
            n,
            e
          ), au(n, n.return);
          break;
        case 30:
          break;
        default:
          Jl(
            u,
            n,
            e
          );
      }
      l = l.sibling;
    }
  }
  function zc(t, l) {
    var e = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), t = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (t = l.memoizedState.cachePool.pool), t !== e && (t != null && t.refCount++, e != null && La(e));
  }
  function Tc(t, l) {
    t = null, l.alternate !== null && (t = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== t && (l.refCount++, t != null && La(t));
  }
  function _l(t, l, e, a) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        ud(
          t,
          l,
          e,
          a
        ), l = l.sibling;
  }
  function ud(t, l, e, a) {
    var u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        _l(
          t,
          l,
          e,
          a
        ), u & 2048 && eu(9, l);
        break;
      case 1:
        _l(
          t,
          l,
          e,
          a
        );
        break;
      case 3:
        _l(
          t,
          l,
          e,
          a
        ), u & 2048 && (t = null, l.alternate !== null && (t = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== t && (l.refCount++, t != null && La(t)));
        break;
      case 12:
        if (u & 2048) {
          _l(
            t,
            l,
            e,
            a
          ), t = l.stateNode;
          try {
            var n = l.memoizedProps, i = n.id, c = n.onPostCommit;
            typeof c == "function" && c(
              i,
              l.alternate === null ? "mount" : "update",
              t.passiveEffectDuration,
              -0
            );
          } catch (f) {
            ot(l, l.return, f);
          }
        } else
          _l(
            t,
            l,
            e,
            a
          );
        break;
      case 31:
        _l(
          t,
          l,
          e,
          a
        );
        break;
      case 13:
        _l(
          t,
          l,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        n = l.stateNode, i = l.alternate, l.memoizedState !== null ? n._visibility & 2 ? _l(
          t,
          l,
          e,
          a
        ) : uu(t, l) : n._visibility & 2 ? _l(
          t,
          l,
          e,
          a
        ) : (n._visibility |= 2, ha(
          t,
          l,
          e,
          a,
          (l.subtreeFlags & 10256) !== 0 || !1
        )), u & 2048 && zc(i, l);
        break;
      case 24:
        _l(
          t,
          l,
          e,
          a
        ), u & 2048 && Tc(l.alternate, l);
        break;
      default:
        _l(
          t,
          l,
          e,
          a
        );
    }
  }
  function ha(t, l, e, a, u) {
    for (u = u && ((l.subtreeFlags & 10256) !== 0 || !1), l = l.child; l !== null; ) {
      var n = t, i = l, c = e, f = a, m = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          ha(
            n,
            i,
            c,
            f,
            u
          ), eu(8, i);
          break;
        case 23:
          break;
        case 22:
          var E = i.stateNode;
          i.memoizedState !== null ? E._visibility & 2 ? ha(
            n,
            i,
            c,
            f,
            u
          ) : uu(
            n,
            i
          ) : (E._visibility |= 2, ha(
            n,
            i,
            c,
            f,
            u
          )), u && m & 2048 && zc(
            i.alternate,
            i
          );
          break;
        case 24:
          ha(
            n,
            i,
            c,
            f,
            u
          ), u && m & 2048 && Tc(i.alternate, i);
          break;
        default:
          ha(
            n,
            i,
            c,
            f,
            u
          );
      }
      l = l.sibling;
    }
  }
  function uu(t, l) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; ) {
        var e = t, a = l, u = a.flags;
        switch (a.tag) {
          case 22:
            uu(e, a), u & 2048 && zc(
              a.alternate,
              a
            );
            break;
          case 24:
            uu(e, a), u & 2048 && Tc(a.alternate, a);
            break;
          default:
            uu(e, a);
        }
        l = l.sibling;
      }
  }
  var nu = 8192;
  function ma(t, l, e) {
    if (t.subtreeFlags & nu)
      for (t = t.child; t !== null; )
        nd(
          t,
          l,
          e
        ), t = t.sibling;
  }
  function nd(t, l, e) {
    switch (t.tag) {
      case 26:
        ma(
          t,
          l,
          e
        ), t.flags & nu && t.memoizedState !== null && K0(
          e,
          El,
          t.memoizedState,
          t.memoizedProps
        );
        break;
      case 5:
        ma(
          t,
          l,
          e
        );
        break;
      case 3:
      case 4:
        var a = El;
        El = Mn(t.stateNode.containerInfo), ma(
          t,
          l,
          e
        ), El = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = nu, nu = 16777216, ma(
          t,
          l,
          e
        ), nu = a) : ma(
          t,
          l,
          e
        ));
        break;
      default:
        ma(
          t,
          l,
          e
        );
    }
  }
  function id(t) {
    var l = t.alternate;
    if (l !== null && (t = l.child, t !== null)) {
      l.child = null;
      do
        l = t.sibling, t.sibling = null, t = l;
      while (t !== null);
    }
  }
  function iu(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          Ct = a, fd(
            a,
            t
          );
        }
      id(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        cd(t), t = t.sibling;
  }
  function cd(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        iu(t), t.flags & 2048 && fe(9, t, t.return);
        break;
      case 3:
        iu(t);
        break;
      case 12:
        iu(t);
        break;
      case 22:
        var l = t.stateNode;
        t.memoizedState !== null && l._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (l._visibility &= -3, hn(t)) : iu(t);
        break;
      default:
        iu(t);
    }
  }
  function hn(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          Ct = a, fd(
            a,
            t
          );
        }
      id(t);
    }
    for (t = t.child; t !== null; ) {
      switch (l = t, l.tag) {
        case 0:
        case 11:
        case 15:
          fe(8, l, l.return), hn(l);
          break;
        case 22:
          e = l.stateNode, e._visibility & 2 && (e._visibility &= -3, hn(l));
          break;
        default:
          hn(l);
      }
      t = t.sibling;
    }
  }
  function fd(t, l) {
    for (; Ct !== null; ) {
      var e = Ct;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          fe(8, e, l);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          La(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Ct = a;
      else
        t: for (e = t; Ct !== null; ) {
          a = Ct;
          var u = a.sibling, n = a.return;
          if (Io(a), a === e) {
            Ct = null;
            break t;
          }
          if (u !== null) {
            u.return = n, Ct = u;
            break t;
          }
          Ct = n;
        }
    }
  }
  var i0 = {
    getCacheForType: function(t) {
      var l = jt(Mt), e = l.data.get(t);
      return e === void 0 && (e = t(), l.data.set(t, e)), e;
    },
    cacheSignal: function() {
      return jt(Mt).controller.signal;
    }
  }, c0 = typeof WeakMap == "function" ? WeakMap : Map, nt = 0, vt = null, F = null, P = 0, st = 0, cl = null, se = !1, va = !1, Ec = !1, wl = 0, Tt = 0, oe = 0, Xe = 0, _c = 0, fl = 0, ga = 0, cu = null, Ft = null, Ac = !1, mn = 0, sd = 0, vn = 1 / 0, gn = null, de = null, Ht = 0, re = null, pa = null, $l = 0, Oc = 0, Mc = null, od = null, fu = 0, Dc = null;
  function sl() {
    return (nt & 2) !== 0 && P !== 0 ? P & -P : _.T !== null ? qc() : Af();
  }
  function dd() {
    if (fl === 0)
      if ((P & 536870912) === 0 || et) {
        var t = _u;
        _u <<= 1, (_u & 3932160) === 0 && (_u = 262144), fl = t;
      } else fl = 536870912;
    return t = nl.current, t !== null && (t.flags |= 32), fl;
  }
  function It(t, l, e) {
    (t === vt && (st === 2 || st === 9) || t.cancelPendingCommit !== null) && (Sa(t, 0), ye(
      t,
      P,
      fl,
      !1
    )), Ua(t, e), ((nt & 2) === 0 || t !== vt) && (t === vt && ((nt & 2) === 0 && (Xe |= e), Tt === 4 && ye(
      t,
      P,
      fl,
      !1
    )), Nl(t));
  }
  function rd(t, l, e) {
    if ((nt & 6) !== 0) throw Error(s(327));
    var a = !e && (l & 127) === 0 && (l & t.expiredLanes) === 0 || Da(t, l), u = a ? o0(t, l) : Nc(t, l, !0), n = a;
    do {
      if (u === 0) {
        va && !a && ye(t, l, 0, !1);
        break;
      } else {
        if (e = t.current.alternate, n && !f0(e)) {
          u = Nc(t, l, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = l, t.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = t.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            l = i;
            t: {
              var c = t;
              u = cu;
              var f = c.current.memoizedState.isDehydrated;
              if (f && (Sa(c, i).flags |= 256), i = Nc(
                c,
                i,
                !1
              ), i !== 2) {
                if (Ec && !f) {
                  c.errorRecoveryDisabledLanes |= n, Xe |= n, u = 4;
                  break t;
                }
                n = Ft, Ft = u, n !== null && (Ft === null ? Ft = n : Ft.push.apply(
                  Ft,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Sa(t, 0), ye(t, l, 0, !0);
          break;
        }
        t: {
          switch (a = t, n = u, n) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((l & 4194048) !== l) break;
            case 6:
              ye(
                a,
                l,
                fl,
                !se
              );
              break t;
            case 2:
              Ft = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((l & 62914560) === l && (u = mn + 300 - tl(), 10 < u)) {
            if (ye(
              a,
              l,
              fl,
              !se
            ), Ou(a, 0, !0) !== 0) break t;
            $l = l, a.timeoutHandle = Ld(
              yd.bind(
                null,
                a,
                e,
                Ft,
                gn,
                Ac,
                l,
                fl,
                Xe,
                ga,
                se,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break t;
          }
          yd(
            a,
            e,
            Ft,
            gn,
            Ac,
            l,
            fl,
            Xe,
            ga,
            se,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Nl(t);
  }
  function yd(t, l, e, a, u, n, i, c, f, m, E, O, v, b) {
    if (t.timeoutHandle = -1, O = l.subtreeFlags, O & 8192 || (O & 16785408) === 16785408) {
      O = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Cl
      }, nd(
        l,
        n,
        O
      );
      var x = (n & 62914560) === n ? mn - tl() : (n & 4194048) === n ? sd - tl() : 0;
      if (x = J0(
        O,
        x
      ), x !== null) {
        $l = n, t.cancelPendingCommit = x(
          zd.bind(
            null,
            t,
            l,
            n,
            e,
            a,
            u,
            i,
            c,
            f,
            E,
            O,
            null,
            v,
            b
          )
        ), ye(t, n, i, !m);
        return;
      }
    }
    zd(
      t,
      l,
      n,
      e,
      a,
      u,
      i,
      c,
      f
    );
  }
  function f0(t) {
    for (var l = t; ; ) {
      var e = l.tag;
      if ((e === 0 || e === 11 || e === 15) && l.flags & 16384 && (e = l.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!al(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = l.child, l.subtreeFlags & 16384 && e !== null)
        e.return = l, l = e;
      else {
        if (l === t) break;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t) return !0;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    }
    return !0;
  }
  function ye(t, l, e, a) {
    l &= ~_c, l &= ~Xe, t.suspendedLanes |= l, t.pingedLanes &= ~l, a && (t.warmLanes |= l), a = t.expirationTimes;
    for (var u = l; 0 < u; ) {
      var n = 31 - el(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && Tf(t, e, l);
  }
  function pn() {
    return (nt & 6) === 0 ? (su(0), !1) : !0;
  }
  function Uc() {
    if (F !== null) {
      if (st === 0)
        var t = F.return;
      else
        t = F, Yl = He = null, Ki(t), sa = null, Ka = 0, t = F;
      for (; t !== null; )
        Vo(t.alternate, t), t = t.return;
      F = null;
    }
  }
  function Sa(t, l) {
    var e = t.timeoutHandle;
    e !== -1 && (t.timeoutHandle = -1, D0(e)), e = t.cancelPendingCommit, e !== null && (t.cancelPendingCommit = null, e()), $l = 0, Uc(), vt = t, F = e = Bl(t.current, null), P = l, st = 0, cl = null, se = !1, va = Da(t, l), Ec = !1, ga = fl = _c = Xe = oe = Tt = 0, Ft = cu = null, Ac = !1, (l & 8) !== 0 && (l |= l & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= l; 0 < a; ) {
        var u = 31 - el(a), n = 1 << u;
        l |= t[u], a &= ~n;
      }
    return wl = l, xu(), e;
  }
  function hd(t, l) {
    w = null, _.H = Pa, l === fa || l === Ju ? (l = Us(), st = 3) : l === Ci ? (l = Us(), st = 4) : st = l === cc ? 8 : l !== null && typeof l == "object" && typeof l.then == "function" ? 6 : 1, cl = l, F === null && (Tt = 1, cn(
      t,
      hl(l, t.current)
    ));
  }
  function md() {
    var t = nl.current;
    return t === null ? !0 : (P & 4194048) === P ? pl === null : (P & 62914560) === P || (P & 536870912) !== 0 ? t === pl : !1;
  }
  function vd() {
    var t = _.H;
    return _.H = Pa, t === null ? Pa : t;
  }
  function gd() {
    var t = _.A;
    return _.A = i0, t;
  }
  function Sn() {
    Tt = 4, se || (P & 4194048) !== P && nl.current !== null || (va = !0), (oe & 134217727) === 0 && (Xe & 134217727) === 0 || vt === null || ye(
      vt,
      P,
      fl,
      !1
    );
  }
  function Nc(t, l, e) {
    var a = nt;
    nt |= 2;
    var u = vd(), n = gd();
    (vt !== t || P !== l) && (gn = null, Sa(t, l)), l = !1;
    var i = Tt;
    t: do
      try {
        if (st !== 0 && F !== null) {
          var c = F, f = cl;
          switch (st) {
            case 8:
              Uc(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              nl.current === null && (l = !0);
              var m = st;
              if (st = 0, cl = null, ba(t, c, f, m), e && va) {
                i = 0;
                break t;
              }
              break;
            default:
              m = st, st = 0, cl = null, ba(t, c, f, m);
          }
        }
        s0(), i = Tt;
        break;
      } catch (E) {
        hd(t, E);
      }
    while (!0);
    return l && t.shellSuspendCounter++, Yl = He = null, nt = a, _.H = u, _.A = n, F === null && (vt = null, P = 0, xu()), i;
  }
  function s0() {
    for (; F !== null; ) pd(F);
  }
  function o0(t, l) {
    var e = nt;
    nt |= 2;
    var a = vd(), u = gd();
    vt !== t || P !== l ? (gn = null, vn = tl() + 500, Sa(t, l)) : va = Da(
      t,
      l
    );
    t: do
      try {
        if (st !== 0 && F !== null) {
          l = F;
          var n = cl;
          l: switch (st) {
            case 1:
              st = 0, cl = null, ba(t, l, n, 1);
              break;
            case 2:
            case 9:
              if (Ms(n)) {
                st = 0, cl = null, Sd(l);
                break;
              }
              l = function() {
                st !== 2 && st !== 9 || vt !== t || (st = 7), Nl(t);
              }, n.then(l, l);
              break t;
            case 3:
              st = 7;
              break t;
            case 4:
              st = 5;
              break t;
            case 7:
              Ms(n) ? (st = 0, cl = null, Sd(l)) : (st = 0, cl = null, ba(t, l, n, 7));
              break;
            case 5:
              var i = null;
              switch (F.tag) {
                case 26:
                  i = F.memoizedState;
                case 5:
                case 27:
                  var c = F;
                  if (i ? ur(i) : c.stateNode.complete) {
                    st = 0, cl = null;
                    var f = c.sibling;
                    if (f !== null) F = f;
                    else {
                      var m = c.return;
                      m !== null ? (F = m, bn(m)) : F = null;
                    }
                    break l;
                  }
              }
              st = 0, cl = null, ba(t, l, n, 5);
              break;
            case 6:
              st = 0, cl = null, ba(t, l, n, 6);
              break;
            case 8:
              Uc(), Tt = 6;
              break t;
            default:
              throw Error(s(462));
          }
        }
        d0();
        break;
      } catch (E) {
        hd(t, E);
      }
    while (!0);
    return Yl = He = null, _.H = a, _.A = u, nt = e, F !== null ? 0 : (vt = null, P = 0, xu(), Tt);
  }
  function d0() {
    for (; F !== null && !qr(); )
      pd(F);
  }
  function pd(t) {
    var l = Zo(t.alternate, t, wl);
    t.memoizedProps = t.pendingProps, l === null ? bn(t) : F = l;
  }
  function Sd(t) {
    var l = t, e = l.alternate;
    switch (l.tag) {
      case 15:
      case 0:
        l = jo(
          e,
          l,
          l.pendingProps,
          l.type,
          void 0,
          P
        );
        break;
      case 11:
        l = jo(
          e,
          l,
          l.pendingProps,
          l.type.render,
          l.ref,
          P
        );
        break;
      case 5:
        Ki(l);
      default:
        Vo(e, l), l = F = vs(l, wl), l = Zo(e, l, wl);
    }
    t.memoizedProps = t.pendingProps, l === null ? bn(t) : F = l;
  }
  function ba(t, l, e, a) {
    Yl = He = null, Ki(l), sa = null, Ka = 0;
    var u = l.return;
    try {
      if (Py(
        t,
        u,
        l,
        e,
        P
      )) {
        Tt = 1, cn(
          t,
          hl(e, t.current)
        ), F = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw F = u, n;
      Tt = 1, cn(
        t,
        hl(e, t.current)
      ), F = null;
      return;
    }
    l.flags & 32768 ? (et || a === 1 ? t = !0 : va || (P & 536870912) !== 0 ? t = !1 : (se = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = nl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), bd(l, t)) : bn(l);
  }
  function bn(t) {
    var l = t;
    do {
      if ((l.flags & 32768) !== 0) {
        bd(
          l,
          se
        );
        return;
      }
      t = l.return;
      var e = e0(
        l.alternate,
        l,
        wl
      );
      if (e !== null) {
        F = e;
        return;
      }
      if (l = l.sibling, l !== null) {
        F = l;
        return;
      }
      F = l = t;
    } while (l !== null);
    Tt === 0 && (Tt = 5);
  }
  function bd(t, l) {
    do {
      var e = a0(t.alternate, t);
      if (e !== null) {
        e.flags &= 32767, F = e;
        return;
      }
      if (e = t.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !l && (t = t.sibling, t !== null)) {
        F = t;
        return;
      }
      F = t = e;
    } while (t !== null);
    Tt = 6, F = null;
  }
  function zd(t, l, e, a, u, n, i, c, f) {
    t.cancelPendingCommit = null;
    do
      zn();
    while (Ht !== 0);
    if ((nt & 6) !== 0) throw Error(s(327));
    if (l !== null) {
      if (l === t.current) throw Error(s(177));
      if (n = l.lanes | l.childLanes, n |= pi, Vr(
        t,
        e,
        n,
        i,
        c,
        f
      ), t === vt && (F = vt = null, P = 0), pa = l, re = t, $l = e, Oc = n, Mc = u, od = a, (l.subtreeFlags & 10256) !== 0 || (l.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, m0(Tu, function() {
        return Od(), null;
      })) : (t.callbackNode = null, t.callbackPriority = 0), a = (l.flags & 13878) !== 0, (l.subtreeFlags & 13878) !== 0 || a) {
        a = _.T, _.T = null, u = C.p, C.p = 2, i = nt, nt |= 4;
        try {
          u0(t, l, e);
        } finally {
          nt = i, C.p = u, _.T = a;
        }
      }
      Ht = 1, Td(), Ed(), _d();
    }
  }
  function Td() {
    if (Ht === 1) {
      Ht = 0;
      var t = re, l = pa, e = (l.flags & 13878) !== 0;
      if ((l.subtreeFlags & 13878) !== 0 || e) {
        e = _.T, _.T = null;
        var a = C.p;
        C.p = 2;
        var u = nt;
        nt |= 4;
        try {
          ed(l, t);
          var n = Zc, i = cs(t.containerInfo), c = n.focusedElem, f = n.selectionRange;
          if (i !== c && c && c.ownerDocument && is(
            c.ownerDocument.documentElement,
            c
          )) {
            if (f !== null && yi(c)) {
              var m = f.start, E = f.end;
              if (E === void 0 && (E = m), "selectionStart" in c)
                c.selectionStart = m, c.selectionEnd = Math.min(
                  E,
                  c.value.length
                );
              else {
                var O = c.ownerDocument || document, v = O && O.defaultView || window;
                if (v.getSelection) {
                  var b = v.getSelection(), x = c.textContent.length, Z = Math.min(f.start, x), ht = f.end === void 0 ? Z : Math.min(f.end, x);
                  !b.extend && Z > ht && (i = ht, ht = Z, Z = i);
                  var y = ns(
                    c,
                    Z
                  ), d = ns(
                    c,
                    ht
                  );
                  if (y && d && (b.rangeCount !== 1 || b.anchorNode !== y.node || b.anchorOffset !== y.offset || b.focusNode !== d.node || b.focusOffset !== d.offset)) {
                    var h = O.createRange();
                    h.setStart(y.node, y.offset), b.removeAllRanges(), Z > ht ? (b.addRange(h), b.extend(d.node, d.offset)) : (h.setEnd(d.node, d.offset), b.addRange(h));
                  }
                }
              }
            }
            for (O = [], b = c; b = b.parentNode; )
              b.nodeType === 1 && O.push({
                element: b,
                left: b.scrollLeft,
                top: b.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < O.length; c++) {
              var A = O[c];
              A.element.scrollLeft = A.left, A.element.scrollTop = A.top;
            }
          }
          Cn = !!Qc, Zc = Qc = null;
        } finally {
          nt = u, C.p = a, _.T = e;
        }
      }
      t.current = l, Ht = 2;
    }
  }
  function Ed() {
    if (Ht === 2) {
      Ht = 0;
      var t = re, l = pa, e = (l.flags & 8772) !== 0;
      if ((l.subtreeFlags & 8772) !== 0 || e) {
        e = _.T, _.T = null;
        var a = C.p;
        C.p = 2;
        var u = nt;
        nt |= 4;
        try {
          Fo(t, l.alternate, l);
        } finally {
          nt = u, C.p = a, _.T = e;
        }
      }
      Ht = 3;
    }
  }
  function _d() {
    if (Ht === 4 || Ht === 3) {
      Ht = 0, Br();
      var t = re, l = pa, e = $l, a = od;
      (l.subtreeFlags & 10256) !== 0 || (l.flags & 10256) !== 0 ? Ht = 5 : (Ht = 0, pa = re = null, Ad(t, t.pendingLanes));
      var u = t.pendingLanes;
      if (u === 0 && (de = null), $n(e), l = l.stateNode, ll && typeof ll.onCommitFiberRoot == "function")
        try {
          ll.onCommitFiberRoot(
            Ma,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        l = _.T, u = C.p, C.p = 2, _.T = null;
        try {
          for (var n = t.onRecoverableError, i = 0; i < a.length; i++) {
            var c = a[i];
            n(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          _.T = l, C.p = u;
        }
      }
      ($l & 3) !== 0 && zn(), Nl(t), u = t.pendingLanes, (e & 261930) !== 0 && (u & 42) !== 0 ? t === Dc ? fu++ : (fu = 0, Dc = t) : fu = 0, su(0);
    }
  }
  function Ad(t, l) {
    (t.pooledCacheLanes &= l) === 0 && (l = t.pooledCache, l != null && (t.pooledCache = null, La(l)));
  }
  function zn() {
    return Td(), Ed(), _d(), Od();
  }
  function Od() {
    if (Ht !== 5) return !1;
    var t = re, l = Oc;
    Oc = 0;
    var e = $n($l), a = _.T, u = C.p;
    try {
      C.p = 32 > e ? 32 : e, _.T = null, e = Mc, Mc = null;
      var n = re, i = $l;
      if (Ht = 0, pa = re = null, $l = 0, (nt & 6) !== 0) throw Error(s(331));
      var c = nt;
      if (nt |= 4, cd(n.current), ud(
        n,
        n.current,
        i,
        e
      ), nt = c, su(0, !1), ll && typeof ll.onPostCommitFiberRoot == "function")
        try {
          ll.onPostCommitFiberRoot(Ma, n);
        } catch {
        }
      return !0;
    } finally {
      C.p = u, _.T = a, Ad(t, l);
    }
  }
  function Md(t, l, e) {
    l = hl(e, l), l = ic(t.stateNode, l, 2), t = ne(t, l, 2), t !== null && (Ua(t, 2), Nl(t));
  }
  function ot(t, l, e) {
    if (t.tag === 3)
      Md(t, t, e);
    else
      for (; l !== null; ) {
        if (l.tag === 3) {
          Md(
            l,
            t,
            e
          );
          break;
        } else if (l.tag === 1) {
          var a = l.stateNode;
          if (typeof l.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (de === null || !de.has(a))) {
            t = hl(e, t), e = Do(2), a = ne(l, e, 2), a !== null && (Uo(
              e,
              a,
              l,
              t
            ), Ua(a, 2), Nl(a));
            break;
          }
        }
        l = l.return;
      }
  }
  function Hc(t, l, e) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new c0();
      var u = /* @__PURE__ */ new Set();
      a.set(l, u);
    } else
      u = a.get(l), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(l, u));
    u.has(e) || (Ec = !0, u.add(e), t = r0.bind(null, t, l, e), l.then(t, t));
  }
  function r0(t, l, e) {
    var a = t.pingCache;
    a !== null && a.delete(l), t.pingedLanes |= t.suspendedLanes & e, t.warmLanes &= ~e, vt === t && (P & e) === e && (Tt === 4 || Tt === 3 && (P & 62914560) === P && 300 > tl() - mn ? (nt & 2) === 0 && Sa(t, 0) : _c |= e, ga === P && (ga = 0)), Nl(t);
  }
  function Dd(t, l) {
    l === 0 && (l = zf()), t = De(t, l), t !== null && (Ua(t, l), Nl(t));
  }
  function y0(t) {
    var l = t.memoizedState, e = 0;
    l !== null && (e = l.retryLane), Dd(t, e);
  }
  function h0(t, l) {
    var e = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, u = t.memoizedState;
        u !== null && (e = u.retryLane);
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
    a !== null && a.delete(l), Dd(t, e);
  }
  function m0(t, l) {
    return Vn(t, l);
  }
  var Tn = null, za = null, Rc = !1, En = !1, Cc = !1, he = 0;
  function Nl(t) {
    t !== za && t.next === null && (za === null ? Tn = za = t : za = za.next = t), En = !0, Rc || (Rc = !0, g0());
  }
  function su(t, l) {
    if (!Cc && En) {
      Cc = !0;
      do
        for (var e = !1, a = Tn; a !== null; ) {
          if (t !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              n = (1 << 31 - el(42 | t) + 1) - 1, n &= u & ~(i & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, Rd(a, n));
          } else
            n = P, n = Ou(
              a,
              a === vt ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || Da(a, n) || (e = !0, Rd(a, n));
          a = a.next;
        }
      while (e);
      Cc = !1;
    }
  }
  function v0() {
    Ud();
  }
  function Ud() {
    En = Rc = !1;
    var t = 0;
    he !== 0 && M0() && (t = he);
    for (var l = tl(), e = null, a = Tn; a !== null; ) {
      var u = a.next, n = Nd(a, l);
      n === 0 ? (a.next = null, e === null ? Tn = u : e.next = u, u === null && (za = e)) : (e = a, (t !== 0 || (n & 3) !== 0) && (En = !0)), a = u;
    }
    Ht !== 0 && Ht !== 5 || su(t), he !== 0 && (he = 0);
  }
  function Nd(t, l) {
    for (var e = t.suspendedLanes, a = t.pingedLanes, u = t.expirationTimes, n = t.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - el(n), c = 1 << i, f = u[i];
      f === -1 ? ((c & e) === 0 || (c & a) !== 0) && (u[i] = Lr(c, l)) : f <= l && (t.expiredLanes |= c), n &= ~c;
    }
    if (l = vt, e = P, e = Ou(
      t,
      t === l ? e : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, e === 0 || t === l && (st === 2 || st === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && Kn(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((e & 3) === 0 || Da(t, e)) {
      if (l = e & -e, l === t.callbackPriority) return l;
      switch (a !== null && Kn(a), $n(e)) {
        case 2:
        case 8:
          e = Sf;
          break;
        case 32:
          e = Tu;
          break;
        case 268435456:
          e = bf;
          break;
        default:
          e = Tu;
      }
      return a = Hd.bind(null, t), e = Vn(e, a), t.callbackPriority = l, t.callbackNode = e, l;
    }
    return a !== null && a !== null && Kn(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Hd(t, l) {
    if (Ht !== 0 && Ht !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var e = t.callbackNode;
    if (zn() && t.callbackNode !== e)
      return null;
    var a = P;
    return a = Ou(
      t,
      t === vt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (rd(t, a, l), Nd(t, tl()), t.callbackNode != null && t.callbackNode === e ? Hd.bind(null, t) : null);
  }
  function Rd(t, l) {
    if (zn()) return null;
    rd(t, l, !0);
  }
  function g0() {
    U0(function() {
      (nt & 6) !== 0 ? Vn(
        pf,
        v0
      ) : Ud();
    });
  }
  function qc() {
    if (he === 0) {
      var t = ia;
      t === 0 && (t = Eu, Eu <<= 1, (Eu & 261888) === 0 && (Eu = 256)), he = t;
    }
    return he;
  }
  function Cd(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Nu("" + t);
  }
  function qd(t, l) {
    var e = l.ownerDocument.createElement("input");
    return e.name = l.name, e.value = l.value, t.id && e.setAttribute("form", t.id), l.parentNode.insertBefore(e, l), t = new FormData(t), e.parentNode.removeChild(e), t;
  }
  function p0(t, l, e, a, u) {
    if (l === "submit" && e && e.stateNode === u) {
      var n = Cd(
        (u[Jt] || null).action
      ), i = a.submitter;
      i && (l = (l = i[Jt] || null) ? Cd(l.formAction) : i.getAttribute("formAction"), l !== null && (n = l, i = null));
      var c = new qu(
        "action",
        "action",
        null,
        a,
        u
      );
      t.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (he !== 0) {
                  var f = i ? qd(u, i) : new FormData(u);
                  tc(
                    e,
                    {
                      pending: !0,
                      data: f,
                      method: u.method,
                      action: n
                    },
                    null,
                    f
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), f = i ? qd(u, i) : new FormData(u), tc(
                  e,
                  {
                    pending: !0,
                    data: f,
                    method: u.method,
                    action: n
                  },
                  n,
                  f
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Bc = 0; Bc < gi.length; Bc++) {
    var jc = gi[Bc], S0 = jc.toLowerCase(), b0 = jc[0].toUpperCase() + jc.slice(1);
    Tl(
      S0,
      "on" + b0
    );
  }
  Tl(os, "onAnimationEnd"), Tl(ds, "onAnimationIteration"), Tl(rs, "onAnimationStart"), Tl("dblclick", "onDoubleClick"), Tl("focusin", "onFocus"), Tl("focusout", "onBlur"), Tl(jy, "onTransitionRun"), Tl(Yy, "onTransitionStart"), Tl(xy, "onTransitionCancel"), Tl(ys, "onTransitionEnd"), Je("onMouseEnter", ["mouseout", "mouseover"]), Je("onMouseLeave", ["mouseout", "mouseover"]), Je("onPointerEnter", ["pointerout", "pointerover"]), Je("onPointerLeave", ["pointerout", "pointerover"]), _e(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), _e(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), _e("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), _e(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), _e(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), _e(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ou = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), z0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ou)
  );
  function Bd(t, l) {
    l = (l & 4) !== 0;
    for (var e = 0; e < t.length; e++) {
      var a = t[e], u = a.event;
      a = a.listeners;
      t: {
        var n = void 0;
        if (l)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], f = c.instance, m = c.currentTarget;
            if (c = c.listener, f !== n && u.isPropagationStopped())
              break t;
            n = c, u.currentTarget = m;
            try {
              n(u);
            } catch (E) {
              Yu(E);
            }
            u.currentTarget = null, n = f;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], f = c.instance, m = c.currentTarget, c = c.listener, f !== n && u.isPropagationStopped())
              break t;
            n = c, u.currentTarget = m;
            try {
              n(u);
            } catch (E) {
              Yu(E);
            }
            u.currentTarget = null, n = f;
          }
      }
    }
  }
  function I(t, l) {
    var e = l[kn];
    e === void 0 && (e = l[kn] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    e.has(a) || (jd(l, t, 2, !1), e.add(a));
  }
  function Yc(t, l, e) {
    var a = 0;
    l && (a |= 4), jd(
      e,
      t,
      a,
      l
    );
  }
  var _n = "_reactListening" + Math.random().toString(36).slice(2);
  function xc(t) {
    if (!t[_n]) {
      t[_n] = !0, Df.forEach(function(e) {
        e !== "selectionchange" && (z0.has(e) || Yc(e, !1, t), Yc(e, !0, t));
      });
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      l === null || l[_n] || (l[_n] = !0, Yc("selectionchange", !1, l));
    }
  }
  function jd(t, l, e, a) {
    switch (dr(l)) {
      case 2:
        var u = k0;
        break;
      case 8:
        u = W0;
        break;
      default:
        u = Pc;
    }
    e = u.bind(
      null,
      l,
      e,
      t
    ), u = void 0, !ui || l !== "touchstart" && l !== "touchmove" && l !== "wheel" || (u = !0), a ? u !== void 0 ? t.addEventListener(l, e, {
      capture: !0,
      passive: u
    }) : t.addEventListener(l, e, !0) : u !== void 0 ? t.addEventListener(l, e, {
      passive: u
    }) : t.addEventListener(l, e, !1);
  }
  function Gc(t, l, e, a, u) {
    var n = a;
    if ((l & 1) === 0 && (l & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === u) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = Le(c), i === null) return;
            if (f = i.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              a = n = i;
              continue t;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    Xf(function() {
      var m = n, E = ei(e), O = [];
      t: {
        var v = hs.get(t);
        if (v !== void 0) {
          var b = qu, x = t;
          switch (t) {
            case "keypress":
              if (Ru(e) === 0) break t;
            case "keydown":
            case "keyup":
              b = hy;
              break;
            case "focusin":
              x = "focus", b = fi;
              break;
            case "focusout":
              x = "blur", b = fi;
              break;
            case "beforeblur":
            case "afterblur":
              b = fi;
              break;
            case "click":
              if (e.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              b = Lf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              b = ey;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              b = gy;
              break;
            case os:
            case ds:
            case rs:
              b = ny;
              break;
            case ys:
              b = Sy;
              break;
            case "scroll":
            case "scrollend":
              b = ty;
              break;
            case "wheel":
              b = zy;
              break;
            case "copy":
            case "cut":
            case "paste":
              b = cy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              b = Kf;
              break;
            case "toggle":
            case "beforetoggle":
              b = Ey;
          }
          var Z = (l & 4) !== 0, ht = !Z && (t === "scroll" || t === "scrollend"), y = Z ? v !== null ? v + "Capture" : null : v;
          Z = [];
          for (var d = m, h; d !== null; ) {
            var A = d;
            if (h = A.stateNode, A = A.tag, A !== 5 && A !== 26 && A !== 27 || h === null || y === null || (A = Ra(d, y), A != null && Z.push(
              du(d, A, h)
            )), ht) break;
            d = d.return;
          }
          0 < Z.length && (v = new b(
            v,
            x,
            null,
            e,
            E
          ), O.push({ event: v, listeners: Z }));
        }
      }
      if ((l & 7) === 0) {
        t: {
          if (v = t === "mouseover" || t === "pointerover", b = t === "mouseout" || t === "pointerout", v && e !== li && (x = e.relatedTarget || e.fromElement) && (Le(x) || x[Ze]))
            break t;
          if ((b || v) && (v = E.window === E ? E : (v = E.ownerDocument) ? v.defaultView || v.parentWindow : window, b ? (x = e.relatedTarget || e.toElement, b = m, x = x ? Le(x) : null, x !== null && (ht = U(x), Z = x.tag, x !== ht || Z !== 5 && Z !== 27 && Z !== 6) && (x = null)) : (b = null, x = m), b !== x)) {
            if (Z = Lf, A = "onMouseLeave", y = "onMouseEnter", d = "mouse", (t === "pointerout" || t === "pointerover") && (Z = Kf, A = "onPointerLeave", y = "onPointerEnter", d = "pointer"), ht = b == null ? v : Ha(b), h = x == null ? v : Ha(x), v = new Z(
              A,
              d + "leave",
              b,
              e,
              E
            ), v.target = ht, v.relatedTarget = h, A = null, Le(E) === m && (Z = new Z(
              y,
              d + "enter",
              x,
              e,
              E
            ), Z.target = h, Z.relatedTarget = ht, A = Z), ht = A, b && x)
              l: {
                for (Z = T0, y = b, d = x, h = 0, A = y; A; A = Z(A))
                  h++;
                A = 0;
                for (var Q = d; Q; Q = Z(Q))
                  A++;
                for (; 0 < h - A; )
                  y = Z(y), h--;
                for (; 0 < A - h; )
                  d = Z(d), A--;
                for (; h--; ) {
                  if (y === d || d !== null && y === d.alternate) {
                    Z = y;
                    break l;
                  }
                  y = Z(y), d = Z(d);
                }
                Z = null;
              }
            else Z = null;
            b !== null && Yd(
              O,
              v,
              b,
              Z,
              !1
            ), x !== null && ht !== null && Yd(
              O,
              ht,
              x,
              Z,
              !0
            );
          }
        }
        t: {
          if (v = m ? Ha(m) : window, b = v.nodeName && v.nodeName.toLowerCase(), b === "select" || b === "input" && v.type === "file")
            var at = Pf;
          else if (Ff(v))
            if (ts)
              at = Cy;
            else {
              at = Hy;
              var X = Ny;
            }
          else
            b = v.nodeName, !b || b.toLowerCase() !== "input" || v.type !== "checkbox" && v.type !== "radio" ? m && ti(m.elementType) && (at = Pf) : at = Ry;
          if (at && (at = at(t, m))) {
            If(
              O,
              at,
              e,
              E
            );
            break t;
          }
          X && X(t, v, m), t === "focusout" && m && v.type === "number" && m.memoizedProps.value != null && Pn(v, "number", v.value);
        }
        switch (X = m ? Ha(m) : window, t) {
          case "focusin":
            (Ff(X) || X.contentEditable === "true") && (Ie = X, hi = m, Xa = null);
            break;
          case "focusout":
            Xa = hi = Ie = null;
            break;
          case "mousedown":
            mi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            mi = !1, fs(O, e, E);
            break;
          case "selectionchange":
            if (By) break;
          case "keydown":
          case "keyup":
            fs(O, e, E);
        }
        var $;
        if (oi)
          t: {
            switch (t) {
              case "compositionstart":
                var tt = "onCompositionStart";
                break t;
              case "compositionend":
                tt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                tt = "onCompositionUpdate";
                break t;
            }
            tt = void 0;
          }
        else
          Fe ? kf(t, e) && (tt = "onCompositionEnd") : t === "keydown" && e.keyCode === 229 && (tt = "onCompositionStart");
        tt && (Jf && e.locale !== "ko" && (Fe || tt !== "onCompositionStart" ? tt === "onCompositionEnd" && Fe && ($ = Qf()) : (Il = E, ni = "value" in Il ? Il.value : Il.textContent, Fe = !0)), X = An(m, tt), 0 < X.length && (tt = new Vf(
          tt,
          t,
          null,
          e,
          E
        ), O.push({ event: tt, listeners: X }), $ ? tt.data = $ : ($ = Wf(e), $ !== null && (tt.data = $)))), ($ = Ay ? Oy(t, e) : My(t, e)) && (tt = An(m, "onBeforeInput"), 0 < tt.length && (X = new Vf(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          E
        ), O.push({
          event: X,
          listeners: tt
        }), X.data = $)), p0(
          O,
          t,
          m,
          e,
          E
        );
      }
      Bd(O, l);
    });
  }
  function du(t, l, e) {
    return {
      instance: t,
      listener: l,
      currentTarget: e
    };
  }
  function An(t, l) {
    for (var e = l + "Capture", a = []; t !== null; ) {
      var u = t, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = Ra(t, e), u != null && a.unshift(
        du(t, u, n)
      ), u = Ra(t, l), u != null && a.push(
        du(t, u, n)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function T0(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Yd(t, l, e, a, u) {
    for (var n = l._reactName, i = []; e !== null && e !== a; ) {
      var c = e, f = c.alternate, m = c.stateNode;
      if (c = c.tag, f !== null && f === a) break;
      c !== 5 && c !== 26 && c !== 27 || m === null || (f = m, u ? (m = Ra(e, n), m != null && i.unshift(
        du(e, m, f)
      )) : u || (m = Ra(e, n), m != null && i.push(
        du(e, m, f)
      ))), e = e.return;
    }
    i.length !== 0 && t.push({ event: l, listeners: i });
  }
  var E0 = /\r\n?/g, _0 = /\u0000|\uFFFD/g;
  function xd(t) {
    return (typeof t == "string" ? t : "" + t).replace(E0, `
`).replace(_0, "");
  }
  function Gd(t, l) {
    return l = xd(l), xd(t) === l;
  }
  function yt(t, l, e, a, u, n) {
    switch (e) {
      case "children":
        typeof a == "string" ? l === "body" || l === "textarea" && a === "" || $e(t, a) : (typeof a == "number" || typeof a == "bigint") && l !== "body" && $e(t, "" + a);
        break;
      case "className":
        Du(t, "class", a);
        break;
      case "tabIndex":
        Du(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Du(t, e, a);
        break;
      case "style":
        xf(t, a, n);
        break;
      case "data":
        if (l !== "object") {
          Du(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (l !== "a" || e !== "href")) {
          t.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        a = Nu("" + a), t.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (l !== "input" && yt(t, l, "name", u.name, u, null), yt(
            t,
            l,
            "formEncType",
            u.formEncType,
            u,
            null
          ), yt(
            t,
            l,
            "formMethod",
            u.formMethod,
            u,
            null
          ), yt(
            t,
            l,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (yt(t, l, "encType", u.encType, u, null), yt(t, l, "method", u.method, u, null), yt(t, l, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        a = Nu("" + a), t.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (t.onclick = Cl);
        break;
      case "onScroll":
        a != null && I("scroll", t);
        break;
      case "onScrollEnd":
        a != null && I("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(s(60));
            t.innerHTML = e;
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
        e = Nu("" + a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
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
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, "" + a) : t.removeAttribute(e);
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
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, "") : t.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(e) : t.setAttribute(e, a);
        break;
      case "popover":
        I("beforetoggle", t), I("toggle", t), Mu(t, "popover", a);
        break;
      case "xlinkActuate":
        Rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Rl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Rl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Rl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Mu(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N") && (e = Ir.get(e) || e, Mu(t, e, a));
    }
  }
  function Xc(t, l, e, a, u, n) {
    switch (e) {
      case "style":
        xf(t, a, n);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(s(60));
            t.innerHTML = e;
          }
        }
        break;
      case "children":
        typeof a == "string" ? $e(t, a) : (typeof a == "number" || typeof a == "bigint") && $e(t, "" + a);
        break;
      case "onScroll":
        a != null && I("scroll", t);
        break;
      case "onScrollEnd":
        a != null && I("scrollend", t);
        break;
      case "onClick":
        a != null && (t.onclick = Cl);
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
        if (!Uf.hasOwnProperty(e))
          t: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), l = e.slice(2, u ? e.length - 7 : void 0), n = t[Jt] || null, n = n != null ? n[e] : null, typeof n == "function" && t.removeEventListener(l, n, u), typeof a == "function")) {
              typeof n != "function" && n !== null && (e in t ? t[e] = null : t.hasAttribute(e) && t.removeAttribute(e)), t.addEventListener(l, a, u);
              break t;
            }
            e in t ? t[e] = a : a === !0 ? t.setAttribute(e, "") : Mu(t, e, a);
          }
    }
  }
  function xt(t, l, e) {
    switch (l) {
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
        I("error", t), I("load", t);
        var a = !1, u = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, l));
                default:
                  yt(t, l, n, i, e, null);
              }
          }
        u && yt(t, l, "srcSet", e.srcSet, e, null), a && yt(t, l, "src", e.src, e, null);
        return;
      case "input":
        I("invalid", t);
        var c = n = i = u = null, f = null, m = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var E = e[a];
            if (E != null)
              switch (a) {
                case "name":
                  u = E;
                  break;
                case "type":
                  i = E;
                  break;
                case "checked":
                  f = E;
                  break;
                case "defaultChecked":
                  m = E;
                  break;
                case "value":
                  n = E;
                  break;
                case "defaultValue":
                  c = E;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (E != null)
                    throw Error(s(137, l));
                  break;
                default:
                  yt(t, l, a, E, e, null);
              }
          }
        qf(
          t,
          n,
          c,
          f,
          m,
          i,
          u,
          !1
        );
        return;
      case "select":
        I("invalid", t), a = i = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (c = e[u], c != null))
            switch (u) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                yt(t, l, u, c, e, null);
            }
        l = n, e = i, t.multiple = !!a, l != null ? we(t, !!a, l, !1) : e != null && we(t, !!a, e, !0);
        return;
      case "textarea":
        I("invalid", t), n = u = a = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (c = e[i], c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                u = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(s(91));
                break;
              default:
                yt(t, l, i, c, e, null);
            }
        jf(t, a, u, n);
        return;
      case "option":
        for (f in e)
          if (e.hasOwnProperty(f) && (a = e[f], a != null))
            switch (f) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                yt(t, l, f, a, e, null);
            }
        return;
      case "dialog":
        I("beforetoggle", t), I("toggle", t), I("cancel", t), I("close", t);
        break;
      case "iframe":
      case "object":
        I("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ou.length; a++)
          I(ou[a], t);
        break;
      case "image":
        I("error", t), I("load", t);
        break;
      case "details":
        I("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        I("error", t), I("load", t);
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
        for (m in e)
          if (e.hasOwnProperty(m) && (a = e[m], a != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, l));
              default:
                yt(t, l, m, a, e, null);
            }
        return;
      default:
        if (ti(l)) {
          for (E in e)
            e.hasOwnProperty(E) && (a = e[E], a !== void 0 && Xc(
              t,
              l,
              E,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (c in e)
      e.hasOwnProperty(c) && (a = e[c], a != null && yt(t, l, c, a, e, null));
  }
  function A0(t, l, e, a) {
    switch (l) {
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
        var u = null, n = null, i = null, c = null, f = null, m = null, E = null;
        for (b in e) {
          var O = e[b];
          if (e.hasOwnProperty(b) && O != null)
            switch (b) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = O;
              default:
                a.hasOwnProperty(b) || yt(t, l, b, null, a, O);
            }
        }
        for (var v in a) {
          var b = a[v];
          if (O = e[v], a.hasOwnProperty(v) && (b != null || O != null))
            switch (v) {
              case "type":
                n = b;
                break;
              case "name":
                u = b;
                break;
              case "checked":
                m = b;
                break;
              case "defaultChecked":
                E = b;
                break;
              case "value":
                i = b;
                break;
              case "defaultValue":
                c = b;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(s(137, l));
                break;
              default:
                b !== O && yt(
                  t,
                  l,
                  v,
                  b,
                  a,
                  O
                );
            }
        }
        In(
          t,
          i,
          c,
          f,
          m,
          E,
          n,
          u
        );
        return;
      case "select":
        b = i = c = v = null;
        for (n in e)
          if (f = e[n], e.hasOwnProperty(n) && f != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                b = f;
              default:
                a.hasOwnProperty(n) || yt(
                  t,
                  l,
                  n,
                  null,
                  a,
                  f
                );
            }
        for (u in a)
          if (n = a[u], f = e[u], a.hasOwnProperty(u) && (n != null || f != null))
            switch (u) {
              case "value":
                v = n;
                break;
              case "defaultValue":
                c = n;
                break;
              case "multiple":
                i = n;
              default:
                n !== f && yt(
                  t,
                  l,
                  u,
                  n,
                  a,
                  f
                );
            }
        l = c, e = i, a = b, v != null ? we(t, !!e, v, !1) : !!a != !!e && (l != null ? we(t, !!e, l, !0) : we(t, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        b = v = null;
        for (c in e)
          if (u = e[c], e.hasOwnProperty(c) && u != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                yt(t, l, c, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                v = u;
                break;
              case "defaultValue":
                b = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(s(91));
                break;
              default:
                u !== n && yt(t, l, i, u, a, n);
            }
        Bf(t, v, b);
        return;
      case "option":
        for (var x in e)
          if (v = e[x], e.hasOwnProperty(x) && v != null && !a.hasOwnProperty(x))
            switch (x) {
              case "selected":
                t.selected = !1;
                break;
              default:
                yt(
                  t,
                  l,
                  x,
                  null,
                  a,
                  v
                );
            }
        for (f in a)
          if (v = a[f], b = e[f], a.hasOwnProperty(f) && v !== b && (v != null || b != null))
            switch (f) {
              case "selected":
                t.selected = v && typeof v != "function" && typeof v != "symbol";
                break;
              default:
                yt(
                  t,
                  l,
                  f,
                  v,
                  a,
                  b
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
        for (var Z in e)
          v = e[Z], e.hasOwnProperty(Z) && v != null && !a.hasOwnProperty(Z) && yt(t, l, Z, null, a, v);
        for (m in a)
          if (v = a[m], b = e[m], a.hasOwnProperty(m) && v !== b && (v != null || b != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null)
                  throw Error(s(137, l));
                break;
              default:
                yt(
                  t,
                  l,
                  m,
                  v,
                  a,
                  b
                );
            }
        return;
      default:
        if (ti(l)) {
          for (var ht in e)
            v = e[ht], e.hasOwnProperty(ht) && v !== void 0 && !a.hasOwnProperty(ht) && Xc(
              t,
              l,
              ht,
              void 0,
              a,
              v
            );
          for (E in a)
            v = a[E], b = e[E], !a.hasOwnProperty(E) || v === b || v === void 0 && b === void 0 || Xc(
              t,
              l,
              E,
              v,
              a,
              b
            );
          return;
        }
    }
    for (var y in e)
      v = e[y], e.hasOwnProperty(y) && v != null && !a.hasOwnProperty(y) && yt(t, l, y, null, a, v);
    for (O in a)
      v = a[O], b = e[O], !a.hasOwnProperty(O) || v === b || v == null && b == null || yt(t, l, O, v, a, b);
  }
  function Xd(t) {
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
  function O0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, l = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, c = u.duration;
        if (n && c && Xd(i)) {
          for (i = 0, c = u.responseEnd, a += 1; a < e.length; a++) {
            var f = e[a], m = f.startTime;
            if (m > c) break;
            var E = f.transferSize, O = f.initiatorType;
            E && Xd(O) && (f = f.responseEnd, i += E * (f < c ? 1 : (c - m) / (f - m)));
          }
          if (--a, l += 8 * (n + i) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return l / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Qc = null, Zc = null;
  function On(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Qd(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Zd(t, l) {
    if (t === 0)
      switch (l) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && l === "foreignObject" ? 0 : t;
  }
  function Lc(t, l) {
    return t === "textarea" || t === "noscript" || typeof l.children == "string" || typeof l.children == "number" || typeof l.children == "bigint" || typeof l.dangerouslySetInnerHTML == "object" && l.dangerouslySetInnerHTML !== null && l.dangerouslySetInnerHTML.__html != null;
  }
  var Vc = null;
  function M0() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Vc ? !1 : (Vc = t, !0) : (Vc = null, !1);
  }
  var Ld = typeof setTimeout == "function" ? setTimeout : void 0, D0 = typeof clearTimeout == "function" ? clearTimeout : void 0, Vd = typeof Promise == "function" ? Promise : void 0, U0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Vd < "u" ? function(t) {
    return Vd.resolve(null).then(t).catch(N0);
  } : Ld;
  function N0(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function me(t) {
    return t === "head";
  }
  function Kd(t, l) {
    var e = l, a = 0;
    do {
      var u = e.nextSibling;
      if (t.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            t.removeChild(u), Aa(l);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          ru(t.ownerDocument.documentElement);
        else if (e === "head") {
          e = t.ownerDocument.head, ru(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, c = n.nodeName;
            n[Na] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && ru(t.ownerDocument.body);
      e = u;
    } while (e);
    Aa(l);
  }
  function Jd(t, l) {
    var e = t;
    t = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? l ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (l ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (t === 0) break;
          t--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || t++;
      e = a;
    } while (e);
  }
  function Kc(t) {
    var l = t.firstChild;
    for (l && l.nodeType === 10 && (l = l.nextSibling); l; ) {
      var e = l;
      switch (l = l.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Kc(e), Wn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(e);
    }
  }
  function H0(t, l, e, a) {
    for (; t.nodeType === 1; ) {
      var u = e;
      if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Na])
          switch (l) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (n = t.getAttribute("rel"), n === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || t.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || t.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (n = t.getAttribute("src"), (n !== (u.src == null ? null : u.src) || t.getAttribute("type") !== (u.type == null ? null : u.type) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (l === "input" && t.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && t.getAttribute("name") === n)
          return t;
      } else return t;
      if (t = Sl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function R0(t, l, e) {
    if (l === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Sl(t.nextSibling), t === null)) return null;
    return t;
  }
  function wd(t, l) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Sl(t.nextSibling), t === null)) return null;
    return t;
  }
  function Jc(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function wc(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function C0(t, l) {
    var e = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = l;
    else if (t.data !== "$?" || e.readyState !== "loading")
      l();
    else {
      var a = function() {
        l(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function Sl(t) {
    for (; t != null; t = t.nextSibling) {
      var l = t.nodeType;
      if (l === 1 || l === 3) break;
      if (l === 8) {
        if (l = t.data, l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&" || l === "F!" || l === "F")
          break;
        if (l === "/$" || l === "/&") return null;
      }
    }
    return t;
  }
  var $c = null;
  function $d(t) {
    t = t.nextSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "/$" || e === "/&") {
          if (l === 0)
            return Sl(t.nextSibling);
          l--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || l++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function kd(t) {
    t = t.previousSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (l === 0) return t;
          l--;
        } else e !== "/$" && e !== "/&" || l++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Wd(t, l, e) {
    switch (l = On(e), t) {
      case "html":
        if (t = l.documentElement, !t) throw Error(s(452));
        return t;
      case "head":
        if (t = l.head, !t) throw Error(s(453));
        return t;
      case "body":
        if (t = l.body, !t) throw Error(s(454));
        return t;
      default:
        throw Error(s(451));
    }
  }
  function ru(t) {
    for (var l = t.attributes; l.length; )
      t.removeAttributeNode(l[0]);
    Wn(t);
  }
  var bl = /* @__PURE__ */ new Map(), Fd = /* @__PURE__ */ new Set();
  function Mn(t) {
    return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
  }
  var kl = C.d;
  C.d = {
    f: q0,
    r: B0,
    D: j0,
    C: Y0,
    L: x0,
    m: G0,
    X: Q0,
    S: X0,
    M: Z0
  };
  function q0() {
    var t = kl.f(), l = pn();
    return t || l;
  }
  function B0(t) {
    var l = Ve(t);
    l !== null && l.tag === 5 && l.type === "form" ? ho(l) : kl.r(t);
  }
  var Ta = typeof document > "u" ? null : document;
  function Id(t, l, e) {
    var a = Ta;
    if (a && typeof l == "string" && l) {
      var u = rl(l);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Fd.has(u) || (Fd.add(u), t = { rel: t, crossOrigin: e, href: l }, a.querySelector(u) === null && (l = a.createElement("link"), xt(l, "link", t), Rt(l), a.head.appendChild(l)));
    }
  }
  function j0(t) {
    kl.D(t), Id("dns-prefetch", t, null);
  }
  function Y0(t, l) {
    kl.C(t, l), Id("preconnect", t, l);
  }
  function x0(t, l, e) {
    kl.L(t, l, e);
    var a = Ta;
    if (a && t && l) {
      var u = 'link[rel="preload"][as="' + rl(l) + '"]';
      l === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + rl(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + rl(
        e.imageSizes
      ) + '"]')) : u += '[href="' + rl(t) + '"]';
      var n = u;
      switch (l) {
        case "style":
          n = Ea(t);
          break;
        case "script":
          n = _a(t);
      }
      bl.has(n) || (t = H(
        {
          rel: "preload",
          href: l === "image" && e && e.imageSrcSet ? void 0 : t,
          as: l
        },
        e
      ), bl.set(n, t), a.querySelector(u) !== null || l === "style" && a.querySelector(yu(n)) || l === "script" && a.querySelector(hu(n)) || (l = a.createElement("link"), xt(l, "link", t), Rt(l), a.head.appendChild(l)));
    }
  }
  function G0(t, l) {
    kl.m(t, l);
    var e = Ta;
    if (e && t) {
      var a = l && typeof l.as == "string" ? l.as : "script", u = 'link[rel="modulepreload"][as="' + rl(a) + '"][href="' + rl(t) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = _a(t);
      }
      if (!bl.has(n) && (t = H({ rel: "modulepreload", href: t }, l), bl.set(n, t), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(hu(n)))
              return;
        }
        a = e.createElement("link"), xt(a, "link", t), Rt(a), e.head.appendChild(a);
      }
    }
  }
  function X0(t, l, e) {
    kl.S(t, l, e);
    var a = Ta;
    if (a && t) {
      var u = Ke(a).hoistableStyles, n = Ea(t);
      l = l || "default";
      var i = u.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          yu(n)
        ))
          c.loading = 5;
        else {
          t = H(
            { rel: "stylesheet", href: t, "data-precedence": l },
            e
          ), (e = bl.get(n)) && kc(t, e);
          var f = i = a.createElement("link");
          Rt(f), xt(f, "link", t), f._p = new Promise(function(m, E) {
            f.onload = m, f.onerror = E;
          }), f.addEventListener("load", function() {
            c.loading |= 1;
          }), f.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Dn(i, l, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, u.set(n, i);
      }
    }
  }
  function Q0(t, l) {
    kl.X(t, l);
    var e = Ta;
    if (e && t) {
      var a = Ke(e).hoistableScripts, u = _a(t), n = a.get(u);
      n || (n = e.querySelector(hu(u)), n || (t = H({ src: t, async: !0 }, l), (l = bl.get(u)) && Wc(t, l), n = e.createElement("script"), Rt(n), xt(n, "link", t), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Z0(t, l) {
    kl.M(t, l);
    var e = Ta;
    if (e && t) {
      var a = Ke(e).hoistableScripts, u = _a(t), n = a.get(u);
      n || (n = e.querySelector(hu(u)), n || (t = H({ src: t, async: !0, type: "module" }, l), (l = bl.get(u)) && Wc(t, l), n = e.createElement("script"), Rt(n), xt(n, "link", t), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Pd(t, l, e, a) {
    var u = (u = W.current) ? Mn(u) : null;
    if (!u) throw Error(s(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (l = Ea(e.href), e = Ke(
          u
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          t = Ea(e.href);
          var n = Ke(
            u
          ).hoistableStyles, i = n.get(t);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(t, i), (n = u.querySelector(
            yu(t)
          )) && !n._p && (i.instance = n, i.state.loading = 5), bl.has(t) || (e = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, bl.set(t, e), n || L0(
            u,
            t,
            e,
            i.state
          ))), l && a === null)
            throw Error(s(528, ""));
          return i;
        }
        if (l && a !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return l = e.async, e = e.src, typeof e == "string" && l && typeof l != "function" && typeof l != "symbol" ? (l = _a(e), e = Ke(
          u
        ).hoistableScripts, a = e.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(s(444, t));
    }
  }
  function Ea(t) {
    return 'href="' + rl(t) + '"';
  }
  function yu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function tr(t) {
    return H({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function L0(t, l, e, a) {
    t.querySelector('link[rel="preload"][as="style"][' + l + "]") ? a.loading = 1 : (l = t.createElement("link"), a.preload = l, l.addEventListener("load", function() {
      return a.loading |= 1;
    }), l.addEventListener("error", function() {
      return a.loading |= 2;
    }), xt(l, "link", e), Rt(l), t.head.appendChild(l));
  }
  function _a(t) {
    return '[src="' + rl(t) + '"]';
  }
  function hu(t) {
    return "script[async]" + t;
  }
  function lr(t, l, e) {
    if (l.count++, l.instance === null)
      switch (l.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + rl(e.href) + '"]'
          );
          if (a)
            return l.instance = a, Rt(a), a;
          var u = H({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Rt(a), xt(a, "style", u), Dn(a, e.precedence, t), l.instance = a;
        case "stylesheet":
          u = Ea(e.href);
          var n = t.querySelector(
            yu(u)
          );
          if (n)
            return l.state.loading |= 4, l.instance = n, Rt(n), n;
          a = tr(e), (u = bl.get(u)) && kc(a, u), n = (t.ownerDocument || t).createElement("link"), Rt(n);
          var i = n;
          return i._p = new Promise(function(c, f) {
            i.onload = c, i.onerror = f;
          }), xt(n, "link", a), l.state.loading |= 4, Dn(n, e.precedence, t), l.instance = n;
        case "script":
          return n = _a(e.src), (u = t.querySelector(
            hu(n)
          )) ? (l.instance = u, Rt(u), u) : (a = e, (u = bl.get(n)) && (a = H({}, e), Wc(a, u)), t = t.ownerDocument || t, u = t.createElement("script"), Rt(u), xt(u, "link", a), t.head.appendChild(u), l.instance = u);
        case "void":
          return null;
        default:
          throw Error(s(443, l.type));
      }
    else
      l.type === "stylesheet" && (l.state.loading & 4) === 0 && (a = l.instance, l.state.loading |= 4, Dn(a, e.precedence, t));
    return l.instance;
  }
  function Dn(t, l, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === l) n = c;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(t, n.nextSibling) : (l = e.nodeType === 9 ? e.head : e, l.insertBefore(t, l.firstChild));
  }
  function kc(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.title == null && (t.title = l.title);
  }
  function Wc(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.integrity == null && (t.integrity = l.integrity);
  }
  var Un = null;
  function er(t, l, e) {
    if (Un === null) {
      var a = /* @__PURE__ */ new Map(), u = Un = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Un, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(t)) return a;
    for (a.set(t, null), e = e.getElementsByTagName(t), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[Na] || n[qt] || t === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(l) || "";
        i = t + i;
        var c = a.get(i);
        c ? c.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function ar(t, l, e) {
    t = t.ownerDocument || t, t.head.insertBefore(
      e,
      l === "title" ? t.querySelector("head > title") : null
    );
  }
  function V0(t, l, e) {
    if (e === 1 || l.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof l.precedence != "string" || typeof l.href != "string" || l.href === "")
          break;
        return !0;
      case "link":
        if (typeof l.rel != "string" || typeof l.href != "string" || l.href === "" || l.onLoad || l.onError)
          break;
        switch (l.rel) {
          case "stylesheet":
            return t = l.disabled, typeof l.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (l.async && typeof l.async != "function" && typeof l.async != "symbol" && !l.onLoad && !l.onError && l.src && typeof l.src == "string")
          return !0;
    }
    return !1;
  }
  function ur(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function K0(t, l, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = Ea(a.href), n = l.querySelector(
          yu(u)
        );
        if (n) {
          l = n._p, l !== null && typeof l == "object" && typeof l.then == "function" && (t.count++, t = Nn.bind(t), l.then(t, t)), e.state.loading |= 4, e.instance = n, Rt(n);
          return;
        }
        n = l.ownerDocument || l, a = tr(a), (u = bl.get(u)) && kc(a, u), n = n.createElement("link"), Rt(n);
        var i = n;
        i._p = new Promise(function(c, f) {
          i.onload = c, i.onerror = f;
        }), xt(n, "link", a), e.instance = n;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(e, l), (l = e.state.preload) && (e.state.loading & 3) === 0 && (t.count++, e = Nn.bind(t), l.addEventListener("load", e), l.addEventListener("error", e));
    }
  }
  var Fc = 0;
  function J0(t, l) {
    return t.stylesheets && t.count === 0 && Rn(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (t.stylesheets && Rn(t, t.stylesheets), t.unsuspend) {
          var n = t.unsuspend;
          t.unsuspend = null, n();
        }
      }, 6e4 + l);
      0 < t.imgBytes && Fc === 0 && (Fc = 62500 * O0());
      var u = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Rn(t, t.stylesheets), t.unsuspend)) {
            var n = t.unsuspend;
            t.unsuspend = null, n();
          }
        },
        (t.imgBytes > Fc ? 50 : 800) + l
      );
      return t.unsuspend = e, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Nn() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Rn(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        this.unsuspend = null, t();
      }
    }
  }
  var Hn = null;
  function Rn(t, l) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Hn = /* @__PURE__ */ new Map(), l.forEach(w0, t), Hn = null, Nn.call(t));
  }
  function w0(t, l) {
    if (!(l.state.loading & 4)) {
      var e = Hn.get(t);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Hn.set(t, e);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), a = i);
        }
        a && e.set(null, a);
      }
      u = l.instance, i = u.getAttribute("data-precedence"), n = e.get(i) || a, n === a && e.set(null, u), e.set(i, u), this.count++, a = Nn.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), l.state.loading |= 4;
    }
  }
  var mu = {
    $$typeof: bt,
    Provider: null,
    Consumer: null,
    _currentValue: L,
    _currentValue2: L,
    _threadCount: 0
  };
  function $0(t, l, e, a, u, n, i, c, f) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Jn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Jn(0), this.hiddenUpdates = Jn(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function nr(t, l, e, a, u, n, i, c, f, m, E, O) {
    return t = new $0(
      t,
      l,
      e,
      i,
      f,
      m,
      E,
      O,
      c
    ), l = 1, n === !0 && (l |= 24), n = ul(3, null, null, l), t.current = n, n.stateNode = t, l = Ni(), l.refCount++, t.pooledCache = l, l.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: l
    }, qi(n), t;
  }
  function ir(t) {
    return t ? (t = la, t) : la;
  }
  function cr(t, l, e, a, u, n) {
    u = ir(u), a.context === null ? a.context = u : a.pendingContext = u, a = ue(l), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = ne(t, a, l), e !== null && (It(e, t, l), wa(e, t, l));
  }
  function fr(t, l) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var e = t.retryLane;
      t.retryLane = e !== 0 && e < l ? e : l;
    }
  }
  function Ic(t, l) {
    fr(t, l), (t = t.alternate) && fr(t, l);
  }
  function sr(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = De(t, 67108864);
      l !== null && It(l, t, 67108864), Ic(t, 67108864);
    }
  }
  function or(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = sl();
      l = wn(l);
      var e = De(t, l);
      e !== null && It(e, t, l), Ic(t, l);
    }
  }
  var Cn = !0;
  function k0(t, l, e, a) {
    var u = _.T;
    _.T = null;
    var n = C.p;
    try {
      C.p = 2, Pc(t, l, e, a);
    } finally {
      C.p = n, _.T = u;
    }
  }
  function W0(t, l, e, a) {
    var u = _.T;
    _.T = null;
    var n = C.p;
    try {
      C.p = 8, Pc(t, l, e, a);
    } finally {
      C.p = n, _.T = u;
    }
  }
  function Pc(t, l, e, a) {
    if (Cn) {
      var u = tf(a);
      if (u === null)
        Gc(
          t,
          l,
          a,
          qn,
          e
        ), rr(t, a);
      else if (I0(
        u,
        t,
        l,
        e,
        a
      ))
        a.stopPropagation();
      else if (rr(t, a), l & 4 && -1 < F0.indexOf(t)) {
        for (; u !== null; ) {
          var n = Ve(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = Ee(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var f = 1 << 31 - el(i);
                      c.entanglements[1] |= f, i &= ~f;
                    }
                    Nl(n), (nt & 6) === 0 && (vn = tl() + 500, su(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = De(n, 2), c !== null && It(c, n, 2), pn(), Ic(n, 2);
            }
          if (n = tf(a), n === null && Gc(
            t,
            l,
            a,
            qn,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        Gc(
          t,
          l,
          a,
          null,
          e
        );
    }
  }
  function tf(t) {
    return t = ei(t), lf(t);
  }
  var qn = null;
  function lf(t) {
    if (qn = null, t = Le(t), t !== null) {
      var l = U(t);
      if (l === null) t = null;
      else {
        var e = l.tag;
        if (e === 13) {
          if (t = N(l), t !== null) return t;
          t = null;
        } else if (e === 31) {
          if (t = D(l), t !== null) return t;
          t = null;
        } else if (e === 3) {
          if (l.stateNode.current.memoizedState.isDehydrated)
            return l.tag === 3 ? l.stateNode.containerInfo : null;
          t = null;
        } else l !== t && (t = null);
      }
    }
    return qn = t, null;
  }
  function dr(t) {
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
        switch (jr()) {
          case pf:
            return 2;
          case Sf:
            return 8;
          case Tu:
          case Yr:
            return 32;
          case bf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var ef = !1, ve = null, ge = null, pe = null, vu = /* @__PURE__ */ new Map(), gu = /* @__PURE__ */ new Map(), Se = [], F0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function rr(t, l) {
    switch (t) {
      case "focusin":
      case "focusout":
        ve = null;
        break;
      case "dragenter":
      case "dragleave":
        ge = null;
        break;
      case "mouseover":
      case "mouseout":
        pe = null;
        break;
      case "pointerover":
      case "pointerout":
        vu.delete(l.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        gu.delete(l.pointerId);
    }
  }
  function pu(t, l, e, a, u, n) {
    return t === null || t.nativeEvent !== n ? (t = {
      blockedOn: l,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, l !== null && (l = Ve(l), l !== null && sr(l)), t) : (t.eventSystemFlags |= a, l = t.targetContainers, u !== null && l.indexOf(u) === -1 && l.push(u), t);
  }
  function I0(t, l, e, a, u) {
    switch (l) {
      case "focusin":
        return ve = pu(
          ve,
          t,
          l,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return ge = pu(
          ge,
          t,
          l,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return pe = pu(
          pe,
          t,
          l,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return vu.set(
          n,
          pu(
            vu.get(n) || null,
            t,
            l,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, gu.set(
          n,
          pu(
            gu.get(n) || null,
            t,
            l,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function yr(t) {
    var l = Le(t.target);
    if (l !== null) {
      var e = U(l);
      if (e !== null) {
        if (l = e.tag, l === 13) {
          if (l = N(e), l !== null) {
            t.blockedOn = l, Of(t.priority, function() {
              or(e);
            });
            return;
          }
        } else if (l === 31) {
          if (l = D(e), l !== null) {
            t.blockedOn = l, Of(t.priority, function() {
              or(e);
            });
            return;
          }
        } else if (l === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Bn(t) {
    if (t.blockedOn !== null) return !1;
    for (var l = t.targetContainers; 0 < l.length; ) {
      var e = tf(t.nativeEvent);
      if (e === null) {
        e = t.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        li = a, e.target.dispatchEvent(a), li = null;
      } else
        return l = Ve(e), l !== null && sr(l), t.blockedOn = e, !1;
      l.shift();
    }
    return !0;
  }
  function hr(t, l, e) {
    Bn(t) && e.delete(l);
  }
  function P0() {
    ef = !1, ve !== null && Bn(ve) && (ve = null), ge !== null && Bn(ge) && (ge = null), pe !== null && Bn(pe) && (pe = null), vu.forEach(hr), gu.forEach(hr);
  }
  function jn(t, l) {
    t.blockedOn === l && (t.blockedOn = null, ef || (ef = !0, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      P0
    )));
  }
  var Yn = null;
  function mr(t) {
    Yn !== t && (Yn = t, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      function() {
        Yn === t && (Yn = null);
        for (var l = 0; l < t.length; l += 3) {
          var e = t[l], a = t[l + 1], u = t[l + 2];
          if (typeof a != "function") {
            if (lf(a || e) === null)
              continue;
            break;
          }
          var n = Ve(e);
          n !== null && (t.splice(l, 3), l -= 3, tc(
            n,
            {
              pending: !0,
              data: u,
              method: e.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function Aa(t) {
    function l(f) {
      return jn(f, t);
    }
    ve !== null && jn(ve, t), ge !== null && jn(ge, t), pe !== null && jn(pe, t), vu.forEach(l), gu.forEach(l);
    for (var e = 0; e < Se.length; e++) {
      var a = Se[e];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Se.length && (e = Se[0], e.blockedOn === null); )
      yr(e), e.blockedOn === null && Se.shift();
    if (e = (t.ownerDocument || t).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[Jt] || null;
        if (typeof n == "function")
          i || mr(e);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[Jt] || null)
              c = i.formAction;
            else if (lf(u) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? e[a + 1] = c : (e.splice(a, 3), a -= 3), mr(e);
        }
      }
  }
  function vr() {
    function t(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return u = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function l() {
      u !== null && (u(), u = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", l), navigation.addEventListener("navigateerror", l), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", l), navigation.removeEventListener("navigateerror", l), u !== null && (u(), u = null);
      };
    }
  }
  function af(t) {
    this._internalRoot = t;
  }
  xn.prototype.render = af.prototype.render = function(t) {
    var l = this._internalRoot;
    if (l === null) throw Error(s(409));
    var e = l.current, a = sl();
    cr(e, a, t, l, null, null);
  }, xn.prototype.unmount = af.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var l = t.containerInfo;
      cr(t.current, 2, null, t, null, null), pn(), l[Ze] = null;
    }
  };
  function xn(t) {
    this._internalRoot = t;
  }
  xn.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var l = Af();
      t = { blockedOn: null, target: t, priority: l };
      for (var e = 0; e < Se.length && l !== 0 && l < Se[e].priority; e++) ;
      Se.splice(e, 0, t), e === 0 && yr(t);
    }
  };
  var gr = T.version;
  if (gr !== "19.2.8")
    throw Error(
      s(
        527,
        gr,
        "19.2.8"
      )
    );
  C.findDOMNode = function(t) {
    var l = t._reactInternals;
    if (l === void 0)
      throw typeof t.render == "function" ? Error(s(188)) : (t = Object.keys(t).join(","), Error(s(268, t)));
    return t = p(l), t = t !== null ? R(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var th = {
    bundleType: 0,
    version: "19.2.8",
    rendererPackageName: "react-dom",
    currentDispatcherRef: _,
    reconcilerVersion: "19.2.8"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gn = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gn.isDisabled && Gn.supportsFiber)
      try {
        Ma = Gn.inject(
          th
        ), ll = Gn;
      } catch {
      }
  }
  return bu.createRoot = function(t, l) {
    if (!z(t)) throw Error(s(299));
    var e = !1, a = "", u = _o, n = Ao, i = Oo;
    return l != null && (l.unstable_strictMode === !0 && (e = !0), l.identifierPrefix !== void 0 && (a = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (n = l.onCaughtError), l.onRecoverableError !== void 0 && (i = l.onRecoverableError)), l = nr(
      t,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      u,
      n,
      i,
      vr
    ), t[Ze] = l.current, xc(t), new af(l);
  }, bu.hydrateRoot = function(t, l, e) {
    if (!z(t)) throw Error(s(299));
    var a = !1, u = "", n = _o, i = Ao, c = Oo, f = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError), e.formState !== void 0 && (f = e.formState)), l = nr(
      t,
      1,
      !0,
      l,
      e ?? null,
      a,
      u,
      f,
      n,
      i,
      c,
      vr
    ), l.context = ir(null), e = l.current, a = sl(), a = wn(a), u = ue(a), u.callback = null, ne(e, u, a), e = a, l.current.lanes = e, Ua(l, e), Nl(l), t[Ze] = l.current, xc(t), new xn(l);
  }, bu.version = "19.2.8", bu;
}
var Mr;
function hh() {
  if (Mr) return ff.exports;
  Mr = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (T) {
        console.error(T);
      }
  }
  return o(), ff.exports = yh(), ff.exports;
}
var mh = hh();
const vh = "self-learning", Dr = 4, gh = "codefyui-locale";
function hf() {
  var o;
  try {
    const T = window.localStorage.getItem(gh);
    if (T === "en" || T === "zh-TW") return T;
  } catch {
  }
  return (o = navigator.language) != null && o.startsWith("zh") ? "zh-TW" : "en";
}
const Ur = {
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
  "step.mayFail": "expected to report errors"
}, ph = {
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
  "step.mayFail": "這一步預期會報錯"
};
function mf(o) {
  const T = o === "en" ? Ur : ph;
  return function(s, z) {
    const U = T[s] ?? Ur[s];
    return z ? U.replace(
      /\{(\w+)\}/g,
      (N, D) => D in z ? String(z[D]) : N
    ) : U;
  };
}
const Sh = "Train a CNN on MNIST", bh = "Load MNIST, batch it, define a small CNN, and train it for a capped number of steps while plotting the loss.", zh = [{ id: "start", type: "Start", position: { x: -280, y: 200 }, data: { params: {} } }, { id: "dataset", type: "Dataset", position: { x: -40, y: 200 }, data: { params: { name: "MNIST", split: "train", data_dir: "./data" } } }, { id: "dataloader", type: "DataLoader", position: { x: 220, y: 200 }, data: { params: { batch_size: 64, shuffle: !0, num_workers: 0 } } }, { id: "model", type: "SequentialModel", position: { x: 480, y: 20 }, data: { params: { layers: '{"version":2,"nodes":[{"id":"in","type":"Input","ports":[{"id":"p_x","name":"x"}]},{"id":"c1","type":"Conv2d","params":{"in_channels":1,"out_channels":32,"kernel_size":3,"padding":1}},{"id":"r1","type":"ReLU"},{"id":"p1","type":"MaxPool2d","params":{"kernel_size":2,"stride":2}},{"id":"c2","type":"Conv2d","params":{"in_channels":32,"out_channels":64,"kernel_size":3,"padding":1}},{"id":"r2","type":"ReLU"},{"id":"p2","type":"MaxPool2d","params":{"kernel_size":2,"stride":2}},{"id":"f","type":"Flatten"},{"id":"l1","type":"Linear","params":{"in_features":3136,"out_features":128}},{"id":"r3","type":"ReLU"},{"id":"l2","type":"Linear","params":{"in_features":128,"out_features":10}},{"id":"out","type":"Output","ports":[{"id":"p_y","name":"y"}]}],"edges":[{"id":"e1","source":"in","sourceHandle":"p_x","target":"c1"},{"id":"e2","source":"c1","target":"r1"},{"id":"e3","source":"r1","target":"p1"},{"id":"e4","source":"p1","target":"c2"},{"id":"e5","source":"c2","target":"r2"},{"id":"e6","source":"r2","target":"p2"},{"id":"e7","source":"p2","target":"f"},{"id":"e8","source":"f","target":"l1"},{"id":"e9","source":"l1","target":"r3"},{"id":"e10","source":"r3","target":"l2"},{"id":"e11","source":"l2","target":"out","targetHandle":"p_y"}]}' } } }, { id: "loss", type: "Loss", position: { x: 480, y: 380 }, data: { params: { type: "CrossEntropyLoss" } } }, { id: "optimizer", type: "Optimizer", position: { x: 740, y: 20 }, data: { params: { type: "Adam", lr: 1e-3 } } }, { id: "train_loop", type: "TrainingLoop", position: { x: 1e3, y: 200 }, data: { params: { epochs: 1, device: "cpu", max_steps: 50 } } }, { id: "viz", type: "Visualize", position: { x: 1260, y: 200 }, data: { params: { title: "Training loss", plot_type: "line" } } }], Th = [{ id: "e_trigger", source: "start", sourceHandle: "trigger", target: "dataset", targetHandle: "__trigger", type: "trigger" }, { id: "e_ds", source: "dataset", sourceHandle: "dataset", target: "dataloader", targetHandle: "dataset" }, { id: "e_dl", source: "dataloader", sourceHandle: "dataloader", target: "train_loop", targetHandle: "dataloader" }, { id: "e_model", source: "model", sourceHandle: "model", target: "train_loop", targetHandle: "model" }, { id: "e_optmodel", source: "model", sourceHandle: "model", target: "optimizer", targetHandle: "model" }, { id: "e_loss", source: "loss", sourceHandle: "loss_fn", target: "train_loop", targetHandle: "loss_fn" }, { id: "e_opt", source: "optimizer", sourceHandle: "optimizer", target: "train_loop", targetHandle: "optimizer" }, { id: "e_losses", source: "train_loop", sourceHandle: "losses", target: "viz", targetHandle: "data" }], Eh = [], _h = [], Ah = [], Oh = {
  name: Sh,
  description: bh,
  nodes: zh,
  edges: Th,
  presets: Eh,
  segmentGroups: _h,
  subgraphs: Ah
}, Mh = ["A hand-written stand-in for what the decompose phase will later ask an LLM for.", "It exists so that everything downstream of the model - deriving the step", "operations, replaying them, verifying milestones, screenshotting, and emitting", "the lesson - can be built and tested before any LLM is wired up. When the model", "finally arrives, the model is the only new variable.", "", "Refs are the type-derived names planRefs() assigns to mnist-cnn.graph.json.", "The groups follow the canonical order (start, dataset, dataloader, model, loss,", "optimizer, train_loop, viz), so this fixture is expected to PASS every", "mechanical check - which is what makes it useful as the green baseline."], Dh = "用 MNIST 訓練一個小型卷積網路", Uh = "載入 MNIST 手寫數字資料集，分批送進一個小型卷積網路（convolutional neural network，CNN），用交叉熵損失（cross entropy loss）與 Adam 最佳化器訓練它，並把訓練過程中的損失畫出來。", Nh = "修過一學期 Python、第一次接觸深度學習的大學部學生", Hh = 35, Rh = ["知道什麼是陣列與迴圈", "看得懂「訓練資料」與「測試資料」的差別"], Ch = [{ id: "goal-pipeline", text: "說得出一個訓練流程由哪幾塊組成，以及它們的先後順序", steps: ["step-01-data", "step-02-batching", "step-05-training"] }, { id: "goal-objective", text: "分得清「模型」「損失函數」「最佳化器」各自負責什麼", steps: ["step-03-model", "step-04-objective"] }, { id: "goal-evidence", text: "會用損失曲線判斷模型到底有沒有在學", steps: ["step-06-visualise"] }], qh = [{ id: "step-01-data", title: "先有資料：放上起點與資料集", summary: "Start 決定流程從哪裡開始，Dataset 負責把 MNIST 拿進來。", body: "每一張 CodefyUI 的圖都要有一個 Start 節點，它是流程的起點（entry point）——沒有它，按下執行時系統不知道該從哪一格開始算。\n\n接著放 Dataset，把 `name` 設成 MNIST、`split` 設成 train。MNIST 是六萬張 28×28 的手寫數字灰階圖，每一張都附一個 0 到 9 的正確答案；`split` 選 train 表示我們現在只拿訓練用的那一份，把測試用的那一份留著，等模型訓練完再拿出來考它。\n\n把 Start 的觸發輸出接到 Dataset。這條線跟其他線不一樣：它不搬資料，只表示「先做這一格」。", refs: ["start", "dataset"], checkpoint: "validate", expectedCanvas: "畫布上有兩格：Start 和 Dataset，中間一條觸發線。", terms: [{ zh: "起點", en: "entry point", gloss: "圖開始執行的第一個節點。" }, { zh: "資料集", en: "dataset", gloss: "一批帶著正確答案的資料，用來訓練或評估模型。" }] }, { id: "step-02-batching", title: "分批：加上 DataLoader", summary: "一次餵六萬張會爆記憶體，所以把資料切成小批。", body: `DataLoader 把資料集切成一小批一小批（batch）送出去。這裡把 \`batch_size\` 設成 64，意思是每次拿 64 張圖一起算。

為什麼不一次全部丟進去？兩個理由。一是記憶體裝不下；二是每算完一批就更新一次模型，模型在一輪之內就能被修正很多次，學得比較快。

\`shuffle\` 打開，讓每一輪的順序都不一樣——如果每次都照同樣順序看資料，模型有機會把順序本身背起來，那不是我們要的。

把 Dataset 的輸出接到 DataLoader 的輸入。`, refs: ["dataloader"], checkpoint: "validate", expectedCanvas: "Dataset 後面多了一格 DataLoader，兩者之間一條資料線。", terms: [{ zh: "批次", en: "batch", gloss: "一次一起送進模型計算的一小群樣本。" }] }, { id: "step-03-model", title: "模型：一個小型卷積網路", summary: "SequentialModel 裡面已經疊好一組卷積層，先看懂它的形狀。", body: `放上 SequentialModel。它的內容是一疊按順序執行的層（layer）：兩組「卷積（convolution）→ ReLU → 最大池化（max pooling）」，接著攤平成一維，再走兩層全連接層（fully connected layer），最後輸出 10 個數字。

這 10 個數字對應 0 到 9 十個答案，哪一個最大就代表模型認為答案是哪個。

卷積層負責找出圖上的局部花樣——邊緣、轉角、筆畫的方向；池化層把圖縮小，讓後面的層看到更大的範圍。這一步先不用動任何參數，之後的練習題會請你自己補。`, refs: ["sequentialmodel"], checkpoint: "validate", expectedCanvas: "畫布上多了一格 SequentialModel，還沒有接線。", terms: [{ zh: "層", en: "layer", gloss: "神經網路裡的一段運算，輸入一組數字、輸出另一組。" }, { zh: "卷積", en: "convolution", gloss: "用一個小視窗滑過整張圖，找出局部花樣的運算。" }, { zh: "池化", en: "pooling", gloss: "把一小塊區域壓成一個值，讓圖變小、視野變大。" }] }, { id: "step-04-objective", title: "目標與方法：損失函數與最佳化器", summary: "Loss 說「錯多少」，Optimizer 說「那要怎麼改」。", body: `訓練需要兩樣東西，很容易搞混，所以分開講。

Loss（損失函數，loss function）是計分板：模型猜完之後，它算出這次猜得有多離譜，得到一個數字。分類問題用交叉熵損失（cross entropy loss），它會特別懲罰「很有自信但猜錯」的情況。

Optimizer（最佳化器，optimizer）是修改的人：拿到「錯多少」之後，決定每個參數該往哪個方向、動多少。這裡用 Adam，\`lr\`（學習率，learning rate）0.001 是每一步要走多大。太大會衝過頭，太小會走很久。

Optimizer 需要知道它在改哪個模型，所以把 SequentialModel 的輸出也接一條到 Optimizer。`, refs: ["loss", "optimizer"], checkpoint: "validate", expectedCanvas: "多了 Loss 和 Optimizer 兩格，SequentialModel 有一條線接到 Optimizer。", terms: [{ zh: "損失函數", en: "loss function", gloss: "把「猜得多離譜」變成一個數字的算法。" }, { zh: "最佳化器", en: "optimizer", gloss: "根據損失決定每個參數該怎麼調整的算法。" }, { zh: "學習率", en: "learning rate", gloss: "每一次調整參數時要走多大一步。" }] }, { id: "step-05-training", title: "接起來：訓練迴圈", summary: "TrainingLoop 把資料、模型、損失、最佳化器四條線收在一起，這一步按執行就會真的開始訓練。", body: "TrainingLoop 是把前面所有東西接起來的地方。它有四個必接的輸入：`dataloader`（資料從哪來）、`model`（要訓練誰）、`loss_fn`（怎麼算錯）、`optimizer`（怎麼改）。四條都接上，訓練才成立——少一條，執行時會直接告訴你哪一個沒接。\n\n`epochs` 設 1，表示把訓練資料完整看過一遍；`max_steps` 設 50，表示這堂課只跑 50 批就停，免得等太久。真正要訓練出好模型時會把這個上限拿掉。\n\n現在按執行。你會看到損失從一開始的兩點多掉下來——那就是模型正在學。", refs: ["trainingloop"], checkpoint: "run", expectedCanvas: "TrainingLoop 的四個輸入都接上了，執行後節點邊框轉為完成狀態。", expectedMetrics: [{ name: "train_loss", max: 2, note: "隨機猜十個類別的損失大約是 ln(10) ≈ 2.30；50 批之後應該明顯低於這個數字。" }], terms: [{ zh: "訓練輪", en: "epoch", gloss: "把訓練資料完整看過一遍。" }] }, { id: "step-06-visualise", title: "看見它在學：把損失畫出來", summary: "數字掉下來不夠有說服力，畫成曲線才看得出趨勢。", body: "TrainingLoop 除了輸出訓練好的模型，還會輸出每一步的損失。把 `losses` 接到 Visualize，`plot_type` 選 line，就會得到一條損失曲線。\n\n這條曲線是判斷訓練有沒有出問題最快的方法。往下掉代表在學；平的代表學不動（可能學習率太小，或是接線接錯）；上上下下劇烈跳動通常代表學習率太大。\n\n再按一次執行，這次你會同時得到訓練結果跟那張圖。", refs: ["visualize"], checkpoint: "run", expectedCanvas: "TrainingLoop 的 losses 輸出接到 Visualize，執行後可以在結果面板看到損失曲線。", expectedMetrics: [{ name: "train_loss", max: 2 }], terms: [{ zh: "損失曲線", en: "loss curve", gloss: "把每一步的損失照時間畫出來的折線圖。" }] }], Bh = { removeRefs: ["dataloader", "optimizer"], brief: "這張起始圖故意少了兩格。畫布上其他節點都已經擺好、線也接了一部分，但資料集後面少了「分批」那一格，模型跟訓練迴圈之間少了「決定怎麼修改參數」那一格。把它們補回去、接上線，讓整張圖能跑起來。", hints: ["資料集一次給出全部六萬張，訓練迴圈要的是一批一批。中間少了誰？", "訓練迴圈的 optimizer 輸入是空的。那一格還需要知道它要改的是哪個模型，所以它自己也有一個輸入要接。"], rationales: { dataloader: "把 DataLoader 拿掉，學生才會發現「資料集」跟「一批資料」不是同一件事——這是初學者最常混在一起的兩個概念。", optimizer: "Optimizer 有一個容易被忽略的輸入：它必須連到模型本身。少了這一條，學生會以為最佳化器只跟損失有關。" } }, jh = {
  _comment: Mh,
  title: Dh,
  problemRestated: Uh,
  audience: Nh,
  estimatedMinutes: Hh,
  prerequisites: Rh,
  goals: Ch,
  steps: qh,
  exercise: Bh
};
function Yh(o) {
  const T = [], S = $h(o), s = /* @__PURE__ */ new Map();
  for (const [D, g] of o.groups.entries())
    for (const p of g.refs) {
      const R = s.get(p);
      R ? R.push(D) : s.set(p, [D]);
    }
  const z = [...s].filter(([, D]) => D.length > 1);
  for (const [D, g] of z) {
    const p = [...new Set(g)];
    T.push({
      code: "partition",
      message: p.length > 1 ? `Steps ${p.join(" and ")} both introduce '${D}'; exactly one step may.` : `Step ${p[0]} introduces '${D}' more than once.`,
      steps: p,
      refs: [D]
    });
  }
  const U = new Set(S);
  for (const [D, g] of s) {
    if (U.has(D)) continue;
    const p = [...new Set(g)];
    T.push({
      code: "partition",
      message: `Step ${p.join(" and ")} introduces '${D}', which is not a node in the graph.`,
      steps: p,
      refs: [D]
    });
  }
  const N = S.filter((D) => !s.has(D));
  return N.length > 0 && T.push({
    code: "partition",
    message: `No step introduces ${Hr(N)}, so the lesson never builds ${N.length === 1 ? "it" : "them"}.`,
    steps: [],
    refs: N
  }), T;
}
function xh(o) {
  const T = [], S = new Map(o.canonicalOrder.map((s, z) => [s, z]));
  for (const [s, z] of o.groups.entries()) {
    const U = z.refs.map((g) => S.get(g)).filter((g) => g !== void 0);
    if (U.length === 0) continue;
    const N = new Set(U), D = [];
    for (let g = Math.min(...U); g <= Math.max(...U); g += 1) {
      if (N.has(g)) continue;
      const p = o.canonicalOrder[g];
      p !== void 0 && D.push(p);
    }
    D.length !== 0 && T.push({
      code: "contiguity",
      message: `Step ${s} is not one run of the build order: it reaches past ${Hr(D)}, which ${D.length === 1 ? "it does" : "they do"} not introduce.`,
      steps: [s],
      refs: D
    });
  }
  return T;
}
function Gh(o) {
  const T = [], S = o.graph.edges.filter((N) => !Xh(N)), s = Qh(o), z = /* @__PURE__ */ new Set(), U = /* @__PURE__ */ new Set();
  for (const [N, D] of o.groups.entries()) {
    for (const g of D.refs) z.add(g);
    for (const g of S) {
      const p = o.byNodeId[g.target];
      if (p === void 0 || !z.has(p)) continue;
      const R = o.byNodeId[g.source];
      if (R !== void 0 && z.has(R) || U.has(g.id)) continue;
      U.add(g.id);
      const H = R ?? g.source, Y = R === void 0 ? void 0 : s.get(R);
      T.push({
        code: "prefix-closure",
        message: Y === void 0 ? `Step ${N} introduces '${p}', but its input '${H}' is in no step at all.` : `Step ${N} introduces '${p}' before '${H}', which feeds it in step ${Y}.`,
        steps: [N],
        refs: [H, p]
      });
    }
  }
  return T;
}
function Xh(o) {
  return o.sourceHandle === "trigger";
}
function Qh(o) {
  const T = /* @__PURE__ */ new Map();
  for (const [S, s] of o.groups.entries())
    for (const z of s.refs)
      T.has(z) || T.set(z, S);
  return T;
}
const Nr = 3;
function Zh(o) {
  var U;
  const T = o.groups.map((N) => N.refs.length), S = Lh(T);
  if (S <= 0) return [];
  const s = Nr * S, z = [];
  for (const [N, D] of T.entries())
    D <= s || z.push({
      code: "balance",
      message: `Step ${N} introduces ${D} nodes, more than ${Nr}x the median step of ${S}; split it.`,
      steps: [N],
      refs: [...((U = o.groups[N]) == null ? void 0 : U.refs) ?? []]
    });
  return z;
}
function Lh(o) {
  if (o.length === 0) return 0;
  const T = [...o].sort((s, z) => s - z), S = Math.floor(T.length / 2);
  return T.length % 2 === 1 ? T[S] ?? 0 : ((T[S - 1] ?? 0) + (T[S] ?? 0)) / 2;
}
function Vh(o, T) {
  const S = [], s = /* @__PURE__ */ new Map(), z = /* @__PURE__ */ new Set();
  for (const D of T.graph.nodes) {
    const g = T.byNodeId[D.id];
    g !== void 0 && s.set(g, D.type), z.add(D.type), z.add(rf(D.type));
  }
  const U = [...z].sort((D, g) => g.length - D.length || D.localeCompare(g)), N = /* @__PURE__ */ new Set();
  for (const [D, g] of o.entries()) {
    for (const R of g.refs) {
      const H = s.get(R);
      H !== void 0 && (N.add(H), N.add(rf(H)));
    }
    let p = Kh(g.body);
    for (const R of U) {
      if (N.has(R)) continue;
      const H = new RegExp(
        String.raw`(?<![\w-])` + Jh(R) + String.raw`(?![\w-])`,
        "g"
      );
      if (!H.test(p)) continue;
      p = p.replace(H, (B) => " ".repeat(B.length));
      const Y = [];
      for (const [B, j] of s)
        N.has(j) || (j === R || rf(j) === R) && Y.push(B);
      S.push({
        code: "prose-grounding",
        message: `Step ${D} names '${R}', which no step up to here puts on the canvas.`,
        steps: [D],
        refs: Y
      });
    }
  }
  return S;
}
function rf(o) {
  const T = o.lastIndexOf(":");
  return T >= 0 ? o.slice(T + 1) : o;
}
function Kh(o) {
  const T = (S) => S.replace(/[^\n]/g, " ");
  return o.replace(/^[ \t]*(```|~~~)[\s\S]*?^[ \t]*\1[ \t]*$/gm, T).replace(/(`+)[\s\S]*?\1/g, T);
}
function Jh(o) {
  return o.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function wh(o, T) {
  return [
    ...Yh(o),
    ...xh(o),
    ...Gh(o),
    ...Zh(o),
    ...Vh(T, o)
  ];
}
function $h(o) {
  const T = [];
  for (const S of o.graph.nodes) {
    const s = o.byNodeId[S.id];
    s !== void 0 && T.push(s);
  }
  return T;
}
function Hr(o) {
  return o.map((T) => `'${T}'`).join(", ");
}
const kh = "trigger", Wh = "__trigger";
function Fh(o) {
  const { graph: T, byRef: S, groups: s } = o, z = new Map(T.nodes.map((B) => [B.id, B])), U = [], N = /* @__PURE__ */ new Set(), D = (B) => {
    const j = S[B], V = j === void 0 ? void 0 : z.get(j);
    return V || (N.has(B) || (N.add(B), U.push(
      j === void 0 ? `ref '${B}' is not one of the graph's refs; they are: ${Object.keys(S).join(", ") || "(none)"}` : `ref '${B}' points at node id '${j}', which is not in the proven graph`
    )), null);
  }, g = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Map();
  s.forEach((B, j) => {
    for (const V of B.refs) {
      const k = D(V);
      k && (g.set(k.id, j), p.set(k.id, V), R.set(k.id, [...R.get(k.id) ?? [], { ref: V, group: j }]));
    }
  });
  for (const B of T.nodes) {
    const j = R.get(B.id) ?? [];
    if (j.length === 0)
      U.push(
        `node '${B.id}' (${B.type}) is in the proven graph but no group introduces it`
      );
    else if (j.length > 1) {
      const V = j.map((k) => `'${k.ref}' in group ${k.group + 1}`).join(", ");
      U.push(
        `node '${B.id}' (${B.type}) is introduced by more than one group: ${V}`
      );
    }
  }
  for (const B of T.edges)
    for (const j of [B.source, B.target])
      z.has(j) || U.push(
        `edge '${B.id}' reaches node '${j}', which is not in the proven graph`
      );
  if (s.forEach((B, j) => {
    for (const V of B.setParams ?? []) {
      const k = D(V.ref);
      if (!k) continue;
      const ft = g.get(k.id);
      if (ft !== void 0 && ft > j) {
        const Ot = V.keys.map((bt) => `'${bt}'`).join(", ");
        U.push(
          `group ${j + 1} reveals ${Ot} of ref '${V.ref}', but '${V.ref}' is not introduced until group ${ft + 1}`
        );
      }
      for (const Ot of V.keys)
        if (!Object.prototype.hasOwnProperty.call(k.data.params, Ot)) {
          const bt = Object.keys(k.data.params).join(", ") || "(none)";
          U.push(
            `group ${j + 1} defers parameter '${Ot}' of ref '${V.ref}' (node '${k.id}'), but that node has no such parameter; it has: ${bt}`
          );
        }
    }
  }), U.length > 0) throw new Ih(U);
  const H = /* @__PURE__ */ new Map();
  for (const B of s)
    for (const j of B.setParams ?? []) {
      const V = H.get(j.ref) ?? /* @__PURE__ */ new Set();
      for (const k of j.keys) V.add(k);
      H.set(j.ref, V);
    }
  const Y = s.map((B) => {
    const j = B.refs.map((k) => {
      const ft = z.get(S[k]), Ot = H.get(k), bt = Object.fromEntries(
        Object.entries(ft.data.params).filter(([ol]) => !(Ot != null && Ot.has(ol)))
      ), Xt = {
        op: "add_node",
        ref: k,
        node_type: ft.type,
        position: { x: ft.position.x, y: ft.position.y }
      };
      return Object.keys(bt).length > 0 && (Xt.params = bt), Xt;
    }), V = [];
    for (const k of B.setParams ?? []) {
      const ft = z.get(S[k.ref]);
      j.push({
        op: "set_params",
        node_id: k.ref,
        params: Object.fromEntries(k.keys.map((Ot) => [Ot, ft.data.params[Ot]]))
      }), V.includes(k.ref) || V.push(k.ref);
    }
    return { ops: j, introduces: [...B.refs], reveals: V };
  });
  for (const B of T.edges) {
    const j = Math.max(g.get(B.source), g.get(B.target)), V = B.sourceHandle === kh;
    Y[j].ops.push({
      op: "connect",
      source: p.get(B.source),
      source_handle: B.sourceHandle,
      target: p.get(B.target),
      target_handle: V ? Wh : B.targetHandle
    });
  }
  return Y;
}
class Ih extends Error {
  constructor(S) {
    super(`cannot derive lesson steps from this grouping:
- ${S.join(`
- `)}`);
    uf(this, "problems");
    this.name = "DeriveError", this.problems = S;
  }
}
function Ph(o) {
  const S = [...o.nodes].sort((D, g) => D.position.x !== g.position.x ? D.position.x - g.position.x : D.position.y !== g.position.y ? D.position.y - g.position.y : D.id < g.id ? -1 : D.id > g.id ? 1 : 0).map((D) => D.id), s = new Set(S), z = o.edges.filter((D) => s.has(D.source) && s.has(D.target)), U = new Map(S.map((D, g) => [D, g]));
  return z.every((D) => U.get(D.source) < U.get(D.target)) ? { order: S, usedFallback: !1 } : tm(S, z);
}
function tm(o, T) {
  const S = new Map(o.map((g) => [g, 0])), s = new Map(o.map((g) => [g, []])), z = /* @__PURE__ */ new Set();
  for (const g of T) {
    const p = `${g.source}\0${g.target}`;
    z.has(p) || (z.add(p), s.get(g.source).push(g.target), S.set(g.target, S.get(g.target) + 1));
  }
  const U = o.filter((g) => S.get(g) === 0), N = [];
  for (; U.length > 0; ) {
    const g = U.shift();
    N.push(g);
    for (const p of s.get(g)) {
      const R = S.get(p) - 1;
      if (S.set(p, R), R === 0) {
        const H = U.findIndex((Y) => o.indexOf(Y) > o.indexOf(p));
        H === -1 ? U.push(p) : U.splice(H, 0, p);
      }
    }
  }
  if (N.length === o.length) return { order: N, usedFallback: !0 };
  const D = o.filter((g) => !N.includes(g));
  return { order: [...N, ...D], usedFallback: !0, cycle: D };
}
function lm(o) {
  const S = o.slice(o.lastIndexOf(":") + 1).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  return S ? /^[a-z]/.test(S) ? S : `n_${S}` : "node";
}
function em(o) {
  const T = /* @__PURE__ */ Object.create(null), S = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ new Set(), z = /* @__PURE__ */ new Map();
  for (const U of o.nodes) {
    const N = lm(U.type);
    let D = z.get(N) ?? 1, g = N;
    for (; s.has(g); )
      D += 1, g = `${N}_${D}`;
    z.set(N, D), s.add(g), T[U.id] = g, S[g] = U.id;
  }
  return { byNodeId: T, byRef: S };
}
function am(o, T) {
  const S = /* @__PURE__ */ new Set();
  for (const z of o)
    z.op === "add_node" && z.ref && S.add(z.ref);
  const s = (z, U, N) => {
    if (S.has(z)) return z;
    const D = T.get(z);
    if (D !== void 0) return D;
    throw new Error(
      `op ${U} (${N}) names '${z}', which no batch has bound to a real node id; refusing the batch rather than half-applying it`
    );
  };
  return o.map((z, U) => {
    switch (z.op) {
      case "connect":
        return {
          ...z,
          source: s(z.source, U, z.op),
          target: s(z.target, U, z.op)
        };
      case "set_params":
      case "remove_node":
        return { ...z, node_id: s(z.node_id, U, z.op) };
      case "remove_edge":
        return {
          ...z,
          source: s(z.source, U, z.op),
          target: s(z.target, U, z.op)
        };
      // add_node NAMES a ref rather than referring to one, and clear_graph and
      // auto_layout say nothing about individual nodes at all; they still get
      // copied so a caller can never reach the input array through the output.
      case "add_node":
      case "clear_graph":
      case "auto_layout":
        return { ...z };
    }
  });
}
function um(o, T, S) {
  const s = new Map(T.results.map((z) => [z.index, z]));
  o.forEach((z, U) => {
    if (z.op !== "add_node" || !z.ref) return;
    const N = s.get(U);
    if (N && !N.ok) return;
    const D = T.refs[z.ref] ?? (N == null ? void 0 : N.node_id);
    D !== void 0 && S.set(z.ref, D);
  });
}
const nm = {
  // CPU and a fixed seed by default: a lesson has to produce the same numbers
  // on the teacher's laptop and in the student's classroom, and a milestone
  // that quietly picked up a GPU would not.
  runOptions: { device: "cpu", seed: 7, deterministic: !0 },
  runTimeoutMs: 3e5
};
function im(o, T = {}) {
  const { runOptions: S, runTimeoutMs: s } = { ...nm, ...T }, z = em(o.graph), U = Ph(o.graph), N = o.draft.steps.map((Y) => ({ refs: Y.refs })), D = {
    graph: o.graph,
    byRef: z.byRef,
    byNodeId: z.byNodeId,
    canonicalOrder: U.order.map((Y) => z.byNodeId[Y]),
    groups: N
  }, g = wh(
    D,
    o.draft.steps.map((Y) => ({ body: Y.body, refs: Y.refs }))
  );
  if (g.length > 0) return { steps: [], issues: g, refs: z, order: U };
  const p = o.draft.steps.map(
    (Y) => Y.setParams ? { refs: Y.refs, setParams: Y.setParams } : { refs: Y.refs }
  ), R = Fh({ graph: o.graph, byRef: z.byRef, groups: p });
  return { steps: o.draft.steps.map((Y, B) => {
    const j = R[B];
    return {
      id: Y.id,
      // One-based, so a step number in a report is the number a reader counts.
      index: B + 1,
      title: Y.title,
      summary: Y.summary,
      body: Y.body,
      ops: j.ops,
      introduces: j.introduces,
      reveals: j.reveals,
      checkpoint: cm(Y.checkpoint, Y.mayFailBecause, S, s),
      expected: Y.expectedMetrics ? { canvas: Y.expectedCanvas, metrics: Y.expectedMetrics } : { canvas: Y.expectedCanvas }
    };
  }), issues: [], refs: z, order: U };
}
function cm(o, T, S, s) {
  switch (o) {
    case "run":
      return { kind: "run", options: S, timeoutMs: s };
    case "may-fail":
      return {
        kind: "may-fail",
        because: T ?? "the graph is deliberately incomplete at this point"
      };
    case "skip":
      return { kind: "skip" };
    default:
      return { kind: "validate" };
  }
}
function fm(o) {
  const T = (s) => String(s).padStart(2, "0");
  return `__selflearn_backup_${`${o.getUTCFullYear()}-${T(o.getUTCMonth() + 1)}-${T(o.getUTCDate())}_${T(o.getUTCHours())}${T(o.getUTCMinutes())}-${T(o.getUTCSeconds())}`}`;
}
async function sm(o, T, S) {
  const s = fm(S);
  try {
    const z = await o.http.fetch("/api/graph/save", {
      method: "POST",
      headers: { "content-type": "application/json" },
      // A copy, so the user's own graph object keeps the name they gave it.
      body: JSON.stringify({ ...T, name: s })
    });
    return z.ok ? { ok: !0, name: s } : { ok: !1, error: `save returned HTTP ${z.status}` };
  } catch (z) {
    return { ok: !1, error: z instanceof Error ? z.message : String(z) };
  }
}
class Rr extends Error {
  constructor(S) {
    super(
      `Refusing to edit the canvas: the block ${S.join(" > ")} is open, and edits would land inside it. Step out to the graph first.`
    );
    uf(this, "path");
    this.name = "BlockOpenError", this.path = S;
  }
}
function om(o) {
  const T = () => {
    const S = o.graph.getView();
    return { atTopLevel: S.atTopLevel, path: S.path.map((s) => s.name) };
  };
  return {
    snapshot: () => o.graph.getGraph(),
    definitions: () => o.graph.getNodeDefinitions(),
    location: T,
    apply(S) {
      const s = T();
      if (!s.atTopLevel) throw new Rr(s.path);
      return o.graph.applyOperations(S);
    }
  };
}
function dm(o) {
  return {
    async validate(T) {
      let S;
      try {
        S = await o.http.fetch("/api/graph/validate", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(T)
        });
      } catch (U) {
        return { valid: !1, errors: [`validate request failed: ${rm(U)}`] };
      }
      if (!S.ok)
        return {
          valid: !1,
          errors: [`validate returned HTTP ${S.status}: ${await ym(S)}`]
        };
      let s;
      try {
        s = await S.json();
      } catch {
        return { valid: !1, errors: ["validate returned a body that is not JSON"] };
      }
      const z = s;
      return {
        valid: z.valid === !0,
        errors: Array.isArray(z.errors) ? z.errors.map(String) : []
      };
    }
  };
}
function rm(o) {
  return o instanceof Error ? o.message : String(o);
}
async function ym(o) {
  try {
    return (await o.text()).slice(0, 200);
  } catch {
    return "(no body)";
  }
}
async function hm(o, T) {
  const { graph: S, validate: s, onProgress: z, signal: U } = T, N = [], D = /* @__PURE__ */ new Map();
  z == null || z({ phase: "clearing" }), S.apply([{ op: "clear_graph" }]);
  for (const g of o) {
    if (U != null && U.aborted) break;
    z == null || z({ phase: "applying", stepId: g.id, stepIndex: g.index });
    const p = am(g.ops, D), R = S.apply(p);
    um(p, R, D);
    const H = R.results.filter((B) => !B.ok).map((B) => ({ index: B.index, op: p[B.index], error: B.error ?? "refused" })), Y = {
      attemptedAt: (/* @__PURE__ */ new Date()).toISOString(),
      applied: { ok: R.results.length - H.length, failed: H },
      outcome: "ok"
    };
    if (H.length > 0) {
      Y.outcome = "hard-fail", N.push(Y), z == null || z({ phase: "done", stepId: g.id, stepIndex: g.index });
      break;
    }
    if (g.checkpoint.kind !== "skip") {
      z == null || z({ phase: "checking", stepId: g.id, stepIndex: g.index });
      const B = await s.validate(S.snapshot());
      if (Y.validate = B, !B.valid && g.checkpoint.kind !== "may-fail") {
        Y.outcome = "hard-fail", N.push(Y), z == null || z({ phase: "done", stepId: g.id, stepIndex: g.index });
        break;
      }
    }
    N.push(Y), z == null || z({ phase: "done", stepId: g.id, stepIndex: g.index });
  }
  return N;
}
const mm = Oh, vm = jh;
function gm({ api: o, t: T }) {
  const [S, s] = Pt.useState(!1), [z, U] = Pt.useState({}), [N, D] = Pt.useState(null), g = Pt.useMemo(
    () => im({ graph: mm, draft: vm }),
    []
  );
  async function p() {
    s(!0), D(null), U({});
    try {
      const R = om(o);
      if (!R.location().atTopLevel) {
        o.ui.toast(T("replay.blocked"), "warning");
        return;
      }
      if (g.issues.length > 0) {
        o.ui.toast(T("replay.compileFailed", { first: g.issues[0].message }), "error");
        return;
      }
      const H = R.snapshot();
      if (H.nodes.length > 0 || H.edges.length > 0) {
        const j = await sm(o, H, /* @__PURE__ */ new Date());
        if (!j.ok) {
          o.ui.toast(T("replay.backupFailed", { error: j.error }), "error");
          return;
        }
        o.ui.toast(T("replay.backedUp", { name: j.name }), "info");
      }
      const Y = g.steps.map((j) => ({
        id: j.id,
        index: j.index,
        ops: j.ops,
        checkpoint: j.checkpoint
      })), B = await hm(Y, {
        graph: R,
        validate: dm(o),
        onProgress: (j) => {
          if (j.phase === "clearing" || !j.stepId) return;
          const V = j.stepId, k = j.phase === "done" ? "ok" : j.phase === "checking" ? "checking" : "applying";
          U((ft) => ({ ...ft, [V]: ft[V] === "failed" ? "failed" : k }));
        }
      });
      B.forEach((j, V) => {
        if (j.outcome === "hard-fail") {
          const k = g.steps[V].id;
          U((ft) => ({ ...ft, [k]: "failed" }));
        }
      }), D(T("replay.finished", {
        ok: B.filter((j) => j.outcome === "ok").length,
        total: g.steps.length
      }));
    } catch (R) {
      R instanceof Rr ? o.ui.toast(T("replay.blocked"), "warning") : o.ui.toast(String(R instanceof Error ? R.message : R), "error");
    } finally {
      s(!1);
    }
  }
  return /* @__PURE__ */ it.jsxs("section", { className: "sl-replay", children: [
    /* @__PURE__ */ it.jsx("button", { className: "sl-primary", onClick: p, disabled: S, children: T(S ? "replay.running" : "replay.run") }),
    /* @__PURE__ */ it.jsx("p", { className: "sl-subtitle", children: T("replay.subtitle") }),
    /* @__PURE__ */ it.jsx("ol", { className: "sl-steps", children: g.steps.map((R) => /* @__PURE__ */ it.jsx(pm, { step: R, state: z[R.id] ?? "pending", t: T }, R.id)) }),
    N && /* @__PURE__ */ it.jsx("p", { className: "sl-note", "data-tone": "ok", children: N })
  ] });
}
function pm({ step: o, state: T, t: S }) {
  const s = o.checkpoint.kind === "run" ? S("step.milestone") : o.checkpoint.kind === "may-fail" ? S("step.mayFail") : null;
  return /* @__PURE__ */ it.jsxs("li", { className: "sl-step", "data-state": T, children: [
    /* @__PURE__ */ it.jsx("span", { className: "sl-step-index", children: o.index }),
    /* @__PURE__ */ it.jsxs("span", { className: "sl-step-title", children: [
      o.title,
      s && /* @__PURE__ */ it.jsx("em", { className: "sl-step-badge", children: s })
    ] }),
    /* @__PURE__ */ it.jsx("span", { className: "sl-step-state", children: S(`step.${T}`) })
  ] });
}
function Sm({ api: o, onClose: T }) {
  const S = Pt.useMemo(() => mf(hf()), []), [s, z] = Pt.useState(0);
  Pt.useEffect(() => o.graph.onGraphChanged(() => z((H) => H + 1)), [o]);
  const U = Pt.useMemo(() => o.graph.getGraph(), [o, s]), N = Pt.useMemo(() => o.graph.getView(), [o, s]), D = Pt.useMemo(() => o.graph.getNodeDefinitions().length, [o, s]), g = U.nodes.length, p = U.edges.length, R = g === 0 && p === 0;
  return /* @__PURE__ */ it.jsxs("div", { className: "sl-root", children: [
    /* @__PURE__ */ it.jsxs("div", { className: "sl-header", children: [
      /* @__PURE__ */ it.jsxs("div", { children: [
        /* @__PURE__ */ it.jsx("h2", { className: "sl-title", children: S("panel.title") }),
        /* @__PURE__ */ it.jsx("p", { className: "sl-subtitle", children: S("panel.subtitle") })
      ] }),
      /* @__PURE__ */ it.jsx("button", { className: "sl-close", onClick: T, "aria-label": "close", title: "close", children: "✕" })
    ] }),
    /* @__PURE__ */ it.jsxs("dl", { className: "sl-facts", children: [
      /* @__PURE__ */ it.jsx("dt", { children: S("status.apiVersion") }),
      /* @__PURE__ */ it.jsx("dd", { children: o.apiVersion }),
      /* @__PURE__ */ it.jsx("dt", { children: S("status.nodeTypes") }),
      /* @__PURE__ */ it.jsx("dd", { children: D }),
      /* @__PURE__ */ it.jsx("dt", { children: S("status.graph") }),
      /* @__PURE__ */ it.jsx("dd", { children: S("status.graphCount", { nodes: g, edges: p }) }),
      /* @__PURE__ */ it.jsx("dt", { children: S("status.location") }),
      /* @__PURE__ */ it.jsx("dd", { children: N.atTopLevel ? S("status.atTopLevel") : S("status.insideBlock", { path: N.path.map((H) => H.name).join(" > ") }) })
    ] }),
    /* @__PURE__ */ it.jsx("p", { className: "sl-note", "data-tone": R ? "ok" : "warn", children: S(R ? "canvas.empty" : "canvas.busyWarning") }),
    /* @__PURE__ */ it.jsx(gm, { api: o, t: S })
  ] });
}
function bm({ api: o, host: T }) {
  const [S, s] = Pt.useState(!0);
  return Pt.useEffect(() => {
    T.style.display = S ? "" : "none";
  }, [T, S]), Pt.useEffect(() => o.ui.addToolbarButton({
    id: vh,
    icon: "◈",
    tooltip: mf(hf())("toolbar.tooltip"),
    onClick: () => s((U) => !U)
  }), [o]), S ? /* @__PURE__ */ it.jsx(Sm, { api: o, onClose: () => s(!1) }) : null;
}
const Tm = (o) => {
  const T = mf(hf());
  if (o.apiVersion < Dr || typeof o.graph.getView != "function") {
    o.ui.toast(
      T("gate.tooOld", { required: Dr, actual: o.apiVersion }),
      "error"
    );
    return;
  }
  const S = o.ui.addFloatingWidget({ id: "main" });
  S.setAttribute("aria-label", T("panel.title")), mh.createRoot(S).render(
    /* @__PURE__ */ it.jsx(Pt.StrictMode, { children: /* @__PURE__ */ it.jsx(bm, { api: o, host: S }) })
  );
};
export {
  Tm as default
};
