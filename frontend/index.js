(function(){"use strict";try{if(typeof document<"u"){var e=document.createElement("style");e.appendChild(document.createTextNode('.sl-root{--sl-gap: 12px;display:flex;flex-direction:column;gap:var(--sl-gap);padding:14px;font-family:var(--font-sans, system-ui, sans-serif);font-size:13px;line-height:1.6;color:var(--text-primary, #e6e6e6);background:var(--surface-panel, #1e1e22);border:1px solid var(--border-base, #3a3a40);border-radius:10px;width:340px;max-height:70vh;overflow-y:auto;box-shadow:0 8px 28px #00000059}.sl-header{display:flex;align-items:baseline;justify-content:space-between;gap:8px}.sl-title{font-size:14px;font-weight:600;margin:0}.sl-subtitle{margin:0;font-size:12px;color:var(--text-secondary, #a0a0a8)}.sl-close{background:none;border:none;cursor:pointer;padding:2px 6px;color:var(--text-secondary, #a0a0a8);font-size:15px;line-height:1;border-radius:4px}.sl-close:hover{background:var(--surface-hover, #2a2a30);color:var(--text-primary, #e6e6e6)}.sl-facts{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;margin:0}.sl-facts dt{color:var(--text-secondary, #a0a0a8);white-space:nowrap}.sl-facts dd{margin:0;font-variant-numeric:tabular-nums}.sl-note{margin:0;padding:8px 10px;border-radius:6px;font-size:12px;border-left:3px solid var(--border-base, #3a3a40);background:var(--surface-sunken, #17171a)}.sl-note[data-tone=warn]{border-left-color:var(--status-warning, #d8a13a)}.sl-note[data-tone=ok]{border-left-color:var(--status-success, #4a9d5f)}.sl-replay{display:flex;flex-direction:column;gap:8px}.sl-primary{padding:7px 12px;border-radius:6px;cursor:pointer;font-size:13px;font-weight:600;font-family:inherit;color:var(--text-on-accent, #0d0d0f);background:var(--accent-primary, #4ea8de);border:1px solid var(--accent-primary, #4ea8de)}.sl-primary:hover:not(:disabled){filter:brightness(1.08)}.sl-primary:disabled{opacity:.55;cursor:progress}.sl-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}.sl-step{display:grid;grid-template-columns:20px 1fr auto;align-items:baseline;gap:8px;padding:5px 8px;border-radius:5px;font-size:12px;background:var(--surface-sunken, #17171a);border-left:3px solid transparent}.sl-step[data-state=applying],.sl-step[data-state=checking]{border-left-color:var(--accent-primary, #4ea8de)}.sl-step[data-state=ok]{border-left-color:var(--status-success, #4a9d5f)}.sl-step[data-state=failed]{border-left-color:var(--status-error, #d05353)}.sl-step-index{color:var(--text-secondary, #a0a0a8);font-variant-numeric:tabular-nums}.sl-step-title{min-width:0}.sl-step-badge{margin-left:6px;padding:1px 5px;border-radius:3px;font-style:normal;font-size:10.5px;color:var(--text-secondary, #a0a0a8);border:1px solid var(--border-base, #3a3a40)}.sl-step-state{color:var(--text-secondary, #a0a0a8);white-space:nowrap}.sl-step[data-state=ok] .sl-step-state{color:var(--status-success, #4a9d5f)}.sl-step[data-state=failed] .sl-step-state{color:var(--status-error, #d05353)}.sl-shot{color:var(--accent-primary, #4ea8de);text-decoration:none}.sl-shot:hover{text-decoration:underline}.sl-settings,.sl-compose{display:flex;flex-direction:column;gap:8px}.sl-field{display:flex;flex-direction:column;gap:3px;font-size:12px}.sl-field>span{color:var(--text-secondary, #a0a0a8)}.sl-field input,.sl-field select,.sl-compose textarea{font:inherit;font-size:12px;padding:5px 7px;border-radius:5px;color:var(--text-primary, #e6e6e6);background:var(--surface-sunken, #17171a);border:1px solid var(--border-base, #3a3a40)}.sl-field input:focus,.sl-field select:focus,.sl-compose textarea:focus{outline:2px solid var(--accent-primary, #4ea8de);outline-offset:-1px}.sl-compose textarea{resize:vertical;min-height:56px;line-height:1.6}.sl-warn{color:var(--status-warning, #d8a13a);font-size:11px;line-height:1.5}.sl-secondary{padding:5px 10px;border-radius:5px;cursor:pointer;font:inherit;font-size:12px;color:var(--text-primary, #e6e6e6);background:var(--surface-hover, #2a2a30);border:1px solid var(--border-base, #3a3a40)}.sl-secondary:hover:not(:disabled){border-color:var(--accent-primary, #4ea8de)}.sl-secondary:disabled{opacity:.55;cursor:progress}.sl-disclosure{border-top:1px solid var(--border-base, #3a3a40);padding-top:8px}.sl-disclosure>summary{cursor:pointer;font-size:12px;color:var(--text-secondary, #a0a0a8);list-style:none}.sl-disclosure>summary:before{content:"▸";margin-right:5px}.sl-disclosure[open]>summary:before{content:"▾"}.sl-disclosure>*:not(summary){margin-top:8px}')),document.head.appendChild(e)}}catch(a){console.error("vite-plugin-css-injected-by-js",a)}})();
var vy = Object.defineProperty;
var by = (l, i, s) => i in l ? vy(l, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : l[i] = s;
var Wn = (l, i, s) => by(l, typeof i != "symbol" ? i + "" : i, s);
function Sy(l) {
  return l && l.__esModule && Object.prototype.hasOwnProperty.call(l, "default") ? l.default : l;
}
var Rc = { exports: {} }, $l = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mh;
function Ey() {
  if (mh) return $l;
  mh = 1;
  var l = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function s(o, r, f) {
    var h = null;
    if (f !== void 0 && (h = "" + f), r.key !== void 0 && (h = "" + r.key), "key" in r) {
      f = {};
      for (var m in r)
        m !== "key" && (f[m] = r[m]);
    } else f = r;
    return r = f.ref, {
      $$typeof: l,
      type: o,
      key: h,
      ref: r !== void 0 ? r : null,
      props: f
    };
  }
  return $l.Fragment = i, $l.jsx = s, $l.jsxs = s, $l;
}
var gh;
function Ty() {
  return gh || (gh = 1, Rc.exports = Ey()), Rc.exports;
}
var X = Ty(), Uc = { exports: {} }, ne = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yh;
function _y() {
  if (yh) return ne;
  yh = 1;
  var l = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), h = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), _ = Symbol.for("react.lazy"), E = Symbol.for("react.activity"), A = Symbol.iterator;
  function U(b) {
    return b === null || typeof b != "object" ? null : (b = A && b[A] || b["@@iterator"], typeof b == "function" ? b : null);
  }
  var x = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, j = Object.assign, R = {};
  function G(b, D, L) {
    this.props = b, this.context = D, this.refs = R, this.updater = L || x;
  }
  G.prototype.isReactComponent = {}, G.prototype.setState = function(b, D) {
    if (typeof b != "object" && typeof b != "function" && b != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, b, D, "setState");
  }, G.prototype.forceUpdate = function(b) {
    this.updater.enqueueForceUpdate(this, b, "forceUpdate");
  };
  function k() {
  }
  k.prototype = G.prototype;
  function ee(b, D, L) {
    this.props = b, this.context = D, this.refs = R, this.updater = L || x;
  }
  var ie = ee.prototype = new k();
  ie.constructor = ee, j(ie, G.prototype), ie.isPureReactComponent = !0;
  var de = Array.isArray;
  function re() {
  }
  var te = { H: null, A: null, T: null, S: null }, Ue = Object.prototype.hasOwnProperty;
  function Ge(b, D, L) {
    var q = L.ref;
    return {
      $$typeof: l,
      type: b,
      key: D,
      ref: q !== void 0 ? q : null,
      props: L
    };
  }
  function xe(b, D) {
    return Ge(b.type, D, b.props);
  }
  function Ve(b) {
    return typeof b == "object" && b !== null && b.$$typeof === l;
  }
  function ge(b) {
    var D = { "=": "=0", ":": "=2" };
    return "$" + b.replace(/[=:]/g, function(L) {
      return D[L];
    });
  }
  var Ce = /\/+/g;
  function Ye(b, D) {
    return typeof b == "object" && b !== null && b.key != null ? ge("" + b.key) : D.toString(36);
  }
  function He(b) {
    switch (b.status) {
      case "fulfilled":
        return b.value;
      case "rejected":
        throw b.reason;
      default:
        switch (typeof b.status == "string" ? b.then(re, re) : (b.status = "pending", b.then(
          function(D) {
            b.status === "pending" && (b.status = "fulfilled", b.value = D);
          },
          function(D) {
            b.status === "pending" && (b.status = "rejected", b.reason = D);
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
  function N(b, D, L, q, Y) {
    var P = typeof b;
    (P === "undefined" || P === "boolean") && (b = null);
    var J = !1;
    if (b === null) J = !0;
    else
      switch (P) {
        case "bigint":
        case "string":
        case "number":
          J = !0;
          break;
        case "object":
          switch (b.$$typeof) {
            case l:
            case i:
              J = !0;
              break;
            case _:
              return J = b._init, N(
                J(b._payload),
                D,
                L,
                q,
                Y
              );
          }
      }
    if (J)
      return Y = Y(b), J = q === "" ? "." + Ye(b, 0) : q, de(Y) ? (L = "", J != null && (L = J.replace(Ce, "$&/") + "/"), N(Y, D, L, "", function(Ya) {
        return Ya;
      })) : Y != null && (Ve(Y) && (Y = xe(
        Y,
        L + (Y.key == null || b && b.key === Y.key ? "" : ("" + Y.key).replace(
          Ce,
          "$&/"
        ) + "/") + J
      )), D.push(Y)), 1;
    J = 0;
    var Ze = q === "" ? "." : q + ":";
    if (de(b))
      for (var De = 0; De < b.length; De++)
        q = b[De], P = Ze + Ye(q, De), J += N(
          q,
          D,
          L,
          P,
          Y
        );
    else if (De = U(b), typeof De == "function")
      for (b = De.call(b), De = 0; !(q = b.next()).done; )
        q = q.value, P = Ze + Ye(q, De++), J += N(
          q,
          D,
          L,
          P,
          Y
        );
    else if (P === "object") {
      if (typeof b.then == "function")
        return N(
          He(b),
          D,
          L,
          q,
          Y
        );
      throw D = String(b), Error(
        "Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(b).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return J;
  }
  function B(b, D, L) {
    if (b == null) return b;
    var q = [], Y = 0;
    return N(b, q, "", "", function(P) {
      return D.call(L, P, Y++);
    }), q;
  }
  function I(b) {
    if (b._status === -1) {
      var D = b._result;
      D = D(), D.then(
        function(L) {
          (b._status === 0 || b._status === -1) && (b._status = 1, b._result = L);
        },
        function(L) {
          (b._status === 0 || b._status === -1) && (b._status = 2, b._result = L);
        }
      ), b._status === -1 && (b._status = 0, b._result = D);
    }
    if (b._status === 1) return b._result.default;
    throw b._result;
  }
  var F = typeof reportError == "function" ? reportError : function(b) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var D = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof b == "object" && b !== null && typeof b.message == "string" ? String(b.message) : String(b),
        error: b
      });
      if (!window.dispatchEvent(D)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", b);
      return;
    }
    console.error(b);
  }, Z = {
    map: B,
    forEach: function(b, D, L) {
      B(
        b,
        function() {
          D.apply(this, arguments);
        },
        L
      );
    },
    count: function(b) {
      var D = 0;
      return B(b, function() {
        D++;
      }), D;
    },
    toArray: function(b) {
      return B(b, function(D) {
        return D;
      }) || [];
    },
    only: function(b) {
      if (!Ve(b))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return b;
    }
  };
  return ne.Activity = E, ne.Children = Z, ne.Component = G, ne.Fragment = s, ne.Profiler = r, ne.PureComponent = ee, ne.StrictMode = o, ne.Suspense = g, ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = te, ne.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(b) {
      return te.H.useMemoCache(b);
    }
  }, ne.cache = function(b) {
    return function() {
      return b.apply(null, arguments);
    };
  }, ne.cacheSignal = function() {
    return null;
  }, ne.cloneElement = function(b, D, L) {
    if (b == null)
      throw Error(
        "The argument must be a React element, but you passed " + b + "."
      );
    var q = j({}, b.props), Y = b.key;
    if (D != null)
      for (P in D.key !== void 0 && (Y = "" + D.key), D)
        !Ue.call(D, P) || P === "key" || P === "__self" || P === "__source" || P === "ref" && D.ref === void 0 || (q[P] = D[P]);
    var P = arguments.length - 2;
    if (P === 1) q.children = L;
    else if (1 < P) {
      for (var J = Array(P), Ze = 0; Ze < P; Ze++)
        J[Ze] = arguments[Ze + 2];
      q.children = J;
    }
    return Ge(b.type, Y, q);
  }, ne.createContext = function(b) {
    return b = {
      $$typeof: h,
      _currentValue: b,
      _currentValue2: b,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, b.Provider = b, b.Consumer = {
      $$typeof: f,
      _context: b
    }, b;
  }, ne.createElement = function(b, D, L) {
    var q, Y = {}, P = null;
    if (D != null)
      for (q in D.key !== void 0 && (P = "" + D.key), D)
        Ue.call(D, q) && q !== "key" && q !== "__self" && q !== "__source" && (Y[q] = D[q]);
    var J = arguments.length - 2;
    if (J === 1) Y.children = L;
    else if (1 < J) {
      for (var Ze = Array(J), De = 0; De < J; De++)
        Ze[De] = arguments[De + 2];
      Y.children = Ze;
    }
    if (b && b.defaultProps)
      for (q in J = b.defaultProps, J)
        Y[q] === void 0 && (Y[q] = J[q]);
    return Ge(b, P, Y);
  }, ne.createRef = function() {
    return { current: null };
  }, ne.forwardRef = function(b) {
    return { $$typeof: m, render: b };
  }, ne.isValidElement = Ve, ne.lazy = function(b) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: b },
      _init: I
    };
  }, ne.memo = function(b, D) {
    return {
      $$typeof: y,
      type: b,
      compare: D === void 0 ? null : D
    };
  }, ne.startTransition = function(b) {
    var D = te.T, L = {};
    te.T = L;
    try {
      var q = b(), Y = te.S;
      Y !== null && Y(L, q), typeof q == "object" && q !== null && typeof q.then == "function" && q.then(re, F);
    } catch (P) {
      F(P);
    } finally {
      D !== null && L.types !== null && (D.types = L.types), te.T = D;
    }
  }, ne.unstable_useCacheRefresh = function() {
    return te.H.useCacheRefresh();
  }, ne.use = function(b) {
    return te.H.use(b);
  }, ne.useActionState = function(b, D, L) {
    return te.H.useActionState(b, D, L);
  }, ne.useCallback = function(b, D) {
    return te.H.useCallback(b, D);
  }, ne.useContext = function(b) {
    return te.H.useContext(b);
  }, ne.useDebugValue = function() {
  }, ne.useDeferredValue = function(b, D) {
    return te.H.useDeferredValue(b, D);
  }, ne.useEffect = function(b, D) {
    return te.H.useEffect(b, D);
  }, ne.useEffectEvent = function(b) {
    return te.H.useEffectEvent(b);
  }, ne.useId = function() {
    return te.H.useId();
  }, ne.useImperativeHandle = function(b, D, L) {
    return te.H.useImperativeHandle(b, D, L);
  }, ne.useInsertionEffect = function(b, D) {
    return te.H.useInsertionEffect(b, D);
  }, ne.useLayoutEffect = function(b, D) {
    return te.H.useLayoutEffect(b, D);
  }, ne.useMemo = function(b, D) {
    return te.H.useMemo(b, D);
  }, ne.useOptimistic = function(b, D) {
    return te.H.useOptimistic(b, D);
  }, ne.useReducer = function(b, D, L) {
    return te.H.useReducer(b, D, L);
  }, ne.useRef = function(b) {
    return te.H.useRef(b);
  }, ne.useState = function(b) {
    return te.H.useState(b);
  }, ne.useSyncExternalStore = function(b, D, L) {
    return te.H.useSyncExternalStore(
      b,
      D,
      L
    );
  }, ne.useTransition = function() {
    return te.H.useTransition();
  }, ne.version = "19.2.8", ne;
}
var vh;
function eo() {
  return vh || (vh = 1, Uc.exports = _y()), Uc.exports;
}
var Ay = eo();
const Ae = /* @__PURE__ */ Sy(Ay);
var Cc = { exports: {} }, Hl = {}, Dc = { exports: {} }, Nc = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var bh;
function wy() {
  return bh || (bh = 1, (function(l) {
    function i(N, B) {
      var I = N.length;
      N.push(B);
      e: for (; 0 < I; ) {
        var F = I - 1 >>> 1, Z = N[F];
        if (0 < r(Z, B))
          N[F] = B, N[I] = Z, I = F;
        else break e;
      }
    }
    function s(N) {
      return N.length === 0 ? null : N[0];
    }
    function o(N) {
      if (N.length === 0) return null;
      var B = N[0], I = N.pop();
      if (I !== B) {
        N[0] = I;
        e: for (var F = 0, Z = N.length, b = Z >>> 1; F < b; ) {
          var D = 2 * (F + 1) - 1, L = N[D], q = D + 1, Y = N[q];
          if (0 > r(L, I))
            q < Z && 0 > r(Y, L) ? (N[F] = Y, N[q] = I, F = q) : (N[F] = L, N[D] = I, F = D);
          else if (q < Z && 0 > r(Y, I))
            N[F] = Y, N[q] = I, F = q;
          else break e;
        }
      }
      return B;
    }
    function r(N, B) {
      var I = N.sortIndex - B.sortIndex;
      return I !== 0 ? I : N.id - B.id;
    }
    if (l.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      l.unstable_now = function() {
        return f.now();
      };
    } else {
      var h = Date, m = h.now();
      l.unstable_now = function() {
        return h.now() - m;
      };
    }
    var g = [], y = [], _ = 1, E = null, A = 3, U = !1, x = !1, j = !1, R = !1, G = typeof setTimeout == "function" ? setTimeout : null, k = typeof clearTimeout == "function" ? clearTimeout : null, ee = typeof setImmediate < "u" ? setImmediate : null;
    function ie(N) {
      for (var B = s(y); B !== null; ) {
        if (B.callback === null) o(y);
        else if (B.startTime <= N)
          o(y), B.sortIndex = B.expirationTime, i(g, B);
        else break;
        B = s(y);
      }
    }
    function de(N) {
      if (j = !1, ie(N), !x)
        if (s(g) !== null)
          x = !0, re || (re = !0, ge());
        else {
          var B = s(y);
          B !== null && He(de, B.startTime - N);
        }
    }
    var re = !1, te = -1, Ue = 5, Ge = -1;
    function xe() {
      return R ? !0 : !(l.unstable_now() - Ge < Ue);
    }
    function Ve() {
      if (R = !1, re) {
        var N = l.unstable_now();
        Ge = N;
        var B = !0;
        try {
          e: {
            x = !1, j && (j = !1, k(te), te = -1), U = !0;
            var I = A;
            try {
              t: {
                for (ie(N), E = s(g); E !== null && !(E.expirationTime > N && xe()); ) {
                  var F = E.callback;
                  if (typeof F == "function") {
                    E.callback = null, A = E.priorityLevel;
                    var Z = F(
                      E.expirationTime <= N
                    );
                    if (N = l.unstable_now(), typeof Z == "function") {
                      E.callback = Z, ie(N), B = !0;
                      break t;
                    }
                    E === s(g) && o(g), ie(N);
                  } else o(g);
                  E = s(g);
                }
                if (E !== null) B = !0;
                else {
                  var b = s(y);
                  b !== null && He(
                    de,
                    b.startTime - N
                  ), B = !1;
                }
              }
              break e;
            } finally {
              E = null, A = I, U = !1;
            }
            B = void 0;
          }
        } finally {
          B ? ge() : re = !1;
        }
      }
    }
    var ge;
    if (typeof ee == "function")
      ge = function() {
        ee(Ve);
      };
    else if (typeof MessageChannel < "u") {
      var Ce = new MessageChannel(), Ye = Ce.port2;
      Ce.port1.onmessage = Ve, ge = function() {
        Ye.postMessage(null);
      };
    } else
      ge = function() {
        G(Ve, 0);
      };
    function He(N, B) {
      te = G(function() {
        N(l.unstable_now());
      }, B);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(N) {
      N.callback = null;
    }, l.unstable_forceFrameRate = function(N) {
      0 > N || 125 < N ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Ue = 0 < N ? Math.floor(1e3 / N) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return A;
    }, l.unstable_next = function(N) {
      switch (A) {
        case 1:
        case 2:
        case 3:
          var B = 3;
          break;
        default:
          B = A;
      }
      var I = A;
      A = B;
      try {
        return N();
      } finally {
        A = I;
      }
    }, l.unstable_requestPaint = function() {
      R = !0;
    }, l.unstable_runWithPriority = function(N, B) {
      switch (N) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          N = 3;
      }
      var I = A;
      A = N;
      try {
        return B();
      } finally {
        A = I;
      }
    }, l.unstable_scheduleCallback = function(N, B, I) {
      var F = l.unstable_now();
      switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? F + I : F) : I = F, N) {
        case 1:
          var Z = -1;
          break;
        case 2:
          Z = 250;
          break;
        case 5:
          Z = 1073741823;
          break;
        case 4:
          Z = 1e4;
          break;
        default:
          Z = 5e3;
      }
      return Z = I + Z, N = {
        id: _++,
        callback: B,
        priorityLevel: N,
        startTime: I,
        expirationTime: Z,
        sortIndex: -1
      }, I > F ? (N.sortIndex = I, i(y, N), s(g) === null && N === s(y) && (j ? (k(te), te = -1) : j = !0, He(de, I - F))) : (N.sortIndex = Z, i(g, N), x || U || (x = !0, re || (re = !0, ge()))), N;
    }, l.unstable_shouldYield = xe, l.unstable_wrapCallback = function(N) {
      var B = A;
      return function() {
        var I = A;
        A = B;
        try {
          return N.apply(this, arguments);
        } finally {
          A = I;
        }
      };
    };
  })(Nc)), Nc;
}
var Sh;
function zy() {
  return Sh || (Sh = 1, Dc.exports = wy()), Dc.exports;
}
var $c = { exports: {} }, et = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Eh;
function My() {
  if (Eh) return et;
  Eh = 1;
  var l = eo();
  function i(g) {
    var y = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var _ = 2; _ < arguments.length; _++)
        y += "&args[]=" + encodeURIComponent(arguments[_]);
    }
    return "Minified React error #" + g + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var o = {
    d: {
      f: s,
      r: function() {
        throw Error(i(522));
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
  function f(g, y, _) {
    var E = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: r,
      key: E == null ? null : "" + E,
      children: g,
      containerInfo: y,
      implementation: _
    };
  }
  var h = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function m(g, y) {
    if (g === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return et.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, et.createPortal = function(g, y) {
    var _ = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(i(299));
    return f(g, y, null, _);
  }, et.flushSync = function(g) {
    var y = h.T, _ = o.p;
    try {
      if (h.T = null, o.p = 2, g) return g();
    } finally {
      h.T = y, o.p = _, o.d.f();
    }
  }, et.preconnect = function(g, y) {
    typeof g == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, o.d.C(g, y));
  }, et.prefetchDNS = function(g) {
    typeof g == "string" && o.d.D(g);
  }, et.preinit = function(g, y) {
    if (typeof g == "string" && y && typeof y.as == "string") {
      var _ = y.as, E = m(_, y.crossOrigin), A = typeof y.integrity == "string" ? y.integrity : void 0, U = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      _ === "style" ? o.d.S(
        g,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: E,
          integrity: A,
          fetchPriority: U
        }
      ) : _ === "script" && o.d.X(g, {
        crossOrigin: E,
        integrity: A,
        fetchPriority: U,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, et.preinitModule = function(g, y) {
    if (typeof g == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var _ = m(
            y.as,
            y.crossOrigin
          );
          o.d.M(g, {
            crossOrigin: _,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0
          });
        }
      } else y == null && o.d.M(g);
  }, et.preload = function(g, y) {
    if (typeof g == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var _ = y.as, E = m(_, y.crossOrigin);
      o.d.L(g, _, {
        crossOrigin: E,
        integrity: typeof y.integrity == "string" ? y.integrity : void 0,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0,
        type: typeof y.type == "string" ? y.type : void 0,
        fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
        referrerPolicy: typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
        imageSrcSet: typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
        imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
        media: typeof y.media == "string" ? y.media : void 0
      });
    }
  }, et.preloadModule = function(g, y) {
    if (typeof g == "string")
      if (y) {
        var _ = m(y.as, y.crossOrigin);
        o.d.m(g, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: _,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0
        });
      } else o.d.m(g);
  }, et.requestFormReset = function(g) {
    o.d.r(g);
  }, et.unstable_batchedUpdates = function(g, y) {
    return g(y);
  }, et.useFormState = function(g, y, _) {
    return h.H.useFormState(g, y, _);
  }, et.useFormStatus = function() {
    return h.H.useHostTransitionStatus();
  }, et.version = "19.2.8", et;
}
var Th;
function xy() {
  if (Th) return $c.exports;
  Th = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), $c.exports = My(), $c.exports;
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
var _h;
function Oy() {
  if (_h) return Hl;
  _h = 1;
  var l = zy(), i = eo(), s = xy();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function h(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function m(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (f(e) !== e)
      throw Error(o(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
      var u = n.return;
      if (u === null) break;
      var c = u.alternate;
      if (c === null) {
        if (a = u.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (u.child === c.child) {
        for (c = u.child; c; ) {
          if (c === n) return g(u), e;
          if (c === a) return g(u), t;
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== a.return) n = u, a = c;
      else {
        for (var d = !1, p = u.child; p; ) {
          if (p === n) {
            d = !0, n = u, a = c;
            break;
          }
          if (p === a) {
            d = !0, a = u, n = c;
            break;
          }
          p = p.sibling;
        }
        if (!d) {
          for (p = c.child; p; ) {
            if (p === n) {
              d = !0, n = c, a = u;
              break;
            }
            if (p === a) {
              d = !0, a = c, n = u;
              break;
            }
            p = p.sibling;
          }
          if (!d) throw Error(o(189));
        }
      }
      if (n.alternate !== a) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function _(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = _(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var E = Object.assign, A = Symbol.for("react.element"), U = Symbol.for("react.transitional.element"), x = Symbol.for("react.portal"), j = Symbol.for("react.fragment"), R = Symbol.for("react.strict_mode"), G = Symbol.for("react.profiler"), k = Symbol.for("react.consumer"), ee = Symbol.for("react.context"), ie = Symbol.for("react.forward_ref"), de = Symbol.for("react.suspense"), re = Symbol.for("react.suspense_list"), te = Symbol.for("react.memo"), Ue = Symbol.for("react.lazy"), Ge = Symbol.for("react.activity"), xe = Symbol.for("react.memo_cache_sentinel"), Ve = Symbol.iterator;
  function ge(e) {
    return e === null || typeof e != "object" ? null : (e = Ve && e[Ve] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Ce = Symbol.for("react.client.reference");
  function Ye(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ce ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case j:
        return "Fragment";
      case G:
        return "Profiler";
      case R:
        return "StrictMode";
      case de:
        return "Suspense";
      case re:
        return "SuspenseList";
      case Ge:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case x:
          return "Portal";
        case ee:
          return e.displayName || "Context";
        case k:
          return (e._context.displayName || "Context") + ".Consumer";
        case ie:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case te:
          return t = e.displayName || null, t !== null ? t : Ye(e.type) || "Memo";
        case Ue:
          t = e._payload, e = e._init;
          try {
            return Ye(e(t));
          } catch {
          }
      }
    return null;
  }
  var He = Array.isArray, N = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, B = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, F = [], Z = -1;
  function b(e) {
    return { current: e };
  }
  function D(e) {
    0 > Z || (e.current = F[Z], F[Z] = null, Z--);
  }
  function L(e, t) {
    Z++, F[Z] = e.current, e.current = t;
  }
  var q = b(null), Y = b(null), P = b(null), J = b(null);
  function Ze(e, t) {
    switch (L(P, t), L(Y, e), L(q, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Ld(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Ld(t), e = qd(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    D(q), L(q, e);
  }
  function De() {
    D(q), D(Y), D(P);
  }
  function Ya(e) {
    e.memoizedState !== null && L(J, e);
    var t = q.current, n = qd(t, e.type);
    t !== n && (L(Y, e), L(q, n));
  }
  function Yl(e) {
    Y.current === e && (D(q), D(Y)), J.current === e && (D(J), Ul._currentValue = I);
  }
  var du, ho;
  function Cn(e) {
    if (du === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        du = t && t[1] || "", ho = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + du + e + ho;
  }
  var hu = !1;
  function pu(e, t) {
    if (!e || hu) return "";
    hu = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var H = function() {
                throw Error();
              };
              if (Object.defineProperty(H.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(H, []);
                } catch (O) {
                  var M = O;
                }
                Reflect.construct(e, [], H);
              } else {
                try {
                  H.call();
                } catch (O) {
                  M = O;
                }
                e.call(H.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                M = O;
              }
              (H = e()) && typeof H.catch == "function" && H.catch(function() {
              });
            }
          } catch (O) {
            if (O && M && typeof O.stack == "string")
              return [O.stack, M.stack];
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
      var c = a.DetermineComponentFrameRoot(), d = c[0], p = c[1];
      if (d && p) {
        var v = d.split(`
`), z = p.split(`
`);
        for (u = a = 0; a < v.length && !v[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < z.length && !z[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === v.length || u === z.length)
          for (a = v.length - 1, u = z.length - 1; 1 <= a && 0 <= u && v[a] !== z[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (v[a] !== z[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || v[a] !== z[u]) {
                  var C = `
` + v[a].replace(" at new ", " at ");
                  return e.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", e.displayName)), C;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      hu = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Cn(n) : "";
  }
  function Jp(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Cn(e.type);
      case 16:
        return Cn("Lazy");
      case 13:
        return e.child !== t && t !== null ? Cn("Suspense Fallback") : Cn("Suspense");
      case 19:
        return Cn("SuspenseList");
      case 0:
      case 15:
        return pu(e.type, !1);
      case 11:
        return pu(e.type.render, !1);
      case 1:
        return pu(e.type, !0);
      case 31:
        return Cn("Activity");
      default:
        return "";
    }
  }
  function po(e) {
    try {
      var t = "", n = null;
      do
        t += Jp(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var mu = Object.prototype.hasOwnProperty, gu = l.unstable_scheduleCallback, yu = l.unstable_cancelCallback, Fp = l.unstable_shouldYield, Wp = l.unstable_requestPaint, rt = l.unstable_now, Ip = l.unstable_getCurrentPriorityLevel, mo = l.unstable_ImmediatePriority, go = l.unstable_UserBlockingPriority, Xl = l.unstable_NormalPriority, Pp = l.unstable_LowPriority, yo = l.unstable_IdlePriority, em = l.log, tm = l.unstable_setDisableYieldValue, Xa = null, ft = null;
  function an(e) {
    if (typeof em == "function" && tm(e), ft && typeof ft.setStrictMode == "function")
      try {
        ft.setStrictMode(Xa, e);
      } catch {
      }
  }
  var dt = Math.clz32 ? Math.clz32 : lm, nm = Math.log, am = Math.LN2;
  function lm(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (nm(e) / am | 0) | 0;
  }
  var Vl = 256, Ql = 262144, kl = 4194304;
  function Dn(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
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
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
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
        return e;
    }
  }
  function Zl(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var u = 0, c = e.suspendedLanes, d = e.pingedLanes;
    e = e.warmLanes;
    var p = a & 134217727;
    return p !== 0 ? (a = p & ~c, a !== 0 ? u = Dn(a) : (d &= p, d !== 0 ? u = Dn(d) : n || (n = p & ~e, n !== 0 && (u = Dn(n))))) : (p = a & ~c, p !== 0 ? u = Dn(p) : d !== 0 ? u = Dn(d) : n || (n = a & ~e, n !== 0 && (u = Dn(n)))), u === 0 ? 0 : t !== 0 && t !== u && (t & c) === 0 && (c = u & -u, n = t & -t, c >= n || c === 32 && (n & 4194048) !== 0) ? t : u;
  }
  function Va(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function im(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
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
  function vo() {
    var e = kl;
    return kl <<= 1, (kl & 62914560) === 0 && (kl = 4194304), e;
  }
  function vu(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Qa(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function um(e, t, n, a, u, c) {
    var d = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var p = e.entanglements, v = e.expirationTimes, z = e.hiddenUpdates;
    for (n = d & ~n; 0 < n; ) {
      var C = 31 - dt(n), H = 1 << C;
      p[C] = 0, v[C] = -1;
      var M = z[C];
      if (M !== null)
        for (z[C] = null, C = 0; C < M.length; C++) {
          var O = M[C];
          O !== null && (O.lane &= -536870913);
        }
      n &= ~H;
    }
    a !== 0 && bo(e, a, 0), c !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(d & ~t));
  }
  function bo(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - dt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function So(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - dt(n), u = 1 << a;
      u & t | e[a] & t && (e[a] |= t), n &= ~u;
    }
  }
  function Eo(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : bu(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function bu(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Su(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function To() {
    var e = B.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : ch(e.type));
  }
  function _o(e, t) {
    var n = B.p;
    try {
      return B.p = e, t();
    } finally {
      B.p = n;
    }
  }
  var ln = Math.random().toString(36).slice(2), Ke = "__reactFiber$" + ln, nt = "__reactProps$" + ln, In = "__reactContainer$" + ln, Eu = "__reactEvents$" + ln, sm = "__reactListeners$" + ln, cm = "__reactHandles$" + ln, Ao = "__reactResources$" + ln, ka = "__reactMarker$" + ln;
  function Tu(e) {
    delete e[Ke], delete e[nt], delete e[Eu], delete e[sm], delete e[cm];
  }
  function Pn(e) {
    var t = e[Ke];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[In] || n[Ke]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = kd(e); e !== null; ) {
            if (n = e[Ke]) return n;
            e = kd(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function ea(e) {
    if (e = e[Ke] || e[In]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Za(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function ta(e) {
    var t = e[Ao];
    return t || (t = e[Ao] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Qe(e) {
    e[ka] = !0;
  }
  var wo = /* @__PURE__ */ new Set(), zo = {};
  function Nn(e, t) {
    na(e, t), na(e + "Capture", t);
  }
  function na(e, t) {
    for (zo[e] = t, e = 0; e < t.length; e++)
      wo.add(t[e]);
  }
  var om = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Mo = {}, xo = {};
  function rm(e) {
    return mu.call(xo, e) ? !0 : mu.call(Mo, e) ? !1 : om.test(e) ? xo[e] = !0 : (Mo[e] = !0, !1);
  }
  function Kl(e, t, n) {
    if (rm(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + n);
      }
  }
  function Jl(e, t, n) {
    if (n === null) e.removeAttribute(t);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + n);
    }
  }
  function qt(e, t, n, a) {
    if (a === null) e.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, "" + a);
    }
  }
  function Et(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Oo(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function fm(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, c = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(d) {
          n = "" + d, c.call(this, d);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(d) {
          n = "" + d;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function _u(e) {
    if (!e._valueTracker) {
      var t = Oo(e) ? "checked" : "value";
      e._valueTracker = fm(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Ro(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = Oo(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Fl(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var dm = /[\n"\\]/g;
  function Tt(e) {
    return e.replace(
      dm,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Au(e, t, n, a, u, c, d, p) {
    e.name = "", d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.type = d : e.removeAttribute("type"), t != null ? d === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Et(t)) : e.value !== "" + Et(t) && (e.value = "" + Et(t)) : d !== "submit" && d !== "reset" || e.removeAttribute("value"), t != null ? wu(e, d, Et(t)) : n != null ? wu(e, d, Et(n)) : a != null && e.removeAttribute("value"), u == null && c != null && (e.defaultChecked = !!c), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? e.name = "" + Et(p) : e.removeAttribute("name");
  }
  function Uo(e, t, n, a, u, c, d, p) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), t != null || n != null) {
      if (!(c !== "submit" && c !== "reset" || t != null)) {
        _u(e);
        return;
      }
      n = n != null ? "" + Et(n) : "", t = t != null ? "" + Et(t) : n, p || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = p ? e.checked : !!a, e.defaultChecked = !!a, d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (e.name = d), _u(e);
  }
  function wu(e, t, n) {
    t === "number" && Fl(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
  }
  function aa(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < n.length; u++)
        t["$" + n[u]] = !0;
      for (n = 0; n < e.length; n++)
        u = t.hasOwnProperty("$" + e[n].value), e[n].selected !== u && (e[n].selected = u), u && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Et(n), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === n) {
          e[u].selected = !0, a && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Co(e, t, n) {
    if (t != null && (t = "" + Et(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Et(n) : "";
  }
  function Do(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(o(92));
        if (He(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = Et(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), _u(e);
  }
  function la(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var hm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function No(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || hm.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function $o(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "");
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && n[u] !== a && No(e, u, a);
    } else
      for (var c in t)
        t.hasOwnProperty(c) && No(e, c, t[c]);
  }
  function zu(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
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
  var pm = /* @__PURE__ */ new Map([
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
  ]), mm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Wl(e) {
    return mm.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Bt() {
  }
  var Mu = null;
  function xu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ia = null, ua = null;
  function Ho(e) {
    var t = ea(e);
    if (t && (e = t.stateNode)) {
      var n = e[nt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Au(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), t = n.name, n.type === "radio" && t != null) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + Tt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var u = a[nt] || null;
                if (!u) throw Error(o(90));
                Au(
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
            for (t = 0; t < n.length; t++)
              a = n[t], a.form === e.form && Ro(a);
          }
          break e;
        case "textarea":
          Co(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && aa(e, !!n.multiple, t, !1);
      }
    }
  }
  var Ou = !1;
  function jo(e, t, n) {
    if (Ou) return e(t, n);
    Ou = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Ou = !1, (ia !== null || ua !== null) && (Li(), ia && (t = ia, e = ua, ua = ia = null, Ho(t), e)))
        for (t = 0; t < e.length; t++) Ho(e[t]);
    }
  }
  function Ka(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[nt] || null;
    if (a === null) return null;
    n = a[t];
    e: switch (t) {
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function")
      throw Error(
        o(231, t, typeof n)
      );
    return n;
  }
  var Gt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ru = !1;
  if (Gt)
    try {
      var Ja = {};
      Object.defineProperty(Ja, "passive", {
        get: function() {
          Ru = !0;
        }
      }), window.addEventListener("test", Ja, Ja), window.removeEventListener("test", Ja, Ja);
    } catch {
      Ru = !1;
    }
  var un = null, Uu = null, Il = null;
  function Lo() {
    if (Il) return Il;
    var e, t = Uu, n = t.length, a, u = "value" in un ? un.value : un.textContent, c = u.length;
    for (e = 0; e < n && t[e] === u[e]; e++) ;
    var d = n - e;
    for (a = 1; a <= d && t[n - a] === u[c - a]; a++) ;
    return Il = u.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Pl(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ei() {
    return !0;
  }
  function qo() {
    return !1;
  }
  function at(e) {
    function t(n, a, u, c, d) {
      this._reactName = n, this._targetInst = u, this.type = a, this.nativeEvent = c, this.target = d, this.currentTarget = null;
      for (var p in e)
        e.hasOwnProperty(p) && (n = e[p], this[p] = n ? n(c) : c[p]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? ei : qo, this.isPropagationStopped = qo, this;
    }
    return E(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ei);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ei);
      },
      persist: function() {
      },
      isPersistent: ei
    }), t;
  }
  var $n = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, ti = at($n), Fa = E({}, $n, { view: 0, detail: 0 }), gm = at(Fa), Cu, Du, Wa, ni = E({}, Fa, {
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
    getModifierState: $u,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Wa && (Wa && e.type === "mousemove" ? (Cu = e.screenX - Wa.screenX, Du = e.screenY - Wa.screenY) : Du = Cu = 0, Wa = e), Cu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Du;
    }
  }), Bo = at(ni), ym = E({}, ni, { dataTransfer: 0 }), vm = at(ym), bm = E({}, Fa, { relatedTarget: 0 }), Nu = at(bm), Sm = E({}, $n, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Em = at(Sm), Tm = E({}, $n, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), _m = at(Tm), Am = E({}, $n, { data: 0 }), Go = at(Am), wm = {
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
  }, zm = {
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
  }, Mm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function xm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Mm[e]) ? !!t[e] : !1;
  }
  function $u() {
    return xm;
  }
  var Om = E({}, Fa, {
    key: function(e) {
      if (e.key) {
        var t = wm[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Pl(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? zm[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: $u,
    charCode: function(e) {
      return e.type === "keypress" ? Pl(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Pl(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Rm = at(Om), Um = E({}, ni, {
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
  }), Yo = at(Um), Cm = E({}, Fa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: $u
  }), Dm = at(Cm), Nm = E({}, $n, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), $m = at(Nm), Hm = E({}, ni, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), jm = at(Hm), Lm = E({}, $n, {
    newState: 0,
    oldState: 0
  }), qm = at(Lm), Bm = [9, 13, 27, 32], Hu = Gt && "CompositionEvent" in window, Ia = null;
  Gt && "documentMode" in document && (Ia = document.documentMode);
  var Gm = Gt && "TextEvent" in window && !Ia, Xo = Gt && (!Hu || Ia && 8 < Ia && 11 >= Ia), Vo = " ", Qo = !1;
  function ko(e, t) {
    switch (e) {
      case "keyup":
        return Bm.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Zo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var sa = !1;
  function Ym(e, t) {
    switch (e) {
      case "compositionend":
        return Zo(t);
      case "keypress":
        return t.which !== 32 ? null : (Qo = !0, Vo);
      case "textInput":
        return e = t.data, e === Vo && Qo ? null : e;
      default:
        return null;
    }
  }
  function Xm(e, t) {
    if (sa)
      return e === "compositionend" || !Hu && ko(e, t) ? (e = Lo(), Il = Uu = un = null, sa = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Xo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Vm = {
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
  function Ko(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Vm[e.type] : t === "textarea";
  }
  function Jo(e, t, n, a) {
    ia ? ua ? ua.push(a) : ua = [a] : ia = a, t = Qi(t, "onChange"), 0 < t.length && (n = new ti(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var Pa = null, el = null;
  function Qm(e) {
    Cd(e, 0);
  }
  function ai(e) {
    var t = Za(e);
    if (Ro(t)) return e;
  }
  function Fo(e, t) {
    if (e === "change") return t;
  }
  var Wo = !1;
  if (Gt) {
    var ju;
    if (Gt) {
      var Lu = "oninput" in document;
      if (!Lu) {
        var Io = document.createElement("div");
        Io.setAttribute("oninput", "return;"), Lu = typeof Io.oninput == "function";
      }
      ju = Lu;
    } else ju = !1;
    Wo = ju && (!document.documentMode || 9 < document.documentMode);
  }
  function Po() {
    Pa && (Pa.detachEvent("onpropertychange", er), el = Pa = null);
  }
  function er(e) {
    if (e.propertyName === "value" && ai(el)) {
      var t = [];
      Jo(
        t,
        el,
        e,
        xu(e)
      ), jo(Qm, t);
    }
  }
  function km(e, t, n) {
    e === "focusin" ? (Po(), Pa = t, el = n, Pa.attachEvent("onpropertychange", er)) : e === "focusout" && Po();
  }
  function Zm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ai(el);
  }
  function Km(e, t) {
    if (e === "click") return ai(t);
  }
  function Jm(e, t) {
    if (e === "input" || e === "change")
      return ai(t);
  }
  function Fm(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ht = typeof Object.is == "function" ? Object.is : Fm;
  function tl(e, t) {
    if (ht(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var u = n[a];
      if (!mu.call(t, u) || !ht(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function tr(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function nr(e, t) {
    var n = tr(e);
    e = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (a = e + n.textContent.length, e <= t && a >= t)
          return { node: n, offset: t - e };
        e = a;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = tr(n);
    }
  }
  function ar(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ar(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function lr(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Fl(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Fl(e.document);
    }
    return t;
  }
  function qu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Wm = Gt && "documentMode" in document && 11 >= document.documentMode, ca = null, Bu = null, nl = null, Gu = !1;
  function ir(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Gu || ca == null || ca !== Fl(a) || (a = ca, "selectionStart" in a && qu(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), nl && tl(nl, a) || (nl = a, a = Qi(Bu, "onSelect"), 0 < a.length && (t = new ti(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = ca)));
  }
  function Hn(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var oa = {
    animationend: Hn("Animation", "AnimationEnd"),
    animationiteration: Hn("Animation", "AnimationIteration"),
    animationstart: Hn("Animation", "AnimationStart"),
    transitionrun: Hn("Transition", "TransitionRun"),
    transitionstart: Hn("Transition", "TransitionStart"),
    transitioncancel: Hn("Transition", "TransitionCancel"),
    transitionend: Hn("Transition", "TransitionEnd")
  }, Yu = {}, ur = {};
  Gt && (ur = document.createElement("div").style, "AnimationEvent" in window || (delete oa.animationend.animation, delete oa.animationiteration.animation, delete oa.animationstart.animation), "TransitionEvent" in window || delete oa.transitionend.transition);
  function jn(e) {
    if (Yu[e]) return Yu[e];
    if (!oa[e]) return e;
    var t = oa[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in ur)
        return Yu[e] = t[n];
    return e;
  }
  var sr = jn("animationend"), cr = jn("animationiteration"), or = jn("animationstart"), Im = jn("transitionrun"), Pm = jn("transitionstart"), eg = jn("transitioncancel"), rr = jn("transitionend"), fr = /* @__PURE__ */ new Map(), Xu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Xu.push("scrollEnd");
  function Ut(e, t) {
    fr.set(e, t), Nn(t, [e]);
  }
  var li = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, _t = [], ra = 0, Vu = 0;
  function ii() {
    for (var e = ra, t = Vu = ra = 0; t < e; ) {
      var n = _t[t];
      _t[t++] = null;
      var a = _t[t];
      _t[t++] = null;
      var u = _t[t];
      _t[t++] = null;
      var c = _t[t];
      if (_t[t++] = null, a !== null && u !== null) {
        var d = a.pending;
        d === null ? u.next = u : (u.next = d.next, d.next = u), a.pending = u;
      }
      c !== 0 && dr(n, u, c);
    }
  }
  function ui(e, t, n, a) {
    _t[ra++] = e, _t[ra++] = t, _t[ra++] = n, _t[ra++] = a, Vu |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Qu(e, t, n, a) {
    return ui(e, t, n, a), si(e);
  }
  function Ln(e, t) {
    return ui(e, null, null, t), si(e);
  }
  function dr(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var u = !1, c = e.return; c !== null; )
      c.childLanes |= n, a = c.alternate, a !== null && (a.childLanes |= n), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (u = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, u && t !== null && (u = 31 - dt(n), e = c.hiddenUpdates, a = e[u], a === null ? e[u] = [t] : a.push(t), t.lane = n | 536870912), c) : null;
  }
  function si(e) {
    if (50 < Al)
      throw Al = 0, ec = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var fa = {};
  function tg(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function pt(e, t, n, a) {
    return new tg(e, t, n, a);
  }
  function ku(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Yt(e, t) {
    var n = e.alternate;
    return n === null ? (n = pt(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function hr(e, t) {
    e.flags &= 65011714;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function ci(e, t, n, a, u, c) {
    var d = 0;
    if (a = e, typeof e == "function") ku(e) && (d = 1);
    else if (typeof e == "string")
      d = uy(
        e,
        n,
        q.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case Ge:
          return e = pt(31, n, t, u), e.elementType = Ge, e.lanes = c, e;
        case j:
          return qn(n.children, u, c, t);
        case R:
          d = 8, u |= 24;
          break;
        case G:
          return e = pt(12, n, t, u | 2), e.elementType = G, e.lanes = c, e;
        case de:
          return e = pt(13, n, t, u), e.elementType = de, e.lanes = c, e;
        case re:
          return e = pt(19, n, t, u), e.elementType = re, e.lanes = c, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case ee:
                d = 10;
                break e;
              case k:
                d = 9;
                break e;
              case ie:
                d = 11;
                break e;
              case te:
                d = 14;
                break e;
              case Ue:
                d = 16, a = null;
                break e;
            }
          d = 29, n = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = pt(d, n, t, u), t.elementType = e, t.type = a, t.lanes = c, t;
  }
  function qn(e, t, n, a) {
    return e = pt(7, e, a, t), e.lanes = n, e;
  }
  function Zu(e, t, n) {
    return e = pt(6, e, null, t), e.lanes = n, e;
  }
  function pr(e) {
    var t = pt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Ku(e, t, n) {
    return t = pt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = n, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var mr = /* @__PURE__ */ new WeakMap();
  function At(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = mr.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: po(t)
      }, mr.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: po(t)
    };
  }
  var da = [], ha = 0, oi = null, al = 0, wt = [], zt = 0, sn = null, $t = 1, Ht = "";
  function Xt(e, t) {
    da[ha++] = al, da[ha++] = oi, oi = e, al = t;
  }
  function gr(e, t, n) {
    wt[zt++] = $t, wt[zt++] = Ht, wt[zt++] = sn, sn = e;
    var a = $t;
    e = Ht;
    var u = 32 - dt(a) - 1;
    a &= ~(1 << u), n += 1;
    var c = 32 - dt(t) + u;
    if (30 < c) {
      var d = u - u % 5;
      c = (a & (1 << d) - 1).toString(32), a >>= d, u -= d, $t = 1 << 32 - dt(t) + u | n << u | a, Ht = c + e;
    } else
      $t = 1 << c | n << u | a, Ht = e;
  }
  function Ju(e) {
    e.return !== null && (Xt(e, 1), gr(e, 1, 0));
  }
  function Fu(e) {
    for (; e === oi; )
      oi = da[--ha], da[ha] = null, al = da[--ha], da[ha] = null;
    for (; e === sn; )
      sn = wt[--zt], wt[zt] = null, Ht = wt[--zt], wt[zt] = null, $t = wt[--zt], wt[zt] = null;
  }
  function yr(e, t) {
    wt[zt++] = $t, wt[zt++] = Ht, wt[zt++] = sn, $t = t.id, Ht = t.overflow, sn = e;
  }
  var Je = null, we = null, fe = !1, cn = null, Mt = !1, Wu = Error(o(519));
  function on(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ll(At(t, e)), Wu;
  }
  function vr(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[Ke] = e, t[nt] = a, n) {
      case "dialog":
        se("cancel", t), se("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        se("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < zl.length; n++)
          se(zl[n], t);
        break;
      case "source":
        se("error", t);
        break;
      case "img":
      case "image":
      case "link":
        se("error", t), se("load", t);
        break;
      case "details":
        se("toggle", t);
        break;
      case "input":
        se("invalid", t), Uo(
          t,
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
        se("invalid", t);
        break;
      case "textarea":
        se("invalid", t), Do(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || Hd(t.textContent, n) ? (a.popover != null && (se("beforetoggle", t), se("toggle", t)), a.onScroll != null && se("scroll", t), a.onScrollEnd != null && se("scrollend", t), a.onClick != null && (t.onclick = Bt), t = !0) : t = !1, t || on(e, !0);
  }
  function br(e) {
    for (Je = e.return; Je; )
      switch (Je.tag) {
        case 5:
        case 31:
        case 13:
          Mt = !1;
          return;
        case 27:
        case 3:
          Mt = !0;
          return;
        default:
          Je = Je.return;
      }
  }
  function pa(e) {
    if (e !== Je) return !1;
    if (!fe) return br(e), fe = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || mc(e.type, e.memoizedProps)), n = !n), n && we && on(e), br(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      we = Qd(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      we = Qd(e);
    } else
      t === 27 ? (t = we, _n(e.type) ? (e = Sc, Sc = null, we = e) : we = t) : we = Je ? Ot(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Bn() {
    we = Je = null, fe = !1;
  }
  function Iu() {
    var e = cn;
    return e !== null && (st === null ? st = e : st.push.apply(
      st,
      e
    ), cn = null), e;
  }
  function ll(e) {
    cn === null ? cn = [e] : cn.push(e);
  }
  var Pu = b(null), Gn = null, Vt = null;
  function rn(e, t, n) {
    L(Pu, t._currentValue), t._currentValue = n;
  }
  function Qt(e) {
    e._currentValue = Pu.current, D(Pu);
  }
  function es(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function ts(e, t, n, a) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var c = u.dependencies;
      if (c !== null) {
        var d = u.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var p = c;
          c = u;
          for (var v = 0; v < t.length; v++)
            if (p.context === t[v]) {
              c.lanes |= n, p = c.alternate, p !== null && (p.lanes |= n), es(
                c.return,
                n,
                e
              ), a || (d = null);
              break e;
            }
          c = p.next;
        }
      } else if (u.tag === 18) {
        if (d = u.return, d === null) throw Error(o(341));
        d.lanes |= n, c = d.alternate, c !== null && (c.lanes |= n), es(d, n, e), d = null;
      } else d = u.child;
      if (d !== null) d.return = u;
      else
        for (d = u; d !== null; ) {
          if (d === e) {
            d = null;
            break;
          }
          if (u = d.sibling, u !== null) {
            u.return = d.return, d = u;
            break;
          }
          d = d.return;
        }
      u = d;
    }
  }
  function ma(e, t, n, a) {
    e = null;
    for (var u = t, c = !1; u !== null; ) {
      if (!c) {
        if ((u.flags & 524288) !== 0) c = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var d = u.alternate;
        if (d === null) throw Error(o(387));
        if (d = d.memoizedProps, d !== null) {
          var p = u.type;
          ht(u.pendingProps.value, d.value) || (e !== null ? e.push(p) : e = [p]);
        }
      } else if (u === J.current) {
        if (d = u.alternate, d === null) throw Error(o(387));
        d.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(Ul) : e = [Ul]);
      }
      u = u.return;
    }
    e !== null && ts(
      t,
      e,
      n,
      a
    ), t.flags |= 262144;
  }
  function ri(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!ht(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Yn(e) {
    Gn = e, Vt = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Fe(e) {
    return Sr(Gn, e);
  }
  function fi(e, t) {
    return Gn === null && Yn(e), Sr(e, t);
  }
  function Sr(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Vt === null) {
      if (e === null) throw Error(o(308));
      Vt = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Vt = Vt.next = t;
    return n;
  }
  var ng = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, ag = l.unstable_scheduleCallback, lg = l.unstable_NormalPriority, je = {
    $$typeof: ee,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ns() {
    return {
      controller: new ng(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function il(e) {
    e.refCount--, e.refCount === 0 && ag(lg, function() {
      e.controller.abort();
    });
  }
  var ul = null, as = 0, ga = 0, ya = null;
  function ig(e, t) {
    if (ul === null) {
      var n = ul = [];
      as = 0, ga = uc(), ya = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return as++, t.then(Er, Er), t;
  }
  function Er() {
    if (--as === 0 && ul !== null) {
      ya !== null && (ya.status = "fulfilled");
      var e = ul;
      ul = null, ga = 0, ya = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function ug(e, t) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        n.push(u);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < n.length; u++) (0, n[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < n.length; u++)
          (0, n[u])(void 0);
      }
    ), a;
  }
  var Tr = N.S;
  N.S = function(e, t) {
    ud = rt(), typeof t == "object" && t !== null && typeof t.then == "function" && ig(e, t), Tr !== null && Tr(e, t);
  };
  var Xn = b(null);
  function ls() {
    var e = Xn.current;
    return e !== null ? e : _e.pooledCache;
  }
  function di(e, t) {
    t === null ? L(Xn, Xn.current) : L(Xn, t.pool);
  }
  function _r() {
    var e = ls();
    return e === null ? null : { parent: je._currentValue, pool: e };
  }
  var va = Error(o(460)), is = Error(o(474)), hi = Error(o(542)), pi = { then: function() {
  } };
  function Ar(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function wr(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Bt, Bt), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Mr(e), e;
      default:
        if (typeof t.status == "string") t.then(Bt, Bt);
        else {
          if (e = _e, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Mr(e), e;
        }
        throw Qn = t, va;
    }
  }
  function Vn(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Qn = n, va) : n;
    }
  }
  var Qn = null;
  function zr() {
    if (Qn === null) throw Error(o(459));
    var e = Qn;
    return Qn = null, e;
  }
  function Mr(e) {
    if (e === va || e === hi)
      throw Error(o(483));
  }
  var ba = null, sl = 0;
  function mi(e) {
    var t = sl;
    return sl += 1, ba === null && (ba = []), wr(ba, e, t);
  }
  function cl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function gi(e, t) {
    throw t.$$typeof === A ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function xr(e) {
    function t(T, S) {
      if (e) {
        var w = T.deletions;
        w === null ? (T.deletions = [S], T.flags |= 16) : w.push(S);
      }
    }
    function n(T, S) {
      if (!e) return null;
      for (; S !== null; )
        t(T, S), S = S.sibling;
      return null;
    }
    function a(T) {
      for (var S = /* @__PURE__ */ new Map(); T !== null; )
        T.key !== null ? S.set(T.key, T) : S.set(T.index, T), T = T.sibling;
      return S;
    }
    function u(T, S) {
      return T = Yt(T, S), T.index = 0, T.sibling = null, T;
    }
    function c(T, S, w) {
      return T.index = w, e ? (w = T.alternate, w !== null ? (w = w.index, w < S ? (T.flags |= 67108866, S) : w) : (T.flags |= 67108866, S)) : (T.flags |= 1048576, S);
    }
    function d(T) {
      return e && T.alternate === null && (T.flags |= 67108866), T;
    }
    function p(T, S, w, $) {
      return S === null || S.tag !== 6 ? (S = Zu(w, T.mode, $), S.return = T, S) : (S = u(S, w), S.return = T, S);
    }
    function v(T, S, w, $) {
      var K = w.type;
      return K === j ? C(
        T,
        S,
        w.props.children,
        $,
        w.key
      ) : S !== null && (S.elementType === K || typeof K == "object" && K !== null && K.$$typeof === Ue && Vn(K) === S.type) ? (S = u(S, w.props), cl(S, w), S.return = T, S) : (S = ci(
        w.type,
        w.key,
        w.props,
        null,
        T.mode,
        $
      ), cl(S, w), S.return = T, S);
    }
    function z(T, S, w, $) {
      return S === null || S.tag !== 4 || S.stateNode.containerInfo !== w.containerInfo || S.stateNode.implementation !== w.implementation ? (S = Ku(w, T.mode, $), S.return = T, S) : (S = u(S, w.children || []), S.return = T, S);
    }
    function C(T, S, w, $, K) {
      return S === null || S.tag !== 7 ? (S = qn(
        w,
        T.mode,
        $,
        K
      ), S.return = T, S) : (S = u(S, w), S.return = T, S);
    }
    function H(T, S, w) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return S = Zu(
          "" + S,
          T.mode,
          w
        ), S.return = T, S;
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case U:
            return w = ci(
              S.type,
              S.key,
              S.props,
              null,
              T.mode,
              w
            ), cl(w, S), w.return = T, w;
          case x:
            return S = Ku(
              S,
              T.mode,
              w
            ), S.return = T, S;
          case Ue:
            return S = Vn(S), H(T, S, w);
        }
        if (He(S) || ge(S))
          return S = qn(
            S,
            T.mode,
            w,
            null
          ), S.return = T, S;
        if (typeof S.then == "function")
          return H(T, mi(S), w);
        if (S.$$typeof === ee)
          return H(
            T,
            fi(T, S),
            w
          );
        gi(T, S);
      }
      return null;
    }
    function M(T, S, w, $) {
      var K = S !== null ? S.key : null;
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return K !== null ? null : p(T, S, "" + w, $);
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case U:
            return w.key === K ? v(T, S, w, $) : null;
          case x:
            return w.key === K ? z(T, S, w, $) : null;
          case Ue:
            return w = Vn(w), M(T, S, w, $);
        }
        if (He(w) || ge(w))
          return K !== null ? null : C(T, S, w, $, null);
        if (typeof w.then == "function")
          return M(
            T,
            S,
            mi(w),
            $
          );
        if (w.$$typeof === ee)
          return M(
            T,
            S,
            fi(T, w),
            $
          );
        gi(T, w);
      }
      return null;
    }
    function O(T, S, w, $, K) {
      if (typeof $ == "string" && $ !== "" || typeof $ == "number" || typeof $ == "bigint")
        return T = T.get(w) || null, p(S, T, "" + $, K);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case U:
            return T = T.get(
              $.key === null ? w : $.key
            ) || null, v(S, T, $, K);
          case x:
            return T = T.get(
              $.key === null ? w : $.key
            ) || null, z(S, T, $, K);
          case Ue:
            return $ = Vn($), O(
              T,
              S,
              w,
              $,
              K
            );
        }
        if (He($) || ge($))
          return T = T.get(w) || null, C(S, T, $, K, null);
        if (typeof $.then == "function")
          return O(
            T,
            S,
            w,
            mi($),
            K
          );
        if ($.$$typeof === ee)
          return O(
            T,
            S,
            w,
            fi(S, $),
            K
          );
        gi(S, $);
      }
      return null;
    }
    function V(T, S, w, $) {
      for (var K = null, he = null, Q = S, le = S = 0, oe = null; Q !== null && le < w.length; le++) {
        Q.index > le ? (oe = Q, Q = null) : oe = Q.sibling;
        var pe = M(
          T,
          Q,
          w[le],
          $
        );
        if (pe === null) {
          Q === null && (Q = oe);
          break;
        }
        e && Q && pe.alternate === null && t(T, Q), S = c(pe, S, le), he === null ? K = pe : he.sibling = pe, he = pe, Q = oe;
      }
      if (le === w.length)
        return n(T, Q), fe && Xt(T, le), K;
      if (Q === null) {
        for (; le < w.length; le++)
          Q = H(T, w[le], $), Q !== null && (S = c(
            Q,
            S,
            le
          ), he === null ? K = Q : he.sibling = Q, he = Q);
        return fe && Xt(T, le), K;
      }
      for (Q = a(Q); le < w.length; le++)
        oe = O(
          Q,
          T,
          le,
          w[le],
          $
        ), oe !== null && (e && oe.alternate !== null && Q.delete(
          oe.key === null ? le : oe.key
        ), S = c(
          oe,
          S,
          le
        ), he === null ? K = oe : he.sibling = oe, he = oe);
      return e && Q.forEach(function(xn) {
        return t(T, xn);
      }), fe && Xt(T, le), K;
    }
    function W(T, S, w, $) {
      if (w == null) throw Error(o(151));
      for (var K = null, he = null, Q = S, le = S = 0, oe = null, pe = w.next(); Q !== null && !pe.done; le++, pe = w.next()) {
        Q.index > le ? (oe = Q, Q = null) : oe = Q.sibling;
        var xn = M(T, Q, pe.value, $);
        if (xn === null) {
          Q === null && (Q = oe);
          break;
        }
        e && Q && xn.alternate === null && t(T, Q), S = c(xn, S, le), he === null ? K = xn : he.sibling = xn, he = xn, Q = oe;
      }
      if (pe.done)
        return n(T, Q), fe && Xt(T, le), K;
      if (Q === null) {
        for (; !pe.done; le++, pe = w.next())
          pe = H(T, pe.value, $), pe !== null && (S = c(pe, S, le), he === null ? K = pe : he.sibling = pe, he = pe);
        return fe && Xt(T, le), K;
      }
      for (Q = a(Q); !pe.done; le++, pe = w.next())
        pe = O(Q, T, le, pe.value, $), pe !== null && (e && pe.alternate !== null && Q.delete(pe.key === null ? le : pe.key), S = c(pe, S, le), he === null ? K = pe : he.sibling = pe, he = pe);
      return e && Q.forEach(function(yy) {
        return t(T, yy);
      }), fe && Xt(T, le), K;
    }
    function Ee(T, S, w, $) {
      if (typeof w == "object" && w !== null && w.type === j && w.key === null && (w = w.props.children), typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case U:
            e: {
              for (var K = w.key; S !== null; ) {
                if (S.key === K) {
                  if (K = w.type, K === j) {
                    if (S.tag === 7) {
                      n(
                        T,
                        S.sibling
                      ), $ = u(
                        S,
                        w.props.children
                      ), $.return = T, T = $;
                      break e;
                    }
                  } else if (S.elementType === K || typeof K == "object" && K !== null && K.$$typeof === Ue && Vn(K) === S.type) {
                    n(
                      T,
                      S.sibling
                    ), $ = u(S, w.props), cl($, w), $.return = T, T = $;
                    break e;
                  }
                  n(T, S);
                  break;
                } else t(T, S);
                S = S.sibling;
              }
              w.type === j ? ($ = qn(
                w.props.children,
                T.mode,
                $,
                w.key
              ), $.return = T, T = $) : ($ = ci(
                w.type,
                w.key,
                w.props,
                null,
                T.mode,
                $
              ), cl($, w), $.return = T, T = $);
            }
            return d(T);
          case x:
            e: {
              for (K = w.key; S !== null; ) {
                if (S.key === K)
                  if (S.tag === 4 && S.stateNode.containerInfo === w.containerInfo && S.stateNode.implementation === w.implementation) {
                    n(
                      T,
                      S.sibling
                    ), $ = u(S, w.children || []), $.return = T, T = $;
                    break e;
                  } else {
                    n(T, S);
                    break;
                  }
                else t(T, S);
                S = S.sibling;
              }
              $ = Ku(w, T.mode, $), $.return = T, T = $;
            }
            return d(T);
          case Ue:
            return w = Vn(w), Ee(
              T,
              S,
              w,
              $
            );
        }
        if (He(w))
          return V(
            T,
            S,
            w,
            $
          );
        if (ge(w)) {
          if (K = ge(w), typeof K != "function") throw Error(o(150));
          return w = K.call(w), W(
            T,
            S,
            w,
            $
          );
        }
        if (typeof w.then == "function")
          return Ee(
            T,
            S,
            mi(w),
            $
          );
        if (w.$$typeof === ee)
          return Ee(
            T,
            S,
            fi(T, w),
            $
          );
        gi(T, w);
      }
      return typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint" ? (w = "" + w, S !== null && S.tag === 6 ? (n(T, S.sibling), $ = u(S, w), $.return = T, T = $) : (n(T, S), $ = Zu(w, T.mode, $), $.return = T, T = $), d(T)) : n(T, S);
    }
    return function(T, S, w, $) {
      try {
        sl = 0;
        var K = Ee(
          T,
          S,
          w,
          $
        );
        return ba = null, K;
      } catch (Q) {
        if (Q === va || Q === hi) throw Q;
        var he = pt(29, Q, null, T.mode);
        return he.lanes = $, he.return = T, he;
      } finally {
      }
    };
  }
  var kn = xr(!0), Or = xr(!1), fn = !1;
  function us(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ss(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function dn(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function hn(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (me & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = si(e), dr(e, null, n), t;
    }
    return ui(e, a, t, n), si(e);
  }
  function ol(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, So(e, n);
    }
  }
  function cs(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var u = null, c = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var d = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          c === null ? u = c = d : c = c.next = d, n = n.next;
        } while (n !== null);
        c === null ? u = c = t : c = c.next = t;
      } else u = c = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: c,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var os = !1;
  function rl() {
    if (os) {
      var e = ya;
      if (e !== null) throw e;
    }
  }
  function fl(e, t, n, a) {
    os = !1;
    var u = e.updateQueue;
    fn = !1;
    var c = u.firstBaseUpdate, d = u.lastBaseUpdate, p = u.shared.pending;
    if (p !== null) {
      u.shared.pending = null;
      var v = p, z = v.next;
      v.next = null, d === null ? c = z : d.next = z, d = v;
      var C = e.alternate;
      C !== null && (C = C.updateQueue, p = C.lastBaseUpdate, p !== d && (p === null ? C.firstBaseUpdate = z : p.next = z, C.lastBaseUpdate = v));
    }
    if (c !== null) {
      var H = u.baseState;
      d = 0, C = z = v = null, p = c;
      do {
        var M = p.lane & -536870913, O = M !== p.lane;
        if (O ? (ce & M) === M : (a & M) === M) {
          M !== 0 && M === ga && (os = !0), C !== null && (C = C.next = {
            lane: 0,
            tag: p.tag,
            payload: p.payload,
            callback: null,
            next: null
          });
          e: {
            var V = e, W = p;
            M = t;
            var Ee = n;
            switch (W.tag) {
              case 1:
                if (V = W.payload, typeof V == "function") {
                  H = V.call(Ee, H, M);
                  break e;
                }
                H = V;
                break e;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = W.payload, M = typeof V == "function" ? V.call(Ee, H, M) : V, M == null) break e;
                H = E({}, H, M);
                break e;
              case 2:
                fn = !0;
            }
          }
          M = p.callback, M !== null && (e.flags |= 64, O && (e.flags |= 8192), O = u.callbacks, O === null ? u.callbacks = [M] : O.push(M));
        } else
          O = {
            lane: M,
            tag: p.tag,
            payload: p.payload,
            callback: p.callback,
            next: null
          }, C === null ? (z = C = O, v = H) : C = C.next = O, d |= M;
        if (p = p.next, p === null) {
          if (p = u.shared.pending, p === null)
            break;
          O = p, p = O.next, O.next = null, u.lastBaseUpdate = O, u.shared.pending = null;
        }
      } while (!0);
      C === null && (v = H), u.baseState = v, u.firstBaseUpdate = z, u.lastBaseUpdate = C, c === null && (u.shared.lanes = 0), vn |= d, e.lanes = d, e.memoizedState = H;
    }
  }
  function Rr(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function Ur(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Rr(n[e], t);
  }
  var Sa = b(null), yi = b(0);
  function Cr(e, t) {
    e = en, L(yi, e), L(Sa, t), en = e | t.baseLanes;
  }
  function rs() {
    L(yi, en), L(Sa, Sa.current);
  }
  function fs() {
    en = yi.current, D(Sa), D(yi);
  }
  var mt = b(null), xt = null;
  function pn(e) {
    var t = e.alternate;
    L(Ne, Ne.current & 1), L(mt, e), xt === null && (t === null || Sa.current !== null || t.memoizedState !== null) && (xt = e);
  }
  function ds(e) {
    L(Ne, Ne.current), L(mt, e), xt === null && (xt = e);
  }
  function Dr(e) {
    e.tag === 22 ? (L(Ne, Ne.current), L(mt, e), xt === null && (xt = e)) : mn();
  }
  function mn() {
    L(Ne, Ne.current), L(mt, mt.current);
  }
  function gt(e) {
    D(mt), xt === e && (xt = null), D(Ne);
  }
  var Ne = b(0);
  function vi(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || vc(n) || bc(n)))
          return t;
      } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var kt = 0, ae = null, be = null, Le = null, bi = !1, Ea = !1, Zn = !1, Si = 0, dl = 0, Ta = null, sg = 0;
  function Oe() {
    throw Error(o(321));
  }
  function hs(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!ht(e[n], t[n])) return !1;
    return !0;
  }
  function ps(e, t, n, a, u, c) {
    return kt = c, ae = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, N.H = e === null || e.memoizedState === null ? yf : Os, Zn = !1, c = n(a, u), Zn = !1, Ea && (c = $r(
      t,
      n,
      a,
      u
    )), Nr(e), c;
  }
  function Nr(e) {
    N.H = ml;
    var t = be !== null && be.next !== null;
    if (kt = 0, Le = be = ae = null, bi = !1, dl = 0, Ta = null, t) throw Error(o(300));
    e === null || qe || (e = e.dependencies, e !== null && ri(e) && (qe = !0));
  }
  function $r(e, t, n, a) {
    ae = e;
    var u = 0;
    do {
      if (Ea && (Ta = null), dl = 0, Ea = !1, 25 <= u) throw Error(o(301));
      if (u += 1, Le = be = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      N.H = vf, c = t(n, a);
    } while (Ea);
    return c;
  }
  function cg() {
    var e = N.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? hl(t) : t, e = e.useState()[0], (be !== null ? be.memoizedState : null) !== e && (ae.flags |= 1024), t;
  }
  function ms() {
    var e = Si !== 0;
    return Si = 0, e;
  }
  function gs(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function ys(e) {
    if (bi) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      bi = !1;
    }
    kt = 0, Le = be = ae = null, Ea = !1, dl = Si = 0, Ta = null;
  }
  function tt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Le === null ? ae.memoizedState = Le = e : Le = Le.next = e, Le;
  }
  function $e() {
    if (be === null) {
      var e = ae.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = be.next;
    var t = Le === null ? ae.memoizedState : Le.next;
    if (t !== null)
      Le = t, be = e;
    else {
      if (e === null)
        throw ae.alternate === null ? Error(o(467)) : Error(o(310));
      be = e, e = {
        memoizedState: be.memoizedState,
        baseState: be.baseState,
        baseQueue: be.baseQueue,
        queue: be.queue,
        next: null
      }, Le === null ? ae.memoizedState = Le = e : Le = Le.next = e;
    }
    return Le;
  }
  function Ei() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function hl(e) {
    var t = dl;
    return dl += 1, Ta === null && (Ta = []), e = wr(Ta, e, t), t = ae, (Le === null ? t.memoizedState : Le.next) === null && (t = t.alternate, N.H = t === null || t.memoizedState === null ? yf : Os), e;
  }
  function Ti(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return hl(e);
      if (e.$$typeof === ee) return Fe(e);
    }
    throw Error(o(438, String(e)));
  }
  function vs(e) {
    var t = null, n = ae.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = ae.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Ei(), ae.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = xe;
    return t.index++, n;
  }
  function Zt(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function _i(e) {
    var t = $e();
    return bs(t, be, e);
  }
  function bs(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = n;
    var u = e.baseQueue, c = a.pending;
    if (c !== null) {
      if (u !== null) {
        var d = u.next;
        u.next = c.next, c.next = d;
      }
      t.baseQueue = u = c, a.pending = null;
    }
    if (c = e.baseState, u === null) e.memoizedState = c;
    else {
      t = u.next;
      var p = d = null, v = null, z = t, C = !1;
      do {
        var H = z.lane & -536870913;
        if (H !== z.lane ? (ce & H) === H : (kt & H) === H) {
          var M = z.revertLane;
          if (M === 0)
            v !== null && (v = v.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }), H === ga && (C = !0);
          else if ((kt & M) === M) {
            z = z.next, M === ga && (C = !0);
            continue;
          } else
            H = {
              lane: 0,
              revertLane: z.revertLane,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }, v === null ? (p = v = H, d = c) : v = v.next = H, ae.lanes |= M, vn |= M;
          H = z.action, Zn && n(c, H), c = z.hasEagerState ? z.eagerState : n(c, H);
        } else
          M = {
            lane: H,
            revertLane: z.revertLane,
            gesture: z.gesture,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null
          }, v === null ? (p = v = M, d = c) : v = v.next = M, ae.lanes |= H, vn |= H;
        z = z.next;
      } while (z !== null && z !== t);
      if (v === null ? d = c : v.next = p, !ht(c, e.memoizedState) && (qe = !0, C && (n = ya, n !== null)))
        throw n;
      e.memoizedState = c, e.baseState = d, e.baseQueue = v, a.lastRenderedState = c;
    }
    return u === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Ss(e) {
    var t = $e(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, u = n.pending, c = t.memoizedState;
    if (u !== null) {
      n.pending = null;
      var d = u = u.next;
      do
        c = e(c, d.action), d = d.next;
      while (d !== u);
      ht(c, t.memoizedState) || (qe = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), n.lastRenderedState = c;
    }
    return [c, a];
  }
  function Hr(e, t, n) {
    var a = ae, u = $e(), c = fe;
    if (c) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = t();
    var d = !ht(
      (be || u).memoizedState,
      n
    );
    if (d && (u.memoizedState = n, qe = !0), u = u.queue, _s(qr.bind(null, a, u, e), [
      e
    ]), u.getSnapshot !== t || d || Le !== null && Le.memoizedState.tag & 1) {
      if (a.flags |= 2048, _a(
        9,
        { destroy: void 0 },
        Lr.bind(
          null,
          a,
          u,
          n,
          t
        ),
        null
      ), _e === null) throw Error(o(349));
      c || (kt & 127) !== 0 || jr(a, t, n);
    }
    return n;
  }
  function jr(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ae.updateQueue, t === null ? (t = Ei(), ae.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Lr(e, t, n, a) {
    t.value = n, t.getSnapshot = a, Br(t) && Gr(e);
  }
  function qr(e, t, n) {
    return n(function() {
      Br(t) && Gr(e);
    });
  }
  function Br(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !ht(e, n);
    } catch {
      return !0;
    }
  }
  function Gr(e) {
    var t = Ln(e, 2);
    t !== null && ct(t, e, 2);
  }
  function Es(e) {
    var t = tt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), Zn) {
        an(!0);
        try {
          n();
        } finally {
          an(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Zt,
      lastRenderedState: e
    }, t;
  }
  function Yr(e, t, n, a) {
    return e.baseState = n, bs(
      e,
      be,
      typeof a == "function" ? a : Zt
    );
  }
  function og(e, t, n, a, u) {
    if (zi(e)) throw Error(o(485));
    if (e = t.action, e !== null) {
      var c = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(d) {
          c.listeners.push(d);
        }
      };
      N.T !== null ? n(!0) : c.isTransition = !1, a(c), n = t.pending, n === null ? (c.next = t.pending = c, Xr(t, c)) : (c.next = n.next, t.pending = n.next = c);
    }
  }
  function Xr(e, t) {
    var n = t.action, a = t.payload, u = e.state;
    if (t.isTransition) {
      var c = N.T, d = {};
      N.T = d;
      try {
        var p = n(u, a), v = N.S;
        v !== null && v(d, p), Vr(e, t, p);
      } catch (z) {
        Ts(e, t, z);
      } finally {
        c !== null && d.types !== null && (c.types = d.types), N.T = c;
      }
    } else
      try {
        c = n(u, a), Vr(e, t, c);
      } catch (z) {
        Ts(e, t, z);
      }
  }
  function Vr(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Qr(e, t, a);
      },
      function(a) {
        return Ts(e, t, a);
      }
    ) : Qr(e, t, n);
  }
  function Qr(e, t, n) {
    t.status = "fulfilled", t.value = n, kr(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Xr(e, n)));
  }
  function Ts(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, kr(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function kr(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Zr(e, t) {
    return t;
  }
  function Kr(e, t) {
    if (fe) {
      var n = _e.formState;
      if (n !== null) {
        e: {
          var a = ae;
          if (fe) {
            if (we) {
              t: {
                for (var u = we, c = Mt; u.nodeType !== 8; ) {
                  if (!c) {
                    u = null;
                    break t;
                  }
                  if (u = Ot(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                c = u.data, u = c === "F!" || c === "F" ? u : null;
              }
              if (u) {
                we = Ot(
                  u.nextSibling
                ), a = u.data === "F!";
                break e;
              }
            }
            on(a);
          }
          a = !1;
        }
        a && (t = n[0]);
      }
    }
    return n = tt(), n.memoizedState = n.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Zr,
      lastRenderedState: t
    }, n.queue = a, n = pf.bind(
      null,
      ae,
      a
    ), a.dispatch = n, a = Es(!1), c = xs.bind(
      null,
      ae,
      !1,
      a.queue
    ), a = tt(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = u, n = og.bind(
      null,
      ae,
      u,
      c,
      n
    ), u.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function Jr(e) {
    var t = $e();
    return Fr(t, be, e);
  }
  function Fr(e, t, n) {
    if (t = bs(
      e,
      t,
      Zr
    )[0], e = _i(Zt)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = hl(t);
      } catch (d) {
        throw d === va ? hi : d;
      }
    else a = t;
    t = $e();
    var u = t.queue, c = u.dispatch;
    return n !== t.memoizedState && (ae.flags |= 2048, _a(
      9,
      { destroy: void 0 },
      rg.bind(null, u, n),
      null
    )), [a, c, e];
  }
  function rg(e, t) {
    e.action = t;
  }
  function Wr(e) {
    var t = $e(), n = be;
    if (n !== null)
      return Fr(t, n, e);
    $e(), t = t.memoizedState, n = $e();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function _a(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = ae.updateQueue, t === null && (t = Ei(), ae.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Ir() {
    return $e().memoizedState;
  }
  function Ai(e, t, n, a) {
    var u = tt();
    ae.flags |= e, u.memoizedState = _a(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function wi(e, t, n, a) {
    var u = $e();
    a = a === void 0 ? null : a;
    var c = u.memoizedState.inst;
    be !== null && a !== null && hs(a, be.memoizedState.deps) ? u.memoizedState = _a(t, c, n, a) : (ae.flags |= e, u.memoizedState = _a(
      1 | t,
      c,
      n,
      a
    ));
  }
  function Pr(e, t) {
    Ai(8390656, 8, e, t);
  }
  function _s(e, t) {
    wi(2048, 8, e, t);
  }
  function fg(e) {
    ae.flags |= 4;
    var t = ae.updateQueue;
    if (t === null)
      t = Ei(), ae.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function ef(e) {
    var t = $e().memoizedState;
    return fg({ ref: t, nextImpl: e }), function() {
      if ((me & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function tf(e, t) {
    return wi(4, 2, e, t);
  }
  function nf(e, t) {
    return wi(4, 4, e, t);
  }
  function af(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function() {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function lf(e, t, n) {
    n = n != null ? n.concat([e]) : null, wi(4, 4, af.bind(null, t, e), n);
  }
  function As() {
  }
  function uf(e, t) {
    var n = $e();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && hs(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function sf(e, t) {
    var n = $e();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && hs(t, a[1]))
      return a[0];
    if (a = e(), Zn) {
      an(!0);
      try {
        e();
      } finally {
        an(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function ws(e, t, n) {
    return n === void 0 || (kt & 1073741824) !== 0 && (ce & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = cd(), ae.lanes |= e, vn |= e, n);
  }
  function cf(e, t, n, a) {
    return ht(n, t) ? n : Sa.current !== null ? (e = ws(e, n, a), ht(e, t) || (qe = !0), e) : (kt & 42) === 0 || (kt & 1073741824) !== 0 && (ce & 261930) === 0 ? (qe = !0, e.memoizedState = n) : (e = cd(), ae.lanes |= e, vn |= e, t);
  }
  function of(e, t, n, a, u) {
    var c = B.p;
    B.p = c !== 0 && 8 > c ? c : 8;
    var d = N.T, p = {};
    N.T = p, xs(e, !1, t, n);
    try {
      var v = u(), z = N.S;
      if (z !== null && z(p, v), v !== null && typeof v == "object" && typeof v.then == "function") {
        var C = ug(
          v,
          a
        );
        pl(
          e,
          t,
          C,
          bt(e)
        );
      } else
        pl(
          e,
          t,
          a,
          bt(e)
        );
    } catch (H) {
      pl(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: H },
        bt()
      );
    } finally {
      B.p = c, d !== null && p.types !== null && (d.types = p.types), N.T = d;
    }
  }
  function dg() {
  }
  function zs(e, t, n, a) {
    if (e.tag !== 5) throw Error(o(476));
    var u = rf(e).queue;
    of(
      e,
      u,
      t,
      I,
      n === null ? dg : function() {
        return ff(e), n(a);
      }
    );
  }
  function rf(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: I,
      baseState: I,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Zt,
        lastRenderedState: I
      },
      next: null
    };
    var n = {};
    return t.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Zt,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function ff(e) {
    var t = rf(e);
    t.next === null && (t = e.alternate.memoizedState), pl(
      e,
      t.next.queue,
      {},
      bt()
    );
  }
  function Ms() {
    return Fe(Ul);
  }
  function df() {
    return $e().memoizedState;
  }
  function hf() {
    return $e().memoizedState;
  }
  function hg(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = bt();
          e = dn(n);
          var a = hn(t, e, n);
          a !== null && (ct(a, t, n), ol(a, t, n)), t = { cache: ns() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function pg(e, t, n) {
    var a = bt();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, zi(e) ? mf(t, n) : (n = Qu(e, t, n, a), n !== null && (ct(n, e, a), gf(n, t, a)));
  }
  function pf(e, t, n) {
    var a = bt();
    pl(e, t, n, a);
  }
  function pl(e, t, n, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (zi(e)) mf(t, u);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null))
        try {
          var d = t.lastRenderedState, p = c(d, n);
          if (u.hasEagerState = !0, u.eagerState = p, ht(p, d))
            return ui(e, t, u, 0), _e === null && ii(), !1;
        } catch {
        } finally {
        }
      if (n = Qu(e, t, u, a), n !== null)
        return ct(n, e, a), gf(n, t, a), !0;
    }
    return !1;
  }
  function xs(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: uc(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, zi(e)) {
      if (t) throw Error(o(479));
    } else
      t = Qu(
        e,
        n,
        a,
        2
      ), t !== null && ct(t, e, 2);
  }
  function zi(e) {
    var t = e.alternate;
    return e === ae || t !== null && t === ae;
  }
  function mf(e, t) {
    Ea = bi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function gf(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, So(e, n);
    }
  }
  var ml = {
    readContext: Fe,
    use: Ti,
    useCallback: Oe,
    useContext: Oe,
    useEffect: Oe,
    useImperativeHandle: Oe,
    useLayoutEffect: Oe,
    useInsertionEffect: Oe,
    useMemo: Oe,
    useReducer: Oe,
    useRef: Oe,
    useState: Oe,
    useDebugValue: Oe,
    useDeferredValue: Oe,
    useTransition: Oe,
    useSyncExternalStore: Oe,
    useId: Oe,
    useHostTransitionStatus: Oe,
    useFormState: Oe,
    useActionState: Oe,
    useOptimistic: Oe,
    useMemoCache: Oe,
    useCacheRefresh: Oe
  };
  ml.useEffectEvent = Oe;
  var yf = {
    readContext: Fe,
    use: Ti,
    useCallback: function(e, t) {
      return tt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Fe,
    useEffect: Pr,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Ai(
        4194308,
        4,
        af.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return Ai(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Ai(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = tt();
      t = t === void 0 ? null : t;
      var a = e();
      if (Zn) {
        an(!0);
        try {
          e();
        } finally {
          an(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = tt();
      if (n !== void 0) {
        var u = n(t);
        if (Zn) {
          an(!0);
          try {
            n(t);
          } finally {
            an(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, a.queue = e, e = e.dispatch = pg.bind(
        null,
        ae,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = tt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Es(e);
      var t = e.queue, n = pf.bind(null, ae, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: As,
    useDeferredValue: function(e, t) {
      var n = tt();
      return ws(n, e, t);
    },
    useTransition: function() {
      var e = Es(!1);
      return e = of.bind(
        null,
        ae,
        e.queue,
        !0,
        !1
      ), tt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = ae, u = tt();
      if (fe) {
        if (n === void 0)
          throw Error(o(407));
        n = n();
      } else {
        if (n = t(), _e === null)
          throw Error(o(349));
        (ce & 127) !== 0 || jr(a, t, n);
      }
      u.memoizedState = n;
      var c = { value: n, getSnapshot: t };
      return u.queue = c, Pr(qr.bind(null, a, c, e), [
        e
      ]), a.flags |= 2048, _a(
        9,
        { destroy: void 0 },
        Lr.bind(
          null,
          a,
          c,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = tt(), t = _e.identifierPrefix;
      if (fe) {
        var n = Ht, a = $t;
        n = (a & ~(1 << 32 - dt(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Si++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = sg++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Ms,
    useFormState: Kr,
    useActionState: Kr,
    useOptimistic: function(e) {
      var t = tt();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = xs.bind(
        null,
        ae,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: vs,
    useCacheRefresh: function() {
      return tt().memoizedState = hg.bind(
        null,
        ae
      );
    },
    useEffectEvent: function(e) {
      var t = tt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((me & 2) !== 0)
          throw Error(o(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Os = {
    readContext: Fe,
    use: Ti,
    useCallback: uf,
    useContext: Fe,
    useEffect: _s,
    useImperativeHandle: lf,
    useInsertionEffect: tf,
    useLayoutEffect: nf,
    useMemo: sf,
    useReducer: _i,
    useRef: Ir,
    useState: function() {
      return _i(Zt);
    },
    useDebugValue: As,
    useDeferredValue: function(e, t) {
      var n = $e();
      return cf(
        n,
        be.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = _i(Zt)[0], t = $e().memoizedState;
      return [
        typeof e == "boolean" ? e : hl(e),
        t
      ];
    },
    useSyncExternalStore: Hr,
    useId: df,
    useHostTransitionStatus: Ms,
    useFormState: Jr,
    useActionState: Jr,
    useOptimistic: function(e, t) {
      var n = $e();
      return Yr(n, be, e, t);
    },
    useMemoCache: vs,
    useCacheRefresh: hf
  };
  Os.useEffectEvent = ef;
  var vf = {
    readContext: Fe,
    use: Ti,
    useCallback: uf,
    useContext: Fe,
    useEffect: _s,
    useImperativeHandle: lf,
    useInsertionEffect: tf,
    useLayoutEffect: nf,
    useMemo: sf,
    useReducer: Ss,
    useRef: Ir,
    useState: function() {
      return Ss(Zt);
    },
    useDebugValue: As,
    useDeferredValue: function(e, t) {
      var n = $e();
      return be === null ? ws(n, e, t) : cf(
        n,
        be.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ss(Zt)[0], t = $e().memoizedState;
      return [
        typeof e == "boolean" ? e : hl(e),
        t
      ];
    },
    useSyncExternalStore: Hr,
    useId: df,
    useHostTransitionStatus: Ms,
    useFormState: Wr,
    useActionState: Wr,
    useOptimistic: function(e, t) {
      var n = $e();
      return be !== null ? Yr(n, be, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: vs,
    useCacheRefresh: hf
  };
  vf.useEffectEvent = ef;
  function Rs(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : E({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Us = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = bt(), u = dn(a);
      u.payload = t, n != null && (u.callback = n), t = hn(e, u, a), t !== null && (ct(t, e, a), ol(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = bt(), u = dn(a);
      u.tag = 1, u.payload = t, n != null && (u.callback = n), t = hn(e, u, a), t !== null && (ct(t, e, a), ol(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = bt(), a = dn(n);
      a.tag = 2, t != null && (a.callback = t), t = hn(e, a, n), t !== null && (ct(t, e, n), ol(t, e, n));
    }
  };
  function bf(e, t, n, a, u, c, d) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, c, d) : t.prototype && t.prototype.isPureReactComponent ? !tl(n, a) || !tl(u, c) : !0;
  }
  function Sf(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && Us.enqueueReplaceState(t, t.state, null);
  }
  function Kn(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = E({}, n));
      for (var u in e)
        n[u] === void 0 && (n[u] = e[u]);
    }
    return n;
  }
  function Ef(e) {
    li(e);
  }
  function Tf(e) {
    console.error(e);
  }
  function _f(e) {
    li(e);
  }
  function Mi(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Af(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Cs(e, t, n) {
    return n = dn(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Mi(e, t);
    }, n;
  }
  function wf(e) {
    return e = dn(e), e.tag = 3, e;
  }
  function zf(e, t, n, a) {
    var u = n.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var c = a.value;
      e.payload = function() {
        return u(c);
      }, e.callback = function() {
        Af(t, n, a);
      };
    }
    var d = n.stateNode;
    d !== null && typeof d.componentDidCatch == "function" && (e.callback = function() {
      Af(t, n, a), typeof u != "function" && (bn === null ? bn = /* @__PURE__ */ new Set([this]) : bn.add(this));
      var p = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: p !== null ? p : ""
      });
    });
  }
  function mg(e, t, n, a, u) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && ma(
        t,
        n,
        u,
        !0
      ), n = mt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
            return xt === null ? qi() : n.alternate === null && Re === 0 && (Re = 3), n.flags &= -257, n.flags |= 65536, n.lanes = u, a === pi ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), ac(e, a, u)), !1;
          case 22:
            return n.flags |= 65536, a === pi ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), ac(e, a, u)), !1;
        }
        throw Error(o(435, n.tag));
      }
      return ac(e, a, u), qi(), !1;
    }
    if (fe)
      return t = mt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Wu && (e = Error(o(422), { cause: a }), ll(At(e, n)))) : (a !== Wu && (t = Error(o(423), {
        cause: a
      }), ll(
        At(t, n)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, a = At(a, n), u = Cs(
        e.stateNode,
        a,
        u
      ), cs(e, u), Re !== 4 && (Re = 2)), !1;
    var c = Error(o(520), { cause: a });
    if (c = At(c, n), _l === null ? _l = [c] : _l.push(c), Re !== 4 && (Re = 2), t === null) return !0;
    a = At(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = u & -u, n.lanes |= e, e = Cs(n.stateNode, a, e), cs(n, e), !1;
        case 1:
          if (t = n.type, c = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (bn === null || !bn.has(c))))
            return n.flags |= 65536, u &= -u, n.lanes |= u, u = wf(u), zf(
              u,
              e,
              n,
              a
            ), cs(n, u), !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Ds = Error(o(461)), qe = !1;
  function We(e, t, n, a) {
    t.child = e === null ? Or(t, null, n, a) : kn(
      t,
      e.child,
      n,
      a
    );
  }
  function Mf(e, t, n, a, u) {
    n = n.render;
    var c = t.ref;
    if ("ref" in a) {
      var d = {};
      for (var p in a)
        p !== "ref" && (d[p] = a[p]);
    } else d = a;
    return Yn(t), a = ps(
      e,
      t,
      n,
      d,
      c,
      u
    ), p = ms(), e !== null && !qe ? (gs(e, t, u), Kt(e, t, u)) : (fe && p && Ju(t), t.flags |= 1, We(e, t, a, u), t.child);
  }
  function xf(e, t, n, a, u) {
    if (e === null) {
      var c = n.type;
      return typeof c == "function" && !ku(c) && c.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = c, Of(
        e,
        t,
        c,
        a,
        u
      )) : (e = ci(
        n.type,
        null,
        a,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, !Gs(e, u)) {
      var d = c.memoizedProps;
      if (n = n.compare, n = n !== null ? n : tl, n(d, a) && e.ref === t.ref)
        return Kt(e, t, u);
    }
    return t.flags |= 1, e = Yt(c, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Of(e, t, n, a, u) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (tl(c, a) && e.ref === t.ref)
        if (qe = !1, t.pendingProps = a = c, Gs(e, u))
          (e.flags & 131072) !== 0 && (qe = !0);
        else
          return t.lanes = e.lanes, Kt(e, t, u);
    }
    return Ns(
      e,
      t,
      n,
      a,
      u
    );
  }
  function Rf(e, t, n, a) {
    var u = a.children, c = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~c;
        } else a = 0, t.child = null;
        return Uf(
          e,
          t,
          c,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && di(
          t,
          c !== null ? c.cachePool : null
        ), c !== null ? Cr(t, c) : rs(), Dr(t);
      else
        return a = t.lanes = 536870912, Uf(
          e,
          t,
          c !== null ? c.baseLanes | n : n,
          n,
          a
        );
    } else
      c !== null ? (di(t, c.cachePool), Cr(t, c), mn(), t.memoizedState = null) : (e !== null && di(t, null), rs(), mn());
    return We(e, t, u, n), t.child;
  }
  function gl(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Uf(e, t, n, a, u) {
    var c = ls();
    return c = c === null ? null : { parent: je._currentValue, pool: c }, t.memoizedState = {
      baseLanes: n,
      cachePool: c
    }, e !== null && di(t, null), rs(), Dr(t), e !== null && ma(e, t, a, !0), t.childLanes = u, null;
  }
  function xi(e, t) {
    return t = Ri(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Cf(e, t, n) {
    return kn(t, e.child, null, n), e = xi(t, t.pendingProps), e.flags |= 2, gt(t), t.memoizedState = null, e;
  }
  function gg(e, t, n) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (fe) {
        if (a.mode === "hidden")
          return e = xi(t, a), t.lanes = 536870912, gl(null, e);
        if (ds(t), (e = we) ? (e = Vd(
          e,
          Mt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: sn !== null ? { id: $t, overflow: Ht } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = pr(e), n.return = t, t.child = n, Je = t, we = null)) : e = null, e === null) throw on(t);
        return t.lanes = 536870912, null;
      }
      return xi(t, a);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var d = c.dehydrated;
      if (ds(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Cf(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (qe || ma(e, t, n, !1), u = (n & e.childLanes) !== 0, qe || u) {
        if (a = _e, a !== null && (d = Eo(a, n), d !== 0 && d !== c.retryLane))
          throw c.retryLane = d, Ln(e, d), ct(a, e, d), Ds;
        qi(), t = Cf(
          e,
          t,
          n
        );
      } else
        e = c.treeContext, we = Ot(d.nextSibling), Je = t, fe = !0, cn = null, Mt = !1, e !== null && yr(t, e), t = xi(t, a), t.flags |= 4096;
      return t;
    }
    return e = Yt(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Oi(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(o(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function Ns(e, t, n, a, u) {
    return Yn(t), n = ps(
      e,
      t,
      n,
      a,
      void 0,
      u
    ), a = ms(), e !== null && !qe ? (gs(e, t, u), Kt(e, t, u)) : (fe && a && Ju(t), t.flags |= 1, We(e, t, n, u), t.child);
  }
  function Df(e, t, n, a, u, c) {
    return Yn(t), t.updateQueue = null, n = $r(
      t,
      a,
      n,
      u
    ), Nr(e), a = ms(), e !== null && !qe ? (gs(e, t, c), Kt(e, t, c)) : (fe && a && Ju(t), t.flags |= 1, We(e, t, n, c), t.child);
  }
  function Nf(e, t, n, a, u) {
    if (Yn(t), t.stateNode === null) {
      var c = fa, d = n.contextType;
      typeof d == "object" && d !== null && (c = Fe(d)), c = new n(a, c), t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = Us, t.stateNode = c, c._reactInternals = t, c = t.stateNode, c.props = a, c.state = t.memoizedState, c.refs = {}, us(t), d = n.contextType, c.context = typeof d == "object" && d !== null ? Fe(d) : fa, c.state = t.memoizedState, d = n.getDerivedStateFromProps, typeof d == "function" && (Rs(
        t,
        n,
        d,
        a
      ), c.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (d = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), d !== c.state && Us.enqueueReplaceState(c, c.state, null), fl(t, a, c, u), rl(), c.state = t.memoizedState), typeof c.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      c = t.stateNode;
      var p = t.memoizedProps, v = Kn(n, p);
      c.props = v;
      var z = c.context, C = n.contextType;
      d = fa, typeof C == "object" && C !== null && (d = Fe(C));
      var H = n.getDerivedStateFromProps;
      C = typeof H == "function" || typeof c.getSnapshotBeforeUpdate == "function", p = t.pendingProps !== p, C || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (p || z !== d) && Sf(
        t,
        c,
        a,
        d
      ), fn = !1;
      var M = t.memoizedState;
      c.state = M, fl(t, a, c, u), rl(), z = t.memoizedState, p || M !== z || fn ? (typeof H == "function" && (Rs(
        t,
        n,
        H,
        a
      ), z = t.memoizedState), (v = fn || bf(
        t,
        n,
        v,
        a,
        M,
        z,
        d
      )) ? (C || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = z), c.props = a, c.state = z, c.context = d, a = v) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      c = t.stateNode, ss(e, t), d = t.memoizedProps, C = Kn(n, d), c.props = C, H = t.pendingProps, M = c.context, z = n.contextType, v = fa, typeof z == "object" && z !== null && (v = Fe(z)), p = n.getDerivedStateFromProps, (z = typeof p == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (d !== H || M !== v) && Sf(
        t,
        c,
        a,
        v
      ), fn = !1, M = t.memoizedState, c.state = M, fl(t, a, c, u), rl();
      var O = t.memoizedState;
      d !== H || M !== O || fn || e !== null && e.dependencies !== null && ri(e.dependencies) ? (typeof p == "function" && (Rs(
        t,
        n,
        p,
        a
      ), O = t.memoizedState), (C = fn || bf(
        t,
        n,
        C,
        a,
        M,
        O,
        v
      ) || e !== null && e.dependencies !== null && ri(e.dependencies)) ? (z || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(a, O, v), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        a,
        O,
        v
      )), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = O), c.props = a, c.state = O, c.context = v, a = C) : (typeof c.componentDidUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return c = a, Oi(e, t), a = (t.flags & 128) !== 0, c || a ? (c = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : c.render(), t.flags |= 1, e !== null && a ? (t.child = kn(
      t,
      e.child,
      null,
      u
    ), t.child = kn(
      t,
      null,
      n,
      u
    )) : We(e, t, n, u), t.memoizedState = c.state, e = t.child) : e = Kt(
      e,
      t,
      u
    ), e;
  }
  function $f(e, t, n, a) {
    return Bn(), t.flags |= 256, We(e, t, n, a), t.child;
  }
  var $s = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Hs(e) {
    return { baseLanes: e, cachePool: _r() };
  }
  function js(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= vt), e;
  }
  function Hf(e, t, n) {
    var a = t.pendingProps, u = !1, c = (t.flags & 128) !== 0, d;
    if ((d = c) || (d = e !== null && e.memoizedState === null ? !1 : (Ne.current & 2) !== 0), d && (u = !0, t.flags &= -129), d = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (fe) {
        if (u ? pn(t) : mn(), (e = we) ? (e = Vd(
          e,
          Mt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: sn !== null ? { id: $t, overflow: Ht } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = pr(e), n.return = t, t.child = n, Je = t, we = null)) : e = null, e === null) throw on(t);
        return bc(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var p = a.children;
      return a = a.fallback, u ? (mn(), u = t.mode, p = Ri(
        { mode: "hidden", children: p },
        u
      ), a = qn(
        a,
        u,
        n,
        null
      ), p.return = t, a.return = t, p.sibling = a, t.child = p, a = t.child, a.memoizedState = Hs(n), a.childLanes = js(
        e,
        d,
        n
      ), t.memoizedState = $s, gl(null, a)) : (pn(t), Ls(t, p));
    }
    var v = e.memoizedState;
    if (v !== null && (p = v.dehydrated, p !== null)) {
      if (c)
        t.flags & 256 ? (pn(t), t.flags &= -257, t = qs(
          e,
          t,
          n
        )) : t.memoizedState !== null ? (mn(), t.child = e.child, t.flags |= 128, t = null) : (mn(), p = a.fallback, u = t.mode, a = Ri(
          { mode: "visible", children: a.children },
          u
        ), p = qn(
          p,
          u,
          n,
          null
        ), p.flags |= 2, a.return = t, p.return = t, a.sibling = p, t.child = a, kn(
          t,
          e.child,
          null,
          n
        ), a = t.child, a.memoizedState = Hs(n), a.childLanes = js(
          e,
          d,
          n
        ), t.memoizedState = $s, t = gl(null, a));
      else if (pn(t), bc(p)) {
        if (d = p.nextSibling && p.nextSibling.dataset, d) var z = d.dgst;
        d = z, a = Error(o(419)), a.stack = "", a.digest = d, ll({ value: a, source: null, stack: null }), t = qs(
          e,
          t,
          n
        );
      } else if (qe || ma(e, t, n, !1), d = (n & e.childLanes) !== 0, qe || d) {
        if (d = _e, d !== null && (a = Eo(d, n), a !== 0 && a !== v.retryLane))
          throw v.retryLane = a, Ln(e, a), ct(d, e, a), Ds;
        vc(p) || qi(), t = qs(
          e,
          t,
          n
        );
      } else
        vc(p) ? (t.flags |= 192, t.child = e.child, t = null) : (e = v.treeContext, we = Ot(
          p.nextSibling
        ), Je = t, fe = !0, cn = null, Mt = !1, e !== null && yr(t, e), t = Ls(
          t,
          a.children
        ), t.flags |= 4096);
      return t;
    }
    return u ? (mn(), p = a.fallback, u = t.mode, v = e.child, z = v.sibling, a = Yt(v, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = v.subtreeFlags & 65011712, z !== null ? p = Yt(
      z,
      p
    ) : (p = qn(
      p,
      u,
      n,
      null
    ), p.flags |= 2), p.return = t, a.return = t, a.sibling = p, t.child = a, gl(null, a), a = t.child, p = e.child.memoizedState, p === null ? p = Hs(n) : (u = p.cachePool, u !== null ? (v = je._currentValue, u = u.parent !== v ? { parent: v, pool: v } : u) : u = _r(), p = {
      baseLanes: p.baseLanes | n,
      cachePool: u
    }), a.memoizedState = p, a.childLanes = js(
      e,
      d,
      n
    ), t.memoizedState = $s, gl(e.child, a)) : (pn(t), n = e.child, e = n.sibling, n = Yt(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (d = t.deletions, d === null ? (t.deletions = [e], t.flags |= 16) : d.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function Ls(e, t) {
    return t = Ri(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Ri(e, t) {
    return e = pt(22, e, null, t), e.lanes = 0, e;
  }
  function qs(e, t, n) {
    return kn(t, e.child, null, n), e = Ls(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function jf(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), es(e.return, t, n);
  }
  function Bs(e, t, n, a, u, c) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: u,
      treeForkCount: c
    } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = a, d.tail = n, d.tailMode = u, d.treeForkCount = c);
  }
  function Lf(e, t, n) {
    var a = t.pendingProps, u = a.revealOrder, c = a.tail;
    a = a.children;
    var d = Ne.current, p = (d & 2) !== 0;
    if (p ? (d = d & 1 | 2, t.flags |= 128) : d &= 1, L(Ne, d), We(e, t, a, n), a = fe ? al : 0, !p && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && jf(e, n, t);
        else if (e.tag === 19)
          jf(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (u) {
      case "forwards":
        for (n = t.child, u = null; n !== null; )
          e = n.alternate, e !== null && vi(e) === null && (u = n), n = n.sibling;
        n = u, n === null ? (u = t.child, t.child = null) : (u = n.sibling, n.sibling = null), Bs(
          t,
          !1,
          u,
          n,
          c,
          a
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (n = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && vi(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = n, n = u, u = e;
        }
        Bs(
          t,
          !0,
          n,
          null,
          c,
          a
        );
        break;
      case "together":
        Bs(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Kt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), vn |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (ma(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = Yt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = Yt(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Gs(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ri(e)));
  }
  function yg(e, t, n) {
    switch (t.tag) {
      case 3:
        Ze(t, t.stateNode.containerInfo), rn(t, je, e.memoizedState.cache), Bn();
        break;
      case 27:
      case 5:
        Ya(t);
        break;
      case 4:
        Ze(t, t.stateNode.containerInfo);
        break;
      case 10:
        rn(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, ds(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null)
          return a.dehydrated !== null ? (pn(t), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Hf(e, t, n) : (pn(t), e = Kt(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        pn(t);
        break;
      case 19:
        var u = (e.flags & 128) !== 0;
        if (a = (n & t.childLanes) !== 0, a || (ma(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), u) {
          if (a)
            return Lf(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), L(Ne, Ne.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Rf(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        rn(t, je, e.memoizedState.cache);
    }
    return Kt(e, t, n);
  }
  function qf(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        qe = !0;
      else {
        if (!Gs(e, n) && (t.flags & 128) === 0)
          return qe = !1, yg(
            e,
            t,
            n
          );
        qe = (e.flags & 131072) !== 0;
      }
    else
      qe = !1, fe && (t.flags & 1048576) !== 0 && gr(t, al, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Vn(t.elementType), t.type = e, typeof e == "function")
            ku(e) ? (a = Kn(e, a), t.tag = 1, t = Nf(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = Ns(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === ie) {
                t.tag = 11, t = Mf(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (u === te) {
                t.tag = 14, t = xf(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              }
            }
            throw t = Ye(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return Ns(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, u = Kn(
          a,
          t.pendingProps
        ), Nf(
          e,
          t,
          a,
          u,
          n
        );
      case 3:
        e: {
          if (Ze(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          a = t.pendingProps;
          var c = t.memoizedState;
          u = c.element, ss(e, t), fl(t, a, null, n);
          var d = t.memoizedState;
          if (a = d.cache, rn(t, je, a), a !== c.cache && ts(
            t,
            [je],
            n,
            !0
          ), rl(), a = d.element, c.isDehydrated)
            if (c = {
              element: a,
              isDehydrated: !1,
              cache: d.cache
            }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
              t = $f(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== u) {
              u = At(
                Error(o(424)),
                t
              ), ll(u), t = $f(
                e,
                t,
                a,
                n
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (we = Ot(e.firstChild), Je = t, fe = !0, cn = null, Mt = !0, n = Or(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 4096, n = n.sibling;
            }
          else {
            if (Bn(), a === u) {
              t = Kt(
                e,
                t,
                n
              );
              break e;
            }
            We(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Oi(e, t), e === null ? (n = Fd(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : fe || (n = t.type, e = t.pendingProps, a = ki(
          P.current
        ).createElement(n), a[Ke] = t, a[nt] = e, Ie(a, n, e), Qe(a), t.stateNode = a) : t.memoizedState = Fd(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Ya(t), e === null && fe && (a = t.stateNode = Zd(
          t.type,
          t.pendingProps,
          P.current
        ), Je = t, Mt = !0, u = we, _n(t.type) ? (Sc = u, we = Ot(a.firstChild)) : we = u), We(
          e,
          t,
          t.pendingProps.children,
          n
        ), Oi(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && fe && ((u = a = we) && (a = Zg(
          a,
          t.type,
          t.pendingProps,
          Mt
        ), a !== null ? (t.stateNode = a, Je = t, we = Ot(a.firstChild), Mt = !1, u = !0) : u = !1), u || on(t)), Ya(t), u = t.type, c = t.pendingProps, d = e !== null ? e.memoizedProps : null, a = c.children, mc(u, c) ? a = null : d !== null && mc(u, d) && (t.flags |= 32), t.memoizedState !== null && (u = ps(
          e,
          t,
          cg,
          null,
          null,
          n
        ), Ul._currentValue = u), Oi(e, t), We(e, t, a, n), t.child;
      case 6:
        return e === null && fe && ((e = n = we) && (n = Kg(
          n,
          t.pendingProps,
          Mt
        ), n !== null ? (t.stateNode = n, Je = t, we = null, e = !0) : e = !1), e || on(t)), null;
      case 13:
        return Hf(e, t, n);
      case 4:
        return Ze(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = kn(
          t,
          null,
          a,
          n
        ) : We(e, t, a, n), t.child;
      case 11:
        return Mf(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return We(
          e,
          t,
          t.pendingProps,
          n
        ), t.child;
      case 8:
        return We(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return We(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return a = t.pendingProps, rn(t, t.type, a.value), We(e, t, a.children, n), t.child;
      case 9:
        return u = t.type._context, a = t.pendingProps.children, Yn(t), u = Fe(u), a = a(u), t.flags |= 1, We(e, t, a, n), t.child;
      case 14:
        return xf(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Of(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Lf(e, t, n);
      case 31:
        return gg(e, t, n);
      case 22:
        return Rf(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Yn(t), a = Fe(je), e === null ? (u = ls(), u === null && (u = _e, c = ns(), u.pooledCache = c, c.refCount++, c !== null && (u.pooledCacheLanes |= n), u = c), t.memoizedState = { parent: a, cache: u }, us(t), rn(t, je, u)) : ((e.lanes & n) !== 0 && (ss(e, t), fl(t, null, null, n), rl()), u = e.memoizedState, c = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), rn(t, je, a)) : (a = c.cache, rn(t, je, a), a !== u.cache && ts(
          t,
          [je],
          n,
          !0
        ))), We(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function Jt(e) {
    e.flags |= 4;
  }
  function Ys(e, t, n, a, u) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (dd()) e.flags |= 8192;
        else
          throw Qn = pi, is;
    } else e.flags &= -16777217;
  }
  function Bf(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !th(t))
      if (dd()) e.flags |= 8192;
      else
        throw Qn = pi, is;
  }
  function Ui(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? vo() : 536870912, e.lanes |= t, Ma |= t);
  }
  function yl(e, t) {
    if (!fe)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
          break;
        case "collapsed":
          n = e.tail;
          for (var a = null; n !== null; )
            n.alternate !== null && (a = n), n = n.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
      }
  }
  function ze(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var u = e.child; u !== null; )
        n |= u.lanes | u.childLanes, a |= u.subtreeFlags & 65011712, a |= u.flags & 65011712, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        n |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function vg(e, t, n) {
    var a = t.pendingProps;
    switch (Fu(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return ze(t), null;
      case 1:
        return ze(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Qt(je), De(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (pa(t) ? Jt(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Iu())), ze(t), null;
      case 26:
        var u = t.type, c = t.memoizedState;
        return e === null ? (Jt(t), c !== null ? (ze(t), Bf(t, c)) : (ze(t), Ys(
          t,
          u,
          null,
          a,
          n
        ))) : c ? c !== e.memoizedState ? (Jt(t), ze(t), Bf(t, c)) : (ze(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Jt(t), ze(t), Ys(
          t,
          u,
          e,
          a,
          n
        )), null;
      case 27:
        if (Yl(t), n = P.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Jt(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return ze(t), null;
          }
          e = q.current, pa(t) ? vr(t) : (e = Zd(u, a, n), t.stateNode = e, Jt(t));
        }
        return ze(t), null;
      case 5:
        if (Yl(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Jt(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return ze(t), null;
          }
          if (c = q.current, pa(t))
            vr(t);
          else {
            var d = ki(
              P.current
            );
            switch (c) {
              case 1:
                c = d.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                c = d.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    c = d.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    c = d.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    c = d.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(
                      c.firstChild
                    );
                    break;
                  case "select":
                    c = typeof a.is == "string" ? d.createElement("select", {
                      is: a.is
                    }) : d.createElement("select"), a.multiple ? c.multiple = !0 : a.size && (c.size = a.size);
                    break;
                  default:
                    c = typeof a.is == "string" ? d.createElement(u, { is: a.is }) : d.createElement(u);
                }
            }
            c[Ke] = t, c[nt] = a;
            e: for (d = t.child; d !== null; ) {
              if (d.tag === 5 || d.tag === 6)
                c.appendChild(d.stateNode);
              else if (d.tag !== 4 && d.tag !== 27 && d.child !== null) {
                d.child.return = d, d = d.child;
                continue;
              }
              if (d === t) break e;
              for (; d.sibling === null; ) {
                if (d.return === null || d.return === t)
                  break e;
                d = d.return;
              }
              d.sibling.return = d.return, d = d.sibling;
            }
            t.stateNode = c;
            e: switch (Ie(c, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Jt(t);
          }
        }
        return ze(t), Ys(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Jt(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = P.current, pa(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, u = Je, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            e[Ke] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Hd(e.nodeValue, n)), e || on(t, !0);
          } else
            e = ki(e).createTextNode(
              a
            ), e[Ke] = t, t.stateNode = e;
        }
        return ze(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = pa(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[Ke] = t;
            } else
              Bn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ze(t), e = !1;
          } else
            n = Iu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (gt(t), t) : (gt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return ze(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = pa(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[Ke] = t;
            } else
              Bn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ze(t), u = !1;
          } else
            u = Iu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (gt(t), t) : (gt(t), null);
        }
        return gt(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), c = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (c = a.memoizedState.cachePool.pool), c !== u && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Ui(t, t.updateQueue), ze(t), null);
      case 4:
        return De(), e === null && rc(t.stateNode.containerInfo), ze(t), null;
      case 10:
        return Qt(t.type), ze(t), null;
      case 19:
        if (D(Ne), a = t.memoizedState, a === null) return ze(t), null;
        if (u = (t.flags & 128) !== 0, c = a.rendering, c === null)
          if (u) yl(a, !1);
          else {
            if (Re !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (c = vi(e), c !== null) {
                  for (t.flags |= 128, yl(a, !1), e = c.updateQueue, t.updateQueue = e, Ui(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    hr(n, e), n = n.sibling;
                  return L(
                    Ne,
                    Ne.current & 1 | 2
                  ), fe && Xt(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && rt() > Hi && (t.flags |= 128, u = !0, yl(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = vi(c), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, Ui(t, e), yl(a, !0), a.tail === null && a.tailMode === "hidden" && !c.alternate && !fe)
                return ze(t), null;
            } else
              2 * rt() - a.renderingStartTime > Hi && n !== 536870912 && (t.flags |= 128, u = !0, yl(a, !1), t.lanes = 4194304);
          a.isBackwards ? (c.sibling = t.child, t.child = c) : (e = a.last, e !== null ? e.sibling = c : t.child = c, a.last = c);
        }
        return a.tail !== null ? (e = a.tail, a.rendering = e, a.tail = e.sibling, a.renderingStartTime = rt(), e.sibling = null, n = Ne.current, L(
          Ne,
          u ? n & 1 | 2 : n & 1
        ), fe && Xt(t, a.treeForkCount), e) : (ze(t), null);
      case 22:
      case 23:
        return gt(t), fs(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (ze(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ze(t), n = t.updateQueue, n !== null && Ui(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && D(Xn), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Qt(je), ze(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function bg(e, t) {
    switch (Fu(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Qt(je), De(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Yl(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (gt(t), t.alternate === null)
            throw Error(o(340));
          Bn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (gt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          Bn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return D(Ne), null;
      case 4:
        return De(), null;
      case 10:
        return Qt(t.type), null;
      case 22:
      case 23:
        return gt(t), fs(), e !== null && D(Xn), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Qt(je), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Gf(e, t) {
    switch (Fu(t), t.tag) {
      case 3:
        Qt(je), De();
        break;
      case 26:
      case 27:
      case 5:
        Yl(t);
        break;
      case 4:
        De();
        break;
      case 31:
        t.memoizedState !== null && gt(t);
        break;
      case 13:
        gt(t);
        break;
      case 19:
        D(Ne);
        break;
      case 10:
        Qt(t.type);
        break;
      case 22:
      case 23:
        gt(t), fs(), e !== null && D(Xn);
        break;
      case 24:
        Qt(je);
    }
  }
  function vl(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        n = u;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var c = n.create, d = n.inst;
            a = c(), d.destroy = a;
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (p) {
      ve(t, t.return, p);
    }
  }
  function gn(e, t, n) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var c = u.next;
        a = c;
        do {
          if ((a.tag & e) === e) {
            var d = a.inst, p = d.destroy;
            if (p !== void 0) {
              d.destroy = void 0, u = t;
              var v = n, z = p;
              try {
                z();
              } catch (C) {
                ve(
                  u,
                  v,
                  C
                );
              }
            }
          }
          a = a.next;
        } while (a !== c);
      }
    } catch (C) {
      ve(t, t.return, C);
    }
  }
  function Yf(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Ur(t, n);
      } catch (a) {
        ve(e, e.return, a);
      }
    }
  }
  function Xf(e, t, n) {
    n.props = Kn(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      ve(e, t, a);
    }
  }
  function bl(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(a) : n.current = a;
      }
    } catch (u) {
      ve(e, t, u);
    }
  }
  function jt(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          ve(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (u) {
          ve(e, t, u);
        }
      else n.current = null;
  }
  function Vf(e) {
    var t = e.type, n = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break e;
        case "img":
          n.src ? a.src = n.src : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (u) {
      ve(e, e.return, u);
    }
  }
  function Xs(e, t, n) {
    try {
      var a = e.stateNode;
      Gg(a, e.type, n, t), a[nt] = t;
    } catch (u) {
      ve(e, e.return, u);
    }
  }
  function Qf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && _n(e.type) || e.tag === 4;
  }
  function Vs(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Qf(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && _n(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Qs(e, t, n) {
    var a = e.tag;
    if (a === 5 || a === 6)
      e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Bt));
    else if (a !== 4 && (a === 27 && _n(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null))
      for (Qs(e, t, n), e = e.sibling; e !== null; )
        Qs(e, t, n), e = e.sibling;
  }
  function Ci(e, t, n) {
    var a = e.tag;
    if (a === 5 || a === 6)
      e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (a !== 4 && (a === 27 && _n(e.type) && (n = e.stateNode), e = e.child, e !== null))
      for (Ci(e, t, n), e = e.sibling; e !== null; )
        Ci(e, t, n), e = e.sibling;
  }
  function kf(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Ie(t, a, n), t[Ke] = e, t[nt] = n;
    } catch (c) {
      ve(e, e.return, c);
    }
  }
  var Ft = !1, Be = !1, ks = !1, Zf = typeof WeakSet == "function" ? WeakSet : Set, ke = null;
  function Sg(e, t) {
    if (e = e.containerInfo, hc = Pi, e = lr(e), qu(e)) {
      if ("selectionStart" in e)
        var n = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          n = (n = e.ownerDocument) && n.defaultView || window;
          var a = n.getSelection && n.getSelection();
          if (a && a.rangeCount !== 0) {
            n = a.anchorNode;
            var u = a.anchorOffset, c = a.focusNode;
            a = a.focusOffset;
            try {
              n.nodeType, c.nodeType;
            } catch {
              n = null;
              break e;
            }
            var d = 0, p = -1, v = -1, z = 0, C = 0, H = e, M = null;
            t: for (; ; ) {
              for (var O; H !== n || u !== 0 && H.nodeType !== 3 || (p = d + u), H !== c || a !== 0 && H.nodeType !== 3 || (v = d + a), H.nodeType === 3 && (d += H.nodeValue.length), (O = H.firstChild) !== null; )
                M = H, H = O;
              for (; ; ) {
                if (H === e) break t;
                if (M === n && ++z === u && (p = d), M === c && ++C === a && (v = d), (O = H.nextSibling) !== null) break;
                H = M, M = H.parentNode;
              }
              H = O;
            }
            n = p === -1 || v === -1 ? null : { start: p, end: v };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (pc = { focusedElem: e, selectionRange: n }, Pi = !1, ke = t; ke !== null; )
      if (t = ke, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, ke = e;
      else
        for (; ke !== null; ) {
          switch (t = ke, c = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (n = 0; n < e.length; n++)
                  u = e[n], u.ref.impl = u.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && c !== null) {
                e = void 0, n = t, u = c.memoizedProps, c = c.memoizedState, a = n.stateNode;
                try {
                  var V = Kn(
                    n.type,
                    u
                  );
                  e = a.getSnapshotBeforeUpdate(
                    V,
                    c
                  ), a.__reactInternalSnapshotBeforeUpdate = e;
                } catch (W) {
                  ve(
                    n,
                    n.return,
                    W
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9)
                  yc(e);
                else if (n === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      yc(e);
                      break;
                    default:
                      e.textContent = "";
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
              if ((e & 1024) !== 0) throw Error(o(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, ke = e;
            break;
          }
          ke = t.return;
        }
  }
  function Kf(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        It(e, n), a & 4 && vl(5, n);
        break;
      case 1:
        if (It(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (d) {
              ve(n, n.return, d);
            }
          else {
            var u = Kn(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                u,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (d) {
              ve(
                n,
                n.return,
                d
              );
            }
          }
        a & 64 && Yf(n), a & 512 && bl(n, n.return);
        break;
      case 3:
        if (It(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
          if (t = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            Ur(e, t);
          } catch (d) {
            ve(n, n.return, d);
          }
        }
        break;
      case 27:
        t === null && a & 4 && kf(n);
      case 26:
      case 5:
        It(e, n), t === null && a & 4 && Vf(n), a & 512 && bl(n, n.return);
        break;
      case 12:
        It(e, n);
        break;
      case 31:
        It(e, n), a & 4 && Wf(e, n);
        break;
      case 13:
        It(e, n), a & 4 && If(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Og.bind(
          null,
          n
        ), Jg(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || Ft, !a) {
          t = t !== null && t.memoizedState !== null || Be, u = Ft;
          var c = Be;
          Ft = a, (Be = t) && !c ? Pt(
            e,
            n,
            (n.subtreeFlags & 8772) !== 0
          ) : It(e, n), Ft = u, Be = c;
        }
        break;
      case 30:
        break;
      default:
        It(e, n);
    }
  }
  function Jf(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Jf(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Tu(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Me = null, lt = !1;
  function Wt(e, t, n) {
    for (n = n.child; n !== null; )
      Ff(e, t, n), n = n.sibling;
  }
  function Ff(e, t, n) {
    if (ft && typeof ft.onCommitFiberUnmount == "function")
      try {
        ft.onCommitFiberUnmount(Xa, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Be || jt(n, t), Wt(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Be || jt(n, t);
        var a = Me, u = lt;
        _n(n.type) && (Me = n.stateNode, lt = !1), Wt(
          e,
          t,
          n
        ), xl(n.stateNode), Me = a, lt = u;
        break;
      case 5:
        Be || jt(n, t);
      case 6:
        if (a = Me, u = lt, Me = null, Wt(
          e,
          t,
          n
        ), Me = a, lt = u, Me !== null)
          if (lt)
            try {
              (Me.nodeType === 9 ? Me.body : Me.nodeName === "HTML" ? Me.ownerDocument.body : Me).removeChild(n.stateNode);
            } catch (c) {
              ve(
                n,
                t,
                c
              );
            }
          else
            try {
              Me.removeChild(n.stateNode);
            } catch (c) {
              ve(
                n,
                t,
                c
              );
            }
        break;
      case 18:
        Me !== null && (lt ? (e = Me, Yd(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), $a(e)) : Yd(Me, n.stateNode));
        break;
      case 4:
        a = Me, u = lt, Me = n.stateNode.containerInfo, lt = !0, Wt(
          e,
          t,
          n
        ), Me = a, lt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        gn(2, n, t), Be || gn(4, n, t), Wt(
          e,
          t,
          n
        );
        break;
      case 1:
        Be || (jt(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && Xf(
          n,
          t,
          a
        )), Wt(
          e,
          t,
          n
        );
        break;
      case 21:
        Wt(
          e,
          t,
          n
        );
        break;
      case 22:
        Be = (a = Be) || n.memoizedState !== null, Wt(
          e,
          t,
          n
        ), Be = a;
        break;
      default:
        Wt(
          e,
          t,
          n
        );
    }
  }
  function Wf(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        $a(e);
      } catch (n) {
        ve(t, t.return, n);
      }
    }
  }
  function If(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        $a(e);
      } catch (n) {
        ve(t, t.return, n);
      }
  }
  function Eg(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Zf()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Zf()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function Di(e, t) {
    var n = Eg(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var u = Rg.bind(null, e, a);
        a.then(u, u);
      }
    });
  }
  function it(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a], c = e, d = t, p = d;
        e: for (; p !== null; ) {
          switch (p.tag) {
            case 27:
              if (_n(p.type)) {
                Me = p.stateNode, lt = !1;
                break e;
              }
              break;
            case 5:
              Me = p.stateNode, lt = !1;
              break e;
            case 3:
            case 4:
              Me = p.stateNode.containerInfo, lt = !0;
              break e;
          }
          p = p.return;
        }
        if (Me === null) throw Error(o(160));
        Ff(c, d, u), Me = null, lt = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Pf(t, e), t = t.sibling;
  }
  var Ct = null;
  function Pf(e, t) {
    var n = e.alternate, a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        it(t, e), ut(e), a & 4 && (gn(3, e, e.return), vl(3, e), gn(5, e, e.return));
        break;
      case 1:
        it(t, e), ut(e), a & 512 && (Be || n === null || jt(n, n.return)), a & 64 && Ft && (e = e.updateQueue, e !== null && (a = e.callbacks, a !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? a : n.concat(a))));
        break;
      case 26:
        var u = Ct;
        if (it(t, e), ut(e), a & 512 && (Be || n === null || jt(n, n.return)), a & 4) {
          var c = n !== null ? n.memoizedState : null;
          if (a = e.memoizedState, n === null)
            if (a === null)
              if (e.stateNode === null) {
                e: {
                  a = e.type, n = e.memoizedProps, u = u.ownerDocument || u;
                  t: switch (a) {
                    case "title":
                      c = u.getElementsByTagName("title")[0], (!c || c[ka] || c[Ke] || c.namespaceURI === "http://www.w3.org/2000/svg" || c.hasAttribute("itemprop")) && (c = u.createElement(a), u.head.insertBefore(
                        c,
                        u.querySelector("head > title")
                      )), Ie(c, a, n), c[Ke] = e, Qe(c), a = c;
                      break e;
                    case "link":
                      var d = Pd(
                        "link",
                        "href",
                        u
                      ).get(a + (n.href || ""));
                      if (d) {
                        for (var p = 0; p < d.length; p++)
                          if (c = d[p], c.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && c.getAttribute("rel") === (n.rel == null ? null : n.rel) && c.getAttribute("title") === (n.title == null ? null : n.title) && c.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                            d.splice(p, 1);
                            break t;
                          }
                      }
                      c = u.createElement(a), Ie(c, a, n), u.head.appendChild(c);
                      break;
                    case "meta":
                      if (d = Pd(
                        "meta",
                        "content",
                        u
                      ).get(a + (n.content || ""))) {
                        for (p = 0; p < d.length; p++)
                          if (c = d[p], c.getAttribute("content") === (n.content == null ? null : "" + n.content) && c.getAttribute("name") === (n.name == null ? null : n.name) && c.getAttribute("property") === (n.property == null ? null : n.property) && c.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && c.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                            d.splice(p, 1);
                            break t;
                          }
                      }
                      c = u.createElement(a), Ie(c, a, n), u.head.appendChild(c);
                      break;
                    default:
                      throw Error(o(468, a));
                  }
                  c[Ke] = e, Qe(c), a = c;
                }
                e.stateNode = a;
              } else
                eh(
                  u,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = Id(
                u,
                a,
                e.memoizedProps
              );
          else
            c !== a ? (c === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : c.count--, a === null ? eh(
              u,
              e.type,
              e.stateNode
            ) : Id(
              u,
              a,
              e.memoizedProps
            )) : a === null && e.stateNode !== null && Xs(
              e,
              e.memoizedProps,
              n.memoizedProps
            );
        }
        break;
      case 27:
        it(t, e), ut(e), a & 512 && (Be || n === null || jt(n, n.return)), n !== null && a & 4 && Xs(
          e,
          e.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (it(t, e), ut(e), a & 512 && (Be || n === null || jt(n, n.return)), e.flags & 32) {
          u = e.stateNode;
          try {
            la(u, "");
          } catch (V) {
            ve(e, e.return, V);
          }
        }
        a & 4 && e.stateNode != null && (u = e.memoizedProps, Xs(
          e,
          u,
          n !== null ? n.memoizedProps : u
        )), a & 1024 && (ks = !0);
        break;
      case 6:
        if (it(t, e), ut(e), a & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          a = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = a;
          } catch (V) {
            ve(e, e.return, V);
          }
        }
        break;
      case 3:
        if (Ji = null, u = Ct, Ct = Zi(t.containerInfo), it(t, e), Ct = u, ut(e), a & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            $a(t.containerInfo);
          } catch (V) {
            ve(e, e.return, V);
          }
        ks && (ks = !1, ed(e));
        break;
      case 4:
        a = Ct, Ct = Zi(
          e.stateNode.containerInfo
        ), it(t, e), ut(e), Ct = a;
        break;
      case 12:
        it(t, e), ut(e);
        break;
      case 31:
        it(t, e), ut(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Di(e, a)));
        break;
      case 13:
        it(t, e), ut(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && ($i = rt()), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Di(e, a)));
        break;
      case 22:
        u = e.memoizedState !== null;
        var v = n !== null && n.memoizedState !== null, z = Ft, C = Be;
        if (Ft = z || u, Be = C || v, it(t, e), Be = C, Ft = z, ut(e), a & 8192)
          e: for (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, u && (n === null || v || Ft || Be || Jn(e)), n = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (n === null) {
                v = n = t;
                try {
                  if (c = v.stateNode, u)
                    d = c.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none";
                  else {
                    p = v.stateNode;
                    var H = v.memoizedProps.style, M = H != null && H.hasOwnProperty("display") ? H.display : null;
                    p.style.display = M == null || typeof M == "boolean" ? "" : ("" + M).trim();
                  }
                } catch (V) {
                  ve(v, v.return, V);
                }
              }
            } else if (t.tag === 6) {
              if (n === null) {
                v = t;
                try {
                  v.stateNode.nodeValue = u ? "" : v.memoizedProps;
                } catch (V) {
                  ve(v, v.return, V);
                }
              }
            } else if (t.tag === 18) {
              if (n === null) {
                v = t;
                try {
                  var O = v.stateNode;
                  u ? Xd(O, !0) : Xd(v.stateNode, !1);
                } catch (V) {
                  ve(v, v.return, V);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              n === t && (n = null), t = t.return;
            }
            n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
          }
        a & 4 && (a = e.updateQueue, a !== null && (n = a.retryQueue, n !== null && (a.retryQueue = null, Di(e, n))));
        break;
      case 19:
        it(t, e), ut(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Di(e, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        it(t, e), ut(e);
    }
  }
  function ut(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (Qf(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var u = n.stateNode, c = Vs(e);
            Ci(e, c, u);
            break;
          case 5:
            var d = n.stateNode;
            n.flags & 32 && (la(d, ""), n.flags &= -33);
            var p = Vs(e);
            Ci(e, p, d);
            break;
          case 3:
          case 4:
            var v = n.stateNode.containerInfo, z = Vs(e);
            Qs(
              e,
              z,
              v
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (C) {
        ve(e, e.return, C);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function ed(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        ed(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function It(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Kf(e, t.alternate, t), t = t.sibling;
  }
  function Jn(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          gn(4, t, t.return), Jn(t);
          break;
        case 1:
          jt(t, t.return);
          var n = t.stateNode;
          typeof n.componentWillUnmount == "function" && Xf(
            t,
            t.return,
            n
          ), Jn(t);
          break;
        case 27:
          xl(t.stateNode);
        case 26:
        case 5:
          jt(t, t.return), Jn(t);
          break;
        case 22:
          t.memoizedState === null && Jn(t);
          break;
        case 30:
          Jn(t);
          break;
        default:
          Jn(t);
      }
      e = e.sibling;
    }
  }
  function Pt(e, t, n) {
    for (n = n && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var a = t.alternate, u = e, c = t, d = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          Pt(
            u,
            c,
            n
          ), vl(4, c);
          break;
        case 1:
          if (Pt(
            u,
            c,
            n
          ), a = c, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (z) {
              ve(a, a.return, z);
            }
          if (a = c, u = a.updateQueue, u !== null) {
            var p = a.stateNode;
            try {
              var v = u.shared.hiddenCallbacks;
              if (v !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < v.length; u++)
                  Rr(v[u], p);
            } catch (z) {
              ve(a, a.return, z);
            }
          }
          n && d & 64 && Yf(c), bl(c, c.return);
          break;
        case 27:
          kf(c);
        case 26:
        case 5:
          Pt(
            u,
            c,
            n
          ), n && a === null && d & 4 && Vf(c), bl(c, c.return);
          break;
        case 12:
          Pt(
            u,
            c,
            n
          );
          break;
        case 31:
          Pt(
            u,
            c,
            n
          ), n && d & 4 && Wf(u, c);
          break;
        case 13:
          Pt(
            u,
            c,
            n
          ), n && d & 4 && If(u, c);
          break;
        case 22:
          c.memoizedState === null && Pt(
            u,
            c,
            n
          ), bl(c, c.return);
          break;
        case 30:
          break;
        default:
          Pt(
            u,
            c,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Zs(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && il(n));
  }
  function Ks(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && il(e));
  }
  function Dt(e, t, n, a) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        td(
          e,
          t,
          n,
          a
        ), t = t.sibling;
  }
  function td(e, t, n, a) {
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Dt(
          e,
          t,
          n,
          a
        ), u & 2048 && vl(9, t);
        break;
      case 1:
        Dt(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        Dt(
          e,
          t,
          n,
          a
        ), u & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && il(e)));
        break;
      case 12:
        if (u & 2048) {
          Dt(
            e,
            t,
            n,
            a
          ), e = t.stateNode;
          try {
            var c = t.memoizedProps, d = c.id, p = c.onPostCommit;
            typeof p == "function" && p(
              d,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (v) {
            ve(t, t.return, v);
          }
        } else
          Dt(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        Dt(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        Dt(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = t.stateNode, d = t.alternate, t.memoizedState !== null ? c._visibility & 2 ? Dt(
          e,
          t,
          n,
          a
        ) : Sl(e, t) : c._visibility & 2 ? Dt(
          e,
          t,
          n,
          a
        ) : (c._visibility |= 2, Aa(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), u & 2048 && Zs(d, t);
        break;
      case 24:
        Dt(
          e,
          t,
          n,
          a
        ), u & 2048 && Ks(t.alternate, t);
        break;
      default:
        Dt(
          e,
          t,
          n,
          a
        );
    }
  }
  function Aa(e, t, n, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var c = e, d = t, p = n, v = a, z = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          Aa(
            c,
            d,
            p,
            v,
            u
          ), vl(8, d);
          break;
        case 23:
          break;
        case 22:
          var C = d.stateNode;
          d.memoizedState !== null ? C._visibility & 2 ? Aa(
            c,
            d,
            p,
            v,
            u
          ) : Sl(
            c,
            d
          ) : (C._visibility |= 2, Aa(
            c,
            d,
            p,
            v,
            u
          )), u && z & 2048 && Zs(
            d.alternate,
            d
          );
          break;
        case 24:
          Aa(
            c,
            d,
            p,
            v,
            u
          ), u && z & 2048 && Ks(d.alternate, d);
          break;
        default:
          Aa(
            c,
            d,
            p,
            v,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Sl(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            Sl(n, a), u & 2048 && Zs(
              a.alternate,
              a
            );
            break;
          case 24:
            Sl(n, a), u & 2048 && Ks(a.alternate, a);
            break;
          default:
            Sl(n, a);
        }
        t = t.sibling;
      }
  }
  var El = 8192;
  function wa(e, t, n) {
    if (e.subtreeFlags & El)
      for (e = e.child; e !== null; )
        nd(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function nd(e, t, n) {
    switch (e.tag) {
      case 26:
        wa(
          e,
          t,
          n
        ), e.flags & El && e.memoizedState !== null && sy(
          n,
          Ct,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        wa(
          e,
          t,
          n
        );
        break;
      case 3:
      case 4:
        var a = Ct;
        Ct = Zi(e.stateNode.containerInfo), wa(
          e,
          t,
          n
        ), Ct = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = El, El = 16777216, wa(
          e,
          t,
          n
        ), El = a) : wa(
          e,
          t,
          n
        ));
        break;
      default:
        wa(
          e,
          t,
          n
        );
    }
  }
  function ad(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Tl(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          ke = a, id(
            a,
            e
          );
        }
      ad(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        ld(e), e = e.sibling;
  }
  function ld(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Tl(e), e.flags & 2048 && gn(9, e, e.return);
        break;
      case 3:
        Tl(e);
        break;
      case 12:
        Tl(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Ni(e)) : Tl(e);
        break;
      default:
        Tl(e);
    }
  }
  function Ni(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          ke = a, id(
            a,
            e
          );
        }
      ad(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          gn(8, t, t.return), Ni(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Ni(t));
          break;
        default:
          Ni(t);
      }
      e = e.sibling;
    }
  }
  function id(e, t) {
    for (; ke !== null; ) {
      var n = ke;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          gn(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          il(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, ke = a;
      else
        e: for (n = e; ke !== null; ) {
          a = ke;
          var u = a.sibling, c = a.return;
          if (Jf(a), a === n) {
            ke = null;
            break e;
          }
          if (u !== null) {
            u.return = c, ke = u;
            break e;
          }
          ke = c;
        }
    }
  }
  var Tg = {
    getCacheForType: function(e) {
      var t = Fe(je), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return Fe(je).controller.signal;
    }
  }, _g = typeof WeakMap == "function" ? WeakMap : Map, me = 0, _e = null, ue = null, ce = 0, ye = 0, yt = null, yn = !1, za = !1, Js = !1, en = 0, Re = 0, vn = 0, Fn = 0, Fs = 0, vt = 0, Ma = 0, _l = null, st = null, Ws = !1, $i = 0, ud = 0, Hi = 1 / 0, ji = null, bn = null, Xe = 0, Sn = null, xa = null, tn = 0, Is = 0, Ps = null, sd = null, Al = 0, ec = null;
  function bt() {
    return (me & 2) !== 0 && ce !== 0 ? ce & -ce : N.T !== null ? uc() : To();
  }
  function cd() {
    if (vt === 0)
      if ((ce & 536870912) === 0 || fe) {
        var e = Ql;
        Ql <<= 1, (Ql & 3932160) === 0 && (Ql = 262144), vt = e;
      } else vt = 536870912;
    return e = mt.current, e !== null && (e.flags |= 32), vt;
  }
  function ct(e, t, n) {
    (e === _e && (ye === 2 || ye === 9) || e.cancelPendingCommit !== null) && (Oa(e, 0), En(
      e,
      ce,
      vt,
      !1
    )), Qa(e, n), ((me & 2) === 0 || e !== _e) && (e === _e && ((me & 2) === 0 && (Fn |= n), Re === 4 && En(
      e,
      ce,
      vt,
      !1
    )), Lt(e));
  }
  function od(e, t, n) {
    if ((me & 6) !== 0) throw Error(o(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Va(e, t), u = a ? zg(e, t) : nc(e, t, !0), c = a;
    do {
      if (u === 0) {
        za && !a && En(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, c && !Ag(n)) {
          u = nc(e, t, !1), c = !1;
          continue;
        }
        if (u === 2) {
          if (c = t, e.errorRecoveryDisabledLanes & c)
            var d = 0;
          else
            d = e.pendingLanes & -536870913, d = d !== 0 ? d : d & 536870912 ? 536870912 : 0;
          if (d !== 0) {
            t = d;
            e: {
              var p = e;
              u = _l;
              var v = p.current.memoizedState.isDehydrated;
              if (v && (Oa(p, d).flags |= 256), d = nc(
                p,
                d,
                !1
              ), d !== 2) {
                if (Js && !v) {
                  p.errorRecoveryDisabledLanes |= c, Fn |= c, u = 4;
                  break e;
                }
                c = st, st = u, c !== null && (st === null ? st = c : st.push.apply(
                  st,
                  c
                ));
              }
              u = d;
            }
            if (c = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Oa(e, 0), En(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, c = u, c) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              En(
                a,
                t,
                vt,
                !yn
              );
              break e;
            case 2:
              st = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (u = $i + 300 - rt(), 10 < u)) {
            if (En(
              a,
              t,
              vt,
              !yn
            ), Zl(a, 0, !0) !== 0) break e;
            tn = t, a.timeoutHandle = Bd(
              rd.bind(
                null,
                a,
                n,
                st,
                ji,
                Ws,
                t,
                vt,
                Fn,
                Ma,
                yn,
                c,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          rd(
            a,
            n,
            st,
            ji,
            Ws,
            t,
            vt,
            Fn,
            Ma,
            yn,
            c,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Lt(e);
  }
  function rd(e, t, n, a, u, c, d, p, v, z, C, H, M, O) {
    if (e.timeoutHandle = -1, H = t.subtreeFlags, H & 8192 || (H & 16785408) === 16785408) {
      H = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Bt
      }, nd(
        t,
        c,
        H
      );
      var V = (c & 62914560) === c ? $i - rt() : (c & 4194048) === c ? ud - rt() : 0;
      if (V = cy(
        H,
        V
      ), V !== null) {
        tn = c, e.cancelPendingCommit = V(
          vd.bind(
            null,
            e,
            t,
            c,
            n,
            a,
            u,
            d,
            p,
            v,
            C,
            H,
            null,
            M,
            O
          )
        ), En(e, c, d, !z);
        return;
      }
    }
    vd(
      e,
      t,
      c,
      n,
      a,
      u,
      d,
      p,
      v
    );
  }
  function Ag(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var u = n[a], c = u.getSnapshot;
          u = u.value;
          try {
            if (!ht(c(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null)
        n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function En(e, t, n, a) {
    t &= ~Fs, t &= ~Fn, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var c = 31 - dt(u), d = 1 << c;
      a[c] = -1, u &= ~d;
    }
    n !== 0 && bo(e, n, t);
  }
  function Li() {
    return (me & 6) === 0 ? (wl(0), !1) : !0;
  }
  function tc() {
    if (ue !== null) {
      if (ye === 0)
        var e = ue.return;
      else
        e = ue, Vt = Gn = null, ys(e), ba = null, sl = 0, e = ue;
      for (; e !== null; )
        Gf(e.alternate, e), e = e.return;
      ue = null;
    }
  }
  function Oa(e, t) {
    var n = e.timeoutHandle;
    n !== -1 && (e.timeoutHandle = -1, Vg(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), tn = 0, tc(), _e = e, ue = n = Yt(e.current, null), ce = t, ye = 0, yt = null, yn = !1, za = Va(e, t), Js = !1, Ma = vt = Fs = Fn = vn = Re = 0, st = _l = null, Ws = !1, (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var u = 31 - dt(a), c = 1 << u;
        t |= e[u], a &= ~c;
      }
    return en = t, ii(), n;
  }
  function fd(e, t) {
    ae = null, N.H = ml, t === va || t === hi ? (t = zr(), ye = 3) : t === is ? (t = zr(), ye = 4) : ye = t === Ds ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, yt = t, ue === null && (Re = 1, Mi(
      e,
      At(t, e.current)
    ));
  }
  function dd() {
    var e = mt.current;
    return e === null ? !0 : (ce & 4194048) === ce ? xt === null : (ce & 62914560) === ce || (ce & 536870912) !== 0 ? e === xt : !1;
  }
  function hd() {
    var e = N.H;
    return N.H = ml, e === null ? ml : e;
  }
  function pd() {
    var e = N.A;
    return N.A = Tg, e;
  }
  function qi() {
    Re = 4, yn || (ce & 4194048) !== ce && mt.current !== null || (za = !0), (vn & 134217727) === 0 && (Fn & 134217727) === 0 || _e === null || En(
      _e,
      ce,
      vt,
      !1
    );
  }
  function nc(e, t, n) {
    var a = me;
    me |= 2;
    var u = hd(), c = pd();
    (_e !== e || ce !== t) && (ji = null, Oa(e, t)), t = !1;
    var d = Re;
    e: do
      try {
        if (ye !== 0 && ue !== null) {
          var p = ue, v = yt;
          switch (ye) {
            case 8:
              tc(), d = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              mt.current === null && (t = !0);
              var z = ye;
              if (ye = 0, yt = null, Ra(e, p, v, z), n && za) {
                d = 0;
                break e;
              }
              break;
            default:
              z = ye, ye = 0, yt = null, Ra(e, p, v, z);
          }
        }
        wg(), d = Re;
        break;
      } catch (C) {
        fd(e, C);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Vt = Gn = null, me = a, N.H = u, N.A = c, ue === null && (_e = null, ce = 0, ii()), d;
  }
  function wg() {
    for (; ue !== null; ) md(ue);
  }
  function zg(e, t) {
    var n = me;
    me |= 2;
    var a = hd(), u = pd();
    _e !== e || ce !== t ? (ji = null, Hi = rt() + 500, Oa(e, t)) : za = Va(
      e,
      t
    );
    e: do
      try {
        if (ye !== 0 && ue !== null) {
          t = ue;
          var c = yt;
          t: switch (ye) {
            case 1:
              ye = 0, yt = null, Ra(e, t, c, 1);
              break;
            case 2:
            case 9:
              if (Ar(c)) {
                ye = 0, yt = null, gd(t);
                break;
              }
              t = function() {
                ye !== 2 && ye !== 9 || _e !== e || (ye = 7), Lt(e);
              }, c.then(t, t);
              break e;
            case 3:
              ye = 7;
              break e;
            case 4:
              ye = 5;
              break e;
            case 7:
              Ar(c) ? (ye = 0, yt = null, gd(t)) : (ye = 0, yt = null, Ra(e, t, c, 7));
              break;
            case 5:
              var d = null;
              switch (ue.tag) {
                case 26:
                  d = ue.memoizedState;
                case 5:
                case 27:
                  var p = ue;
                  if (d ? th(d) : p.stateNode.complete) {
                    ye = 0, yt = null;
                    var v = p.sibling;
                    if (v !== null) ue = v;
                    else {
                      var z = p.return;
                      z !== null ? (ue = z, Bi(z)) : ue = null;
                    }
                    break t;
                  }
              }
              ye = 0, yt = null, Ra(e, t, c, 5);
              break;
            case 6:
              ye = 0, yt = null, Ra(e, t, c, 6);
              break;
            case 8:
              tc(), Re = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        Mg();
        break;
      } catch (C) {
        fd(e, C);
      }
    while (!0);
    return Vt = Gn = null, N.H = a, N.A = u, me = n, ue !== null ? 0 : (_e = null, ce = 0, ii(), Re);
  }
  function Mg() {
    for (; ue !== null && !Fp(); )
      md(ue);
  }
  function md(e) {
    var t = qf(e.alternate, e, en);
    e.memoizedProps = e.pendingProps, t === null ? Bi(e) : ue = t;
  }
  function gd(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Df(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ce
        );
        break;
      case 11:
        t = Df(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ce
        );
        break;
      case 5:
        ys(t);
      default:
        Gf(n, t), t = ue = hr(t, en), t = qf(n, t, en);
    }
    e.memoizedProps = e.pendingProps, t === null ? Bi(e) : ue = t;
  }
  function Ra(e, t, n, a) {
    Vt = Gn = null, ys(t), ba = null, sl = 0;
    var u = t.return;
    try {
      if (mg(
        e,
        u,
        t,
        n,
        ce
      )) {
        Re = 1, Mi(
          e,
          At(n, e.current)
        ), ue = null;
        return;
      }
    } catch (c) {
      if (u !== null) throw ue = u, c;
      Re = 1, Mi(
        e,
        At(n, e.current)
      ), ue = null;
      return;
    }
    t.flags & 32768 ? (fe || a === 1 ? e = !0 : za || (ce & 536870912) !== 0 ? e = !1 : (yn = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = mt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), yd(t, e)) : Bi(t);
  }
  function Bi(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        yd(
          t,
          yn
        );
        return;
      }
      e = t.return;
      var n = vg(
        t.alternate,
        t,
        en
      );
      if (n !== null) {
        ue = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        ue = t;
        return;
      }
      ue = t = e;
    } while (t !== null);
    Re === 0 && (Re = 5);
  }
  function yd(e, t) {
    do {
      var n = bg(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, ue = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        ue = e;
        return;
      }
      ue = e = n;
    } while (e !== null);
    Re = 6, ue = null;
  }
  function vd(e, t, n, a, u, c, d, p, v) {
    e.cancelPendingCommit = null;
    do
      Gi();
    while (Xe !== 0);
    if ((me & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (c = t.lanes | t.childLanes, c |= Vu, um(
        e,
        n,
        c,
        d,
        p,
        v
      ), e === _e && (ue = _e = null, ce = 0), xa = t, Sn = e, tn = n, Is = c, Ps = u, sd = a, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Ug(Xl, function() {
        return _d(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
        a = N.T, N.T = null, u = B.p, B.p = 2, d = me, me |= 4;
        try {
          Sg(e, t, n);
        } finally {
          me = d, B.p = u, N.T = a;
        }
      }
      Xe = 1, bd(), Sd(), Ed();
    }
  }
  function bd() {
    if (Xe === 1) {
      Xe = 0;
      var e = Sn, t = xa, n = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || n) {
        n = N.T, N.T = null;
        var a = B.p;
        B.p = 2;
        var u = me;
        me |= 4;
        try {
          Pf(t, e);
          var c = pc, d = lr(e.containerInfo), p = c.focusedElem, v = c.selectionRange;
          if (d !== p && p && p.ownerDocument && ar(
            p.ownerDocument.documentElement,
            p
          )) {
            if (v !== null && qu(p)) {
              var z = v.start, C = v.end;
              if (C === void 0 && (C = z), "selectionStart" in p)
                p.selectionStart = z, p.selectionEnd = Math.min(
                  C,
                  p.value.length
                );
              else {
                var H = p.ownerDocument || document, M = H && H.defaultView || window;
                if (M.getSelection) {
                  var O = M.getSelection(), V = p.textContent.length, W = Math.min(v.start, V), Ee = v.end === void 0 ? W : Math.min(v.end, V);
                  !O.extend && W > Ee && (d = Ee, Ee = W, W = d);
                  var T = nr(
                    p,
                    W
                  ), S = nr(
                    p,
                    Ee
                  );
                  if (T && S && (O.rangeCount !== 1 || O.anchorNode !== T.node || O.anchorOffset !== T.offset || O.focusNode !== S.node || O.focusOffset !== S.offset)) {
                    var w = H.createRange();
                    w.setStart(T.node, T.offset), O.removeAllRanges(), W > Ee ? (O.addRange(w), O.extend(S.node, S.offset)) : (w.setEnd(S.node, S.offset), O.addRange(w));
                  }
                }
              }
            }
            for (H = [], O = p; O = O.parentNode; )
              O.nodeType === 1 && H.push({
                element: O,
                left: O.scrollLeft,
                top: O.scrollTop
              });
            for (typeof p.focus == "function" && p.focus(), p = 0; p < H.length; p++) {
              var $ = H[p];
              $.element.scrollLeft = $.left, $.element.scrollTop = $.top;
            }
          }
          Pi = !!hc, pc = hc = null;
        } finally {
          me = u, B.p = a, N.T = n;
        }
      }
      e.current = t, Xe = 2;
    }
  }
  function Sd() {
    if (Xe === 2) {
      Xe = 0;
      var e = Sn, t = xa, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = N.T, N.T = null;
        var a = B.p;
        B.p = 2;
        var u = me;
        me |= 4;
        try {
          Kf(e, t.alternate, t);
        } finally {
          me = u, B.p = a, N.T = n;
        }
      }
      Xe = 3;
    }
  }
  function Ed() {
    if (Xe === 4 || Xe === 3) {
      Xe = 0, Wp();
      var e = Sn, t = xa, n = tn, a = sd;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Xe = 5 : (Xe = 0, xa = Sn = null, Td(e, e.pendingLanes));
      var u = e.pendingLanes;
      if (u === 0 && (bn = null), Su(n), t = t.stateNode, ft && typeof ft.onCommitFiberRoot == "function")
        try {
          ft.onCommitFiberRoot(
            Xa,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        t = N.T, u = B.p, B.p = 2, N.T = null;
        try {
          for (var c = e.onRecoverableError, d = 0; d < a.length; d++) {
            var p = a[d];
            c(p.value, {
              componentStack: p.stack
            });
          }
        } finally {
          N.T = t, B.p = u;
        }
      }
      (tn & 3) !== 0 && Gi(), Lt(e), u = e.pendingLanes, (n & 261930) !== 0 && (u & 42) !== 0 ? e === ec ? Al++ : (Al = 0, ec = e) : Al = 0, wl(0);
    }
  }
  function Td(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, il(t)));
  }
  function Gi() {
    return bd(), Sd(), Ed(), _d();
  }
  function _d() {
    if (Xe !== 5) return !1;
    var e = Sn, t = Is;
    Is = 0;
    var n = Su(tn), a = N.T, u = B.p;
    try {
      B.p = 32 > n ? 32 : n, N.T = null, n = Ps, Ps = null;
      var c = Sn, d = tn;
      if (Xe = 0, xa = Sn = null, tn = 0, (me & 6) !== 0) throw Error(o(331));
      var p = me;
      if (me |= 4, ld(c.current), td(
        c,
        c.current,
        d,
        n
      ), me = p, wl(0, !1), ft && typeof ft.onPostCommitFiberRoot == "function")
        try {
          ft.onPostCommitFiberRoot(Xa, c);
        } catch {
        }
      return !0;
    } finally {
      B.p = u, N.T = a, Td(e, t);
    }
  }
  function Ad(e, t, n) {
    t = At(n, t), t = Cs(e.stateNode, t, 2), e = hn(e, t, 2), e !== null && (Qa(e, 2), Lt(e));
  }
  function ve(e, t, n) {
    if (e.tag === 3)
      Ad(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Ad(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (bn === null || !bn.has(a))) {
            e = At(n, e), n = wf(2), a = hn(t, n, 2), a !== null && (zf(
              n,
              a,
              t,
              e
            ), Qa(a, 2), Lt(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function ac(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new _g();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(n) || (Js = !0, u.add(n), e = xg.bind(null, e, t, n), t.then(e, e));
  }
  function xg(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, _e === e && (ce & n) === n && (Re === 4 || Re === 3 && (ce & 62914560) === ce && 300 > rt() - $i ? (me & 2) === 0 && Oa(e, 0) : Fs |= n, Ma === ce && (Ma = 0)), Lt(e);
  }
  function wd(e, t) {
    t === 0 && (t = vo()), e = Ln(e, t), e !== null && (Qa(e, t), Lt(e));
  }
  function Og(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), wd(e, n);
  }
  function Rg(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, u = e.memoizedState;
        u !== null && (n = u.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(t), wd(e, n);
  }
  function Ug(e, t) {
    return gu(e, t);
  }
  var Yi = null, Ua = null, lc = !1, Xi = !1, ic = !1, Tn = 0;
  function Lt(e) {
    e !== Ua && e.next === null && (Ua === null ? Yi = Ua = e : Ua = Ua.next = e), Xi = !0, lc || (lc = !0, Dg());
  }
  function wl(e, t) {
    if (!ic && Xi) {
      ic = !0;
      do
        for (var n = !1, a = Yi; a !== null; ) {
          if (e !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var c = 0;
            else {
              var d = a.suspendedLanes, p = a.pingedLanes;
              c = (1 << 31 - dt(42 | e) + 1) - 1, c &= u & ~(d & ~p), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (n = !0, Od(a, c));
          } else
            c = ce, c = Zl(
              a,
              a === _e ? c : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (c & 3) === 0 || Va(a, c) || (n = !0, Od(a, c));
          a = a.next;
        }
      while (n);
      ic = !1;
    }
  }
  function Cg() {
    zd();
  }
  function zd() {
    Xi = lc = !1;
    var e = 0;
    Tn !== 0 && Xg() && (e = Tn);
    for (var t = rt(), n = null, a = Yi; a !== null; ) {
      var u = a.next, c = Md(a, t);
      c === 0 ? (a.next = null, n === null ? Yi = u : n.next = u, u === null && (Ua = n)) : (n = a, (e !== 0 || (c & 3) !== 0) && (Xi = !0)), a = u;
    }
    Xe !== 0 && Xe !== 5 || wl(e), Tn !== 0 && (Tn = 0);
  }
  function Md(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, u = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var d = 31 - dt(c), p = 1 << d, v = u[d];
      v === -1 ? ((p & n) === 0 || (p & a) !== 0) && (u[d] = im(p, t)) : v <= t && (e.expiredLanes |= p), c &= ~p;
    }
    if (t = _e, n = ce, n = Zl(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (ye === 2 || ye === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && yu(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Va(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && yu(a), Su(n)) {
        case 2:
        case 8:
          n = go;
          break;
        case 32:
          n = Xl;
          break;
        case 268435456:
          n = yo;
          break;
        default:
          n = Xl;
      }
      return a = xd.bind(null, e), n = gu(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && yu(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function xd(e, t) {
    if (Xe !== 0 && Xe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Gi() && e.callbackNode !== n)
      return null;
    var a = ce;
    return a = Zl(
      e,
      e === _e ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (od(e, a, t), Md(e, rt()), e.callbackNode != null && e.callbackNode === n ? xd.bind(null, e) : null);
  }
  function Od(e, t) {
    if (Gi()) return null;
    od(e, t, !0);
  }
  function Dg() {
    Qg(function() {
      (me & 6) !== 0 ? gu(
        mo,
        Cg
      ) : zd();
    });
  }
  function uc() {
    if (Tn === 0) {
      var e = ga;
      e === 0 && (e = Vl, Vl <<= 1, (Vl & 261888) === 0 && (Vl = 256)), Tn = e;
    }
    return Tn;
  }
  function Rd(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Wl("" + e);
  }
  function Ud(e, t) {
    var n = t.ownerDocument.createElement("input");
    return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
  }
  function Ng(e, t, n, a, u) {
    if (t === "submit" && n && n.stateNode === u) {
      var c = Rd(
        (u[nt] || null).action
      ), d = a.submitter;
      d && (t = (t = d[nt] || null) ? Rd(t.formAction) : d.getAttribute("formAction"), t !== null && (c = t, d = null));
      var p = new ti(
        "action",
        "action",
        null,
        a,
        u
      );
      e.push({
        event: p,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Tn !== 0) {
                  var v = d ? Ud(u, d) : new FormData(u);
                  zs(
                    n,
                    {
                      pending: !0,
                      data: v,
                      method: u.method,
                      action: c
                    },
                    null,
                    v
                  );
                }
              } else
                typeof c == "function" && (p.preventDefault(), v = d ? Ud(u, d) : new FormData(u), zs(
                  n,
                  {
                    pending: !0,
                    data: v,
                    method: u.method,
                    action: c
                  },
                  c,
                  v
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var sc = 0; sc < Xu.length; sc++) {
    var cc = Xu[sc], $g = cc.toLowerCase(), Hg = cc[0].toUpperCase() + cc.slice(1);
    Ut(
      $g,
      "on" + Hg
    );
  }
  Ut(sr, "onAnimationEnd"), Ut(cr, "onAnimationIteration"), Ut(or, "onAnimationStart"), Ut("dblclick", "onDoubleClick"), Ut("focusin", "onFocus"), Ut("focusout", "onBlur"), Ut(Im, "onTransitionRun"), Ut(Pm, "onTransitionStart"), Ut(eg, "onTransitionCancel"), Ut(rr, "onTransitionEnd"), na("onMouseEnter", ["mouseout", "mouseover"]), na("onMouseLeave", ["mouseout", "mouseover"]), na("onPointerEnter", ["pointerout", "pointerover"]), na("onPointerLeave", ["pointerout", "pointerover"]), Nn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Nn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Nn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Nn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Nn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Nn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var zl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), jg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(zl)
  );
  function Cd(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], u = a.event;
      a = a.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var d = a.length - 1; 0 <= d; d--) {
            var p = a[d], v = p.instance, z = p.currentTarget;
            if (p = p.listener, v !== c && u.isPropagationStopped())
              break e;
            c = p, u.currentTarget = z;
            try {
              c(u);
            } catch (C) {
              li(C);
            }
            u.currentTarget = null, c = v;
          }
        else
          for (d = 0; d < a.length; d++) {
            if (p = a[d], v = p.instance, z = p.currentTarget, p = p.listener, v !== c && u.isPropagationStopped())
              break e;
            c = p, u.currentTarget = z;
            try {
              c(u);
            } catch (C) {
              li(C);
            }
            u.currentTarget = null, c = v;
          }
      }
    }
  }
  function se(e, t) {
    var n = t[Eu];
    n === void 0 && (n = t[Eu] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (Dd(t, e, 2, !1), n.add(a));
  }
  function oc(e, t, n) {
    var a = 0;
    t && (a |= 4), Dd(
      n,
      e,
      a,
      t
    );
  }
  var Vi = "_reactListening" + Math.random().toString(36).slice(2);
  function rc(e) {
    if (!e[Vi]) {
      e[Vi] = !0, wo.forEach(function(n) {
        n !== "selectionchange" && (jg.has(n) || oc(n, !1, e), oc(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Vi] || (t[Vi] = !0, oc("selectionchange", !1, t));
    }
  }
  function Dd(e, t, n, a) {
    switch (ch(t)) {
      case 2:
        var u = fy;
        break;
      case 8:
        u = dy;
        break;
      default:
        u = wc;
    }
    n = u.bind(
      null,
      t,
      n,
      e
    ), u = void 0, !Ru || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, n, !0) : u !== void 0 ? e.addEventListener(t, n, {
      passive: u
    }) : e.addEventListener(t, n, !1);
  }
  function fc(e, t, n, a, u) {
    var c = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var d = a.tag;
        if (d === 3 || d === 4) {
          var p = a.stateNode.containerInfo;
          if (p === u) break;
          if (d === 4)
            for (d = a.return; d !== null; ) {
              var v = d.tag;
              if ((v === 3 || v === 4) && d.stateNode.containerInfo === u)
                return;
              d = d.return;
            }
          for (; p !== null; ) {
            if (d = Pn(p), d === null) return;
            if (v = d.tag, v === 5 || v === 6 || v === 26 || v === 27) {
              a = c = d;
              continue e;
            }
            p = p.parentNode;
          }
        }
        a = a.return;
      }
    jo(function() {
      var z = c, C = xu(n), H = [];
      e: {
        var M = fr.get(e);
        if (M !== void 0) {
          var O = ti, V = e;
          switch (e) {
            case "keypress":
              if (Pl(n) === 0) break e;
            case "keydown":
            case "keyup":
              O = Rm;
              break;
            case "focusin":
              V = "focus", O = Nu;
              break;
            case "focusout":
              V = "blur", O = Nu;
              break;
            case "beforeblur":
            case "afterblur":
              O = Nu;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              O = Bo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = vm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = Dm;
              break;
            case sr:
            case cr:
            case or:
              O = Em;
              break;
            case rr:
              O = $m;
              break;
            case "scroll":
            case "scrollend":
              O = gm;
              break;
            case "wheel":
              O = jm;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = _m;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = Yo;
              break;
            case "toggle":
            case "beforetoggle":
              O = qm;
          }
          var W = (t & 4) !== 0, Ee = !W && (e === "scroll" || e === "scrollend"), T = W ? M !== null ? M + "Capture" : null : M;
          W = [];
          for (var S = z, w; S !== null; ) {
            var $ = S;
            if (w = $.stateNode, $ = $.tag, $ !== 5 && $ !== 26 && $ !== 27 || w === null || T === null || ($ = Ka(S, T), $ != null && W.push(
              Ml(S, $, w)
            )), Ee) break;
            S = S.return;
          }
          0 < W.length && (M = new O(
            M,
            V,
            null,
            n,
            C
          ), H.push({ event: M, listeners: W }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (M = e === "mouseover" || e === "pointerover", O = e === "mouseout" || e === "pointerout", M && n !== Mu && (V = n.relatedTarget || n.fromElement) && (Pn(V) || V[In]))
            break e;
          if ((O || M) && (M = C.window === C ? C : (M = C.ownerDocument) ? M.defaultView || M.parentWindow : window, O ? (V = n.relatedTarget || n.toElement, O = z, V = V ? Pn(V) : null, V !== null && (Ee = f(V), W = V.tag, V !== Ee || W !== 5 && W !== 27 && W !== 6) && (V = null)) : (O = null, V = z), O !== V)) {
            if (W = Bo, $ = "onMouseLeave", T = "onMouseEnter", S = "mouse", (e === "pointerout" || e === "pointerover") && (W = Yo, $ = "onPointerLeave", T = "onPointerEnter", S = "pointer"), Ee = O == null ? M : Za(O), w = V == null ? M : Za(V), M = new W(
              $,
              S + "leave",
              O,
              n,
              C
            ), M.target = Ee, M.relatedTarget = w, $ = null, Pn(C) === z && (W = new W(
              T,
              S + "enter",
              V,
              n,
              C
            ), W.target = w, W.relatedTarget = Ee, $ = W), Ee = $, O && V)
              t: {
                for (W = Lg, T = O, S = V, w = 0, $ = T; $; $ = W($))
                  w++;
                $ = 0;
                for (var K = S; K; K = W(K))
                  $++;
                for (; 0 < w - $; )
                  T = W(T), w--;
                for (; 0 < $ - w; )
                  S = W(S), $--;
                for (; w--; ) {
                  if (T === S || S !== null && T === S.alternate) {
                    W = T;
                    break t;
                  }
                  T = W(T), S = W(S);
                }
                W = null;
              }
            else W = null;
            O !== null && Nd(
              H,
              M,
              O,
              W,
              !1
            ), V !== null && Ee !== null && Nd(
              H,
              Ee,
              V,
              W,
              !0
            );
          }
        }
        e: {
          if (M = z ? Za(z) : window, O = M.nodeName && M.nodeName.toLowerCase(), O === "select" || O === "input" && M.type === "file")
            var he = Fo;
          else if (Ko(M))
            if (Wo)
              he = Jm;
            else {
              he = Zm;
              var Q = km;
            }
          else
            O = M.nodeName, !O || O.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? z && zu(z.elementType) && (he = Fo) : he = Km;
          if (he && (he = he(e, z))) {
            Jo(
              H,
              he,
              n,
              C
            );
            break e;
          }
          Q && Q(e, M, z), e === "focusout" && z && M.type === "number" && z.memoizedProps.value != null && wu(M, "number", M.value);
        }
        switch (Q = z ? Za(z) : window, e) {
          case "focusin":
            (Ko(Q) || Q.contentEditable === "true") && (ca = Q, Bu = z, nl = null);
            break;
          case "focusout":
            nl = Bu = ca = null;
            break;
          case "mousedown":
            Gu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Gu = !1, ir(H, n, C);
            break;
          case "selectionchange":
            if (Wm) break;
          case "keydown":
          case "keyup":
            ir(H, n, C);
        }
        var le;
        if (Hu)
          e: {
            switch (e) {
              case "compositionstart":
                var oe = "onCompositionStart";
                break e;
              case "compositionend":
                oe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                oe = "onCompositionUpdate";
                break e;
            }
            oe = void 0;
          }
        else
          sa ? ko(e, n) && (oe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (oe = "onCompositionStart");
        oe && (Xo && n.locale !== "ko" && (sa || oe !== "onCompositionStart" ? oe === "onCompositionEnd" && sa && (le = Lo()) : (un = C, Uu = "value" in un ? un.value : un.textContent, sa = !0)), Q = Qi(z, oe), 0 < Q.length && (oe = new Go(
          oe,
          e,
          null,
          n,
          C
        ), H.push({ event: oe, listeners: Q }), le ? oe.data = le : (le = Zo(n), le !== null && (oe.data = le)))), (le = Gm ? Ym(e, n) : Xm(e, n)) && (oe = Qi(z, "onBeforeInput"), 0 < oe.length && (Q = new Go(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          C
        ), H.push({
          event: Q,
          listeners: oe
        }), Q.data = le)), Ng(
          H,
          e,
          z,
          n,
          C
        );
      }
      Cd(H, t);
    });
  }
  function Ml(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function Qi(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var u = e, c = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || c === null || (u = Ka(e, n), u != null && a.unshift(
        Ml(e, u, c)
      ), u = Ka(e, t), u != null && a.push(
        Ml(e, u, c)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function Lg(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Nd(e, t, n, a, u) {
    for (var c = t._reactName, d = []; n !== null && n !== a; ) {
      var p = n, v = p.alternate, z = p.stateNode;
      if (p = p.tag, v !== null && v === a) break;
      p !== 5 && p !== 26 && p !== 27 || z === null || (v = z, u ? (z = Ka(n, c), z != null && d.unshift(
        Ml(n, z, v)
      )) : u || (z = Ka(n, c), z != null && d.push(
        Ml(n, z, v)
      ))), n = n.return;
    }
    d.length !== 0 && e.push({ event: t, listeners: d });
  }
  var qg = /\r\n?/g, Bg = /\u0000|\uFFFD/g;
  function $d(e) {
    return (typeof e == "string" ? e : "" + e).replace(qg, `
`).replace(Bg, "");
  }
  function Hd(e, t) {
    return t = $d(t), $d(e) === t;
  }
  function Se(e, t, n, a, u, c) {
    switch (n) {
      case "children":
        typeof a == "string" ? t === "body" || t === "textarea" && a === "" || la(e, a) : (typeof a == "number" || typeof a == "bigint") && t !== "body" && la(e, "" + a);
        break;
      case "className":
        Jl(e, "class", a);
        break;
      case "tabIndex":
        Jl(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Jl(e, n, a);
        break;
      case "style":
        $o(e, a, c);
        break;
      case "data":
        if (t !== "object") {
          Jl(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = Wl("" + a), e.setAttribute(n, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" && (n === "formAction" ? (t !== "input" && Se(e, t, "name", u.name, u, null), Se(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Se(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Se(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Se(e, t, "encType", u.encType, u, null), Se(e, t, "method", u.method, u, null), Se(e, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = Wl("" + a), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = Bt);
        break;
      case "onScroll":
        a != null && se("scroll", e);
        break;
      case "onScrollEnd":
        a != null && se("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (n = a.__html, n != null) {
            if (u.children != null) throw Error(o(60));
            e.innerHTML = n;
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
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
          e.removeAttribute("xlink:href");
          break;
        }
        n = Wl("" + a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, "" + a) : e.removeAttribute(n);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(n, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(n) : e.setAttribute(n, a);
        break;
      case "popover":
        se("beforetoggle", e), se("toggle", e), Kl(e, "popover", a);
        break;
      case "xlinkActuate":
        qt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        qt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        qt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        qt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        qt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        qt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        qt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        qt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        qt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Kl(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = pm.get(n) || n, Kl(e, n, a));
    }
  }
  function dc(e, t, n, a, u, c) {
    switch (n) {
      case "style":
        $o(e, a, c);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (n = a.__html, n != null) {
            if (u.children != null) throw Error(o(60));
            e.innerHTML = n;
          }
        }
        break;
      case "children":
        typeof a == "string" ? la(e, a) : (typeof a == "number" || typeof a == "bigint") && la(e, "" + a);
        break;
      case "onScroll":
        a != null && se("scroll", e);
        break;
      case "onScrollEnd":
        a != null && se("scrollend", e);
        break;
      case "onClick":
        a != null && (e.onclick = Bt);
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
        if (!zo.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (u = n.endsWith("Capture"), t = n.slice(2, u ? n.length - 7 : void 0), c = e[nt] || null, c = c != null ? c[n] : null, typeof c == "function" && e.removeEventListener(t, c, u), typeof a == "function")) {
              typeof c != "function" && c !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, a, u);
              break e;
            }
            n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : Kl(e, n, a);
          }
    }
  }
  function Ie(e, t, n) {
    switch (t) {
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
        se("error", e), se("load", e);
        var a = !1, u = !1, c;
        for (c in n)
          if (n.hasOwnProperty(c)) {
            var d = n[c];
            if (d != null)
              switch (c) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  Se(e, t, c, d, n, null);
              }
          }
        u && Se(e, t, "srcSet", n.srcSet, n, null), a && Se(e, t, "src", n.src, n, null);
        return;
      case "input":
        se("invalid", e);
        var p = c = d = u = null, v = null, z = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var C = n[a];
            if (C != null)
              switch (a) {
                case "name":
                  u = C;
                  break;
                case "type":
                  d = C;
                  break;
                case "checked":
                  v = C;
                  break;
                case "defaultChecked":
                  z = C;
                  break;
                case "value":
                  c = C;
                  break;
                case "defaultValue":
                  p = C;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (C != null)
                    throw Error(o(137, t));
                  break;
                default:
                  Se(e, t, a, C, n, null);
              }
          }
        Uo(
          e,
          c,
          p,
          v,
          z,
          d,
          u,
          !1
        );
        return;
      case "select":
        se("invalid", e), a = d = c = null;
        for (u in n)
          if (n.hasOwnProperty(u) && (p = n[u], p != null))
            switch (u) {
              case "value":
                c = p;
                break;
              case "defaultValue":
                d = p;
                break;
              case "multiple":
                a = p;
              default:
                Se(e, t, u, p, n, null);
            }
        t = c, n = d, e.multiple = !!a, t != null ? aa(e, !!a, t, !1) : n != null && aa(e, !!a, n, !0);
        return;
      case "textarea":
        se("invalid", e), c = u = a = null;
        for (d in n)
          if (n.hasOwnProperty(d) && (p = n[d], p != null))
            switch (d) {
              case "value":
                a = p;
                break;
              case "defaultValue":
                u = p;
                break;
              case "children":
                c = p;
                break;
              case "dangerouslySetInnerHTML":
                if (p != null) throw Error(o(91));
                break;
              default:
                Se(e, t, d, p, n, null);
            }
        Do(e, a, u, c);
        return;
      case "option":
        for (v in n)
          if (n.hasOwnProperty(v) && (a = n[v], a != null))
            switch (v) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Se(e, t, v, a, n, null);
            }
        return;
      case "dialog":
        se("beforetoggle", e), se("toggle", e), se("cancel", e), se("close", e);
        break;
      case "iframe":
      case "object":
        se("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < zl.length; a++)
          se(zl[a], e);
        break;
      case "image":
        se("error", e), se("load", e);
        break;
      case "details":
        se("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        se("error", e), se("load", e);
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
        for (z in n)
          if (n.hasOwnProperty(z) && (a = n[z], a != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Se(e, t, z, a, n, null);
            }
        return;
      default:
        if (zu(t)) {
          for (C in n)
            n.hasOwnProperty(C) && (a = n[C], a !== void 0 && dc(
              e,
              t,
              C,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (p in n)
      n.hasOwnProperty(p) && (a = n[p], a != null && Se(e, t, p, a, n, null));
  }
  function Gg(e, t, n, a) {
    switch (t) {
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
        var u = null, c = null, d = null, p = null, v = null, z = null, C = null;
        for (O in n) {
          var H = n[O];
          if (n.hasOwnProperty(O) && H != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                v = H;
              default:
                a.hasOwnProperty(O) || Se(e, t, O, null, a, H);
            }
        }
        for (var M in a) {
          var O = a[M];
          if (H = n[M], a.hasOwnProperty(M) && (O != null || H != null))
            switch (M) {
              case "type":
                c = O;
                break;
              case "name":
                u = O;
                break;
              case "checked":
                z = O;
                break;
              case "defaultChecked":
                C = O;
                break;
              case "value":
                d = O;
                break;
              case "defaultValue":
                p = O;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null)
                  throw Error(o(137, t));
                break;
              default:
                O !== H && Se(
                  e,
                  t,
                  M,
                  O,
                  a,
                  H
                );
            }
        }
        Au(
          e,
          d,
          p,
          v,
          z,
          C,
          c,
          u
        );
        return;
      case "select":
        O = d = p = M = null;
        for (c in n)
          if (v = n[c], n.hasOwnProperty(c) && v != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                O = v;
              default:
                a.hasOwnProperty(c) || Se(
                  e,
                  t,
                  c,
                  null,
                  a,
                  v
                );
            }
        for (u in a)
          if (c = a[u], v = n[u], a.hasOwnProperty(u) && (c != null || v != null))
            switch (u) {
              case "value":
                M = c;
                break;
              case "defaultValue":
                p = c;
                break;
              case "multiple":
                d = c;
              default:
                c !== v && Se(
                  e,
                  t,
                  u,
                  c,
                  a,
                  v
                );
            }
        t = p, n = d, a = O, M != null ? aa(e, !!n, M, !1) : !!a != !!n && (t != null ? aa(e, !!n, t, !0) : aa(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        O = M = null;
        for (p in n)
          if (u = n[p], n.hasOwnProperty(p) && u != null && !a.hasOwnProperty(p))
            switch (p) {
              case "value":
                break;
              case "children":
                break;
              default:
                Se(e, t, p, null, a, u);
            }
        for (d in a)
          if (u = a[d], c = n[d], a.hasOwnProperty(d) && (u != null || c != null))
            switch (d) {
              case "value":
                M = u;
                break;
              case "defaultValue":
                O = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(o(91));
                break;
              default:
                u !== c && Se(e, t, d, u, a, c);
            }
        Co(e, M, O);
        return;
      case "option":
        for (var V in n)
          if (M = n[V], n.hasOwnProperty(V) && M != null && !a.hasOwnProperty(V))
            switch (V) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Se(
                  e,
                  t,
                  V,
                  null,
                  a,
                  M
                );
            }
        for (v in a)
          if (M = a[v], O = n[v], a.hasOwnProperty(v) && M !== O && (M != null || O != null))
            switch (v) {
              case "selected":
                e.selected = M && typeof M != "function" && typeof M != "symbol";
                break;
              default:
                Se(
                  e,
                  t,
                  v,
                  M,
                  a,
                  O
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
        for (var W in n)
          M = n[W], n.hasOwnProperty(W) && M != null && !a.hasOwnProperty(W) && Se(e, t, W, null, a, M);
        for (z in a)
          if (M = a[z], O = n[z], a.hasOwnProperty(z) && M !== O && (M != null || O != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(o(137, t));
                break;
              default:
                Se(
                  e,
                  t,
                  z,
                  M,
                  a,
                  O
                );
            }
        return;
      default:
        if (zu(t)) {
          for (var Ee in n)
            M = n[Ee], n.hasOwnProperty(Ee) && M !== void 0 && !a.hasOwnProperty(Ee) && dc(
              e,
              t,
              Ee,
              void 0,
              a,
              M
            );
          for (C in a)
            M = a[C], O = n[C], !a.hasOwnProperty(C) || M === O || M === void 0 && O === void 0 || dc(
              e,
              t,
              C,
              M,
              a,
              O
            );
          return;
        }
    }
    for (var T in n)
      M = n[T], n.hasOwnProperty(T) && M != null && !a.hasOwnProperty(T) && Se(e, t, T, null, a, M);
    for (H in a)
      M = a[H], O = n[H], !a.hasOwnProperty(H) || M === O || M == null && O == null || Se(e, t, H, M, a, O);
  }
  function jd(e) {
    switch (e) {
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
  function Yg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var u = n[a], c = u.transferSize, d = u.initiatorType, p = u.duration;
        if (c && p && jd(d)) {
          for (d = 0, p = u.responseEnd, a += 1; a < n.length; a++) {
            var v = n[a], z = v.startTime;
            if (z > p) break;
            var C = v.transferSize, H = v.initiatorType;
            C && jd(H) && (v = v.responseEnd, d += C * (v < p ? 1 : (p - z) / (v - z)));
          }
          if (--a, t += 8 * (c + d) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var hc = null, pc = null;
  function ki(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Ld(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function qd(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function mc(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var gc = null;
  function Xg() {
    var e = window.event;
    return e && e.type === "popstate" ? e === gc ? !1 : (gc = e, !0) : (gc = null, !1);
  }
  var Bd = typeof setTimeout == "function" ? setTimeout : void 0, Vg = typeof clearTimeout == "function" ? clearTimeout : void 0, Gd = typeof Promise == "function" ? Promise : void 0, Qg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Gd < "u" ? function(e) {
    return Gd.resolve(null).then(e).catch(kg);
  } : Bd;
  function kg(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function _n(e) {
    return e === "head";
  }
  function Yd(e, t) {
    var n = t, a = 0;
    do {
      var u = n.nextSibling;
      if (e.removeChild(n), u && u.nodeType === 8)
        if (n = u.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(u), $a(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          xl(e.ownerDocument.documentElement);
        else if (n === "head") {
          n = e.ownerDocument.head, xl(n);
          for (var c = n.firstChild; c; ) {
            var d = c.nextSibling, p = c.nodeName;
            c[ka] || p === "SCRIPT" || p === "STYLE" || p === "LINK" && c.rel.toLowerCase() === "stylesheet" || n.removeChild(c), c = d;
          }
        } else
          n === "body" && xl(e.ownerDocument.body);
      n = u;
    } while (n);
    $a(t);
  }
  function Xd(e, t) {
    var n = e;
    e = 0;
    do {
      var a = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), a && a.nodeType === 8)
        if (n = a.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = a;
    } while (n);
  }
  function yc(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          yc(n), Tu(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function Zg(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var u = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[ka])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (c = e.getAttribute("rel"), c === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (c !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (c = e.getAttribute("src"), (c !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && c && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var c = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === c)
          return e;
      } else return e;
      if (e = Ot(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Kg(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Ot(e.nextSibling), e === null)) return null;
    return e;
  }
  function Vd(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Ot(e.nextSibling), e === null)) return null;
    return e;
  }
  function vc(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function bc(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Jg(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), n.removeEventListener("DOMContentLoaded", a);
      };
      n.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function Ot(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Sc = null;
  function Qd(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return Ot(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function kd(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (t === 0) return e;
          t--;
        } else n !== "/$" && n !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Zd(e, t, n) {
    switch (t = ki(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(o(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(o(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function xl(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Tu(e);
  }
  var Rt = /* @__PURE__ */ new Map(), Kd = /* @__PURE__ */ new Set();
  function Zi(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var nn = B.d;
  B.d = {
    f: Fg,
    r: Wg,
    D: Ig,
    C: Pg,
    L: ey,
    m: ty,
    X: ay,
    S: ny,
    M: ly
  };
  function Fg() {
    var e = nn.f(), t = Li();
    return e || t;
  }
  function Wg(e) {
    var t = ea(e);
    t !== null && t.tag === 5 && t.type === "form" ? ff(t) : nn.r(e);
  }
  var Ca = typeof document > "u" ? null : document;
  function Jd(e, t, n) {
    var a = Ca;
    if (a && typeof t == "string" && t) {
      var u = Tt(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof n == "string" && (u += '[crossorigin="' + n + '"]'), Kd.has(u) || (Kd.add(u), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), Ie(t, "link", e), Qe(t), a.head.appendChild(t)));
    }
  }
  function Ig(e) {
    nn.D(e), Jd("dns-prefetch", e, null);
  }
  function Pg(e, t) {
    nn.C(e, t), Jd("preconnect", e, t);
  }
  function ey(e, t, n) {
    nn.L(e, t, n);
    var a = Ca;
    if (a && e && t) {
      var u = 'link[rel="preload"][as="' + Tt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (u += '[imagesrcset="' + Tt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (u += '[imagesizes="' + Tt(
        n.imageSizes
      ) + '"]')) : u += '[href="' + Tt(e) + '"]';
      var c = u;
      switch (t) {
        case "style":
          c = Da(e);
          break;
        case "script":
          c = Na(e);
      }
      Rt.has(c) || (e = E(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Rt.set(c, e), a.querySelector(u) !== null || t === "style" && a.querySelector(Ol(c)) || t === "script" && a.querySelector(Rl(c)) || (t = a.createElement("link"), Ie(t, "link", e), Qe(t), a.head.appendChild(t)));
    }
  }
  function ty(e, t) {
    nn.m(e, t);
    var n = Ca;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + Tt(a) + '"][href="' + Tt(e) + '"]', c = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = Na(e);
      }
      if (!Rt.has(c) && (e = E({ rel: "modulepreload", href: e }, t), Rt.set(c, e), n.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Rl(c)))
              return;
        }
        a = n.createElement("link"), Ie(a, "link", e), Qe(a), n.head.appendChild(a);
      }
    }
  }
  function ny(e, t, n) {
    nn.S(e, t, n);
    var a = Ca;
    if (a && e) {
      var u = ta(a).hoistableStyles, c = Da(e);
      t = t || "default";
      var d = u.get(c);
      if (!d) {
        var p = { loading: 0, preload: null };
        if (d = a.querySelector(
          Ol(c)
        ))
          p.loading = 5;
        else {
          e = E(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = Rt.get(c)) && Ec(e, n);
          var v = d = a.createElement("link");
          Qe(v), Ie(v, "link", e), v._p = new Promise(function(z, C) {
            v.onload = z, v.onerror = C;
          }), v.addEventListener("load", function() {
            p.loading |= 1;
          }), v.addEventListener("error", function() {
            p.loading |= 2;
          }), p.loading |= 4, Ki(d, t, a);
        }
        d = {
          type: "stylesheet",
          instance: d,
          count: 1,
          state: p
        }, u.set(c, d);
      }
    }
  }
  function ay(e, t) {
    nn.X(e, t);
    var n = Ca;
    if (n && e) {
      var a = ta(n).hoistableScripts, u = Na(e), c = a.get(u);
      c || (c = n.querySelector(Rl(u)), c || (e = E({ src: e, async: !0 }, t), (t = Rt.get(u)) && Tc(e, t), c = n.createElement("script"), Qe(c), Ie(c, "link", e), n.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, a.set(u, c));
    }
  }
  function ly(e, t) {
    nn.M(e, t);
    var n = Ca;
    if (n && e) {
      var a = ta(n).hoistableScripts, u = Na(e), c = a.get(u);
      c || (c = n.querySelector(Rl(u)), c || (e = E({ src: e, async: !0, type: "module" }, t), (t = Rt.get(u)) && Tc(e, t), c = n.createElement("script"), Qe(c), Ie(c, "link", e), n.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, a.set(u, c));
    }
  }
  function Fd(e, t, n, a) {
    var u = (u = P.current) ? Zi(u) : null;
    if (!u) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Da(n.href), n = ta(
          u
        ).hoistableStyles, a = n.get(t), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, n.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = Da(n.href);
          var c = ta(
            u
          ).hoistableStyles, d = c.get(e);
          if (d || (u = u.ownerDocument || u, d = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(e, d), (c = u.querySelector(
            Ol(e)
          )) && !c._p && (d.instance = c, d.state.loading = 5), Rt.has(e) || (n = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Rt.set(e, n), c || iy(
            u,
            e,
            n,
            d.state
          ))), t && a === null)
            throw Error(o(528, ""));
          return d;
        }
        if (t && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Na(n), n = ta(
          u
        ).hoistableScripts, a = n.get(t), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, n.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function Da(e) {
    return 'href="' + Tt(e) + '"';
  }
  function Ol(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Wd(e) {
    return E({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function iy(e, t, n, a) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? a.loading = 1 : (t = e.createElement("link"), a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    }), Ie(t, "link", n), Qe(t), e.head.appendChild(t));
  }
  function Na(e) {
    return '[src="' + Tt(e) + '"]';
  }
  function Rl(e) {
    return "script[async]" + e;
  }
  function Id(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Tt(n.href) + '"]'
          );
          if (a)
            return t.instance = a, Qe(a), a;
          var u = E({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), Qe(a), Ie(a, "style", u), Ki(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          u = Da(n.href);
          var c = e.querySelector(
            Ol(u)
          );
          if (c)
            return t.state.loading |= 4, t.instance = c, Qe(c), c;
          a = Wd(n), (u = Rt.get(u)) && Ec(a, u), c = (e.ownerDocument || e).createElement("link"), Qe(c);
          var d = c;
          return d._p = new Promise(function(p, v) {
            d.onload = p, d.onerror = v;
          }), Ie(c, "link", a), t.state.loading |= 4, Ki(c, n.precedence, e), t.instance = c;
        case "script":
          return c = Na(n.src), (u = e.querySelector(
            Rl(c)
          )) ? (t.instance = u, Qe(u), u) : (a = n, (u = Rt.get(c)) && (a = E({}, n), Tc(a, u)), e = e.ownerDocument || e, u = e.createElement("script"), Qe(u), Ie(u, "link", a), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Ki(a, n.precedence, e));
    return t.instance;
  }
  function Ki(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, c = u, d = 0; d < a.length; d++) {
      var p = a[d];
      if (p.dataset.precedence === t) c = p;
      else if (c !== u) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function Ec(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Tc(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ji = null;
  function Pd(e, t, n) {
    if (Ji === null) {
      var a = /* @__PURE__ */ new Map(), u = Ji = /* @__PURE__ */ new Map();
      u.set(n, a);
    } else
      u = Ji, a = u.get(n), a || (a = /* @__PURE__ */ new Map(), u.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), u = 0; u < n.length; u++) {
      var c = n[u];
      if (!(c[ka] || c[Ke] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var d = c.getAttribute(t) || "";
        d = e + d;
        var p = a.get(d);
        p ? p.push(c) : a.set(d, [c]);
      }
    }
    return a;
  }
  function eh(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function uy(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function th(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function sy(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var u = Da(a.href), c = t.querySelector(
          Ol(u)
        );
        if (c) {
          t = c._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Fi.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = c, Qe(c);
          return;
        }
        c = t.ownerDocument || t, a = Wd(a), (u = Rt.get(u)) && Ec(a, u), c = c.createElement("link"), Qe(c);
        var d = c;
        d._p = new Promise(function(p, v) {
          d.onload = p, d.onerror = v;
        }), Ie(c, "link", a), n.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = Fi.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var _c = 0;
  function cy(e, t) {
    return e.stylesheets && e.count === 0 && Ii(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && Ii(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + t);
      0 < e.imgBytes && _c === 0 && (_c = 62500 * Yg());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Ii(e, e.stylesheets), e.unsuspend)) {
            var c = e.unsuspend;
            e.unsuspend = null, c();
          }
        },
        (e.imgBytes > _c ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Fi() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Ii(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var Wi = null;
  function Ii(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Wi = /* @__PURE__ */ new Map(), t.forEach(oy, e), Wi = null, Fi.call(e));
  }
  function oy(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Wi.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Wi.set(e, n);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < u.length; c++) {
          var d = u[c];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") && (n.set(d.dataset.precedence, d), a = d);
        }
        a && n.set(null, a);
      }
      u = t.instance, d = u.getAttribute("data-precedence"), c = n.get(d) || a, c === a && n.set(null, u), n.set(d, u), this.count++, a = Fi.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), c ? c.parentNode.insertBefore(u, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Ul = {
    $$typeof: ee,
    Provider: null,
    Consumer: null,
    _currentValue: I,
    _currentValue2: I,
    _threadCount: 0
  };
  function ry(e, t, n, a, u, c, d, p, v) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = vu(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = vu(0), this.hiddenUpdates = vu(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = c, this.onRecoverableError = d, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = v, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function nh(e, t, n, a, u, c, d, p, v, z, C, H) {
    return e = new ry(
      e,
      t,
      n,
      d,
      v,
      z,
      C,
      H,
      p
    ), t = 1, c === !0 && (t |= 24), c = pt(3, null, null, t), e.current = c, c.stateNode = e, t = ns(), t.refCount++, e.pooledCache = t, t.refCount++, c.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, us(c), e;
  }
  function ah(e) {
    return e ? (e = fa, e) : fa;
  }
  function lh(e, t, n, a, u, c) {
    u = ah(u), a.context === null ? a.context = u : a.pendingContext = u, a = dn(t), a.payload = { element: n }, c = c === void 0 ? null : c, c !== null && (a.callback = c), n = hn(e, a, t), n !== null && (ct(n, e, t), ol(n, e, t));
  }
  function ih(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ac(e, t) {
    ih(e, t), (e = e.alternate) && ih(e, t);
  }
  function uh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ln(e, 67108864);
      t !== null && ct(t, e, 67108864), Ac(e, 67108864);
    }
  }
  function sh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = bt();
      t = bu(t);
      var n = Ln(e, t);
      n !== null && ct(n, e, t), Ac(e, t);
    }
  }
  var Pi = !0;
  function fy(e, t, n, a) {
    var u = N.T;
    N.T = null;
    var c = B.p;
    try {
      B.p = 2, wc(e, t, n, a);
    } finally {
      B.p = c, N.T = u;
    }
  }
  function dy(e, t, n, a) {
    var u = N.T;
    N.T = null;
    var c = B.p;
    try {
      B.p = 8, wc(e, t, n, a);
    } finally {
      B.p = c, N.T = u;
    }
  }
  function wc(e, t, n, a) {
    if (Pi) {
      var u = zc(a);
      if (u === null)
        fc(
          e,
          t,
          a,
          eu,
          n
        ), oh(e, a);
      else if (py(
        u,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (oh(e, a), t & 4 && -1 < hy.indexOf(e)) {
        for (; u !== null; ) {
          var c = ea(u);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var d = Dn(c.pendingLanes);
                  if (d !== 0) {
                    var p = c;
                    for (p.pendingLanes |= 2, p.entangledLanes |= 2; d; ) {
                      var v = 1 << 31 - dt(d);
                      p.entanglements[1] |= v, d &= ~v;
                    }
                    Lt(c), (me & 6) === 0 && (Hi = rt() + 500, wl(0));
                  }
                }
                break;
              case 31:
              case 13:
                p = Ln(c, 2), p !== null && ct(p, c, 2), Li(), Ac(c, 2);
            }
          if (c = zc(a), c === null && fc(
            e,
            t,
            a,
            eu,
            n
          ), c === u) break;
          u = c;
        }
        u !== null && a.stopPropagation();
      } else
        fc(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function zc(e) {
    return e = xu(e), Mc(e);
  }
  var eu = null;
  function Mc(e) {
    if (eu = null, e = Pn(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = h(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return eu = e, null;
  }
  function ch(e) {
    switch (e) {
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
        switch (Ip()) {
          case mo:
            return 2;
          case go:
            return 8;
          case Xl:
          case Pp:
            return 32;
          case yo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var xc = !1, An = null, wn = null, zn = null, Cl = /* @__PURE__ */ new Map(), Dl = /* @__PURE__ */ new Map(), Mn = [], hy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function oh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        An = null;
        break;
      case "dragenter":
      case "dragleave":
        wn = null;
        break;
      case "mouseover":
      case "mouseout":
        zn = null;
        break;
      case "pointerover":
      case "pointerout":
        Cl.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Dl.delete(t.pointerId);
    }
  }
  function Nl(e, t, n, a, u, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: c,
      targetContainers: [u]
    }, t !== null && (t = ea(t), t !== null && uh(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function py(e, t, n, a, u) {
    switch (t) {
      case "focusin":
        return An = Nl(
          An,
          e,
          t,
          n,
          a,
          u
        ), !0;
      case "dragenter":
        return wn = Nl(
          wn,
          e,
          t,
          n,
          a,
          u
        ), !0;
      case "mouseover":
        return zn = Nl(
          zn,
          e,
          t,
          n,
          a,
          u
        ), !0;
      case "pointerover":
        var c = u.pointerId;
        return Cl.set(
          c,
          Nl(
            Cl.get(c) || null,
            e,
            t,
            n,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return c = u.pointerId, Dl.set(
          c,
          Nl(
            Dl.get(c) || null,
            e,
            t,
            n,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function rh(e) {
    var t = Pn(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = h(n), t !== null) {
            e.blockedOn = t, _o(e.priority, function() {
              sh(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, _o(e.priority, function() {
              sh(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function tu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = zc(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        Mu = a, n.target.dispatchEvent(a), Mu = null;
      } else
        return t = ea(n), t !== null && uh(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function fh(e, t, n) {
    tu(e) && n.delete(t);
  }
  function my() {
    xc = !1, An !== null && tu(An) && (An = null), wn !== null && tu(wn) && (wn = null), zn !== null && tu(zn) && (zn = null), Cl.forEach(fh), Dl.forEach(fh);
  }
  function nu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, xc || (xc = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      my
    )));
  }
  var au = null;
  function dh(e) {
    au !== e && (au = e, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        au === e && (au = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], u = e[t + 2];
          if (typeof a != "function") {
            if (Mc(a || n) === null)
              continue;
            break;
          }
          var c = ea(n);
          c !== null && (e.splice(t, 3), t -= 3, zs(
            c,
            {
              pending: !0,
              data: u,
              method: n.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function $a(e) {
    function t(v) {
      return nu(v, e);
    }
    An !== null && nu(An, e), wn !== null && nu(wn, e), zn !== null && nu(zn, e), Cl.forEach(t), Dl.forEach(t);
    for (var n = 0; n < Mn.length; n++) {
      var a = Mn[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Mn.length && (n = Mn[0], n.blockedOn === null); )
      rh(n), n.blockedOn === null && Mn.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var u = n[a], c = n[a + 1], d = u[nt] || null;
        if (typeof c == "function")
          d || dh(n);
        else if (d) {
          var p = null;
          if (c && c.hasAttribute("formAction")) {
            if (u = c, d = c[nt] || null)
              p = d.formAction;
            else if (Mc(u) !== null) continue;
          } else p = d.action;
          typeof p == "function" ? n[a + 1] = p : (n.splice(a, 3), a -= 3), dh(n);
        }
      }
  }
  function hh() {
    function e(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
        handler: function() {
          return new Promise(function(d) {
            return u = d;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function Oc(e) {
    this._internalRoot = e;
  }
  lu.prototype.render = Oc.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var n = t.current, a = bt();
    lh(n, a, e, t, null, null);
  }, lu.prototype.unmount = Oc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      lh(e.current, 2, null, e, null, null), Li(), t[In] = null;
    }
  };
  function lu(e) {
    this._internalRoot = e;
  }
  lu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = To();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Mn.length && t !== 0 && t < Mn[n].priority; n++) ;
      Mn.splice(n, 0, e), n === 0 && rh(e);
    }
  };
  var ph = i.version;
  if (ph !== "19.2.8")
    throw Error(
      o(
        527,
        ph,
        "19.2.8"
      )
    );
  B.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = y(t), e = e !== null ? _(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var gy = {
    bundleType: 0,
    version: "19.2.8",
    rendererPackageName: "react-dom",
    currentDispatcherRef: N,
    reconcilerVersion: "19.2.8"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var iu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!iu.isDisabled && iu.supportsFiber)
      try {
        Xa = iu.inject(
          gy
        ), ft = iu;
      } catch {
      }
  }
  return Hl.createRoot = function(e, t) {
    if (!r(e)) throw Error(o(299));
    var n = !1, a = "", u = Ef, c = Tf, d = _f;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (d = t.onRecoverableError)), t = nh(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      u,
      c,
      d,
      hh
    ), e[In] = t.current, rc(e), new Oc(t);
  }, Hl.hydrateRoot = function(e, t, n) {
    if (!r(e)) throw Error(o(299));
    var a = !1, u = "", c = Ef, d = Tf, p = _f, v = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onUncaughtError !== void 0 && (c = n.onUncaughtError), n.onCaughtError !== void 0 && (d = n.onCaughtError), n.onRecoverableError !== void 0 && (p = n.onRecoverableError), n.formState !== void 0 && (v = n.formState)), t = nh(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      u,
      v,
      c,
      d,
      p,
      hh
    ), t.context = ah(null), n = t.current, a = bt(), a = bu(a), u = dn(a), u.callback = null, hn(n, u, a), n = a, t.current.lanes = n, Qa(t, n), Lt(t), e[In] = t.current, rc(e), new lu(t);
  }, Hl.version = "19.2.8", Hl;
}
var Ah;
function Ry() {
  if (Ah) return Cc.exports;
  Ah = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), Cc.exports = Oy(), Cc.exports;
}
var Uy = Ry();
const Cy = "self-learning", Dy = "0.1.0", wh = 4, Ny = "codefyui-locale";
function to() {
  var l;
  try {
    const i = window.localStorage.getItem(Ny);
    if (i === "en" || i === "zh-TW") return i;
  } catch {
  }
  return (l = navigator.language) != null && l.startsWith("zh") ? "zh-TW" : "en";
}
const zh = {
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
  "run.milestone": "Running the milestone...",
  "settings.provider": "Provider",
  "settings.model": "Model",
  "settings.apiKey": "API key",
  "settings.baseUrl": "Endpoint",
  "settings.keyPlaintext": "Stored in this browser, in plain text. Anything else running as you can read it.",
  "settings.loadModels": "List the models",
  "settings.loadingModels": "Asking...",
  "settings.modelsFailed": "Could not list the models: {error}",
  "settings.codexSignedIn": "Signed in to ChatGPT {account}",
  "settings.codexSignedOut": "Not signed in. Sign in to ChatGPT from the editor Settings; this provider needs no key.",
  "compose.problem": "What should the lesson teach?",
  "compose.placeholder": "Train a small CNN on MNIST and plot the loss",
  "compose.generate": "Generate a lesson",
  "compose.building": "Building the graph, turn {turn} of {max}...",
  "compose.decomposing": "Splitting it into teaching steps...",
  "compose.buildFailed": "Could not build a working graph: {reason}",
  "compose.needsProblem": "Type what the lesson should teach first.",
  "compose.settings": "Model settings",
  "compose.demo": "Or replay the built-in demo"
}, $y = {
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
  "run.milestone": "正在執行里程碑...",
  "settings.provider": "服務商",
  "settings.model": "模型",
  "settings.apiKey": "API 金鑰",
  "settings.baseUrl": "端點網址",
  "settings.keyPlaintext": "金鑰以明文存在這個瀏覽器裡，任何以你的身分執行的程式都讀得到。",
  "settings.loadModels": "列出可用模型",
  "settings.loadingModels": "查詢中...",
  "settings.modelsFailed": "查不到模型清單：{error}",
  "settings.codexSignedIn": "已登入 ChatGPT {account}",
  "settings.codexSignedOut": "尚未登入。請在編輯器的設定裡登入 ChatGPT，這個服務商不需要金鑰。",
  "compose.problem": "這堂課要教什麼？",
  "compose.placeholder": "用 MNIST 訓練一個小型卷積網路，並把損失畫出來",
  "compose.generate": "產生教材",
  "compose.building": "正在建圖，第 {turn} 輪，最多 {max} 輪...",
  "compose.decomposing": "正在拆成教學步驟...",
  "compose.buildFailed": "建不出可以執行的圖：{reason}",
  "compose.needsProblem": "請先寫下這堂課要教什麼。",
  "compose.settings": "模型設定",
  "compose.demo": "或者重播內建的示範課程"
};
function no(l) {
  const i = l === "en" ? zh : $y;
  return function(o, r) {
    const f = i[o] ?? zh[o];
    return r ? f.replace(
      /\{(\w+)\}/g,
      (h, m) => m in r ? String(r[m]) : h
    ) : f;
  };
}
function Hy(l) {
  const i = [], s = Fy(l), o = /* @__PURE__ */ new Map();
  for (const [m, g] of l.groups.entries())
    for (const y of g.refs) {
      const _ = o.get(y);
      _ ? _.push(m) : o.set(y, [m]);
    }
  const r = [...o].filter(([, m]) => m.length > 1);
  for (const [m, g] of r) {
    const y = [...new Set(g)];
    i.push({
      code: "partition",
      message: y.length > 1 ? `Steps ${y.join(" and ")} both introduce '${m}'; exactly one step may.` : `Step ${y[0]} introduces '${m}' more than once.`,
      steps: y,
      refs: [m]
    });
  }
  const f = new Set(s);
  for (const [m, g] of o) {
    if (f.has(m)) continue;
    const y = [...new Set(g)];
    i.push({
      code: "partition",
      message: `Step ${y.join(" and ")} introduces '${m}', which is not a node in the graph.`,
      steps: y,
      refs: [m]
    });
  }
  const h = s.filter((m) => !o.has(m));
  return h.length > 0 && i.push({
    code: "partition",
    message: `No step introduces ${bp(h)}, so the lesson never builds ${h.length === 1 ? "it" : "them"}.`,
    steps: [],
    refs: h
  }), i;
}
function jy(l) {
  const i = [], s = new Map(l.canonicalOrder.map((o, r) => [o, r]));
  for (const [o, r] of l.groups.entries()) {
    const f = r.refs.map((g) => s.get(g)).filter((g) => g !== void 0);
    if (f.length === 0) continue;
    const h = new Set(f), m = [];
    for (let g = Math.min(...f); g <= Math.max(...f); g += 1) {
      if (h.has(g)) continue;
      const y = l.canonicalOrder[g];
      y !== void 0 && m.push(y);
    }
    m.length !== 0 && i.push({
      code: "contiguity",
      message: `Step ${o} is not one run of the build order: it reaches past ${bp(m)}, which ${m.length === 1 ? "it does" : "they do"} not introduce.`,
      steps: [o],
      refs: m
    });
  }
  return i;
}
function Ly(l) {
  const i = [], s = l.graph.edges.filter((h) => !yp(h)), o = qy(l), r = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set();
  for (const [h, m] of l.groups.entries()) {
    for (const g of m.refs) r.add(g);
    for (const g of s) {
      const y = l.byNodeId[g.target];
      if (y === void 0 || !r.has(y)) continue;
      const _ = l.byNodeId[g.source];
      if (_ !== void 0 && r.has(_) || f.has(g.id)) continue;
      f.add(g.id);
      const E = _ ?? g.source, A = _ === void 0 ? void 0 : o.get(_);
      i.push({
        code: "prefix-closure",
        message: A === void 0 ? `Step ${h} introduces '${y}', but its input '${E}' is in no step at all.` : `Step ${h} introduces '${y}' before '${E}', which feeds it in step ${A}.`,
        steps: [h],
        refs: [E, y]
      });
    }
  }
  return i;
}
function yp(l) {
  return l.sourceHandle === "trigger";
}
function qy(l) {
  const i = /* @__PURE__ */ new Map();
  for (const [s, o] of l.groups.entries())
    for (const r of o.refs)
      i.has(r) || i.set(r, s);
  return i;
}
const Mh = 3;
function By(l) {
  var f;
  const i = l.groups.map((h) => h.refs.length), s = Gy(i);
  if (s <= 0) return [];
  const o = Mh * s, r = [];
  for (const [h, m] of i.entries())
    m <= o || r.push({
      code: "balance",
      message: `Step ${h} introduces ${m} nodes, more than ${Mh}x the median step of ${s}; split it.`,
      steps: [h],
      refs: [...((f = l.groups[h]) == null ? void 0 : f.refs) ?? []]
    });
  return r;
}
function Gy(l) {
  if (l.length === 0) return 0;
  const i = [...l].sort((o, r) => o - r), s = Math.floor(i.length / 2);
  return i.length % 2 === 1 ? i[s] ?? 0 : ((i[s - 1] ?? 0) + (i[s] ?? 0)) / 2;
}
function Yy(l, i) {
  const s = [], o = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
  for (const m of i.graph.nodes) {
    const g = i.byNodeId[m.id];
    g !== void 0 && o.set(g, m.type), r.add(m.type), r.add(Hc(m.type));
  }
  const f = [...r].sort((m, g) => g.length - m.length || m.localeCompare(g)), h = /* @__PURE__ */ new Set();
  for (const [m, g] of l.entries()) {
    for (const _ of g.refs) {
      const E = o.get(_);
      E !== void 0 && (h.add(E), h.add(Hc(E)));
    }
    let y = Xy(g.body);
    for (const _ of f) {
      if (h.has(_)) continue;
      const E = new RegExp(
        String.raw`(?<![\w-])` + Vy(_) + String.raw`(?![\w-])`,
        "g"
      );
      if (!E.test(y)) continue;
      y = y.replace(E, (U) => " ".repeat(U.length));
      const A = [];
      for (const [U, x] of o)
        h.has(x) || (x === _ || Hc(x) === _) && A.push(U);
      s.push({
        code: "prose-grounding",
        message: `Step ${m} names '${_}', which no step up to here puts on the canvas.`,
        steps: [m],
        refs: A
      });
    }
  }
  return s;
}
function Hc(l) {
  const i = l.lastIndexOf(":");
  return i >= 0 ? l.slice(i + 1) : l;
}
function Xy(l) {
  const i = (s) => s.replace(/[^\n]/g, " ");
  return l.replace(/^[ \t]*(```|~~~)[\s\S]*?^[ \t]*\1[ \t]*$/gm, i).replace(/(`+)[\s\S]*?\1/g, i);
}
function Vy(l) {
  return l.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function vp(l, i) {
  return [
    ...Hy(l),
    ...jy(l),
    ...Ly(l),
    ...By(l),
    ...Yy(i, l)
  ];
}
const Qy = 32;
function ky(l) {
  const i = Zy(l), s = l.groups.map(
    (m, g) => ({ origin: g, refs: [...m.refs] })
  );
  let o = !1;
  for (let m = 0; m < Qy; m += 1) {
    const g = /* @__PURE__ */ new Map();
    for (const [E, A] of s.entries())
      for (const U of A.refs)
        g.has(U) || g.set(U, E);
    const y = /* @__PURE__ */ new Map();
    for (const [E, A] of g) {
      let U = -1;
      for (const x of i.get(E) ?? []) {
        const j = g.get(x);
        j !== void 0 && j > U && (U = j);
      }
      U > A && y.set(E, U + 1);
    }
    if (y.size === 0) {
      o = !0;
      break;
    }
    const _ = Math.max(...y.values());
    for (; s.length <= _; ) s.push({ origin: null, refs: [] });
    for (const E of s)
      E.refs = E.refs.filter((A) => !y.has(A));
    for (const [E, A] of y) s[A].refs.push(E);
  }
  if (!o)
    return {
      groups: l.groups.map((m) => ({ refs: [...m.refs] })),
      changed: []
    };
  const r = s.filter((m) => m.refs.length > 0), f = [];
  return { groups: r.map((m, g) => {
    var _;
    const y = m.origin === null || (_ = l.groups[m.origin]) == null ? void 0 : _.refs;
    return y !== void 0 && Ky(y, m.refs) ? { refs: [...m.refs] } : (f.push(g), { refs: Jy(m.refs, l) });
  }), changed: f };
}
function Zy(l) {
  const i = /* @__PURE__ */ new Map();
  for (const s of l.graph.edges) {
    if (yp(s)) continue;
    const o = l.byNodeId[s.target], r = l.byNodeId[s.source];
    if (o === void 0 || r === void 0) continue;
    const f = i.get(o);
    f ? f.push(r) : i.set(o, [r]);
  }
  return i;
}
function Ky(l, i) {
  const s = new Set(l), o = new Set(i);
  if (s.size !== o.size) return !1;
  for (const r of s) if (!o.has(r)) return !1;
  return !0;
}
function Jy(l, i) {
  const s = new Map(i.canonicalOrder.map((o, r) => [o, r]));
  return [...l].sort(
    (o, r) => (s.get(o) ?? Number.MAX_SAFE_INTEGER) - (s.get(r) ?? Number.MAX_SAFE_INTEGER)
  );
}
function Fy(l) {
  const i = [];
  for (const s of l.graph.nodes) {
    const o = l.byNodeId[s.id];
    o !== void 0 && i.push(o);
  }
  return i;
}
function bp(l) {
  return l.map((i) => `'${i}'`).join(", ");
}
const Wy = "trigger", Iy = "__trigger";
function Py(l) {
  const { graph: i, byRef: s, groups: o } = l, r = new Map(i.nodes.map((U) => [U.id, U])), f = [], h = /* @__PURE__ */ new Set(), m = (U) => {
    const x = s[U], j = x === void 0 ? void 0 : r.get(x);
    return j || (h.has(U) || (h.add(U), f.push(
      x === void 0 ? `ref '${U}' is not one of the graph's refs; they are: ${Object.keys(s).join(", ") || "(none)"}` : `ref '${U}' points at node id '${x}', which is not in the proven graph`
    )), null);
  }, g = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map();
  o.forEach((U, x) => {
    for (const j of U.refs) {
      const R = m(j);
      R && (g.set(R.id, x), y.set(R.id, j), _.set(R.id, [..._.get(R.id) ?? [], { ref: j, group: x }]));
    }
  });
  for (const U of i.nodes) {
    const x = _.get(U.id) ?? [];
    if (x.length === 0)
      f.push(
        `node '${U.id}' (${U.type}) is in the proven graph but no group introduces it`
      );
    else if (x.length > 1) {
      const j = x.map((R) => `'${R.ref}' in group ${R.group + 1}`).join(", ");
      f.push(
        `node '${U.id}' (${U.type}) is introduced by more than one group: ${j}`
      );
    }
  }
  for (const U of i.edges)
    for (const x of [U.source, U.target])
      r.has(x) || f.push(
        `edge '${U.id}' reaches node '${x}', which is not in the proven graph`
      );
  if (o.forEach((U, x) => {
    for (const j of U.setParams ?? []) {
      const R = m(j.ref);
      if (!R) continue;
      const G = g.get(R.id);
      if (G !== void 0 && G > x) {
        const k = j.keys.map((ee) => `'${ee}'`).join(", ");
        f.push(
          `group ${x + 1} reveals ${k} of ref '${j.ref}', but '${j.ref}' is not introduced until group ${G + 1}`
        );
      }
      for (const k of j.keys)
        if (!Object.prototype.hasOwnProperty.call(R.data.params, k)) {
          const ee = Object.keys(R.data.params).join(", ") || "(none)";
          f.push(
            `group ${x + 1} defers parameter '${k}' of ref '${j.ref}' (node '${R.id}'), but that node has no such parameter; it has: ${ee}`
          );
        }
    }
  }), f.length > 0) throw new e0(f);
  const E = /* @__PURE__ */ new Map();
  for (const U of o)
    for (const x of U.setParams ?? []) {
      const j = E.get(x.ref) ?? /* @__PURE__ */ new Set();
      for (const R of x.keys) j.add(R);
      E.set(x.ref, j);
    }
  const A = o.map((U) => {
    const x = U.refs.map((R) => {
      const G = r.get(s[R]), k = E.get(R), ee = Object.fromEntries(
        Object.entries(G.data.params).filter(([de]) => !(k != null && k.has(de)))
      ), ie = {
        op: "add_node",
        ref: R,
        node_type: G.type,
        position: { x: G.position.x, y: G.position.y }
      };
      return Object.keys(ee).length > 0 && (ie.params = ee), ie;
    }), j = [];
    for (const R of U.setParams ?? []) {
      const G = r.get(s[R.ref]);
      x.push({
        op: "set_params",
        node_id: R.ref,
        params: Object.fromEntries(R.keys.map((k) => [k, G.data.params[k]]))
      }), j.includes(R.ref) || j.push(R.ref);
    }
    return { ops: x, introduces: [...U.refs], reveals: j };
  });
  for (const U of i.edges) {
    const x = Math.max(g.get(U.source), g.get(U.target)), j = U.sourceHandle === Wy;
    A[x].ops.push({
      op: "connect",
      source: y.get(U.source),
      source_handle: U.sourceHandle,
      target: y.get(U.target),
      target_handle: j ? Iy : U.targetHandle
    });
  }
  return A;
}
class e0 extends Error {
  constructor(s) {
    super(`cannot derive lesson steps from this grouping:
- ${s.join(`
- `)}`);
    Wn(this, "problems");
    this.name = "DeriveError", this.problems = s;
  }
}
function Sp(l) {
  const s = [...l.nodes].sort((m, g) => m.position.x !== g.position.x ? m.position.x - g.position.x : m.position.y !== g.position.y ? m.position.y - g.position.y : m.id < g.id ? -1 : m.id > g.id ? 1 : 0).map((m) => m.id), o = new Set(s), r = l.edges.filter((m) => o.has(m.source) && o.has(m.target)), f = new Map(s.map((m, g) => [m, g]));
  return r.every((m) => f.get(m.source) < f.get(m.target)) ? { order: s, usedFallback: !1 } : t0(s, r);
}
function t0(l, i) {
  const s = new Map(l.map((g) => [g, 0])), o = new Map(l.map((g) => [g, []])), r = /* @__PURE__ */ new Set();
  for (const g of i) {
    const y = `${g.source}->${g.target}`;
    r.has(y) || (r.add(y), o.get(g.source).push(g.target), s.set(g.target, s.get(g.target) + 1));
  }
  const f = l.filter((g) => s.get(g) === 0), h = [];
  for (; f.length > 0; ) {
    const g = f.shift();
    h.push(g);
    for (const y of o.get(g)) {
      const _ = s.get(y) - 1;
      if (s.set(y, _), _ === 0) {
        const E = f.findIndex((A) => l.indexOf(A) > l.indexOf(y));
        E === -1 ? f.push(y) : f.splice(E, 0, y);
      }
    }
  }
  if (h.length === l.length) return { order: h, usedFallback: !0 };
  const m = l.filter((g) => !h.includes(g));
  return { order: [...h, ...m], usedFallback: !0, cycle: m };
}
function n0(l) {
  const s = l.slice(l.lastIndexOf(":") + 1).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  return s ? /^[a-z]/.test(s) ? s : `n_${s}` : "node";
}
function ao(l) {
  const i = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  for (const f of l.nodes) {
    const h = n0(f.type);
    let m = r.get(h) ?? 1, g = h;
    for (; o.has(g); )
      m += 1, g = `${h}_${m}`;
    r.set(h, m), o.add(g), i[f.id] = g, s[g] = f.id;
  }
  return { byNodeId: i, byRef: s };
}
function Ep(l, i) {
  const s = /* @__PURE__ */ new Set();
  for (const r of l)
    r.op === "add_node" && r.ref && s.add(r.ref);
  const o = (r, f, h) => {
    if (s.has(r)) return r;
    const m = i.get(r);
    if (m !== void 0) return m;
    throw new Error(
      `op ${f} (${h}) names '${r}', which no batch has bound to a real node id; refusing the batch rather than half-applying it`
    );
  };
  return l.map((r, f) => {
    switch (r.op) {
      case "connect":
        return {
          ...r,
          source: o(r.source, f, r.op),
          target: o(r.target, f, r.op)
        };
      case "set_params":
      case "remove_node":
        return { ...r, node_id: o(r.node_id, f, r.op) };
      case "remove_edge":
        return {
          ...r,
          source: o(r.source, f, r.op),
          target: o(r.target, f, r.op)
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
function Tp(l, i, s) {
  const o = new Map(i.results.map((r) => [r.index, r]));
  l.forEach((r, f) => {
    if (r.op !== "add_node" || !r.ref) return;
    const h = o.get(f);
    if (h && !h.ok) return;
    const m = i.refs[r.ref] ?? (h == null ? void 0 : h.node_id);
    m !== void 0 && s.set(r.ref, m);
  });
}
const a0 = {
  // CPU and a fixed seed by default: a lesson has to produce the same numbers
  // on the teacher's laptop and in the student's classroom, and a milestone
  // that quietly picked up a GPU would not.
  runOptions: { device: "cpu", seed: 7, deterministic: !0 },
  runTimeoutMs: 3e5
};
function lo(l, i = {}) {
  const { runOptions: s, runTimeoutMs: o } = { ...a0, ...i }, r = ao(l.graph), f = Sp(l.graph), h = l.draft.steps.map((A) => ({ refs: A.refs })), m = {
    graph: l.graph,
    byRef: r.byRef,
    byNodeId: r.byNodeId,
    canonicalOrder: f.order.map((A) => r.byNodeId[A]),
    groups: h
  }, g = vp(
    m,
    l.draft.steps.map((A) => ({ body: A.body, refs: A.refs }))
  );
  if (g.length > 0) return { steps: [], issues: g, refs: r, order: f };
  const y = l.draft.steps.map(
    (A) => A.setParams ? { refs: A.refs, setParams: A.setParams } : { refs: A.refs }
  ), _ = Py({ graph: l.graph, byRef: r.byRef, groups: y });
  return { steps: l.draft.steps.map((A, U) => {
    const x = _[U];
    return {
      id: A.id,
      // One-based, so a step number in a report is the number a reader counts.
      index: U + 1,
      title: A.title,
      summary: A.summary,
      body: A.body,
      ops: x.ops,
      introduces: x.introduces,
      reveals: x.reveals,
      checkpoint: l0(A.checkpoint, A.mayFailBecause, s, o),
      expected: A.expectedMetrics ? { canvas: A.expectedCanvas, metrics: A.expectedMetrics } : { canvas: A.expectedCanvas }
    };
  }), issues: [], refs: r, order: f };
}
function l0(l, i, s, o) {
  switch (l) {
    case "run":
      return { kind: "run", options: s, timeoutMs: o };
    case "may-fail":
      return {
        kind: "may-fail",
        because: i ?? "the graph is deliberately incomplete at this point"
      };
    case "skip":
      return { kind: "skip" };
    default:
      return { kind: "validate" };
  }
}
class io extends Error {
  constructor(s) {
    super(
      `Refusing to edit the canvas: the block ${s.join(" > ")} is open, and edits would land inside it. Step out to the graph first.`
    );
    Wn(this, "path");
    this.name = "BlockOpenError", this.path = s;
  }
}
function uo(l) {
  const i = () => {
    const s = l.graph.getView();
    return { atTopLevel: s.atTopLevel, path: s.path.map((o) => o.name) };
  };
  return {
    snapshot: () => l.graph.getGraph(),
    definitions: () => l.graph.getNodeDefinitions(),
    location: i,
    apply(s) {
      const o = i();
      if (!o.atTopLevel) throw new io(o.path);
      return l.graph.applyOperations(s);
    }
  };
}
function i0(l) {
  let i = "", s = null;
  const o = (r) => {
    var f, h, m;
    for (const g of r.split(`
`)) {
      if (s) return;
      if (!g.startsWith("data:")) continue;
      const y = g.slice(5).trim();
      if (!y || y === "[DONE]") continue;
      let _;
      try {
        _ = JSON.parse(y);
      } catch {
        continue;
      }
      _.type === "text_delta" ? (f = l.onText) == null || f.call(l, String(_.text)) : _.type === "done" ? (s = "done", (h = l.onDone) == null || h.call(l, _)) : _.type === "error" && (s = "error", (m = l.onError) == null || m.call(
        l,
        typeof _.message == "string" && _.message.trim() ? _.message : "the LLM proxy reported an error without a message"
      ));
    }
  };
  return {
    feed(r) {
      if (s) return;
      i = (i + r).replace(/\r\n/g, `
`);
      const f = i.split(`

`);
      i = f.pop() ?? "";
      for (const h of f) o(h);
    },
    end() {
      var f;
      const r = i;
      i = "", r.trim() && o(r), !s && ((f = l.onError) == null || f.call(
        l,
        "the LLM stream ended without a `done` event, so the answer is incomplete"
      ), s = "error");
    }
  };
}
const _p = "__parse_error__";
function u0(l) {
  return l != null && _p in l;
}
const s0 = 4096, c0 = 0.02;
function Jc(l) {
  return {
    /**
     * Stream one turn, and resolve only when it actually finished.
     *
     * Both channels are used, and they are for different readers: `handlers`
     * is for whatever is rendering the answer as it arrives, and the returned
     * promise is for control flow. A failure therefore reaches `onError` AND
     * rejects — the half-written bubble on screen needs marking failed, and
     * the caller awaiting the turn needs to not continue.
     */
    async chat(i, s, o) {
      const r = i.max_tokens ?? s0, f = await l.http.fetch("/api/llm/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...i, max_tokens: r }),
        signal: o
      });
      if (!f.ok)
        return xh(
          s,
          `the LLM proxy returned HTTP ${f.status}: ${await Oh(f)}`
        );
      if (!f.body)
        return xh(s, "the LLM proxy returned no body to stream");
      let h, m;
      const g = i0({
        onText: (E) => {
          var A;
          return (A = s.onText) == null ? void 0 : A.call(s, E);
        },
        onDone: (E) => {
          var A;
          h = o0(E, r), (A = s.onDone) == null || A.call(s, E);
        },
        onError: (E) => {
          var A;
          m ?? (m = E), (A = s.onError) == null || A.call(s, E);
        }
      }), y = f.body.getReader(), _ = new TextDecoder();
      try {
        for (; ; ) {
          const { done: E, value: A } = await y.read();
          if (E) break;
          g.feed(_.decode(A, { stream: !0 }));
        }
      } finally {
        y.releaseLock();
      }
      if (g.end(), h) return h;
      throw new Error(m ?? "the LLM stream ended without a `done` event");
    },
    /**
     * `POST /api/llm/models` — what this provider will answer to today.
     *
     * This one throws rather than degrading to an empty list. There is nothing
     * partial to salvage, and "this provider has no models" is a far more
     * confusing thing to show a user than the 502 that actually happened.
     */
    async listModels(i, s, o) {
      const r = await l.http.fetch("/api/llm/models", {
        method: "POST",
        headers: { "content-type": "application/json" },
        // Omitted rather than sent as null: the request schema treats an
        // absent key and an empty one differently for the codex provider,
        // which is meant to have none at all.
        body: JSON.stringify({
          provider: i,
          ...s ? { api_key: s } : {},
          ...o ? { base_url: o } : {}
        })
      });
      if (!r.ok)
        throw new Error(
          `the LLM proxy returned HTTP ${r.status}: ${await Oh(r)}`
        );
      const f = await r.json();
      return (Array.isArray(f == null ? void 0 : f.models) ? f.models : []).flatMap((m) => {
        if (typeof m == "string") return m ? [m] : [];
        const g = m == null ? void 0 : m.id;
        return typeof g == "string" && g ? [g] : [];
      });
    },
    /**
     * `GET /api/llm/codex/status` — is the ChatGPT sign-in live?
     *
     * Never rejects. This drives a sign-in affordance, and an unreachable or
     * unhappy server means the same thing to that affordance as a signed-out
     * one does: the user cannot send anything yet. A rejection here would take
     * out whatever panel is rendering the answer, over a question that always
     * has a usable answer.
     */
    async codexStatus() {
      try {
        const i = await l.http.fetch("/api/llm/codex/status");
        if (!i.ok) return { signedIn: !1 };
        const s = await i.json();
        return (s == null ? void 0 : s.status) !== "logged_in" ? { signedIn: !1 } : typeof s.email == "string" && s.email ? { signedIn: !0, account: s.email } : { signedIn: !0 };
      } catch {
        return { signedIn: !1 };
      }
    }
  };
}
function o0(l, i) {
  var r;
  const s = l.usage ?? {}, o = ((r = l.message) == null ? void 0 : r.tool_calls) ?? [];
  return {
    message: l.message,
    // Handed over verbatim, sentinel and all: the caller has to be able to say
    // WHICH call broke, and to send the assistant message back to the provider
    // unchanged on the next turn.
    toolCalls: o,
    stopReason: l.stop_reason,
    usage: s,
    truncated: r0(s, i),
    unparseableToolArguments: o.some(
      (f) => u0(f == null ? void 0 : f.arguments)
    )
  };
}
function r0(l, i) {
  const s = l.output_tokens;
  return typeof s != "number" || !Number.isFinite(s) || !Number.isFinite(i) || i <= 0 ? !1 : s >= i * (1 - c0);
}
function xh(l, i) {
  var s;
  throw (s = l.onError) == null || s.call(l, i), new Error(i);
}
async function Oh(l) {
  try {
    return (await l.text()).slice(0, 200);
  } catch {
    return "(no body)";
  }
}
const f0 = 2, d0 = 250;
function Ap(l, i = {}) {
  const s = i.now ?? (() => Date.now()), o = i.sleep ?? ((_) => new Promise((E) => setTimeout(E, _))), r = i.waitSeconds ?? f0, f = i.pollIntervalMs ?? d0, h = (_) => `/api/runs/${encodeURIComponent(_)}`;
  async function m(_) {
    try {
      await l.http.fetch(`${h(_)}/cancel`, { method: "POST" });
    } catch {
    }
  }
  async function g(_, E, A) {
    try {
      const U = await l.http.fetch(
        `${h(_)}/events?cursor=${E}&wait=${A}`
      );
      if (!U.ok) return [];
      const x = await jc(U);
      return Array.isArray(x == null ? void 0 : x.events) ? x.events : [];
    } catch {
      return [];
    }
  }
  async function y(_) {
    try {
      const E = await l.http.fetch(h(_));
      return E.ok ? await jc(E) : void 0;
    } catch {
      return;
    }
  }
  return {
    async run(_, E, A) {
      var Ue, Ge;
      const U = s(), x = () => s() - U, j = {}, R = (xe) => {
        var Ve;
        return (Ve = A.onProgress) == null ? void 0 : Ve.call(A, { ...xe, metrics: { ...j } });
      };
      if ((Ue = A.signal) != null && Ue.aborted) throw Rh(A.signal);
      const G = (xe) => ({
        runId: "",
        status: "failed",
        durationMs: x(),
        finalMetrics: {},
        error: xe
      });
      let k;
      try {
        k = await l.http.fetch("/api/runs", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            graph: _,
            options: h0(E),
            name: m0(_)
          })
        });
      } catch (xe) {
        return G(`run submit failed: ${E0(xe)}`);
      }
      if (!k.ok)
        return G(
          `run submit returned HTTP ${k.status}: ${await T0(k)}`
        );
      const ee = await jc(k), ie = Ha(ee == null ? void 0 : ee.run_id);
      if (!ie)
        return G("run submit returned no run_id");
      let de = 0, re, te;
      for (; !re; ) {
        if ((Ge = A.signal) != null && Ge.aborted)
          throw await m(ie), Rh(A.signal);
        const xe = A.timeoutMs - x();
        if (xe <= 0) {
          await m(ie), re = {
            status: "timeout",
            error: `run did not finish within ${A.timeoutMs}ms; cancelled`
          };
          break;
        }
        const Ve = await g(
          ie,
          de,
          y0(Math.min(r, xe / 1e3))
        );
        for (const Ce of Ve)
          if (typeof Ce.cursor == "number" && (de = Math.max(de, Ce.cursor)), Ce.type === "node_status")
            R({ nodeId: Ha(Ce.node_id), status: Ha(Ce.status) });
          else if (Ce.type === "metric") {
            for (const Ye of g0(Ce.points)) {
              const He = Ha(Ye.name);
              He && typeof Ye.value == "number" && Number.isFinite(Ye.value) && (j[He] = Ye.value);
            }
            R({});
          } else Ce.type === "run_finished" && (re = {
            status: Uh(String(Ce.status ?? "failed")),
            error: Ha(Ce.error)
          });
        if (re) break;
        const ge = await y(ie);
        if (ge && !b0(ge.status)) {
          re = { status: Uh(String(ge.status)), error: Ha(ge.error) }, te = ge;
          break;
        }
        await o(f);
      }
      return te ?? (te = await y(ie)), {
        runId: ie,
        status: re.status,
        durationMs: x(),
        finalMetrics: te ? S0(te.final_metrics) : { ...j },
        ...re.error ? { error: re.error } : {}
      };
    },
    cancel: m
  };
}
function h0(l) {
  const i = { device: l.device };
  return typeof l.seed == "number" && (i.seed = l.seed), typeof l.deterministic == "boolean" && (i.deterministic = l.deterministic), typeof l.verbose == "boolean" && (i.verbose = l.verbose), i;
}
const p0 = 64;
function m0(l) {
  return `self-learning: ${(typeof l.name == "string" ? l.name.trim() : "") || "milestone"}`.slice(0, p0);
}
function g0(l) {
  return Array.isArray(l) ? l : [];
}
function Rh(l) {
  return l.reason ?? new Error("run aborted");
}
function y0(l) {
  return String(Math.round(Math.max(0, l) * 1e3) / 1e3);
}
function Ha(l) {
  return typeof l == "string" && l.trim() ? l : void 0;
}
const v0 = [
  "succeeded",
  "failed",
  "cancelled",
  "interrupted"
];
function Uh(l) {
  return v0.includes(l) ? l : "failed";
}
function b0(l) {
  return l === "running" || l === "queued";
}
function S0(l) {
  const i = {};
  if (l && typeof l == "object")
    for (const [s, o] of Object.entries(l))
      typeof o == "number" && Number.isFinite(o) && (i[s] = o);
  return i;
}
async function jc(l) {
  try {
    return await l.json();
  } catch {
    return;
  }
}
function E0(l) {
  return l instanceof Error ? l.message : String(l);
}
async function T0(l) {
  try {
    return (await l.text()).slice(0, 200);
  } catch {
    return "(no body)";
  }
}
function wp(l) {
  return {
    async validate(i) {
      let s;
      try {
        s = await l.http.fetch("/api/graph/validate", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(i)
        });
      } catch (f) {
        return { valid: !1, errors: [`validate request failed: ${_0(f)}`] };
      }
      if (!s.ok)
        return {
          valid: !1,
          errors: [`validate returned HTTP ${s.status}: ${await A0(s)}`]
        };
      let o;
      try {
        o = await s.json();
      } catch {
        return { valid: !1, errors: ["validate returned a body that is not JSON"] };
      }
      const r = o;
      return {
        valid: r.valid === !0,
        errors: Array.isArray(r.errors) ? r.errors.map(String) : []
      };
    }
  };
}
function _0(l) {
  return l instanceof Error ? l.message : String(l);
}
async function A0(l) {
  try {
    return (await l.text()).slice(0, 200);
  } catch {
    return "(no body)";
  }
}
function w0(l) {
  const i = (o) => String(o).padStart(2, "0");
  return `__selflearn_backup_${`${l.getUTCFullYear()}-${i(l.getUTCMonth() + 1)}-${i(l.getUTCDate())}_${i(l.getUTCHours())}${i(l.getUTCMinutes())}-${i(l.getUTCSeconds())}`}`;
}
async function zp(l, i, s) {
  const o = w0(s);
  try {
    const r = await l.http.fetch("/api/graph/save", {
      method: "POST",
      headers: { "content-type": "application/json" },
      // A copy, so the user's own graph object keeps the name they gave it.
      body: JSON.stringify({ ...i, name: o })
    });
    return r.ok ? { ok: !0, name: o } : { ok: !1, error: `save returned HTTP ${r.status}` };
  } catch (r) {
    return { ok: !1, error: r instanceof Error ? r.message : String(r) };
  }
}
async function z0(l) {
  const i = uo(l);
  if (!i.location().atTopLevel) return { ok: !1, reason: "block-open" };
  const s = i.snapshot(), o = s.nodes.length > 0 || s.edges.length > 0;
  let r;
  if (o) {
    const f = await zp(l, s, /* @__PURE__ */ new Date());
    if (!f.ok) return { ok: !1, reason: "backup", error: f.error };
    r = f.name;
  }
  return i.apply([{ op: "clear_graph" }]), r ? { ok: !0, backedUpAs: r } : { ok: !0 };
}
const ja = {
  provider: "openai-codex",
  model: "gpt-5.6-sol",
  apiKey: ""
}, Mp = "llm-settings";
function xp(l) {
  const i = l.storage.get(Mp);
  if (!i) return { ...ja };
  let s;
  try {
    s = JSON.parse(i);
  } catch {
    return { ...ja };
  }
  if (typeof s != "object" || s === null || Array.isArray(s))
    return { ...ja };
  const o = s, r = {
    provider: jl(o.provider) ?? ja.provider,
    model: jl(o.model) ?? ja.model,
    apiKey: jl(o.apiKey) ?? ja.apiKey
  }, f = jl(o.reasoningEffort);
  f && (r.reasoningEffort = f);
  const h = jl(o.baseUrl);
  return h && (r.baseUrl = h), r;
}
function M0(l, i) {
  l.storage.set(Mp, JSON.stringify(i));
}
function jl(l) {
  return typeof l == "string" ? l : void 0;
}
const Fc = 40, uu = [
  "add_node",
  "connect",
  "set_params",
  "remove_node",
  "remove_edge"
];
function x0(l = {}) {
  const { allowRemoval: i = !0 } = l, s = i ? [...uu] : uu.filter((o) => !o.startsWith("remove_"));
  return [
    {
      name: "apply_graph_ops",
      description: "Apply a batch of operations to the canvas. Failing operations are skipped and reported one by one; the rest of the batch still applies, so read the errors and fix only what failed. The result tells you what is on the canvas afterwards.",
      input_schema: {
        type: "object",
        properties: {
          rationale: {
            type: "string",
            description: "One sentence: what this batch is building and why."
          },
          ops: {
            type: "array",
            maxItems: Fc,
            items: {
              type: "object",
              properties: {
                op: { type: "string", enum: s },
                node_type: {
                  type: "string",
                  description: 'add_node: the node type, spelled exactly as the catalog spells it, including any pack prefix such as "foundations:Edu-KNN".'
                },
                ref: {
                  type: "string",
                  description: 'add_node: your own name for this node, e.g. "conv1". Use it in later operations and in later batches instead of a node id.'
                },
                params: {
                  type: "object",
                  description: "add_node or set_params: parameter names to values."
                },
                node_id: { type: "string", description: "set_params or remove_node: a ref." },
                source: { type: "string", description: "connect or remove_edge: the source ref." },
                source_handle: { type: "string", description: "The output port name on the source." },
                target: { type: "string", description: "connect or remove_edge: the target ref." },
                target_handle: { type: "string", description: "The input port name on the target." }
              },
              required: ["op"]
            }
          }
        },
        required: ["rationale", "ops"]
      }
    },
    {
      name: "validate_graph",
      description: "Ask the server to check the whole graph. Returns every problem at once, not just the first. Call it whenever you think the graph is finished.",
      input_schema: { type: "object", properties: {} }
    },
    {
      name: "lookup_nodes",
      description: "Read the full definition of node types you are about to use: every parameter with its type, default, range and options, and every port. The catalog lines are shortened and may have dropped parameters.",
      input_schema: {
        type: "object",
        properties: {
          names: {
            type: "array",
            items: { type: "string" },
            description: "Node types, spelled exactly as the catalog spells them."
          }
        },
        required: ["names"]
      }
    },
    {
      name: "finish",
      description: "Declare the graph finished. Only accepted once the graph has validated with no errors AND has been run successfully; otherwise you will be told what is still missing and the build continues.",
      input_schema: {
        type: "object",
        properties: {
          summary: {
            type: "string",
            description: "A few sentences: what the graph does, for the teacher who asked."
          }
        },
        required: ["summary"]
      }
    }
  ];
}
const O0 = {
  add_node: ["node_type", "ref"],
  connect: ["source", "source_handle", "target", "target_handle"],
  set_params: ["node_id", "params"],
  remove_node: ["node_id"],
  remove_edge: ["source", "target"]
};
function R0(l, i = {}) {
  const { allowRemoval: s = !0 } = i, o = s ? [...uu] : uu.filter((m) => !m.startsWith("remove_")), r = l.ops;
  if (!Array.isArray(r))
    return La("'ops' is missing, or is not an array of operations.");
  if (r.length === 0)
    return La("The batch is empty. Send the operations you want applied, or call a different tool.");
  if (r.length > Fc)
    return La(
      `The batch has ${r.length} operations and at most ${Fc} are accepted. Send it in several smaller batches.`
    );
  const f = [];
  for (const [m, g] of r.entries()) {
    if (typeof g != "object" || g === null)
      return La(`Operation ${m} is not an object.`);
    const y = g, _ = y.op;
    if (typeof _ != "string" || !o.includes(_))
      return La(
        `Operation ${m} asks for '${String(_)}', which is not available. Available operations: ${o.join(", ")}.`
      );
    const E = (O0[_] ?? []).filter((A) => y[A] === void 0);
    if (E.length > 0)
      return La(
        `Operation ${m} ('${_}') is missing ${E.map((A) => `'${A}'`).join(" and ")}.`
      );
    f.push(U0(_, y));
  }
  return { ok: !0, value: { rationale: typeof l.rationale == "string" ? l.rationale : "", ops: f } };
}
function U0(l, i) {
  switch (l) {
    case "add_node":
      return {
        op: "add_node",
        node_type: String(i.node_type),
        ref: String(i.ref),
        ...Ch(i.params) ? { params: i.params } : {}
      };
    case "connect":
      return {
        op: "connect",
        source: String(i.source),
        source_handle: String(i.source_handle),
        target: String(i.target),
        target_handle: String(i.target_handle)
      };
    case "set_params":
      return {
        op: "set_params",
        node_id: String(i.node_id),
        params: Ch(i.params) ? i.params : {}
      };
    case "remove_node":
      return { op: "remove_node", node_id: String(i.node_id) };
    default:
      return {
        op: "remove_edge",
        source: String(i.source),
        target: String(i.target),
        // Optional in the host's reducer, where leaving them out means "every
        // edge between these two nodes". Passed through only when given, so
        // that meaning survives.
        ...i.source_handle === void 0 ? {} : { source_handle: String(i.source_handle) },
        ...i.target_handle === void 0 ? {} : { target_handle: String(i.target_handle) }
      };
  }
}
function Ch(l) {
  return typeof l == "object" && l !== null && !Array.isArray(l);
}
function La(l) {
  return { ok: !1, error: l };
}
function C0(l, i, s, o = {}) {
  const r = l.results.filter((f) => !f.ok);
  return {
    ok: r.length === 0,
    applied: l.results.length - r.length,
    failed: r.length,
    errors: r.map((f) => {
      var h;
      return {
        index: f.index,
        // The fallback only fires if the host ever reports a failure with no
        // message — every path in its reducer sets one today — and naming the
        // operation is the least that can be salvaged if one ever does not.
        error: f.error ?? `the canvas refused this ${((h = i[f.index]) == null ? void 0 : h.op) ?? "operation"} without saying why`
      };
    }),
    graph_summary: {
      // From the graph rather than from `result.node_count`, which counts the
      // canvas the reducer was working on. They agree today, and the graph is
      // the thing the next batch will be applied to either way.
      nodes: s.nodes.length,
      edges: s.edges.length,
      refs: D0(s, o.bindings),
      unconnected_required: N0(s, o)
    }
  };
}
function D0(l, i) {
  if (!i) return [];
  const s = new Set(l.nodes.map((o) => o.id));
  return [...i.entries()].filter(([, o]) => s.has(o)).map(([o]) => o);
}
function N0(l, i) {
  const { definitions: s, bindings: o } = i;
  if (!s || s.length === 0) return [];
  const r = new Map(s.map((g) => [g.node_name, g])), f = new Set(l.edges.map((g) => `${g.target}\0${g.targetHandle}`)), h = new Map([...o ?? /* @__PURE__ */ new Map()].map(([g, y]) => [y, g])), m = [];
  for (const g of l.nodes) {
    const y = r.get(g.type);
    if (y)
      for (const _ of y.inputs) {
        if (_.optional || f.has(`${g.id}\0${_.name}`)) continue;
        const E = h.get(g.id) ?? g.id;
        m.push(`${E} (${g.type}) input '${_.name}'`);
      }
  }
  return m;
}
const Dh = "Start", Nh = "trigger";
function $h(l, i) {
  return [...L0(l, i), ...H0(l)];
}
const Op = [
  { type: "Split", params: ["chunks"] },
  { type: "PythonScript", params: ["input_ports", "output_ports"] },
  { type: "ComposeTransform", params: ["steps"] },
  { type: "DataMixDataset", params: ["sources"] }
], $0 = Op.map(
  (l) => l.type
);
function H0(l) {
  const i = new Map(Op.map((o) => [o.type, o])), s = [];
  for (const o of l.nodes) {
    const r = i.get(j0(o.type));
    r && s.push({
      code: "dynamic-ports",
      message: `Node ${o.id} (${o.type}) takes its port count from ${r.params.map((f) => `'${f}'`).join(" and ")}, so its ports are not what the catalog definition says they are. Lessons cannot use it yet.`,
      nodeIds: [o.id]
    });
  }
  return s;
}
function j0(l) {
  const i = l.lastIndexOf(":");
  return i >= 0 ? l.slice(i + 1) : l;
}
function L0(l, i) {
  const s = new Map(l.nodes.map((h) => [h.id, h.type])), o = /* @__PURE__ */ new Set([Dh]);
  for (const h of i ?? [])
    h.outputs.some((m) => m.name === Nh) && o.add(h.node_name);
  const r = [], f = /* @__PURE__ */ new Set();
  for (const h of l.edges) {
    if (h.sourceHandle !== Nh) continue;
    const m = s.get(h.source);
    m === void 0 || o.has(m) || f.has(h.source) || (f.add(h.source), r.push({
      code: "trigger-source",
      message: `Node ${h.source} (${m}) is the source of a trigger edge, but only ${Dh} draws a trigger handle, so the wire starts from a point that is not on the node. Neither validator rejects it.`,
      nodeIds: [h.source]
    }));
  }
  return r;
}
function q0(l) {
  return l.filter(so).map((i) => ({
    nodeType: i.node_name,
    category: i.category,
    line: F0(i)
  })).sort(B0);
}
function B0(l, i) {
  return Ll(l.category.toLowerCase(), i.category.toLowerCase()) || Ll(l.category, i.category) || Ll(l.nodeType.toLowerCase(), i.nodeType.toLowerCase()) || Ll(l.nodeType, i.nodeType);
}
function Ll(l, i) {
  return l === i ? 0 : l < i ? -1 : 1;
}
function G0(l) {
  if (l.length === 0)
    return "There are no node types available in this install.";
  const i = [];
  let s;
  for (const o of l)
    o.category !== s && (s = o.category, i.length > 0 && i.push(""), i.push(`## ${s}`)), i.push(o.line);
  return i.join(`
`);
}
function Y0(l, i) {
  const s = new Map(
    l.filter(so).map((f) => [f.node_name, f])
  ), o = [], r = /* @__PURE__ */ new Set();
  for (const f of i) {
    if (r.has(f)) continue;
    r.add(f);
    const h = s.get(f);
    h && o.push(h);
  }
  return o;
}
const X0 = 5, V0 = 0.5, Q0 = 4;
function Hh(l, i) {
  const s = Lc(i);
  if (!s) return [];
  const o = [];
  for (const r of l) {
    if (!so(r)) continue;
    const f = r.node_name, h = [Lc(f), Lc(Rp(f))];
    let m;
    for (const g of h) {
      if (!g) continue;
      const y = Z0(g, s), _ = Math.max(g.length, s.length);
      (1 - y / _ >= V0 || k0(g, s) >= Q0) && (m === void 0 || y < m) && (m = y);
    }
    m !== void 0 && o.push({ name: f, distance: m });
  }
  return o.sort((r, f) => r.distance - f.distance || Ll(r.name, f.name)), o.slice(0, X0).map((r) => r.name);
}
function Lc(l) {
  return l.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function k0(l, i) {
  const s = Math.min(l.length, i.length);
  let o = 0;
  for (; o < s && l[o] === i[o]; ) o += 1;
  return o;
}
function Z0(l, i) {
  const s = l.slice(0, 64), o = i.slice(0, 64);
  if (s === o) return 0;
  if (!s.length) return o.length;
  if (!o.length) return s.length;
  let r = Array.from({ length: o.length + 1 }, (f, h) => h);
  for (let f = 1; f <= s.length; f += 1) {
    const h = [f, ...new Array(o.length).fill(0)];
    for (let m = 1; m <= o.length; m += 1) {
      const g = r[m - 1] + (s[f - 1] === o[m - 1] ? 0 : 1);
      h[m] = Math.min(g, r[m] + 1, h[m - 1] + 1);
    }
    r = h;
  }
  return r[o.length];
}
const K0 = new Set($0);
function so(l) {
  return !K0.has(Rp(l.node_name));
}
function Rp(l) {
  return l.slice(l.lastIndexOf(":") + 1);
}
const qc = 200, jh = 48, J0 = 56, Lh = " — ";
function F0(l) {
  const i = `${l.node_name} [${l.category}]`, s = Bc(l.inputs.map(qh), jh), o = Bc(l.outputs.map(qh), jh), r = Bc(l.params.map((g) => g.name), J0), f = `${i} in: ${s} | out: ${o} | params: ${r}`, h = W0(
    P0(I0(l.description)),
    qc - f.length - Lh.length
  ), m = h ? `${f}${Lh}${h}` : f;
  return m.length <= qc ? m : m.slice(0, qc);
}
function qh(l) {
  return `${l.name}:${l.data_type}`;
}
function Bc(l, i) {
  if (l.length === 0) return "(none)";
  const s = l.join(",");
  if (s.length <= i) return s;
  const o = [];
  for (const f of l) {
    const h = l.length - o.length - 1, m = [...o, f].join(",");
    if ((h > 0 ? `${m},+${h} more` : m).length > i) break;
    o.push(f);
  }
  const r = l.length - o.length;
  return o.length === 0 ? `+${r} more` : `${o.join(",")},+${r} more`;
}
function W0(l, i) {
  if (i <= 0) return "";
  if (l.length <= i) return l;
  if (i <= 8) return "";
  const s = l.slice(0, i - 3), o = s.lastIndexOf(" ");
  return `${(o > i / 2 ? s.slice(0, o) : s).trimEnd()}...`;
}
function I0(l) {
  return l.replace(/\$\$[\s\S]*?\$\$/g, " ").replace(/\$[^$]*\$/g, " ").replace(/\$/g, " ").replace(/\\[a-zA-Z]+/g, " ").replace(/\\/g, " ").replace(/\s+/g, " ").trim();
}
function P0(l) {
  const i = /^([\s\S]*?[.!?])(?:\s|$)/.exec(l);
  return ((i == null ? void 0 : i[1]) ?? l).replace(/[.!?]+$/, "").trim();
}
function ql(l) {
  const i = new Map(l.nodes.map((s) => [s.id, s.type]));
  return `n:${Bh(l.nodes.map((s) => s.type))}|e:${Bh(l.edges.map((s) => [
    // An edge whose endpoint is missing is a real state the canvas can be
    // in mid-batch. Recording it as an unknown endpoint keeps the shape
    // honest rather than quietly dropping the edge.
    i.get(s.source) ?? "?",
    s.sourceHandle,
    i.get(s.target) ?? "?",
    s.targetHandle
  ].join(".")))}`;
}
const ev = 8;
function tv(l = ev) {
  const i = [];
  let s = 0;
  const o = Math.max(1, Math.floor(l));
  return {
    observe(r) {
      const f = ql(r), h = i.includes(f);
      return h && (s += 1), i.push(f), i.length > o && i.shift(), h ? "repeat" : "new";
    },
    repeats: () => s
  };
}
function Bh(l) {
  const i = /* @__PURE__ */ new Map();
  for (const s of l) i.set(s, (i.get(s) ?? 0) + 1);
  return [...i.entries()].sort((s, o) => s[0] === o[0] ? 0 : s[0] < o[0] ? -1 : 1).map(([s, o]) => `${s}*${o}`).join(",");
}
const nv = {
  maxTurns: 25,
  // Roughly a whole conversation at a compacted catalog of nine thousand
  // tokens re-sent every turn, plus the tool results. A build that has spent
  // this much is not one turn from success.
  maxTokens: 5e5,
  maxWallClockMs: 5 * 6e4,
  maxRunCalls: 3
}, av = 3, Gh = 3, lv = 8192, iv = { device: "cpu", seed: 7, deterministic: !0 }, uv = 18e4;
async function sv(l, i) {
  const { llm: s, graph: o, validate: r, run: f, onProgress: h, signal: m } = i, g = { ...nv, ...i.budget }, y = i.now ?? (() => Date.now()), _ = y(), E = o.definitions(), A = q0(E), U = new Set(A.map((F) => F.nodeType)), x = [
    { role: "system", content: dv },
    { role: "user", content: hv(l, A) }
  ], j = /* @__PURE__ */ new Map(), R = tv();
  let G = 0, k = 0, ee = 0, ie = !1, de, re = "", te = 0, Ue = 0, Ge = [], xe;
  const Ve = o.snapshot();
  let ge = {
    graph: Ve,
    errors: Number.POSITIVE_INFINITY,
    hash: ql(Ve)
  };
  const Ce = (F, Z) => {
    (Z < ge.errors || Z === ge.errors && F.nodes.length > ge.graph.nodes.length) && (ge = { graph: F, errors: Z, hash: ql(F) });
  }, Ye = (F) => de !== void 0 && de === ql(F), He = (F, Z) => (F === "gave-up" && (h == null || h({ phase: "gave-up", turn: G, reason: Z })), {
    status: F,
    graph: ge.graph,
    validated: ge.errors === 0,
    ran: de !== void 0 && de === ge.hash,
    turns: G,
    reason: Z,
    lint: $h(ge.graph, E)
  });
  for (; ; ) {
    if (m != null && m.aborted) return He("aborted", "the build was cancelled");
    if (G >= g.maxTurns)
      return He("gave-up", `spent all ${g.maxTurns} turns without a finished graph`);
    if (k >= g.maxTokens)
      return He("gave-up", `spent all ${g.maxTokens} tokens without a finished graph`);
    if (y() - _ >= g.maxWallClockMs)
      return He(
        "gave-up",
        `spent all ${Math.round(g.maxWallClockMs / 1e3)} seconds without a finished graph`
      );
    G += 1;
    const F = G >= Ue;
    h == null || h({ phase: "thinking", turn: G });
    const Z = await s.chat(
      {
        provider: i.provider,
        model: i.model,
        messages: x,
        tools: x0({ allowRemoval: F }),
        max_tokens: lv,
        ...i.apiKey ? { api_key: i.apiKey } : {},
        ...i.baseUrl ? { base_url: i.baseUrl } : {}
      },
      { onText: (D) => h == null ? void 0 : h({ phase: "text", turn: G, text: D }) },
      m
    );
    if (k += cv(Z.usage), Z.truncated || Z.unparseableToolArguments) {
      x.push({
        role: "user",
        content: "Your last answer was cut off before it finished, so nothing was applied and the canvas is unchanged. Send the same work again in a smaller batch."
      });
      continue;
    }
    if (x.push({
      role: "assistant",
      content: Z.message.content,
      ...Z.toolCalls.length > 0 ? { tool_calls: Z.toolCalls } : {}
    }), Z.toolCalls.length === 0) {
      x.push({
        role: "user",
        content: "Nothing happened, because that answer called no tool. Use apply_graph_ops, validate_graph, lookup_nodes or finish."
      });
      continue;
    }
    Ge = [];
    let b;
    for (const D of Z.toolCalls) {
      let L;
      switch (D.name) {
        case "apply_graph_ops": {
          L = N(D);
          break;
        }
        case "validate_graph": {
          h == null || h({ phase: "validating", turn: G });
          const q = o.snapshot(), Y = await r.validate(q);
          Ce(q, Y.errors.length), ie = Y.valid, h == null || h({
            phase: "validated",
            turn: G,
            valid: Y.valid,
            errors: Y.errors
          });
          const P = ov(Y.errors);
          te = !Y.valid && P === re ? te + 1 : 1, re = Y.valid ? "" : P, !Y.valid && te >= av && (xe = `the same validation errors came back ${te} times running: ` + Y.errors.join(" | ")), L = {
            valid: Y.valid,
            // Verbatim, exactly as the per-op errors are: the server reports
            // every problem at once and each one names the node it is about.
            errors: Y.errors,
            ...Y.valid ? await I(q) : {}
          };
          break;
        }
        case "lookup_nodes": {
          const q = rv(D.arguments.names);
          h == null || h({ phase: "looking-up", turn: G, names: q });
          const Y = Y0(E, q), P = new Set(Y.map((J) => J.node_name));
          L = {
            definitions: Y,
            unknown: q.filter((J) => !P.has(J)).map((J) => ({ name: J, did_you_mean: Hh(E, J) }))
          };
          break;
        }
        case "finish": {
          const q = o.snapshot(), Y = [];
          if (ie || Y.push(
            "the graph has not validated cleanly since it was last changed — call validate_graph"
          ), f && !Ye(q) && Y.push(
            "this graph has not run successfully yet — it is run for you as soon as validate_graph comes back clean"
          ), Y.length === 0) {
            const P = typeof D.arguments.summary == "string" ? D.arguments.summary : "", J = $h(q, E);
            h == null || h({ phase: "built", turn: G, summary: P, lint: J }), b = {
              status: "built",
              graph: q,
              validated: !0,
              ran: Ye(q),
              turns: G,
              lint: J
            }, L = { accepted: !0 };
            break;
          }
          f && !Ye(q) && ee >= g.maxRunCalls && (xe = `the run budget of ${g.maxRunCalls} was spent without a successful run of the finished graph`), L = { accepted: !1, missing: Y };
          break;
        }
        default:
          L = {
            ok: !1,
            error: `There is no tool called '${D.name}'.`
          };
      }
      if (x.push({
        role: "tool",
        tool_call_id: D.id,
        content: JSON.stringify(L)
      }), b || xe) break;
    }
    if (b) return b;
    if (xe) return He("gave-up", xe);
    Ge.length > 0 && x.push({ role: "user", content: Ge.join(`

`) });
  }
  function N(F) {
    const Z = G >= Ue, b = R0(F.arguments, { allowRemoval: Z });
    if (!b.ok) return { ok: !1, applied: 0, failed: 0, error: b.error };
    const D = b.value.ops.flatMap(
      (J, Ze) => J.op === "add_node" && !U.has(J.node_type) ? [{ index: Ze, node_type: J.node_type }] : []
    );
    if (D.length > 0)
      return {
        ok: !1,
        applied: 0,
        failed: D.length,
        errors: D.map((J) => ({
          index: J.index,
          error: `Unknown node type '${J.node_type}'. Nothing was applied. ` + fv(Hh(E, J.node_type))
        }))
      };
    let L;
    try {
      L = Ep(b.value.ops, j);
    } catch (J) {
      return {
        ok: !1,
        applied: 0,
        failed: 0,
        error: J instanceof Error ? J.message : String(J)
      };
    }
    h == null || h({
      phase: "applying",
      turn: G,
      ops: L.length,
      rationale: b.value.rationale
    });
    const q = o.apply(L);
    Tp(L, q, j);
    const Y = o.snapshot(), P = C0(q, L, Y, { definitions: E, bindings: j });
    return h == null || h({ phase: "applied", turn: G, applied: P.applied, failed: P.failed }), P.applied > 0 && (ie = !1, Ce(Y, Number.POSITIVE_INFINITY), R.observe(Y) === "repeat" && B()), P;
  }
  function B() {
    const F = R.repeats();
    if (h == null || h({ phase: "oscillating", turn: G, repeats: F }), F === 1) {
      Ge.push(
        "The canvas has just returned to a shape it was in a moment ago: you are adding and removing the same nodes. Stop rebuilding, read the last errors again, and change one thing."
      );
      return;
    }
    if (F === 2) {
      Ue = G + 1 + Gh, Ge.push(
        `The canvas is going round in circles, so remove_node and remove_edge are withdrawn for the next ${Gh} turns. Build forward from what is on the canvas now.`
      );
      return;
    }
    xe = "the canvas kept returning to the same shape, so the build was going round in circles";
  }
  async function I(F) {
    if (!f) return {};
    if (Ye(F))
      return { run: { status: "succeeded", note: "this graph has already been run" } };
    if (ee >= g.maxRunCalls)
      return { run: { status: "not-run", error: "the run budget for this build is spent" } };
    h == null || h({ phase: "running", turn: G }), ee += 1;
    const Z = await f.run(F, iv, {
      timeoutMs: uv,
      ...m ? { signal: m } : {}
    });
    return h == null || h({
      phase: "ran",
      turn: G,
      status: Z.status,
      ...Z.error ? { error: Z.error } : {}
    }), Z.status === "succeeded" && (de = ql(F)), {
      run: {
        status: Z.status,
        durationMs: Z.durationMs,
        finalMetrics: Z.finalMetrics,
        // The server's own message, unchanged. A runtime failure names the
        // node and the tensor shapes, which is the whole of what makes it
        // fixable without another run.
        ...Z.error ? { error: Z.error } : {}
      }
    };
  }
}
function cv(l) {
  return Object.values(l).reduce(
    (i, s) => Number.isFinite(s) ? i + s : i,
    0
  );
}
function ov(l) {
  return JSON.stringify([...l].sort());
}
function rv(l) {
  return Array.isArray(l) ? l.filter((i) => typeof i == "string") : [];
}
function fv(l) {
  return l.length > 0 ? `Did you mean: ${l.join(", ")}?` : "Use lookup_nodes or the catalog to find the name you want.";
}
const dv = `You are building a graph on a real CodefyUI canvas, so that the teacher who asked can turn it into a lesson.

A CodefyUI graph is nodes wired together. An edge runs from an output port of one node to an input port of another, and the two port types have to match. Execution begins at a Start node: its "trigger" output connects to the "__trigger" input of the node that should run first.

HOW TO WORK
1. Read the catalog you were given. Before you configure a node, call lookup_nodes for it: the catalog lines are shortened and may have dropped parameters.
2. Build with apply_graph_ops, a few nodes at a time. Give every node you add a "ref" of your own choosing, such as "conv1". Use that ref in every later operation and in every later batch. Node ids are never shown to you and you can never use one.
3. Call validate_graph when you believe the graph is complete. It reports every problem at once, not just the first.
4. When validation comes back clean the graph is run for you, and you are told what happened. A graph that validates but does not run is not finished.
5. Call finish only once validation is clean and the run has succeeded.

RULES
- Spell node types exactly as the catalog spells them, including any pack prefix such as "foundations:Edu-KNN".
- A failing operation is skipped and the rest of the batch still applies. Read the errors, fix only what failed, and do not resend the operations that succeeded.
- Every required input port needs an edge. Each batch result lists the required ports that are still empty.
- You cannot clear the canvas, lay it out, or choose where nodes go. Positions and layout belong to the plugin.
- Prefer adding to the graph over rebuilding it. If you are about to remove a node you added a moment ago, read the last error again instead: removing and re-adding the same node is the one failure this loop cannot recover from.
- The verification run is on the CPU, with a fixed seed, and has a few minutes at most. Choose small datasets, small models and few epochs, so that the graph demonstrably runs.
- Keep the graph as small as the problem allows. It is teaching material, and every node in it has to be worth explaining.`;
function hv(l, i) {
  return `The teacher asked for this:

${l}

Here are the node types available in this install. One line each: name, category in brackets, input ports, output ports, parameter names, and a short description. A parameter list ending in "+3 more" has been shortened; lookup_nodes will show you the rest.

${G0(i)}

Build a graph that does what was asked. Start by working out which nodes you need.`;
}
const pv = {
  "zh-TW": "Traditional Chinese as written in Taiwan (zh-TW)",
  en: "English (en)"
};
function mv(l) {
  return [
    "You are helping a teacher turn a node graph that already works into a",
    "step-by-step lesson a student can rebuild from an empty canvas.",
    "",
    "The graph has already been validated and run. It is correct. Your job is",
    "to decide which nodes are introduced together as one teaching step, and to",
    "write the prose around them.",
    "",
    "WHAT YOU ARE NOT ASKED FOR",
    "- You do not choose the order. The order is computed from the wiring and",
    "  is given to you below; keep to it.",
    "- You do not write graph operations. Every add, connect and parameter is",
    "  read off the working graph after you answer, so a step is fully",
    "  described by the refs you put in it.",
    "",
    "RULES (each one is checked mechanically before your answer is used)",
    "1. You must not invent nodes. Every ref you write must be one of the refs",
    "   listed below, spelled exactly as it is spelled there.",
    "2. Cover every ref exactly once. Every ref belongs to exactly one step,",
    "   and no ref may be left out - a ref in no step is a node the student",
    "   never builds.",
    "3. Each step's refs must be contiguous in the order given: a step takes a",
    "   run of consecutive entries from that list, never a selection that",
    "   reaches past one it does not introduce.",
    "4. Never describe a node that a later step introduces. Write each step as",
    "   if the canvas held only the steps up to it, because when the student",
    "   reads it that is all it will hold.",
    "",
    "HOW TO WRITE IT",
    `- Write every human-readable field in ${pv[l.locale]}.`,
    "- Give a technical term its English in parentheses on first use only. Once",
    "  a term has been introduced, use it plainly for the rest of the lesson.",
    "- Explain why a node is there before explaining what its parameters say.",
    "  A student who knows why can guess the parameters; one who only knows the",
    "  parameters has learned nothing that transfers.",
    "- Three to twelve steps. A step introducing one node is fine; a step that",
    "  drops half the graph in at once is not.",
    "",
    "CHECKPOINTS",
    "- 'skip': nothing to check yet.",
    "- 'validate': the graph so far should be structurally sound.",
    "- 'may-fail': the graph is deliberately incomplete here and running it",
    "  reports an error. Say why in mayFailBecause - the error message is",
    "  teaching material, not a defect.",
    "- 'run': a milestone the student actually executes. Use it sparingly, for",
    "  the moments where something visibly happens."
  ].join(`
`);
}
const Yh = 120;
function gv(l) {
  const i = [];
  if (i.push("THE PROBLEM, IN THE TEACHER'S OWN WORDS"), i.push(l.problem), i.push(""), i.push("AUDIENCE"), i.push(
    l.audience ?? "Not stated. Write for a beginner who can program a little but has not built one of these before, and say who you assumed in the audience field."
  ), i.push(""), i.push("THE NODES, IN THE ORDER THE LESSON MUST INTRODUCE THEM"), l.nodes.forEach((s, o) => {
    const r = bv(s.params);
    i.push(`${o + 1}. ${s.ref} : ${s.nodeType}${r ? `  ${r}` : ""}`);
  }), i.push(""), i.push("THE WIRING (source.handle -> target.handle)"), l.edges.length === 0)
    i.push("(none)");
  else
    for (const s of l.edges) {
      const o = s.sourceHandle === "trigger" ? "   [trigger, not data]" : "";
      i.push(
        `${s.source}.${s.sourceHandle} -> ${s.target}.${s.targetHandle}${o}`
      );
    }
  return i.push(""), i.push(
    `Group these ${l.nodes.length} nodes into steps and call the tool once with the result.`
  ), i.join(`
`);
}
const Xh = "^[a-z0-9][a-z0-9-]{0,47}$", Bl = {
  name: "submit_lesson_plan",
  description: "Submit the lesson plan: a grouping of the graph nodes into teaching steps, plus the prose that surrounds them. Call this exactly once, with the whole plan. You group nodes and write text; you never write graph operations, and the order of the nodes is given to you rather than chosen by you.",
  input_schema: {
    type: "object",
    properties: {
      title: { type: "string" },
      problemRestated: { type: "string" },
      audience: { type: "string" },
      // A whole number of minutes, bounded by what a lesson can actually be:
      // under five minutes is not a lesson, and past three hours nobody
      // finishes it in one sitting.
      estimatedMinutes: { type: "integer", minimum: 5, maximum: 180 },
      prerequisites: { type: "array", items: { type: "string" } },
      goals: {
        type: "array",
        minItems: 1,
        maxItems: 6,
        items: {
          type: "object",
          properties: {
            id: { type: "string", pattern: Xh },
            text: { type: "string" },
            // Step ids, so the renderer can cross-link a goal to the steps
            // that deliver it. Ids rather than indices: a repair that splits a
            // step renumbers every index after it and would silently
            // re-point every goal.
            steps: { type: "array", items: { type: "string" }, minItems: 1 }
          },
          required: ["id", "text", "steps"],
          additionalProperties: !1
        }
      },
      steps: {
        type: "array",
        minItems: 3,
        maxItems: 12,
        items: {
          type: "object",
          properties: {
            id: { type: "string", pattern: Xh },
            title: { type: "string" },
            summary: { type: "string" },
            body: { type: "string" },
            refs: { type: "array", items: { type: "string" }, minItems: 1 },
            checkpoint: { type: "string", enum: ["skip", "validate", "may-fail", "run"] },
            mayFailBecause: { type: "string" },
            expectedCanvas: { type: "string" },
            terms: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  zh: { type: "string" },
                  en: { type: "string" },
                  gloss: { type: "string" }
                },
                required: ["zh", "en", "gloss"],
                additionalProperties: !1
              }
            }
          },
          required: [
            "id",
            "title",
            "summary",
            "body",
            "refs",
            "checkpoint",
            "expectedCanvas",
            "terms"
          ],
          additionalProperties: !1
        }
      },
      exercise: {
        type: "object",
        properties: {
          // Two to four, exactly as `Exercise` in core/lesson/types.ts
          // promises. One gap is not an exercise and five is a rebuild.
          removeRefs: { type: "array", items: { type: "string" }, minItems: 2, maxItems: 4 },
          brief: { type: "string" },
          // hints[i] belongs to removeRefs[i]. JSON Schema cannot say "the
          // same length as that array", so the pairing is stated in the
          // description and checked nowhere - a mismatch costs a missing
          // hint rather than a broken lesson.
          hints: { type: "array", items: { type: "string" } },
          // Open-keyed: one sentence per removed ref, keyed by the ref. The
          // keys are refs the model was given, so they cannot be enumerated
          // in a schema that has to be built before the graph is known.
          rationales: { type: "object", additionalProperties: { type: "string" } }
        },
        required: ["removeRefs", "brief", "hints", "rationales"],
        additionalProperties: !1
      }
    },
    required: [
      "title",
      "problemRestated",
      "audience",
      "estimatedMinutes",
      "prerequisites",
      "goals",
      "steps",
      "exercise"
    ],
    additionalProperties: !1
  }
};
function yv(l, i) {
  const s = [];
  s.push("Your plan did not pass the checks. Step numbers below are 0-based,"), s.push("counted from zero in the order of the steps array you sent."), s.push(""), s.push("WHAT THE CHECKS FOUND");
  for (const o of l) s.push(`- [${o.code}] ${o.message}`);
  if (s.push(""), i.length > 0) {
    const o = vv(i);
    s.push(
      `The grouping has been corrected for you: ${o} now hold different nodes`
    ), s.push("than they did. The corrected refs are in the tool result above."), s.push(""), s.push("WHAT TO SEND BACK"), s.push(
      `Call the tool again with the whole plan, but change only ${o}: rewrite`
    ), s.push("their title, summary, body, expectedCanvas and terms to describe the"), s.push("nodes they now hold. Keep their refs exactly as corrected, and keep"), s.push("every other step - and every top-level field - unchanged, word for"), s.push("word. Do not renumber, split, merge or reorder anything.");
  } else
    s.push("The grouping itself could not be corrected automatically, so nothing"), s.push("has been changed for you."), s.push(""), s.push("WHAT TO SEND BACK"), s.push("Call the tool again with the whole plan, changing only what is needed"), s.push("to fix the problems listed above. Leave every other step, and every"), s.push("top-level field, unchanged word for word.");
  return s.join(`
`);
}
function vv(l) {
  const i = [...new Set(l)].sort((o, r) => o - r);
  if (i.length === 0) return "no steps";
  if (i.length === 1) return `step ${i[0]}`;
  const s = i[i.length - 1];
  return `steps ${i.slice(0, -1).join(", ")} and ${s}`;
}
function bv(l) {
  const i = [];
  for (const [s, o] of Object.entries(l))
    i.push(`${s}=${Sv(o)}`);
  return i.join(" ");
}
function Sv(l) {
  let i;
  try {
    i = JSON.stringify(l) ?? String(l);
  } catch {
    return "(unprintable)";
  }
  return i.length <= Yh ? i : `${i.slice(0, Yh)}... (truncated, ${i.length} chars)`;
}
const Vh = ["skip", "validate", "may-fail", "run"];
function Ev(l) {
  if (!ru(l))
    return [{
      path: "",
      message: `expected the tool arguments to be an object, got ${Nt(l)}`
    }];
  if (_p in l)
    return [{
      path: "",
      message: "the tool arguments were truncated before they could be parsed, so the plan is incomplete; send the plan again with fewer steps and shorter bodies"
    }];
  const i = [], s = Pe(l.title, "title", i), o = Pe(l.problemRestated, "problemRestated", i), r = Pe(l.audience, "audience", i), f = Cp(l.estimatedMinutes, "estimatedMinutes", i), h = Ga(l.prerequisites, "prerequisites", i), m = Tv(l.goals, i), g = _v(l.steps, i), y = Mv(l.exercise, i);
  return i.length > 0 ? i : {
    title: s,
    problemRestated: o,
    audience: r,
    estimatedMinutes: f,
    prerequisites: h,
    goals: m,
    steps: g,
    exercise: y
  };
}
function Tv(l, i) {
  const s = Gl(l, "goals", i);
  if (!s) return;
  const o = [];
  return s.forEach((r, f) => {
    const h = `goals[${f}]`, m = Pe(r.id, `${h}.id`, i), g = Pe(r.text, `${h}.text`, i), y = Ga(r.steps, `${h}.steps`, i);
    m === void 0 || g === void 0 || y === void 0 || o.push({ id: m, text: g, steps: y });
  }), o;
}
function _v(l, i) {
  const s = Gl(l, "steps", i);
  if (!s) return;
  const o = [];
  return s.forEach((r, f) => {
    const h = `steps[${f}]`, m = Pe(r.id, `${h}.id`, i), g = Pe(r.title, `${h}.title`, i), y = Pe(r.summary, `${h}.summary`, i), _ = Pe(r.body, `${h}.body`, i), E = Ga(r.refs, `${h}.refs`, i), A = Ov(r.checkpoint, `${h}.checkpoint`, i), U = wv(r.setParams, `${h}.setParams`, i), x = Up(
      r.mayFailBecause,
      `${h}.mayFailBecause`,
      i
    ), j = Pe(r.expectedCanvas, `${h}.expectedCanvas`, i), R = zv(r.expectedMetrics, `${h}.expectedMetrics`, i), G = Av(r.terms, `${h}.terms`, i);
    if (m === void 0 || g === void 0 || y === void 0 || _ === void 0 || E === void 0 || A === void 0 || j === void 0 || G === void 0) return;
    const k = {
      id: m,
      title: g,
      summary: y,
      body: _,
      refs: E,
      checkpoint: A,
      expectedCanvas: j,
      terms: G
    };
    U && (k.setParams = U), x !== void 0 && (k.mayFailBecause = x), R && (k.expectedMetrics = R), o.push(k);
  }), o;
}
function Av(l, i, s) {
  const o = Gl(l, i, s);
  if (!o) return;
  const r = [];
  return o.forEach((f, h) => {
    const m = `${i}[${h}]`, g = Pe(f.zh, `${m}.zh`, s), y = Pe(f.en, `${m}.en`, s), _ = Pe(f.gloss, `${m}.gloss`, s);
    g === void 0 || y === void 0 || _ === void 0 || r.push({ zh: g, en: y, gloss: _ });
  }), r;
}
function wv(l, i, s) {
  if (l === void 0) return;
  const o = Gl(l, i, s);
  if (!o) return;
  const r = [];
  return o.forEach((f, h) => {
    const m = `${i}[${h}]`, g = Pe(f.ref, `${m}.ref`, s), y = Ga(f.keys, `${m}.keys`, s);
    g === void 0 || y === void 0 || r.push({ ref: g, keys: y });
  }), r;
}
function zv(l, i, s) {
  if (l === void 0) return;
  const o = Gl(l, i, s);
  if (!o) return;
  const r = [];
  return o.forEach((f, h) => {
    const m = `${i}[${h}]`, g = Pe(f.name, `${m}.name`, s), y = Qh(f.min, `${m}.min`, s), _ = Qh(f.max, `${m}.max`, s), E = Up(f.note, `${m}.note`, s);
    if (g === void 0) return;
    const A = { name: g };
    y !== void 0 && (A.min = y), _ !== void 0 && (A.max = _), E !== void 0 && (A.note = E), r.push(A);
  }), r;
}
function Mv(l, i) {
  if (l === void 0) {
    i.push({ path: "exercise", message: "is required and was not sent" });
    return;
  }
  if (!ru(l)) {
    i.push({ path: "exercise", message: `expected an object, got ${Nt(l)}` });
    return;
  }
  const s = Ga(l.removeRefs, "exercise.removeRefs", i), o = Pe(l.brief, "exercise.brief", i), r = Ga(l.hints, "exercise.hints", i), f = xv(l.rationales, "exercise.rationales", i);
  if (!(s === void 0 || o === void 0 || r === void 0 || f === void 0))
    return { removeRefs: s, brief: o, hints: r, rationales: f };
}
function Pe(l, i, s) {
  if (l === void 0) {
    s.push({ path: i, message: "is required and was not sent" });
    return;
  }
  if (typeof l != "string") {
    s.push({ path: i, message: `expected a string, got ${Nt(l)}` });
    return;
  }
  return l;
}
function Up(l, i, s) {
  if (l !== void 0)
    return Pe(l, i, s);
}
function Cp(l, i, s) {
  if (l === void 0) {
    s.push({ path: i, message: "is required and was not sent" });
    return;
  }
  if (typeof l != "number" || !Number.isFinite(l)) {
    s.push({ path: i, message: `expected a finite number, got ${Nt(l)}` });
    return;
  }
  return l;
}
function Qh(l, i, s) {
  if (l !== void 0)
    return Cp(l, i, s);
}
function Ga(l, i, s) {
  if (l === void 0) {
    s.push({ path: i, message: "is required and was not sent" });
    return;
  }
  if (!Array.isArray(l)) {
    s.push({ path: i, message: `expected an array of strings, got ${Nt(l)}` });
    return;
  }
  const o = s.length;
  if (l.forEach((r, f) => {
    typeof r != "string" && s.push({
      path: `${i}[${f}]`,
      message: `expected a string, got ${Nt(r)}`
    });
  }), !(s.length > o))
    return l;
}
function Gl(l, i, s) {
  if (l === void 0) {
    s.push({ path: i, message: "is required and was not sent" });
    return;
  }
  if (!Array.isArray(l)) {
    s.push({ path: i, message: `expected an array, got ${Nt(l)}` });
    return;
  }
  const o = [];
  let r = !0;
  return l.forEach((f, h) => {
    if (!ru(f)) {
      s.push({
        path: `${i}[${h}]`,
        message: `expected an object, got ${Nt(f)}`
      }), r = !1;
      return;
    }
    o.push(f);
  }), r ? o : void 0;
}
function xv(l, i, s) {
  if (l === void 0) {
    s.push({ path: i, message: "is required and was not sent" });
    return;
  }
  if (!ru(l)) {
    s.push({ path: i, message: `expected an object, got ${Nt(l)}` });
    return;
  }
  const o = s.length, r = {};
  for (const [f, h] of Object.entries(l)) {
    if (typeof h != "string") {
      s.push({ path: `${i}.${f}`, message: `expected a string, got ${Nt(h)}` });
      continue;
    }
    r[f] = h;
  }
  return s.length > o ? void 0 : r;
}
function Ov(l, i, s) {
  if (l === void 0) {
    s.push({ path: i, message: "is required and was not sent" });
    return;
  }
  if (typeof l != "string" || !Vh.includes(l)) {
    s.push({
      path: i,
      message: `expected one of ${Vh.map((o) => `'${o}'`).join(", ")}, got ${typeof l == "string" ? `'${l}'` : Nt(l)}`
    });
    return;
  }
  return l;
}
function ru(l) {
  return typeof l == "object" && l !== null && !Array.isArray(l);
}
function Nt(l) {
  return l === null ? "null" : Array.isArray(l) ? "an array" : `a ${typeof l}`;
}
const Rv = 8192;
async function Uv(l, i, s) {
  var y, _, E, A;
  const o = s.maxRepairs ?? 2, r = ao(l), h = Sp(l).order.map((U) => r.byNodeId[U]), m = {
    ...i,
    nodes: Lv(l, r.byNodeId, h),
    edges: qv(l, r.byNodeId)
  }, g = [
    { role: "system", content: mv(m) },
    { role: "user", content: gv(m) }
  ];
  for (let U = 1; ; U += 1) {
    if ((y = s.signal) != null && y.aborted) throw new Nv(U - 1);
    (_ = s.onProgress) == null || _.call(s, { phase: "asking", attempt: U });
    const x = await s.llm.chat(Hv(g, s), {}, s.signal);
    if (x.truncated)
      throw new Zh(
        "the model ran out of output tokens partway through the plan, so any steps after the cut are simply absent; refusing to build a lesson from half an answer"
      );
    if (x.unparseableToolArguments)
      throw new Zh(
        "the tool call arguments did not survive the trip and the proxy replaced them with a parse-error placeholder, so there is no plan in this turn to read"
      );
    const j = x.toolCalls.find((ie) => ie.name === Bl.name), R = j ? Ev(j.arguments) : [{
      path: "",
      message: `the answer did not call ${Bl.name}, so it contains no plan`
    }];
    if (Array.isArray(R)) {
      if (U > o) throw new $v(R, U);
      g.push(x.message), kh(g, x.toolCalls, { accepted: !1, problems: R }), g.push({ role: "user", content: Dv(R) });
      continue;
    }
    (E = s.onProgress) == null || E.call(s, { phase: "checking", attempt: U });
    const G = jv(l, r.byRef, r.byNodeId, h, R), k = vp(
      G,
      R.steps.map((ie) => ({ body: ie.body, refs: ie.refs }))
    );
    if (k.length === 0) return { draft: R, issues: [], attempts: U };
    if (U > o) return { draft: R, issues: k, attempts: U };
    (A = s.onProgress) == null || A.call(s, { phase: "repairing", attempt: U });
    const ee = ky(G);
    g.push(x.message), kh(g, x.toolCalls, Cv(ee)), g.push({ role: "user", content: yv(k, ee.changed) });
  }
}
function Cv(l) {
  if (l.changed.length === 0)
    return { accepted: !1, corrected: !1 };
  const i = new Set(l.changed);
  return {
    accepted: !1,
    corrected: !0,
    steps: l.groups.map((s, o) => ({
      index: o,
      refs: s.refs,
      rewrite: i.has(o)
    }))
  };
}
function kh(l, i, s) {
  let o = !1;
  for (const r of i) {
    const f = !o && r.name === Bl.name;
    f && (o = !0), l.push({
      role: "tool",
      tool_call_id: r.id,
      content: JSON.stringify(f ? s : { accepted: !1, ignored: "only the first plan in a turn is read" })
    });
  }
}
function Dv(l) {
  return [
    "That answer could not be read as a lesson plan.",
    "",
    ...l.map((i) => `- ${i.path === "" ? "(the arguments)" : i.path}: ${i.message}`),
    "",
    `Call ${Bl.name} again with the whole plan, fixing exactly what is`,
    "listed above and changing nothing else."
  ].join(`
`);
}
class Nv extends Error {
  constructor(s) {
    super(
      `the decomposition was aborted after ${s} completed turn${s === 1 ? "" : "s"}`
    );
    /** Turns that had finished before the cancel. */
    Wn(this, "attempts");
    this.name = "DecomposeAbortedError", this.attempts = s;
  }
}
class Zh extends Error {
  constructor(i) {
    super(i), this.name = "TruncatedAnswerError";
  }
}
class $v extends Error {
  constructor(s, o) {
    super(
      `after ${o} attempt${o === 1 ? "" : "s"} the model never returned a readable lesson plan; the last answer had ${s.length} problem${s.length === 1 ? "" : "s"}: ` + s.map((r) => `${r.path === "" ? "(the arguments)" : r.path}: ${r.message}`).join("; ")
    );
    Wn(this, "problems");
    Wn(this, "attempts");
    this.name = "UnusableAnswerError", this.problems = s, this.attempts = o;
  }
}
function Hv(l, i) {
  const s = {
    provider: i.provider,
    model: i.model,
    messages: l,
    tools: [Bl],
    max_tokens: Rv
  };
  return i.apiKey && (s.api_key = i.apiKey), i.baseUrl && (s.base_url = i.baseUrl), s;
}
function jv(l, i, s, o, r) {
  return {
    graph: l,
    byRef: i,
    byNodeId: s,
    canonicalOrder: o,
    groups: r.steps.map((f) => ({ refs: f.refs }))
  };
}
function Lv(l, i, s) {
  const o = new Map(l.nodes.map((f) => [i[f.id], f])), r = [];
  for (const f of s) {
    const h = o.get(f);
    h && r.push({ ref: f, nodeType: h.type, params: { ...h.data.params } });
  }
  return r;
}
function qv(l, i) {
  const s = [];
  for (const o of l.edges) {
    const r = i[o.source], f = i[o.target];
    r === void 0 || f === void 0 || s.push({
      source: r,
      sourceHandle: o.sourceHandle,
      target: f,
      targetHandle: o.targetHandle
    });
  }
  return s;
}
function Bv(l, i) {
  if (l.match(/^[a-z]+:\/\//i))
    return l;
  if (l.match(/^\/\//))
    return window.location.protocol + l;
  if (l.match(/^[a-z]+:/i))
    return l;
  const s = document.implementation.createHTMLDocument(), o = s.createElement("base"), r = s.createElement("a");
  return s.head.appendChild(o), s.body.appendChild(r), i && (o.href = i), r.href = l, r.href;
}
const Gv = /* @__PURE__ */ (() => {
  let l = 0;
  const i = () => (
    // eslint-disable-next-line no-bitwise
    `0000${(Math.random() * 36 ** 4 << 0).toString(36)}`.slice(-4)
  );
  return () => (l += 1, `u${i()}${l}`);
})();
function Rn(l) {
  const i = [];
  for (let s = 0, o = l.length; s < o; s++)
    i.push(l[s]);
  return i;
}
let qa = null;
function Dp(l = {}) {
  return qa || (l.includeStyleProperties ? (qa = l.includeStyleProperties, qa) : (qa = Rn(window.getComputedStyle(document.documentElement)), qa));
}
function su(l, i) {
  const o = (l.ownerDocument.defaultView || window).getComputedStyle(l).getPropertyValue(i);
  return o ? parseFloat(o.replace("px", "")) : 0;
}
function Yv(l) {
  const i = su(l, "border-left-width"), s = su(l, "border-right-width");
  return l.clientWidth + i + s;
}
function Xv(l) {
  const i = su(l, "border-top-width"), s = su(l, "border-bottom-width");
  return l.clientHeight + i + s;
}
function Np(l, i = {}) {
  const s = i.width || Yv(l), o = i.height || Xv(l);
  return { width: s, height: o };
}
function Vv() {
  let l, i;
  try {
    i = process;
  } catch {
  }
  const s = i && i.env ? i.env.devicePixelRatio : null;
  return s && (l = parseInt(s, 10), Number.isNaN(l) && (l = 1)), l || window.devicePixelRatio || 1;
}
const St = 16384;
function Qv(l) {
  (l.width > St || l.height > St) && (l.width > St && l.height > St ? l.width > l.height ? (l.height *= St / l.width, l.width = St) : (l.width *= St / l.height, l.height = St) : l.width > St ? (l.height *= St / l.width, l.width = St) : (l.width *= St / l.height, l.height = St));
}
function kv(l, i = {}) {
  return l.toBlob ? new Promise((s) => {
    l.toBlob(s, i.type ? i.type : "image/png", i.quality ? i.quality : 1);
  }) : new Promise((s) => {
    const o = window.atob(l.toDataURL(i.type ? i.type : void 0, i.quality ? i.quality : void 0).split(",")[1]), r = o.length, f = new Uint8Array(r);
    for (let h = 0; h < r; h += 1)
      f[h] = o.charCodeAt(h);
    s(new Blob([f], {
      type: i.type ? i.type : "image/png"
    }));
  });
}
function cu(l) {
  return new Promise((i, s) => {
    const o = new Image();
    o.onload = () => {
      o.decode().then(() => {
        requestAnimationFrame(() => i(o));
      });
    }, o.onerror = s, o.crossOrigin = "anonymous", o.decoding = "async", o.src = l;
  });
}
async function Zv(l) {
  return Promise.resolve().then(() => new XMLSerializer().serializeToString(l)).then(encodeURIComponent).then((i) => `data:image/svg+xml;charset=utf-8,${i}`);
}
async function Kv(l, i, s) {
  const o = "http://www.w3.org/2000/svg", r = document.createElementNS(o, "svg"), f = document.createElementNS(o, "foreignObject");
  return r.setAttribute("width", `${i}`), r.setAttribute("height", `${s}`), r.setAttribute("viewBox", `0 0 ${i} ${s}`), f.setAttribute("width", "100%"), f.setAttribute("height", "100%"), f.setAttribute("x", "0"), f.setAttribute("y", "0"), f.setAttribute("externalResourcesRequired", "true"), r.appendChild(f), f.appendChild(l), Zv(r);
}
const ot = (l, i) => {
  if (l instanceof i)
    return !0;
  const s = Object.getPrototypeOf(l);
  return s === null ? !1 : s.constructor.name === i.name || ot(s, i);
};
function Jv(l) {
  const i = l.getPropertyValue("content");
  return `${l.cssText} content: '${i.replace(/'|"/g, "")}';`;
}
function Fv(l, i) {
  return Dp(i).map((s) => {
    const o = l.getPropertyValue(s), r = l.getPropertyPriority(s);
    return `${s}: ${o}${r ? " !important" : ""};`;
  }).join(" ");
}
function Wv(l, i, s, o) {
  const r = `.${l}:${i}`, f = s.cssText ? Jv(s) : Fv(s, o);
  return document.createTextNode(`${r}{${f}}`);
}
function Kh(l, i, s, o) {
  const r = window.getComputedStyle(l, s), f = r.getPropertyValue("content");
  if (f === "" || f === "none")
    return;
  const h = Gv();
  try {
    i.className = `${i.className} ${h}`;
  } catch {
    return;
  }
  const m = document.createElement("style");
  m.appendChild(Wv(h, s, r, o)), i.appendChild(m);
}
function Iv(l, i, s) {
  Kh(l, i, ":before", s), Kh(l, i, ":after", s);
}
const Jh = "application/font-woff", Fh = "image/jpeg", Pv = {
  woff: Jh,
  woff2: Jh,
  ttf: "application/font-truetype",
  eot: "application/vnd.ms-fontobject",
  png: "image/png",
  jpg: Fh,
  jpeg: Fh,
  gif: "image/gif",
  tiff: "image/tiff",
  svg: "image/svg+xml",
  webp: "image/webp"
};
function eb(l) {
  const i = /\.([^./]*?)$/g.exec(l);
  return i ? i[1] : "";
}
function co(l) {
  const i = eb(l).toLowerCase();
  return Pv[i] || "";
}
function tb(l) {
  return l.split(/,/)[1];
}
function Wc(l) {
  return l.search(/^(data:)/) !== -1;
}
function nb(l, i) {
  return `data:${i};base64,${l}`;
}
async function $p(l, i, s) {
  const o = await fetch(l, i);
  if (o.status === 404)
    throw new Error(`Resource "${o.url}" not found`);
  const r = await o.blob();
  return new Promise((f, h) => {
    const m = new FileReader();
    m.onerror = h, m.onloadend = () => {
      try {
        f(s({ res: o, result: m.result }));
      } catch (g) {
        h(g);
      }
    }, m.readAsDataURL(r);
  });
}
const Gc = {};
function ab(l, i, s) {
  let o = l.replace(/\?.*/, "");
  return s && (o = l), /ttf|otf|eot|woff2?/i.test(o) && (o = o.replace(/.*\//, "")), i ? `[${i}]${o}` : o;
}
async function oo(l, i, s) {
  const o = ab(l, i, s.includeQueryParams);
  if (Gc[o] != null)
    return Gc[o];
  s.cacheBust && (l += (/\?/.test(l) ? "&" : "?") + (/* @__PURE__ */ new Date()).getTime());
  let r;
  try {
    const f = await $p(l, s.fetchRequestInit, ({ res: h, result: m }) => (i || (i = h.headers.get("Content-Type") || ""), tb(m)));
    r = nb(f, i);
  } catch (f) {
    r = s.imagePlaceholder || "";
    let h = `Failed to fetch resource: ${l}`;
    f && (h = typeof f == "string" ? f : f.message), h && console.warn(h);
  }
  return Gc[o] = r, r;
}
async function lb(l) {
  const i = l.toDataURL();
  return i === "data:," ? l.cloneNode(!1) : cu(i);
}
async function ib(l, i) {
  if (l.currentSrc) {
    const f = document.createElement("canvas"), h = f.getContext("2d");
    f.width = l.clientWidth, f.height = l.clientHeight, h == null || h.drawImage(l, 0, 0, f.width, f.height);
    const m = f.toDataURL();
    return cu(m);
  }
  const s = l.poster, o = co(s), r = await oo(s, o, i);
  return cu(r);
}
async function ub(l, i) {
  var s;
  try {
    if (!((s = l == null ? void 0 : l.contentDocument) === null || s === void 0) && s.body)
      return await fu(l.contentDocument.body, i, !0);
  } catch {
  }
  return l.cloneNode(!1);
}
async function sb(l, i) {
  return ot(l, HTMLCanvasElement) ? lb(l) : ot(l, HTMLVideoElement) ? ib(l, i) : ot(l, HTMLIFrameElement) ? ub(l, i) : l.cloneNode(Hp(l));
}
const cb = (l) => l.tagName != null && l.tagName.toUpperCase() === "SLOT", Hp = (l) => l.tagName != null && l.tagName.toUpperCase() === "SVG";
async function ob(l, i, s) {
  var o, r;
  if (Hp(i))
    return i;
  let f = [];
  return cb(l) && l.assignedNodes ? f = Rn(l.assignedNodes()) : ot(l, HTMLIFrameElement) && (!((o = l.contentDocument) === null || o === void 0) && o.body) ? f = Rn(l.contentDocument.body.childNodes) : f = Rn(((r = l.shadowRoot) !== null && r !== void 0 ? r : l).childNodes), f.length === 0 || ot(l, HTMLVideoElement) || await f.reduce((h, m) => h.then(() => fu(m, s)).then((g) => {
    g && i.appendChild(g);
  }), Promise.resolve()), i;
}
function rb(l, i, s) {
  const o = i.style;
  if (!o)
    return;
  const r = window.getComputedStyle(l);
  r.cssText ? (o.cssText = r.cssText, o.transformOrigin = r.transformOrigin) : Dp(s).forEach((f) => {
    let h = r.getPropertyValue(f);
    f === "font-size" && h.endsWith("px") && (h = `${Math.floor(parseFloat(h.substring(0, h.length - 2))) - 0.1}px`), ot(l, HTMLIFrameElement) && f === "display" && h === "inline" && (h = "block"), f === "d" && i.getAttribute("d") && (h = `path(${i.getAttribute("d")})`), o.setProperty(f, h, r.getPropertyPriority(f));
  });
}
function fb(l, i) {
  ot(l, HTMLTextAreaElement) && (i.innerHTML = l.value), ot(l, HTMLInputElement) && i.setAttribute("value", l.value);
}
function db(l, i) {
  if (ot(l, HTMLSelectElement)) {
    const o = Array.from(i.children).find((r) => l.value === r.getAttribute("value"));
    o && o.setAttribute("selected", "");
  }
}
function hb(l, i, s) {
  return ot(i, Element) && (rb(l, i, s), Iv(l, i, s), fb(l, i), db(l, i)), i;
}
async function pb(l, i) {
  const s = l.querySelectorAll ? l.querySelectorAll("use") : [];
  if (s.length === 0)
    return l;
  const o = {};
  for (let f = 0; f < s.length; f++) {
    const m = s[f].getAttribute("xlink:href");
    if (m) {
      const g = l.querySelector(m), y = document.querySelector(m);
      !g && y && !o[m] && (o[m] = await fu(y, i, !0));
    }
  }
  const r = Object.values(o);
  if (r.length) {
    const f = "http://www.w3.org/1999/xhtml", h = document.createElementNS(f, "svg");
    h.setAttribute("xmlns", f), h.style.position = "absolute", h.style.width = "0", h.style.height = "0", h.style.overflow = "hidden", h.style.display = "none";
    const m = document.createElementNS(f, "defs");
    h.appendChild(m);
    for (let g = 0; g < r.length; g++)
      m.appendChild(r[g]);
    l.appendChild(h);
  }
  return l;
}
async function fu(l, i, s) {
  return !s && i.filter && !i.filter(l) ? null : Promise.resolve(l).then((o) => sb(o, i)).then((o) => ob(l, o, i)).then((o) => hb(l, o, i)).then((o) => pb(o, i));
}
const jp = /url\((['"]?)([^'"]+?)\1\)/g, mb = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g, gb = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;
function yb(l) {
  const i = l.replace(/([.*+?^${}()|\[\]\/\\])/g, "\\$1");
  return new RegExp(`(url\\(['"]?)(${i})(['"]?\\))`, "g");
}
function vb(l) {
  const i = [];
  return l.replace(jp, (s, o, r) => (i.push(r), s)), i.filter((s) => !Wc(s));
}
async function bb(l, i, s, o, r) {
  try {
    const f = s ? Bv(i, s) : i, h = co(i);
    let m;
    return r || (m = await oo(f, h, o)), l.replace(yb(i), `$1${m}$3`);
  } catch {
  }
  return l;
}
function Sb(l, { preferredFontFormat: i }) {
  return i ? l.replace(gb, (s) => {
    for (; ; ) {
      const [o, , r] = mb.exec(s) || [];
      if (!r)
        return "";
      if (r === i)
        return `src: ${o};`;
    }
  }) : l;
}
function Lp(l) {
  return l.search(jp) !== -1;
}
async function qp(l, i, s) {
  if (!Lp(l))
    return l;
  const o = Sb(l, s);
  return vb(o).reduce((f, h) => f.then((m) => bb(m, h, i, s)), Promise.resolve(o));
}
async function Ba(l, i, s) {
  var o;
  const r = (o = i.style) === null || o === void 0 ? void 0 : o.getPropertyValue(l);
  if (r) {
    const f = await qp(r, null, s);
    return i.style.setProperty(l, f, i.style.getPropertyPriority(l)), !0;
  }
  return !1;
}
async function Eb(l, i) {
  await Ba("background", l, i) || await Ba("background-image", l, i), await Ba("mask", l, i) || await Ba("-webkit-mask", l, i) || await Ba("mask-image", l, i) || await Ba("-webkit-mask-image", l, i);
}
async function Tb(l, i) {
  const s = ot(l, HTMLImageElement);
  if (!(s && !Wc(l.src)) && !(ot(l, SVGImageElement) && !Wc(l.href.baseVal)))
    return;
  const o = s ? l.src : l.href.baseVal, r = await oo(o, co(o), i);
  await new Promise((f, h) => {
    l.onload = f, l.onerror = i.onImageErrorHandler ? (...g) => {
      try {
        f(i.onImageErrorHandler(...g));
      } catch (y) {
        h(y);
      }
    } : h;
    const m = l;
    m.decode && (m.decode = f), m.loading === "lazy" && (m.loading = "eager"), s ? (l.srcset = "", l.src = r) : l.href.baseVal = r;
  });
}
async function _b(l, i) {
  const o = Rn(l.childNodes).map((r) => Bp(r, i));
  await Promise.all(o).then(() => l);
}
async function Bp(l, i) {
  ot(l, Element) && (await Eb(l, i), await Tb(l, i), await _b(l, i));
}
function Ab(l, i) {
  const { style: s } = l;
  i.backgroundColor && (s.backgroundColor = i.backgroundColor), i.width && (s.width = `${i.width}px`), i.height && (s.height = `${i.height}px`);
  const o = i.style;
  return o != null && Object.keys(o).forEach((r) => {
    s[r] = o[r];
  }), l;
}
const Wh = {};
async function Ih(l) {
  let i = Wh[l];
  if (i != null)
    return i;
  const o = await (await fetch(l)).text();
  return i = { url: l, cssText: o }, Wh[l] = i, i;
}
async function Ph(l, i) {
  let s = l.cssText;
  const o = /url\(["']?([^"')]+)["']?\)/g, f = (s.match(/url\([^)]+\)/g) || []).map(async (h) => {
    let m = h.replace(o, "$1");
    return m.startsWith("https://") || (m = new URL(m, l.url).href), $p(m, i.fetchRequestInit, ({ result: g }) => (s = s.replace(h, `url(${g})`), [h, g]));
  });
  return Promise.all(f).then(() => s);
}
function ep(l) {
  if (l == null)
    return [];
  const i = [], s = /(\/\*[\s\S]*?\*\/)/gi;
  let o = l.replace(s, "");
  const r = new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})", "gi");
  for (; ; ) {
    const g = r.exec(o);
    if (g === null)
      break;
    i.push(g[0]);
  }
  o = o.replace(r, "");
  const f = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi, h = "((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})", m = new RegExp(h, "gi");
  for (; ; ) {
    let g = f.exec(o);
    if (g === null) {
      if (g = m.exec(o), g === null)
        break;
      f.lastIndex = m.lastIndex;
    } else
      m.lastIndex = f.lastIndex;
    i.push(g[0]);
  }
  return i;
}
async function wb(l, i) {
  const s = [], o = [];
  return l.forEach((r) => {
    if ("cssRules" in r)
      try {
        Rn(r.cssRules || []).forEach((f, h) => {
          if (f.type === CSSRule.IMPORT_RULE) {
            let m = h + 1;
            const g = f.href, y = Ih(g).then((_) => Ph(_, i)).then((_) => ep(_).forEach((E) => {
              try {
                r.insertRule(E, E.startsWith("@import") ? m += 1 : r.cssRules.length);
              } catch (A) {
                console.error("Error inserting rule from remote css", {
                  rule: E,
                  error: A
                });
              }
            })).catch((_) => {
              console.error("Error loading remote css", _.toString());
            });
            o.push(y);
          }
        });
      } catch (f) {
        const h = l.find((m) => m.href == null) || document.styleSheets[0];
        r.href != null && o.push(Ih(r.href).then((m) => Ph(m, i)).then((m) => ep(m).forEach((g) => {
          h.insertRule(g, h.cssRules.length);
        })).catch((m) => {
          console.error("Error loading remote stylesheet", m);
        })), console.error("Error inlining remote css file", f);
      }
  }), Promise.all(o).then(() => (l.forEach((r) => {
    if ("cssRules" in r)
      try {
        Rn(r.cssRules || []).forEach((f) => {
          s.push(f);
        });
      } catch (f) {
        console.error(`Error while reading CSS rules from ${r.href}`, f);
      }
  }), s));
}
function zb(l) {
  return l.filter((i) => i.type === CSSRule.FONT_FACE_RULE).filter((i) => Lp(i.style.getPropertyValue("src")));
}
async function Mb(l, i) {
  if (l.ownerDocument == null)
    throw new Error("Provided element is not within a Document");
  const s = Rn(l.ownerDocument.styleSheets), o = await wb(s, i);
  return zb(o);
}
function Gp(l) {
  return l.trim().replace(/["']/g, "");
}
function xb(l) {
  const i = /* @__PURE__ */ new Set();
  function s(o) {
    (o.style.fontFamily || getComputedStyle(o).fontFamily).split(",").forEach((f) => {
      i.add(Gp(f));
    }), Array.from(o.children).forEach((f) => {
      f instanceof HTMLElement && s(f);
    });
  }
  return s(l), i;
}
async function Ob(l, i) {
  const s = await Mb(l, i), o = xb(l);
  return (await Promise.all(s.filter((f) => o.has(Gp(f.style.fontFamily))).map((f) => {
    const h = f.parentStyleSheet ? f.parentStyleSheet.href : null;
    return qp(f.cssText, h, i);
  }))).join(`
`);
}
async function Rb(l, i) {
  const s = i.fontEmbedCSS != null ? i.fontEmbedCSS : i.skipFonts ? null : await Ob(l, i);
  if (s) {
    const o = document.createElement("style"), r = document.createTextNode(s);
    o.appendChild(r), l.firstChild ? l.insertBefore(o, l.firstChild) : l.appendChild(o);
  }
}
async function Ub(l, i = {}) {
  const { width: s, height: o } = Np(l, i), r = await fu(l, i, !0);
  return await Rb(r, i), await Bp(r, i), Ab(r, i), await Kv(r, s, o);
}
async function Cb(l, i = {}) {
  const { width: s, height: o } = Np(l, i), r = await Ub(l, i), f = await cu(r), h = document.createElement("canvas"), m = h.getContext("2d"), g = i.pixelRatio || Vv(), y = i.canvasWidth || s, _ = i.canvasHeight || o;
  return h.width = y * g, h.height = _ * g, i.skipAutoScale || Qv(h), h.style.width = `${y}`, h.style.height = `${_}`, i.backgroundColor && (m.fillStyle = i.backgroundColor, m.fillRect(0, 0, h.width, h.height)), m.drawImage(f, 0, 0, h.width, h.height), h;
}
async function Db(l, i = {}) {
  const s = await Cb(l, i);
  return await kv(s);
}
function Nb(l, i, s) {
  const o = l.filter((E) => E.width > 0 && E.height > 0);
  if (o.length === 0) return null;
  let r = 1 / 0, f = 1 / 0, h = -1 / 0, m = -1 / 0;
  for (const E of o)
    r = Math.min(r, E.x), f = Math.min(f, E.y), h = Math.max(h, E.x + E.width), m = Math.max(m, E.y + E.height);
  r = r - i.x - s.margin, f = f - i.y - s.margin, h = h - i.x + s.margin, m = m - i.y + s.margin, r = Math.max(0, r), f = Math.max(0, f), h = Math.min(i.width, h), m = Math.min(i.height, m);
  const g = s.pixelRatio, y = Math.round(r * g), _ = Math.round(f * g);
  return {
    x: y,
    y: _,
    width: Math.round(h * g) - y,
    height: Math.round(m * g) - _
  };
}
function $b(l, i = document) {
  const s = [];
  for (const r of l)
    for (const f of i.querySelectorAll(r))
      f.style && (s.push({
        element: f,
        value: f.style.getPropertyValue("visibility"),
        priority: f.style.getPropertyPriority("visibility")
      }), f.style.setProperty("visibility", "hidden", "important"));
  let o = !1;
  return () => {
    if (!o) {
      o = !0;
      for (const { element: r, value: f, priority: h } of s)
        f ? r.style.setProperty("visibility", f, h) : r.style.removeProperty("visibility");
    }
  };
}
const Hb = ".react-flow", tp = ".react-flow__node", jb = ".react-flow__edge", Lb = ".react-flow__controls-fitview", qb = ".react-flow__controls, .react-flow__minimap, .react-flow__attribution, .react-flow__background", Bb = {
  margin: 32,
  pixelRatio: 2,
  maxAttempts: 6,
  visibleWaitMs: 12e4
};
class Un extends Error {
}
function Gb(l = {}) {
  const i = { ...Bb, ...l };
  let s = null, o = null;
  return {
    async prepare(r) {
      const f = np();
      await Yb(i.visibleWaitMs);
      for (let h = 0; h < i.maxAttempts; h += 1) {
        Xb(), await ap();
        const m = [...document.querySelectorAll(tp)];
        if (m.length !== r) continue;
        const g = m.map((_) => lp(_.getBoundingClientRect()));
        if (g.some((_) => _.width === 0 || _.height === 0)) continue;
        const y = lp(f.getBoundingClientRect());
        if (Vb(g, y) && (s = Nb(g, y, i), s))
          return;
      }
      throw new Un(
        `Could not get all ${r} nodes on screen after ${i.maxAttempts} attempts. The canvas may be under load, or the graph may be too large for the minimum zoom.`
      );
    },
    async capture(r) {
      const f = np();
      if (!s) throw new Un("capture() was called before prepare()");
      const h = o = $b([
        ...r.nodes.map((m) => `${tp}[data-id="${ip(m)}"]`),
        ...r.edges.map((m) => `${jb}[data-id="${ip(m)}"]`)
      ]);
      await ap();
      try {
        const m = await Db(f, {
          pixelRatio: i.pixelRatio,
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
          filter: (g) => !(g instanceof Element) || !g.matches(qb)
        });
        if (!m) throw new Un("the canvas produced no image");
        return await Qb(m, s);
      } finally {
        h(), o = null;
      }
    },
    release() {
      o == null || o(), o = null;
    }
  };
}
function Yb(l) {
  return document.visibilityState === "visible" ? Promise.resolve() : new Promise((i, s) => {
    const o = (h) => {
      clearTimeout(f), document.removeEventListener("visibilitychange", r), h();
    }, r = () => {
      document.visibilityState === "visible" && o(i);
    }, f = setTimeout(
      () => o(() => s(new Un(
        "Still waiting for the editor tab to come back to the front. A background tab is never laid out by the browser, so a screenshot taken there would be missing nodes - switch to this tab and run it again."
      ))),
      l
    );
    document.addEventListener("visibilitychange", r);
  });
}
function np() {
  const l = document.querySelector(Hb);
  if (!l) throw new Un("no canvas on the page");
  return l;
}
function Xb() {
  var l;
  (l = document.querySelector(Lb)) == null || l.click();
}
function ap() {
  return new Promise((l) => {
    requestAnimationFrame(() => requestAnimationFrame(() => l()));
  });
}
function lp(l) {
  return { x: l.x, y: l.y, width: l.width, height: l.height };
}
function Vb(l, i) {
  return l.every(
    (o) => o.x >= i.x - 1 && o.y >= i.y - 1 && o.x + o.width <= i.x + i.width + 1 && o.y + o.height <= i.y + i.height + 1
  );
}
function ip(l) {
  const i = CSS.escape;
  return i ? i(l) : l.replace(/["\\]/g, "\\$&");
}
async function Qb(l, i) {
  const s = URL.createObjectURL(l);
  try {
    const o = await kb(s), r = document.createElement("canvas");
    r.width = i.width, r.height = i.height;
    const f = r.getContext("2d");
    if (!f) throw new Un("could not get a 2d context to crop with");
    f.drawImage(
      o,
      i.x,
      i.y,
      i.width,
      i.height,
      0,
      0,
      i.width,
      i.height
    );
    const h = await Zb(r);
    return {
      bytes: new Uint8Array(await h.arrayBuffer()),
      width: i.width,
      height: i.height
    };
  } finally {
    URL.revokeObjectURL(s);
  }
}
function kb(l) {
  return new Promise((i, s) => {
    const o = new Image();
    o.onload = () => i(o), o.onerror = () => s(new Un("the captured image would not decode")), o.src = l;
  });
}
function Zb(l) {
  return new Promise((i, s) => {
    l.toBlob((o) => {
      o ? i(o) : s(new Un("the cropped image would not encode"));
    }, "image/png");
  });
}
const up = {
  "zh-TW": {
    title: "解答說明",
    intro: (l) => `這份練習故意拿掉了 ${l} 個節點。以下依照學生應該補回去的順序列出。`,
    noGaps: "這一課沒有設計練習題。",
    warning: "提醒：起始圖**本來就通不過驗證**，缺的節點補齊之前一定會報錯。這是練習的一部分，不是檔案壞了。",
    gap: (l, i, s) => `第 ${l} 個缺口：${i}（${s}）`,
    params: "參數",
    noParams: "這個節點沒有要設定的參數。",
    edges: "要接的線",
    noEdges: "這個節點沒有連線。",
    incoming: (l, i, s) => `從 ${l} 的 ${i} 接進本節點的 ${s}`,
    outgoing: (l, i, s) => `從本節點的 ${l} 接到 ${i} 的 ${s}`,
    why: "為什麼挖這裡",
    hint: "提示",
    // Full-width, and with no space after it: a Chinese colon already carries
    // its own spacing, and an ASCII one reads as a stray keystroke.
    labelSeparator: "："
  },
  en: {
    title: "Answer key",
    intro: (l) => `This exercise deliberately removes ${l} node${l === 1 ? "" : "s"}, listed in the order a student should restore them.`,
    noGaps: "This lesson has no exercise.",
    warning: "Note: the starter graph is **expected** to fail validation until the gaps are filled. That is the exercise, not a broken file.",
    gap: (l, i, s) => `Gap ${l}: ${i} (${s})`,
    params: "Parameters",
    noParams: "This node has no parameters to set.",
    edges: "Connections to restore",
    noEdges: "This node has no connections.",
    incoming: (l, i, s) => `from ${l}.${i} into this node's ${s}`,
    outgoing: (l, i, s) => `from this node's ${l} into ${i}.${s}`,
    why: "Why this gap",
    hint: "Hint",
    labelSeparator: ": "
  }
};
function Kb(l) {
  return up[l] ?? up["zh-TW"];
}
function Jb(l) {
  const i = Kb(l.locale), { removed: s, hints: o } = l.exercise, r = Fb(l), f = [`# ${i.title}${i.labelSeparator}${l.title}`, ""];
  return s.length === 0 ? (f.push(i.noGaps, ""), f.join(`
`)) : (f.push(i.intro(s.length), "", i.warning, ""), s.forEach((h, m) => {
    f.push(`## ${i.gap(m + 1, h.ref, h.nodeType)}`, ""), f.push(...Ib(h, i)), f.push(...Pb(h, i, r)), h.rationale && f.push(`**${i.why}**${i.labelSeparator}${h.rationale}`, "");
    const g = o[m];
    g && f.push(`**${i.hint}**${i.labelSeparator}${g}`, "");
  }), f.join(`
`));
}
function Fb(l) {
  const { byNodeId: i } = ao(l.finalGraph);
  return (s) => i[s] ?? s;
}
const Wb = 80;
function Ib(l, i) {
  const s = Object.entries(l.params).map(
    ([f, h]) => [f, tS(h)]
  );
  if (s.length === 0) return [i.noParams, ""];
  const o = s.filter(([, f]) => sp(f)), r = s.filter(([, f]) => !sp(f));
  return [
    `**${i.params}**`,
    "",
    ...o.map(([f, h]) => `- \`${f}\` = \`${h}\``),
    "",
    ...r.flatMap(([f, h]) => [`\`${f}\` =`, "", "```", h, "```", ""])
  ];
}
function sp(l) {
  return l.length <= Wb && !l.includes(`
`);
}
function Pb(l, i, s) {
  return l.edges.length === 0 ? [i.noEdges, ""] : [
    `**${i.edges}**`,
    "",
    ...l.edges.map((o) => `- ${eS(o, i, s)}`),
    ""
  ];
}
function eS(l, i, s) {
  return l.outgoing ? i.outgoing(l.sourceHandle, s(l.target), l.targetHandle) : i.incoming(s(l.source), l.sourceHandle, l.targetHandle);
}
function tS(l) {
  const i = typeof l == "string" ? l : JSON.stringify(l);
  return i === void 0 ? String(l) : i;
}
function Yp(l, i, s) {
  const o = [...i].sort((f, h) => h.zh.length - f.zh.length);
  let r = !1;
  return l.split(`
`).map((f) => nS.test(f) ? (r = !r, f) : r ? f : aS(f, o, s)).join(`
`);
}
const nS = /^\s{0,3}(```|~~~)/, Yc = /(`+)[\s\S]*?\1/g;
function aS(l, i, s) {
  let o = "", r = 0;
  Yc.lastIndex = 0;
  for (let f = Yc.exec(l); f !== null; f = Yc.exec(l))
    o += cp(l.slice(r, f.index), i, s), o += f[0], r = f.index + f[0].length;
  return o + cp(l.slice(r), i, s);
}
const Xc = /[（(][^）)]*[）)]/g;
function lS(l) {
  const i = [];
  Xc.lastIndex = 0;
  for (let s = Xc.exec(l); s !== null; s = Xc.exec(l))
    i.push({ start: s.index, end: s.index + s[0].length, lower: s[0].toLowerCase() });
  return i;
}
function iS(l, i, s, o) {
  const r = o.toLowerCase();
  return l.some(
    (f) => (
      // Straight after the term, or wrapped around it.
      (f.start === s || f.start < i && f.end >= s) && f.lower.includes(r)
    )
  );
}
function cp(l, i, s) {
  const o = lS(l);
  let r = "", f = 0;
  for (; f < l.length; ) {
    const h = i.find((y) => l.startsWith(y.zh, f));
    if (!h) {
      r += l[f], f += 1;
      continue;
    }
    const m = f + h.zh.length, g = s.has(h.zh) || iS(o, f, m, h.en);
    r += g ? h.zh : `${h.zh}（${h.en}）`, s.add(h.zh), f = m;
  }
  return r;
}
const op = {
  "zh-TW": {
    problem: "這堂課要解決的問題",
    goals: "學習目標",
    goalSteps: (l) => `（步驟 ${l}）`,
    listSeparator: "、",
    step: (l, i) => `步驟 ${l}：${i}`,
    canvas: "畫布應該長這樣",
    labelSeparator: "：",
    metrics: "預期數值",
    recorded: "實際執行結果",
    runSummary: (l, i, s) => `${l}，花了 ${i} 秒。${s}`,
    note: (l) => `（${l}）`,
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
    hint: (l) => `提示 ${l}`,
    files: "檔案",
    starterFile: "起始圖",
    answerKeyFile: "解答說明",
    answerGraphFile: "完整的圖"
  },
  en: {
    problem: "The problem",
    goals: "Learning goals",
    goalSteps: (l) => ` (steps ${l})`,
    listSeparator: ", ",
    step: (l, i) => `Step ${l}: ${i}`,
    canvas: "What the canvas should look like",
    labelSeparator: ": ",
    metrics: "Expected metrics",
    recorded: "What the run recorded",
    runSummary: (l, i, s) => `${l}, took ${i} s. ${s}`,
    note: (l) => ` (${l})`,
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
    hint: (l) => `Hint ${l}`,
    files: "Files",
    starterFile: "Starter graph",
    answerKeyFile: "Answer key",
    answerGraphFile: "The complete graph"
  }
};
function uS(l) {
  return op[l] ?? op["zh-TW"];
}
const sS = "images/";
function cS(l, i = {}) {
  const s = rS(i.assetPath ?? sS), o = uS(l.locale), r = new Map(l.steps.map((h) => [h.id, h.index])), f = /* @__PURE__ */ new Set();
  return [
    yS(l),
    `# ${l.title}`,
    "",
    `## ${o.problem}`,
    "",
    l.problemRestated,
    "",
    `## ${o.goals}`,
    "",
    ...l.goals.map((h) => gS(h, r, o)),
    "",
    ...l.steps.map((h) => fS(h, l, o, f, s)),
    oS(l, o)
  ].join(`
`);
}
function oS(l, i) {
  const s = ro(l.id), o = [`## ${i.exercise}`, "", l.exercise.brief, ""];
  return l.exercise.hints.forEach((r, f) => {
    o.push("<details>", `<summary>${i.hint(f + 1)}</summary>`, "", r, "", "</details>", "");
  }), o.push(
    `**${i.files}**`,
    "",
    `- ${i.starterFile}${i.labelSeparator}\`${s.starter}\``,
    `- ${i.answerKeyFile}${i.labelSeparator}\`${s.answerKey}\``,
    `- ${i.answerGraphFile}${i.labelSeparator}\`${s.answerGraph}\``,
    ""
  ), o.join(`
`);
}
function ro(l) {
  return {
    starter: `${l}.starter.json`,
    answerGraph: `${l}.answer.json`,
    // Not prefixed by the lesson id: a teacher opens one archive at a time,
    // and `answer-key.md` says what it is at a glance.
    answerKey: "answer-key.md"
  };
}
function rS(l) {
  return l === "" || l.endsWith("/") ? l : `${l}/`;
}
function fS(l, i, s, o, r) {
  var y;
  const f = [
    `## ${s.step(l.index, l.title)}`,
    "",
    `> ${l.summary}`,
    "",
    Yp(l.body, i.glossary, o),
    ""
  ];
  l.screenshot && f.push(`![${l.screenshot.alt}](${r}${l.screenshot.asset})`, ""), f.push(`**${s.canvas}**${s.labelSeparator}${l.expected.canvas}`, ""), l.expected.metrics && l.expected.metrics.length > 0 && f.push(`**${s.metrics}**`, "", ...l.expected.metrics.map((_) => pS(_, s)), "");
  const h = dS(l, s);
  h && f.push(h, "");
  const m = hS(l, s);
  m && f.push(m, "");
  const g = (y = l.verification) == null ? void 0 : y.run;
  if (g) {
    const _ = Object.entries(g.finalMetrics).map(([A, U]) => `${A} = ${U}`).join(s.listSeparator), E = s.runSummary(s.runStatus[g.status], mS(g.durationMs), _);
    f.push(`**${s.recorded}**${s.labelSeparator}${E}`, "");
  }
  return f.join(`
`);
}
function dS(l, i) {
  var o, r;
  if (l.checkpoint.kind !== "may-fail" || l.verification && l.verification.outcome !== "ok") return null;
  const s = ((r = (o = l.verification) == null ? void 0 : o.validate) == null ? void 0 : r.errors) ?? [];
  return Xp([
    `**${i.mayFail}**${i.labelSeparator}${l.checkpoint.because}`,
    ...s.length === 0 ? [] : ["", ...s.map((f) => `- ${i.graphCheck}${i.labelSeparator}${f}`)]
  ]);
}
function Xp(l) {
  return l.map((i) => i === "" ? ">" : `> ${i}`).join(`
`);
}
function hS(l, i) {
  var r;
  const s = l.verification;
  if (!s || s.outcome === "ok") return null;
  const o = [];
  for (const f of s.applied.failed)
    o.push(`- ${i.refusedOp}${i.labelSeparator}${f.op.op} — ${f.error}`);
  for (const f of ((r = s.validate) == null ? void 0 : r.errors) ?? [])
    o.push(`- ${i.graphCheck}${i.labelSeparator}${f}`);
  if (s.run) {
    o.push(`- ${i.runResult}${i.labelSeparator}${i.runStatus[s.run.status]}`);
    for (const f of s.run.unmet)
      o.push(`- ${i.unmet}${i.labelSeparator}${f}`);
  }
  return Xp([`**${i.notVerified}**`, "", ...o]);
}
function pS(l, i) {
  const s = [];
  l.min !== void 0 && s.push(`≥ ${l.min}`), l.max !== void 0 && s.push(`≤ ${l.max}`);
  const o = s.length > 0 ? ` ${s.join(", ")}` : "";
  return `- ${l.name}${o}${l.note ? i.note(l.note) : ""}`;
}
function mS(l) {
  return (l / 1e3).toFixed(1);
}
function gS(l, i, s) {
  const o = l.steps.map((r) => i.get(r)).filter((r) => r !== void 0);
  return o.length === 0 ? `- ${l.text}` : `- ${l.text}${s.goalSteps(o.join(s.listSeparator))}`;
}
function yS(l) {
  return `${[
    "---",
    `title: ${Vc(l.title)}`,
    `audience: ${Vc(l.audience)}`,
    `estimatedMinutes: ${l.estimatedMinutes}`,
    "prerequisites:",
    ...l.prerequisites.map((s) => `  - ${Vc(s)}`),
    "---"
  ].join(`
`)}
`;
}
function Vc(l) {
  return `"${l.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}
const rp = {
  "zh-TW": {
    audience: (l) => `對象：${l}`,
    minutes: (l) => `約 ${l} 分鐘`,
    prerequisites: (l) => `先備知識：${l}`,
    listSeparator: "、",
    problem: "這堂課要解決的問題",
    goals: "學習目標",
    goalSteps: (l) => `（步驟 ${l}）`,
    step: (l, i) => `步驟 ${l}：${i}`,
    canvas: "畫布應該長這樣",
    labelSeparator: "：",
    metrics: "預期數值",
    recorded: "實際執行結果",
    runSummary: (l, i, s) => `${l}，花了 ${i} 秒。${s}`,
    note: (l) => `（${l}）`,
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
    hint: (l) => `提示 ${l}`,
    files: "檔案",
    starterFile: "起始圖",
    answerKeyFile: "解答說明",
    answerGraphFile: "完整的圖"
  },
  en: {
    audience: (l) => `Audience: ${l}`,
    minutes: (l) => `about ${l} minutes`,
    prerequisites: (l) => `Prerequisites: ${l}`,
    listSeparator: ", ",
    problem: "The problem",
    goals: "Learning goals",
    goalSteps: (l) => ` (steps ${l})`,
    step: (l, i) => `Step ${l}: ${i}`,
    canvas: "What the canvas should look like",
    labelSeparator: ": ",
    metrics: "Expected metrics",
    recorded: "What the run recorded",
    runSummary: (l, i, s) => `${l}, took ${i} s. ${s}`,
    note: (l) => ` (${l})`,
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
    hint: (l) => `Hint ${l}`,
    files: "Files",
    starterFile: "Starter graph",
    answerKeyFile: "Answer key",
    answerGraphFile: "The complete graph"
  }
};
function vS(l) {
  return rp[l] ?? rp["zh-TW"];
}
const bS = `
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
function SS(l, i) {
  const s = vS(l.locale), o = new Map(l.steps.map((h) => [h.id, h.index])), r = /* @__PURE__ */ new Set(), f = [
    `<h1>${Te(l.title)}</h1>`,
    `<p class="meta"><span>${Te(s.audience(l.audience))}</span><span>${Te(s.minutes(l.estimatedMinutes))}</span></p>`,
    ...l.prerequisites.length === 0 ? [] : [
      `<p class="meta">${Te(
        s.prerequisites(l.prerequisites.join(s.listSeparator))
      )}</p>`
    ],
    `<h2>${Te(s.problem)}</h2>`,
    ...ou(l.problemRestated),
    `<h2>${Te(s.goals)}</h2>`,
    "<ul>",
    ...l.goals.map((h) => TS(h, o, s)),
    "</ul>",
    ...l.steps.map((h) => _S(h, l, s, r, i)),
    ...ES(l, s)
  ];
  return [
    "<!DOCTYPE html>",
    `<html lang="${Te(l.locale)}">`,
    "<head>",
    '<meta charset="utf-8">',
    `<title>${Te(l.title)}</title>`,
    "<style>",
    bS.trim(),
    "</style>",
    "</head>",
    "<body>",
    ...f,
    "</body>",
    "</html>",
    ""
  ].join(`
`);
}
function ES(l, i) {
  const s = ro(l.id);
  return [
    // Its own class as well as `step`, so the print rules apply but a count of
    // the lesson's steps is not quietly one too high.
    '<section class="step exercise">',
    `<h2>${Te(i.exercise)}</h2>`,
    ...ou(l.exercise.brief),
    ...l.exercise.hints.flatMap((o, r) => [
      '<div class="hint">',
      `<h3>${Te(i.hint(r + 1))}</h3>`,
      ...ou(o),
      "</div>"
    ]),
    `<p class="files"><strong>${Te(i.files)}</strong></p>`,
    ...fo([
      `${i.starterFile}${i.labelSeparator}${s.starter}`,
      `${i.answerKeyFile}${i.labelSeparator}${s.answerKey}`,
      `${i.answerGraphFile}${i.labelSeparator}${s.answerGraph}`
    ]),
    "</section>"
  ];
}
function TS(l, i, s) {
  const o = l.steps.map((f) => i.get(f)).filter((f) => f !== void 0), r = o.length === 0 ? "" : s.goalSteps(o.join(s.listSeparator));
  return `<li>${Te(l.text + r)}</li>`;
}
function _S(l, i, s, o, r) {
  return [
    '<section class="step">',
    `<h2>${Te(s.step(l.index, l.title))}</h2>`,
    `<p class="summary">${Te(l.summary)}</p>`,
    ...ou(Yp(l.body, i.glossary, o)),
    ...xS(l, r),
    `<p class="expected"><strong>${Te(s.canvas)}</strong>${Te(s.labelSeparator + l.expected.canvas)}</p>`,
    ...zS(l, s),
    ...AS(l, s),
    ...wS(l, s),
    ...MS(l, s),
    "</section>"
  ].join(`
`);
}
function AS(l, i) {
  var o, r;
  if (l.checkpoint.kind !== "may-fail") return [];
  if (l.verification && l.verification.outcome !== "ok") return [];
  const s = ((r = (o = l.verification) == null ? void 0 : o.validate) == null ? void 0 : r.errors) ?? [];
  return [
    '<div class="note">',
    `<p><strong>${Te(i.mayFail)}</strong>${Te(i.labelSeparator + l.checkpoint.because)}</p>`,
    ...fo(s.map((f) => i.graphCheck + i.labelSeparator + f)),
    "</div>"
  ];
}
function wS(l, i) {
  var r;
  const s = l.verification;
  if (!s || s.outcome === "ok") return [];
  const o = [
    ...s.applied.failed.map(
      (f) => `${i.refusedOp}${i.labelSeparator}${f.op.op} - ${f.error}`
    ),
    ...(((r = s.validate) == null ? void 0 : r.errors) ?? []).map(
      (f) => `${i.graphCheck}${i.labelSeparator}${f}`
    )
  ];
  return s.run && (o.push(`${i.runResult}${i.labelSeparator}${i.runStatus[s.run.status]}`), o.push(...s.run.unmet.map((f) => `${i.unmet}${i.labelSeparator}${f}`))), [
    '<div class="warn">',
    `<p><strong>${Te(i.notVerified)}</strong></p>`,
    ...fo(o),
    "</div>"
  ];
}
function fo(l) {
  return l.length === 0 ? [] : ["<ul>", ...l.map((i) => `<li>${Te(i)}</li>`), "</ul>"];
}
function zS(l, i) {
  const s = l.expected.metrics ?? [];
  if (s.length === 0) return [];
  const o = s.map((r) => {
    const f = [];
    r.min !== void 0 && f.push(`≥ ${r.min}`), r.max !== void 0 && f.push(`≤ ${r.max}`);
    const h = f.length === 0 ? "" : ` ${f.join(", ")}`, m = r.note ? i.note(r.note) : "";
    return `<li>${Te(r.name + h + m)}</li>`;
  });
  return [
    '<div class="note">',
    `<strong>${Te(i.metrics)}</strong>`,
    '<ul class="metrics">',
    ...o,
    "</ul>",
    "</div>"
  ];
}
function MS(l, i) {
  var f;
  const s = (f = l.verification) == null ? void 0 : f.run;
  if (!s) return [];
  const o = Object.entries(s.finalMetrics).map(([h, m]) => `${h} = ${m}`).join(i.listSeparator), r = i.runSummary(i.runStatus[s.status], (s.durationMs / 1e3).toFixed(1), o);
  return [
    `<p class="recorded"><strong>${Te(i.recorded)}</strong>${Te(i.labelSeparator + r)}</p>`
  ];
}
function xS(l, i) {
  const s = l.screenshot;
  if (!s) return [];
  const o = i(s.asset);
  return o === void 0 ? ['<div class="shot">', `<p class="missing">${Te(s.alt)}</p>`, "</div>"] : [
    '<div class="shot">',
    `<img src="${Te(o)}" alt="${Te(s.alt)}" width="${s.width}" height="${s.height}">`,
    "</div>"
  ];
}
function ou(l) {
  const i = [];
  let s = [], o = null;
  const r = () => {
    s.length !== 0 && (i.push(`<p>${OS(s.join("<br>"))}</p>`), s = []);
  }, f = () => {
    o !== null && (i.push(`<pre><code>${o.join(`
`)}</code></pre>`), o = null);
  };
  for (const h of Te(l).split(`
`)) {
    if (/^\s{0,3}(```|~~~)/.test(h)) {
      o === null ? (r(), o = []) : f();
      continue;
    }
    if (o !== null) {
      o.push(h);
      continue;
    }
    if (h.trim() === "") {
      r();
      continue;
    }
    s.push(h);
  }
  return f(), r(), i;
}
function OS(l) {
  return l.replace(/(`+)([\s\S]*?)\1/g, (i, s, o) => `<code>${o}</code>`);
}
function Te(l) {
  return l.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const RS = US();
function US() {
  const l = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let s = i;
    for (let o = 0; o < 8; o++)
      s = s & 1 ? s >>> 1 ^ 3988292384 : s >>> 1;
    l[i] = s >>> 0;
  }
  return l;
}
function CS(l) {
  let i = 4294967295;
  for (let s = 0; s < l.length; s++)
    i = i >>> 8 ^ RS[(i ^ l[s]) & 255];
  return (i ^ 4294967295) >>> 0;
}
const DS = 67324752, NS = 33639248, $S = 101010256, Ic = 30, Pc = 46, Vp = 22, Qc = 20, fp = 2048, dp = 0;
function HS(l, i) {
  const s = qS(i), o = new TextEncoder(), r = l.map((A) => o.encode(A.path));
  jS(l, r);
  const f = l.map((A) => CS(A.bytes)), h = [], m = [];
  let g = 0;
  for (const [A, U] of l.entries()) {
    const x = r[A];
    m.push(g);
    const j = new Uint8Array(Ic), R = new DataView(j.buffer);
    R.setUint32(0, DS, !0), R.setUint16(4, Qc, !0), R.setUint16(6, fp, !0), R.setUint16(8, dp, !0), R.setUint16(10, s.time, !0), R.setUint16(12, s.date, !0), R.setUint32(14, f[A], !0), R.setUint32(18, U.bytes.length, !0), R.setUint32(22, U.bytes.length, !0), R.setUint16(26, x.length, !0), R.setUint16(28, 0, !0), h.push(j, x, U.bytes), g += Ic + x.length + U.bytes.length;
  }
  const y = g;
  for (const [A, U] of l.entries()) {
    const x = r[A], j = new Uint8Array(Pc), R = new DataView(j.buffer);
    R.setUint32(0, NS, !0), R.setUint16(4, Qc, !0), R.setUint16(6, Qc, !0), R.setUint16(8, fp, !0), R.setUint16(10, dp, !0), R.setUint16(12, s.time, !0), R.setUint16(14, s.date, !0), R.setUint32(16, f[A], !0), R.setUint32(20, U.bytes.length, !0), R.setUint32(24, U.bytes.length, !0), R.setUint16(28, x.length, !0), R.setUint16(30, 0, !0), R.setUint16(32, 0, !0), R.setUint16(34, 0, !0), R.setUint16(36, 0, !0), R.setUint32(38, 0, !0), R.setUint32(42, m[A], !0), h.push(j, x), g += Pc + x.length;
  }
  const _ = new Uint8Array(Vp), E = new DataView(_.buffer);
  return E.setUint32(0, $S, !0), E.setUint16(4, 0, !0), E.setUint16(6, 0, !0), E.setUint16(8, l.length, !0), E.setUint16(10, l.length, !0), E.setUint32(12, g - y, !0), E.setUint32(16, y, !0), E.setUint16(20, 0, !0), h.push(_), BS(h);
}
function jS(l, i) {
  if (l.length > 65535)
    throw new Error(
      `zip: ${l.length} entries exceeds the 65535 a non-ZIP64 archive can record.`
    );
  const s = /* @__PURE__ */ new Set();
  for (const [r, f] of l.entries()) {
    if (LS(f.path), s.has(f.path))
      throw new Error(`zip: duplicate path ${f.path}.`);
    if (s.add(f.path), i[r].length > 65535)
      throw new Error(
        `zip: path is ${i[r].length} bytes as UTF-8, past the 65535 a name field can state.`
      );
  }
  const o = l.reduce(
    (r, f, h) => r + Ic + Pc + 2 * i[h].length + f.bytes.length,
    Vp
  );
  if (o > 4294967295)
    throw new Error(
      `zip: archive would be ${o} bytes, past the 4 GiB a non-ZIP64 archive can address.`
    );
}
function LS(l) {
  if (l === "")
    throw new Error("zip: an entry path may not be empty.");
  if (l.includes("\\"))
    throw new Error(`zip: path ${l} contains a backslash; separators are forward slashes.`);
  if (/[\u0000-\u001f\u007f]/.test(l))
    throw new Error(`zip: path ${JSON.stringify(l)} contains a control character.`);
  for (const i of l.split("/")) {
    if (i === "")
      throw new Error(
        `zip: path ${l} has an empty segment; it must be relative and name a file.`
      );
    if (i === "." || i === "..")
      throw new Error(`zip: path ${l} contains a ${i} segment.`);
  }
}
function qS(l) {
  const i = l.getUTCFullYear();
  if (Number.isNaN(i))
    throw new Error("zip: the archive timestamp is not a valid Date.");
  if (i < 1980 || i > 2107)
    throw new Error(
      `zip: ${i} is outside the 1980 to 2107 range a DOS timestamp can represent.`
    );
  const s = i - 1980 << 9 | l.getUTCMonth() + 1 << 5 | l.getUTCDate(), o = l.getUTCHours() << 11 | l.getUTCMinutes() << 5 | l.getUTCSeconds() >> 1;
  return { date: s, time: o };
}
function BS(l) {
  const i = l.reduce((r, f) => r + f.length, 0), s = new Uint8Array(i);
  let o = 0;
  for (const r of l)
    s.set(r, o), o += r.length;
  return s;
}
const GS = /^[A-Za-z0-9._-]+$/;
function YS(l, i) {
  Qp(l);
  const s = i.getUTCFullYear();
  if (Number.isNaN(s))
    throw new Error("archive: the build timestamp is not a valid Date.");
  const o = String(i.getUTCMonth() + 1).padStart(2, "0"), r = String(i.getUTCDate()).padStart(2, "0");
  return `lesson-${l}-${s}${o}${r}.zip`;
}
function Qp(l) {
  if (!GS.test(l))
    throw new Error(
      `archive: lesson id ${JSON.stringify(l)} is not a slug; it may only contain letters, digits, dot, hyphen and underscore.`
    );
}
const XS = /[:*?"<>|]/, VS = /* @__PURE__ */ new Set([
  "con",
  "prn",
  "aux",
  "nul",
  ...Array.from({ length: 9 }, (l, i) => `com${i + 1}`),
  ...Array.from({ length: 9 }, (l, i) => `lpt${i + 1}`)
]);
function QS(l, i) {
  if (Qp(l.lessonId), l.files.length === 0)
    throw new Error("archive: a lesson archive with no files in it is not worth downloading.");
  const s = /* @__PURE__ */ new Map();
  for (const o of l.files) {
    kS(o.path);
    const r = o.path.toLowerCase(), f = s.get(r);
    if (f !== void 0)
      throw new Error(
        `archive: ${f} and ${o.path} differ only in case, and would overwrite each other on Windows and macOS.`
      );
    s.set(r, o.path);
  }
  return HS(l.files, i);
}
function kS(l) {
  for (const i of l.split("/")) {
    if (XS.test(i))
      throw new Error(
        `archive: ${l} contains a character Windows cannot put in a filename.`
      );
    if (i.endsWith(".") || i.endsWith(" "))
      throw new Error(
        `archive: ${l} has a segment ending in a dot or a space, which Windows would silently rename.`
      );
    const s = i.split(".")[0].toLowerCase();
    if (VS.has(s))
      throw new Error(`archive: ${l} uses ${s}, which is a reserved device name on Windows.`);
  }
}
const ZS = new TextEncoder(), On = (l) => ZS.encode(l);
function KS(l, i, s) {
  var f;
  const o = ro(l.id), r = [
    { path: "README.txt", bytes: On(FS(l, o)) },
    { path: "lesson.md", bytes: On(cS(l)) },
    {
      path: "lesson.html",
      // The printable page must carry its own pictures: it is opened straight
      // from the extracted folder, where a relative path into images/ works
      // but an emailed single file would not.
      bytes: On(SS(l, (h) => s(h) || void 0))
    },
    { path: "lesson.json", bytes: On(`${JSON.stringify(l, null, 2)}
`) },
    { path: "graph.json", bytes: On(`${JSON.stringify(l.finalGraph, null, 2)}
`) },
    { path: o.starter, bytes: On(`${JSON.stringify(l.exercise.starterGraph, null, 2)}
`) },
    { path: o.answerGraph, bytes: On(`${JSON.stringify(l.exercise.answerGraph, null, 2)}
`) },
    { path: o.answerKey, bytes: On(Jb(l)) }
  ];
  for (const h of l.steps) {
    const m = (f = h.screenshot) == null ? void 0 : f.asset;
    if (!m) continue;
    const g = i.get(m);
    g && r.push({ path: m, bytes: g });
  }
  return r;
}
function JS(l, i, s, o) {
  const r = KS(l, i, s);
  return {
    name: YS(l.id, o),
    bytes: QS({ lessonId: l.id, files: r }, o)
  };
}
const hp = {
  "zh-TW": (l, i) => `${l.title}

這個資料夾裡有什麼

  lesson.md          教材本體，用任何 Markdown 閱讀器打開
  lesson.html        可列印版。用瀏覽器打開，按 Ctrl+P，選「另存為 PDF」
  lesson.json        機器可讀的教材，可以再匯入回產生器
  graph.json         完成的圖，已經確認跑得起來
  ${i.starter}${" ".repeat(Math.max(1, 19 - i.starter.length))}給學生的起始圖，故意留了缺口
  ${i.answerGraph}${" ".repeat(Math.max(1, 19 - i.answerGraph.length))}完整的圖，也就是練習的答案
  ${i.answerKey}${" ".repeat(Math.max(1, 19 - i.answerKey.length))}拿掉了哪些節點、參數是什麼、為什麼挖那裡
  images/            每一個步驟的截圖

起始圖本來就通不過驗證，缺的節點補齊之前一定會報錯。那是練習的一部分。

在 CodefyUI 裡用「檔案 > 載入」開啟 .json 檔。
`,
  en: (l, i) => `${l.title}

What is in this folder

  lesson.md          the lesson itself; open it in any Markdown reader
  lesson.html        printable. Open in a browser, press Ctrl+P, "Save as PDF"
  lesson.json        the machine-readable lesson, re-importable
  graph.json         the finished graph, confirmed to run
  ${i.starter}       the student's starter graph, with deliberate gaps
  ${i.answerGraph}   the complete graph, which is the exercise's answer
  ${i.answerKey}     which nodes were removed, their settings, and why
  images/            one screenshot per step

The starter graph is expected to fail validation until the gaps are filled.
That is the exercise, not a broken file.

Open a .json file in CodefyUI with File > Load.
`
};
function FS(l, i) {
  return (hp[l.locale] ?? hp["zh-TW"])(l, i);
}
function WS(l, i, s = "application/zip") {
  const o = new Blob([l.slice().buffer], { type: s }), r = URL.createObjectURL(o), f = document.createElement("a");
  f.href = r, f.download = i, f.style.display = "none", document.body.append(f), f.click(), f.remove(), setTimeout(() => URL.revokeObjectURL(r), 3e4);
}
function IS(l, i = "image/png") {
  let s = "";
  for (let r = 0; r < l.length; r += 32768)
    s += String.fromCharCode(...l.subarray(r, r + 32768));
  return `data:${i};base64,${btoa(s)}`;
}
const PS = /* @__PURE__ */ new Set(["Start"]);
function kc(l) {
  const i = l.lastIndexOf(":");
  return i >= 0 ? l.slice(i + 1) : l;
}
function e1(l, i, s, o = {}) {
  const r = a1(o.count), f = new Map(l.nodes.map((y) => [y.id, y])), h = t1(l), m = new Set((o.protect ?? []).map(kc)), g = [];
  return s.forEach((y, _) => {
    const E = f.get(y);
    if (E === void 0 || PS.has(kc(E.type)) || m.has(kc(E.type)) || _ === s.length - 1) return;
    const A = i.byNodeId[y];
    A !== void 0 && g.push({ ref: A, at: _, edges: h.get(y) ?? 0 });
  }), n1(g, r, s.length);
}
function t1(l) {
  const i = /* @__PURE__ */ new Map(), s = (o) => i.set(o, (i.get(o) ?? 0) + 1);
  for (const o of l.edges)
    s(o.source), s(o.target);
  return i;
}
function pp(l, i, s) {
  const o = (i - 1) / 2, r = o <= 0 ? 1 : 1 - Math.abs(l.at - o) / o, f = s <= 0 ? 0 : l.edges / s;
  return r + f;
}
function n1(l, i, s) {
  const o = l.reduce((h, m) => Math.max(h, m.edges), 0), r = [...l].sort((h, m) => {
    const g = pp(m, s, o) - pp(h, s, o);
    return g !== 0 ? g : h.at - m.at;
  }), f = [];
  for (const h of r) {
    if (f.length >= i) break;
    f.some((m) => Math.abs(m.at - h.at) <= 1) || f.push(h);
  }
  return f.sort((h, m) => h.at - m.at).map((h) => h.ref);
}
function a1(l) {
  return l === void 0 || !Number.isFinite(l) ? 2 : Math.min(4, Math.max(2, Math.round(l)));
}
function l1(l, i, s, o) {
  const r = new Map(l.nodes.map((y) => [y.id, y])), f = s.map((y) => {
    const _ = i.byRef[y], E = typeof _ == "string" ? r.get(_) : void 0;
    if (E === void 0)
      throw new Error(
        `hole '${y}' names no node in this graph; the refs it has are: ${Object.keys(i.byRef).join(", ") || "(none)"}`
      );
    return { ref: y, node: E };
  }), h = new Set(f.map((y) => y.node.id)), m = [];
  for (const { ref: y, node: _ } of f)
    m.push({
      ref: y,
      nodeId: _.id,
      nodeType: _.type,
      params: Zc(_.data.params),
      position: { ..._.position },
      edges: i1(l, _.id),
      rationale: u1(o, y)
    });
  return { starterGraph: {
    // Everything else about the document travels with it — the name, and in
    // particular `subgraphs`, where the block definitions live. A starter
    // graph that kept only nodes and edges would open with every block empty.
    ...l,
    nodes: Zc(l.nodes.filter((y) => !h.has(y.id))),
    edges: Zc(l.edges.filter((y) => !h.has(y.source) && !h.has(y.target)))
  }, removed: m };
}
function i1(l, i) {
  const s = [];
  for (const o of l.edges) {
    const r = o.source === i;
    !r && o.target !== i || s.push({
      source: o.source,
      sourceHandle: o.sourceHandle,
      target: o.target,
      targetHandle: o.targetHandle,
      outgoing: r
    });
  }
  return s;
}
function Zc(l) {
  return JSON.parse(JSON.stringify(l));
}
function u1(l, i) {
  if (!Object.prototype.hasOwnProperty.call(l, i)) return "";
  const s = l[i];
  return typeof s == "string" ? s : "";
}
const s1 = "codefyui.self-learning.lesson", c1 = 1;
function o1(l) {
  if (l.compiled.issues.length > 0)
    throw new Error(
      `assembleLesson: the decomposition did not pass its checks (${l.compiled.issues.length}): ` + l.compiled.issues.map((o) => o.message).join("; ")
    );
  const i = h1(l.draft.title, l.at), s = l.compiled.steps.map(
    (o, r) => r1(o, l.report[r], l.images.get(o.id))
  );
  return {
    format: s1,
    version: c1,
    id: i,
    locale: l.locale,
    title: l.draft.title,
    problem: l.problem,
    problemRestated: l.draft.problemRestated,
    audience: l.draft.audience,
    estimatedMinutes: l.draft.estimatedMinutes,
    prerequisites: l.draft.prerequisites,
    goals: l.draft.goals,
    glossary: f1(l.draft),
    steps: s,
    finalGraph: l.graph,
    exercise: d1(l),
    provenance: {
      createdAt: l.at.toISOString(),
      pluginVersion: Dy,
      codefyuiApiVersion: 4,
      llm: {
        provider: l.provenance.provider,
        model: l.provenance.model,
        ...l.provenance.reasoningEffort ? { reasoningEffort: l.provenance.reasoningEffort } : {}
      },
      build: {
        toolRounds: l.provenance.toolRounds,
        validateCalls: l.provenance.validateCalls,
        runCalls: l.provenance.runCalls,
        repairs: l.provenance.repairs
      },
      // A lesson only replays faithfully against a compatible catalog, so
      // recording its shape is what lets a future failure be explained rather
      // than merely observed.
      catalog: { nodeCount: l.graph.nodes.length, hash: p1(l.graph) }
    }
  };
}
function r1(l, i, s) {
  const o = { ...l };
  return i && (o.verification = i), s && (o.screenshot = {
    asset: `images/step-${String(l.index).padStart(2, "0")}.png`,
    width: s.width,
    height: s.height,
    // The alt text is what a reader gets when the picture is missing, so it
    // has to say what the picture was of rather than "step 3".
    alt: `${l.title} — ${l.expected.canvas || l.summary}`,
    highlight: l.introduces
  }), o;
}
function f1(l) {
  const i = /* @__PURE__ */ new Set(), s = [];
  for (const o of l.steps)
    for (const r of o.terms ?? [])
      i.has(r.zh) || (i.add(r.zh), s.push({ ...r, firstUsedIn: o.id }));
  return s;
}
function d1(l) {
  const { refs: i, order: s } = l.compiled, o = l.draft.exercise.removeRefs, r = o.length > 0 ? o : e1(l.graph, i, s.order), { starterGraph: f, removed: h } = l1(
    l.graph,
    i,
    r,
    l.draft.exercise.rationales ?? {}
  );
  return {
    starterGraph: f,
    // Duplicated rather than referenced, so the answer file still stands alone
    // when it is handed out separately from the lesson.
    answerGraph: l.graph,
    removed: h,
    brief: l.draft.exercise.brief,
    hints: l.draft.exercise.hints,
    placeholders: "none"
  };
}
function h1(l, i) {
  const s = l.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, ""), o = `${i.getUTCFullYear()}${String(i.getUTCMonth() + 1).padStart(2, "0")}${String(i.getUTCDate()).padStart(2, "0")}`;
  return s ? `${s}-${o}` : `lesson-${o}`;
}
function p1(l) {
  const i = [...new Set(l.nodes.map((o) => o.type))].sort().join(",");
  let s = 0;
  for (let o = 0; o < i.length; o += 1)
    s = Math.imul(s, 31) + i.charCodeAt(o) | 0;
  return (s >>> 0).toString(16).padStart(8, "0");
}
function m1(l, i) {
  const s = new Set(i);
  return l.filter((o) => s.has(o.source) || s.has(o.target)).map((o) => o.id);
}
function g1(l, i, s) {
  const o = /* @__PURE__ */ new Set();
  for (let r = 0; r <= s && r < i.length; r += 1)
    for (const f of i[r]) o.add(f);
  return l.filter((r) => !o.has(r));
}
class y1 extends Error {
  constructor(s) {
    super(
      `The replay never created ${s.join(", ")}, so ${s.length === 1 ? "it" : "they"} would appear in every screenshot including the first. Refusing to photograph a lesson that would silently show the finished graph on step one.`
    );
    Wn(this, "refs");
    this.name = "UnboundRefError", this.refs = s;
  }
}
async function v1(l, i) {
  const { capture: s, graph: o, bindings: r, onProgress: f, signal: h } = i, m = l.flatMap((E) => E.introduces).filter((E) => !r.has(E));
  if (m.length > 0) throw new y1([...new Set(m)]);
  const g = o.nodes.map((E) => E.id), y = l.map((E) => E.introduces.map((A) => r.get(A))), _ = /* @__PURE__ */ new Map();
  await s.prepare(g.length);
  try {
    for (const [E, A] of l.entries()) {
      if (h != null && h.aborted) break;
      const U = g1(g, y, E);
      _.set(A.id, await s.capture({
        nodes: U,
        edges: m1(o.edges, U)
      })), f == null || f(A.id, E);
    }
  } finally {
    s.release();
  }
  return _;
}
function b1(l, i) {
  if (!l || l.length === 0) return [];
  const s = [];
  for (const o of l) {
    const r = i[o.name];
    if (r === void 0) {
      s.push(
        `${o.name}: the run recorded no such metric` + (o.note ? ` (${o.note})` : "")
      );
      continue;
    }
    const f = o.min !== void 0 && r < o.min, h = o.max !== void 0 && r > o.max;
    if (!f && !h) continue;
    const m = f ? `at least ${o.min}` : `at most ${o.max}`;
    s.push(
      `${o.name}: expected ${m}, got ${r}` + (o.note ? ` (${o.note})` : "")
    );
  }
  return s;
}
const S1 = (l) => new Promise((i) => setTimeout(i, l));
async function E1(l, i) {
  var E;
  const { graph: s, validate: o, onProgress: r, signal: f, paceMs: h, pace: m = S1, run: g } = i, y = [], _ = i.bindings ?? /* @__PURE__ */ new Map();
  r == null || r({ phase: "clearing" }), s.apply([{ op: "clear_graph" }]);
  for (const A of l) {
    if (f != null && f.aborted) break;
    r == null || r({ phase: "applying", stepId: A.id, stepIndex: A.index });
    const U = Ep(A.ops, _), x = s.apply(U);
    Tp(U, x, _);
    const j = x.results.filter((k) => !k.ok).map((k) => ({ index: k.index, op: U[k.index], error: k.error ?? "refused" })), R = {
      attemptedAt: (/* @__PURE__ */ new Date()).toISOString(),
      applied: { ok: x.results.length - j.length, failed: j },
      outcome: "ok"
    };
    if (j.length > 0) {
      R.outcome = "hard-fail", y.push(R), r == null || r({ phase: "done", stepId: A.id, stepIndex: A.index });
      break;
    }
    if (A.checkpoint.kind !== "skip") {
      r == null || r({ phase: "checking", stepId: A.id, stepIndex: A.index });
      const k = await o.validate(s.snapshot());
      if (R.validate = k, !k.valid && A.checkpoint.kind !== "may-fail") {
        R.outcome = "hard-fail", y.push(R), r == null || r({ phase: "done", stepId: A.id, stepIndex: A.index });
        break;
      }
      if (A.checkpoint.kind === "run" && g) {
        r == null || r({ phase: "running", stepId: A.id, stepIndex: A.index });
        const ee = await g.run(s.snapshot(), A.checkpoint.options, {
          timeoutMs: A.checkpoint.timeoutMs,
          ...f ? { signal: f } : {}
        }), ie = b1((E = A.expected) == null ? void 0 : E.metrics, ee.finalMetrics);
        if (R.run = {
          runId: ee.runId,
          status: ee.status,
          durationMs: ee.durationMs,
          finalMetrics: ee.finalMetrics,
          unmet: ie
        }, ee.status !== "succeeded") {
          R.outcome = "hard-fail", y.push(R), r == null || r({ phase: "done", stepId: A.id, stepIndex: A.index });
          break;
        }
        ie.length > 0 && (R.outcome = "soft-fail");
      }
    }
    y.push(R), r == null || r({ phase: "done", stepId: A.id, stepIndex: A.index });
    const G = A === l[l.length - 1];
    h && h > 0 && !G && !(f != null && f.aborted) && await m(h);
  }
  return y;
}
const T1 = 900, _1 = 8;
async function A1(l, i, s, o) {
  const { onNote: r, onStepState: f, say: h } = o, m = i.graph, g = lo({ graph: s.graph, draft: s.draft });
  if (g.issues.length > 0)
    return l.ui.toast(h.compileFailed(g.issues[0].message), "error"), { compiled: g, stoppedBecause: "checks" };
  if (!m.location().atTopLevel)
    return l.ui.toast(h.blocked, "warning"), { compiled: g, stoppedBecause: "block-open" };
  const y = m.snapshot();
  if (!s.alreadyPrepared && (y.nodes.length > 0 || y.edges.length > 0)) {
    const R = await zp(l, y, /* @__PURE__ */ new Date());
    if (!R.ok)
      return l.ui.toast(h.backupFailed(R.error), "error"), { compiled: g, stoppedBecause: "backup" };
    l.ui.toast(h.backedUp(R.name), "info");
  }
  const _ = g.steps.map((R) => ({
    id: R.id,
    index: R.index,
    ops: R.ops,
    checkpoint: R.checkpoint,
    expected: R.expected
  })), E = /* @__PURE__ */ new Map(), A = await E1(_, {
    graph: m,
    validate: i.validate,
    run: i.run,
    bindings: E,
    paceMs: T1,
    onProgress: (R) => {
      R.phase === "clearing" || !R.stepId || f(
        R.stepId,
        R.phase === "done" ? "ok" : R.phase === "running" ? "running" : R.phase === "checking" ? "checking" : "applying"
      );
    }
  });
  A.forEach((R, G) => {
    R.outcome === "hard-fail" && f(g.steps[G].id, "failed");
  });
  const U = A.filter((R) => R.outcome !== "hard-fail").length;
  if (r(h.replayFinished(U, g.steps.length)), U < g.steps.length) return { compiled: g, stoppedBecause: "replay" };
  const x = m.snapshot(), j = await w1(l, i.capture, g, x, E, o);
  if (!j) return { compiled: g, stoppedBecause: "screenshots" };
  r(h.exportBuilding);
  try {
    const R = /* @__PURE__ */ new Date(), G = o1({
      problem: s.problem,
      locale: s.locale,
      // The graph the lesson was COMPILED from, not the one on the canvas.
      // The two are the same graph - the replay just rebuilt it - but only
      // this one shares its node ids with `compiled.refs`, and the exercise is
      // cut by ref: against the canvas's freshly minted ids, every hole
      // resolves to a node that is not there and the packaging throws.
      graph: s.graph,
      draft: s.draft,
      compiled: g,
      report: A,
      images: new Map([...j].map(([de, re]) => [de, { width: re.width, height: re.height }])),
      provenance: {
        provider: s.provenance.provider,
        model: s.provenance.model,
        toolRounds: s.provenance.toolRounds,
        validateCalls: g.steps.length,
        runCalls: g.steps.filter((de) => de.checkpoint.kind === "run").length,
        repairs: s.provenance.repairs
      },
      at: R
    }), k = /* @__PURE__ */ new Map();
    for (const de of G.steps) {
      const re = j.get(de.id);
      de.screenshot && re && k.set(de.screenshot.asset, re.bytes);
    }
    const ee = JS(
      G,
      k,
      (de) => {
        const re = k.get(de);
        return re ? IS(re) : "";
      },
      R
    ), ie = k.size + _1;
    return r(h.exportReady(ie)), { compiled: g, lesson: G, archive: { ...ee, fileCount: ie } };
  } catch (R) {
    return l.ui.toast(h.exportFailed(kp(R)), "error"), { compiled: g, stoppedBecause: "package" };
  }
}
async function w1(l, i, s, o, r, { onNote: f, onShots: h, say: m }) {
  try {
    const g = await v1(
      s.steps.map((_) => ({ id: _.id, introduces: _.introduces })),
      {
        capture: i,
        graph: o,
        bindings: r,
        onProgress: (_, E) => f(m.shotTaking(E + 1, s.steps.length))
      }
    ), y = /* @__PURE__ */ new Map();
    for (const [_, E] of g) y.set(_, z1(E));
    return h(y), f(m.shotDone(y.size)), g;
  } catch (g) {
    return l.ui.toast(m.shotFailed(kp(g)), "error"), null;
  } finally {
    i.release();
  }
}
function z1(l) {
  return URL.createObjectURL(new Blob([l.bytes.slice().buffer], { type: "image/png" }));
}
function kp(l) {
  return l instanceof Error ? l.message : String(l);
}
function Zp(l, i) {
  const [s, o] = Ae.useState(!1), [r, f] = Ae.useState({}), [h, m] = Ae.useState(null), [g, y] = Ae.useState(/* @__PURE__ */ new Map()), [_, E] = Ae.useState(void 0);
  Ae.useEffect(
    () => () => {
      for (const U of g.values()) URL.revokeObjectURL(U);
    },
    [g]
  );
  async function A(U) {
    o(!0), f({}), m(null), E(void 0);
    try {
      const x = await A1(l, {
        // Built here, where there is an editor to build them from, and handed
        // down - so the module that decides when to back up and when to stop
        // can be tested without one.
        graph: uo(l),
        validate: wp(l),
        run: Ap(l),
        capture: Gb()
      }, U, {
        onNote: m,
        onStepState: (j, R) => (
          // A step that already failed stays failed: a later progress event
          // for the same step would otherwise paint over the reason it stopped.
          f((G) => ({ ...G, [j]: G[j] === "failed" ? "failed" : R }))
        ),
        onShots: y,
        say: {
          blocked: i("replay.blocked"),
          backupFailed: (j) => i("replay.backupFailed", { error: j }),
          backedUp: (j) => i("replay.backedUp", { name: j }),
          compileFailed: (j) => i("replay.compileFailed", { first: j }),
          replayFinished: (j, R) => i("replay.finished", { ok: j, total: R }),
          shotTaking: (j, R) => i("shot.taking", { n: j, total: R }),
          shotDone: (j) => i("shot.done", { n: j }),
          shotFailed: (j) => i("shot.failed", { error: j }),
          exportBuilding: i("export.building"),
          exportReady: (j) => i("export.ready", { n: j }),
          exportFailed: (j) => i("export.failed", { error: j })
        }
      });
      return x.archive && E(x.archive), x;
    } finally {
      o(!1);
    }
  }
  return { busy: s, states: r, note: h, shots: g, archive: _ ?? null, start: A, setNote: m };
}
function Kp({
  steps: l,
  states: i,
  shots: s,
  note: o,
  archive: r,
  t: f
}) {
  return /* @__PURE__ */ X.jsxs(X.Fragment, { children: [
    /* @__PURE__ */ X.jsx("ol", { className: "sl-steps", children: l.map((h) => /* @__PURE__ */ X.jsx(
      M1,
      {
        step: h,
        state: i[h.id] ?? "pending",
        shot: s.get(h.id),
        t: f
      },
      h.id
    )) }),
    o && /* @__PURE__ */ X.jsx("p", { className: "sl-note", "data-tone": "ok", children: o }),
    r && /* @__PURE__ */ X.jsx("button", { className: "sl-primary", onClick: () => WS(r.bytes, r.name), children: f("export.download") })
  ] });
}
function M1({ step: l, state: i, shot: s, t: o }) {
  const r = l.checkpoint.kind === "run" ? o("step.milestone") : l.checkpoint.kind === "may-fail" ? o("step.mayFail") : null, f = o(i === "running" ? "run.milestone" : `step.${i}`);
  return /* @__PURE__ */ X.jsxs("li", { className: "sl-step", "data-state": i, children: [
    /* @__PURE__ */ X.jsx("span", { className: "sl-step-index", children: l.index }),
    /* @__PURE__ */ X.jsxs("span", { className: "sl-step-title", children: [
      l.title,
      r && /* @__PURE__ */ X.jsx("em", { className: "sl-step-badge", children: r })
    ] }),
    /* @__PURE__ */ X.jsx("span", { className: "sl-step-state", children: s ? /* @__PURE__ */ X.jsx("a", { className: "sl-shot", href: s, target: "_blank", rel: "noreferrer", children: o("shot.open") }) : f })
  ] });
}
function x1({ api: l, t: i }) {
  const s = Zp(l, i), [o, r] = Ae.useState(""), [f, h] = Ae.useState("idle"), [m, g] = Ae.useState([]), y = Ae.useRef(null), _ = f !== "idle" || s.busy;
  Ae.useEffect(() => () => {
    var A;
    return (A = y.current) == null ? void 0 : A.abort();
  }, []);
  async function E() {
    if (!o.trim()) {
      l.ui.toast(i("compose.needsProblem"), "warning");
      return;
    }
    const A = new AbortController();
    y.current = A, g([]);
    try {
      const U = await z0(l);
      if (!U.ok) {
        l.ui.toast(
          U.reason === "block-open" ? i("replay.blocked") : i("replay.backupFailed", { error: U.error ?? "" }),
          U.reason === "block-open" ? "warning" : "error"
        );
        return;
      }
      U.backedUpAs && l.ui.toast(i("replay.backedUp", { name: U.backedUpAs }), "info");
      const x = xp(l), j = Jc(l), R = uo(l);
      h("building");
      const G = await sv(o, {
        llm: j,
        graph: R,
        validate: wp(l),
        run: Ap(l),
        provider: x.provider,
        model: x.model,
        ...x.apiKey ? { apiKey: x.apiKey } : {},
        ...x.baseUrl ? { baseUrl: x.baseUrl } : {},
        signal: A.signal,
        onProgress: (ee) => s.setNote(i("compose.building", { turn: ee.turn ?? 0, max: 25 }))
      });
      if (G.status !== "built") {
        l.ui.toast(i("compose.buildFailed", { reason: G.reason ?? G.status }), "error");
        return;
      }
      for (const ee of G.lint) l.ui.toast(ee.message, "warning");
      h("decomposing"), s.setNote(i("compose.decomposing"));
      const k = await Uv(
        G.graph,
        { problem: o, locale: "zh-TW" },
        {
          llm: j,
          provider: x.provider,
          model: x.model,
          ...x.apiKey ? { apiKey: x.apiKey } : {},
          ...x.baseUrl ? { baseUrl: x.baseUrl } : {},
          signal: A.signal
        }
      );
      if (k.issues.length > 0) {
        l.ui.toast(
          i("replay.compileFailed", { first: k.issues[0].message }),
          "error"
        );
        return;
      }
      g(O1(G.graph, k.draft)), h("idle"), await s.start({
        problem: o,
        locale: "zh-TW",
        graph: G.graph,
        draft: k.draft,
        provenance: {
          provider: x.provider,
          model: x.model,
          toolRounds: G.turns,
          repairs: k.attempts - 1
        },
        alreadyPrepared: !0
      });
    } catch (U) {
      U instanceof io ? l.ui.toast(i("replay.blocked"), "warning") : l.ui.toast(U instanceof Error ? U.message : String(U), "error");
    } finally {
      h("idle"), y.current = null;
    }
  }
  return /* @__PURE__ */ X.jsxs("section", { className: "sl-compose", children: [
    /* @__PURE__ */ X.jsxs("label", { className: "sl-field", children: [
      /* @__PURE__ */ X.jsx("span", { children: i("compose.problem") }),
      /* @__PURE__ */ X.jsx(
        "textarea",
        {
          value: o,
          onChange: (A) => r(A.target.value),
          placeholder: i("compose.placeholder"),
          rows: 3,
          disabled: _
        }
      )
    ] }),
    /* @__PURE__ */ X.jsx("button", { className: "sl-primary", onClick: E, disabled: _, children: i(f === "building" ? "replay.running" : f === "decomposing" ? "compose.decomposing" : "compose.generate") }),
    /* @__PURE__ */ X.jsx(
      Kp,
      {
        steps: m,
        states: s.states,
        shots: s.shots,
        note: s.note,
        archive: s.archive,
        t: i
      }
    )
  ] });
}
function O1(l, i) {
  return lo({ graph: l, draft: i }).steps;
}
const R1 = "Train a CNN on MNIST", U1 = "Load MNIST, batch it, define a small CNN, and train it for a capped number of steps while plotting the loss.", C1 = [{ id: "start", type: "Start", position: { x: -280, y: 200 }, data: { params: {} } }, { id: "dataset", type: "Dataset", position: { x: -40, y: 200 }, data: { params: { name: "MNIST", split: "train", data_dir: "./data" } } }, { id: "dataloader", type: "DataLoader", position: { x: 220, y: 200 }, data: { params: { batch_size: 64, shuffle: !0, num_workers: 0 } } }, { id: "model", type: "SequentialModel", position: { x: 480, y: 20 }, data: { params: { layers: '{"version":2,"nodes":[{"id":"in","type":"Input","ports":[{"id":"p_x","name":"x"}]},{"id":"c1","type":"Conv2d","params":{"in_channels":1,"out_channels":32,"kernel_size":3,"padding":1}},{"id":"r1","type":"ReLU"},{"id":"p1","type":"MaxPool2d","params":{"kernel_size":2,"stride":2}},{"id":"c2","type":"Conv2d","params":{"in_channels":32,"out_channels":64,"kernel_size":3,"padding":1}},{"id":"r2","type":"ReLU"},{"id":"p2","type":"MaxPool2d","params":{"kernel_size":2,"stride":2}},{"id":"f","type":"Flatten"},{"id":"l1","type":"Linear","params":{"in_features":3136,"out_features":128}},{"id":"r3","type":"ReLU"},{"id":"l2","type":"Linear","params":{"in_features":128,"out_features":10}},{"id":"out","type":"Output","ports":[{"id":"p_y","name":"y"}]}],"edges":[{"id":"e1","source":"in","sourceHandle":"p_x","target":"c1"},{"id":"e2","source":"c1","target":"r1"},{"id":"e3","source":"r1","target":"p1"},{"id":"e4","source":"p1","target":"c2"},{"id":"e5","source":"c2","target":"r2"},{"id":"e6","source":"r2","target":"p2"},{"id":"e7","source":"p2","target":"f"},{"id":"e8","source":"f","target":"l1"},{"id":"e9","source":"l1","target":"r3"},{"id":"e10","source":"r3","target":"l2"},{"id":"e11","source":"l2","target":"out","targetHandle":"p_y"}]}' } } }, { id: "loss", type: "Loss", position: { x: 480, y: 380 }, data: { params: { type: "CrossEntropyLoss" } } }, { id: "optimizer", type: "Optimizer", position: { x: 740, y: 20 }, data: { params: { type: "Adam", lr: 1e-3 } } }, { id: "train_loop", type: "TrainingLoop", position: { x: 1e3, y: 200 }, data: { params: { epochs: 1, device: "cpu", max_steps: 50 } } }, { id: "viz", type: "Visualize", position: { x: 1260, y: 200 }, data: { params: { title: "Training loss", plot_type: "line" } } }], D1 = [{ id: "e_trigger", source: "start", sourceHandle: "trigger", target: "dataset", targetHandle: "__trigger", type: "trigger" }, { id: "e_ds", source: "dataset", sourceHandle: "dataset", target: "dataloader", targetHandle: "dataset" }, { id: "e_dl", source: "dataloader", sourceHandle: "dataloader", target: "train_loop", targetHandle: "dataloader" }, { id: "e_model", source: "model", sourceHandle: "model", target: "train_loop", targetHandle: "model" }, { id: "e_optmodel", source: "model", sourceHandle: "model", target: "optimizer", targetHandle: "model" }, { id: "e_loss", source: "loss", sourceHandle: "loss_fn", target: "train_loop", targetHandle: "loss_fn" }, { id: "e_opt", source: "optimizer", sourceHandle: "optimizer", target: "train_loop", targetHandle: "optimizer" }, { id: "e_losses", source: "train_loop", sourceHandle: "losses", target: "viz", targetHandle: "data" }], N1 = [], $1 = [], H1 = [], j1 = {
  name: R1,
  description: U1,
  nodes: C1,
  edges: D1,
  presets: N1,
  segmentGroups: $1,
  subgraphs: H1
}, L1 = ["A hand-written stand-in for what the decompose phase will later ask an LLM for.", "It exists so that everything downstream of the model - deriving the step", "operations, replaying them, verifying milestones, screenshotting, and emitting", "the lesson - can be built and tested before any LLM is wired up. When the model", "finally arrives, the model is the only new variable.", "", "Refs are the type-derived names planRefs() assigns to mnist-cnn.graph.json.", "The groups follow the canonical order (start, dataset, dataloader, model, loss,", "optimizer, train_loop, viz), so this fixture is expected to PASS every", "mechanical check - which is what makes it useful as the green baseline."], q1 = "用 MNIST 訓練一個小型卷積網路", B1 = "載入 MNIST 手寫數字資料集，分批送進一個小型卷積網路（convolutional neural network，CNN），用交叉熵損失（cross entropy loss）與 Adam 最佳化器訓練它，並把訓練過程中的損失畫出來。", G1 = "修過一學期 Python、第一次接觸深度學習的大學部學生", Y1 = 35, X1 = ["知道什麼是陣列與迴圈", "看得懂「訓練資料」與「測試資料」的差別"], V1 = [{ id: "goal-pipeline", text: "說得出一個訓練流程由哪幾塊組成，以及它們的先後順序", steps: ["step-01-data", "step-02-batching", "step-05-training"] }, { id: "goal-objective", text: "分得清「模型」「損失函數」「最佳化器」各自負責什麼", steps: ["step-03-model", "step-04-objective"] }, { id: "goal-evidence", text: "會用損失曲線判斷模型到底有沒有在學", steps: ["step-06-visualise"] }], Q1 = [{ id: "step-01-data", title: "先有資料：放上起點與資料集", summary: "Start 決定流程從哪裡開始，Dataset 負責把 MNIST 拿進來。", body: "每一張 CodefyUI 的圖都要有一個 Start 節點，它是流程的起點（entry point）——沒有它，按下執行時系統不知道該從哪一格開始算。\n\n接著放 Dataset，把 `name` 設成 MNIST、`split` 設成 train。MNIST 是六萬張 28×28 的手寫數字灰階圖，每一張都附一個 0 到 9 的正確答案；`split` 選 train 表示我們現在只拿訓練用的那一份，把測試用的那一份留著，等模型訓練完再拿出來考它。\n\n把 Start 的觸發輸出接到 Dataset。這條線跟其他線不一樣：它不搬資料，只表示「先做這一格」。", refs: ["start", "dataset"], checkpoint: "validate", expectedCanvas: "畫布上有兩格：Start 和 Dataset，中間一條觸發線。", terms: [{ zh: "起點", en: "entry point", gloss: "圖開始執行的第一個節點。" }, { zh: "資料集", en: "dataset", gloss: "一批帶著正確答案的資料，用來訓練或評估模型。" }] }, { id: "step-02-batching", title: "分批：加上 DataLoader", summary: "一次餵六萬張會爆記憶體，所以把資料切成小批。", body: `DataLoader 把資料集切成一小批一小批（batch）送出去。這裡把 \`batch_size\` 設成 64，意思是每次拿 64 張圖一起算。

為什麼不一次全部丟進去？兩個理由。一是記憶體裝不下；二是每算完一批就更新一次模型，模型在一輪之內就能被修正很多次，學得比較快。

\`shuffle\` 打開，讓每一輪的順序都不一樣——如果每次都照同樣順序看資料，模型有機會把順序本身背起來，那不是我們要的。

把 Dataset 的輸出接到 DataLoader 的輸入。`, refs: ["dataloader"], checkpoint: "validate", expectedCanvas: "Dataset 後面多了一格 DataLoader，兩者之間一條資料線。", terms: [{ zh: "批次", en: "batch", gloss: "一次一起送進模型計算的一小群樣本。" }] }, { id: "step-03-model", title: "模型：一個小型卷積網路", summary: "SequentialModel 裡面已經疊好一組卷積層，先看懂它的形狀。", body: `放上 SequentialModel。它的內容是一疊按順序執行的層（layer）：兩組「卷積（convolution）→ ReLU → 最大池化（max pooling）」，接著攤平成一維，再走兩層全連接層（fully connected layer），最後輸出 10 個數字。

這 10 個數字對應 0 到 9 十個答案，哪一個最大就代表模型認為答案是哪個。

卷積層負責找出圖上的局部花樣——邊緣、轉角、筆畫的方向；池化層把圖縮小，讓後面的層看到更大的範圍。這一步先不用動任何參數，之後的練習題會請你自己補。`, refs: ["sequentialmodel"], checkpoint: "validate", expectedCanvas: "畫布上多了一格 SequentialModel，還沒有接線。", terms: [{ zh: "層", en: "layer", gloss: "神經網路裡的一段運算，輸入一組數字、輸出另一組。" }, { zh: "卷積", en: "convolution", gloss: "用一個小視窗滑過整張圖，找出局部花樣的運算。" }, { zh: "池化", en: "pooling", gloss: "把一小塊區域壓成一個值，讓圖變小、視野變大。" }] }, { id: "step-04-objective", title: "目標與方法：損失函數與最佳化器", summary: "Loss 說「錯多少」，Optimizer 說「那要怎麼改」。", body: `訓練需要兩樣東西，很容易搞混，所以分開講。

Loss（損失函數，loss function）是計分板：模型猜完之後，它算出這次猜得有多離譜，得到一個數字。分類問題用交叉熵損失（cross entropy loss），它會特別懲罰「很有自信但猜錯」的情況。

Optimizer（最佳化器，optimizer）是修改的人：拿到「錯多少」之後，決定每個參數該往哪個方向、動多少。這裡用 Adam，\`lr\`（學習率，learning rate）0.001 是每一步要走多大。太大會衝過頭，太小會走很久。

Optimizer 需要知道它在改哪個模型，所以把 SequentialModel 的輸出也接一條到 Optimizer。`, refs: ["loss", "optimizer"], checkpoint: "validate", expectedCanvas: "多了 Loss 和 Optimizer 兩格，SequentialModel 有一條線接到 Optimizer。", terms: [{ zh: "損失函數", en: "loss function", gloss: "把「猜得多離譜」變成一個數字的算法。" }, { zh: "最佳化器", en: "optimizer", gloss: "根據損失決定每個參數該怎麼調整的算法。" }, { zh: "學習率", en: "learning rate", gloss: "每一次調整參數時要走多大一步。" }] }, { id: "step-05-training", title: "接起來：訓練迴圈", summary: "TrainingLoop 把資料、模型、損失、最佳化器四條線收在一起，這一步按執行就會真的開始訓練。", body: "TrainingLoop 是把前面所有東西接起來的地方。它有四個必接的輸入：`dataloader`（資料從哪來）、`model`（要訓練誰）、`loss_fn`（怎麼算錯）、`optimizer`（怎麼改）。四條都接上，訓練才成立——少一條，執行時會直接告訴你哪一個沒接。\n\n`epochs` 設 1，表示把訓練資料完整看過一遍；`max_steps` 設 50，表示這堂課只跑 50 批就停，免得等太久。真正要訓練出好模型時會把這個上限拿掉。\n\n現在按執行。你會看到損失從一開始的兩點多掉下來——那就是模型正在學。", refs: ["trainingloop"], checkpoint: "run", expectedCanvas: "TrainingLoop 的四個輸入都接上了，執行後節點邊框轉為完成狀態。", expectedMetrics: [{ name: "train_loss", max: 2, note: "隨機猜十個類別的損失大約是 ln(10) ≈ 2.30；50 批之後應該明顯低於這個數字。" }], terms: [{ zh: "訓練輪", en: "epoch", gloss: "把訓練資料完整看過一遍。" }] }, { id: "step-06-visualise", title: "看見它在學：把損失畫出來", summary: "數字掉下來不夠有說服力，畫成曲線才看得出趨勢。", body: "TrainingLoop 除了輸出訓練好的模型，還會輸出每一步的損失。把 `losses` 接到 Visualize，`plot_type` 選 line，就會得到一條損失曲線。\n\n這條曲線是判斷訓練有沒有出問題最快的方法。往下掉代表在學；平的代表學不動（可能學習率太小，或是接線接錯）；上上下下劇烈跳動通常代表學習率太大。\n\n再按一次執行，這次你會同時得到訓練結果跟那張圖。", refs: ["visualize"], checkpoint: "run", expectedCanvas: "TrainingLoop 的 losses 輸出接到 Visualize，執行後可以在結果面板看到損失曲線。", expectedMetrics: [{ name: "train_loss", max: 2 }], terms: [{ zh: "損失曲線", en: "loss curve", gloss: "把每一步的損失照時間畫出來的折線圖。" }] }], k1 = { removeRefs: ["dataloader", "optimizer"], brief: "這張起始圖故意少了兩格。畫布上其他節點都已經擺好、線也接了一部分，但資料集後面少了「分批」那一格，模型跟訓練迴圈之間少了「決定怎麼修改參數」那一格。把它們補回去、接上線，讓整張圖能跑起來。", hints: ["資料集一次給出全部六萬張，訓練迴圈要的是一批一批。中間少了誰？", "訓練迴圈的 optimizer 輸入是空的。那一格還需要知道它要改的是哪個模型，所以它自己也有一個輸入要接。"], rationales: { dataloader: "把 DataLoader 拿掉，學生才會發現「資料集」跟「一批資料」不是同一件事——這是初學者最常混在一起的兩個概念。", optimizer: "Optimizer 有一個容易被忽略的輸入：它必須連到模型本身。少了這一條，學生會以為最佳化器只跟損失有關。" } }, Z1 = {
  _comment: L1,
  title: q1,
  problemRestated: B1,
  audience: G1,
  estimatedMinutes: Y1,
  prerequisites: X1,
  goals: V1,
  steps: Q1,
  exercise: k1
}, mp = j1, Kc = Z1;
function K1({ api: l, t: i }) {
  const s = Zp(l, i), o = Ae.useMemo(
    () => lo({ graph: mp, draft: Kc }),
    []
  );
  async function r() {
    try {
      await s.start({
        problem: Kc.problemRestated,
        locale: "zh-TW",
        graph: mp,
        draft: Kc,
        provenance: { provider: "fixture", model: "hand-written", toolRounds: 0, repairs: 0 }
      });
    } catch (f) {
      f instanceof io ? l.ui.toast(i("replay.blocked"), "warning") : l.ui.toast(f instanceof Error ? f.message : String(f), "error");
    }
  }
  return /* @__PURE__ */ X.jsxs("section", { className: "sl-replay", children: [
    /* @__PURE__ */ X.jsx("button", { className: "sl-secondary", onClick: r, disabled: s.busy, children: s.busy ? i("replay.running") : i("replay.run") }),
    /* @__PURE__ */ X.jsx("p", { className: "sl-subtitle", children: i("replay.subtitle") }),
    /* @__PURE__ */ X.jsx(
      Kp,
      {
        steps: o.steps,
        states: s.states,
        shots: s.shots,
        note: s.note,
        archive: s.archive,
        t: i
      }
    )
  ] });
}
const gp = [
  { id: "openai-codex", needsKey: !1 },
  { id: "openai", needsKey: !0 },
  { id: "anthropic", needsKey: !0 },
  { id: "openrouter", needsKey: !0 },
  { id: "custom", needsKey: !0 }
];
function J1({ api: l, t: i }) {
  var U;
  const [s, o] = Ae.useState(() => xp(l)), [r, f] = Ae.useState([]), [h, m] = Ae.useState(null), [g, y] = Ae.useState(!1), _ = ((U = gp.find((x) => x.id === s.provider)) == null ? void 0 : U.needsKey) ?? !0;
  Ae.useEffect(() => {
    if (s.provider !== "openai-codex") return;
    let x = !1;
    return Jc(l).codexStatus().then((j) => {
      x || m(j);
    }), () => {
      x = !0;
    };
  }, [l, s.provider]);
  function E(x) {
    const j = { ...s, ...x };
    o(j), M0(l, j);
  }
  async function A() {
    y(!0);
    try {
      const x = await Jc(l).listModels(
        s.provider,
        s.apiKey || void 0,
        s.baseUrl || void 0
      );
      f(x), x.length > 0 && !x.includes(s.model) && E({ model: x[0] });
    } catch (x) {
      l.ui.toast(
        i("settings.modelsFailed", { error: x instanceof Error ? x.message : String(x) }),
        "error"
      );
    } finally {
      y(!1);
    }
  }
  return /* @__PURE__ */ X.jsxs("section", { className: "sl-settings", children: [
    /* @__PURE__ */ X.jsxs("label", { className: "sl-field", children: [
      /* @__PURE__ */ X.jsx("span", { children: i("settings.provider") }),
      /* @__PURE__ */ X.jsx(
        "select",
        {
          value: s.provider,
          onChange: (x) => E({ provider: x.target.value }),
          children: gp.map((x) => /* @__PURE__ */ X.jsx("option", { value: x.id, children: x.id }, x.id))
        }
      )
    ] }),
    s.provider === "openai-codex" && h && /* @__PURE__ */ X.jsx("p", { className: "sl-note", "data-tone": h.signedIn ? "ok" : "warn", children: h.signedIn ? i("settings.codexSignedIn", { account: h.account ?? "" }) : i("settings.codexSignedOut") }),
    s.provider === "custom" && /* @__PURE__ */ X.jsxs("label", { className: "sl-field", children: [
      /* @__PURE__ */ X.jsx("span", { children: i("settings.baseUrl") }),
      /* @__PURE__ */ X.jsx(
        "input",
        {
          type: "url",
          value: s.baseUrl ?? "",
          onChange: (x) => E({ baseUrl: x.target.value }),
          placeholder: "https://..."
        }
      )
    ] }),
    _ && /* @__PURE__ */ X.jsxs("label", { className: "sl-field", children: [
      /* @__PURE__ */ X.jsx("span", { children: i("settings.apiKey") }),
      /* @__PURE__ */ X.jsx(
        "input",
        {
          type: "password",
          value: s.apiKey,
          onChange: (x) => E({ apiKey: x.target.value }),
          autoComplete: "off"
        }
      ),
      /* @__PURE__ */ X.jsx("small", { className: "sl-warn", children: i("settings.keyPlaintext") })
    ] }),
    /* @__PURE__ */ X.jsxs("label", { className: "sl-field", children: [
      /* @__PURE__ */ X.jsx("span", { children: i("settings.model") }),
      r.length > 0 ? /* @__PURE__ */ X.jsx("select", { value: s.model, onChange: (x) => E({ model: x.target.value }), children: r.map((x) => /* @__PURE__ */ X.jsx("option", { value: x, children: x }, x)) }) : /* @__PURE__ */ X.jsx(
        "input",
        {
          type: "text",
          value: s.model,
          onChange: (x) => E({ model: x.target.value })
        }
      )
    ] }),
    /* @__PURE__ */ X.jsx("button", { className: "sl-secondary", onClick: A, disabled: g, children: i(g ? "settings.loadingModels" : "settings.loadModels") })
  ] });
}
function F1({ api: l, onClose: i }) {
  const s = Ae.useMemo(() => no(to()), []), [o, r] = Ae.useState(0);
  Ae.useEffect(() => l.graph.onGraphChanged(() => r((E) => E + 1)), [l]);
  const f = Ae.useMemo(() => l.graph.getGraph(), [l, o]), h = Ae.useMemo(() => l.graph.getView(), [l, o]), m = Ae.useMemo(() => l.graph.getNodeDefinitions().length, [l, o]), g = f.nodes.length, y = f.edges.length, _ = g === 0 && y === 0;
  return /* @__PURE__ */ X.jsxs("div", { className: "sl-root", children: [
    /* @__PURE__ */ X.jsxs("div", { className: "sl-header", children: [
      /* @__PURE__ */ X.jsxs("div", { children: [
        /* @__PURE__ */ X.jsx("h2", { className: "sl-title", children: s("panel.title") }),
        /* @__PURE__ */ X.jsx("p", { className: "sl-subtitle", children: s("panel.subtitle") })
      ] }),
      /* @__PURE__ */ X.jsx("button", { className: "sl-close", onClick: i, "aria-label": "close", title: "close", children: "✕" })
    ] }),
    /* @__PURE__ */ X.jsxs("dl", { className: "sl-facts", children: [
      /* @__PURE__ */ X.jsx("dt", { children: s("status.apiVersion") }),
      /* @__PURE__ */ X.jsx("dd", { children: l.apiVersion }),
      /* @__PURE__ */ X.jsx("dt", { children: s("status.nodeTypes") }),
      /* @__PURE__ */ X.jsx("dd", { children: m }),
      /* @__PURE__ */ X.jsx("dt", { children: s("status.graph") }),
      /* @__PURE__ */ X.jsx("dd", { children: s("status.graphCount", { nodes: g, edges: y }) }),
      /* @__PURE__ */ X.jsx("dt", { children: s("status.location") }),
      /* @__PURE__ */ X.jsx("dd", { children: h.atTopLevel ? s("status.atTopLevel") : s("status.insideBlock", { path: h.path.map((E) => E.name).join(" > ") }) })
    ] }),
    /* @__PURE__ */ X.jsx("p", { className: "sl-note", "data-tone": _ ? "ok" : "warn", children: s(_ ? "canvas.empty" : "canvas.busyWarning") }),
    /* @__PURE__ */ X.jsx(x1, { api: l, t: s }),
    /* @__PURE__ */ X.jsxs("details", { className: "sl-disclosure", children: [
      /* @__PURE__ */ X.jsx("summary", { children: s("compose.settings") }),
      /* @__PURE__ */ X.jsx(J1, { api: l, t: s })
    ] }),
    /* @__PURE__ */ X.jsxs("details", { className: "sl-disclosure", children: [
      /* @__PURE__ */ X.jsx("summary", { children: s("compose.demo") }),
      /* @__PURE__ */ X.jsx(K1, { api: l, t: s })
    ] })
  ] });
}
function W1({ api: l, host: i }) {
  const [s, o] = Ae.useState(!0);
  return Ae.useEffect(() => {
    i.style.display = s ? "" : "none";
  }, [i, s]), Ae.useEffect(() => l.ui.addToolbarButton({
    id: Cy,
    icon: "◈",
    tooltip: no(to())("toolbar.tooltip"),
    onClick: () => o((f) => !f)
  }), [l]), s ? /* @__PURE__ */ X.jsx(F1, { api: l, onClose: () => o(!1) }) : null;
}
const P1 = (l) => {
  const i = no(to());
  if (l.apiVersion < wh || typeof l.graph.getView != "function") {
    l.ui.toast(
      i("gate.tooOld", { required: wh, actual: l.apiVersion }),
      "error"
    );
    return;
  }
  const s = l.ui.addFloatingWidget({ id: "main" });
  s.setAttribute("aria-label", i("panel.title")), Uy.createRoot(s).render(
    /* @__PURE__ */ X.jsx(Ae.StrictMode, { children: /* @__PURE__ */ X.jsx(W1, { api: l, host: s }) })
  );
};
export {
  P1 as default
};
