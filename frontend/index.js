(function(){"use strict";try{if(typeof document<"u"){var e=document.createElement("style");e.appendChild(document.createTextNode('.sl-root{--sl-gap: 12px;display:flex;flex-direction:column;gap:var(--sl-gap);padding:14px;font-family:var(--font-sans, system-ui, sans-serif);font-size:13px;line-height:1.6;color:var(--text-primary, #e6e6e6);background:var(--surface-panel, #1e1e22);border:1px solid var(--border-base, #3a3a40);border-radius:10px;width:340px;max-height:70vh;overflow-y:auto;box-shadow:0 8px 28px #00000059}.sl-header{display:flex;align-items:baseline;justify-content:space-between;gap:8px}.sl-title{font-size:14px;font-weight:600;margin:0}.sl-subtitle{margin:0;font-size:12px;color:var(--text-secondary, #a0a0a8)}.sl-close{background:none;border:none;cursor:pointer;padding:2px 6px;color:var(--text-secondary, #a0a0a8);font-size:15px;line-height:1;border-radius:4px}.sl-close:hover{background:var(--surface-hover, #2a2a30);color:var(--text-primary, #e6e6e6)}.sl-facts{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;margin:0}.sl-facts dt{color:var(--text-secondary, #a0a0a8);white-space:nowrap}.sl-facts dd{margin:0;font-variant-numeric:tabular-nums}.sl-note{margin:0;padding:8px 10px;border-radius:6px;font-size:12px;border-left:3px solid var(--border-base, #3a3a40);background:var(--surface-sunken, #17171a)}.sl-note[data-tone=warn]{border-left-color:var(--status-warning, #d8a13a)}.sl-note[data-tone=ok]{border-left-color:var(--status-success, #4a9d5f)}.sl-replay{display:flex;flex-direction:column;gap:8px}.sl-primary{padding:7px 12px;border-radius:6px;cursor:pointer;font-size:13px;font-weight:600;font-family:inherit;color:var(--text-on-accent, #0d0d0f);background:var(--accent-primary, #4ea8de);border:1px solid var(--accent-primary, #4ea8de)}.sl-primary:hover:not(:disabled){filter:brightness(1.08)}.sl-primary:disabled{opacity:.55;cursor:progress}.sl-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}.sl-step{display:grid;grid-template-columns:20px 1fr auto;align-items:baseline;gap:8px;padding:5px 8px;border-radius:5px;font-size:12px;background:var(--surface-sunken, #17171a);border-left:3px solid transparent}.sl-step[data-state=applying],.sl-step[data-state=checking]{border-left-color:var(--accent-primary, #4ea8de)}.sl-step[data-state=ok]{border-left-color:var(--status-success, #4a9d5f)}.sl-step[data-state=failed]{border-left-color:var(--status-error, #d05353)}.sl-step-index{color:var(--text-secondary, #a0a0a8);font-variant-numeric:tabular-nums}.sl-step-title{min-width:0}.sl-step-badge{margin-left:6px;padding:1px 5px;border-radius:3px;font-style:normal;font-size:10.5px;color:var(--text-secondary, #a0a0a8);border:1px solid var(--border-base, #3a3a40)}.sl-step-state{color:var(--text-secondary, #a0a0a8);white-space:nowrap}.sl-step[data-state=ok] .sl-step-state{color:var(--status-success, #4a9d5f)}.sl-step[data-state=failed] .sl-step-state{color:var(--status-error, #d05353)}.sl-shot{color:var(--accent-primary, #4ea8de);text-decoration:none}.sl-shot:hover{text-decoration:underline}.sl-settings,.sl-compose{display:flex;flex-direction:column;gap:8px}.sl-field{display:flex;flex-direction:column;gap:3px;font-size:12px}.sl-field>span{color:var(--text-secondary, #a0a0a8)}.sl-field input,.sl-field select,.sl-compose textarea{font:inherit;font-size:12px;padding:5px 7px;border-radius:5px;color:var(--text-primary, #e6e6e6);background:var(--surface-sunken, #17171a);border:1px solid var(--border-base, #3a3a40)}.sl-field input:focus,.sl-field select:focus,.sl-compose textarea:focus{outline:2px solid var(--accent-primary, #4ea8de);outline-offset:-1px}.sl-compose textarea{resize:vertical;min-height:56px;line-height:1.6}.sl-warn{color:var(--status-warning, #d8a13a);font-size:11px;line-height:1.5}.sl-secondary{padding:5px 10px;border-radius:5px;cursor:pointer;font:inherit;font-size:12px;color:var(--text-primary, #e6e6e6);background:var(--surface-hover, #2a2a30);border:1px solid var(--border-base, #3a3a40)}.sl-secondary:hover:not(:disabled){border-color:var(--accent-primary, #4ea8de)}.sl-secondary:disabled{opacity:.55;cursor:progress}.sl-disclosure{border-top:1px solid var(--border-base, #3a3a40);padding-top:8px}.sl-disclosure>summary{cursor:pointer;font-size:12px;color:var(--text-secondary, #a0a0a8);list-style:none}.sl-disclosure>summary:before{content:"▸";margin-right:5px}.sl-disclosure[open]>summary:before{content:"▾"}.sl-disclosure>*:not(summary){margin-top:8px}')),document.head.appendChild(e)}}catch(a){console.error("vite-plugin-css-injected-by-js",a)}})();
var yy = Object.defineProperty;
var vy = (l, u, c) => u in l ? yy(l, u, { enumerable: !0, configurable: !0, writable: !0, value: c }) : l[u] = c;
var Wn = (l, u, c) => vy(l, typeof u != "symbol" ? u + "" : u, c);
function by(l) {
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
var ph;
function Sy() {
  if (ph) return $l;
  ph = 1;
  var l = Symbol.for("react.transitional.element"), u = Symbol.for("react.fragment");
  function c(o, r, f) {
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
  return $l.Fragment = u, $l.jsx = c, $l.jsxs = c, $l;
}
var mh;
function Ey() {
  return mh || (mh = 1, Rc.exports = Sy()), Rc.exports;
}
var X = Ey(), Uc = { exports: {} }, ae = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gh;
function Ty() {
  if (gh) return ae;
  gh = 1;
  var l = Symbol.for("react.transitional.element"), u = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), h = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), _ = Symbol.for("react.lazy"), E = Symbol.for("react.activity"), A = Symbol.iterator;
  function R(b) {
    return b === null || typeof b != "object" ? null : (b = A && b[A] || b["@@iterator"], typeof b == "function" ? b : null);
  }
  var O = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, N = Object.assign, H = {};
  function G(b, C, L) {
    this.props = b, this.context = C, this.refs = H, this.updater = L || O;
  }
  G.prototype.isReactComponent = {}, G.prototype.setState = function(b, C) {
    if (typeof b != "object" && typeof b != "function" && b != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, b, C, "setState");
  }, G.prototype.forceUpdate = function(b) {
    this.updater.enqueueForceUpdate(this, b, "forceUpdate");
  };
  function K() {
  }
  K.prototype = G.prototype;
  function ne(b, C, L) {
    this.props = b, this.context = C, this.refs = H, this.updater = L || O;
  }
  var ee = ne.prototype = new K();
  ee.constructor = ne, N(ee, G.prototype), ee.isPureReactComponent = !0;
  var he = Array.isArray;
  function Ae() {
  }
  var te = { H: null, A: null, T: null, S: null }, Ue = Object.prototype.hasOwnProperty;
  function Ge(b, C, L) {
    var q = L.ref;
    return {
      $$typeof: l,
      type: b,
      key: C,
      ref: q !== void 0 ? q : null,
      props: L
    };
  }
  function xe(b, C) {
    return Ge(b.type, C, b.props);
  }
  function Ve(b) {
    return typeof b == "object" && b !== null && b.$$typeof === l;
  }
  function me(b) {
    var C = { "=": "=0", ":": "=2" };
    return "$" + b.replace(/[=:]/g, function(L) {
      return C[L];
    });
  }
  var Ce = /\/+/g;
  function Ye(b, C) {
    return typeof b == "object" && b !== null && b.key != null ? me("" + b.key) : C.toString(36);
  }
  function He(b) {
    switch (b.status) {
      case "fulfilled":
        return b.value;
      case "rejected":
        throw b.reason;
      default:
        switch (typeof b.status == "string" ? b.then(Ae, Ae) : (b.status = "pending", b.then(
          function(C) {
            b.status === "pending" && (b.status = "fulfilled", b.value = C);
          },
          function(C) {
            b.status === "pending" && (b.status = "rejected", b.reason = C);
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
  function D(b, C, L, q, Y) {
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
            case u:
              J = !0;
              break;
            case _:
              return J = b._init, D(
                J(b._payload),
                C,
                L,
                q,
                Y
              );
          }
      }
    if (J)
      return Y = Y(b), J = q === "" ? "." + Ye(b, 0) : q, he(Y) ? (L = "", J != null && (L = J.replace(Ce, "$&/") + "/"), D(Y, C, L, "", function(Ya) {
        return Ya;
      })) : Y != null && (Ve(Y) && (Y = xe(
        Y,
        L + (Y.key == null || b && b.key === Y.key ? "" : ("" + Y.key).replace(
          Ce,
          "$&/"
        ) + "/") + J
      )), C.push(Y)), 1;
    J = 0;
    var ke = q === "" ? "." : q + ":";
    if (he(b))
      for (var De = 0; De < b.length; De++)
        q = b[De], P = ke + Ye(q, De), J += D(
          q,
          C,
          L,
          P,
          Y
        );
    else if (De = R(b), typeof De == "function")
      for (b = De.call(b), De = 0; !(q = b.next()).done; )
        q = q.value, P = ke + Ye(q, De++), J += D(
          q,
          C,
          L,
          P,
          Y
        );
    else if (P === "object") {
      if (typeof b.then == "function")
        return D(
          He(b),
          C,
          L,
          q,
          Y
        );
      throw C = String(b), Error(
        "Objects are not valid as a React child (found: " + (C === "[object Object]" ? "object with keys {" + Object.keys(b).join(", ") + "}" : C) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return J;
  }
  function B(b, C, L) {
    if (b == null) return b;
    var q = [], Y = 0;
    return D(b, q, "", "", function(P) {
      return C.call(L, P, Y++);
    }), q;
  }
  function I(b) {
    if (b._status === -1) {
      var C = b._result;
      C = C(), C.then(
        function(L) {
          (b._status === 0 || b._status === -1) && (b._status = 1, b._result = L);
        },
        function(L) {
          (b._status === 0 || b._status === -1) && (b._status = 2, b._result = L);
        }
      ), b._status === -1 && (b._status = 0, b._result = C);
    }
    if (b._status === 1) return b._result.default;
    throw b._result;
  }
  var F = typeof reportError == "function" ? reportError : function(b) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var C = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof b == "object" && b !== null && typeof b.message == "string" ? String(b.message) : String(b),
        error: b
      });
      if (!window.dispatchEvent(C)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", b);
      return;
    }
    console.error(b);
  }, Z = {
    map: B,
    forEach: function(b, C, L) {
      B(
        b,
        function() {
          C.apply(this, arguments);
        },
        L
      );
    },
    count: function(b) {
      var C = 0;
      return B(b, function() {
        C++;
      }), C;
    },
    toArray: function(b) {
      return B(b, function(C) {
        return C;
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
  return ae.Activity = E, ae.Children = Z, ae.Component = G, ae.Fragment = c, ae.Profiler = r, ae.PureComponent = ne, ae.StrictMode = o, ae.Suspense = g, ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = te, ae.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(b) {
      return te.H.useMemoCache(b);
    }
  }, ae.cache = function(b) {
    return function() {
      return b.apply(null, arguments);
    };
  }, ae.cacheSignal = function() {
    return null;
  }, ae.cloneElement = function(b, C, L) {
    if (b == null)
      throw Error(
        "The argument must be a React element, but you passed " + b + "."
      );
    var q = N({}, b.props), Y = b.key;
    if (C != null)
      for (P in C.key !== void 0 && (Y = "" + C.key), C)
        !Ue.call(C, P) || P === "key" || P === "__self" || P === "__source" || P === "ref" && C.ref === void 0 || (q[P] = C[P]);
    var P = arguments.length - 2;
    if (P === 1) q.children = L;
    else if (1 < P) {
      for (var J = Array(P), ke = 0; ke < P; ke++)
        J[ke] = arguments[ke + 2];
      q.children = J;
    }
    return Ge(b.type, Y, q);
  }, ae.createContext = function(b) {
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
  }, ae.createElement = function(b, C, L) {
    var q, Y = {}, P = null;
    if (C != null)
      for (q in C.key !== void 0 && (P = "" + C.key), C)
        Ue.call(C, q) && q !== "key" && q !== "__self" && q !== "__source" && (Y[q] = C[q]);
    var J = arguments.length - 2;
    if (J === 1) Y.children = L;
    else if (1 < J) {
      for (var ke = Array(J), De = 0; De < J; De++)
        ke[De] = arguments[De + 2];
      Y.children = ke;
    }
    if (b && b.defaultProps)
      for (q in J = b.defaultProps, J)
        Y[q] === void 0 && (Y[q] = J[q]);
    return Ge(b, P, Y);
  }, ae.createRef = function() {
    return { current: null };
  }, ae.forwardRef = function(b) {
    return { $$typeof: m, render: b };
  }, ae.isValidElement = Ve, ae.lazy = function(b) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: b },
      _init: I
    };
  }, ae.memo = function(b, C) {
    return {
      $$typeof: y,
      type: b,
      compare: C === void 0 ? null : C
    };
  }, ae.startTransition = function(b) {
    var C = te.T, L = {};
    te.T = L;
    try {
      var q = b(), Y = te.S;
      Y !== null && Y(L, q), typeof q == "object" && q !== null && typeof q.then == "function" && q.then(Ae, F);
    } catch (P) {
      F(P);
    } finally {
      C !== null && L.types !== null && (C.types = L.types), te.T = C;
    }
  }, ae.unstable_useCacheRefresh = function() {
    return te.H.useCacheRefresh();
  }, ae.use = function(b) {
    return te.H.use(b);
  }, ae.useActionState = function(b, C, L) {
    return te.H.useActionState(b, C, L);
  }, ae.useCallback = function(b, C) {
    return te.H.useCallback(b, C);
  }, ae.useContext = function(b) {
    return te.H.useContext(b);
  }, ae.useDebugValue = function() {
  }, ae.useDeferredValue = function(b, C) {
    return te.H.useDeferredValue(b, C);
  }, ae.useEffect = function(b, C) {
    return te.H.useEffect(b, C);
  }, ae.useEffectEvent = function(b) {
    return te.H.useEffectEvent(b);
  }, ae.useId = function() {
    return te.H.useId();
  }, ae.useImperativeHandle = function(b, C, L) {
    return te.H.useImperativeHandle(b, C, L);
  }, ae.useInsertionEffect = function(b, C) {
    return te.H.useInsertionEffect(b, C);
  }, ae.useLayoutEffect = function(b, C) {
    return te.H.useLayoutEffect(b, C);
  }, ae.useMemo = function(b, C) {
    return te.H.useMemo(b, C);
  }, ae.useOptimistic = function(b, C) {
    return te.H.useOptimistic(b, C);
  }, ae.useReducer = function(b, C, L) {
    return te.H.useReducer(b, C, L);
  }, ae.useRef = function(b) {
    return te.H.useRef(b);
  }, ae.useState = function(b) {
    return te.H.useState(b);
  }, ae.useSyncExternalStore = function(b, C, L) {
    return te.H.useSyncExternalStore(
      b,
      C,
      L
    );
  }, ae.useTransition = function() {
    return te.H.useTransition();
  }, ae.version = "19.2.8", ae;
}
var yh;
function eo() {
  return yh || (yh = 1, Uc.exports = Ty()), Uc.exports;
}
var _y = eo();
const _e = /* @__PURE__ */ by(_y);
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
var vh;
function Ay() {
  return vh || (vh = 1, (function(l) {
    function u(D, B) {
      var I = D.length;
      D.push(B);
      e: for (; 0 < I; ) {
        var F = I - 1 >>> 1, Z = D[F];
        if (0 < r(Z, B))
          D[F] = B, D[I] = Z, I = F;
        else break e;
      }
    }
    function c(D) {
      return D.length === 0 ? null : D[0];
    }
    function o(D) {
      if (D.length === 0) return null;
      var B = D[0], I = D.pop();
      if (I !== B) {
        D[0] = I;
        e: for (var F = 0, Z = D.length, b = Z >>> 1; F < b; ) {
          var C = 2 * (F + 1) - 1, L = D[C], q = C + 1, Y = D[q];
          if (0 > r(L, I))
            q < Z && 0 > r(Y, L) ? (D[F] = Y, D[q] = I, F = q) : (D[F] = L, D[C] = I, F = C);
          else if (q < Z && 0 > r(Y, I))
            D[F] = Y, D[q] = I, F = q;
          else break e;
        }
      }
      return B;
    }
    function r(D, B) {
      var I = D.sortIndex - B.sortIndex;
      return I !== 0 ? I : D.id - B.id;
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
    var g = [], y = [], _ = 1, E = null, A = 3, R = !1, O = !1, N = !1, H = !1, G = typeof setTimeout == "function" ? setTimeout : null, K = typeof clearTimeout == "function" ? clearTimeout : null, ne = typeof setImmediate < "u" ? setImmediate : null;
    function ee(D) {
      for (var B = c(y); B !== null; ) {
        if (B.callback === null) o(y);
        else if (B.startTime <= D)
          o(y), B.sortIndex = B.expirationTime, u(g, B);
        else break;
        B = c(y);
      }
    }
    function he(D) {
      if (N = !1, ee(D), !O)
        if (c(g) !== null)
          O = !0, Ae || (Ae = !0, me());
        else {
          var B = c(y);
          B !== null && He(he, B.startTime - D);
        }
    }
    var Ae = !1, te = -1, Ue = 5, Ge = -1;
    function xe() {
      return H ? !0 : !(l.unstable_now() - Ge < Ue);
    }
    function Ve() {
      if (H = !1, Ae) {
        var D = l.unstable_now();
        Ge = D;
        var B = !0;
        try {
          e: {
            O = !1, N && (N = !1, K(te), te = -1), R = !0;
            var I = A;
            try {
              t: {
                for (ee(D), E = c(g); E !== null && !(E.expirationTime > D && xe()); ) {
                  var F = E.callback;
                  if (typeof F == "function") {
                    E.callback = null, A = E.priorityLevel;
                    var Z = F(
                      E.expirationTime <= D
                    );
                    if (D = l.unstable_now(), typeof Z == "function") {
                      E.callback = Z, ee(D), B = !0;
                      break t;
                    }
                    E === c(g) && o(g), ee(D);
                  } else o(g);
                  E = c(g);
                }
                if (E !== null) B = !0;
                else {
                  var b = c(y);
                  b !== null && He(
                    he,
                    b.startTime - D
                  ), B = !1;
                }
              }
              break e;
            } finally {
              E = null, A = I, R = !1;
            }
            B = void 0;
          }
        } finally {
          B ? me() : Ae = !1;
        }
      }
    }
    var me;
    if (typeof ne == "function")
      me = function() {
        ne(Ve);
      };
    else if (typeof MessageChannel < "u") {
      var Ce = new MessageChannel(), Ye = Ce.port2;
      Ce.port1.onmessage = Ve, me = function() {
        Ye.postMessage(null);
      };
    } else
      me = function() {
        G(Ve, 0);
      };
    function He(D, B) {
      te = G(function() {
        D(l.unstable_now());
      }, B);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, l.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Ue = 0 < D ? Math.floor(1e3 / D) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return A;
    }, l.unstable_next = function(D) {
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
        return D();
      } finally {
        A = I;
      }
    }, l.unstable_requestPaint = function() {
      H = !0;
    }, l.unstable_runWithPriority = function(D, B) {
      switch (D) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          D = 3;
      }
      var I = A;
      A = D;
      try {
        return B();
      } finally {
        A = I;
      }
    }, l.unstable_scheduleCallback = function(D, B, I) {
      var F = l.unstable_now();
      switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? F + I : F) : I = F, D) {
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
      return Z = I + Z, D = {
        id: _++,
        callback: B,
        priorityLevel: D,
        startTime: I,
        expirationTime: Z,
        sortIndex: -1
      }, I > F ? (D.sortIndex = I, u(y, D), c(g) === null && D === c(y) && (N ? (K(te), te = -1) : N = !0, He(he, I - F))) : (D.sortIndex = Z, u(g, D), O || R || (O = !0, Ae || (Ae = !0, me()))), D;
    }, l.unstable_shouldYield = xe, l.unstable_wrapCallback = function(D) {
      var B = A;
      return function() {
        var I = A;
        A = B;
        try {
          return D.apply(this, arguments);
        } finally {
          A = I;
        }
      };
    };
  })(Nc)), Nc;
}
var bh;
function wy() {
  return bh || (bh = 1, Dc.exports = Ay()), Dc.exports;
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
var Sh;
function zy() {
  if (Sh) return et;
  Sh = 1;
  var l = eo();
  function u(g) {
    var y = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var _ = 2; _ < arguments.length; _++)
        y += "&args[]=" + encodeURIComponent(arguments[_]);
    }
    return "Minified React error #" + g + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c() {
  }
  var o = {
    d: {
      f: c,
      r: function() {
        throw Error(u(522));
      },
      D: c,
      C: c,
      L: c,
      m: c,
      X: c,
      S: c,
      M: c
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
      throw Error(u(299));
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
      var _ = y.as, E = m(_, y.crossOrigin), A = typeof y.integrity == "string" ? y.integrity : void 0, R = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      _ === "style" ? o.d.S(
        g,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: E,
          integrity: A,
          fetchPriority: R
        }
      ) : _ === "script" && o.d.X(g, {
        crossOrigin: E,
        integrity: A,
        fetchPriority: R,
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
var Eh;
function My() {
  if (Eh) return $c.exports;
  Eh = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (u) {
        console.error(u);
      }
  }
  return l(), $c.exports = zy(), $c.exports;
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
var Th;
function xy() {
  if (Th) return Hl;
  Th = 1;
  var l = wy(), u = eo(), c = My();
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
      var i = n.return;
      if (i === null) break;
      var s = i.alternate;
      if (s === null) {
        if (a = i.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (i.child === s.child) {
        for (s = i.child; s; ) {
          if (s === n) return g(i), e;
          if (s === a) return g(i), t;
          s = s.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== a.return) n = i, a = s;
      else {
        for (var d = !1, p = i.child; p; ) {
          if (p === n) {
            d = !0, n = i, a = s;
            break;
          }
          if (p === a) {
            d = !0, a = i, n = s;
            break;
          }
          p = p.sibling;
        }
        if (!d) {
          for (p = s.child; p; ) {
            if (p === n) {
              d = !0, n = s, a = i;
              break;
            }
            if (p === a) {
              d = !0, a = s, n = i;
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
  var E = Object.assign, A = Symbol.for("react.element"), R = Symbol.for("react.transitional.element"), O = Symbol.for("react.portal"), N = Symbol.for("react.fragment"), H = Symbol.for("react.strict_mode"), G = Symbol.for("react.profiler"), K = Symbol.for("react.consumer"), ne = Symbol.for("react.context"), ee = Symbol.for("react.forward_ref"), he = Symbol.for("react.suspense"), Ae = Symbol.for("react.suspense_list"), te = Symbol.for("react.memo"), Ue = Symbol.for("react.lazy"), Ge = Symbol.for("react.activity"), xe = Symbol.for("react.memo_cache_sentinel"), Ve = Symbol.iterator;
  function me(e) {
    return e === null || typeof e != "object" ? null : (e = Ve && e[Ve] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Ce = Symbol.for("react.client.reference");
  function Ye(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ce ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case N:
        return "Fragment";
      case G:
        return "Profiler";
      case H:
        return "StrictMode";
      case he:
        return "Suspense";
      case Ae:
        return "SuspenseList";
      case Ge:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case O:
          return "Portal";
        case ne:
          return e.displayName || "Context";
        case K:
          return (e._context.displayName || "Context") + ".Consumer";
        case ee:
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
  var He = Array.isArray, D = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, B = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, F = [], Z = -1;
  function b(e) {
    return { current: e };
  }
  function C(e) {
    0 > Z || (e.current = F[Z], F[Z] = null, Z--);
  }
  function L(e, t) {
    Z++, F[Z] = e.current, e.current = t;
  }
  var q = b(null), Y = b(null), P = b(null), J = b(null);
  function ke(e, t) {
    switch (L(P, t), L(Y, e), L(q, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? jd(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = jd(t), e = Ld(t, e);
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
    C(q), L(q, e);
  }
  function De() {
    C(q), C(Y), C(P);
  }
  function Ya(e) {
    e.memoizedState !== null && L(J, e);
    var t = q.current, n = Ld(t, e.type);
    t !== n && (L(Y, e), L(q, n));
  }
  function Yl(e) {
    Y.current === e && (C(q), C(Y)), J.current === e && (C(J), Ul._currentValue = I);
  }
  var du, fo;
  function Cn(e) {
    if (du === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        du = t && t[1] || "", fo = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + du + e + fo;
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
              var j = function() {
                throw Error();
              };
              if (Object.defineProperty(j.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(j, []);
                } catch (x) {
                  var M = x;
                }
                Reflect.construct(e, [], j);
              } else {
                try {
                  j.call();
                } catch (x) {
                  M = x;
                }
                e.call(j.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (x) {
                M = x;
              }
              (j = e()) && typeof j.catch == "function" && j.catch(function() {
              });
            }
          } catch (x) {
            if (x && M && typeof x.stack == "string")
              return [x.stack, M.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var s = a.DetermineComponentFrameRoot(), d = s[0], p = s[1];
      if (d && p) {
        var v = d.split(`
`), z = p.split(`
`);
        for (i = a = 0; a < v.length && !v[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; i < z.length && !z[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (a === v.length || i === z.length)
          for (a = v.length - 1, i = z.length - 1; 1 <= a && 0 <= i && v[a] !== z[i]; )
            i--;
        for (; 1 <= a && 0 <= i; a--, i--)
          if (v[a] !== z[i]) {
            if (a !== 1 || i !== 1)
              do
                if (a--, i--, 0 > i || v[a] !== z[i]) {
                  var U = `
` + v[a].replace(" at new ", " at ");
                  return e.displayName && U.includes("<anonymous>") && (U = U.replace("<anonymous>", e.displayName)), U;
                }
              while (1 <= a && 0 <= i);
            break;
          }
      }
    } finally {
      hu = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Cn(n) : "";
  }
  function Kp(e, t) {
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
  function ho(e) {
    try {
      var t = "", n = null;
      do
        t += Kp(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var mu = Object.prototype.hasOwnProperty, gu = l.unstable_scheduleCallback, yu = l.unstable_cancelCallback, Jp = l.unstable_shouldYield, Fp = l.unstable_requestPaint, rt = l.unstable_now, Wp = l.unstable_getCurrentPriorityLevel, po = l.unstable_ImmediatePriority, mo = l.unstable_UserBlockingPriority, Xl = l.unstable_NormalPriority, Ip = l.unstable_LowPriority, go = l.unstable_IdlePriority, Pp = l.log, em = l.unstable_setDisableYieldValue, Xa = null, ft = null;
  function an(e) {
    if (typeof Pp == "function" && em(e), ft && typeof ft.setStrictMode == "function")
      try {
        ft.setStrictMode(Xa, e);
      } catch {
      }
  }
  var dt = Math.clz32 ? Math.clz32 : am, tm = Math.log, nm = Math.LN2;
  function am(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (tm(e) / nm | 0) | 0;
  }
  var Vl = 256, Ql = 262144, Zl = 4194304;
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
  function kl(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var i = 0, s = e.suspendedLanes, d = e.pingedLanes;
    e = e.warmLanes;
    var p = a & 134217727;
    return p !== 0 ? (a = p & ~s, a !== 0 ? i = Dn(a) : (d &= p, d !== 0 ? i = Dn(d) : n || (n = p & ~e, n !== 0 && (i = Dn(n))))) : (p = a & ~s, p !== 0 ? i = Dn(p) : d !== 0 ? i = Dn(d) : n || (n = a & ~e, n !== 0 && (i = Dn(n)))), i === 0 ? 0 : t !== 0 && t !== i && (t & s) === 0 && (s = i & -i, n = t & -t, s >= n || s === 32 && (n & 4194048) !== 0) ? t : i;
  }
  function Va(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function lm(e, t) {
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
  function yo() {
    var e = Zl;
    return Zl <<= 1, (Zl & 62914560) === 0 && (Zl = 4194304), e;
  }
  function vu(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Qa(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function im(e, t, n, a, i, s) {
    var d = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var p = e.entanglements, v = e.expirationTimes, z = e.hiddenUpdates;
    for (n = d & ~n; 0 < n; ) {
      var U = 31 - dt(n), j = 1 << U;
      p[U] = 0, v[U] = -1;
      var M = z[U];
      if (M !== null)
        for (z[U] = null, U = 0; U < M.length; U++) {
          var x = M[U];
          x !== null && (x.lane &= -536870913);
        }
      n &= ~j;
    }
    a !== 0 && vo(e, a, 0), s !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(d & ~t));
  }
  function vo(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - dt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function bo(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - dt(n), i = 1 << a;
      i & t | e[a] & t && (e[a] |= t), n &= ~i;
    }
  }
  function So(e, t) {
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
  function Eo() {
    var e = B.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : sh(e.type));
  }
  function To(e, t) {
    var n = B.p;
    try {
      return B.p = e, t();
    } finally {
      B.p = n;
    }
  }
  var ln = Math.random().toString(36).slice(2), Ke = "__reactFiber$" + ln, nt = "__reactProps$" + ln, In = "__reactContainer$" + ln, Eu = "__reactEvents$" + ln, um = "__reactListeners$" + ln, sm = "__reactHandles$" + ln, _o = "__reactResources$" + ln, Za = "__reactMarker$" + ln;
  function Tu(e) {
    delete e[Ke], delete e[nt], delete e[Eu], delete e[um], delete e[sm];
  }
  function Pn(e) {
    var t = e[Ke];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[In] || n[Ke]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = Qd(e); e !== null; ) {
            if (n = e[Ke]) return n;
            e = Qd(e);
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
  function ka(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function ta(e) {
    var t = e[_o];
    return t || (t = e[_o] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Qe(e) {
    e[Za] = !0;
  }
  var Ao = /* @__PURE__ */ new Set(), wo = {};
  function Nn(e, t) {
    na(e, t), na(e + "Capture", t);
  }
  function na(e, t) {
    for (wo[e] = t, e = 0; e < t.length; e++)
      Ao.add(t[e]);
  }
  var cm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), zo = {}, Mo = {};
  function om(e) {
    return mu.call(Mo, e) ? !0 : mu.call(zo, e) ? !1 : cm.test(e) ? Mo[e] = !0 : (zo[e] = !0, !1);
  }
  function Kl(e, t, n) {
    if (om(t))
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
  function xo(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function rm(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var i = a.get, s = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(d) {
          n = "" + d, s.call(this, d);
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
      var t = xo(e) ? "checked" : "value";
      e._valueTracker = rm(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Oo(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = xo(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Fl(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var fm = /[\n"\\]/g;
  function Tt(e) {
    return e.replace(
      fm,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Au(e, t, n, a, i, s, d, p) {
    e.name = "", d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.type = d : e.removeAttribute("type"), t != null ? d === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Et(t)) : e.value !== "" + Et(t) && (e.value = "" + Et(t)) : d !== "submit" && d !== "reset" || e.removeAttribute("value"), t != null ? wu(e, d, Et(t)) : n != null ? wu(e, d, Et(n)) : a != null && e.removeAttribute("value"), i == null && s != null && (e.defaultChecked = !!s), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? e.name = "" + Et(p) : e.removeAttribute("name");
  }
  function Ro(e, t, n, a, i, s, d, p) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || n != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        _u(e);
        return;
      }
      n = n != null ? "" + Et(n) : "", t = t != null ? "" + Et(t) : n, p || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? i, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = p ? e.checked : !!a, e.defaultChecked = !!a, d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (e.name = d), _u(e);
  }
  function wu(e, t, n) {
    t === "number" && Fl(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
  }
  function aa(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < n.length; i++)
        t["$" + n[i]] = !0;
      for (n = 0; n < e.length; n++)
        i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Et(n), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === n) {
          e[i].selected = !0, a && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Uo(e, t, n) {
    if (t != null && (t = "" + Et(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Et(n) : "";
  }
  function Co(e, t, n, a) {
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
  var dm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Do(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || dm.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function No(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "");
      for (var i in t)
        a = t[i], t.hasOwnProperty(i) && n[i] !== a && Do(e, i, a);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && Do(e, s, t[s]);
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
  var hm = /* @__PURE__ */ new Map([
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
  ]), pm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Wl(e) {
    return pm.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Bt() {
  }
  var Mu = null;
  function xu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ia = null, ua = null;
  function $o(e) {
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
                var i = a[nt] || null;
                if (!i) throw Error(o(90));
                Au(
                  a,
                  i.value,
                  i.defaultValue,
                  i.defaultValue,
                  i.checked,
                  i.defaultChecked,
                  i.type,
                  i.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              a = n[t], a.form === e.form && Oo(a);
          }
          break e;
        case "textarea":
          Uo(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && aa(e, !!n.multiple, t, !1);
      }
    }
  }
  var Ou = !1;
  function Ho(e, t, n) {
    if (Ou) return e(t, n);
    Ou = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Ou = !1, (ia !== null || ua !== null) && (Li(), ia && (t = ia, e = ua, ua = ia = null, $o(t), e)))
        for (t = 0; t < e.length; t++) $o(e[t]);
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
  function jo() {
    if (Il) return Il;
    var e, t = Uu, n = t.length, a, i = "value" in un ? un.value : un.textContent, s = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++) ;
    var d = n - e;
    for (a = 1; a <= d && t[n - a] === i[s - a]; a++) ;
    return Il = i.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Pl(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ei() {
    return !0;
  }
  function Lo() {
    return !1;
  }
  function at(e) {
    function t(n, a, i, s, d) {
      this._reactName = n, this._targetInst = i, this.type = a, this.nativeEvent = s, this.target = d, this.currentTarget = null;
      for (var p in e)
        e.hasOwnProperty(p) && (n = e[p], this[p] = n ? n(s) : s[p]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? ei : Lo, this.isPropagationStopped = Lo, this;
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
  }, ti = at($n), Fa = E({}, $n, { view: 0, detail: 0 }), mm = at(Fa), Cu, Du, Wa, ni = E({}, Fa, {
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
  }), qo = at(ni), gm = E({}, ni, { dataTransfer: 0 }), ym = at(gm), vm = E({}, Fa, { relatedTarget: 0 }), Nu = at(vm), bm = E({}, $n, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Sm = at(bm), Em = E({}, $n, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Tm = at(Em), _m = E({}, $n, { data: 0 }), Bo = at(_m), Am = {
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
  }, wm = {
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
  function Mm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = zm[e]) ? !!t[e] : !1;
  }
  function $u() {
    return Mm;
  }
  var xm = E({}, Fa, {
    key: function(e) {
      if (e.key) {
        var t = Am[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Pl(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? wm[e.keyCode] || "Unidentified" : "";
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
  }), Om = at(xm), Rm = E({}, ni, {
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
  }), Go = at(Rm), Um = E({}, Fa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: $u
  }), Cm = at(Um), Dm = E({}, $n, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Nm = at(Dm), $m = E({}, ni, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Hm = at($m), jm = E({}, $n, {
    newState: 0,
    oldState: 0
  }), Lm = at(jm), qm = [9, 13, 27, 32], Hu = Gt && "CompositionEvent" in window, Ia = null;
  Gt && "documentMode" in document && (Ia = document.documentMode);
  var Bm = Gt && "TextEvent" in window && !Ia, Yo = Gt && (!Hu || Ia && 8 < Ia && 11 >= Ia), Xo = " ", Vo = !1;
  function Qo(e, t) {
    switch (e) {
      case "keyup":
        return qm.indexOf(t.keyCode) !== -1;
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
  function Gm(e, t) {
    switch (e) {
      case "compositionend":
        return Zo(t);
      case "keypress":
        return t.which !== 32 ? null : (Vo = !0, Xo);
      case "textInput":
        return e = t.data, e === Xo && Vo ? null : e;
      default:
        return null;
    }
  }
  function Ym(e, t) {
    if (sa)
      return e === "compositionend" || !Hu && Qo(e, t) ? (e = jo(), Il = Uu = un = null, sa = !1, e) : null;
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
        return Yo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Xm = {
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
  function ko(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Xm[e.type] : t === "textarea";
  }
  function Ko(e, t, n, a) {
    ia ? ua ? ua.push(a) : ua = [a] : ia = a, t = Qi(t, "onChange"), 0 < t.length && (n = new ti(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var Pa = null, el = null;
  function Vm(e) {
    Ud(e, 0);
  }
  function ai(e) {
    var t = ka(e);
    if (Oo(t)) return e;
  }
  function Jo(e, t) {
    if (e === "change") return t;
  }
  var Fo = !1;
  if (Gt) {
    var ju;
    if (Gt) {
      var Lu = "oninput" in document;
      if (!Lu) {
        var Wo = document.createElement("div");
        Wo.setAttribute("oninput", "return;"), Lu = typeof Wo.oninput == "function";
      }
      ju = Lu;
    } else ju = !1;
    Fo = ju && (!document.documentMode || 9 < document.documentMode);
  }
  function Io() {
    Pa && (Pa.detachEvent("onpropertychange", Po), el = Pa = null);
  }
  function Po(e) {
    if (e.propertyName === "value" && ai(el)) {
      var t = [];
      Ko(
        t,
        el,
        e,
        xu(e)
      ), Ho(Vm, t);
    }
  }
  function Qm(e, t, n) {
    e === "focusin" ? (Io(), Pa = t, el = n, Pa.attachEvent("onpropertychange", Po)) : e === "focusout" && Io();
  }
  function Zm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ai(el);
  }
  function km(e, t) {
    if (e === "click") return ai(t);
  }
  function Km(e, t) {
    if (e === "input" || e === "change")
      return ai(t);
  }
  function Jm(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ht = typeof Object.is == "function" ? Object.is : Jm;
  function tl(e, t) {
    if (ht(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var i = n[a];
      if (!mu.call(t, i) || !ht(e[i], t[i]))
        return !1;
    }
    return !0;
  }
  function er(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function tr(e, t) {
    var n = er(e);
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
      n = er(n);
    }
  }
  function nr(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? nr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function ar(e) {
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
  var Fm = Gt && "documentMode" in document && 11 >= document.documentMode, ca = null, Bu = null, nl = null, Gu = !1;
  function lr(e, t, n) {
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
  }, Yu = {}, ir = {};
  Gt && (ir = document.createElement("div").style, "AnimationEvent" in window || (delete oa.animationend.animation, delete oa.animationiteration.animation, delete oa.animationstart.animation), "TransitionEvent" in window || delete oa.transitionend.transition);
  function jn(e) {
    if (Yu[e]) return Yu[e];
    if (!oa[e]) return e;
    var t = oa[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in ir)
        return Yu[e] = t[n];
    return e;
  }
  var ur = jn("animationend"), sr = jn("animationiteration"), cr = jn("animationstart"), Wm = jn("transitionrun"), Im = jn("transitionstart"), Pm = jn("transitioncancel"), or = jn("transitionend"), rr = /* @__PURE__ */ new Map(), Xu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Xu.push("scrollEnd");
  function Ut(e, t) {
    rr.set(e, t), Nn(t, [e]);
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
      var i = _t[t];
      _t[t++] = null;
      var s = _t[t];
      if (_t[t++] = null, a !== null && i !== null) {
        var d = a.pending;
        d === null ? i.next = i : (i.next = d.next, d.next = i), a.pending = i;
      }
      s !== 0 && fr(n, i, s);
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
  function fr(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var i = !1, s = e.return; s !== null; )
      s.childLanes |= n, a = s.alternate, a !== null && (a.childLanes |= n), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (i = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, i && t !== null && (i = 31 - dt(n), e = s.hiddenUpdates, a = e[i], a === null ? e[i] = [t] : a.push(t), t.lane = n | 536870912), s) : null;
  }
  function si(e) {
    if (50 < Al)
      throw Al = 0, ec = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var fa = {};
  function eg(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function pt(e, t, n, a) {
    return new eg(e, t, n, a);
  }
  function Zu(e) {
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
  function dr(e, t) {
    e.flags &= 65011714;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function ci(e, t, n, a, i, s) {
    var d = 0;
    if (a = e, typeof e == "function") Zu(e) && (d = 1);
    else if (typeof e == "string")
      d = iy(
        e,
        n,
        q.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case Ge:
          return e = pt(31, n, t, i), e.elementType = Ge, e.lanes = s, e;
        case N:
          return qn(n.children, i, s, t);
        case H:
          d = 8, i |= 24;
          break;
        case G:
          return e = pt(12, n, t, i | 2), e.elementType = G, e.lanes = s, e;
        case he:
          return e = pt(13, n, t, i), e.elementType = he, e.lanes = s, e;
        case Ae:
          return e = pt(19, n, t, i), e.elementType = Ae, e.lanes = s, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case ne:
                d = 10;
                break e;
              case K:
                d = 9;
                break e;
              case ee:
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
    return t = pt(d, n, t, i), t.elementType = e, t.type = a, t.lanes = s, t;
  }
  function qn(e, t, n, a) {
    return e = pt(7, e, a, t), e.lanes = n, e;
  }
  function ku(e, t, n) {
    return e = pt(6, e, null, t), e.lanes = n, e;
  }
  function hr(e) {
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
  var pr = /* @__PURE__ */ new WeakMap();
  function At(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = pr.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: ho(t)
      }, pr.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: ho(t)
    };
  }
  var da = [], ha = 0, oi = null, al = 0, wt = [], zt = 0, sn = null, $t = 1, Ht = "";
  function Xt(e, t) {
    da[ha++] = al, da[ha++] = oi, oi = e, al = t;
  }
  function mr(e, t, n) {
    wt[zt++] = $t, wt[zt++] = Ht, wt[zt++] = sn, sn = e;
    var a = $t;
    e = Ht;
    var i = 32 - dt(a) - 1;
    a &= ~(1 << i), n += 1;
    var s = 32 - dt(t) + i;
    if (30 < s) {
      var d = i - i % 5;
      s = (a & (1 << d) - 1).toString(32), a >>= d, i -= d, $t = 1 << 32 - dt(t) + i | n << i | a, Ht = s + e;
    } else
      $t = 1 << s | n << i | a, Ht = e;
  }
  function Ju(e) {
    e.return !== null && (Xt(e, 1), mr(e, 1, 0));
  }
  function Fu(e) {
    for (; e === oi; )
      oi = da[--ha], da[ha] = null, al = da[--ha], da[ha] = null;
    for (; e === sn; )
      sn = wt[--zt], wt[zt] = null, Ht = wt[--zt], wt[zt] = null, $t = wt[--zt], wt[zt] = null;
  }
  function gr(e, t) {
    wt[zt++] = $t, wt[zt++] = Ht, wt[zt++] = sn, $t = t.id, Ht = t.overflow, sn = e;
  }
  var Je = null, we = null, re = !1, cn = null, Mt = !1, Wu = Error(o(519));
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
  function yr(e) {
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
        se("invalid", t), Ro(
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
        se("invalid", t), Co(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || $d(t.textContent, n) ? (a.popover != null && (se("beforetoggle", t), se("toggle", t)), a.onScroll != null && se("scroll", t), a.onScrollEnd != null && se("scrollend", t), a.onClick != null && (t.onclick = Bt), t = !0) : t = !1, t || on(e, !0);
  }
  function vr(e) {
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
    if (!re) return vr(e), re = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || mc(e.type, e.memoizedProps)), n = !n), n && we && on(e), vr(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      we = Vd(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      we = Vd(e);
    } else
      t === 27 ? (t = we, _n(e.type) ? (e = Sc, Sc = null, we = e) : we = t) : we = Je ? Ot(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Bn() {
    we = Je = null, re = !1;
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
    e._currentValue = Pu.current, C(Pu);
  }
  function es(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function ts(e, t, n, a) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var s = i.dependencies;
      if (s !== null) {
        var d = i.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var p = s;
          s = i;
          for (var v = 0; v < t.length; v++)
            if (p.context === t[v]) {
              s.lanes |= n, p = s.alternate, p !== null && (p.lanes |= n), es(
                s.return,
                n,
                e
              ), a || (d = null);
              break e;
            }
          s = p.next;
        }
      } else if (i.tag === 18) {
        if (d = i.return, d === null) throw Error(o(341));
        d.lanes |= n, s = d.alternate, s !== null && (s.lanes |= n), es(d, n, e), d = null;
      } else d = i.child;
      if (d !== null) d.return = i;
      else
        for (d = i; d !== null; ) {
          if (d === e) {
            d = null;
            break;
          }
          if (i = d.sibling, i !== null) {
            i.return = d.return, d = i;
            break;
          }
          d = d.return;
        }
      i = d;
    }
  }
  function ma(e, t, n, a) {
    e = null;
    for (var i = t, s = !1; i !== null; ) {
      if (!s) {
        if ((i.flags & 524288) !== 0) s = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var d = i.alternate;
        if (d === null) throw Error(o(387));
        if (d = d.memoizedProps, d !== null) {
          var p = i.type;
          ht(i.pendingProps.value, d.value) || (e !== null ? e.push(p) : e = [p]);
        }
      } else if (i === J.current) {
        if (d = i.alternate, d === null) throw Error(o(387));
        d.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(Ul) : e = [Ul]);
      }
      i = i.return;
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
    return br(Gn, e);
  }
  function fi(e, t) {
    return Gn === null && Yn(e), br(e, t);
  }
  function br(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Vt === null) {
      if (e === null) throw Error(o(308));
      Vt = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Vt = Vt.next = t;
    return n;
  }
  var tg = typeof AbortController < "u" ? AbortController : function() {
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
  }, ng = l.unstable_scheduleCallback, ag = l.unstable_NormalPriority, je = {
    $$typeof: ne,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ns() {
    return {
      controller: new tg(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function il(e) {
    e.refCount--, e.refCount === 0 && ng(ag, function() {
      e.controller.abort();
    });
  }
  var ul = null, as = 0, ga = 0, ya = null;
  function lg(e, t) {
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
    return as++, t.then(Sr, Sr), t;
  }
  function Sr() {
    if (--as === 0 && ul !== null) {
      ya !== null && (ya.status = "fulfilled");
      var e = ul;
      ul = null, ga = 0, ya = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function ig(e, t) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        n.push(i);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var i = 0; i < n.length; i++) (0, n[i])(t);
      },
      function(i) {
        for (a.status = "rejected", a.reason = i, i = 0; i < n.length; i++)
          (0, n[i])(void 0);
      }
    ), a;
  }
  var Er = D.S;
  D.S = function(e, t) {
    id = rt(), typeof t == "object" && t !== null && typeof t.then == "function" && lg(e, t), Er !== null && Er(e, t);
  };
  var Xn = b(null);
  function ls() {
    var e = Xn.current;
    return e !== null ? e : Te.pooledCache;
  }
  function di(e, t) {
    t === null ? L(Xn, Xn.current) : L(Xn, t.pool);
  }
  function Tr() {
    var e = ls();
    return e === null ? null : { parent: je._currentValue, pool: e };
  }
  var va = Error(o(460)), is = Error(o(474)), hi = Error(o(542)), pi = { then: function() {
  } };
  function _r(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Ar(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Bt, Bt), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, zr(e), e;
      default:
        if (typeof t.status == "string") t.then(Bt, Bt);
        else {
          if (e = Te, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var i = t;
                i.status = "fulfilled", i.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var i = t;
                i.status = "rejected", i.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, zr(e), e;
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
  function wr() {
    if (Qn === null) throw Error(o(459));
    var e = Qn;
    return Qn = null, e;
  }
  function zr(e) {
    if (e === va || e === hi)
      throw Error(o(483));
  }
  var ba = null, sl = 0;
  function mi(e) {
    var t = sl;
    return sl += 1, ba === null && (ba = []), Ar(ba, e, t);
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
  function Mr(e) {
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
    function i(T, S) {
      return T = Yt(T, S), T.index = 0, T.sibling = null, T;
    }
    function s(T, S, w) {
      return T.index = w, e ? (w = T.alternate, w !== null ? (w = w.index, w < S ? (T.flags |= 67108866, S) : w) : (T.flags |= 67108866, S)) : (T.flags |= 1048576, S);
    }
    function d(T) {
      return e && T.alternate === null && (T.flags |= 67108866), T;
    }
    function p(T, S, w, $) {
      return S === null || S.tag !== 6 ? (S = ku(w, T.mode, $), S.return = T, S) : (S = i(S, w), S.return = T, S);
    }
    function v(T, S, w, $) {
      var k = w.type;
      return k === N ? U(
        T,
        S,
        w.props.children,
        $,
        w.key
      ) : S !== null && (S.elementType === k || typeof k == "object" && k !== null && k.$$typeof === Ue && Vn(k) === S.type) ? (S = i(S, w.props), cl(S, w), S.return = T, S) : (S = ci(
        w.type,
        w.key,
        w.props,
        null,
        T.mode,
        $
      ), cl(S, w), S.return = T, S);
    }
    function z(T, S, w, $) {
      return S === null || S.tag !== 4 || S.stateNode.containerInfo !== w.containerInfo || S.stateNode.implementation !== w.implementation ? (S = Ku(w, T.mode, $), S.return = T, S) : (S = i(S, w.children || []), S.return = T, S);
    }
    function U(T, S, w, $, k) {
      return S === null || S.tag !== 7 ? (S = qn(
        w,
        T.mode,
        $,
        k
      ), S.return = T, S) : (S = i(S, w), S.return = T, S);
    }
    function j(T, S, w) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return S = ku(
          "" + S,
          T.mode,
          w
        ), S.return = T, S;
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case R:
            return w = ci(
              S.type,
              S.key,
              S.props,
              null,
              T.mode,
              w
            ), cl(w, S), w.return = T, w;
          case O:
            return S = Ku(
              S,
              T.mode,
              w
            ), S.return = T, S;
          case Ue:
            return S = Vn(S), j(T, S, w);
        }
        if (He(S) || me(S))
          return S = qn(
            S,
            T.mode,
            w,
            null
          ), S.return = T, S;
        if (typeof S.then == "function")
          return j(T, mi(S), w);
        if (S.$$typeof === ne)
          return j(
            T,
            fi(T, S),
            w
          );
        gi(T, S);
      }
      return null;
    }
    function M(T, S, w, $) {
      var k = S !== null ? S.key : null;
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return k !== null ? null : p(T, S, "" + w, $);
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case R:
            return w.key === k ? v(T, S, w, $) : null;
          case O:
            return w.key === k ? z(T, S, w, $) : null;
          case Ue:
            return w = Vn(w), M(T, S, w, $);
        }
        if (He(w) || me(w))
          return k !== null ? null : U(T, S, w, $, null);
        if (typeof w.then == "function")
          return M(
            T,
            S,
            mi(w),
            $
          );
        if (w.$$typeof === ne)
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
    function x(T, S, w, $, k) {
      if (typeof $ == "string" && $ !== "" || typeof $ == "number" || typeof $ == "bigint")
        return T = T.get(w) || null, p(S, T, "" + $, k);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case R:
            return T = T.get(
              $.key === null ? w : $.key
            ) || null, v(S, T, $, k);
          case O:
            return T = T.get(
              $.key === null ? w : $.key
            ) || null, z(S, T, $, k);
          case Ue:
            return $ = Vn($), x(
              T,
              S,
              w,
              $,
              k
            );
        }
        if (He($) || me($))
          return T = T.get(w) || null, U(S, T, $, k, null);
        if (typeof $.then == "function")
          return x(
            T,
            S,
            w,
            mi($),
            k
          );
        if ($.$$typeof === ne)
          return x(
            T,
            S,
            w,
            fi(S, $),
            k
          );
        gi(S, $);
      }
      return null;
    }
    function V(T, S, w, $) {
      for (var k = null, fe = null, Q = S, ie = S = 0, oe = null; Q !== null && ie < w.length; ie++) {
        Q.index > ie ? (oe = Q, Q = null) : oe = Q.sibling;
        var de = M(
          T,
          Q,
          w[ie],
          $
        );
        if (de === null) {
          Q === null && (Q = oe);
          break;
        }
        e && Q && de.alternate === null && t(T, Q), S = s(de, S, ie), fe === null ? k = de : fe.sibling = de, fe = de, Q = oe;
      }
      if (ie === w.length)
        return n(T, Q), re && Xt(T, ie), k;
      if (Q === null) {
        for (; ie < w.length; ie++)
          Q = j(T, w[ie], $), Q !== null && (S = s(
            Q,
            S,
            ie
          ), fe === null ? k = Q : fe.sibling = Q, fe = Q);
        return re && Xt(T, ie), k;
      }
      for (Q = a(Q); ie < w.length; ie++)
        oe = x(
          Q,
          T,
          ie,
          w[ie],
          $
        ), oe !== null && (e && oe.alternate !== null && Q.delete(
          oe.key === null ? ie : oe.key
        ), S = s(
          oe,
          S,
          ie
        ), fe === null ? k = oe : fe.sibling = oe, fe = oe);
      return e && Q.forEach(function(xn) {
        return t(T, xn);
      }), re && Xt(T, ie), k;
    }
    function W(T, S, w, $) {
      if (w == null) throw Error(o(151));
      for (var k = null, fe = null, Q = S, ie = S = 0, oe = null, de = w.next(); Q !== null && !de.done; ie++, de = w.next()) {
        Q.index > ie ? (oe = Q, Q = null) : oe = Q.sibling;
        var xn = M(T, Q, de.value, $);
        if (xn === null) {
          Q === null && (Q = oe);
          break;
        }
        e && Q && xn.alternate === null && t(T, Q), S = s(xn, S, ie), fe === null ? k = xn : fe.sibling = xn, fe = xn, Q = oe;
      }
      if (de.done)
        return n(T, Q), re && Xt(T, ie), k;
      if (Q === null) {
        for (; !de.done; ie++, de = w.next())
          de = j(T, de.value, $), de !== null && (S = s(de, S, ie), fe === null ? k = de : fe.sibling = de, fe = de);
        return re && Xt(T, ie), k;
      }
      for (Q = a(Q); !de.done; ie++, de = w.next())
        de = x(Q, T, ie, de.value, $), de !== null && (e && de.alternate !== null && Q.delete(de.key === null ? ie : de.key), S = s(de, S, ie), fe === null ? k = de : fe.sibling = de, fe = de);
      return e && Q.forEach(function(gy) {
        return t(T, gy);
      }), re && Xt(T, ie), k;
    }
    function Se(T, S, w, $) {
      if (typeof w == "object" && w !== null && w.type === N && w.key === null && (w = w.props.children), typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case R:
            e: {
              for (var k = w.key; S !== null; ) {
                if (S.key === k) {
                  if (k = w.type, k === N) {
                    if (S.tag === 7) {
                      n(
                        T,
                        S.sibling
                      ), $ = i(
                        S,
                        w.props.children
                      ), $.return = T, T = $;
                      break e;
                    }
                  } else if (S.elementType === k || typeof k == "object" && k !== null && k.$$typeof === Ue && Vn(k) === S.type) {
                    n(
                      T,
                      S.sibling
                    ), $ = i(S, w.props), cl($, w), $.return = T, T = $;
                    break e;
                  }
                  n(T, S);
                  break;
                } else t(T, S);
                S = S.sibling;
              }
              w.type === N ? ($ = qn(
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
          case O:
            e: {
              for (k = w.key; S !== null; ) {
                if (S.key === k)
                  if (S.tag === 4 && S.stateNode.containerInfo === w.containerInfo && S.stateNode.implementation === w.implementation) {
                    n(
                      T,
                      S.sibling
                    ), $ = i(S, w.children || []), $.return = T, T = $;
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
            return w = Vn(w), Se(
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
        if (me(w)) {
          if (k = me(w), typeof k != "function") throw Error(o(150));
          return w = k.call(w), W(
            T,
            S,
            w,
            $
          );
        }
        if (typeof w.then == "function")
          return Se(
            T,
            S,
            mi(w),
            $
          );
        if (w.$$typeof === ne)
          return Se(
            T,
            S,
            fi(T, w),
            $
          );
        gi(T, w);
      }
      return typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint" ? (w = "" + w, S !== null && S.tag === 6 ? (n(T, S.sibling), $ = i(S, w), $.return = T, T = $) : (n(T, S), $ = ku(w, T.mode, $), $.return = T, T = $), d(T)) : n(T, S);
    }
    return function(T, S, w, $) {
      try {
        sl = 0;
        var k = Se(
          T,
          S,
          w,
          $
        );
        return ba = null, k;
      } catch (Q) {
        if (Q === va || Q === hi) throw Q;
        var fe = pt(29, Q, null, T.mode);
        return fe.lanes = $, fe.return = T, fe;
      } finally {
      }
    };
  }
  var Zn = Mr(!0), xr = Mr(!1), fn = !1;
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
    if (a = a.shared, (pe & 2) !== 0) {
      var i = a.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), a.pending = t, t = si(e), fr(e, null, n), t;
    }
    return ui(e, a, t, n), si(e);
  }
  function ol(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, bo(e, n);
    }
  }
  function cs(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var i = null, s = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var d = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          s === null ? i = s = d : s = s.next = d, n = n.next;
        } while (n !== null);
        s === null ? i = s = t : s = s.next = t;
      } else i = s = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: s,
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
    var i = e.updateQueue;
    fn = !1;
    var s = i.firstBaseUpdate, d = i.lastBaseUpdate, p = i.shared.pending;
    if (p !== null) {
      i.shared.pending = null;
      var v = p, z = v.next;
      v.next = null, d === null ? s = z : d.next = z, d = v;
      var U = e.alternate;
      U !== null && (U = U.updateQueue, p = U.lastBaseUpdate, p !== d && (p === null ? U.firstBaseUpdate = z : p.next = z, U.lastBaseUpdate = v));
    }
    if (s !== null) {
      var j = i.baseState;
      d = 0, U = z = v = null, p = s;
      do {
        var M = p.lane & -536870913, x = M !== p.lane;
        if (x ? (ce & M) === M : (a & M) === M) {
          M !== 0 && M === ga && (os = !0), U !== null && (U = U.next = {
            lane: 0,
            tag: p.tag,
            payload: p.payload,
            callback: null,
            next: null
          });
          e: {
            var V = e, W = p;
            M = t;
            var Se = n;
            switch (W.tag) {
              case 1:
                if (V = W.payload, typeof V == "function") {
                  j = V.call(Se, j, M);
                  break e;
                }
                j = V;
                break e;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = W.payload, M = typeof V == "function" ? V.call(Se, j, M) : V, M == null) break e;
                j = E({}, j, M);
                break e;
              case 2:
                fn = !0;
            }
          }
          M = p.callback, M !== null && (e.flags |= 64, x && (e.flags |= 8192), x = i.callbacks, x === null ? i.callbacks = [M] : x.push(M));
        } else
          x = {
            lane: M,
            tag: p.tag,
            payload: p.payload,
            callback: p.callback,
            next: null
          }, U === null ? (z = U = x, v = j) : U = U.next = x, d |= M;
        if (p = p.next, p === null) {
          if (p = i.shared.pending, p === null)
            break;
          x = p, p = x.next, x.next = null, i.lastBaseUpdate = x, i.shared.pending = null;
        }
      } while (!0);
      U === null && (v = j), i.baseState = v, i.firstBaseUpdate = z, i.lastBaseUpdate = U, s === null && (i.shared.lanes = 0), vn |= d, e.lanes = d, e.memoizedState = j;
    }
  }
  function Or(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function Rr(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Or(n[e], t);
  }
  var Sa = b(null), yi = b(0);
  function Ur(e, t) {
    e = en, L(yi, e), L(Sa, t), en = e | t.baseLanes;
  }
  function rs() {
    L(yi, en), L(Sa, Sa.current);
  }
  function fs() {
    en = yi.current, C(Sa), C(yi);
  }
  var mt = b(null), xt = null;
  function pn(e) {
    var t = e.alternate;
    L(Ne, Ne.current & 1), L(mt, e), xt === null && (t === null || Sa.current !== null || t.memoizedState !== null) && (xt = e);
  }
  function ds(e) {
    L(Ne, Ne.current), L(mt, e), xt === null && (xt = e);
  }
  function Cr(e) {
    e.tag === 22 ? (L(Ne, Ne.current), L(mt, e), xt === null && (xt = e)) : mn();
  }
  function mn() {
    L(Ne, Ne.current), L(mt, mt.current);
  }
  function gt(e) {
    C(mt), xt === e && (xt = null), C(Ne);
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
  var Zt = 0, le = null, ve = null, Le = null, bi = !1, Ea = !1, kn = !1, Si = 0, dl = 0, Ta = null, ug = 0;
  function Oe() {
    throw Error(o(321));
  }
  function hs(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!ht(e[n], t[n])) return !1;
    return !0;
  }
  function ps(e, t, n, a, i, s) {
    return Zt = s, le = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = e === null || e.memoizedState === null ? gf : Os, kn = !1, s = n(a, i), kn = !1, Ea && (s = Nr(
      t,
      n,
      a,
      i
    )), Dr(e), s;
  }
  function Dr(e) {
    D.H = ml;
    var t = ve !== null && ve.next !== null;
    if (Zt = 0, Le = ve = le = null, bi = !1, dl = 0, Ta = null, t) throw Error(o(300));
    e === null || qe || (e = e.dependencies, e !== null && ri(e) && (qe = !0));
  }
  function Nr(e, t, n, a) {
    le = e;
    var i = 0;
    do {
      if (Ea && (Ta = null), dl = 0, Ea = !1, 25 <= i) throw Error(o(301));
      if (i += 1, Le = ve = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      D.H = yf, s = t(n, a);
    } while (Ea);
    return s;
  }
  function sg() {
    var e = D.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? hl(t) : t, e = e.useState()[0], (ve !== null ? ve.memoizedState : null) !== e && (le.flags |= 1024), t;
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
    Zt = 0, Le = ve = le = null, Ea = !1, dl = Si = 0, Ta = null;
  }
  function tt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Le === null ? le.memoizedState = Le = e : Le = Le.next = e, Le;
  }
  function $e() {
    if (ve === null) {
      var e = le.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = ve.next;
    var t = Le === null ? le.memoizedState : Le.next;
    if (t !== null)
      Le = t, ve = e;
    else {
      if (e === null)
        throw le.alternate === null ? Error(o(467)) : Error(o(310));
      ve = e, e = {
        memoizedState: ve.memoizedState,
        baseState: ve.baseState,
        baseQueue: ve.baseQueue,
        queue: ve.queue,
        next: null
      }, Le === null ? le.memoizedState = Le = e : Le = Le.next = e;
    }
    return Le;
  }
  function Ei() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function hl(e) {
    var t = dl;
    return dl += 1, Ta === null && (Ta = []), e = Ar(Ta, e, t), t = le, (Le === null ? t.memoizedState : Le.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? gf : Os), e;
  }
  function Ti(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return hl(e);
      if (e.$$typeof === ne) return Fe(e);
    }
    throw Error(o(438, String(e)));
  }
  function vs(e) {
    var t = null, n = le.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = le.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Ei(), le.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = xe;
    return t.index++, n;
  }
  function kt(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function _i(e) {
    var t = $e();
    return bs(t, ve, e);
  }
  function bs(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = n;
    var i = e.baseQueue, s = a.pending;
    if (s !== null) {
      if (i !== null) {
        var d = i.next;
        i.next = s.next, s.next = d;
      }
      t.baseQueue = i = s, a.pending = null;
    }
    if (s = e.baseState, i === null) e.memoizedState = s;
    else {
      t = i.next;
      var p = d = null, v = null, z = t, U = !1;
      do {
        var j = z.lane & -536870913;
        if (j !== z.lane ? (ce & j) === j : (Zt & j) === j) {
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
            }), j === ga && (U = !0);
          else if ((Zt & M) === M) {
            z = z.next, M === ga && (U = !0);
            continue;
          } else
            j = {
              lane: 0,
              revertLane: z.revertLane,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }, v === null ? (p = v = j, d = s) : v = v.next = j, le.lanes |= M, vn |= M;
          j = z.action, kn && n(s, j), s = z.hasEagerState ? z.eagerState : n(s, j);
        } else
          M = {
            lane: j,
            revertLane: z.revertLane,
            gesture: z.gesture,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null
          }, v === null ? (p = v = M, d = s) : v = v.next = M, le.lanes |= j, vn |= j;
        z = z.next;
      } while (z !== null && z !== t);
      if (v === null ? d = s : v.next = p, !ht(s, e.memoizedState) && (qe = !0, U && (n = ya, n !== null)))
        throw n;
      e.memoizedState = s, e.baseState = d, e.baseQueue = v, a.lastRenderedState = s;
    }
    return i === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Ss(e) {
    var t = $e(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, i = n.pending, s = t.memoizedState;
    if (i !== null) {
      n.pending = null;
      var d = i = i.next;
      do
        s = e(s, d.action), d = d.next;
      while (d !== i);
      ht(s, t.memoizedState) || (qe = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
    }
    return [s, a];
  }
  function $r(e, t, n) {
    var a = le, i = $e(), s = re;
    if (s) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = t();
    var d = !ht(
      (ve || i).memoizedState,
      n
    );
    if (d && (i.memoizedState = n, qe = !0), i = i.queue, _s(Lr.bind(null, a, i, e), [
      e
    ]), i.getSnapshot !== t || d || Le !== null && Le.memoizedState.tag & 1) {
      if (a.flags |= 2048, _a(
        9,
        { destroy: void 0 },
        jr.bind(
          null,
          a,
          i,
          n,
          t
        ),
        null
      ), Te === null) throw Error(o(349));
      s || (Zt & 127) !== 0 || Hr(a, t, n);
    }
    return n;
  }
  function Hr(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = le.updateQueue, t === null ? (t = Ei(), le.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function jr(e, t, n, a) {
    t.value = n, t.getSnapshot = a, qr(t) && Br(e);
  }
  function Lr(e, t, n) {
    return n(function() {
      qr(t) && Br(e);
    });
  }
  function qr(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !ht(e, n);
    } catch {
      return !0;
    }
  }
  function Br(e) {
    var t = Ln(e, 2);
    t !== null && ct(t, e, 2);
  }
  function Es(e) {
    var t = tt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), kn) {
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
      lastRenderedReducer: kt,
      lastRenderedState: e
    }, t;
  }
  function Gr(e, t, n, a) {
    return e.baseState = n, bs(
      e,
      ve,
      typeof a == "function" ? a : kt
    );
  }
  function cg(e, t, n, a, i) {
    if (zi(e)) throw Error(o(485));
    if (e = t.action, e !== null) {
      var s = {
        payload: i,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(d) {
          s.listeners.push(d);
        }
      };
      D.T !== null ? n(!0) : s.isTransition = !1, a(s), n = t.pending, n === null ? (s.next = t.pending = s, Yr(t, s)) : (s.next = n.next, t.pending = n.next = s);
    }
  }
  function Yr(e, t) {
    var n = t.action, a = t.payload, i = e.state;
    if (t.isTransition) {
      var s = D.T, d = {};
      D.T = d;
      try {
        var p = n(i, a), v = D.S;
        v !== null && v(d, p), Xr(e, t, p);
      } catch (z) {
        Ts(e, t, z);
      } finally {
        s !== null && d.types !== null && (s.types = d.types), D.T = s;
      }
    } else
      try {
        s = n(i, a), Xr(e, t, s);
      } catch (z) {
        Ts(e, t, z);
      }
  }
  function Xr(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Vr(e, t, a);
      },
      function(a) {
        return Ts(e, t, a);
      }
    ) : Vr(e, t, n);
  }
  function Vr(e, t, n) {
    t.status = "fulfilled", t.value = n, Qr(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Yr(e, n)));
  }
  function Ts(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, Qr(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Qr(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Zr(e, t) {
    return t;
  }
  function kr(e, t) {
    if (re) {
      var n = Te.formState;
      if (n !== null) {
        e: {
          var a = le;
          if (re) {
            if (we) {
              t: {
                for (var i = we, s = Mt; i.nodeType !== 8; ) {
                  if (!s) {
                    i = null;
                    break t;
                  }
                  if (i = Ot(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break t;
                  }
                }
                s = i.data, i = s === "F!" || s === "F" ? i : null;
              }
              if (i) {
                we = Ot(
                  i.nextSibling
                ), a = i.data === "F!";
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
    }, n.queue = a, n = hf.bind(
      null,
      le,
      a
    ), a.dispatch = n, a = Es(!1), s = xs.bind(
      null,
      le,
      !1,
      a.queue
    ), a = tt(), i = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = i, n = cg.bind(
      null,
      le,
      i,
      s,
      n
    ), i.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function Kr(e) {
    var t = $e();
    return Jr(t, ve, e);
  }
  function Jr(e, t, n) {
    if (t = bs(
      e,
      t,
      Zr
    )[0], e = _i(kt)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = hl(t);
      } catch (d) {
        throw d === va ? hi : d;
      }
    else a = t;
    t = $e();
    var i = t.queue, s = i.dispatch;
    return n !== t.memoizedState && (le.flags |= 2048, _a(
      9,
      { destroy: void 0 },
      og.bind(null, i, n),
      null
    )), [a, s, e];
  }
  function og(e, t) {
    e.action = t;
  }
  function Fr(e) {
    var t = $e(), n = ve;
    if (n !== null)
      return Jr(t, n, e);
    $e(), t = t.memoizedState, n = $e();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function _a(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = le.updateQueue, t === null && (t = Ei(), le.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Wr() {
    return $e().memoizedState;
  }
  function Ai(e, t, n, a) {
    var i = tt();
    le.flags |= e, i.memoizedState = _a(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function wi(e, t, n, a) {
    var i = $e();
    a = a === void 0 ? null : a;
    var s = i.memoizedState.inst;
    ve !== null && a !== null && hs(a, ve.memoizedState.deps) ? i.memoizedState = _a(t, s, n, a) : (le.flags |= e, i.memoizedState = _a(
      1 | t,
      s,
      n,
      a
    ));
  }
  function Ir(e, t) {
    Ai(8390656, 8, e, t);
  }
  function _s(e, t) {
    wi(2048, 8, e, t);
  }
  function rg(e) {
    le.flags |= 4;
    var t = le.updateQueue;
    if (t === null)
      t = Ei(), le.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function Pr(e) {
    var t = $e().memoizedState;
    return rg({ ref: t, nextImpl: e }), function() {
      if ((pe & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function ef(e, t) {
    return wi(4, 2, e, t);
  }
  function tf(e, t) {
    return wi(4, 4, e, t);
  }
  function nf(e, t) {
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
  function af(e, t, n) {
    n = n != null ? n.concat([e]) : null, wi(4, 4, nf.bind(null, t, e), n);
  }
  function As() {
  }
  function lf(e, t) {
    var n = $e();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && hs(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function uf(e, t) {
    var n = $e();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && hs(t, a[1]))
      return a[0];
    if (a = e(), kn) {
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
    return n === void 0 || (Zt & 1073741824) !== 0 && (ce & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = sd(), le.lanes |= e, vn |= e, n);
  }
  function sf(e, t, n, a) {
    return ht(n, t) ? n : Sa.current !== null ? (e = ws(e, n, a), ht(e, t) || (qe = !0), e) : (Zt & 42) === 0 || (Zt & 1073741824) !== 0 && (ce & 261930) === 0 ? (qe = !0, e.memoizedState = n) : (e = sd(), le.lanes |= e, vn |= e, t);
  }
  function cf(e, t, n, a, i) {
    var s = B.p;
    B.p = s !== 0 && 8 > s ? s : 8;
    var d = D.T, p = {};
    D.T = p, xs(e, !1, t, n);
    try {
      var v = i(), z = D.S;
      if (z !== null && z(p, v), v !== null && typeof v == "object" && typeof v.then == "function") {
        var U = ig(
          v,
          a
        );
        pl(
          e,
          t,
          U,
          bt(e)
        );
      } else
        pl(
          e,
          t,
          a,
          bt(e)
        );
    } catch (j) {
      pl(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: j },
        bt()
      );
    } finally {
      B.p = s, d !== null && p.types !== null && (d.types = p.types), D.T = d;
    }
  }
  function fg() {
  }
  function zs(e, t, n, a) {
    if (e.tag !== 5) throw Error(o(476));
    var i = of(e).queue;
    cf(
      e,
      i,
      t,
      I,
      n === null ? fg : function() {
        return rf(e), n(a);
      }
    );
  }
  function of(e) {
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
        lastRenderedReducer: kt,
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
        lastRenderedReducer: kt,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function rf(e) {
    var t = of(e);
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
  function ff() {
    return $e().memoizedState;
  }
  function df() {
    return $e().memoizedState;
  }
  function dg(e) {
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
  function hg(e, t, n) {
    var a = bt();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, zi(e) ? pf(t, n) : (n = Qu(e, t, n, a), n !== null && (ct(n, e, a), mf(n, t, a)));
  }
  function hf(e, t, n) {
    var a = bt();
    pl(e, t, n, a);
  }
  function pl(e, t, n, a) {
    var i = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (zi(e)) pf(t, i);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var d = t.lastRenderedState, p = s(d, n);
          if (i.hasEagerState = !0, i.eagerState = p, ht(p, d))
            return ui(e, t, i, 0), Te === null && ii(), !1;
        } catch {
        } finally {
        }
      if (n = Qu(e, t, i, a), n !== null)
        return ct(n, e, a), mf(n, t, a), !0;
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
    return e === le || t !== null && t === le;
  }
  function pf(e, t) {
    Ea = bi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function mf(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, bo(e, n);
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
  var gf = {
    readContext: Fe,
    use: Ti,
    useCallback: function(e, t) {
      return tt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Fe,
    useEffect: Ir,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Ai(
        4194308,
        4,
        nf.bind(null, t, e),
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
      if (kn) {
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
        var i = n(t);
        if (kn) {
          an(!0);
          try {
            n(t);
          } finally {
            an(!1);
          }
        }
      } else i = t;
      return a.memoizedState = a.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, a.queue = e, e = e.dispatch = hg.bind(
        null,
        le,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = tt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Es(e);
      var t = e.queue, n = hf.bind(null, le, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: As,
    useDeferredValue: function(e, t) {
      var n = tt();
      return ws(n, e, t);
    },
    useTransition: function() {
      var e = Es(!1);
      return e = cf.bind(
        null,
        le,
        e.queue,
        !0,
        !1
      ), tt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = le, i = tt();
      if (re) {
        if (n === void 0)
          throw Error(o(407));
        n = n();
      } else {
        if (n = t(), Te === null)
          throw Error(o(349));
        (ce & 127) !== 0 || Hr(a, t, n);
      }
      i.memoizedState = n;
      var s = { value: n, getSnapshot: t };
      return i.queue = s, Ir(Lr.bind(null, a, s, e), [
        e
      ]), a.flags |= 2048, _a(
        9,
        { destroy: void 0 },
        jr.bind(
          null,
          a,
          s,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = tt(), t = Te.identifierPrefix;
      if (re) {
        var n = Ht, a = $t;
        n = (a & ~(1 << 32 - dt(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Si++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = ug++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Ms,
    useFormState: kr,
    useActionState: kr,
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
        le,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: vs,
    useCacheRefresh: function() {
      return tt().memoizedState = dg.bind(
        null,
        le
      );
    },
    useEffectEvent: function(e) {
      var t = tt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((pe & 2) !== 0)
          throw Error(o(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Os = {
    readContext: Fe,
    use: Ti,
    useCallback: lf,
    useContext: Fe,
    useEffect: _s,
    useImperativeHandle: af,
    useInsertionEffect: ef,
    useLayoutEffect: tf,
    useMemo: uf,
    useReducer: _i,
    useRef: Wr,
    useState: function() {
      return _i(kt);
    },
    useDebugValue: As,
    useDeferredValue: function(e, t) {
      var n = $e();
      return sf(
        n,
        ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = _i(kt)[0], t = $e().memoizedState;
      return [
        typeof e == "boolean" ? e : hl(e),
        t
      ];
    },
    useSyncExternalStore: $r,
    useId: ff,
    useHostTransitionStatus: Ms,
    useFormState: Kr,
    useActionState: Kr,
    useOptimistic: function(e, t) {
      var n = $e();
      return Gr(n, ve, e, t);
    },
    useMemoCache: vs,
    useCacheRefresh: df
  };
  Os.useEffectEvent = Pr;
  var yf = {
    readContext: Fe,
    use: Ti,
    useCallback: lf,
    useContext: Fe,
    useEffect: _s,
    useImperativeHandle: af,
    useInsertionEffect: ef,
    useLayoutEffect: tf,
    useMemo: uf,
    useReducer: Ss,
    useRef: Wr,
    useState: function() {
      return Ss(kt);
    },
    useDebugValue: As,
    useDeferredValue: function(e, t) {
      var n = $e();
      return ve === null ? ws(n, e, t) : sf(
        n,
        ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ss(kt)[0], t = $e().memoizedState;
      return [
        typeof e == "boolean" ? e : hl(e),
        t
      ];
    },
    useSyncExternalStore: $r,
    useId: ff,
    useHostTransitionStatus: Ms,
    useFormState: Fr,
    useActionState: Fr,
    useOptimistic: function(e, t) {
      var n = $e();
      return ve !== null ? Gr(n, ve, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: vs,
    useCacheRefresh: df
  };
  yf.useEffectEvent = Pr;
  function Rs(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : E({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Us = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = bt(), i = dn(a);
      i.payload = t, n != null && (i.callback = n), t = hn(e, i, a), t !== null && (ct(t, e, a), ol(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = bt(), i = dn(a);
      i.tag = 1, i.payload = t, n != null && (i.callback = n), t = hn(e, i, a), t !== null && (ct(t, e, a), ol(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = bt(), a = dn(n);
      a.tag = 2, t != null && (a.callback = t), t = hn(e, a, n), t !== null && (ct(t, e, n), ol(t, e, n));
    }
  };
  function vf(e, t, n, a, i, s, d) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, s, d) : t.prototype && t.prototype.isPureReactComponent ? !tl(n, a) || !tl(i, s) : !0;
  }
  function bf(e, t, n, a) {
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
      for (var i in e)
        n[i] === void 0 && (n[i] = e[i]);
    }
    return n;
  }
  function Sf(e) {
    li(e);
  }
  function Ef(e) {
    console.error(e);
  }
  function Tf(e) {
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
  function _f(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Cs(e, t, n) {
    return n = dn(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Mi(e, t);
    }, n;
  }
  function Af(e) {
    return e = dn(e), e.tag = 3, e;
  }
  function wf(e, t, n, a) {
    var i = n.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var s = a.value;
      e.payload = function() {
        return i(s);
      }, e.callback = function() {
        _f(t, n, a);
      };
    }
    var d = n.stateNode;
    d !== null && typeof d.componentDidCatch == "function" && (e.callback = function() {
      _f(t, n, a), typeof i != "function" && (bn === null ? bn = /* @__PURE__ */ new Set([this]) : bn.add(this));
      var p = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: p !== null ? p : ""
      });
    });
  }
  function pg(e, t, n, a, i) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && ma(
        t,
        n,
        i,
        !0
      ), n = mt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
            return xt === null ? qi() : n.alternate === null && Re === 0 && (Re = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, a === pi ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), ac(e, a, i)), !1;
          case 22:
            return n.flags |= 65536, a === pi ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), ac(e, a, i)), !1;
        }
        throw Error(o(435, n.tag));
      }
      return ac(e, a, i), qi(), !1;
    }
    if (re)
      return t = mt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, a !== Wu && (e = Error(o(422), { cause: a }), ll(At(e, n)))) : (a !== Wu && (t = Error(o(423), {
        cause: a
      }), ll(
        At(t, n)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, a = At(a, n), i = Cs(
        e.stateNode,
        a,
        i
      ), cs(e, i), Re !== 4 && (Re = 2)), !1;
    var s = Error(o(520), { cause: a });
    if (s = At(s, n), _l === null ? _l = [s] : _l.push(s), Re !== 4 && (Re = 2), t === null) return !0;
    a = At(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Cs(n.stateNode, a, e), cs(n, e), !1;
        case 1:
          if (t = n.type, s = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (bn === null || !bn.has(s))))
            return n.flags |= 65536, i &= -i, n.lanes |= i, i = Af(i), wf(
              i,
              e,
              n,
              a
            ), cs(n, i), !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Ds = Error(o(461)), qe = !1;
  function We(e, t, n, a) {
    t.child = e === null ? xr(t, null, n, a) : Zn(
      t,
      e.child,
      n,
      a
    );
  }
  function zf(e, t, n, a, i) {
    n = n.render;
    var s = t.ref;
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
      s,
      i
    ), p = ms(), e !== null && !qe ? (gs(e, t, i), Kt(e, t, i)) : (re && p && Ju(t), t.flags |= 1, We(e, t, a, i), t.child);
  }
  function Mf(e, t, n, a, i) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !Zu(s) && s.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = s, xf(
        e,
        t,
        s,
        a,
        i
      )) : (e = ci(
        n.type,
        null,
        a,
        t,
        t.mode,
        i
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !Gs(e, i)) {
      var d = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : tl, n(d, a) && e.ref === t.ref)
        return Kt(e, t, i);
    }
    return t.flags |= 1, e = Yt(s, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function xf(e, t, n, a, i) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (tl(s, a) && e.ref === t.ref)
        if (qe = !1, t.pendingProps = a = s, Gs(e, i))
          (e.flags & 131072) !== 0 && (qe = !0);
        else
          return t.lanes = e.lanes, Kt(e, t, i);
    }
    return Ns(
      e,
      t,
      n,
      a,
      i
    );
  }
  function Of(e, t, n, a) {
    var i = a.children, s = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, i = 0; a !== null; )
            i = i | a.lanes | a.childLanes, a = a.sibling;
          a = i & ~s;
        } else a = 0, t.child = null;
        return Rf(
          e,
          t,
          s,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && di(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? Ur(t, s) : rs(), Cr(t);
      else
        return a = t.lanes = 536870912, Rf(
          e,
          t,
          s !== null ? s.baseLanes | n : n,
          n,
          a
        );
    } else
      s !== null ? (di(t, s.cachePool), Ur(t, s), mn(), t.memoizedState = null) : (e !== null && di(t, null), rs(), mn());
    return We(e, t, i, n), t.child;
  }
  function gl(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Rf(e, t, n, a, i) {
    var s = ls();
    return s = s === null ? null : { parent: je._currentValue, pool: s }, t.memoizedState = {
      baseLanes: n,
      cachePool: s
    }, e !== null && di(t, null), rs(), Cr(t), e !== null && ma(e, t, a, !0), t.childLanes = i, null;
  }
  function xi(e, t) {
    return t = Ri(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Uf(e, t, n) {
    return Zn(t, e.child, null, n), e = xi(t, t.pendingProps), e.flags |= 2, gt(t), t.memoizedState = null, e;
  }
  function mg(e, t, n) {
    var a = t.pendingProps, i = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (re) {
        if (a.mode === "hidden")
          return e = xi(t, a), t.lanes = 536870912, gl(null, e);
        if (ds(t), (e = we) ? (e = Xd(
          e,
          Mt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: sn !== null ? { id: $t, overflow: Ht } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = hr(e), n.return = t, t.child = n, Je = t, we = null)) : e = null, e === null) throw on(t);
        return t.lanes = 536870912, null;
      }
      return xi(t, a);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var d = s.dehydrated;
      if (ds(t), i)
        if (t.flags & 256)
          t.flags &= -257, t = Uf(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (qe || ma(e, t, n, !1), i = (n & e.childLanes) !== 0, qe || i) {
        if (a = Te, a !== null && (d = So(a, n), d !== 0 && d !== s.retryLane))
          throw s.retryLane = d, Ln(e, d), ct(a, e, d), Ds;
        qi(), t = Uf(
          e,
          t,
          n
        );
      } else
        e = s.treeContext, we = Ot(d.nextSibling), Je = t, re = !0, cn = null, Mt = !1, e !== null && gr(t, e), t = xi(t, a), t.flags |= 4096;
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
  function Ns(e, t, n, a, i) {
    return Yn(t), n = ps(
      e,
      t,
      n,
      a,
      void 0,
      i
    ), a = ms(), e !== null && !qe ? (gs(e, t, i), Kt(e, t, i)) : (re && a && Ju(t), t.flags |= 1, We(e, t, n, i), t.child);
  }
  function Cf(e, t, n, a, i, s) {
    return Yn(t), t.updateQueue = null, n = Nr(
      t,
      a,
      n,
      i
    ), Dr(e), a = ms(), e !== null && !qe ? (gs(e, t, s), Kt(e, t, s)) : (re && a && Ju(t), t.flags |= 1, We(e, t, n, s), t.child);
  }
  function Df(e, t, n, a, i) {
    if (Yn(t), t.stateNode === null) {
      var s = fa, d = n.contextType;
      typeof d == "object" && d !== null && (s = Fe(d)), s = new n(a, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = Us, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = a, s.state = t.memoizedState, s.refs = {}, us(t), d = n.contextType, s.context = typeof d == "object" && d !== null ? Fe(d) : fa, s.state = t.memoizedState, d = n.getDerivedStateFromProps, typeof d == "function" && (Rs(
        t,
        n,
        d,
        a
      ), s.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (d = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), d !== s.state && Us.enqueueReplaceState(s, s.state, null), fl(t, a, s, i), rl(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      s = t.stateNode;
      var p = t.memoizedProps, v = Kn(n, p);
      s.props = v;
      var z = s.context, U = n.contextType;
      d = fa, typeof U == "object" && U !== null && (d = Fe(U));
      var j = n.getDerivedStateFromProps;
      U = typeof j == "function" || typeof s.getSnapshotBeforeUpdate == "function", p = t.pendingProps !== p, U || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (p || z !== d) && bf(
        t,
        s,
        a,
        d
      ), fn = !1;
      var M = t.memoizedState;
      s.state = M, fl(t, a, s, i), rl(), z = t.memoizedState, p || M !== z || fn ? (typeof j == "function" && (Rs(
        t,
        n,
        j,
        a
      ), z = t.memoizedState), (v = fn || vf(
        t,
        n,
        v,
        a,
        M,
        z,
        d
      )) ? (U || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = z), s.props = a, s.state = z, s.context = d, a = v) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      s = t.stateNode, ss(e, t), d = t.memoizedProps, U = Kn(n, d), s.props = U, j = t.pendingProps, M = s.context, z = n.contextType, v = fa, typeof z == "object" && z !== null && (v = Fe(z)), p = n.getDerivedStateFromProps, (z = typeof p == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (d !== j || M !== v) && bf(
        t,
        s,
        a,
        v
      ), fn = !1, M = t.memoizedState, s.state = M, fl(t, a, s, i), rl();
      var x = t.memoizedState;
      d !== j || M !== x || fn || e !== null && e.dependencies !== null && ri(e.dependencies) ? (typeof p == "function" && (Rs(
        t,
        n,
        p,
        a
      ), x = t.memoizedState), (U = fn || vf(
        t,
        n,
        U,
        a,
        M,
        x,
        v
      ) || e !== null && e.dependencies !== null && ri(e.dependencies)) ? (z || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(a, x, v), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        a,
        x,
        v
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = x), s.props = a, s.state = x, s.context = v, a = U) : (typeof s.componentDidUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return s = a, Oi(e, t), a = (t.flags & 128) !== 0, s || a ? (s = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && a ? (t.child = Zn(
      t,
      e.child,
      null,
      i
    ), t.child = Zn(
      t,
      null,
      n,
      i
    )) : We(e, t, n, i), t.memoizedState = s.state, e = t.child) : e = Kt(
      e,
      t,
      i
    ), e;
  }
  function Nf(e, t, n, a) {
    return Bn(), t.flags |= 256, We(e, t, n, a), t.child;
  }
  var $s = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Hs(e) {
    return { baseLanes: e, cachePool: Tr() };
  }
  function js(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= vt), e;
  }
  function $f(e, t, n) {
    var a = t.pendingProps, i = !1, s = (t.flags & 128) !== 0, d;
    if ((d = s) || (d = e !== null && e.memoizedState === null ? !1 : (Ne.current & 2) !== 0), d && (i = !0, t.flags &= -129), d = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (re) {
        if (i ? pn(t) : mn(), (e = we) ? (e = Xd(
          e,
          Mt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: sn !== null ? { id: $t, overflow: Ht } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = hr(e), n.return = t, t.child = n, Je = t, we = null)) : e = null, e === null) throw on(t);
        return bc(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var p = a.children;
      return a = a.fallback, i ? (mn(), i = t.mode, p = Ri(
        { mode: "hidden", children: p },
        i
      ), a = qn(
        a,
        i,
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
      if (s)
        t.flags & 256 ? (pn(t), t.flags &= -257, t = qs(
          e,
          t,
          n
        )) : t.memoizedState !== null ? (mn(), t.child = e.child, t.flags |= 128, t = null) : (mn(), p = a.fallback, i = t.mode, a = Ri(
          { mode: "visible", children: a.children },
          i
        ), p = qn(
          p,
          i,
          n,
          null
        ), p.flags |= 2, a.return = t, p.return = t, a.sibling = p, t.child = a, Zn(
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
        if (d = Te, d !== null && (a = So(d, n), a !== 0 && a !== v.retryLane))
          throw v.retryLane = a, Ln(e, a), ct(d, e, a), Ds;
        vc(p) || qi(), t = qs(
          e,
          t,
          n
        );
      } else
        vc(p) ? (t.flags |= 192, t.child = e.child, t = null) : (e = v.treeContext, we = Ot(
          p.nextSibling
        ), Je = t, re = !0, cn = null, Mt = !1, e !== null && gr(t, e), t = Ls(
          t,
          a.children
        ), t.flags |= 4096);
      return t;
    }
    return i ? (mn(), p = a.fallback, i = t.mode, v = e.child, z = v.sibling, a = Yt(v, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = v.subtreeFlags & 65011712, z !== null ? p = Yt(
      z,
      p
    ) : (p = qn(
      p,
      i,
      n,
      null
    ), p.flags |= 2), p.return = t, a.return = t, a.sibling = p, t.child = a, gl(null, a), a = t.child, p = e.child.memoizedState, p === null ? p = Hs(n) : (i = p.cachePool, i !== null ? (v = je._currentValue, i = i.parent !== v ? { parent: v, pool: v } : i) : i = Tr(), p = {
      baseLanes: p.baseLanes | n,
      cachePool: i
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
    return Zn(t, e.child, null, n), e = Ls(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Hf(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), es(e.return, t, n);
  }
  function Bs(e, t, n, a, i, s) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: i,
      treeForkCount: s
    } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = a, d.tail = n, d.tailMode = i, d.treeForkCount = s);
  }
  function jf(e, t, n) {
    var a = t.pendingProps, i = a.revealOrder, s = a.tail;
    a = a.children;
    var d = Ne.current, p = (d & 2) !== 0;
    if (p ? (d = d & 1 | 2, t.flags |= 128) : d &= 1, L(Ne, d), We(e, t, a, n), a = re ? al : 0, !p && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Hf(e, n, t);
        else if (e.tag === 19)
          Hf(e, n, t);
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
    switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null; )
          e = n.alternate, e !== null && vi(e) === null && (i = n), n = n.sibling;
        n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Bs(
          t,
          !1,
          i,
          n,
          s,
          a
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && vi(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = n, n = i, i = e;
        }
        Bs(
          t,
          !0,
          n,
          null,
          s,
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
  function gg(e, t, n) {
    switch (t.tag) {
      case 3:
        ke(t, t.stateNode.containerInfo), rn(t, je, e.memoizedState.cache), Bn();
        break;
      case 27:
      case 5:
        Ya(t);
        break;
      case 4:
        ke(t, t.stateNode.containerInfo);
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
          return a.dehydrated !== null ? (pn(t), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? $f(e, t, n) : (pn(t), e = Kt(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        pn(t);
        break;
      case 19:
        var i = (e.flags & 128) !== 0;
        if (a = (n & t.childLanes) !== 0, a || (ma(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), i) {
          if (a)
            return jf(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), L(Ne, Ne.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Of(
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
  function Lf(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        qe = !0;
      else {
        if (!Gs(e, n) && (t.flags & 128) === 0)
          return qe = !1, gg(
            e,
            t,
            n
          );
        qe = (e.flags & 131072) !== 0;
      }
    else
      qe = !1, re && (t.flags & 1048576) !== 0 && mr(t, al, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Vn(t.elementType), t.type = e, typeof e == "function")
            Zu(e) ? (a = Kn(e, a), t.tag = 1, t = Df(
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
              var i = e.$$typeof;
              if (i === ee) {
                t.tag = 11, t = zf(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (i === te) {
                t.tag = 14, t = Mf(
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
        return a = t.type, i = Kn(
          a,
          t.pendingProps
        ), Df(
          e,
          t,
          a,
          i,
          n
        );
      case 3:
        e: {
          if (ke(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          a = t.pendingProps;
          var s = t.memoizedState;
          i = s.element, ss(e, t), fl(t, a, null, n);
          var d = t.memoizedState;
          if (a = d.cache, rn(t, je, a), a !== s.cache && ts(
            t,
            [je],
            n,
            !0
          ), rl(), a = d.element, s.isDehydrated)
            if (s = {
              element: a,
              isDehydrated: !1,
              cache: d.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = Nf(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== i) {
              i = At(
                Error(o(424)),
                t
              ), ll(i), t = Nf(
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
              for (we = Ot(e.firstChild), Je = t, re = !0, cn = null, Mt = !0, n = xr(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 4096, n = n.sibling;
            }
          else {
            if (Bn(), a === i) {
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
        return Oi(e, t), e === null ? (n = Jd(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : re || (n = t.type, e = t.pendingProps, a = Zi(
          P.current
        ).createElement(n), a[Ke] = t, a[nt] = e, Ie(a, n, e), Qe(a), t.stateNode = a) : t.memoizedState = Jd(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Ya(t), e === null && re && (a = t.stateNode = Zd(
          t.type,
          t.pendingProps,
          P.current
        ), Je = t, Mt = !0, i = we, _n(t.type) ? (Sc = i, we = Ot(a.firstChild)) : we = i), We(
          e,
          t,
          t.pendingProps.children,
          n
        ), Oi(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && re && ((i = a = we) && (a = Zg(
          a,
          t.type,
          t.pendingProps,
          Mt
        ), a !== null ? (t.stateNode = a, Je = t, we = Ot(a.firstChild), Mt = !1, i = !0) : i = !1), i || on(t)), Ya(t), i = t.type, s = t.pendingProps, d = e !== null ? e.memoizedProps : null, a = s.children, mc(i, s) ? a = null : d !== null && mc(i, d) && (t.flags |= 32), t.memoizedState !== null && (i = ps(
          e,
          t,
          sg,
          null,
          null,
          n
        ), Ul._currentValue = i), Oi(e, t), We(e, t, a, n), t.child;
      case 6:
        return e === null && re && ((e = n = we) && (n = kg(
          n,
          t.pendingProps,
          Mt
        ), n !== null ? (t.stateNode = n, Je = t, we = null, e = !0) : e = !1), e || on(t)), null;
      case 13:
        return $f(e, t, n);
      case 4:
        return ke(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Zn(
          t,
          null,
          a,
          n
        ) : We(e, t, a, n), t.child;
      case 11:
        return zf(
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
        return i = t.type._context, a = t.pendingProps.children, Yn(t), i = Fe(i), a = a(i), t.flags |= 1, We(e, t, a, n), t.child;
      case 14:
        return Mf(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return xf(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return jf(e, t, n);
      case 31:
        return mg(e, t, n);
      case 22:
        return Of(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Yn(t), a = Fe(je), e === null ? (i = ls(), i === null && (i = Te, s = ns(), i.pooledCache = s, s.refCount++, s !== null && (i.pooledCacheLanes |= n), i = s), t.memoizedState = { parent: a, cache: i }, us(t), rn(t, je, i)) : ((e.lanes & n) !== 0 && (ss(e, t), fl(t, null, null, n), rl()), i = e.memoizedState, s = t.memoizedState, i.parent !== a ? (i = { parent: a, cache: a }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), rn(t, je, a)) : (a = s.cache, rn(t, je, a), a !== i.cache && ts(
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
  function Ys(e, t, n, a, i) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (fd()) e.flags |= 8192;
        else
          throw Qn = pi, is;
    } else e.flags &= -16777217;
  }
  function qf(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !eh(t))
      if (fd()) e.flags |= 8192;
      else
        throw Qn = pi, is;
  }
  function Ui(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? yo() : 536870912, e.lanes |= t, Ma |= t);
  }
  function yl(e, t) {
    if (!re)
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
      for (var i = e.child; i !== null; )
        n |= i.lanes | i.childLanes, a |= i.subtreeFlags & 65011712, a |= i.flags & 65011712, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        n |= i.lanes | i.childLanes, a |= i.subtreeFlags, a |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function yg(e, t, n) {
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
        var i = t.type, s = t.memoizedState;
        return e === null ? (Jt(t), s !== null ? (ze(t), qf(t, s)) : (ze(t), Ys(
          t,
          i,
          null,
          a,
          n
        ))) : s ? s !== e.memoizedState ? (Jt(t), ze(t), qf(t, s)) : (ze(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Jt(t), ze(t), Ys(
          t,
          i,
          e,
          a,
          n
        )), null;
      case 27:
        if (Yl(t), n = P.current, i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Jt(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return ze(t), null;
          }
          e = q.current, pa(t) ? yr(t) : (e = Zd(i, a, n), t.stateNode = e, Jt(t));
        }
        return ze(t), null;
      case 5:
        if (Yl(t), i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Jt(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return ze(t), null;
          }
          if (s = q.current, pa(t))
            yr(t);
          else {
            var d = Zi(
              P.current
            );
            switch (s) {
              case 1:
                s = d.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                s = d.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    s = d.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    s = d.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    s = d.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof a.is == "string" ? d.createElement("select", {
                      is: a.is
                    }) : d.createElement("select"), a.multiple ? s.multiple = !0 : a.size && (s.size = a.size);
                    break;
                  default:
                    s = typeof a.is == "string" ? d.createElement(i, { is: a.is }) : d.createElement(i);
                }
            }
            s[Ke] = t, s[nt] = a;
            e: for (d = t.child; d !== null; ) {
              if (d.tag === 5 || d.tag === 6)
                s.appendChild(d.stateNode);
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
            t.stateNode = s;
            e: switch (Ie(s, i, a), i) {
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
            if (e = t.stateNode, n = t.memoizedProps, a = null, i = Je, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  a = i.memoizedProps;
              }
            e[Ke] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || $d(e.nodeValue, n)), e || on(t, !0);
          } else
            e = Zi(e).createTextNode(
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
          if (i = pa(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(o(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(o(317));
              i[Ke] = t;
            } else
              Bn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ze(t), i = !1;
          } else
            i = Iu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return t.flags & 256 ? (gt(t), t) : (gt(t), null);
        }
        return gt(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, i = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (i = a.alternate.memoizedState.cachePool.pool), s = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (s = a.memoizedState.cachePool.pool), s !== i && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Ui(t, t.updateQueue), ze(t), null);
      case 4:
        return De(), e === null && rc(t.stateNode.containerInfo), ze(t), null;
      case 10:
        return Qt(t.type), ze(t), null;
      case 19:
        if (C(Ne), a = t.memoizedState, a === null) return ze(t), null;
        if (i = (t.flags & 128) !== 0, s = a.rendering, s === null)
          if (i) yl(a, !1);
          else {
            if (Re !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = vi(e), s !== null) {
                  for (t.flags |= 128, yl(a, !1), e = s.updateQueue, t.updateQueue = e, Ui(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    dr(n, e), n = n.sibling;
                  return L(
                    Ne,
                    Ne.current & 1 | 2
                  ), re && Xt(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && rt() > Hi && (t.flags |= 128, i = !0, yl(a, !1), t.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = vi(s), e !== null) {
              if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Ui(t, e), yl(a, !0), a.tail === null && a.tailMode === "hidden" && !s.alternate && !re)
                return ze(t), null;
            } else
              2 * rt() - a.renderingStartTime > Hi && n !== 536870912 && (t.flags |= 128, i = !0, yl(a, !1), t.lanes = 4194304);
          a.isBackwards ? (s.sibling = t.child, t.child = s) : (e = a.last, e !== null ? e.sibling = s : t.child = s, a.last = s);
        }
        return a.tail !== null ? (e = a.tail, a.rendering = e, a.tail = e.sibling, a.renderingStartTime = rt(), e.sibling = null, n = Ne.current, L(
          Ne,
          i ? n & 1 | 2 : n & 1
        ), re && Xt(t, a.treeForkCount), e) : (ze(t), null);
      case 22:
      case 23:
        return gt(t), fs(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (ze(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ze(t), n = t.updateQueue, n !== null && Ui(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && C(Xn), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Qt(je), ze(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function vg(e, t) {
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
        return C(Ne), null;
      case 4:
        return De(), null;
      case 10:
        return Qt(t.type), null;
      case 22:
      case 23:
        return gt(t), fs(), e !== null && C(Xn), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Qt(je), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Bf(e, t) {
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
        C(Ne);
        break;
      case 10:
        Qt(t.type);
        break;
      case 22:
      case 23:
        gt(t), fs(), e !== null && C(Xn);
        break;
      case 24:
        Qt(je);
    }
  }
  function vl(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var i = a.next;
        n = i;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var s = n.create, d = n.inst;
            a = s(), d.destroy = a;
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (p) {
      ye(t, t.return, p);
    }
  }
  function gn(e, t, n) {
    try {
      var a = t.updateQueue, i = a !== null ? a.lastEffect : null;
      if (i !== null) {
        var s = i.next;
        a = s;
        do {
          if ((a.tag & e) === e) {
            var d = a.inst, p = d.destroy;
            if (p !== void 0) {
              d.destroy = void 0, i = t;
              var v = n, z = p;
              try {
                z();
              } catch (U) {
                ye(
                  i,
                  v,
                  U
                );
              }
            }
          }
          a = a.next;
        } while (a !== s);
      }
    } catch (U) {
      ye(t, t.return, U);
    }
  }
  function Gf(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Rr(t, n);
      } catch (a) {
        ye(e, e.return, a);
      }
    }
  }
  function Yf(e, t, n) {
    n.props = Kn(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      ye(e, t, a);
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
    } catch (i) {
      ye(e, t, i);
    }
  }
  function jt(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (i) {
          ye(e, t, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (i) {
          ye(e, t, i);
        }
      else n.current = null;
  }
  function Xf(e) {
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
    } catch (i) {
      ye(e, e.return, i);
    }
  }
  function Xs(e, t, n) {
    try {
      var a = e.stateNode;
      Bg(a, e.type, n, t), a[nt] = t;
    } catch (i) {
      ye(e, e.return, i);
    }
  }
  function Vf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && _n(e.type) || e.tag === 4;
  }
  function Vs(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Vf(e.return)) return null;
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
  function Qf(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, i = t.attributes; i.length; )
        t.removeAttributeNode(i[0]);
      Ie(t, a, n), t[Ke] = e, t[nt] = n;
    } catch (s) {
      ye(e, e.return, s);
    }
  }
  var Ft = !1, Be = !1, Zs = !1, Zf = typeof WeakSet == "function" ? WeakSet : Set, Ze = null;
  function bg(e, t) {
    if (e = e.containerInfo, hc = Pi, e = ar(e), qu(e)) {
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
            var i = a.anchorOffset, s = a.focusNode;
            a = a.focusOffset;
            try {
              n.nodeType, s.nodeType;
            } catch {
              n = null;
              break e;
            }
            var d = 0, p = -1, v = -1, z = 0, U = 0, j = e, M = null;
            t: for (; ; ) {
              for (var x; j !== n || i !== 0 && j.nodeType !== 3 || (p = d + i), j !== s || a !== 0 && j.nodeType !== 3 || (v = d + a), j.nodeType === 3 && (d += j.nodeValue.length), (x = j.firstChild) !== null; )
                M = j, j = x;
              for (; ; ) {
                if (j === e) break t;
                if (M === n && ++z === i && (p = d), M === s && ++U === a && (v = d), (x = j.nextSibling) !== null) break;
                j = M, M = j.parentNode;
              }
              j = x;
            }
            n = p === -1 || v === -1 ? null : { start: p, end: v };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (pc = { focusedElem: e, selectionRange: n }, Pi = !1, Ze = t; Ze !== null; )
      if (t = Ze, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, Ze = e;
      else
        for (; Ze !== null; ) {
          switch (t = Ze, s = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (n = 0; n < e.length; n++)
                  i = e[n], i.ref.impl = i.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && s !== null) {
                e = void 0, n = t, i = s.memoizedProps, s = s.memoizedState, a = n.stateNode;
                try {
                  var V = Kn(
                    n.type,
                    i
                  );
                  e = a.getSnapshotBeforeUpdate(
                    V,
                    s
                  ), a.__reactInternalSnapshotBeforeUpdate = e;
                } catch (W) {
                  ye(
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
            e.return = t.return, Ze = e;
            break;
          }
          Ze = t.return;
        }
  }
  function kf(e, t, n) {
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
              ye(n, n.return, d);
            }
          else {
            var i = Kn(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                i,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (d) {
              ye(
                n,
                n.return,
                d
              );
            }
          }
        a & 64 && Gf(n), a & 512 && bl(n, n.return);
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
            Rr(e, t);
          } catch (d) {
            ye(n, n.return, d);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Qf(n);
      case 26:
      case 5:
        It(e, n), t === null && a & 4 && Xf(n), a & 512 && bl(n, n.return);
        break;
      case 12:
        It(e, n);
        break;
      case 31:
        It(e, n), a & 4 && Ff(e, n);
        break;
      case 13:
        It(e, n), a & 4 && Wf(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = xg.bind(
          null,
          n
        ), Kg(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || Ft, !a) {
          t = t !== null && t.memoizedState !== null || Be, i = Ft;
          var s = Be;
          Ft = a, (Be = t) && !s ? Pt(
            e,
            n,
            (n.subtreeFlags & 8772) !== 0
          ) : It(e, n), Ft = i, Be = s;
        }
        break;
      case 30:
        break;
      default:
        It(e, n);
    }
  }
  function Kf(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Kf(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Tu(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Me = null, lt = !1;
  function Wt(e, t, n) {
    for (n = n.child; n !== null; )
      Jf(e, t, n), n = n.sibling;
  }
  function Jf(e, t, n) {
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
        var a = Me, i = lt;
        _n(n.type) && (Me = n.stateNode, lt = !1), Wt(
          e,
          t,
          n
        ), xl(n.stateNode), Me = a, lt = i;
        break;
      case 5:
        Be || jt(n, t);
      case 6:
        if (a = Me, i = lt, Me = null, Wt(
          e,
          t,
          n
        ), Me = a, lt = i, Me !== null)
          if (lt)
            try {
              (Me.nodeType === 9 ? Me.body : Me.nodeName === "HTML" ? Me.ownerDocument.body : Me).removeChild(n.stateNode);
            } catch (s) {
              ye(
                n,
                t,
                s
              );
            }
          else
            try {
              Me.removeChild(n.stateNode);
            } catch (s) {
              ye(
                n,
                t,
                s
              );
            }
        break;
      case 18:
        Me !== null && (lt ? (e = Me, Gd(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), $a(e)) : Gd(Me, n.stateNode));
        break;
      case 4:
        a = Me, i = lt, Me = n.stateNode.containerInfo, lt = !0, Wt(
          e,
          t,
          n
        ), Me = a, lt = i;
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
        Be || (jt(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && Yf(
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
  function Ff(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        $a(e);
      } catch (n) {
        ye(t, t.return, n);
      }
    }
  }
  function Wf(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        $a(e);
      } catch (n) {
        ye(t, t.return, n);
      }
  }
  function Sg(e) {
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
    var n = Sg(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var i = Og.bind(null, e, a);
        a.then(i, i);
      }
    });
  }
  function it(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = n[a], s = e, d = t, p = d;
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
        Jf(s, d, i), Me = null, lt = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        If(t, e), t = t.sibling;
  }
  var Ct = null;
  function If(e, t) {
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
        var i = Ct;
        if (it(t, e), ut(e), a & 512 && (Be || n === null || jt(n, n.return)), a & 4) {
          var s = n !== null ? n.memoizedState : null;
          if (a = e.memoizedState, n === null)
            if (a === null)
              if (e.stateNode === null) {
                e: {
                  a = e.type, n = e.memoizedProps, i = i.ownerDocument || i;
                  t: switch (a) {
                    case "title":
                      s = i.getElementsByTagName("title")[0], (!s || s[Za] || s[Ke] || s.namespaceURI === "http://www.w3.org/2000/svg" || s.hasAttribute("itemprop")) && (s = i.createElement(a), i.head.insertBefore(
                        s,
                        i.querySelector("head > title")
                      )), Ie(s, a, n), s[Ke] = e, Qe(s), a = s;
                      break e;
                    case "link":
                      var d = Id(
                        "link",
                        "href",
                        i
                      ).get(a + (n.href || ""));
                      if (d) {
                        for (var p = 0; p < d.length; p++)
                          if (s = d[p], s.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && s.getAttribute("rel") === (n.rel == null ? null : n.rel) && s.getAttribute("title") === (n.title == null ? null : n.title) && s.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                            d.splice(p, 1);
                            break t;
                          }
                      }
                      s = i.createElement(a), Ie(s, a, n), i.head.appendChild(s);
                      break;
                    case "meta":
                      if (d = Id(
                        "meta",
                        "content",
                        i
                      ).get(a + (n.content || ""))) {
                        for (p = 0; p < d.length; p++)
                          if (s = d[p], s.getAttribute("content") === (n.content == null ? null : "" + n.content) && s.getAttribute("name") === (n.name == null ? null : n.name) && s.getAttribute("property") === (n.property == null ? null : n.property) && s.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && s.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                            d.splice(p, 1);
                            break t;
                          }
                      }
                      s = i.createElement(a), Ie(s, a, n), i.head.appendChild(s);
                      break;
                    default:
                      throw Error(o(468, a));
                  }
                  s[Ke] = e, Qe(s), a = s;
                }
                e.stateNode = a;
              } else
                Pd(
                  i,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = Wd(
                i,
                a,
                e.memoizedProps
              );
          else
            s !== a ? (s === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : s.count--, a === null ? Pd(
              i,
              e.type,
              e.stateNode
            ) : Wd(
              i,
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
          i = e.stateNode;
          try {
            la(i, "");
          } catch (V) {
            ye(e, e.return, V);
          }
        }
        a & 4 && e.stateNode != null && (i = e.memoizedProps, Xs(
          e,
          i,
          n !== null ? n.memoizedProps : i
        )), a & 1024 && (Zs = !0);
        break;
      case 6:
        if (it(t, e), ut(e), a & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          a = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = a;
          } catch (V) {
            ye(e, e.return, V);
          }
        }
        break;
      case 3:
        if (Ji = null, i = Ct, Ct = ki(t.containerInfo), it(t, e), Ct = i, ut(e), a & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            $a(t.containerInfo);
          } catch (V) {
            ye(e, e.return, V);
          }
        Zs && (Zs = !1, Pf(e));
        break;
      case 4:
        a = Ct, Ct = ki(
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
        i = e.memoizedState !== null;
        var v = n !== null && n.memoizedState !== null, z = Ft, U = Be;
        if (Ft = z || i, Be = U || v, it(t, e), Be = U, Ft = z, ut(e), a & 8192)
          e: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (n === null || v || Ft || Be || Jn(e)), n = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (n === null) {
                v = n = t;
                try {
                  if (s = v.stateNode, i)
                    d = s.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none";
                  else {
                    p = v.stateNode;
                    var j = v.memoizedProps.style, M = j != null && j.hasOwnProperty("display") ? j.display : null;
                    p.style.display = M == null || typeof M == "boolean" ? "" : ("" + M).trim();
                  }
                } catch (V) {
                  ye(v, v.return, V);
                }
              }
            } else if (t.tag === 6) {
              if (n === null) {
                v = t;
                try {
                  v.stateNode.nodeValue = i ? "" : v.memoizedProps;
                } catch (V) {
                  ye(v, v.return, V);
                }
              }
            } else if (t.tag === 18) {
              if (n === null) {
                v = t;
                try {
                  var x = v.stateNode;
                  i ? Yd(x, !0) : Yd(v.stateNode, !1);
                } catch (V) {
                  ye(v, v.return, V);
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
          if (Vf(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var i = n.stateNode, s = Vs(e);
            Ci(e, s, i);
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
      } catch (U) {
        ye(e, e.return, U);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Pf(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Pf(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function It(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        kf(e, t.alternate, t), t = t.sibling;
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
          typeof n.componentWillUnmount == "function" && Yf(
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
      var a = t.alternate, i = e, s = t, d = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Pt(
            i,
            s,
            n
          ), vl(4, s);
          break;
        case 1:
          if (Pt(
            i,
            s,
            n
          ), a = s, i = a.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (z) {
              ye(a, a.return, z);
            }
          if (a = s, i = a.updateQueue, i !== null) {
            var p = a.stateNode;
            try {
              var v = i.shared.hiddenCallbacks;
              if (v !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < v.length; i++)
                  Or(v[i], p);
            } catch (z) {
              ye(a, a.return, z);
            }
          }
          n && d & 64 && Gf(s), bl(s, s.return);
          break;
        case 27:
          Qf(s);
        case 26:
        case 5:
          Pt(
            i,
            s,
            n
          ), n && a === null && d & 4 && Xf(s), bl(s, s.return);
          break;
        case 12:
          Pt(
            i,
            s,
            n
          );
          break;
        case 31:
          Pt(
            i,
            s,
            n
          ), n && d & 4 && Ff(i, s);
          break;
        case 13:
          Pt(
            i,
            s,
            n
          ), n && d & 4 && Wf(i, s);
          break;
        case 22:
          s.memoizedState === null && Pt(
            i,
            s,
            n
          ), bl(s, s.return);
          break;
        case 30:
          break;
        default:
          Pt(
            i,
            s,
            n
          );
      }
      t = t.sibling;
    }
  }
  function ks(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && il(n));
  }
  function Ks(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && il(e));
  }
  function Dt(e, t, n, a) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        ed(
          e,
          t,
          n,
          a
        ), t = t.sibling;
  }
  function ed(e, t, n, a) {
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Dt(
          e,
          t,
          n,
          a
        ), i & 2048 && vl(9, t);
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
        ), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && il(e)));
        break;
      case 12:
        if (i & 2048) {
          Dt(
            e,
            t,
            n,
            a
          ), e = t.stateNode;
          try {
            var s = t.memoizedProps, d = s.id, p = s.onPostCommit;
            typeof p == "function" && p(
              d,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (v) {
            ye(t, t.return, v);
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
        s = t.stateNode, d = t.alternate, t.memoizedState !== null ? s._visibility & 2 ? Dt(
          e,
          t,
          n,
          a
        ) : Sl(e, t) : s._visibility & 2 ? Dt(
          e,
          t,
          n,
          a
        ) : (s._visibility |= 2, Aa(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), i & 2048 && ks(d, t);
        break;
      case 24:
        Dt(
          e,
          t,
          n,
          a
        ), i & 2048 && Ks(t.alternate, t);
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
  function Aa(e, t, n, a, i) {
    for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, d = t, p = n, v = a, z = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          Aa(
            s,
            d,
            p,
            v,
            i
          ), vl(8, d);
          break;
        case 23:
          break;
        case 22:
          var U = d.stateNode;
          d.memoizedState !== null ? U._visibility & 2 ? Aa(
            s,
            d,
            p,
            v,
            i
          ) : Sl(
            s,
            d
          ) : (U._visibility |= 2, Aa(
            s,
            d,
            p,
            v,
            i
          )), i && z & 2048 && ks(
            d.alternate,
            d
          );
          break;
        case 24:
          Aa(
            s,
            d,
            p,
            v,
            i
          ), i && z & 2048 && Ks(d.alternate, d);
          break;
        default:
          Aa(
            s,
            d,
            p,
            v,
            i
          );
      }
      t = t.sibling;
    }
  }
  function Sl(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, i = a.flags;
        switch (a.tag) {
          case 22:
            Sl(n, a), i & 2048 && ks(
              a.alternate,
              a
            );
            break;
          case 24:
            Sl(n, a), i & 2048 && Ks(a.alternate, a);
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
        td(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function td(e, t, n) {
    switch (e.tag) {
      case 26:
        wa(
          e,
          t,
          n
        ), e.flags & El && e.memoizedState !== null && uy(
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
        Ct = ki(e.stateNode.containerInfo), wa(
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
  function nd(e) {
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
          Ze = a, ld(
            a,
            e
          );
        }
      nd(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        ad(e), e = e.sibling;
  }
  function ad(e) {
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
          Ze = a, ld(
            a,
            e
          );
        }
      nd(e);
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
  function ld(e, t) {
    for (; Ze !== null; ) {
      var n = Ze;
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
      if (a = n.child, a !== null) a.return = n, Ze = a;
      else
        e: for (n = e; Ze !== null; ) {
          a = Ze;
          var i = a.sibling, s = a.return;
          if (Kf(a), a === n) {
            Ze = null;
            break e;
          }
          if (i !== null) {
            i.return = s, Ze = i;
            break e;
          }
          Ze = s;
        }
    }
  }
  var Eg = {
    getCacheForType: function(e) {
      var t = Fe(je), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return Fe(je).controller.signal;
    }
  }, Tg = typeof WeakMap == "function" ? WeakMap : Map, pe = 0, Te = null, ue = null, ce = 0, ge = 0, yt = null, yn = !1, za = !1, Js = !1, en = 0, Re = 0, vn = 0, Fn = 0, Fs = 0, vt = 0, Ma = 0, _l = null, st = null, Ws = !1, $i = 0, id = 0, Hi = 1 / 0, ji = null, bn = null, Xe = 0, Sn = null, xa = null, tn = 0, Is = 0, Ps = null, ud = null, Al = 0, ec = null;
  function bt() {
    return (pe & 2) !== 0 && ce !== 0 ? ce & -ce : D.T !== null ? uc() : Eo();
  }
  function sd() {
    if (vt === 0)
      if ((ce & 536870912) === 0 || re) {
        var e = Ql;
        Ql <<= 1, (Ql & 3932160) === 0 && (Ql = 262144), vt = e;
      } else vt = 536870912;
    return e = mt.current, e !== null && (e.flags |= 32), vt;
  }
  function ct(e, t, n) {
    (e === Te && (ge === 2 || ge === 9) || e.cancelPendingCommit !== null) && (Oa(e, 0), En(
      e,
      ce,
      vt,
      !1
    )), Qa(e, n), ((pe & 2) === 0 || e !== Te) && (e === Te && ((pe & 2) === 0 && (Fn |= n), Re === 4 && En(
      e,
      ce,
      vt,
      !1
    )), Lt(e));
  }
  function cd(e, t, n) {
    if ((pe & 6) !== 0) throw Error(o(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Va(e, t), i = a ? wg(e, t) : nc(e, t, !0), s = a;
    do {
      if (i === 0) {
        za && !a && En(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, s && !_g(n)) {
          i = nc(e, t, !1), s = !1;
          continue;
        }
        if (i === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var d = 0;
          else
            d = e.pendingLanes & -536870913, d = d !== 0 ? d : d & 536870912 ? 536870912 : 0;
          if (d !== 0) {
            t = d;
            e: {
              var p = e;
              i = _l;
              var v = p.current.memoizedState.isDehydrated;
              if (v && (Oa(p, d).flags |= 256), d = nc(
                p,
                d,
                !1
              ), d !== 2) {
                if (Js && !v) {
                  p.errorRecoveryDisabledLanes |= s, Fn |= s, i = 4;
                  break e;
                }
                s = st, st = i, s !== null && (st === null ? st = s : st.push.apply(
                  st,
                  s
                ));
              }
              i = d;
            }
            if (s = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          Oa(e, 0), En(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, s = i, s) {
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
          if ((t & 62914560) === t && (i = $i + 300 - rt(), 10 < i)) {
            if (En(
              a,
              t,
              vt,
              !yn
            ), kl(a, 0, !0) !== 0) break e;
            tn = t, a.timeoutHandle = qd(
              od.bind(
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
                s,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          od(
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
            s,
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
  function od(e, t, n, a, i, s, d, p, v, z, U, j, M, x) {
    if (e.timeoutHandle = -1, j = t.subtreeFlags, j & 8192 || (j & 16785408) === 16785408) {
      j = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Bt
      }, td(
        t,
        s,
        j
      );
      var V = (s & 62914560) === s ? $i - rt() : (s & 4194048) === s ? id - rt() : 0;
      if (V = sy(
        j,
        V
      ), V !== null) {
        tn = s, e.cancelPendingCommit = V(
          yd.bind(
            null,
            e,
            t,
            s,
            n,
            a,
            i,
            d,
            p,
            v,
            U,
            j,
            null,
            M,
            x
          )
        ), En(e, s, d, !z);
        return;
      }
    }
    yd(
      e,
      t,
      s,
      n,
      a,
      i,
      d,
      p,
      v
    );
  }
  function _g(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var i = n[a], s = i.getSnapshot;
          i = i.value;
          try {
            if (!ht(s(), i)) return !1;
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
    for (var i = t; 0 < i; ) {
      var s = 31 - dt(i), d = 1 << s;
      a[s] = -1, i &= ~d;
    }
    n !== 0 && vo(e, n, t);
  }
  function Li() {
    return (pe & 6) === 0 ? (wl(0), !1) : !0;
  }
  function tc() {
    if (ue !== null) {
      if (ge === 0)
        var e = ue.return;
      else
        e = ue, Vt = Gn = null, ys(e), ba = null, sl = 0, e = ue;
      for (; e !== null; )
        Bf(e.alternate, e), e = e.return;
      ue = null;
    }
  }
  function Oa(e, t) {
    var n = e.timeoutHandle;
    n !== -1 && (e.timeoutHandle = -1, Xg(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), tn = 0, tc(), Te = e, ue = n = Yt(e.current, null), ce = t, ge = 0, yt = null, yn = !1, za = Va(e, t), Js = !1, Ma = vt = Fs = Fn = vn = Re = 0, st = _l = null, Ws = !1, (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var i = 31 - dt(a), s = 1 << i;
        t |= e[i], a &= ~s;
      }
    return en = t, ii(), n;
  }
  function rd(e, t) {
    le = null, D.H = ml, t === va || t === hi ? (t = wr(), ge = 3) : t === is ? (t = wr(), ge = 4) : ge = t === Ds ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, yt = t, ue === null && (Re = 1, Mi(
      e,
      At(t, e.current)
    ));
  }
  function fd() {
    var e = mt.current;
    return e === null ? !0 : (ce & 4194048) === ce ? xt === null : (ce & 62914560) === ce || (ce & 536870912) !== 0 ? e === xt : !1;
  }
  function dd() {
    var e = D.H;
    return D.H = ml, e === null ? ml : e;
  }
  function hd() {
    var e = D.A;
    return D.A = Eg, e;
  }
  function qi() {
    Re = 4, yn || (ce & 4194048) !== ce && mt.current !== null || (za = !0), (vn & 134217727) === 0 && (Fn & 134217727) === 0 || Te === null || En(
      Te,
      ce,
      vt,
      !1
    );
  }
  function nc(e, t, n) {
    var a = pe;
    pe |= 2;
    var i = dd(), s = hd();
    (Te !== e || ce !== t) && (ji = null, Oa(e, t)), t = !1;
    var d = Re;
    e: do
      try {
        if (ge !== 0 && ue !== null) {
          var p = ue, v = yt;
          switch (ge) {
            case 8:
              tc(), d = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              mt.current === null && (t = !0);
              var z = ge;
              if (ge = 0, yt = null, Ra(e, p, v, z), n && za) {
                d = 0;
                break e;
              }
              break;
            default:
              z = ge, ge = 0, yt = null, Ra(e, p, v, z);
          }
        }
        Ag(), d = Re;
        break;
      } catch (U) {
        rd(e, U);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Vt = Gn = null, pe = a, D.H = i, D.A = s, ue === null && (Te = null, ce = 0, ii()), d;
  }
  function Ag() {
    for (; ue !== null; ) pd(ue);
  }
  function wg(e, t) {
    var n = pe;
    pe |= 2;
    var a = dd(), i = hd();
    Te !== e || ce !== t ? (ji = null, Hi = rt() + 500, Oa(e, t)) : za = Va(
      e,
      t
    );
    e: do
      try {
        if (ge !== 0 && ue !== null) {
          t = ue;
          var s = yt;
          t: switch (ge) {
            case 1:
              ge = 0, yt = null, Ra(e, t, s, 1);
              break;
            case 2:
            case 9:
              if (_r(s)) {
                ge = 0, yt = null, md(t);
                break;
              }
              t = function() {
                ge !== 2 && ge !== 9 || Te !== e || (ge = 7), Lt(e);
              }, s.then(t, t);
              break e;
            case 3:
              ge = 7;
              break e;
            case 4:
              ge = 5;
              break e;
            case 7:
              _r(s) ? (ge = 0, yt = null, md(t)) : (ge = 0, yt = null, Ra(e, t, s, 7));
              break;
            case 5:
              var d = null;
              switch (ue.tag) {
                case 26:
                  d = ue.memoizedState;
                case 5:
                case 27:
                  var p = ue;
                  if (d ? eh(d) : p.stateNode.complete) {
                    ge = 0, yt = null;
                    var v = p.sibling;
                    if (v !== null) ue = v;
                    else {
                      var z = p.return;
                      z !== null ? (ue = z, Bi(z)) : ue = null;
                    }
                    break t;
                  }
              }
              ge = 0, yt = null, Ra(e, t, s, 5);
              break;
            case 6:
              ge = 0, yt = null, Ra(e, t, s, 6);
              break;
            case 8:
              tc(), Re = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        zg();
        break;
      } catch (U) {
        rd(e, U);
      }
    while (!0);
    return Vt = Gn = null, D.H = a, D.A = i, pe = n, ue !== null ? 0 : (Te = null, ce = 0, ii(), Re);
  }
  function zg() {
    for (; ue !== null && !Jp(); )
      pd(ue);
  }
  function pd(e) {
    var t = Lf(e.alternate, e, en);
    e.memoizedProps = e.pendingProps, t === null ? Bi(e) : ue = t;
  }
  function md(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Cf(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ce
        );
        break;
      case 11:
        t = Cf(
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
        Bf(n, t), t = ue = dr(t, en), t = Lf(n, t, en);
    }
    e.memoizedProps = e.pendingProps, t === null ? Bi(e) : ue = t;
  }
  function Ra(e, t, n, a) {
    Vt = Gn = null, ys(t), ba = null, sl = 0;
    var i = t.return;
    try {
      if (pg(
        e,
        i,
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
    } catch (s) {
      if (i !== null) throw ue = i, s;
      Re = 1, Mi(
        e,
        At(n, e.current)
      ), ue = null;
      return;
    }
    t.flags & 32768 ? (re || a === 1 ? e = !0 : za || (ce & 536870912) !== 0 ? e = !1 : (yn = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = mt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), gd(t, e)) : Bi(t);
  }
  function Bi(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        gd(
          t,
          yn
        );
        return;
      }
      e = t.return;
      var n = yg(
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
  function gd(e, t) {
    do {
      var n = vg(e.alternate, e);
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
  function yd(e, t, n, a, i, s, d, p, v) {
    e.cancelPendingCommit = null;
    do
      Gi();
    while (Xe !== 0);
    if ((pe & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (s = t.lanes | t.childLanes, s |= Vu, im(
        e,
        n,
        s,
        d,
        p,
        v
      ), e === Te && (ue = Te = null, ce = 0), xa = t, Sn = e, tn = n, Is = s, Ps = i, ud = a, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Rg(Xl, function() {
        return Td(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
        a = D.T, D.T = null, i = B.p, B.p = 2, d = pe, pe |= 4;
        try {
          bg(e, t, n);
        } finally {
          pe = d, B.p = i, D.T = a;
        }
      }
      Xe = 1, vd(), bd(), Sd();
    }
  }
  function vd() {
    if (Xe === 1) {
      Xe = 0;
      var e = Sn, t = xa, n = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || n) {
        n = D.T, D.T = null;
        var a = B.p;
        B.p = 2;
        var i = pe;
        pe |= 4;
        try {
          If(t, e);
          var s = pc, d = ar(e.containerInfo), p = s.focusedElem, v = s.selectionRange;
          if (d !== p && p && p.ownerDocument && nr(
            p.ownerDocument.documentElement,
            p
          )) {
            if (v !== null && qu(p)) {
              var z = v.start, U = v.end;
              if (U === void 0 && (U = z), "selectionStart" in p)
                p.selectionStart = z, p.selectionEnd = Math.min(
                  U,
                  p.value.length
                );
              else {
                var j = p.ownerDocument || document, M = j && j.defaultView || window;
                if (M.getSelection) {
                  var x = M.getSelection(), V = p.textContent.length, W = Math.min(v.start, V), Se = v.end === void 0 ? W : Math.min(v.end, V);
                  !x.extend && W > Se && (d = Se, Se = W, W = d);
                  var T = tr(
                    p,
                    W
                  ), S = tr(
                    p,
                    Se
                  );
                  if (T && S && (x.rangeCount !== 1 || x.anchorNode !== T.node || x.anchorOffset !== T.offset || x.focusNode !== S.node || x.focusOffset !== S.offset)) {
                    var w = j.createRange();
                    w.setStart(T.node, T.offset), x.removeAllRanges(), W > Se ? (x.addRange(w), x.extend(S.node, S.offset)) : (w.setEnd(S.node, S.offset), x.addRange(w));
                  }
                }
              }
            }
            for (j = [], x = p; x = x.parentNode; )
              x.nodeType === 1 && j.push({
                element: x,
                left: x.scrollLeft,
                top: x.scrollTop
              });
            for (typeof p.focus == "function" && p.focus(), p = 0; p < j.length; p++) {
              var $ = j[p];
              $.element.scrollLeft = $.left, $.element.scrollTop = $.top;
            }
          }
          Pi = !!hc, pc = hc = null;
        } finally {
          pe = i, B.p = a, D.T = n;
        }
      }
      e.current = t, Xe = 2;
    }
  }
  function bd() {
    if (Xe === 2) {
      Xe = 0;
      var e = Sn, t = xa, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = D.T, D.T = null;
        var a = B.p;
        B.p = 2;
        var i = pe;
        pe |= 4;
        try {
          kf(e, t.alternate, t);
        } finally {
          pe = i, B.p = a, D.T = n;
        }
      }
      Xe = 3;
    }
  }
  function Sd() {
    if (Xe === 4 || Xe === 3) {
      Xe = 0, Fp();
      var e = Sn, t = xa, n = tn, a = ud;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Xe = 5 : (Xe = 0, xa = Sn = null, Ed(e, e.pendingLanes));
      var i = e.pendingLanes;
      if (i === 0 && (bn = null), Su(n), t = t.stateNode, ft && typeof ft.onCommitFiberRoot == "function")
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
        t = D.T, i = B.p, B.p = 2, D.T = null;
        try {
          for (var s = e.onRecoverableError, d = 0; d < a.length; d++) {
            var p = a[d];
            s(p.value, {
              componentStack: p.stack
            });
          }
        } finally {
          D.T = t, B.p = i;
        }
      }
      (tn & 3) !== 0 && Gi(), Lt(e), i = e.pendingLanes, (n & 261930) !== 0 && (i & 42) !== 0 ? e === ec ? Al++ : (Al = 0, ec = e) : Al = 0, wl(0);
    }
  }
  function Ed(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, il(t)));
  }
  function Gi() {
    return vd(), bd(), Sd(), Td();
  }
  function Td() {
    if (Xe !== 5) return !1;
    var e = Sn, t = Is;
    Is = 0;
    var n = Su(tn), a = D.T, i = B.p;
    try {
      B.p = 32 > n ? 32 : n, D.T = null, n = Ps, Ps = null;
      var s = Sn, d = tn;
      if (Xe = 0, xa = Sn = null, tn = 0, (pe & 6) !== 0) throw Error(o(331));
      var p = pe;
      if (pe |= 4, ad(s.current), ed(
        s,
        s.current,
        d,
        n
      ), pe = p, wl(0, !1), ft && typeof ft.onPostCommitFiberRoot == "function")
        try {
          ft.onPostCommitFiberRoot(Xa, s);
        } catch {
        }
      return !0;
    } finally {
      B.p = i, D.T = a, Ed(e, t);
    }
  }
  function _d(e, t, n) {
    t = At(n, t), t = Cs(e.stateNode, t, 2), e = hn(e, t, 2), e !== null && (Qa(e, 2), Lt(e));
  }
  function ye(e, t, n) {
    if (e.tag === 3)
      _d(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          _d(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (bn === null || !bn.has(a))) {
            e = At(n, e), n = Af(2), a = hn(t, n, 2), a !== null && (wf(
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
      a = e.pingCache = new Tg();
      var i = /* @__PURE__ */ new Set();
      a.set(t, i);
    } else
      i = a.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), a.set(t, i));
    i.has(n) || (Js = !0, i.add(n), e = Mg.bind(null, e, t, n), t.then(e, e));
  }
  function Mg(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Te === e && (ce & n) === n && (Re === 4 || Re === 3 && (ce & 62914560) === ce && 300 > rt() - $i ? (pe & 2) === 0 && Oa(e, 0) : Fs |= n, Ma === ce && (Ma = 0)), Lt(e);
  }
  function Ad(e, t) {
    t === 0 && (t = yo()), e = Ln(e, t), e !== null && (Qa(e, t), Lt(e));
  }
  function xg(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Ad(e, n);
  }
  function Og(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, i = e.memoizedState;
        i !== null && (n = i.retryLane);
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
    a !== null && a.delete(t), Ad(e, n);
  }
  function Rg(e, t) {
    return gu(e, t);
  }
  var Yi = null, Ua = null, lc = !1, Xi = !1, ic = !1, Tn = 0;
  function Lt(e) {
    e !== Ua && e.next === null && (Ua === null ? Yi = Ua = e : Ua = Ua.next = e), Xi = !0, lc || (lc = !0, Cg());
  }
  function wl(e, t) {
    if (!ic && Xi) {
      ic = !0;
      do
        for (var n = !1, a = Yi; a !== null; ) {
          if (e !== 0) {
            var i = a.pendingLanes;
            if (i === 0) var s = 0;
            else {
              var d = a.suspendedLanes, p = a.pingedLanes;
              s = (1 << 31 - dt(42 | e) + 1) - 1, s &= i & ~(d & ~p), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (n = !0, xd(a, s));
          } else
            s = ce, s = kl(
              a,
              a === Te ? s : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (s & 3) === 0 || Va(a, s) || (n = !0, xd(a, s));
          a = a.next;
        }
      while (n);
      ic = !1;
    }
  }
  function Ug() {
    wd();
  }
  function wd() {
    Xi = lc = !1;
    var e = 0;
    Tn !== 0 && Yg() && (e = Tn);
    for (var t = rt(), n = null, a = Yi; a !== null; ) {
      var i = a.next, s = zd(a, t);
      s === 0 ? (a.next = null, n === null ? Yi = i : n.next = i, i === null && (Ua = n)) : (n = a, (e !== 0 || (s & 3) !== 0) && (Xi = !0)), a = i;
    }
    Xe !== 0 && Xe !== 5 || wl(e), Tn !== 0 && (Tn = 0);
  }
  function zd(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var d = 31 - dt(s), p = 1 << d, v = i[d];
      v === -1 ? ((p & n) === 0 || (p & a) !== 0) && (i[d] = lm(p, t)) : v <= t && (e.expiredLanes |= p), s &= ~p;
    }
    if (t = Te, n = ce, n = kl(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (ge === 2 || ge === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && yu(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Va(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && yu(a), Su(n)) {
        case 2:
        case 8:
          n = mo;
          break;
        case 32:
          n = Xl;
          break;
        case 268435456:
          n = go;
          break;
        default:
          n = Xl;
      }
      return a = Md.bind(null, e), n = gu(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && yu(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Md(e, t) {
    if (Xe !== 0 && Xe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Gi() && e.callbackNode !== n)
      return null;
    var a = ce;
    return a = kl(
      e,
      e === Te ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (cd(e, a, t), zd(e, rt()), e.callbackNode != null && e.callbackNode === n ? Md.bind(null, e) : null);
  }
  function xd(e, t) {
    if (Gi()) return null;
    cd(e, t, !0);
  }
  function Cg() {
    Vg(function() {
      (pe & 6) !== 0 ? gu(
        po,
        Ug
      ) : wd();
    });
  }
  function uc() {
    if (Tn === 0) {
      var e = ga;
      e === 0 && (e = Vl, Vl <<= 1, (Vl & 261888) === 0 && (Vl = 256)), Tn = e;
    }
    return Tn;
  }
  function Od(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Wl("" + e);
  }
  function Rd(e, t) {
    var n = t.ownerDocument.createElement("input");
    return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
  }
  function Dg(e, t, n, a, i) {
    if (t === "submit" && n && n.stateNode === i) {
      var s = Od(
        (i[nt] || null).action
      ), d = a.submitter;
      d && (t = (t = d[nt] || null) ? Od(t.formAction) : d.getAttribute("formAction"), t !== null && (s = t, d = null));
      var p = new ti(
        "action",
        "action",
        null,
        a,
        i
      );
      e.push({
        event: p,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Tn !== 0) {
                  var v = d ? Rd(i, d) : new FormData(i);
                  zs(
                    n,
                    {
                      pending: !0,
                      data: v,
                      method: i.method,
                      action: s
                    },
                    null,
                    v
                  );
                }
              } else
                typeof s == "function" && (p.preventDefault(), v = d ? Rd(i, d) : new FormData(i), zs(
                  n,
                  {
                    pending: !0,
                    data: v,
                    method: i.method,
                    action: s
                  },
                  s,
                  v
                ));
            },
            currentTarget: i
          }
        ]
      });
    }
  }
  for (var sc = 0; sc < Xu.length; sc++) {
    var cc = Xu[sc], Ng = cc.toLowerCase(), $g = cc[0].toUpperCase() + cc.slice(1);
    Ut(
      Ng,
      "on" + $g
    );
  }
  Ut(ur, "onAnimationEnd"), Ut(sr, "onAnimationIteration"), Ut(cr, "onAnimationStart"), Ut("dblclick", "onDoubleClick"), Ut("focusin", "onFocus"), Ut("focusout", "onBlur"), Ut(Wm, "onTransitionRun"), Ut(Im, "onTransitionStart"), Ut(Pm, "onTransitionCancel"), Ut(or, "onTransitionEnd"), na("onMouseEnter", ["mouseout", "mouseover"]), na("onMouseLeave", ["mouseout", "mouseover"]), na("onPointerEnter", ["pointerout", "pointerover"]), na("onPointerLeave", ["pointerout", "pointerover"]), Nn(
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
  ), Hg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(zl)
  );
  function Ud(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], i = a.event;
      a = a.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var d = a.length - 1; 0 <= d; d--) {
            var p = a[d], v = p.instance, z = p.currentTarget;
            if (p = p.listener, v !== s && i.isPropagationStopped())
              break e;
            s = p, i.currentTarget = z;
            try {
              s(i);
            } catch (U) {
              li(U);
            }
            i.currentTarget = null, s = v;
          }
        else
          for (d = 0; d < a.length; d++) {
            if (p = a[d], v = p.instance, z = p.currentTarget, p = p.listener, v !== s && i.isPropagationStopped())
              break e;
            s = p, i.currentTarget = z;
            try {
              s(i);
            } catch (U) {
              li(U);
            }
            i.currentTarget = null, s = v;
          }
      }
    }
  }
  function se(e, t) {
    var n = t[Eu];
    n === void 0 && (n = t[Eu] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (Cd(t, e, 2, !1), n.add(a));
  }
  function oc(e, t, n) {
    var a = 0;
    t && (a |= 4), Cd(
      n,
      e,
      a,
      t
    );
  }
  var Vi = "_reactListening" + Math.random().toString(36).slice(2);
  function rc(e) {
    if (!e[Vi]) {
      e[Vi] = !0, Ao.forEach(function(n) {
        n !== "selectionchange" && (Hg.has(n) || oc(n, !1, e), oc(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Vi] || (t[Vi] = !0, oc("selectionchange", !1, t));
    }
  }
  function Cd(e, t, n, a) {
    switch (sh(t)) {
      case 2:
        var i = ry;
        break;
      case 8:
        i = fy;
        break;
      default:
        i = wc;
    }
    n = i.bind(
      null,
      t,
      n,
      e
    ), i = void 0, !Ru || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), a ? i !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: i
    }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
      passive: i
    }) : e.addEventListener(t, n, !1);
  }
  function fc(e, t, n, a, i) {
    var s = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var d = a.tag;
        if (d === 3 || d === 4) {
          var p = a.stateNode.containerInfo;
          if (p === i) break;
          if (d === 4)
            for (d = a.return; d !== null; ) {
              var v = d.tag;
              if ((v === 3 || v === 4) && d.stateNode.containerInfo === i)
                return;
              d = d.return;
            }
          for (; p !== null; ) {
            if (d = Pn(p), d === null) return;
            if (v = d.tag, v === 5 || v === 6 || v === 26 || v === 27) {
              a = s = d;
              continue e;
            }
            p = p.parentNode;
          }
        }
        a = a.return;
      }
    Ho(function() {
      var z = s, U = xu(n), j = [];
      e: {
        var M = rr.get(e);
        if (M !== void 0) {
          var x = ti, V = e;
          switch (e) {
            case "keypress":
              if (Pl(n) === 0) break e;
            case "keydown":
            case "keyup":
              x = Om;
              break;
            case "focusin":
              V = "focus", x = Nu;
              break;
            case "focusout":
              V = "blur", x = Nu;
              break;
            case "beforeblur":
            case "afterblur":
              x = Nu;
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
              x = qo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              x = ym;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              x = Cm;
              break;
            case ur:
            case sr:
            case cr:
              x = Sm;
              break;
            case or:
              x = Nm;
              break;
            case "scroll":
            case "scrollend":
              x = mm;
              break;
            case "wheel":
              x = Hm;
              break;
            case "copy":
            case "cut":
            case "paste":
              x = Tm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              x = Go;
              break;
            case "toggle":
            case "beforetoggle":
              x = Lm;
          }
          var W = (t & 4) !== 0, Se = !W && (e === "scroll" || e === "scrollend"), T = W ? M !== null ? M + "Capture" : null : M;
          W = [];
          for (var S = z, w; S !== null; ) {
            var $ = S;
            if (w = $.stateNode, $ = $.tag, $ !== 5 && $ !== 26 && $ !== 27 || w === null || T === null || ($ = Ka(S, T), $ != null && W.push(
              Ml(S, $, w)
            )), Se) break;
            S = S.return;
          }
          0 < W.length && (M = new x(
            M,
            V,
            null,
            n,
            U
          ), j.push({ event: M, listeners: W }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (M = e === "mouseover" || e === "pointerover", x = e === "mouseout" || e === "pointerout", M && n !== Mu && (V = n.relatedTarget || n.fromElement) && (Pn(V) || V[In]))
            break e;
          if ((x || M) && (M = U.window === U ? U : (M = U.ownerDocument) ? M.defaultView || M.parentWindow : window, x ? (V = n.relatedTarget || n.toElement, x = z, V = V ? Pn(V) : null, V !== null && (Se = f(V), W = V.tag, V !== Se || W !== 5 && W !== 27 && W !== 6) && (V = null)) : (x = null, V = z), x !== V)) {
            if (W = qo, $ = "onMouseLeave", T = "onMouseEnter", S = "mouse", (e === "pointerout" || e === "pointerover") && (W = Go, $ = "onPointerLeave", T = "onPointerEnter", S = "pointer"), Se = x == null ? M : ka(x), w = V == null ? M : ka(V), M = new W(
              $,
              S + "leave",
              x,
              n,
              U
            ), M.target = Se, M.relatedTarget = w, $ = null, Pn(U) === z && (W = new W(
              T,
              S + "enter",
              V,
              n,
              U
            ), W.target = w, W.relatedTarget = Se, $ = W), Se = $, x && V)
              t: {
                for (W = jg, T = x, S = V, w = 0, $ = T; $; $ = W($))
                  w++;
                $ = 0;
                for (var k = S; k; k = W(k))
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
            x !== null && Dd(
              j,
              M,
              x,
              W,
              !1
            ), V !== null && Se !== null && Dd(
              j,
              Se,
              V,
              W,
              !0
            );
          }
        }
        e: {
          if (M = z ? ka(z) : window, x = M.nodeName && M.nodeName.toLowerCase(), x === "select" || x === "input" && M.type === "file")
            var fe = Jo;
          else if (ko(M))
            if (Fo)
              fe = Km;
            else {
              fe = Zm;
              var Q = Qm;
            }
          else
            x = M.nodeName, !x || x.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? z && zu(z.elementType) && (fe = Jo) : fe = km;
          if (fe && (fe = fe(e, z))) {
            Ko(
              j,
              fe,
              n,
              U
            );
            break e;
          }
          Q && Q(e, M, z), e === "focusout" && z && M.type === "number" && z.memoizedProps.value != null && wu(M, "number", M.value);
        }
        switch (Q = z ? ka(z) : window, e) {
          case "focusin":
            (ko(Q) || Q.contentEditable === "true") && (ca = Q, Bu = z, nl = null);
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
            Gu = !1, lr(j, n, U);
            break;
          case "selectionchange":
            if (Fm) break;
          case "keydown":
          case "keyup":
            lr(j, n, U);
        }
        var ie;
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
          sa ? Qo(e, n) && (oe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (oe = "onCompositionStart");
        oe && (Yo && n.locale !== "ko" && (sa || oe !== "onCompositionStart" ? oe === "onCompositionEnd" && sa && (ie = jo()) : (un = U, Uu = "value" in un ? un.value : un.textContent, sa = !0)), Q = Qi(z, oe), 0 < Q.length && (oe = new Bo(
          oe,
          e,
          null,
          n,
          U
        ), j.push({ event: oe, listeners: Q }), ie ? oe.data = ie : (ie = Zo(n), ie !== null && (oe.data = ie)))), (ie = Bm ? Gm(e, n) : Ym(e, n)) && (oe = Qi(z, "onBeforeInput"), 0 < oe.length && (Q = new Bo(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          U
        ), j.push({
          event: Q,
          listeners: oe
        }), Q.data = ie)), Dg(
          j,
          e,
          z,
          n,
          U
        );
      }
      Ud(j, t);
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
      var i = e, s = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || s === null || (i = Ka(e, n), i != null && a.unshift(
        Ml(e, i, s)
      ), i = Ka(e, t), i != null && a.push(
        Ml(e, i, s)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function jg(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Dd(e, t, n, a, i) {
    for (var s = t._reactName, d = []; n !== null && n !== a; ) {
      var p = n, v = p.alternate, z = p.stateNode;
      if (p = p.tag, v !== null && v === a) break;
      p !== 5 && p !== 26 && p !== 27 || z === null || (v = z, i ? (z = Ka(n, s), z != null && d.unshift(
        Ml(n, z, v)
      )) : i || (z = Ka(n, s), z != null && d.push(
        Ml(n, z, v)
      ))), n = n.return;
    }
    d.length !== 0 && e.push({ event: t, listeners: d });
  }
  var Lg = /\r\n?/g, qg = /\u0000|\uFFFD/g;
  function Nd(e) {
    return (typeof e == "string" ? e : "" + e).replace(Lg, `
`).replace(qg, "");
  }
  function $d(e, t) {
    return t = Nd(t), Nd(e) === t;
  }
  function be(e, t, n, a, i, s) {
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
        No(e, a, s);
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
          typeof s == "function" && (n === "formAction" ? (t !== "input" && be(e, t, "name", i.name, i, null), be(
            e,
            t,
            "formEncType",
            i.formEncType,
            i,
            null
          ), be(
            e,
            t,
            "formMethod",
            i.formMethod,
            i,
            null
          ), be(
            e,
            t,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (be(e, t, "encType", i.encType, i, null), be(e, t, "method", i.method, i, null), be(e, t, "target", i.target, i, null)));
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
            if (i.children != null) throw Error(o(60));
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
        (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = hm.get(n) || n, Kl(e, n, a));
    }
  }
  function dc(e, t, n, a, i, s) {
    switch (n) {
      case "style":
        No(e, a, s);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (n = a.__html, n != null) {
            if (i.children != null) throw Error(o(60));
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
        if (!wo.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), t = n.slice(2, i ? n.length - 7 : void 0), s = e[nt] || null, s = s != null ? s[n] : null, typeof s == "function" && e.removeEventListener(t, s, i), typeof a == "function")) {
              typeof s != "function" && s !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, a, i);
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
        var a = !1, i = !1, s;
        for (s in n)
          if (n.hasOwnProperty(s)) {
            var d = n[s];
            if (d != null)
              switch (s) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  be(e, t, s, d, n, null);
              }
          }
        i && be(e, t, "srcSet", n.srcSet, n, null), a && be(e, t, "src", n.src, n, null);
        return;
      case "input":
        se("invalid", e);
        var p = s = d = i = null, v = null, z = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var U = n[a];
            if (U != null)
              switch (a) {
                case "name":
                  i = U;
                  break;
                case "type":
                  d = U;
                  break;
                case "checked":
                  v = U;
                  break;
                case "defaultChecked":
                  z = U;
                  break;
                case "value":
                  s = U;
                  break;
                case "defaultValue":
                  p = U;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (U != null)
                    throw Error(o(137, t));
                  break;
                default:
                  be(e, t, a, U, n, null);
              }
          }
        Ro(
          e,
          s,
          p,
          v,
          z,
          d,
          i,
          !1
        );
        return;
      case "select":
        se("invalid", e), a = d = s = null;
        for (i in n)
          if (n.hasOwnProperty(i) && (p = n[i], p != null))
            switch (i) {
              case "value":
                s = p;
                break;
              case "defaultValue":
                d = p;
                break;
              case "multiple":
                a = p;
              default:
                be(e, t, i, p, n, null);
            }
        t = s, n = d, e.multiple = !!a, t != null ? aa(e, !!a, t, !1) : n != null && aa(e, !!a, n, !0);
        return;
      case "textarea":
        se("invalid", e), s = i = a = null;
        for (d in n)
          if (n.hasOwnProperty(d) && (p = n[d], p != null))
            switch (d) {
              case "value":
                a = p;
                break;
              case "defaultValue":
                i = p;
                break;
              case "children":
                s = p;
                break;
              case "dangerouslySetInnerHTML":
                if (p != null) throw Error(o(91));
                break;
              default:
                be(e, t, d, p, n, null);
            }
        Co(e, a, i, s);
        return;
      case "option":
        for (v in n)
          if (n.hasOwnProperty(v) && (a = n[v], a != null))
            switch (v) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                be(e, t, v, a, n, null);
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
                be(e, t, z, a, n, null);
            }
        return;
      default:
        if (zu(t)) {
          for (U in n)
            n.hasOwnProperty(U) && (a = n[U], a !== void 0 && dc(
              e,
              t,
              U,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (p in n)
      n.hasOwnProperty(p) && (a = n[p], a != null && be(e, t, p, a, n, null));
  }
  function Bg(e, t, n, a) {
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
        var i = null, s = null, d = null, p = null, v = null, z = null, U = null;
        for (x in n) {
          var j = n[x];
          if (n.hasOwnProperty(x) && j != null)
            switch (x) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                v = j;
              default:
                a.hasOwnProperty(x) || be(e, t, x, null, a, j);
            }
        }
        for (var M in a) {
          var x = a[M];
          if (j = n[M], a.hasOwnProperty(M) && (x != null || j != null))
            switch (M) {
              case "type":
                s = x;
                break;
              case "name":
                i = x;
                break;
              case "checked":
                z = x;
                break;
              case "defaultChecked":
                U = x;
                break;
              case "value":
                d = x;
                break;
              case "defaultValue":
                p = x;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null)
                  throw Error(o(137, t));
                break;
              default:
                x !== j && be(
                  e,
                  t,
                  M,
                  x,
                  a,
                  j
                );
            }
        }
        Au(
          e,
          d,
          p,
          v,
          z,
          U,
          s,
          i
        );
        return;
      case "select":
        x = d = p = M = null;
        for (s in n)
          if (v = n[s], n.hasOwnProperty(s) && v != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                x = v;
              default:
                a.hasOwnProperty(s) || be(
                  e,
                  t,
                  s,
                  null,
                  a,
                  v
                );
            }
        for (i in a)
          if (s = a[i], v = n[i], a.hasOwnProperty(i) && (s != null || v != null))
            switch (i) {
              case "value":
                M = s;
                break;
              case "defaultValue":
                p = s;
                break;
              case "multiple":
                d = s;
              default:
                s !== v && be(
                  e,
                  t,
                  i,
                  s,
                  a,
                  v
                );
            }
        t = p, n = d, a = x, M != null ? aa(e, !!n, M, !1) : !!a != !!n && (t != null ? aa(e, !!n, t, !0) : aa(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        x = M = null;
        for (p in n)
          if (i = n[p], n.hasOwnProperty(p) && i != null && !a.hasOwnProperty(p))
            switch (p) {
              case "value":
                break;
              case "children":
                break;
              default:
                be(e, t, p, null, a, i);
            }
        for (d in a)
          if (i = a[d], s = n[d], a.hasOwnProperty(d) && (i != null || s != null))
            switch (d) {
              case "value":
                M = i;
                break;
              case "defaultValue":
                x = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(o(91));
                break;
              default:
                i !== s && be(e, t, d, i, a, s);
            }
        Uo(e, M, x);
        return;
      case "option":
        for (var V in n)
          if (M = n[V], n.hasOwnProperty(V) && M != null && !a.hasOwnProperty(V))
            switch (V) {
              case "selected":
                e.selected = !1;
                break;
              default:
                be(
                  e,
                  t,
                  V,
                  null,
                  a,
                  M
                );
            }
        for (v in a)
          if (M = a[v], x = n[v], a.hasOwnProperty(v) && M !== x && (M != null || x != null))
            switch (v) {
              case "selected":
                e.selected = M && typeof M != "function" && typeof M != "symbol";
                break;
              default:
                be(
                  e,
                  t,
                  v,
                  M,
                  a,
                  x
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
          M = n[W], n.hasOwnProperty(W) && M != null && !a.hasOwnProperty(W) && be(e, t, W, null, a, M);
        for (z in a)
          if (M = a[z], x = n[z], a.hasOwnProperty(z) && M !== x && (M != null || x != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(o(137, t));
                break;
              default:
                be(
                  e,
                  t,
                  z,
                  M,
                  a,
                  x
                );
            }
        return;
      default:
        if (zu(t)) {
          for (var Se in n)
            M = n[Se], n.hasOwnProperty(Se) && M !== void 0 && !a.hasOwnProperty(Se) && dc(
              e,
              t,
              Se,
              void 0,
              a,
              M
            );
          for (U in a)
            M = a[U], x = n[U], !a.hasOwnProperty(U) || M === x || M === void 0 && x === void 0 || dc(
              e,
              t,
              U,
              M,
              a,
              x
            );
          return;
        }
    }
    for (var T in n)
      M = n[T], n.hasOwnProperty(T) && M != null && !a.hasOwnProperty(T) && be(e, t, T, null, a, M);
    for (j in a)
      M = a[j], x = n[j], !a.hasOwnProperty(j) || M === x || M == null && x == null || be(e, t, j, M, a, x);
  }
  function Hd(e) {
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
  function Gg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var i = n[a], s = i.transferSize, d = i.initiatorType, p = i.duration;
        if (s && p && Hd(d)) {
          for (d = 0, p = i.responseEnd, a += 1; a < n.length; a++) {
            var v = n[a], z = v.startTime;
            if (z > p) break;
            var U = v.transferSize, j = v.initiatorType;
            U && Hd(j) && (v = v.responseEnd, d += U * (v < p ? 1 : (p - z) / (v - z)));
          }
          if (--a, t += 8 * (s + d) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var hc = null, pc = null;
  function Zi(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function jd(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Ld(e, t) {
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
  function Yg() {
    var e = window.event;
    return e && e.type === "popstate" ? e === gc ? !1 : (gc = e, !0) : (gc = null, !1);
  }
  var qd = typeof setTimeout == "function" ? setTimeout : void 0, Xg = typeof clearTimeout == "function" ? clearTimeout : void 0, Bd = typeof Promise == "function" ? Promise : void 0, Vg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Bd < "u" ? function(e) {
    return Bd.resolve(null).then(e).catch(Qg);
  } : qd;
  function Qg(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function _n(e) {
    return e === "head";
  }
  function Gd(e, t) {
    var n = t, a = 0;
    do {
      var i = n.nextSibling;
      if (e.removeChild(n), i && i.nodeType === 8)
        if (n = i.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(i), $a(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          xl(e.ownerDocument.documentElement);
        else if (n === "head") {
          n = e.ownerDocument.head, xl(n);
          for (var s = n.firstChild; s; ) {
            var d = s.nextSibling, p = s.nodeName;
            s[Za] || p === "SCRIPT" || p === "STYLE" || p === "LINK" && s.rel.toLowerCase() === "stylesheet" || n.removeChild(s), s = d;
          }
        } else
          n === "body" && xl(e.ownerDocument.body);
      n = i;
    } while (n);
    $a(t);
  }
  function Yd(e, t) {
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
      var i = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[Za])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (s = e.getAttribute("rel"), s === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (s !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (s = e.getAttribute("src"), (s !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var s = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && e.getAttribute("name") === s)
          return e;
      } else return e;
      if (e = Ot(e.nextSibling), e === null) break;
    }
    return null;
  }
  function kg(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Ot(e.nextSibling), e === null)) return null;
    return e;
  }
  function Xd(e, t) {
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
  function Kg(e, t) {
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
  function Vd(e) {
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
  function Qd(e) {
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
    switch (t = Zi(n), e) {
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
  var Rt = /* @__PURE__ */ new Map(), kd = /* @__PURE__ */ new Set();
  function ki(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var nn = B.d;
  B.d = {
    f: Jg,
    r: Fg,
    D: Wg,
    C: Ig,
    L: Pg,
    m: ey,
    X: ny,
    S: ty,
    M: ay
  };
  function Jg() {
    var e = nn.f(), t = Li();
    return e || t;
  }
  function Fg(e) {
    var t = ea(e);
    t !== null && t.tag === 5 && t.type === "form" ? rf(t) : nn.r(e);
  }
  var Ca = typeof document > "u" ? null : document;
  function Kd(e, t, n) {
    var a = Ca;
    if (a && typeof t == "string" && t) {
      var i = Tt(t);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof n == "string" && (i += '[crossorigin="' + n + '"]'), kd.has(i) || (kd.add(i), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(i) === null && (t = a.createElement("link"), Ie(t, "link", e), Qe(t), a.head.appendChild(t)));
    }
  }
  function Wg(e) {
    nn.D(e), Kd("dns-prefetch", e, null);
  }
  function Ig(e, t) {
    nn.C(e, t), Kd("preconnect", e, t);
  }
  function Pg(e, t, n) {
    nn.L(e, t, n);
    var a = Ca;
    if (a && e && t) {
      var i = 'link[rel="preload"][as="' + Tt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (i += '[imagesrcset="' + Tt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (i += '[imagesizes="' + Tt(
        n.imageSizes
      ) + '"]')) : i += '[href="' + Tt(e) + '"]';
      var s = i;
      switch (t) {
        case "style":
          s = Da(e);
          break;
        case "script":
          s = Na(e);
      }
      Rt.has(s) || (e = E(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Rt.set(s, e), a.querySelector(i) !== null || t === "style" && a.querySelector(Ol(s)) || t === "script" && a.querySelector(Rl(s)) || (t = a.createElement("link"), Ie(t, "link", e), Qe(t), a.head.appendChild(t)));
    }
  }
  function ey(e, t) {
    nn.m(e, t);
    var n = Ca;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", i = 'link[rel="modulepreload"][as="' + Tt(a) + '"][href="' + Tt(e) + '"]', s = i;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = Na(e);
      }
      if (!Rt.has(s) && (e = E({ rel: "modulepreload", href: e }, t), Rt.set(s, e), n.querySelector(i) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Rl(s)))
              return;
        }
        a = n.createElement("link"), Ie(a, "link", e), Qe(a), n.head.appendChild(a);
      }
    }
  }
  function ty(e, t, n) {
    nn.S(e, t, n);
    var a = Ca;
    if (a && e) {
      var i = ta(a).hoistableStyles, s = Da(e);
      t = t || "default";
      var d = i.get(s);
      if (!d) {
        var p = { loading: 0, preload: null };
        if (d = a.querySelector(
          Ol(s)
        ))
          p.loading = 5;
        else {
          e = E(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = Rt.get(s)) && Ec(e, n);
          var v = d = a.createElement("link");
          Qe(v), Ie(v, "link", e), v._p = new Promise(function(z, U) {
            v.onload = z, v.onerror = U;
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
        }, i.set(s, d);
      }
    }
  }
  function ny(e, t) {
    nn.X(e, t);
    var n = Ca;
    if (n && e) {
      var a = ta(n).hoistableScripts, i = Na(e), s = a.get(i);
      s || (s = n.querySelector(Rl(i)), s || (e = E({ src: e, async: !0 }, t), (t = Rt.get(i)) && Tc(e, t), s = n.createElement("script"), Qe(s), Ie(s, "link", e), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, a.set(i, s));
    }
  }
  function ay(e, t) {
    nn.M(e, t);
    var n = Ca;
    if (n && e) {
      var a = ta(n).hoistableScripts, i = Na(e), s = a.get(i);
      s || (s = n.querySelector(Rl(i)), s || (e = E({ src: e, async: !0, type: "module" }, t), (t = Rt.get(i)) && Tc(e, t), s = n.createElement("script"), Qe(s), Ie(s, "link", e), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, a.set(i, s));
    }
  }
  function Jd(e, t, n, a) {
    var i = (i = P.current) ? ki(i) : null;
    if (!i) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Da(n.href), n = ta(
          i
        ).hoistableStyles, a = n.get(t), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, n.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = Da(n.href);
          var s = ta(
            i
          ).hoistableStyles, d = s.get(e);
          if (d || (i = i.ownerDocument || i, d = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, d), (s = i.querySelector(
            Ol(e)
          )) && !s._p && (d.instance = s, d.state.loading = 5), Rt.has(e) || (n = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Rt.set(e, n), s || ly(
            i,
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
          i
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
  function Fd(e) {
    return E({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function ly(e, t, n, a) {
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
  function Wd(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Tt(n.href) + '"]'
          );
          if (a)
            return t.instance = a, Qe(a), a;
          var i = E({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), Qe(a), Ie(a, "style", i), Ki(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          i = Da(n.href);
          var s = e.querySelector(
            Ol(i)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, Qe(s), s;
          a = Fd(n), (i = Rt.get(i)) && Ec(a, i), s = (e.ownerDocument || e).createElement("link"), Qe(s);
          var d = s;
          return d._p = new Promise(function(p, v) {
            d.onload = p, d.onerror = v;
          }), Ie(s, "link", a), t.state.loading |= 4, Ki(s, n.precedence, e), t.instance = s;
        case "script":
          return s = Na(n.src), (i = e.querySelector(
            Rl(s)
          )) ? (t.instance = i, Qe(i), i) : (a = n, (i = Rt.get(s)) && (a = E({}, n), Tc(a, i)), e = e.ownerDocument || e, i = e.createElement("script"), Qe(i), Ie(i, "link", a), e.head.appendChild(i), t.instance = i);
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
    ), i = a.length ? a[a.length - 1] : null, s = i, d = 0; d < a.length; d++) {
      var p = a[d];
      if (p.dataset.precedence === t) s = p;
      else if (s !== i) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function Ec(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Tc(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ji = null;
  function Id(e, t, n) {
    if (Ji === null) {
      var a = /* @__PURE__ */ new Map(), i = Ji = /* @__PURE__ */ new Map();
      i.set(n, a);
    } else
      i = Ji, a = i.get(n), a || (a = /* @__PURE__ */ new Map(), i.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
      var s = n[i];
      if (!(s[Za] || s[Ke] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var d = s.getAttribute(t) || "";
        d = e + d;
        var p = a.get(d);
        p ? p.push(s) : a.set(d, [s]);
      }
    }
    return a;
  }
  function Pd(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function iy(e, t, n) {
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
  function eh(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function uy(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var i = Da(a.href), s = t.querySelector(
          Ol(i)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Fi.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = s, Qe(s);
          return;
        }
        s = t.ownerDocument || t, a = Fd(a), (i = Rt.get(i)) && Ec(a, i), s = s.createElement("link"), Qe(s);
        var d = s;
        d._p = new Promise(function(p, v) {
          d.onload = p, d.onerror = v;
        }), Ie(s, "link", a), n.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = Fi.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var _c = 0;
  function sy(e, t) {
    return e.stylesheets && e.count === 0 && Ii(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && Ii(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && _c === 0 && (_c = 62500 * Gg());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Ii(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > _c ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(i);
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
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Wi = /* @__PURE__ */ new Map(), t.forEach(cy, e), Wi = null, Fi.call(e));
  }
  function cy(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Wi.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Wi.set(e, n);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < i.length; s++) {
          var d = i[s];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") && (n.set(d.dataset.precedence, d), a = d);
        }
        a && n.set(null, a);
      }
      i = t.instance, d = i.getAttribute("data-precedence"), s = n.get(d) || a, s === a && n.set(null, i), n.set(d, i), this.count++, a = Fi.bind(this), i.addEventListener("load", a), i.addEventListener("error", a), s ? s.parentNode.insertBefore(i, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Ul = {
    $$typeof: ne,
    Provider: null,
    Consumer: null,
    _currentValue: I,
    _currentValue2: I,
    _threadCount: 0
  };
  function oy(e, t, n, a, i, s, d, p, v) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = vu(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = vu(0), this.hiddenUpdates = vu(null), this.identifierPrefix = a, this.onUncaughtError = i, this.onCaughtError = s, this.onRecoverableError = d, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = v, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function th(e, t, n, a, i, s, d, p, v, z, U, j) {
    return e = new oy(
      e,
      t,
      n,
      d,
      v,
      z,
      U,
      j,
      p
    ), t = 1, s === !0 && (t |= 24), s = pt(3, null, null, t), e.current = s, s.stateNode = e, t = ns(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, us(s), e;
  }
  function nh(e) {
    return e ? (e = fa, e) : fa;
  }
  function ah(e, t, n, a, i, s) {
    i = nh(i), a.context === null ? a.context = i : a.pendingContext = i, a = dn(t), a.payload = { element: n }, s = s === void 0 ? null : s, s !== null && (a.callback = s), n = hn(e, a, t), n !== null && (ct(n, e, t), ol(n, e, t));
  }
  function lh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ac(e, t) {
    lh(e, t), (e = e.alternate) && lh(e, t);
  }
  function ih(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ln(e, 67108864);
      t !== null && ct(t, e, 67108864), Ac(e, 67108864);
    }
  }
  function uh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = bt();
      t = bu(t);
      var n = Ln(e, t);
      n !== null && ct(n, e, t), Ac(e, t);
    }
  }
  var Pi = !0;
  function ry(e, t, n, a) {
    var i = D.T;
    D.T = null;
    var s = B.p;
    try {
      B.p = 2, wc(e, t, n, a);
    } finally {
      B.p = s, D.T = i;
    }
  }
  function fy(e, t, n, a) {
    var i = D.T;
    D.T = null;
    var s = B.p;
    try {
      B.p = 8, wc(e, t, n, a);
    } finally {
      B.p = s, D.T = i;
    }
  }
  function wc(e, t, n, a) {
    if (Pi) {
      var i = zc(a);
      if (i === null)
        fc(
          e,
          t,
          a,
          eu,
          n
        ), ch(e, a);
      else if (hy(
        i,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (ch(e, a), t & 4 && -1 < dy.indexOf(e)) {
        for (; i !== null; ) {
          var s = ea(i);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var d = Dn(s.pendingLanes);
                  if (d !== 0) {
                    var p = s;
                    for (p.pendingLanes |= 2, p.entangledLanes |= 2; d; ) {
                      var v = 1 << 31 - dt(d);
                      p.entanglements[1] |= v, d &= ~v;
                    }
                    Lt(s), (pe & 6) === 0 && (Hi = rt() + 500, wl(0));
                  }
                }
                break;
              case 31:
              case 13:
                p = Ln(s, 2), p !== null && ct(p, s, 2), Li(), Ac(s, 2);
            }
          if (s = zc(a), s === null && fc(
            e,
            t,
            a,
            eu,
            n
          ), s === i) break;
          i = s;
        }
        i !== null && a.stopPropagation();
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
  function sh(e) {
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
        switch (Wp()) {
          case po:
            return 2;
          case mo:
            return 8;
          case Xl:
          case Ip:
            return 32;
          case go:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var xc = !1, An = null, wn = null, zn = null, Cl = /* @__PURE__ */ new Map(), Dl = /* @__PURE__ */ new Map(), Mn = [], dy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function ch(e, t) {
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
  function Nl(e, t, n, a, i, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: s,
      targetContainers: [i]
    }, t !== null && (t = ea(t), t !== null && ih(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function hy(e, t, n, a, i) {
    switch (t) {
      case "focusin":
        return An = Nl(
          An,
          e,
          t,
          n,
          a,
          i
        ), !0;
      case "dragenter":
        return wn = Nl(
          wn,
          e,
          t,
          n,
          a,
          i
        ), !0;
      case "mouseover":
        return zn = Nl(
          zn,
          e,
          t,
          n,
          a,
          i
        ), !0;
      case "pointerover":
        var s = i.pointerId;
        return Cl.set(
          s,
          Nl(
            Cl.get(s) || null,
            e,
            t,
            n,
            a,
            i
          )
        ), !0;
      case "gotpointercapture":
        return s = i.pointerId, Dl.set(
          s,
          Nl(
            Dl.get(s) || null,
            e,
            t,
            n,
            a,
            i
          )
        ), !0;
    }
    return !1;
  }
  function oh(e) {
    var t = Pn(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = h(n), t !== null) {
            e.blockedOn = t, To(e.priority, function() {
              uh(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, To(e.priority, function() {
              uh(n);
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
        return t = ea(n), t !== null && ih(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function rh(e, t, n) {
    tu(e) && n.delete(t);
  }
  function py() {
    xc = !1, An !== null && tu(An) && (An = null), wn !== null && tu(wn) && (wn = null), zn !== null && tu(zn) && (zn = null), Cl.forEach(rh), Dl.forEach(rh);
  }
  function nu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, xc || (xc = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      py
    )));
  }
  var au = null;
  function fh(e) {
    au !== e && (au = e, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        au === e && (au = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], i = e[t + 2];
          if (typeof a != "function") {
            if (Mc(a || n) === null)
              continue;
            break;
          }
          var s = ea(n);
          s !== null && (e.splice(t, 3), t -= 3, zs(
            s,
            {
              pending: !0,
              data: i,
              method: n.method,
              action: a
            },
            a,
            i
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
      oh(n), n.blockedOn === null && Mn.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var i = n[a], s = n[a + 1], d = i[nt] || null;
        if (typeof s == "function")
          d || fh(n);
        else if (d) {
          var p = null;
          if (s && s.hasAttribute("formAction")) {
            if (i = s, d = s[nt] || null)
              p = d.formAction;
            else if (Mc(i) !== null) continue;
          } else p = d.action;
          typeof p == "function" ? n[a + 1] = p : (n.splice(a, 3), a -= 3), fh(n);
        }
      }
  }
  function dh() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(d) {
            return i = d;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      i !== null && (i(), i = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, i = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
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
    ah(n, a, e, t, null, null);
  }, lu.prototype.unmount = Oc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      ah(e.current, 2, null, e, null, null), Li(), t[In] = null;
    }
  };
  function lu(e) {
    this._internalRoot = e;
  }
  lu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Eo();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Mn.length && t !== 0 && t < Mn[n].priority; n++) ;
      Mn.splice(n, 0, e), n === 0 && oh(e);
    }
  };
  var hh = u.version;
  if (hh !== "19.2.8")
    throw Error(
      o(
        527,
        hh,
        "19.2.8"
      )
    );
  B.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = y(t), e = e !== null ? _(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var my = {
    bundleType: 0,
    version: "19.2.8",
    rendererPackageName: "react-dom",
    currentDispatcherRef: D,
    reconcilerVersion: "19.2.8"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var iu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!iu.isDisabled && iu.supportsFiber)
      try {
        Xa = iu.inject(
          my
        ), ft = iu;
      } catch {
      }
  }
  return Hl.createRoot = function(e, t) {
    if (!r(e)) throw Error(o(299));
    var n = !1, a = "", i = Sf, s = Ef, d = Tf;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (d = t.onRecoverableError)), t = th(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      i,
      s,
      d,
      dh
    ), e[In] = t.current, rc(e), new Oc(t);
  }, Hl.hydrateRoot = function(e, t, n) {
    if (!r(e)) throw Error(o(299));
    var a = !1, i = "", s = Sf, d = Ef, p = Tf, v = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (s = n.onUncaughtError), n.onCaughtError !== void 0 && (d = n.onCaughtError), n.onRecoverableError !== void 0 && (p = n.onRecoverableError), n.formState !== void 0 && (v = n.formState)), t = th(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      i,
      v,
      s,
      d,
      p,
      dh
    ), t.context = nh(null), n = t.current, a = bt(), a = bu(a), i = dn(a), i.callback = null, hn(n, i, a), n = a, t.current.lanes = n, Qa(t, n), Lt(t), e[In] = t.current, rc(e), new lu(t);
  }, Hl.version = "19.2.8", Hl;
}
var _h;
function Oy() {
  if (_h) return Cc.exports;
  _h = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (u) {
        console.error(u);
      }
  }
  return l(), Cc.exports = xy(), Cc.exports;
}
var Ry = Oy();
const Uy = "self-learning", Cy = "0.1.0", Ah = 4, Dy = "codefyui-locale";
function to() {
  var l;
  try {
    const u = window.localStorage.getItem(Dy);
    if (u === "en" || u === "zh-TW") return u;
  } catch {
  }
  return (l = navigator.language) != null && l.startsWith("zh") ? "zh-TW" : "en";
}
const wh = {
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
}, Ny = {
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
  const u = l === "en" ? wh : Ny;
  return function(o, r) {
    const f = u[o] ?? wh[o];
    return r ? f.replace(
      /\{(\w+)\}/g,
      (h, m) => m in r ? String(r[m]) : h
    ) : f;
  };
}
function $y(l) {
  const u = [], c = Jy(l), o = /* @__PURE__ */ new Map();
  for (const [m, g] of l.groups.entries())
    for (const y of g.refs) {
      const _ = o.get(y);
      _ ? _.push(m) : o.set(y, [m]);
    }
  const r = [...o].filter(([, m]) => m.length > 1);
  for (const [m, g] of r) {
    const y = [...new Set(g)];
    u.push({
      code: "partition",
      message: y.length > 1 ? `Steps ${y.join(" and ")} both introduce '${m}'; exactly one step may.` : `Step ${y[0]} introduces '${m}' more than once.`,
      steps: y,
      refs: [m]
    });
  }
  const f = new Set(c);
  for (const [m, g] of o) {
    if (f.has(m)) continue;
    const y = [...new Set(g)];
    u.push({
      code: "partition",
      message: `Step ${y.join(" and ")} introduces '${m}', which is not a node in the graph.`,
      steps: y,
      refs: [m]
    });
  }
  const h = c.filter((m) => !o.has(m));
  return h.length > 0 && u.push({
    code: "partition",
    message: `No step introduces ${vp(h)}, so the lesson never builds ${h.length === 1 ? "it" : "them"}.`,
    steps: [],
    refs: h
  }), u;
}
function Hy(l) {
  const u = [], c = new Map(l.canonicalOrder.map((o, r) => [o, r]));
  for (const [o, r] of l.groups.entries()) {
    const f = r.refs.map((g) => c.get(g)).filter((g) => g !== void 0);
    if (f.length === 0) continue;
    const h = new Set(f), m = [];
    for (let g = Math.min(...f); g <= Math.max(...f); g += 1) {
      if (h.has(g)) continue;
      const y = l.canonicalOrder[g];
      y !== void 0 && m.push(y);
    }
    m.length !== 0 && u.push({
      code: "contiguity",
      message: `Step ${o} is not one run of the build order: it reaches past ${vp(m)}, which ${m.length === 1 ? "it does" : "they do"} not introduce.`,
      steps: [o],
      refs: m
    });
  }
  return u;
}
function jy(l) {
  const u = [], c = l.graph.edges.filter((h) => !gp(h)), o = Ly(l), r = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set();
  for (const [h, m] of l.groups.entries()) {
    for (const g of m.refs) r.add(g);
    for (const g of c) {
      const y = l.byNodeId[g.target];
      if (y === void 0 || !r.has(y)) continue;
      const _ = l.byNodeId[g.source];
      if (_ !== void 0 && r.has(_) || f.has(g.id)) continue;
      f.add(g.id);
      const E = _ ?? g.source, A = _ === void 0 ? void 0 : o.get(_);
      u.push({
        code: "prefix-closure",
        message: A === void 0 ? `Step ${h} introduces '${y}', but its input '${E}' is in no step at all.` : `Step ${h} introduces '${y}' before '${E}', which feeds it in step ${A}.`,
        steps: [h],
        refs: [E, y]
      });
    }
  }
  return u;
}
function gp(l) {
  return l.sourceHandle === "trigger";
}
function Ly(l) {
  const u = /* @__PURE__ */ new Map();
  for (const [c, o] of l.groups.entries())
    for (const r of o.refs)
      u.has(r) || u.set(r, c);
  return u;
}
const zh = 3;
function qy(l) {
  var f;
  const u = l.groups.map((h) => h.refs.length), c = By(u);
  if (c <= 0) return [];
  const o = zh * c, r = [];
  for (const [h, m] of u.entries())
    m <= o || r.push({
      code: "balance",
      message: `Step ${h} introduces ${m} nodes, more than ${zh}x the median step of ${c}; split it.`,
      steps: [h],
      refs: [...((f = l.groups[h]) == null ? void 0 : f.refs) ?? []]
    });
  return r;
}
function By(l) {
  if (l.length === 0) return 0;
  const u = [...l].sort((o, r) => o - r), c = Math.floor(u.length / 2);
  return u.length % 2 === 1 ? u[c] ?? 0 : ((u[c - 1] ?? 0) + (u[c] ?? 0)) / 2;
}
function Gy(l, u) {
  const c = [], o = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
  for (const m of u.graph.nodes) {
    const g = u.byNodeId[m.id];
    g !== void 0 && o.set(g, m.type), r.add(m.type), r.add(Hc(m.type));
  }
  const f = [...r].sort((m, g) => g.length - m.length || m.localeCompare(g)), h = /* @__PURE__ */ new Set();
  for (const [m, g] of l.entries()) {
    for (const _ of g.refs) {
      const E = o.get(_);
      E !== void 0 && (h.add(E), h.add(Hc(E)));
    }
    let y = Yy(g.body);
    for (const _ of f) {
      if (h.has(_)) continue;
      const E = new RegExp(
        String.raw`(?<![\w-])` + Xy(_) + String.raw`(?![\w-])`,
        "g"
      );
      if (!E.test(y)) continue;
      y = y.replace(E, (R) => " ".repeat(R.length));
      const A = [];
      for (const [R, O] of o)
        h.has(O) || (O === _ || Hc(O) === _) && A.push(R);
      c.push({
        code: "prose-grounding",
        message: `Step ${m} names '${_}', which no step up to here puts on the canvas.`,
        steps: [m],
        refs: A
      });
    }
  }
  return c;
}
function Hc(l) {
  const u = l.lastIndexOf(":");
  return u >= 0 ? l.slice(u + 1) : l;
}
function Yy(l) {
  const u = (c) => c.replace(/[^\n]/g, " ");
  return l.replace(/^[ \t]*(```|~~~)[\s\S]*?^[ \t]*\1[ \t]*$/gm, u).replace(/(`+)[\s\S]*?\1/g, u);
}
function Xy(l) {
  return l.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function yp(l, u) {
  return [
    ...$y(l),
    ...Hy(l),
    ...jy(l),
    ...qy(l),
    ...Gy(u, l)
  ];
}
const Vy = 32;
function Qy(l) {
  const u = Zy(l), c = l.groups.map(
    (m, g) => ({ origin: g, refs: [...m.refs] })
  );
  let o = !1;
  for (let m = 0; m < Vy; m += 1) {
    const g = /* @__PURE__ */ new Map();
    for (const [E, A] of c.entries())
      for (const R of A.refs)
        g.has(R) || g.set(R, E);
    const y = /* @__PURE__ */ new Map();
    for (const [E, A] of g) {
      let R = -1;
      for (const O of u.get(E) ?? []) {
        const N = g.get(O);
        N !== void 0 && N > R && (R = N);
      }
      R > A && y.set(E, R + 1);
    }
    if (y.size === 0) {
      o = !0;
      break;
    }
    const _ = Math.max(...y.values());
    for (; c.length <= _; ) c.push({ origin: null, refs: [] });
    for (const E of c)
      E.refs = E.refs.filter((A) => !y.has(A));
    for (const [E, A] of y) c[A].refs.push(E);
  }
  if (!o)
    return {
      groups: l.groups.map((m) => ({ refs: [...m.refs] })),
      changed: []
    };
  const r = c.filter((m) => m.refs.length > 0), f = [];
  return { groups: r.map((m, g) => {
    var _;
    const y = m.origin === null || (_ = l.groups[m.origin]) == null ? void 0 : _.refs;
    return y !== void 0 && ky(y, m.refs) ? { refs: [...m.refs] } : (f.push(g), { refs: Ky(m.refs, l) });
  }), changed: f };
}
function Zy(l) {
  const u = /* @__PURE__ */ new Map();
  for (const c of l.graph.edges) {
    if (gp(c)) continue;
    const o = l.byNodeId[c.target], r = l.byNodeId[c.source];
    if (o === void 0 || r === void 0) continue;
    const f = u.get(o);
    f ? f.push(r) : u.set(o, [r]);
  }
  return u;
}
function ky(l, u) {
  const c = new Set(l), o = new Set(u);
  if (c.size !== o.size) return !1;
  for (const r of c) if (!o.has(r)) return !1;
  return !0;
}
function Ky(l, u) {
  const c = new Map(u.canonicalOrder.map((o, r) => [o, r]));
  return [...l].sort(
    (o, r) => (c.get(o) ?? Number.MAX_SAFE_INTEGER) - (c.get(r) ?? Number.MAX_SAFE_INTEGER)
  );
}
function Jy(l) {
  const u = [];
  for (const c of l.graph.nodes) {
    const o = l.byNodeId[c.id];
    o !== void 0 && u.push(o);
  }
  return u;
}
function vp(l) {
  return l.map((u) => `'${u}'`).join(", ");
}
const Fy = "trigger", Wy = "__trigger";
function Iy(l) {
  const { graph: u, byRef: c, groups: o } = l, r = new Map(u.nodes.map((R) => [R.id, R])), f = [], h = /* @__PURE__ */ new Set(), m = (R) => {
    const O = c[R], N = O === void 0 ? void 0 : r.get(O);
    return N || (h.has(R) || (h.add(R), f.push(
      O === void 0 ? `ref '${R}' is not one of the graph's refs; they are: ${Object.keys(c).join(", ") || "(none)"}` : `ref '${R}' points at node id '${O}', which is not in the proven graph`
    )), null);
  }, g = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map();
  o.forEach((R, O) => {
    for (const N of R.refs) {
      const H = m(N);
      H && (g.set(H.id, O), y.set(H.id, N), _.set(H.id, [..._.get(H.id) ?? [], { ref: N, group: O }]));
    }
  });
  for (const R of u.nodes) {
    const O = _.get(R.id) ?? [];
    if (O.length === 0)
      f.push(
        `node '${R.id}' (${R.type}) is in the proven graph but no group introduces it`
      );
    else if (O.length > 1) {
      const N = O.map((H) => `'${H.ref}' in group ${H.group + 1}`).join(", ");
      f.push(
        `node '${R.id}' (${R.type}) is introduced by more than one group: ${N}`
      );
    }
  }
  for (const R of u.edges)
    for (const O of [R.source, R.target])
      r.has(O) || f.push(
        `edge '${R.id}' reaches node '${O}', which is not in the proven graph`
      );
  if (o.forEach((R, O) => {
    for (const N of R.setParams ?? []) {
      const H = m(N.ref);
      if (!H) continue;
      const G = g.get(H.id);
      if (G !== void 0 && G > O) {
        const K = N.keys.map((ne) => `'${ne}'`).join(", ");
        f.push(
          `group ${O + 1} reveals ${K} of ref '${N.ref}', but '${N.ref}' is not introduced until group ${G + 1}`
        );
      }
      for (const K of N.keys)
        if (!Object.prototype.hasOwnProperty.call(H.data.params, K)) {
          const ne = Object.keys(H.data.params).join(", ") || "(none)";
          f.push(
            `group ${O + 1} defers parameter '${K}' of ref '${N.ref}' (node '${H.id}'), but that node has no such parameter; it has: ${ne}`
          );
        }
    }
  }), f.length > 0) throw new Py(f);
  const E = /* @__PURE__ */ new Map();
  for (const R of o)
    for (const O of R.setParams ?? []) {
      const N = E.get(O.ref) ?? /* @__PURE__ */ new Set();
      for (const H of O.keys) N.add(H);
      E.set(O.ref, N);
    }
  const A = o.map((R) => {
    const O = R.refs.map((H) => {
      const G = r.get(c[H]), K = E.get(H), ne = Object.fromEntries(
        Object.entries(G.data.params).filter(([he]) => !(K != null && K.has(he)))
      ), ee = {
        op: "add_node",
        ref: H,
        node_type: G.type,
        position: { x: G.position.x, y: G.position.y }
      };
      return Object.keys(ne).length > 0 && (ee.params = ne), ee;
    }), N = [];
    for (const H of R.setParams ?? []) {
      const G = r.get(c[H.ref]);
      O.push({
        op: "set_params",
        node_id: H.ref,
        params: Object.fromEntries(H.keys.map((K) => [K, G.data.params[K]]))
      }), N.includes(H.ref) || N.push(H.ref);
    }
    return { ops: O, introduces: [...R.refs], reveals: N };
  });
  for (const R of u.edges) {
    const O = Math.max(g.get(R.source), g.get(R.target)), N = R.sourceHandle === Fy;
    A[O].ops.push({
      op: "connect",
      source: y.get(R.source),
      source_handle: R.sourceHandle,
      target: y.get(R.target),
      target_handle: N ? Wy : R.targetHandle
    });
  }
  return A;
}
class Py extends Error {
  constructor(c) {
    super(`cannot derive lesson steps from this grouping:
- ${c.join(`
- `)}`);
    Wn(this, "problems");
    this.name = "DeriveError", this.problems = c;
  }
}
function bp(l) {
  const c = [...l.nodes].sort((m, g) => m.position.x !== g.position.x ? m.position.x - g.position.x : m.position.y !== g.position.y ? m.position.y - g.position.y : m.id < g.id ? -1 : m.id > g.id ? 1 : 0).map((m) => m.id), o = new Set(c), r = l.edges.filter((m) => o.has(m.source) && o.has(m.target)), f = new Map(c.map((m, g) => [m, g]));
  return r.every((m) => f.get(m.source) < f.get(m.target)) ? { order: c, usedFallback: !1 } : e0(c, r);
}
function e0(l, u) {
  const c = new Map(l.map((g) => [g, 0])), o = new Map(l.map((g) => [g, []])), r = /* @__PURE__ */ new Set();
  for (const g of u) {
    const y = `${g.source}->${g.target}`;
    r.has(y) || (r.add(y), o.get(g.source).push(g.target), c.set(g.target, c.get(g.target) + 1));
  }
  const f = l.filter((g) => c.get(g) === 0), h = [];
  for (; f.length > 0; ) {
    const g = f.shift();
    h.push(g);
    for (const y of o.get(g)) {
      const _ = c.get(y) - 1;
      if (c.set(y, _), _ === 0) {
        const E = f.findIndex((A) => l.indexOf(A) > l.indexOf(y));
        E === -1 ? f.push(y) : f.splice(E, 0, y);
      }
    }
  }
  if (h.length === l.length) return { order: h, usedFallback: !0 };
  const m = l.filter((g) => !h.includes(g));
  return { order: [...h, ...m], usedFallback: !0, cycle: m };
}
function t0(l) {
  const c = l.slice(l.lastIndexOf(":") + 1).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  return c ? /^[a-z]/.test(c) ? c : `n_${c}` : "node";
}
function ao(l) {
  const u = /* @__PURE__ */ Object.create(null), c = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  for (const f of l.nodes) {
    const h = t0(f.type);
    let m = r.get(h) ?? 1, g = h;
    for (; o.has(g); )
      m += 1, g = `${h}_${m}`;
    r.set(h, m), o.add(g), u[f.id] = g, c[g] = f.id;
  }
  return { byNodeId: u, byRef: c };
}
function Sp(l, u) {
  const c = /* @__PURE__ */ new Set();
  for (const r of l)
    r.op === "add_node" && r.ref && c.add(r.ref);
  const o = (r, f, h) => {
    if (c.has(r)) return r;
    const m = u.get(r);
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
function Ep(l, u, c) {
  const o = new Map(u.results.map((r) => [r.index, r]));
  l.forEach((r, f) => {
    if (r.op !== "add_node" || !r.ref) return;
    const h = o.get(f);
    if (h && !h.ok) return;
    const m = u.refs[r.ref] ?? (h == null ? void 0 : h.node_id);
    m !== void 0 && c.set(r.ref, m);
  });
}
const n0 = {
  // CPU and a fixed seed by default: a lesson has to produce the same numbers
  // on the teacher's laptop and in the student's classroom, and a milestone
  // that quietly picked up a GPU would not.
  runOptions: { device: "cpu", seed: 7, deterministic: !0 },
  runTimeoutMs: 3e5
};
function lo(l, u = {}) {
  const { runOptions: c, runTimeoutMs: o } = { ...n0, ...u }, r = ao(l.graph), f = bp(l.graph), h = l.draft.steps.map((A) => ({ refs: A.refs })), m = {
    graph: l.graph,
    byRef: r.byRef,
    byNodeId: r.byNodeId,
    canonicalOrder: f.order.map((A) => r.byNodeId[A]),
    groups: h
  }, g = yp(
    m,
    l.draft.steps.map((A) => ({ body: A.body, refs: A.refs }))
  );
  if (g.length > 0) return { steps: [], issues: g, refs: r, order: f };
  const y = l.draft.steps.map(
    (A) => A.setParams ? { refs: A.refs, setParams: A.setParams } : { refs: A.refs }
  ), _ = Iy({ graph: l.graph, byRef: r.byRef, groups: y });
  return { steps: l.draft.steps.map((A, R) => {
    const O = _[R];
    return {
      id: A.id,
      // One-based, so a step number in a report is the number a reader counts.
      index: R + 1,
      title: A.title,
      summary: A.summary,
      body: A.body,
      ops: O.ops,
      introduces: O.introduces,
      reveals: O.reveals,
      checkpoint: a0(A.checkpoint, A.mayFailBecause, c, o),
      expected: A.expectedMetrics ? { canvas: A.expectedCanvas, metrics: A.expectedMetrics } : { canvas: A.expectedCanvas }
    };
  }), issues: [], refs: r, order: f };
}
function a0(l, u, c, o) {
  switch (l) {
    case "run":
      return { kind: "run", options: c, timeoutMs: o };
    case "may-fail":
      return {
        kind: "may-fail",
        because: u ?? "the graph is deliberately incomplete at this point"
      };
    case "skip":
      return { kind: "skip" };
    default:
      return { kind: "validate" };
  }
}
class io extends Error {
  constructor(c) {
    super(
      `Refusing to edit the canvas: the block ${c.join(" > ")} is open, and edits would land inside it. Step out to the graph first.`
    );
    Wn(this, "path");
    this.name = "BlockOpenError", this.path = c;
  }
}
function Tp(l) {
  const u = () => {
    const c = l.graph.getView();
    return { atTopLevel: c.atTopLevel, path: c.path.map((o) => o.name) };
  };
  return {
    snapshot: () => l.graph.getGraph(),
    definitions: () => l.graph.getNodeDefinitions(),
    location: u,
    apply(c) {
      const o = u();
      if (!o.atTopLevel) throw new io(o.path);
      return l.graph.applyOperations(c);
    }
  };
}
function l0(l) {
  let u = "", c = null;
  const o = (r) => {
    var f, h, m;
    for (const g of r.split(`
`)) {
      if (c) return;
      if (!g.startsWith("data:")) continue;
      const y = g.slice(5).trim();
      if (!y || y === "[DONE]") continue;
      let _;
      try {
        _ = JSON.parse(y);
      } catch {
        continue;
      }
      _.type === "text_delta" ? (f = l.onText) == null || f.call(l, String(_.text)) : _.type === "done" ? (c = "done", (h = l.onDone) == null || h.call(l, _)) : _.type === "error" && (c = "error", (m = l.onError) == null || m.call(
        l,
        typeof _.message == "string" && _.message.trim() ? _.message : "the LLM proxy reported an error without a message"
      ));
    }
  };
  return {
    feed(r) {
      if (c) return;
      u = (u + r).replace(/\r\n/g, `
`);
      const f = u.split(`

`);
      u = f.pop() ?? "";
      for (const h of f) o(h);
    },
    end() {
      var f;
      const r = u;
      u = "", r.trim() && o(r), !c && ((f = l.onError) == null || f.call(
        l,
        "the LLM stream ended without a `done` event, so the answer is incomplete"
      ), c = "error");
    }
  };
}
const _p = "__parse_error__";
function i0(l) {
  return l != null && _p in l;
}
const u0 = 4096, s0 = 0.02;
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
    async chat(u, c, o) {
      const r = u.max_tokens ?? u0, f = await l.http.fetch("/api/llm/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...u, max_tokens: r }),
        signal: o
      });
      if (!f.ok)
        return Mh(
          c,
          `the LLM proxy returned HTTP ${f.status}: ${await xh(f)}`
        );
      if (!f.body)
        return Mh(c, "the LLM proxy returned no body to stream");
      let h, m;
      const g = l0({
        onText: (E) => {
          var A;
          return (A = c.onText) == null ? void 0 : A.call(c, E);
        },
        onDone: (E) => {
          var A;
          h = c0(E, r), (A = c.onDone) == null || A.call(c, E);
        },
        onError: (E) => {
          var A;
          m ?? (m = E), (A = c.onError) == null || A.call(c, E);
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
    async listModels(u, c, o) {
      const r = await l.http.fetch("/api/llm/models", {
        method: "POST",
        headers: { "content-type": "application/json" },
        // Omitted rather than sent as null: the request schema treats an
        // absent key and an empty one differently for the codex provider,
        // which is meant to have none at all.
        body: JSON.stringify({
          provider: u,
          ...c ? { api_key: c } : {},
          ...o ? { base_url: o } : {}
        })
      });
      if (!r.ok)
        throw new Error(
          `the LLM proxy returned HTTP ${r.status}: ${await xh(r)}`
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
        const u = await l.http.fetch("/api/llm/codex/status");
        if (!u.ok) return { signedIn: !1 };
        const c = await u.json();
        return (c == null ? void 0 : c.status) !== "logged_in" ? { signedIn: !1 } : typeof c.email == "string" && c.email ? { signedIn: !0, account: c.email } : { signedIn: !0 };
      } catch {
        return { signedIn: !1 };
      }
    }
  };
}
function c0(l, u) {
  var r;
  const c = l.usage ?? {}, o = ((r = l.message) == null ? void 0 : r.tool_calls) ?? [];
  return {
    message: l.message,
    // Handed over verbatim, sentinel and all: the caller has to be able to say
    // WHICH call broke, and to send the assistant message back to the provider
    // unchanged on the next turn.
    toolCalls: o,
    stopReason: l.stop_reason,
    usage: c,
    truncated: o0(c, u),
    unparseableToolArguments: o.some(
      (f) => i0(f == null ? void 0 : f.arguments)
    )
  };
}
function o0(l, u) {
  const c = l.output_tokens;
  return typeof c != "number" || !Number.isFinite(c) || !Number.isFinite(u) || u <= 0 ? !1 : c >= u * (1 - s0);
}
function Mh(l, u) {
  var c;
  throw (c = l.onError) == null || c.call(l, u), new Error(u);
}
async function xh(l) {
  try {
    return (await l.text()).slice(0, 200);
  } catch {
    return "(no body)";
  }
}
const r0 = 2, f0 = 250;
function Ap(l, u = {}) {
  const c = u.now ?? (() => Date.now()), o = u.sleep ?? ((_) => new Promise((E) => setTimeout(E, _))), r = u.waitSeconds ?? r0, f = u.pollIntervalMs ?? f0, h = (_) => `/api/runs/${encodeURIComponent(_)}`;
  async function m(_) {
    try {
      await l.http.fetch(`${h(_)}/cancel`, { method: "POST" });
    } catch {
    }
  }
  async function g(_, E, A) {
    try {
      const R = await l.http.fetch(
        `${h(_)}/events?cursor=${E}&wait=${A}`
      );
      if (!R.ok) return [];
      const O = await jc(R);
      return Array.isArray(O == null ? void 0 : O.events) ? O.events : [];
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
      const R = c(), O = () => c() - R, N = {}, H = (xe) => {
        var Ve;
        return (Ve = A.onProgress) == null ? void 0 : Ve.call(A, { ...xe, metrics: { ...N } });
      };
      if ((Ue = A.signal) != null && Ue.aborted) throw Oh(A.signal);
      const G = (xe) => ({
        runId: "",
        status: "failed",
        durationMs: O(),
        finalMetrics: {},
        error: xe
      });
      let K;
      try {
        K = await l.http.fetch("/api/runs", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            graph: _,
            options: d0(E),
            name: p0(_)
          })
        });
      } catch (xe) {
        return G(`run submit failed: ${S0(xe)}`);
      }
      if (!K.ok)
        return G(
          `run submit returned HTTP ${K.status}: ${await E0(K)}`
        );
      const ne = await jc(K), ee = Ha(ne == null ? void 0 : ne.run_id);
      if (!ee)
        return G("run submit returned no run_id");
      let he = 0, Ae, te;
      for (; !Ae; ) {
        if ((Ge = A.signal) != null && Ge.aborted)
          throw await m(ee), Oh(A.signal);
        const xe = A.timeoutMs - O();
        if (xe <= 0) {
          await m(ee), Ae = {
            status: "timeout",
            error: `run did not finish within ${A.timeoutMs}ms; cancelled`
          };
          break;
        }
        const Ve = await g(
          ee,
          he,
          g0(Math.min(r, xe / 1e3))
        );
        for (const Ce of Ve)
          if (typeof Ce.cursor == "number" && (he = Math.max(he, Ce.cursor)), Ce.type === "node_status")
            H({ nodeId: Ha(Ce.node_id), status: Ha(Ce.status) });
          else if (Ce.type === "metric") {
            for (const Ye of m0(Ce.points)) {
              const He = Ha(Ye.name);
              He && typeof Ye.value == "number" && Number.isFinite(Ye.value) && (N[He] = Ye.value);
            }
            H({});
          } else Ce.type === "run_finished" && (Ae = {
            status: Rh(String(Ce.status ?? "failed")),
            error: Ha(Ce.error)
          });
        if (Ae) break;
        const me = await y(ee);
        if (me && !v0(me.status)) {
          Ae = { status: Rh(String(me.status)), error: Ha(me.error) }, te = me;
          break;
        }
        await o(f);
      }
      return te ?? (te = await y(ee)), {
        runId: ee,
        status: Ae.status,
        durationMs: O(),
        finalMetrics: te ? b0(te.final_metrics) : { ...N },
        ...Ae.error ? { error: Ae.error } : {}
      };
    },
    cancel: m
  };
}
function d0(l) {
  const u = { device: l.device };
  return typeof l.seed == "number" && (u.seed = l.seed), typeof l.deterministic == "boolean" && (u.deterministic = l.deterministic), typeof l.verbose == "boolean" && (u.verbose = l.verbose), u;
}
const h0 = 64;
function p0(l) {
  return `self-learning: ${(typeof l.name == "string" ? l.name.trim() : "") || "milestone"}`.slice(0, h0);
}
function m0(l) {
  return Array.isArray(l) ? l : [];
}
function Oh(l) {
  return l.reason ?? new Error("run aborted");
}
function g0(l) {
  return String(Math.round(Math.max(0, l) * 1e3) / 1e3);
}
function Ha(l) {
  return typeof l == "string" && l.trim() ? l : void 0;
}
const y0 = [
  "succeeded",
  "failed",
  "cancelled",
  "interrupted"
];
function Rh(l) {
  return y0.includes(l) ? l : "failed";
}
function v0(l) {
  return l === "running" || l === "queued";
}
function b0(l) {
  const u = {};
  if (l && typeof l == "object")
    for (const [c, o] of Object.entries(l))
      typeof o == "number" && Number.isFinite(o) && (u[c] = o);
  return u;
}
async function jc(l) {
  try {
    return await l.json();
  } catch {
    return;
  }
}
function S0(l) {
  return l instanceof Error ? l.message : String(l);
}
async function E0(l) {
  try {
    return (await l.text()).slice(0, 200);
  } catch {
    return "(no body)";
  }
}
function wp(l) {
  return {
    async validate(u) {
      let c;
      try {
        c = await l.http.fetch("/api/graph/validate", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(u)
        });
      } catch (f) {
        return { valid: !1, errors: [`validate request failed: ${T0(f)}`] };
      }
      if (!c.ok)
        return {
          valid: !1,
          errors: [`validate returned HTTP ${c.status}: ${await _0(c)}`]
        };
      let o;
      try {
        o = await c.json();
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
function T0(l) {
  return l instanceof Error ? l.message : String(l);
}
async function _0(l) {
  try {
    return (await l.text()).slice(0, 200);
  } catch {
    return "(no body)";
  }
}
const ja = {
  provider: "openai-codex",
  model: "gpt-5.6-sol",
  apiKey: ""
}, zp = "llm-settings";
function Mp(l) {
  const u = l.storage.get(zp);
  if (!u) return { ...ja };
  let c;
  try {
    c = JSON.parse(u);
  } catch {
    return { ...ja };
  }
  if (typeof c != "object" || c === null || Array.isArray(c))
    return { ...ja };
  const o = c, r = {
    provider: jl(o.provider) ?? ja.provider,
    model: jl(o.model) ?? ja.model,
    apiKey: jl(o.apiKey) ?? ja.apiKey
  }, f = jl(o.reasoningEffort);
  f && (r.reasoningEffort = f);
  const h = jl(o.baseUrl);
  return h && (r.baseUrl = h), r;
}
function A0(l, u) {
  l.storage.set(zp, JSON.stringify(u));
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
function w0(l = {}) {
  const { allowRemoval: u = !0 } = l, c = u ? [...uu] : uu.filter((o) => !o.startsWith("remove_"));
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
                op: { type: "string", enum: c },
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
const z0 = {
  add_node: ["node_type", "ref"],
  connect: ["source", "source_handle", "target", "target_handle"],
  set_params: ["node_id", "params"],
  remove_node: ["node_id"],
  remove_edge: ["source", "target"]
};
function M0(l, u = {}) {
  const { allowRemoval: c = !0 } = u, o = c ? [...uu] : uu.filter((m) => !m.startsWith("remove_")), r = l.ops;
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
    const E = (z0[_] ?? []).filter((A) => y[A] === void 0);
    if (E.length > 0)
      return La(
        `Operation ${m} ('${_}') is missing ${E.map((A) => `'${A}'`).join(" and ")}.`
      );
    f.push(x0(_, y));
  }
  return { ok: !0, value: { rationale: typeof l.rationale == "string" ? l.rationale : "", ops: f } };
}
function x0(l, u) {
  switch (l) {
    case "add_node":
      return {
        op: "add_node",
        node_type: String(u.node_type),
        ref: String(u.ref),
        ...Uh(u.params) ? { params: u.params } : {}
      };
    case "connect":
      return {
        op: "connect",
        source: String(u.source),
        source_handle: String(u.source_handle),
        target: String(u.target),
        target_handle: String(u.target_handle)
      };
    case "set_params":
      return {
        op: "set_params",
        node_id: String(u.node_id),
        params: Uh(u.params) ? u.params : {}
      };
    case "remove_node":
      return { op: "remove_node", node_id: String(u.node_id) };
    default:
      return {
        op: "remove_edge",
        source: String(u.source),
        target: String(u.target),
        // Optional in the host's reducer, where leaving them out means "every
        // edge between these two nodes". Passed through only when given, so
        // that meaning survives.
        ...u.source_handle === void 0 ? {} : { source_handle: String(u.source_handle) },
        ...u.target_handle === void 0 ? {} : { target_handle: String(u.target_handle) }
      };
  }
}
function Uh(l) {
  return typeof l == "object" && l !== null && !Array.isArray(l);
}
function La(l) {
  return { ok: !1, error: l };
}
function O0(l, u, c, o = {}) {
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
        error: f.error ?? `the canvas refused this ${((h = u[f.index]) == null ? void 0 : h.op) ?? "operation"} without saying why`
      };
    }),
    graph_summary: {
      // From the graph rather than from `result.node_count`, which counts the
      // canvas the reducer was working on. They agree today, and the graph is
      // the thing the next batch will be applied to either way.
      nodes: c.nodes.length,
      edges: c.edges.length,
      refs: R0(c, o.bindings),
      unconnected_required: U0(c, o)
    }
  };
}
function R0(l, u) {
  if (!u) return [];
  const c = new Set(l.nodes.map((o) => o.id));
  return [...u.entries()].filter(([, o]) => c.has(o)).map(([o]) => o);
}
function U0(l, u) {
  const { definitions: c, bindings: o } = u;
  if (!c || c.length === 0) return [];
  const r = new Map(c.map((g) => [g.node_name, g])), f = new Set(l.edges.map((g) => `${g.target}\0${g.targetHandle}`)), h = new Map([...o ?? /* @__PURE__ */ new Map()].map(([g, y]) => [y, g])), m = [];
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
const Ch = "Start", Dh = "trigger";
function Nh(l, u) {
  return [...$0(l, u), ...D0(l)];
}
const xp = [
  { type: "Split", params: ["chunks"] },
  { type: "PythonScript", params: ["input_ports", "output_ports"] },
  { type: "ComposeTransform", params: ["steps"] },
  { type: "DataMixDataset", params: ["sources"] }
], C0 = xp.map(
  (l) => l.type
);
function D0(l) {
  const u = new Map(xp.map((o) => [o.type, o])), c = [];
  for (const o of l.nodes) {
    const r = u.get(N0(o.type));
    r && c.push({
      code: "dynamic-ports",
      message: `Node ${o.id} (${o.type}) takes its port count from ${r.params.map((f) => `'${f}'`).join(" and ")}, so its ports are not what the catalog definition says they are. Lessons cannot use it yet.`,
      nodeIds: [o.id]
    });
  }
  return c;
}
function N0(l) {
  const u = l.lastIndexOf(":");
  return u >= 0 ? l.slice(u + 1) : l;
}
function $0(l, u) {
  const c = new Map(l.nodes.map((h) => [h.id, h.type])), o = /* @__PURE__ */ new Set([Ch]);
  for (const h of u ?? [])
    h.outputs.some((m) => m.name === Dh) && o.add(h.node_name);
  const r = [], f = /* @__PURE__ */ new Set();
  for (const h of l.edges) {
    if (h.sourceHandle !== Dh) continue;
    const m = c.get(h.source);
    m === void 0 || o.has(m) || f.has(h.source) || (f.add(h.source), r.push({
      code: "trigger-source",
      message: `Node ${h.source} (${m}) is the source of a trigger edge, but only ${Ch} draws a trigger handle, so the wire starts from a point that is not on the node. Neither validator rejects it.`,
      nodeIds: [h.source]
    }));
  }
  return r;
}
function H0(l) {
  return l.filter(uo).map((u) => ({
    nodeType: u.node_name,
    category: u.category,
    line: k0(u)
  })).sort(j0);
}
function j0(l, u) {
  return Ll(l.category.toLowerCase(), u.category.toLowerCase()) || Ll(l.category, u.category) || Ll(l.nodeType.toLowerCase(), u.nodeType.toLowerCase()) || Ll(l.nodeType, u.nodeType);
}
function Ll(l, u) {
  return l === u ? 0 : l < u ? -1 : 1;
}
function L0(l) {
  if (l.length === 0)
    return "There are no node types available in this install.";
  const u = [];
  let c;
  for (const o of l)
    o.category !== c && (c = o.category, u.length > 0 && u.push(""), u.push(`## ${c}`)), u.push(o.line);
  return u.join(`
`);
}
function q0(l, u) {
  const c = new Map(
    l.filter(uo).map((f) => [f.node_name, f])
  ), o = [], r = /* @__PURE__ */ new Set();
  for (const f of u) {
    if (r.has(f)) continue;
    r.add(f);
    const h = c.get(f);
    h && o.push(h);
  }
  return o;
}
const B0 = 5, G0 = 0.5, Y0 = 4;
function $h(l, u) {
  const c = Lc(u);
  if (!c) return [];
  const o = [];
  for (const r of l) {
    if (!uo(r)) continue;
    const f = r.node_name, h = [Lc(f), Lc(Op(f))];
    let m;
    for (const g of h) {
      if (!g) continue;
      const y = V0(g, c), _ = Math.max(g.length, c.length);
      (1 - y / _ >= G0 || X0(g, c) >= Y0) && (m === void 0 || y < m) && (m = y);
    }
    m !== void 0 && o.push({ name: f, distance: m });
  }
  return o.sort((r, f) => r.distance - f.distance || Ll(r.name, f.name)), o.slice(0, B0).map((r) => r.name);
}
function Lc(l) {
  return l.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function X0(l, u) {
  const c = Math.min(l.length, u.length);
  let o = 0;
  for (; o < c && l[o] === u[o]; ) o += 1;
  return o;
}
function V0(l, u) {
  const c = l.slice(0, 64), o = u.slice(0, 64);
  if (c === o) return 0;
  if (!c.length) return o.length;
  if (!o.length) return c.length;
  let r = Array.from({ length: o.length + 1 }, (f, h) => h);
  for (let f = 1; f <= c.length; f += 1) {
    const h = [f, ...new Array(o.length).fill(0)];
    for (let m = 1; m <= o.length; m += 1) {
      const g = r[m - 1] + (c[f - 1] === o[m - 1] ? 0 : 1);
      h[m] = Math.min(g, r[m] + 1, h[m - 1] + 1);
    }
    r = h;
  }
  return r[o.length];
}
const Q0 = new Set(C0);
function uo(l) {
  return !Q0.has(Op(l.node_name));
}
function Op(l) {
  return l.slice(l.lastIndexOf(":") + 1);
}
const qc = 200, Hh = 48, Z0 = 56, jh = " — ";
function k0(l) {
  const u = `${l.node_name} [${l.category}]`, c = Bc(l.inputs.map(Lh), Hh), o = Bc(l.outputs.map(Lh), Hh), r = Bc(l.params.map((g) => g.name), Z0), f = `${u} in: ${c} | out: ${o} | params: ${r}`, h = K0(
    F0(J0(l.description)),
    qc - f.length - jh.length
  ), m = h ? `${f}${jh}${h}` : f;
  return m.length <= qc ? m : m.slice(0, qc);
}
function Lh(l) {
  return `${l.name}:${l.data_type}`;
}
function Bc(l, u) {
  if (l.length === 0) return "(none)";
  const c = l.join(",");
  if (c.length <= u) return c;
  const o = [];
  for (const f of l) {
    const h = l.length - o.length - 1, m = [...o, f].join(",");
    if ((h > 0 ? `${m},+${h} more` : m).length > u) break;
    o.push(f);
  }
  const r = l.length - o.length;
  return o.length === 0 ? `+${r} more` : `${o.join(",")},+${r} more`;
}
function K0(l, u) {
  if (u <= 0) return "";
  if (l.length <= u) return l;
  if (u <= 8) return "";
  const c = l.slice(0, u - 3), o = c.lastIndexOf(" ");
  return `${(o > u / 2 ? c.slice(0, o) : c).trimEnd()}...`;
}
function J0(l) {
  return l.replace(/\$\$[\s\S]*?\$\$/g, " ").replace(/\$[^$]*\$/g, " ").replace(/\$/g, " ").replace(/\\[a-zA-Z]+/g, " ").replace(/\\/g, " ").replace(/\s+/g, " ").trim();
}
function F0(l) {
  const u = /^([\s\S]*?[.!?])(?:\s|$)/.exec(l);
  return ((u == null ? void 0 : u[1]) ?? l).replace(/[.!?]+$/, "").trim();
}
function ql(l) {
  const u = new Map(l.nodes.map((c) => [c.id, c.type]));
  return `n:${qh(l.nodes.map((c) => c.type))}|e:${qh(l.edges.map((c) => [
    // An edge whose endpoint is missing is a real state the canvas can be
    // in mid-batch. Recording it as an unknown endpoint keeps the shape
    // honest rather than quietly dropping the edge.
    u.get(c.source) ?? "?",
    c.sourceHandle,
    u.get(c.target) ?? "?",
    c.targetHandle
  ].join(".")))}`;
}
const W0 = 8;
function I0(l = W0) {
  const u = [];
  let c = 0;
  const o = Math.max(1, Math.floor(l));
  return {
    observe(r) {
      const f = ql(r), h = u.includes(f);
      return h && (c += 1), u.push(f), u.length > o && u.shift(), h ? "repeat" : "new";
    },
    repeats: () => c
  };
}
function qh(l) {
  const u = /* @__PURE__ */ new Map();
  for (const c of l) u.set(c, (u.get(c) ?? 0) + 1);
  return [...u.entries()].sort((c, o) => c[0] === o[0] ? 0 : c[0] < o[0] ? -1 : 1).map(([c, o]) => `${c}*${o}`).join(",");
}
const P0 = {
  maxTurns: 25,
  // Roughly a whole conversation at a compacted catalog of nine thousand
  // tokens re-sent every turn, plus the tool results. A build that has spent
  // this much is not one turn from success.
  maxTokens: 5e5,
  maxWallClockMs: 5 * 6e4,
  maxRunCalls: 3
}, ev = 3, Bh = 3, tv = 8192, nv = { device: "cpu", seed: 7, deterministic: !0 }, av = 18e4;
async function lv(l, u) {
  const { llm: c, graph: o, validate: r, run: f, onProgress: h, signal: m } = u, g = { ...P0, ...u.budget }, y = u.now ?? (() => Date.now()), _ = y(), E = o.definitions(), A = H0(E), R = new Set(A.map((F) => F.nodeType)), O = [
    { role: "system", content: ov },
    { role: "user", content: rv(l, A) }
  ], N = /* @__PURE__ */ new Map(), H = I0();
  let G = 0, K = 0, ne = 0, ee = !1, he, Ae = "", te = 0, Ue = 0, Ge = [], xe;
  const Ve = o.snapshot();
  let me = {
    graph: Ve,
    errors: Number.POSITIVE_INFINITY,
    hash: ql(Ve)
  };
  const Ce = (F, Z) => {
    (Z < me.errors || Z === me.errors && F.nodes.length > me.graph.nodes.length) && (me = { graph: F, errors: Z, hash: ql(F) });
  }, Ye = (F) => he !== void 0 && he === ql(F), He = (F, Z) => (F === "gave-up" && (h == null || h({ phase: "gave-up", turn: G, reason: Z })), {
    status: F,
    graph: me.graph,
    validated: me.errors === 0,
    ran: he !== void 0 && he === me.hash,
    turns: G,
    reason: Z,
    lint: Nh(me.graph, E)
  });
  for (; ; ) {
    if (m != null && m.aborted) return He("aborted", "the build was cancelled");
    if (G >= g.maxTurns)
      return He("gave-up", `spent all ${g.maxTurns} turns without a finished graph`);
    if (K >= g.maxTokens)
      return He("gave-up", `spent all ${g.maxTokens} tokens without a finished graph`);
    if (y() - _ >= g.maxWallClockMs)
      return He(
        "gave-up",
        `spent all ${Math.round(g.maxWallClockMs / 1e3)} seconds without a finished graph`
      );
    G += 1;
    const F = G >= Ue;
    h == null || h({ phase: "thinking", turn: G });
    const Z = await c.chat(
      {
        provider: u.provider,
        model: u.model,
        messages: O,
        tools: w0({ allowRemoval: F }),
        max_tokens: tv,
        ...u.apiKey ? { api_key: u.apiKey } : {},
        ...u.baseUrl ? { base_url: u.baseUrl } : {}
      },
      { onText: (C) => h == null ? void 0 : h({ phase: "text", turn: G, text: C }) },
      m
    );
    if (K += iv(Z.usage), Z.truncated || Z.unparseableToolArguments) {
      O.push({
        role: "user",
        content: "Your last answer was cut off before it finished, so nothing was applied and the canvas is unchanged. Send the same work again in a smaller batch."
      });
      continue;
    }
    if (O.push({
      role: "assistant",
      content: Z.message.content,
      ...Z.toolCalls.length > 0 ? { tool_calls: Z.toolCalls } : {}
    }), Z.toolCalls.length === 0) {
      O.push({
        role: "user",
        content: "Nothing happened, because that answer called no tool. Use apply_graph_ops, validate_graph, lookup_nodes or finish."
      });
      continue;
    }
    Ge = [];
    let b;
    for (const C of Z.toolCalls) {
      let L;
      switch (C.name) {
        case "apply_graph_ops": {
          L = D(C);
          break;
        }
        case "validate_graph": {
          h == null || h({ phase: "validating", turn: G });
          const q = o.snapshot(), Y = await r.validate(q);
          Ce(q, Y.errors.length), ee = Y.valid, h == null || h({
            phase: "validated",
            turn: G,
            valid: Y.valid,
            errors: Y.errors
          });
          const P = uv(Y.errors);
          te = !Y.valid && P === Ae ? te + 1 : 1, Ae = Y.valid ? "" : P, !Y.valid && te >= ev && (xe = `the same validation errors came back ${te} times running: ` + Y.errors.join(" | ")), L = {
            valid: Y.valid,
            // Verbatim, exactly as the per-op errors are: the server reports
            // every problem at once and each one names the node it is about.
            errors: Y.errors,
            ...Y.valid ? await I(q) : {}
          };
          break;
        }
        case "lookup_nodes": {
          const q = sv(C.arguments.names);
          h == null || h({ phase: "looking-up", turn: G, names: q });
          const Y = q0(E, q), P = new Set(Y.map((J) => J.node_name));
          L = {
            definitions: Y,
            unknown: q.filter((J) => !P.has(J)).map((J) => ({ name: J, did_you_mean: $h(E, J) }))
          };
          break;
        }
        case "finish": {
          const q = o.snapshot(), Y = [];
          if (ee || Y.push(
            "the graph has not validated cleanly since it was last changed — call validate_graph"
          ), f && !Ye(q) && Y.push(
            "this graph has not run successfully yet — it is run for you as soon as validate_graph comes back clean"
          ), Y.length === 0) {
            const P = typeof C.arguments.summary == "string" ? C.arguments.summary : "", J = Nh(q, E);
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
          f && !Ye(q) && ne >= g.maxRunCalls && (xe = `the run budget of ${g.maxRunCalls} was spent without a successful run of the finished graph`), L = { accepted: !1, missing: Y };
          break;
        }
        default:
          L = {
            ok: !1,
            error: `There is no tool called '${C.name}'.`
          };
      }
      if (O.push({
        role: "tool",
        tool_call_id: C.id,
        content: JSON.stringify(L)
      }), b || xe) break;
    }
    if (b) return b;
    if (xe) return He("gave-up", xe);
    Ge.length > 0 && O.push({ role: "user", content: Ge.join(`

`) });
  }
  function D(F) {
    const Z = G >= Ue, b = M0(F.arguments, { allowRemoval: Z });
    if (!b.ok) return { ok: !1, applied: 0, failed: 0, error: b.error };
    const C = b.value.ops.flatMap(
      (J, ke) => J.op === "add_node" && !R.has(J.node_type) ? [{ index: ke, node_type: J.node_type }] : []
    );
    if (C.length > 0)
      return {
        ok: !1,
        applied: 0,
        failed: C.length,
        errors: C.map((J) => ({
          index: J.index,
          error: `Unknown node type '${J.node_type}'. Nothing was applied. ` + cv($h(E, J.node_type))
        }))
      };
    let L;
    try {
      L = Sp(b.value.ops, N);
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
    Ep(L, q, N);
    const Y = o.snapshot(), P = O0(q, L, Y, { definitions: E, bindings: N });
    return h == null || h({ phase: "applied", turn: G, applied: P.applied, failed: P.failed }), P.applied > 0 && (ee = !1, Ce(Y, Number.POSITIVE_INFINITY), H.observe(Y) === "repeat" && B()), P;
  }
  function B() {
    const F = H.repeats();
    if (h == null || h({ phase: "oscillating", turn: G, repeats: F }), F === 1) {
      Ge.push(
        "The canvas has just returned to a shape it was in a moment ago: you are adding and removing the same nodes. Stop rebuilding, read the last errors again, and change one thing."
      );
      return;
    }
    if (F === 2) {
      Ue = G + 1 + Bh, Ge.push(
        `The canvas is going round in circles, so remove_node and remove_edge are withdrawn for the next ${Bh} turns. Build forward from what is on the canvas now.`
      );
      return;
    }
    xe = "the canvas kept returning to the same shape, so the build was going round in circles";
  }
  async function I(F) {
    if (!f) return {};
    if (Ye(F))
      return { run: { status: "succeeded", note: "this graph has already been run" } };
    if (ne >= g.maxRunCalls)
      return { run: { status: "not-run", error: "the run budget for this build is spent" } };
    h == null || h({ phase: "running", turn: G }), ne += 1;
    const Z = await f.run(F, nv, {
      timeoutMs: av,
      ...m ? { signal: m } : {}
    });
    return h == null || h({
      phase: "ran",
      turn: G,
      status: Z.status,
      ...Z.error ? { error: Z.error } : {}
    }), Z.status === "succeeded" && (he = ql(F)), {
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
function iv(l) {
  return Object.values(l).reduce(
    (u, c) => Number.isFinite(c) ? u + c : u,
    0
  );
}
function uv(l) {
  return JSON.stringify([...l].sort());
}
function sv(l) {
  return Array.isArray(l) ? l.filter((u) => typeof u == "string") : [];
}
function cv(l) {
  return l.length > 0 ? `Did you mean: ${l.join(", ")}?` : "Use lookup_nodes or the catalog to find the name you want.";
}
const ov = `You are building a graph on a real CodefyUI canvas, so that the teacher who asked can turn it into a lesson.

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
function rv(l, u) {
  return `The teacher asked for this:

${l}

Here are the node types available in this install. One line each: name, category in brackets, input ports, output ports, parameter names, and a short description. A parameter list ending in "+3 more" has been shortened; lookup_nodes will show you the rest.

${L0(u)}

Build a graph that does what was asked. Start by working out which nodes you need.`;
}
const fv = {
  "zh-TW": "Traditional Chinese as written in Taiwan (zh-TW)",
  en: "English (en)"
};
function dv(l) {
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
    `- Write every human-readable field in ${fv[l.locale]}.`,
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
const Gh = 120;
function hv(l) {
  const u = [];
  if (u.push("THE PROBLEM, IN THE TEACHER'S OWN WORDS"), u.push(l.problem), u.push(""), u.push("AUDIENCE"), u.push(
    l.audience ?? "Not stated. Write for a beginner who can program a little but has not built one of these before, and say who you assumed in the audience field."
  ), u.push(""), u.push("THE NODES, IN THE ORDER THE LESSON MUST INTRODUCE THEM"), l.nodes.forEach((c, o) => {
    const r = gv(c.params);
    u.push(`${o + 1}. ${c.ref} : ${c.nodeType}${r ? `  ${r}` : ""}`);
  }), u.push(""), u.push("THE WIRING (source.handle -> target.handle)"), l.edges.length === 0)
    u.push("(none)");
  else
    for (const c of l.edges) {
      const o = c.sourceHandle === "trigger" ? "   [trigger, not data]" : "";
      u.push(
        `${c.source}.${c.sourceHandle} -> ${c.target}.${c.targetHandle}${o}`
      );
    }
  return u.push(""), u.push(
    `Group these ${l.nodes.length} nodes into steps and call the tool once with the result.`
  ), u.join(`
`);
}
const Yh = "^[a-z0-9][a-z0-9-]{0,47}$", Bl = {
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
            id: { type: "string", pattern: Yh },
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
            id: { type: "string", pattern: Yh },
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
function pv(l, u) {
  const c = [];
  c.push("Your plan did not pass the checks. Step numbers below are 0-based,"), c.push("counted from zero in the order of the steps array you sent."), c.push(""), c.push("WHAT THE CHECKS FOUND");
  for (const o of l) c.push(`- [${o.code}] ${o.message}`);
  if (c.push(""), u.length > 0) {
    const o = mv(u);
    c.push(
      `The grouping has been corrected for you: ${o} now hold different nodes`
    ), c.push("than they did. The corrected refs are in the tool result above."), c.push(""), c.push("WHAT TO SEND BACK"), c.push(
      `Call the tool again with the whole plan, but change only ${o}: rewrite`
    ), c.push("their title, summary, body, expectedCanvas and terms to describe the"), c.push("nodes they now hold. Keep their refs exactly as corrected, and keep"), c.push("every other step - and every top-level field - unchanged, word for"), c.push("word. Do not renumber, split, merge or reorder anything.");
  } else
    c.push("The grouping itself could not be corrected automatically, so nothing"), c.push("has been changed for you."), c.push(""), c.push("WHAT TO SEND BACK"), c.push("Call the tool again with the whole plan, changing only what is needed"), c.push("to fix the problems listed above. Leave every other step, and every"), c.push("top-level field, unchanged word for word.");
  return c.join(`
`);
}
function mv(l) {
  const u = [...new Set(l)].sort((o, r) => o - r);
  if (u.length === 0) return "no steps";
  if (u.length === 1) return `step ${u[0]}`;
  const c = u[u.length - 1];
  return `steps ${u.slice(0, -1).join(", ")} and ${c}`;
}
function gv(l) {
  const u = [];
  for (const [c, o] of Object.entries(l))
    u.push(`${c}=${yv(o)}`);
  return u.join(" ");
}
function yv(l) {
  let u;
  try {
    u = JSON.stringify(l) ?? String(l);
  } catch {
    return "(unprintable)";
  }
  return u.length <= Gh ? u : `${u.slice(0, Gh)}... (truncated, ${u.length} chars)`;
}
const Xh = ["skip", "validate", "may-fail", "run"];
function vv(l) {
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
  const u = [], c = Pe(l.title, "title", u), o = Pe(l.problemRestated, "problemRestated", u), r = Pe(l.audience, "audience", u), f = Up(l.estimatedMinutes, "estimatedMinutes", u), h = Ga(l.prerequisites, "prerequisites", u), m = bv(l.goals, u), g = Sv(l.steps, u), y = Av(l.exercise, u);
  return u.length > 0 ? u : {
    title: c,
    problemRestated: o,
    audience: r,
    estimatedMinutes: f,
    prerequisites: h,
    goals: m,
    steps: g,
    exercise: y
  };
}
function bv(l, u) {
  const c = Gl(l, "goals", u);
  if (!c) return;
  const o = [];
  return c.forEach((r, f) => {
    const h = `goals[${f}]`, m = Pe(r.id, `${h}.id`, u), g = Pe(r.text, `${h}.text`, u), y = Ga(r.steps, `${h}.steps`, u);
    m === void 0 || g === void 0 || y === void 0 || o.push({ id: m, text: g, steps: y });
  }), o;
}
function Sv(l, u) {
  const c = Gl(l, "steps", u);
  if (!c) return;
  const o = [];
  return c.forEach((r, f) => {
    const h = `steps[${f}]`, m = Pe(r.id, `${h}.id`, u), g = Pe(r.title, `${h}.title`, u), y = Pe(r.summary, `${h}.summary`, u), _ = Pe(r.body, `${h}.body`, u), E = Ga(r.refs, `${h}.refs`, u), A = zv(r.checkpoint, `${h}.checkpoint`, u), R = Tv(r.setParams, `${h}.setParams`, u), O = Rp(
      r.mayFailBecause,
      `${h}.mayFailBecause`,
      u
    ), N = Pe(r.expectedCanvas, `${h}.expectedCanvas`, u), H = _v(r.expectedMetrics, `${h}.expectedMetrics`, u), G = Ev(r.terms, `${h}.terms`, u);
    if (m === void 0 || g === void 0 || y === void 0 || _ === void 0 || E === void 0 || A === void 0 || N === void 0 || G === void 0) return;
    const K = {
      id: m,
      title: g,
      summary: y,
      body: _,
      refs: E,
      checkpoint: A,
      expectedCanvas: N,
      terms: G
    };
    R && (K.setParams = R), O !== void 0 && (K.mayFailBecause = O), H && (K.expectedMetrics = H), o.push(K);
  }), o;
}
function Ev(l, u, c) {
  const o = Gl(l, u, c);
  if (!o) return;
  const r = [];
  return o.forEach((f, h) => {
    const m = `${u}[${h}]`, g = Pe(f.zh, `${m}.zh`, c), y = Pe(f.en, `${m}.en`, c), _ = Pe(f.gloss, `${m}.gloss`, c);
    g === void 0 || y === void 0 || _ === void 0 || r.push({ zh: g, en: y, gloss: _ });
  }), r;
}
function Tv(l, u, c) {
  if (l === void 0) return;
  const o = Gl(l, u, c);
  if (!o) return;
  const r = [];
  return o.forEach((f, h) => {
    const m = `${u}[${h}]`, g = Pe(f.ref, `${m}.ref`, c), y = Ga(f.keys, `${m}.keys`, c);
    g === void 0 || y === void 0 || r.push({ ref: g, keys: y });
  }), r;
}
function _v(l, u, c) {
  if (l === void 0) return;
  const o = Gl(l, u, c);
  if (!o) return;
  const r = [];
  return o.forEach((f, h) => {
    const m = `${u}[${h}]`, g = Pe(f.name, `${m}.name`, c), y = Vh(f.min, `${m}.min`, c), _ = Vh(f.max, `${m}.max`, c), E = Rp(f.note, `${m}.note`, c);
    if (g === void 0) return;
    const A = { name: g };
    y !== void 0 && (A.min = y), _ !== void 0 && (A.max = _), E !== void 0 && (A.note = E), r.push(A);
  }), r;
}
function Av(l, u) {
  if (l === void 0) {
    u.push({ path: "exercise", message: "is required and was not sent" });
    return;
  }
  if (!ru(l)) {
    u.push({ path: "exercise", message: `expected an object, got ${Nt(l)}` });
    return;
  }
  const c = Ga(l.removeRefs, "exercise.removeRefs", u), o = Pe(l.brief, "exercise.brief", u), r = Ga(l.hints, "exercise.hints", u), f = wv(l.rationales, "exercise.rationales", u);
  if (!(c === void 0 || o === void 0 || r === void 0 || f === void 0))
    return { removeRefs: c, brief: o, hints: r, rationales: f };
}
function Pe(l, u, c) {
  if (l === void 0) {
    c.push({ path: u, message: "is required and was not sent" });
    return;
  }
  if (typeof l != "string") {
    c.push({ path: u, message: `expected a string, got ${Nt(l)}` });
    return;
  }
  return l;
}
function Rp(l, u, c) {
  if (l !== void 0)
    return Pe(l, u, c);
}
function Up(l, u, c) {
  if (l === void 0) {
    c.push({ path: u, message: "is required and was not sent" });
    return;
  }
  if (typeof l != "number" || !Number.isFinite(l)) {
    c.push({ path: u, message: `expected a finite number, got ${Nt(l)}` });
    return;
  }
  return l;
}
function Vh(l, u, c) {
  if (l !== void 0)
    return Up(l, u, c);
}
function Ga(l, u, c) {
  if (l === void 0) {
    c.push({ path: u, message: "is required and was not sent" });
    return;
  }
  if (!Array.isArray(l)) {
    c.push({ path: u, message: `expected an array of strings, got ${Nt(l)}` });
    return;
  }
  const o = c.length;
  if (l.forEach((r, f) => {
    typeof r != "string" && c.push({
      path: `${u}[${f}]`,
      message: `expected a string, got ${Nt(r)}`
    });
  }), !(c.length > o))
    return l;
}
function Gl(l, u, c) {
  if (l === void 0) {
    c.push({ path: u, message: "is required and was not sent" });
    return;
  }
  if (!Array.isArray(l)) {
    c.push({ path: u, message: `expected an array, got ${Nt(l)}` });
    return;
  }
  const o = [];
  let r = !0;
  return l.forEach((f, h) => {
    if (!ru(f)) {
      c.push({
        path: `${u}[${h}]`,
        message: `expected an object, got ${Nt(f)}`
      }), r = !1;
      return;
    }
    o.push(f);
  }), r ? o : void 0;
}
function wv(l, u, c) {
  if (l === void 0) {
    c.push({ path: u, message: "is required and was not sent" });
    return;
  }
  if (!ru(l)) {
    c.push({ path: u, message: `expected an object, got ${Nt(l)}` });
    return;
  }
  const o = c.length, r = {};
  for (const [f, h] of Object.entries(l)) {
    if (typeof h != "string") {
      c.push({ path: `${u}.${f}`, message: `expected a string, got ${Nt(h)}` });
      continue;
    }
    r[f] = h;
  }
  return c.length > o ? void 0 : r;
}
function zv(l, u, c) {
  if (l === void 0) {
    c.push({ path: u, message: "is required and was not sent" });
    return;
  }
  if (typeof l != "string" || !Xh.includes(l)) {
    c.push({
      path: u,
      message: `expected one of ${Xh.map((o) => `'${o}'`).join(", ")}, got ${typeof l == "string" ? `'${l}'` : Nt(l)}`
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
const Mv = 8192;
async function xv(l, u, c) {
  var y, _, E, A;
  const o = c.maxRepairs ?? 2, r = ao(l), h = bp(l).order.map((R) => r.byNodeId[R]), m = {
    ...u,
    nodes: $v(l, r.byNodeId, h),
    edges: Hv(l, r.byNodeId)
  }, g = [
    { role: "system", content: dv(m) },
    { role: "user", content: hv(m) }
  ];
  for (let R = 1; ; R += 1) {
    if ((y = c.signal) != null && y.aborted) throw new Uv(R - 1);
    (_ = c.onProgress) == null || _.call(c, { phase: "asking", attempt: R });
    const O = await c.llm.chat(Dv(g, c), {}, c.signal);
    if (O.truncated)
      throw new Zh(
        "the model ran out of output tokens partway through the plan, so any steps after the cut are simply absent; refusing to build a lesson from half an answer"
      );
    if (O.unparseableToolArguments)
      throw new Zh(
        "the tool call arguments did not survive the trip and the proxy replaced them with a parse-error placeholder, so there is no plan in this turn to read"
      );
    const N = O.toolCalls.find((ee) => ee.name === Bl.name), H = N ? vv(N.arguments) : [{
      path: "",
      message: `the answer did not call ${Bl.name}, so it contains no plan`
    }];
    if (Array.isArray(H)) {
      if (R > o) throw new Cv(H, R);
      g.push(O.message), Qh(g, O.toolCalls, { accepted: !1, problems: H }), g.push({ role: "user", content: Rv(H) });
      continue;
    }
    (E = c.onProgress) == null || E.call(c, { phase: "checking", attempt: R });
    const G = Nv(l, r.byRef, r.byNodeId, h, H), K = yp(
      G,
      H.steps.map((ee) => ({ body: ee.body, refs: ee.refs }))
    );
    if (K.length === 0) return { draft: H, issues: [], attempts: R };
    if (R > o) return { draft: H, issues: K, attempts: R };
    (A = c.onProgress) == null || A.call(c, { phase: "repairing", attempt: R });
    const ne = Qy(G);
    g.push(O.message), Qh(g, O.toolCalls, Ov(ne)), g.push({ role: "user", content: pv(K, ne.changed) });
  }
}
function Ov(l) {
  if (l.changed.length === 0)
    return { accepted: !1, corrected: !1 };
  const u = new Set(l.changed);
  return {
    accepted: !1,
    corrected: !0,
    steps: l.groups.map((c, o) => ({
      index: o,
      refs: c.refs,
      rewrite: u.has(o)
    }))
  };
}
function Qh(l, u, c) {
  let o = !1;
  for (const r of u) {
    const f = !o && r.name === Bl.name;
    f && (o = !0), l.push({
      role: "tool",
      tool_call_id: r.id,
      content: JSON.stringify(f ? c : { accepted: !1, ignored: "only the first plan in a turn is read" })
    });
  }
}
function Rv(l) {
  return [
    "That answer could not be read as a lesson plan.",
    "",
    ...l.map((u) => `- ${u.path === "" ? "(the arguments)" : u.path}: ${u.message}`),
    "",
    `Call ${Bl.name} again with the whole plan, fixing exactly what is`,
    "listed above and changing nothing else."
  ].join(`
`);
}
class Uv extends Error {
  constructor(c) {
    super(
      `the decomposition was aborted after ${c} completed turn${c === 1 ? "" : "s"}`
    );
    /** Turns that had finished before the cancel. */
    Wn(this, "attempts");
    this.name = "DecomposeAbortedError", this.attempts = c;
  }
}
class Zh extends Error {
  constructor(u) {
    super(u), this.name = "TruncatedAnswerError";
  }
}
class Cv extends Error {
  constructor(c, o) {
    super(
      `after ${o} attempt${o === 1 ? "" : "s"} the model never returned a readable lesson plan; the last answer had ${c.length} problem${c.length === 1 ? "" : "s"}: ` + c.map((r) => `${r.path === "" ? "(the arguments)" : r.path}: ${r.message}`).join("; ")
    );
    Wn(this, "problems");
    Wn(this, "attempts");
    this.name = "UnusableAnswerError", this.problems = c, this.attempts = o;
  }
}
function Dv(l, u) {
  const c = {
    provider: u.provider,
    model: u.model,
    messages: l,
    tools: [Bl],
    max_tokens: Mv
  };
  return u.apiKey && (c.api_key = u.apiKey), u.baseUrl && (c.base_url = u.baseUrl), c;
}
function Nv(l, u, c, o, r) {
  return {
    graph: l,
    byRef: u,
    byNodeId: c,
    canonicalOrder: o,
    groups: r.steps.map((f) => ({ refs: f.refs }))
  };
}
function $v(l, u, c) {
  const o = new Map(l.nodes.map((f) => [u[f.id], f])), r = [];
  for (const f of c) {
    const h = o.get(f);
    h && r.push({ ref: f, nodeType: h.type, params: { ...h.data.params } });
  }
  return r;
}
function Hv(l, u) {
  const c = [];
  for (const o of l.edges) {
    const r = u[o.source], f = u[o.target];
    r === void 0 || f === void 0 || c.push({
      source: r,
      sourceHandle: o.sourceHandle,
      target: f,
      targetHandle: o.targetHandle
    });
  }
  return c;
}
const kh = {
  "zh-TW": {
    title: "解答說明",
    intro: (l) => `這份練習故意拿掉了 ${l} 個節點。以下依照學生應該補回去的順序列出。`,
    noGaps: "這一課沒有設計練習題。",
    warning: "提醒：起始圖**本來就通不過驗證**，缺的節點補齊之前一定會報錯。這是練習的一部分，不是檔案壞了。",
    gap: (l, u, c) => `第 ${l} 個缺口：${u}（${c}）`,
    params: "參數",
    noParams: "這個節點沒有要設定的參數。",
    edges: "要接的線",
    noEdges: "這個節點沒有連線。",
    incoming: (l, u, c) => `從 ${l} 的 ${u} 接進本節點的 ${c}`,
    outgoing: (l, u, c) => `從本節點的 ${l} 接到 ${u} 的 ${c}`,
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
    gap: (l, u, c) => `Gap ${l}: ${u} (${c})`,
    params: "Parameters",
    noParams: "This node has no parameters to set.",
    edges: "Connections to restore",
    noEdges: "This node has no connections.",
    incoming: (l, u, c) => `from ${l}.${u} into this node's ${c}`,
    outgoing: (l, u, c) => `from this node's ${l} into ${u}.${c}`,
    why: "Why this gap",
    hint: "Hint",
    labelSeparator: ": "
  }
};
function jv(l) {
  return kh[l] ?? kh["zh-TW"];
}
function Lv(l) {
  const u = jv(l.locale), { removed: c, hints: o } = l.exercise, r = qv(l), f = [`# ${u.title}${u.labelSeparator}${l.title}`, ""];
  return c.length === 0 ? (f.push(u.noGaps, ""), f.join(`
`)) : (f.push(u.intro(c.length), "", u.warning, ""), c.forEach((h, m) => {
    f.push(`## ${u.gap(m + 1, h.ref, h.nodeType)}`, ""), f.push(...Gv(h, u)), f.push(...Yv(h, u, r)), h.rationale && f.push(`**${u.why}**${u.labelSeparator}${h.rationale}`, "");
    const g = o[m];
    g && f.push(`**${u.hint}**${u.labelSeparator}${g}`, "");
  }), f.join(`
`));
}
function qv(l) {
  const { byNodeId: u } = ao(l.finalGraph);
  return (c) => u[c] ?? c;
}
const Bv = 80;
function Gv(l, u) {
  const c = Object.entries(l.params).map(
    ([f, h]) => [f, Vv(h)]
  );
  if (c.length === 0) return [u.noParams, ""];
  const o = c.filter(([, f]) => Kh(f)), r = c.filter(([, f]) => !Kh(f));
  return [
    `**${u.params}**`,
    "",
    ...o.map(([f, h]) => `- \`${f}\` = \`${h}\``),
    "",
    ...r.flatMap(([f, h]) => [`\`${f}\` =`, "", "```", h, "```", ""])
  ];
}
function Kh(l) {
  return l.length <= Bv && !l.includes(`
`);
}
function Yv(l, u, c) {
  return l.edges.length === 0 ? [u.noEdges, ""] : [
    `**${u.edges}**`,
    "",
    ...l.edges.map((o) => `- ${Xv(o, u, c)}`),
    ""
  ];
}
function Xv(l, u, c) {
  return l.outgoing ? u.outgoing(l.sourceHandle, c(l.target), l.targetHandle) : u.incoming(c(l.source), l.sourceHandle, l.targetHandle);
}
function Vv(l) {
  const u = typeof l == "string" ? l : JSON.stringify(l);
  return u === void 0 ? String(l) : u;
}
function Cp(l, u, c) {
  const o = [...u].sort((f, h) => h.zh.length - f.zh.length);
  let r = !1;
  return l.split(`
`).map((f) => Qv.test(f) ? (r = !r, f) : r ? f : Zv(f, o, c)).join(`
`);
}
const Qv = /^\s{0,3}(```|~~~)/, Gc = /(`+)[\s\S]*?\1/g;
function Zv(l, u, c) {
  let o = "", r = 0;
  Gc.lastIndex = 0;
  for (let f = Gc.exec(l); f !== null; f = Gc.exec(l))
    o += Jh(l.slice(r, f.index), u, c), o += f[0], r = f.index + f[0].length;
  return o + Jh(l.slice(r), u, c);
}
const Yc = /[（(][^）)]*[）)]/g;
function kv(l) {
  const u = [];
  Yc.lastIndex = 0;
  for (let c = Yc.exec(l); c !== null; c = Yc.exec(l))
    u.push({ start: c.index, end: c.index + c[0].length, lower: c[0].toLowerCase() });
  return u;
}
function Kv(l, u, c, o) {
  const r = o.toLowerCase();
  return l.some(
    (f) => (
      // Straight after the term, or wrapped around it.
      (f.start === c || f.start < u && f.end >= c) && f.lower.includes(r)
    )
  );
}
function Jh(l, u, c) {
  const o = kv(l);
  let r = "", f = 0;
  for (; f < l.length; ) {
    const h = u.find((y) => l.startsWith(y.zh, f));
    if (!h) {
      r += l[f], f += 1;
      continue;
    }
    const m = f + h.zh.length, g = c.has(h.zh) || Kv(o, f, m, h.en);
    r += g ? h.zh : `${h.zh}（${h.en}）`, c.add(h.zh), f = m;
  }
  return r;
}
const Fh = {
  "zh-TW": {
    problem: "這堂課要解決的問題",
    goals: "學習目標",
    goalSteps: (l) => `（步驟 ${l}）`,
    listSeparator: "、",
    step: (l, u) => `步驟 ${l}：${u}`,
    canvas: "畫布應該長這樣",
    labelSeparator: "：",
    metrics: "預期數值",
    recorded: "實際執行結果",
    runSummary: (l, u, c) => `${l}，花了 ${u} 秒。${c}`,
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
    step: (l, u) => `Step ${l}: ${u}`,
    canvas: "What the canvas should look like",
    labelSeparator: ": ",
    metrics: "Expected metrics",
    recorded: "What the run recorded",
    runSummary: (l, u, c) => `${l}, took ${u} s. ${c}`,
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
function Jv(l) {
  return Fh[l] ?? Fh["zh-TW"];
}
const Fv = "images/";
function Wv(l, u = {}) {
  const c = Pv(u.assetPath ?? Fv), o = Jv(l.locale), r = new Map(l.steps.map((h) => [h.id, h.index])), f = /* @__PURE__ */ new Set();
  return [
    ub(l),
    `# ${l.title}`,
    "",
    `## ${o.problem}`,
    "",
    l.problemRestated,
    "",
    `## ${o.goals}`,
    "",
    ...l.goals.map((h) => ib(h, r, o)),
    "",
    ...l.steps.map((h) => eb(h, l, o, f, c)),
    Iv(l, o)
  ].join(`
`);
}
function Iv(l, u) {
  const c = so(l.id), o = [`## ${u.exercise}`, "", l.exercise.brief, ""];
  return l.exercise.hints.forEach((r, f) => {
    o.push("<details>", `<summary>${u.hint(f + 1)}</summary>`, "", r, "", "</details>", "");
  }), o.push(
    `**${u.files}**`,
    "",
    `- ${u.starterFile}${u.labelSeparator}\`${c.starter}\``,
    `- ${u.answerKeyFile}${u.labelSeparator}\`${c.answerKey}\``,
    `- ${u.answerGraphFile}${u.labelSeparator}\`${c.answerGraph}\``,
    ""
  ), o.join(`
`);
}
function so(l) {
  return {
    starter: `${l}.starter.json`,
    answerGraph: `${l}.answer.json`,
    // Not prefixed by the lesson id: a teacher opens one archive at a time,
    // and `answer-key.md` says what it is at a glance.
    answerKey: "answer-key.md"
  };
}
function Pv(l) {
  return l === "" || l.endsWith("/") ? l : `${l}/`;
}
function eb(l, u, c, o, r) {
  var y;
  const f = [
    `## ${c.step(l.index, l.title)}`,
    "",
    `> ${l.summary}`,
    "",
    Cp(l.body, u.glossary, o),
    ""
  ];
  l.screenshot && f.push(`![${l.screenshot.alt}](${r}${l.screenshot.asset})`, ""), f.push(`**${c.canvas}**${c.labelSeparator}${l.expected.canvas}`, ""), l.expected.metrics && l.expected.metrics.length > 0 && f.push(`**${c.metrics}**`, "", ...l.expected.metrics.map((_) => ab(_, c)), "");
  const h = tb(l, c);
  h && f.push(h, "");
  const m = nb(l, c);
  m && f.push(m, "");
  const g = (y = l.verification) == null ? void 0 : y.run;
  if (g) {
    const _ = Object.entries(g.finalMetrics).map(([A, R]) => `${A} = ${R}`).join(c.listSeparator), E = c.runSummary(c.runStatus[g.status], lb(g.durationMs), _);
    f.push(`**${c.recorded}**${c.labelSeparator}${E}`, "");
  }
  return f.join(`
`);
}
function tb(l, u) {
  var o, r;
  if (l.checkpoint.kind !== "may-fail" || l.verification && l.verification.outcome !== "ok") return null;
  const c = ((r = (o = l.verification) == null ? void 0 : o.validate) == null ? void 0 : r.errors) ?? [];
  return Dp([
    `**${u.mayFail}**${u.labelSeparator}${l.checkpoint.because}`,
    ...c.length === 0 ? [] : ["", ...c.map((f) => `- ${u.graphCheck}${u.labelSeparator}${f}`)]
  ]);
}
function Dp(l) {
  return l.map((u) => u === "" ? ">" : `> ${u}`).join(`
`);
}
function nb(l, u) {
  var r;
  const c = l.verification;
  if (!c || c.outcome === "ok") return null;
  const o = [];
  for (const f of c.applied.failed)
    o.push(`- ${u.refusedOp}${u.labelSeparator}${f.op.op} — ${f.error}`);
  for (const f of ((r = c.validate) == null ? void 0 : r.errors) ?? [])
    o.push(`- ${u.graphCheck}${u.labelSeparator}${f}`);
  if (c.run) {
    o.push(`- ${u.runResult}${u.labelSeparator}${u.runStatus[c.run.status]}`);
    for (const f of c.run.unmet)
      o.push(`- ${u.unmet}${u.labelSeparator}${f}`);
  }
  return Dp([`**${u.notVerified}**`, "", ...o]);
}
function ab(l, u) {
  const c = [];
  l.min !== void 0 && c.push(`≥ ${l.min}`), l.max !== void 0 && c.push(`≤ ${l.max}`);
  const o = c.length > 0 ? ` ${c.join(", ")}` : "";
  return `- ${l.name}${o}${l.note ? u.note(l.note) : ""}`;
}
function lb(l) {
  return (l / 1e3).toFixed(1);
}
function ib(l, u, c) {
  const o = l.steps.map((r) => u.get(r)).filter((r) => r !== void 0);
  return o.length === 0 ? `- ${l.text}` : `- ${l.text}${c.goalSteps(o.join(c.listSeparator))}`;
}
function ub(l) {
  return `${[
    "---",
    `title: ${Xc(l.title)}`,
    `audience: ${Xc(l.audience)}`,
    `estimatedMinutes: ${l.estimatedMinutes}`,
    "prerequisites:",
    ...l.prerequisites.map((c) => `  - ${Xc(c)}`),
    "---"
  ].join(`
`)}
`;
}
function Xc(l) {
  return `"${l.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}
const Wh = {
  "zh-TW": {
    audience: (l) => `對象：${l}`,
    minutes: (l) => `約 ${l} 分鐘`,
    prerequisites: (l) => `先備知識：${l}`,
    listSeparator: "、",
    problem: "這堂課要解決的問題",
    goals: "學習目標",
    goalSteps: (l) => `（步驟 ${l}）`,
    step: (l, u) => `步驟 ${l}：${u}`,
    canvas: "畫布應該長這樣",
    labelSeparator: "：",
    metrics: "預期數值",
    recorded: "實際執行結果",
    runSummary: (l, u, c) => `${l}，花了 ${u} 秒。${c}`,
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
    step: (l, u) => `Step ${l}: ${u}`,
    canvas: "What the canvas should look like",
    labelSeparator: ": ",
    metrics: "Expected metrics",
    recorded: "What the run recorded",
    runSummary: (l, u, c) => `${l}, took ${u} s. ${c}`,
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
function sb(l) {
  return Wh[l] ?? Wh["zh-TW"];
}
const cb = `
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
function ob(l, u) {
  const c = sb(l.locale), o = new Map(l.steps.map((h) => [h.id, h.index])), r = /* @__PURE__ */ new Set(), f = [
    `<h1>${Ee(l.title)}</h1>`,
    `<p class="meta"><span>${Ee(c.audience(l.audience))}</span><span>${Ee(c.minutes(l.estimatedMinutes))}</span></p>`,
    ...l.prerequisites.length === 0 ? [] : [
      `<p class="meta">${Ee(
        c.prerequisites(l.prerequisites.join(c.listSeparator))
      )}</p>`
    ],
    `<h2>${Ee(c.problem)}</h2>`,
    ...su(l.problemRestated),
    `<h2>${Ee(c.goals)}</h2>`,
    "<ul>",
    ...l.goals.map((h) => fb(h, o, c)),
    "</ul>",
    ...l.steps.map((h) => db(h, l, c, r, u)),
    ...rb(l, c)
  ];
  return [
    "<!DOCTYPE html>",
    `<html lang="${Ee(l.locale)}">`,
    "<head>",
    '<meta charset="utf-8">',
    `<title>${Ee(l.title)}</title>`,
    "<style>",
    cb.trim(),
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
function rb(l, u) {
  const c = so(l.id);
  return [
    // Its own class as well as `step`, so the print rules apply but a count of
    // the lesson's steps is not quietly one too high.
    '<section class="step exercise">',
    `<h2>${Ee(u.exercise)}</h2>`,
    ...su(l.exercise.brief),
    ...l.exercise.hints.flatMap((o, r) => [
      '<div class="hint">',
      `<h3>${Ee(u.hint(r + 1))}</h3>`,
      ...su(o),
      "</div>"
    ]),
    `<p class="files"><strong>${Ee(u.files)}</strong></p>`,
    ...co([
      `${u.starterFile}${u.labelSeparator}${c.starter}`,
      `${u.answerKeyFile}${u.labelSeparator}${c.answerKey}`,
      `${u.answerGraphFile}${u.labelSeparator}${c.answerGraph}`
    ]),
    "</section>"
  ];
}
function fb(l, u, c) {
  const o = l.steps.map((f) => u.get(f)).filter((f) => f !== void 0), r = o.length === 0 ? "" : c.goalSteps(o.join(c.listSeparator));
  return `<li>${Ee(l.text + r)}</li>`;
}
function db(l, u, c, o, r) {
  return [
    '<section class="step">',
    `<h2>${Ee(c.step(l.index, l.title))}</h2>`,
    `<p class="summary">${Ee(l.summary)}</p>`,
    ...su(Cp(l.body, u.glossary, o)),
    ...yb(l, r),
    `<p class="expected"><strong>${Ee(c.canvas)}</strong>${Ee(c.labelSeparator + l.expected.canvas)}</p>`,
    ...mb(l, c),
    ...hb(l, c),
    ...pb(l, c),
    ...gb(l, c),
    "</section>"
  ].join(`
`);
}
function hb(l, u) {
  var o, r;
  if (l.checkpoint.kind !== "may-fail") return [];
  if (l.verification && l.verification.outcome !== "ok") return [];
  const c = ((r = (o = l.verification) == null ? void 0 : o.validate) == null ? void 0 : r.errors) ?? [];
  return [
    '<div class="note">',
    `<p><strong>${Ee(u.mayFail)}</strong>${Ee(u.labelSeparator + l.checkpoint.because)}</p>`,
    ...co(c.map((f) => u.graphCheck + u.labelSeparator + f)),
    "</div>"
  ];
}
function pb(l, u) {
  var r;
  const c = l.verification;
  if (!c || c.outcome === "ok") return [];
  const o = [
    ...c.applied.failed.map(
      (f) => `${u.refusedOp}${u.labelSeparator}${f.op.op} - ${f.error}`
    ),
    ...(((r = c.validate) == null ? void 0 : r.errors) ?? []).map(
      (f) => `${u.graphCheck}${u.labelSeparator}${f}`
    )
  ];
  return c.run && (o.push(`${u.runResult}${u.labelSeparator}${u.runStatus[c.run.status]}`), o.push(...c.run.unmet.map((f) => `${u.unmet}${u.labelSeparator}${f}`))), [
    '<div class="warn">',
    `<p><strong>${Ee(u.notVerified)}</strong></p>`,
    ...co(o),
    "</div>"
  ];
}
function co(l) {
  return l.length === 0 ? [] : ["<ul>", ...l.map((u) => `<li>${Ee(u)}</li>`), "</ul>"];
}
function mb(l, u) {
  const c = l.expected.metrics ?? [];
  if (c.length === 0) return [];
  const o = c.map((r) => {
    const f = [];
    r.min !== void 0 && f.push(`≥ ${r.min}`), r.max !== void 0 && f.push(`≤ ${r.max}`);
    const h = f.length === 0 ? "" : ` ${f.join(", ")}`, m = r.note ? u.note(r.note) : "";
    return `<li>${Ee(r.name + h + m)}</li>`;
  });
  return [
    '<div class="note">',
    `<strong>${Ee(u.metrics)}</strong>`,
    '<ul class="metrics">',
    ...o,
    "</ul>",
    "</div>"
  ];
}
function gb(l, u) {
  var f;
  const c = (f = l.verification) == null ? void 0 : f.run;
  if (!c) return [];
  const o = Object.entries(c.finalMetrics).map(([h, m]) => `${h} = ${m}`).join(u.listSeparator), r = u.runSummary(u.runStatus[c.status], (c.durationMs / 1e3).toFixed(1), o);
  return [
    `<p class="recorded"><strong>${Ee(u.recorded)}</strong>${Ee(u.labelSeparator + r)}</p>`
  ];
}
function yb(l, u) {
  const c = l.screenshot;
  if (!c) return [];
  const o = u(c.asset);
  return o === void 0 ? ['<div class="shot">', `<p class="missing">${Ee(c.alt)}</p>`, "</div>"] : [
    '<div class="shot">',
    `<img src="${Ee(o)}" alt="${Ee(c.alt)}" width="${c.width}" height="${c.height}">`,
    "</div>"
  ];
}
function su(l) {
  const u = [];
  let c = [], o = null;
  const r = () => {
    c.length !== 0 && (u.push(`<p>${vb(c.join("<br>"))}</p>`), c = []);
  }, f = () => {
    o !== null && (u.push(`<pre><code>${o.join(`
`)}</code></pre>`), o = null);
  };
  for (const h of Ee(l).split(`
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
    c.push(h);
  }
  return f(), r(), u;
}
function vb(l) {
  return l.replace(/(`+)([\s\S]*?)\1/g, (u, c, o) => `<code>${o}</code>`);
}
function Ee(l) {
  return l.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const bb = Sb();
function Sb() {
  const l = new Uint32Array(256);
  for (let u = 0; u < 256; u++) {
    let c = u;
    for (let o = 0; o < 8; o++)
      c = c & 1 ? c >>> 1 ^ 3988292384 : c >>> 1;
    l[u] = c >>> 0;
  }
  return l;
}
function Eb(l) {
  let u = 4294967295;
  for (let c = 0; c < l.length; c++)
    u = u >>> 8 ^ bb[(u ^ l[c]) & 255];
  return (u ^ 4294967295) >>> 0;
}
const Tb = 67324752, _b = 33639248, Ab = 101010256, Wc = 30, Ic = 46, Np = 22, Vc = 20, Ih = 2048, Ph = 0;
function wb(l, u) {
  const c = xb(u), o = new TextEncoder(), r = l.map((A) => o.encode(A.path));
  zb(l, r);
  const f = l.map((A) => Eb(A.bytes)), h = [], m = [];
  let g = 0;
  for (const [A, R] of l.entries()) {
    const O = r[A];
    m.push(g);
    const N = new Uint8Array(Wc), H = new DataView(N.buffer);
    H.setUint32(0, Tb, !0), H.setUint16(4, Vc, !0), H.setUint16(6, Ih, !0), H.setUint16(8, Ph, !0), H.setUint16(10, c.time, !0), H.setUint16(12, c.date, !0), H.setUint32(14, f[A], !0), H.setUint32(18, R.bytes.length, !0), H.setUint32(22, R.bytes.length, !0), H.setUint16(26, O.length, !0), H.setUint16(28, 0, !0), h.push(N, O, R.bytes), g += Wc + O.length + R.bytes.length;
  }
  const y = g;
  for (const [A, R] of l.entries()) {
    const O = r[A], N = new Uint8Array(Ic), H = new DataView(N.buffer);
    H.setUint32(0, _b, !0), H.setUint16(4, Vc, !0), H.setUint16(6, Vc, !0), H.setUint16(8, Ih, !0), H.setUint16(10, Ph, !0), H.setUint16(12, c.time, !0), H.setUint16(14, c.date, !0), H.setUint32(16, f[A], !0), H.setUint32(20, R.bytes.length, !0), H.setUint32(24, R.bytes.length, !0), H.setUint16(28, O.length, !0), H.setUint16(30, 0, !0), H.setUint16(32, 0, !0), H.setUint16(34, 0, !0), H.setUint16(36, 0, !0), H.setUint32(38, 0, !0), H.setUint32(42, m[A], !0), h.push(N, O), g += Ic + O.length;
  }
  const _ = new Uint8Array(Np), E = new DataView(_.buffer);
  return E.setUint32(0, Ab, !0), E.setUint16(4, 0, !0), E.setUint16(6, 0, !0), E.setUint16(8, l.length, !0), E.setUint16(10, l.length, !0), E.setUint32(12, g - y, !0), E.setUint32(16, y, !0), E.setUint16(20, 0, !0), h.push(_), Ob(h);
}
function zb(l, u) {
  if (l.length > 65535)
    throw new Error(
      `zip: ${l.length} entries exceeds the 65535 a non-ZIP64 archive can record.`
    );
  const c = /* @__PURE__ */ new Set();
  for (const [r, f] of l.entries()) {
    if (Mb(f.path), c.has(f.path))
      throw new Error(`zip: duplicate path ${f.path}.`);
    if (c.add(f.path), u[r].length > 65535)
      throw new Error(
        `zip: path is ${u[r].length} bytes as UTF-8, past the 65535 a name field can state.`
      );
  }
  const o = l.reduce(
    (r, f, h) => r + Wc + Ic + 2 * u[h].length + f.bytes.length,
    Np
  );
  if (o > 4294967295)
    throw new Error(
      `zip: archive would be ${o} bytes, past the 4 GiB a non-ZIP64 archive can address.`
    );
}
function Mb(l) {
  if (l === "")
    throw new Error("zip: an entry path may not be empty.");
  if (l.includes("\\"))
    throw new Error(`zip: path ${l} contains a backslash; separators are forward slashes.`);
  if (/[\u0000-\u001f\u007f]/.test(l))
    throw new Error(`zip: path ${JSON.stringify(l)} contains a control character.`);
  for (const u of l.split("/")) {
    if (u === "")
      throw new Error(
        `zip: path ${l} has an empty segment; it must be relative and name a file.`
      );
    if (u === "." || u === "..")
      throw new Error(`zip: path ${l} contains a ${u} segment.`);
  }
}
function xb(l) {
  const u = l.getUTCFullYear();
  if (Number.isNaN(u))
    throw new Error("zip: the archive timestamp is not a valid Date.");
  if (u < 1980 || u > 2107)
    throw new Error(
      `zip: ${u} is outside the 1980 to 2107 range a DOS timestamp can represent.`
    );
  const c = u - 1980 << 9 | l.getUTCMonth() + 1 << 5 | l.getUTCDate(), o = l.getUTCHours() << 11 | l.getUTCMinutes() << 5 | l.getUTCSeconds() >> 1;
  return { date: c, time: o };
}
function Ob(l) {
  const u = l.reduce((r, f) => r + f.length, 0), c = new Uint8Array(u);
  let o = 0;
  for (const r of l)
    c.set(r, o), o += r.length;
  return c;
}
const Rb = /^[A-Za-z0-9._-]+$/;
function Ub(l, u) {
  $p(l);
  const c = u.getUTCFullYear();
  if (Number.isNaN(c))
    throw new Error("archive: the build timestamp is not a valid Date.");
  const o = String(u.getUTCMonth() + 1).padStart(2, "0"), r = String(u.getUTCDate()).padStart(2, "0");
  return `lesson-${l}-${c}${o}${r}.zip`;
}
function $p(l) {
  if (!Rb.test(l))
    throw new Error(
      `archive: lesson id ${JSON.stringify(l)} is not a slug; it may only contain letters, digits, dot, hyphen and underscore.`
    );
}
const Cb = /[:*?"<>|]/, Db = /* @__PURE__ */ new Set([
  "con",
  "prn",
  "aux",
  "nul",
  ...Array.from({ length: 9 }, (l, u) => `com${u + 1}`),
  ...Array.from({ length: 9 }, (l, u) => `lpt${u + 1}`)
]);
function Nb(l, u) {
  if ($p(l.lessonId), l.files.length === 0)
    throw new Error("archive: a lesson archive with no files in it is not worth downloading.");
  const c = /* @__PURE__ */ new Map();
  for (const o of l.files) {
    $b(o.path);
    const r = o.path.toLowerCase(), f = c.get(r);
    if (f !== void 0)
      throw new Error(
        `archive: ${f} and ${o.path} differ only in case, and would overwrite each other on Windows and macOS.`
      );
    c.set(r, o.path);
  }
  return wb(l.files, u);
}
function $b(l) {
  for (const u of l.split("/")) {
    if (Cb.test(u))
      throw new Error(
        `archive: ${l} contains a character Windows cannot put in a filename.`
      );
    if (u.endsWith(".") || u.endsWith(" "))
      throw new Error(
        `archive: ${l} has a segment ending in a dot or a space, which Windows would silently rename.`
      );
    const c = u.split(".")[0].toLowerCase();
    if (Db.has(c))
      throw new Error(`archive: ${l} uses ${c}, which is a reserved device name on Windows.`);
  }
}
const Hb = new TextEncoder(), On = (l) => Hb.encode(l);
function jb(l, u, c) {
  var f;
  const o = so(l.id), r = [
    { path: "README.txt", bytes: On(qb(l, o)) },
    { path: "lesson.md", bytes: On(Wv(l)) },
    {
      path: "lesson.html",
      // The printable page must carry its own pictures: it is opened straight
      // from the extracted folder, where a relative path into images/ works
      // but an emailed single file would not.
      bytes: On(ob(l, (h) => c(h) || void 0))
    },
    { path: "lesson.json", bytes: On(`${JSON.stringify(l, null, 2)}
`) },
    { path: "graph.json", bytes: On(`${JSON.stringify(l.finalGraph, null, 2)}
`) },
    { path: o.starter, bytes: On(`${JSON.stringify(l.exercise.starterGraph, null, 2)}
`) },
    { path: o.answerGraph, bytes: On(`${JSON.stringify(l.exercise.answerGraph, null, 2)}
`) },
    { path: o.answerKey, bytes: On(Lv(l)) }
  ];
  for (const h of l.steps) {
    const m = (f = h.screenshot) == null ? void 0 : f.asset;
    if (!m) continue;
    const g = u.get(m);
    g && r.push({ path: m, bytes: g });
  }
  return r;
}
function Lb(l, u, c, o) {
  const r = jb(l, u, c);
  return {
    name: Ub(l.id, o),
    bytes: Nb({ lessonId: l.id, files: r }, o)
  };
}
const ep = {
  "zh-TW": (l, u) => `${l.title}

這個資料夾裡有什麼

  lesson.md          教材本體，用任何 Markdown 閱讀器打開
  lesson.html        可列印版。用瀏覽器打開，按 Ctrl+P，選「另存為 PDF」
  lesson.json        機器可讀的教材，可以再匯入回產生器
  graph.json         完成的圖，已經確認跑得起來
  ${u.starter}${" ".repeat(Math.max(1, 19 - u.starter.length))}給學生的起始圖，故意留了缺口
  ${u.answerGraph}${" ".repeat(Math.max(1, 19 - u.answerGraph.length))}完整的圖，也就是練習的答案
  ${u.answerKey}${" ".repeat(Math.max(1, 19 - u.answerKey.length))}拿掉了哪些節點、參數是什麼、為什麼挖那裡
  images/            每一個步驟的截圖

起始圖本來就通不過驗證，缺的節點補齊之前一定會報錯。那是練習的一部分。

在 CodefyUI 裡用「檔案 > 載入」開啟 .json 檔。
`,
  en: (l, u) => `${l.title}

What is in this folder

  lesson.md          the lesson itself; open it in any Markdown reader
  lesson.html        printable. Open in a browser, press Ctrl+P, "Save as PDF"
  lesson.json        the machine-readable lesson, re-importable
  graph.json         the finished graph, confirmed to run
  ${u.starter}       the student's starter graph, with deliberate gaps
  ${u.answerGraph}   the complete graph, which is the exercise's answer
  ${u.answerKey}     which nodes were removed, their settings, and why
  images/            one screenshot per step

The starter graph is expected to fail validation until the gaps are filled.
That is the exercise, not a broken file.

Open a .json file in CodefyUI with File > Load.
`
};
function qb(l, u) {
  return (ep[l.locale] ?? ep["zh-TW"])(l, u);
}
function Bb(l) {
  const u = (o) => String(o).padStart(2, "0");
  return `__selflearn_backup_${`${l.getUTCFullYear()}-${u(l.getUTCMonth() + 1)}-${u(l.getUTCDate())}_${u(l.getUTCHours())}${u(l.getUTCMinutes())}-${u(l.getUTCSeconds())}`}`;
}
async function Gb(l, u, c) {
  const o = Bb(c);
  try {
    const r = await l.http.fetch("/api/graph/save", {
      method: "POST",
      headers: { "content-type": "application/json" },
      // A copy, so the user's own graph object keeps the name they gave it.
      body: JSON.stringify({ ...u, name: o })
    });
    return r.ok ? { ok: !0, name: o } : { ok: !1, error: `save returned HTTP ${r.status}` };
  } catch (r) {
    return { ok: !1, error: r instanceof Error ? r.message : String(r) };
  }
}
function Yb(l, u) {
  if (l.match(/^[a-z]+:\/\//i))
    return l;
  if (l.match(/^\/\//))
    return window.location.protocol + l;
  if (l.match(/^[a-z]+:/i))
    return l;
  const c = document.implementation.createHTMLDocument(), o = c.createElement("base"), r = c.createElement("a");
  return c.head.appendChild(o), c.body.appendChild(r), u && (o.href = u), r.href = l, r.href;
}
const Xb = /* @__PURE__ */ (() => {
  let l = 0;
  const u = () => (
    // eslint-disable-next-line no-bitwise
    `0000${(Math.random() * 36 ** 4 << 0).toString(36)}`.slice(-4)
  );
  return () => (l += 1, `u${u()}${l}`);
})();
function Rn(l) {
  const u = [];
  for (let c = 0, o = l.length; c < o; c++)
    u.push(l[c]);
  return u;
}
let qa = null;
function Hp(l = {}) {
  return qa || (l.includeStyleProperties ? (qa = l.includeStyleProperties, qa) : (qa = Rn(window.getComputedStyle(document.documentElement)), qa));
}
function cu(l, u) {
  const o = (l.ownerDocument.defaultView || window).getComputedStyle(l).getPropertyValue(u);
  return o ? parseFloat(o.replace("px", "")) : 0;
}
function Vb(l) {
  const u = cu(l, "border-left-width"), c = cu(l, "border-right-width");
  return l.clientWidth + u + c;
}
function Qb(l) {
  const u = cu(l, "border-top-width"), c = cu(l, "border-bottom-width");
  return l.clientHeight + u + c;
}
function jp(l, u = {}) {
  const c = u.width || Vb(l), o = u.height || Qb(l);
  return { width: c, height: o };
}
function Zb() {
  let l, u;
  try {
    u = process;
  } catch {
  }
  const c = u && u.env ? u.env.devicePixelRatio : null;
  return c && (l = parseInt(c, 10), Number.isNaN(l) && (l = 1)), l || window.devicePixelRatio || 1;
}
const St = 16384;
function kb(l) {
  (l.width > St || l.height > St) && (l.width > St && l.height > St ? l.width > l.height ? (l.height *= St / l.width, l.width = St) : (l.width *= St / l.height, l.height = St) : l.width > St ? (l.height *= St / l.width, l.width = St) : (l.width *= St / l.height, l.height = St));
}
function Kb(l, u = {}) {
  return l.toBlob ? new Promise((c) => {
    l.toBlob(c, u.type ? u.type : "image/png", u.quality ? u.quality : 1);
  }) : new Promise((c) => {
    const o = window.atob(l.toDataURL(u.type ? u.type : void 0, u.quality ? u.quality : void 0).split(",")[1]), r = o.length, f = new Uint8Array(r);
    for (let h = 0; h < r; h += 1)
      f[h] = o.charCodeAt(h);
    c(new Blob([f], {
      type: u.type ? u.type : "image/png"
    }));
  });
}
function ou(l) {
  return new Promise((u, c) => {
    const o = new Image();
    o.onload = () => {
      o.decode().then(() => {
        requestAnimationFrame(() => u(o));
      });
    }, o.onerror = c, o.crossOrigin = "anonymous", o.decoding = "async", o.src = l;
  });
}
async function Jb(l) {
  return Promise.resolve().then(() => new XMLSerializer().serializeToString(l)).then(encodeURIComponent).then((u) => `data:image/svg+xml;charset=utf-8,${u}`);
}
async function Fb(l, u, c) {
  const o = "http://www.w3.org/2000/svg", r = document.createElementNS(o, "svg"), f = document.createElementNS(o, "foreignObject");
  return r.setAttribute("width", `${u}`), r.setAttribute("height", `${c}`), r.setAttribute("viewBox", `0 0 ${u} ${c}`), f.setAttribute("width", "100%"), f.setAttribute("height", "100%"), f.setAttribute("x", "0"), f.setAttribute("y", "0"), f.setAttribute("externalResourcesRequired", "true"), r.appendChild(f), f.appendChild(l), Jb(r);
}
const ot = (l, u) => {
  if (l instanceof u)
    return !0;
  const c = Object.getPrototypeOf(l);
  return c === null ? !1 : c.constructor.name === u.name || ot(c, u);
};
function Wb(l) {
  const u = l.getPropertyValue("content");
  return `${l.cssText} content: '${u.replace(/'|"/g, "")}';`;
}
function Ib(l, u) {
  return Hp(u).map((c) => {
    const o = l.getPropertyValue(c), r = l.getPropertyPriority(c);
    return `${c}: ${o}${r ? " !important" : ""};`;
  }).join(" ");
}
function Pb(l, u, c, o) {
  const r = `.${l}:${u}`, f = c.cssText ? Wb(c) : Ib(c, o);
  return document.createTextNode(`${r}{${f}}`);
}
function tp(l, u, c, o) {
  const r = window.getComputedStyle(l, c), f = r.getPropertyValue("content");
  if (f === "" || f === "none")
    return;
  const h = Xb();
  try {
    u.className = `${u.className} ${h}`;
  } catch {
    return;
  }
  const m = document.createElement("style");
  m.appendChild(Pb(h, c, r, o)), u.appendChild(m);
}
function eS(l, u, c) {
  tp(l, u, ":before", c), tp(l, u, ":after", c);
}
const np = "application/font-woff", ap = "image/jpeg", tS = {
  woff: np,
  woff2: np,
  ttf: "application/font-truetype",
  eot: "application/vnd.ms-fontobject",
  png: "image/png",
  jpg: ap,
  jpeg: ap,
  gif: "image/gif",
  tiff: "image/tiff",
  svg: "image/svg+xml",
  webp: "image/webp"
};
function nS(l) {
  const u = /\.([^./]*?)$/g.exec(l);
  return u ? u[1] : "";
}
function oo(l) {
  const u = nS(l).toLowerCase();
  return tS[u] || "";
}
function aS(l) {
  return l.split(/,/)[1];
}
function Pc(l) {
  return l.search(/^(data:)/) !== -1;
}
function lS(l, u) {
  return `data:${u};base64,${l}`;
}
async function Lp(l, u, c) {
  const o = await fetch(l, u);
  if (o.status === 404)
    throw new Error(`Resource "${o.url}" not found`);
  const r = await o.blob();
  return new Promise((f, h) => {
    const m = new FileReader();
    m.onerror = h, m.onloadend = () => {
      try {
        f(c({ res: o, result: m.result }));
      } catch (g) {
        h(g);
      }
    }, m.readAsDataURL(r);
  });
}
const Qc = {};
function iS(l, u, c) {
  let o = l.replace(/\?.*/, "");
  return c && (o = l), /ttf|otf|eot|woff2?/i.test(o) && (o = o.replace(/.*\//, "")), u ? `[${u}]${o}` : o;
}
async function ro(l, u, c) {
  const o = iS(l, u, c.includeQueryParams);
  if (Qc[o] != null)
    return Qc[o];
  c.cacheBust && (l += (/\?/.test(l) ? "&" : "?") + (/* @__PURE__ */ new Date()).getTime());
  let r;
  try {
    const f = await Lp(l, c.fetchRequestInit, ({ res: h, result: m }) => (u || (u = h.headers.get("Content-Type") || ""), aS(m)));
    r = lS(f, u);
  } catch (f) {
    r = c.imagePlaceholder || "";
    let h = `Failed to fetch resource: ${l}`;
    f && (h = typeof f == "string" ? f : f.message), h && console.warn(h);
  }
  return Qc[o] = r, r;
}
async function uS(l) {
  const u = l.toDataURL();
  return u === "data:," ? l.cloneNode(!1) : ou(u);
}
async function sS(l, u) {
  if (l.currentSrc) {
    const f = document.createElement("canvas"), h = f.getContext("2d");
    f.width = l.clientWidth, f.height = l.clientHeight, h == null || h.drawImage(l, 0, 0, f.width, f.height);
    const m = f.toDataURL();
    return ou(m);
  }
  const c = l.poster, o = oo(c), r = await ro(c, o, u);
  return ou(r);
}
async function cS(l, u) {
  var c;
  try {
    if (!((c = l == null ? void 0 : l.contentDocument) === null || c === void 0) && c.body)
      return await fu(l.contentDocument.body, u, !0);
  } catch {
  }
  return l.cloneNode(!1);
}
async function oS(l, u) {
  return ot(l, HTMLCanvasElement) ? uS(l) : ot(l, HTMLVideoElement) ? sS(l, u) : ot(l, HTMLIFrameElement) ? cS(l, u) : l.cloneNode(qp(l));
}
const rS = (l) => l.tagName != null && l.tagName.toUpperCase() === "SLOT", qp = (l) => l.tagName != null && l.tagName.toUpperCase() === "SVG";
async function fS(l, u, c) {
  var o, r;
  if (qp(u))
    return u;
  let f = [];
  return rS(l) && l.assignedNodes ? f = Rn(l.assignedNodes()) : ot(l, HTMLIFrameElement) && (!((o = l.contentDocument) === null || o === void 0) && o.body) ? f = Rn(l.contentDocument.body.childNodes) : f = Rn(((r = l.shadowRoot) !== null && r !== void 0 ? r : l).childNodes), f.length === 0 || ot(l, HTMLVideoElement) || await f.reduce((h, m) => h.then(() => fu(m, c)).then((g) => {
    g && u.appendChild(g);
  }), Promise.resolve()), u;
}
function dS(l, u, c) {
  const o = u.style;
  if (!o)
    return;
  const r = window.getComputedStyle(l);
  r.cssText ? (o.cssText = r.cssText, o.transformOrigin = r.transformOrigin) : Hp(c).forEach((f) => {
    let h = r.getPropertyValue(f);
    f === "font-size" && h.endsWith("px") && (h = `${Math.floor(parseFloat(h.substring(0, h.length - 2))) - 0.1}px`), ot(l, HTMLIFrameElement) && f === "display" && h === "inline" && (h = "block"), f === "d" && u.getAttribute("d") && (h = `path(${u.getAttribute("d")})`), o.setProperty(f, h, r.getPropertyPriority(f));
  });
}
function hS(l, u) {
  ot(l, HTMLTextAreaElement) && (u.innerHTML = l.value), ot(l, HTMLInputElement) && u.setAttribute("value", l.value);
}
function pS(l, u) {
  if (ot(l, HTMLSelectElement)) {
    const o = Array.from(u.children).find((r) => l.value === r.getAttribute("value"));
    o && o.setAttribute("selected", "");
  }
}
function mS(l, u, c) {
  return ot(u, Element) && (dS(l, u, c), eS(l, u, c), hS(l, u), pS(l, u)), u;
}
async function gS(l, u) {
  const c = l.querySelectorAll ? l.querySelectorAll("use") : [];
  if (c.length === 0)
    return l;
  const o = {};
  for (let f = 0; f < c.length; f++) {
    const m = c[f].getAttribute("xlink:href");
    if (m) {
      const g = l.querySelector(m), y = document.querySelector(m);
      !g && y && !o[m] && (o[m] = await fu(y, u, !0));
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
async function fu(l, u, c) {
  return !c && u.filter && !u.filter(l) ? null : Promise.resolve(l).then((o) => oS(o, u)).then((o) => fS(l, o, u)).then((o) => mS(l, o, u)).then((o) => gS(o, u));
}
const Bp = /url\((['"]?)([^'"]+?)\1\)/g, yS = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g, vS = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;
function bS(l) {
  const u = l.replace(/([.*+?^${}()|\[\]\/\\])/g, "\\$1");
  return new RegExp(`(url\\(['"]?)(${u})(['"]?\\))`, "g");
}
function SS(l) {
  const u = [];
  return l.replace(Bp, (c, o, r) => (u.push(r), c)), u.filter((c) => !Pc(c));
}
async function ES(l, u, c, o, r) {
  try {
    const f = c ? Yb(u, c) : u, h = oo(u);
    let m;
    return r || (m = await ro(f, h, o)), l.replace(bS(u), `$1${m}$3`);
  } catch {
  }
  return l;
}
function TS(l, { preferredFontFormat: u }) {
  return u ? l.replace(vS, (c) => {
    for (; ; ) {
      const [o, , r] = yS.exec(c) || [];
      if (!r)
        return "";
      if (r === u)
        return `src: ${o};`;
    }
  }) : l;
}
function Gp(l) {
  return l.search(Bp) !== -1;
}
async function Yp(l, u, c) {
  if (!Gp(l))
    return l;
  const o = TS(l, c);
  return SS(o).reduce((f, h) => f.then((m) => ES(m, h, u, c)), Promise.resolve(o));
}
async function Ba(l, u, c) {
  var o;
  const r = (o = u.style) === null || o === void 0 ? void 0 : o.getPropertyValue(l);
  if (r) {
    const f = await Yp(r, null, c);
    return u.style.setProperty(l, f, u.style.getPropertyPriority(l)), !0;
  }
  return !1;
}
async function _S(l, u) {
  await Ba("background", l, u) || await Ba("background-image", l, u), await Ba("mask", l, u) || await Ba("-webkit-mask", l, u) || await Ba("mask-image", l, u) || await Ba("-webkit-mask-image", l, u);
}
async function AS(l, u) {
  const c = ot(l, HTMLImageElement);
  if (!(c && !Pc(l.src)) && !(ot(l, SVGImageElement) && !Pc(l.href.baseVal)))
    return;
  const o = c ? l.src : l.href.baseVal, r = await ro(o, oo(o), u);
  await new Promise((f, h) => {
    l.onload = f, l.onerror = u.onImageErrorHandler ? (...g) => {
      try {
        f(u.onImageErrorHandler(...g));
      } catch (y) {
        h(y);
      }
    } : h;
    const m = l;
    m.decode && (m.decode = f), m.loading === "lazy" && (m.loading = "eager"), c ? (l.srcset = "", l.src = r) : l.href.baseVal = r;
  });
}
async function wS(l, u) {
  const o = Rn(l.childNodes).map((r) => Xp(r, u));
  await Promise.all(o).then(() => l);
}
async function Xp(l, u) {
  ot(l, Element) && (await _S(l, u), await AS(l, u), await wS(l, u));
}
function zS(l, u) {
  const { style: c } = l;
  u.backgroundColor && (c.backgroundColor = u.backgroundColor), u.width && (c.width = `${u.width}px`), u.height && (c.height = `${u.height}px`);
  const o = u.style;
  return o != null && Object.keys(o).forEach((r) => {
    c[r] = o[r];
  }), l;
}
const lp = {};
async function ip(l) {
  let u = lp[l];
  if (u != null)
    return u;
  const o = await (await fetch(l)).text();
  return u = { url: l, cssText: o }, lp[l] = u, u;
}
async function up(l, u) {
  let c = l.cssText;
  const o = /url\(["']?([^"')]+)["']?\)/g, f = (c.match(/url\([^)]+\)/g) || []).map(async (h) => {
    let m = h.replace(o, "$1");
    return m.startsWith("https://") || (m = new URL(m, l.url).href), Lp(m, u.fetchRequestInit, ({ result: g }) => (c = c.replace(h, `url(${g})`), [h, g]));
  });
  return Promise.all(f).then(() => c);
}
function sp(l) {
  if (l == null)
    return [];
  const u = [], c = /(\/\*[\s\S]*?\*\/)/gi;
  let o = l.replace(c, "");
  const r = new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})", "gi");
  for (; ; ) {
    const g = r.exec(o);
    if (g === null)
      break;
    u.push(g[0]);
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
    u.push(g[0]);
  }
  return u;
}
async function MS(l, u) {
  const c = [], o = [];
  return l.forEach((r) => {
    if ("cssRules" in r)
      try {
        Rn(r.cssRules || []).forEach((f, h) => {
          if (f.type === CSSRule.IMPORT_RULE) {
            let m = h + 1;
            const g = f.href, y = ip(g).then((_) => up(_, u)).then((_) => sp(_).forEach((E) => {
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
        r.href != null && o.push(ip(r.href).then((m) => up(m, u)).then((m) => sp(m).forEach((g) => {
          h.insertRule(g, h.cssRules.length);
        })).catch((m) => {
          console.error("Error loading remote stylesheet", m);
        })), console.error("Error inlining remote css file", f);
      }
  }), Promise.all(o).then(() => (l.forEach((r) => {
    if ("cssRules" in r)
      try {
        Rn(r.cssRules || []).forEach((f) => {
          c.push(f);
        });
      } catch (f) {
        console.error(`Error while reading CSS rules from ${r.href}`, f);
      }
  }), c));
}
function xS(l) {
  return l.filter((u) => u.type === CSSRule.FONT_FACE_RULE).filter((u) => Gp(u.style.getPropertyValue("src")));
}
async function OS(l, u) {
  if (l.ownerDocument == null)
    throw new Error("Provided element is not within a Document");
  const c = Rn(l.ownerDocument.styleSheets), o = await MS(c, u);
  return xS(o);
}
function Vp(l) {
  return l.trim().replace(/["']/g, "");
}
function RS(l) {
  const u = /* @__PURE__ */ new Set();
  function c(o) {
    (o.style.fontFamily || getComputedStyle(o).fontFamily).split(",").forEach((f) => {
      u.add(Vp(f));
    }), Array.from(o.children).forEach((f) => {
      f instanceof HTMLElement && c(f);
    });
  }
  return c(l), u;
}
async function US(l, u) {
  const c = await OS(l, u), o = RS(l);
  return (await Promise.all(c.filter((f) => o.has(Vp(f.style.fontFamily))).map((f) => {
    const h = f.parentStyleSheet ? f.parentStyleSheet.href : null;
    return Yp(f.cssText, h, u);
  }))).join(`
`);
}
async function CS(l, u) {
  const c = u.fontEmbedCSS != null ? u.fontEmbedCSS : u.skipFonts ? null : await US(l, u);
  if (c) {
    const o = document.createElement("style"), r = document.createTextNode(c);
    o.appendChild(r), l.firstChild ? l.insertBefore(o, l.firstChild) : l.appendChild(o);
  }
}
async function DS(l, u = {}) {
  const { width: c, height: o } = jp(l, u), r = await fu(l, u, !0);
  return await CS(r, u), await Xp(r, u), zS(r, u), await Fb(r, c, o);
}
async function NS(l, u = {}) {
  const { width: c, height: o } = jp(l, u), r = await DS(l, u), f = await ou(r), h = document.createElement("canvas"), m = h.getContext("2d"), g = u.pixelRatio || Zb(), y = u.canvasWidth || c, _ = u.canvasHeight || o;
  return h.width = y * g, h.height = _ * g, u.skipAutoScale || kb(h), h.style.width = `${y}`, h.style.height = `${_}`, u.backgroundColor && (m.fillStyle = u.backgroundColor, m.fillRect(0, 0, h.width, h.height)), m.drawImage(f, 0, 0, h.width, h.height), h;
}
async function $S(l, u = {}) {
  const c = await NS(l, u);
  return await Kb(c);
}
function HS(l, u, c) {
  const o = l.filter((E) => E.width > 0 && E.height > 0);
  if (o.length === 0) return null;
  let r = 1 / 0, f = 1 / 0, h = -1 / 0, m = -1 / 0;
  for (const E of o)
    r = Math.min(r, E.x), f = Math.min(f, E.y), h = Math.max(h, E.x + E.width), m = Math.max(m, E.y + E.height);
  r = r - u.x - c.margin, f = f - u.y - c.margin, h = h - u.x + c.margin, m = m - u.y + c.margin, r = Math.max(0, r), f = Math.max(0, f), h = Math.min(u.width, h), m = Math.min(u.height, m);
  const g = c.pixelRatio, y = Math.round(r * g), _ = Math.round(f * g);
  return {
    x: y,
    y: _,
    width: Math.round(h * g) - y,
    height: Math.round(m * g) - _
  };
}
function jS(l, u = document) {
  const c = [];
  for (const r of l)
    for (const f of u.querySelectorAll(r))
      f.style && (c.push({
        element: f,
        value: f.style.getPropertyValue("visibility"),
        priority: f.style.getPropertyPriority("visibility")
      }), f.style.setProperty("visibility", "hidden", "important"));
  let o = !1;
  return () => {
    if (!o) {
      o = !0;
      for (const { element: r, value: f, priority: h } of c)
        f ? r.style.setProperty("visibility", f, h) : r.style.removeProperty("visibility");
    }
  };
}
const LS = ".react-flow", cp = ".react-flow__node", qS = ".react-flow__edge", BS = ".react-flow__controls-fitview", GS = ".react-flow__controls, .react-flow__minimap, .react-flow__attribution, .react-flow__background", YS = {
  margin: 32,
  pixelRatio: 2,
  maxAttempts: 6,
  visibleWaitMs: 12e4
};
class Un extends Error {
}
function XS(l = {}) {
  const u = { ...YS, ...l };
  let c = null, o = null;
  return {
    async prepare(r) {
      const f = op();
      await VS(u.visibleWaitMs);
      for (let h = 0; h < u.maxAttempts; h += 1) {
        QS(), await rp();
        const m = [...document.querySelectorAll(cp)];
        if (m.length !== r) continue;
        const g = m.map((_) => fp(_.getBoundingClientRect()));
        if (g.some((_) => _.width === 0 || _.height === 0)) continue;
        const y = fp(f.getBoundingClientRect());
        if (ZS(g, y) && (c = HS(g, y, u), c))
          return;
      }
      throw new Un(
        `Could not get all ${r} nodes on screen after ${u.maxAttempts} attempts. The canvas may be under load, or the graph may be too large for the minimum zoom.`
      );
    },
    async capture(r) {
      const f = op();
      if (!c) throw new Un("capture() was called before prepare()");
      const h = o = jS([
        ...r.nodes.map((m) => `${cp}[data-id="${dp(m)}"]`),
        ...r.edges.map((m) => `${qS}[data-id="${dp(m)}"]`)
      ]);
      await rp();
      try {
        const m = await $S(f, {
          pixelRatio: u.pixelRatio,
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
          filter: (g) => !(g instanceof Element) || !g.matches(GS)
        });
        if (!m) throw new Un("the canvas produced no image");
        return await kS(m, c);
      } finally {
        h(), o = null;
      }
    },
    release() {
      o == null || o(), o = null;
    }
  };
}
function VS(l) {
  return document.visibilityState === "visible" ? Promise.resolve() : new Promise((u, c) => {
    const o = (h) => {
      clearTimeout(f), document.removeEventListener("visibilitychange", r), h();
    }, r = () => {
      document.visibilityState === "visible" && o(u);
    }, f = setTimeout(
      () => o(() => c(new Un(
        "Still waiting for the editor tab to come back to the front. A background tab is never laid out by the browser, so a screenshot taken there would be missing nodes - switch to this tab and run it again."
      ))),
      l
    );
    document.addEventListener("visibilitychange", r);
  });
}
function op() {
  const l = document.querySelector(LS);
  if (!l) throw new Un("no canvas on the page");
  return l;
}
function QS() {
  var l;
  (l = document.querySelector(BS)) == null || l.click();
}
function rp() {
  return new Promise((l) => {
    requestAnimationFrame(() => requestAnimationFrame(() => l()));
  });
}
function fp(l) {
  return { x: l.x, y: l.y, width: l.width, height: l.height };
}
function ZS(l, u) {
  return l.every(
    (o) => o.x >= u.x - 1 && o.y >= u.y - 1 && o.x + o.width <= u.x + u.width + 1 && o.y + o.height <= u.y + u.height + 1
  );
}
function dp(l) {
  const u = CSS.escape;
  return u ? u(l) : l.replace(/["\\]/g, "\\$&");
}
async function kS(l, u) {
  const c = URL.createObjectURL(l);
  try {
    const o = await KS(c), r = document.createElement("canvas");
    r.width = u.width, r.height = u.height;
    const f = r.getContext("2d");
    if (!f) throw new Un("could not get a 2d context to crop with");
    f.drawImage(
      o,
      u.x,
      u.y,
      u.width,
      u.height,
      0,
      0,
      u.width,
      u.height
    );
    const h = await JS(r);
    return {
      bytes: new Uint8Array(await h.arrayBuffer()),
      width: u.width,
      height: u.height
    };
  } finally {
    URL.revokeObjectURL(c);
  }
}
function KS(l) {
  return new Promise((u, c) => {
    const o = new Image();
    o.onload = () => u(o), o.onerror = () => c(new Un("the captured image would not decode")), o.src = l;
  });
}
function JS(l) {
  return new Promise((u, c) => {
    l.toBlob((o) => {
      o ? u(o) : c(new Un("the cropped image would not encode"));
    }, "image/png");
  });
}
function FS(l, u, c = "application/zip") {
  const o = new Blob([l.slice().buffer], { type: c }), r = URL.createObjectURL(o), f = document.createElement("a");
  f.href = r, f.download = u, f.style.display = "none", document.body.append(f), f.click(), f.remove(), setTimeout(() => URL.revokeObjectURL(r), 3e4);
}
function WS(l, u = "image/png") {
  let c = "";
  for (let r = 0; r < l.length; r += 32768)
    c += String.fromCharCode(...l.subarray(r, r + 32768));
  return `data:${u};base64,${btoa(c)}`;
}
const IS = /* @__PURE__ */ new Set(["Start"]);
function Zc(l) {
  const u = l.lastIndexOf(":");
  return u >= 0 ? l.slice(u + 1) : l;
}
function PS(l, u, c, o = {}) {
  const r = n1(o.count), f = new Map(l.nodes.map((y) => [y.id, y])), h = e1(l), m = new Set((o.protect ?? []).map(Zc)), g = [];
  return c.forEach((y, _) => {
    const E = f.get(y);
    if (E === void 0 || IS.has(Zc(E.type)) || m.has(Zc(E.type)) || _ === c.length - 1) return;
    const A = u.byNodeId[y];
    A !== void 0 && g.push({ ref: A, at: _, edges: h.get(y) ?? 0 });
  }), t1(g, r, c.length);
}
function e1(l) {
  const u = /* @__PURE__ */ new Map(), c = (o) => u.set(o, (u.get(o) ?? 0) + 1);
  for (const o of l.edges)
    c(o.source), c(o.target);
  return u;
}
function hp(l, u, c) {
  const o = (u - 1) / 2, r = o <= 0 ? 1 : 1 - Math.abs(l.at - o) / o, f = c <= 0 ? 0 : l.edges / c;
  return r + f;
}
function t1(l, u, c) {
  const o = l.reduce((h, m) => Math.max(h, m.edges), 0), r = [...l].sort((h, m) => {
    const g = hp(m, c, o) - hp(h, c, o);
    return g !== 0 ? g : h.at - m.at;
  }), f = [];
  for (const h of r) {
    if (f.length >= u) break;
    f.some((m) => Math.abs(m.at - h.at) <= 1) || f.push(h);
  }
  return f.sort((h, m) => h.at - m.at).map((h) => h.ref);
}
function n1(l) {
  return l === void 0 || !Number.isFinite(l) ? 2 : Math.min(4, Math.max(2, Math.round(l)));
}
function a1(l, u, c, o) {
  const r = new Map(l.nodes.map((y) => [y.id, y])), f = c.map((y) => {
    const _ = u.byRef[y], E = typeof _ == "string" ? r.get(_) : void 0;
    if (E === void 0)
      throw new Error(
        `hole '${y}' names no node in this graph; the refs it has are: ${Object.keys(u.byRef).join(", ") || "(none)"}`
      );
    return { ref: y, node: E };
  }), h = new Set(f.map((y) => y.node.id)), m = [];
  for (const { ref: y, node: _ } of f)
    m.push({
      ref: y,
      nodeId: _.id,
      nodeType: _.type,
      params: kc(_.data.params),
      position: { ..._.position },
      edges: l1(l, _.id),
      rationale: i1(o, y)
    });
  return { starterGraph: {
    // Everything else about the document travels with it — the name, and in
    // particular `subgraphs`, where the block definitions live. A starter
    // graph that kept only nodes and edges would open with every block empty.
    ...l,
    nodes: kc(l.nodes.filter((y) => !h.has(y.id))),
    edges: kc(l.edges.filter((y) => !h.has(y.source) && !h.has(y.target)))
  }, removed: m };
}
function l1(l, u) {
  const c = [];
  for (const o of l.edges) {
    const r = o.source === u;
    !r && o.target !== u || c.push({
      source: o.source,
      sourceHandle: o.sourceHandle,
      target: o.target,
      targetHandle: o.targetHandle,
      outgoing: r
    });
  }
  return c;
}
function kc(l) {
  return JSON.parse(JSON.stringify(l));
}
function i1(l, u) {
  if (!Object.prototype.hasOwnProperty.call(l, u)) return "";
  const c = l[u];
  return typeof c == "string" ? c : "";
}
const u1 = "codefyui.self-learning.lesson", s1 = 1;
function c1(l) {
  if (l.compiled.issues.length > 0)
    throw new Error(
      `assembleLesson: the decomposition did not pass its checks (${l.compiled.issues.length}): ` + l.compiled.issues.map((o) => o.message).join("; ")
    );
  const u = d1(l.draft.title, l.at), c = l.compiled.steps.map(
    (o, r) => o1(o, l.report[r], l.images.get(o.id))
  );
  return {
    format: u1,
    version: s1,
    id: u,
    locale: l.locale,
    title: l.draft.title,
    problem: l.problem,
    problemRestated: l.draft.problemRestated,
    audience: l.draft.audience,
    estimatedMinutes: l.draft.estimatedMinutes,
    prerequisites: l.draft.prerequisites,
    goals: l.draft.goals,
    glossary: r1(l.draft),
    steps: c,
    finalGraph: l.graph,
    exercise: f1(l),
    provenance: {
      createdAt: l.at.toISOString(),
      pluginVersion: Cy,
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
      catalog: { nodeCount: l.graph.nodes.length, hash: h1(l.graph) }
    }
  };
}
function o1(l, u, c) {
  const o = { ...l };
  return u && (o.verification = u), c && (o.screenshot = {
    asset: `images/step-${String(l.index).padStart(2, "0")}.png`,
    width: c.width,
    height: c.height,
    // The alt text is what a reader gets when the picture is missing, so it
    // has to say what the picture was of rather than "step 3".
    alt: `${l.title} — ${l.expected.canvas || l.summary}`,
    highlight: l.introduces
  }), o;
}
function r1(l) {
  const u = /* @__PURE__ */ new Set(), c = [];
  for (const o of l.steps)
    for (const r of o.terms ?? [])
      u.has(r.zh) || (u.add(r.zh), c.push({ ...r, firstUsedIn: o.id }));
  return c;
}
function f1(l) {
  const { refs: u, order: c } = l.compiled, o = l.draft.exercise.removeRefs, r = o.length > 0 ? o : PS(l.graph, u, c.order), { starterGraph: f, removed: h } = a1(
    l.graph,
    u,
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
function d1(l, u) {
  const c = l.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, ""), o = `${u.getUTCFullYear()}${String(u.getUTCMonth() + 1).padStart(2, "0")}${String(u.getUTCDate()).padStart(2, "0")}`;
  return c ? `${c}-${o}` : `lesson-${o}`;
}
function h1(l) {
  const u = [...new Set(l.nodes.map((o) => o.type))].sort().join(",");
  let c = 0;
  for (let o = 0; o < u.length; o += 1)
    c = Math.imul(c, 31) + u.charCodeAt(o) | 0;
  return (c >>> 0).toString(16).padStart(8, "0");
}
function p1(l, u) {
  const c = new Set(u);
  return l.filter((o) => c.has(o.source) || c.has(o.target)).map((o) => o.id);
}
function m1(l, u, c) {
  const o = /* @__PURE__ */ new Set();
  for (let r = 0; r <= c && r < u.length; r += 1)
    for (const f of u[r]) o.add(f);
  return l.filter((r) => !o.has(r));
}
class g1 extends Error {
  constructor(c) {
    super(
      `The replay never created ${c.join(", ")}, so ${c.length === 1 ? "it" : "they"} would appear in every screenshot including the first. Refusing to photograph a lesson that would silently show the finished graph on step one.`
    );
    Wn(this, "refs");
    this.name = "UnboundRefError", this.refs = c;
  }
}
async function y1(l, u) {
  const { capture: c, graph: o, bindings: r, onProgress: f, signal: h } = u, m = l.flatMap((E) => E.introduces).filter((E) => !r.has(E));
  if (m.length > 0) throw new g1([...new Set(m)]);
  const g = o.nodes.map((E) => E.id), y = l.map((E) => E.introduces.map((A) => r.get(A))), _ = /* @__PURE__ */ new Map();
  await c.prepare(g.length);
  try {
    for (const [E, A] of l.entries()) {
      if (h != null && h.aborted) break;
      const R = m1(g, y, E);
      _.set(A.id, await c.capture({
        nodes: R,
        edges: p1(o.edges, R)
      })), f == null || f(A.id, E);
    }
  } finally {
    c.release();
  }
  return _;
}
function v1(l, u) {
  if (!l || l.length === 0) return [];
  const c = [];
  for (const o of l) {
    const r = u[o.name];
    if (r === void 0) {
      c.push(
        `${o.name}: the run recorded no such metric` + (o.note ? ` (${o.note})` : "")
      );
      continue;
    }
    const f = o.min !== void 0 && r < o.min, h = o.max !== void 0 && r > o.max;
    if (!f && !h) continue;
    const m = f ? `at least ${o.min}` : `at most ${o.max}`;
    c.push(
      `${o.name}: expected ${m}, got ${r}` + (o.note ? ` (${o.note})` : "")
    );
  }
  return c;
}
const b1 = (l) => new Promise((u) => setTimeout(u, l));
async function S1(l, u) {
  var E;
  const { graph: c, validate: o, onProgress: r, signal: f, paceMs: h, pace: m = b1, run: g } = u, y = [], _ = u.bindings ?? /* @__PURE__ */ new Map();
  r == null || r({ phase: "clearing" }), c.apply([{ op: "clear_graph" }]);
  for (const A of l) {
    if (f != null && f.aborted) break;
    r == null || r({ phase: "applying", stepId: A.id, stepIndex: A.index });
    const R = Sp(A.ops, _), O = c.apply(R);
    Ep(R, O, _);
    const N = O.results.filter((K) => !K.ok).map((K) => ({ index: K.index, op: R[K.index], error: K.error ?? "refused" })), H = {
      attemptedAt: (/* @__PURE__ */ new Date()).toISOString(),
      applied: { ok: O.results.length - N.length, failed: N },
      outcome: "ok"
    };
    if (N.length > 0) {
      H.outcome = "hard-fail", y.push(H), r == null || r({ phase: "done", stepId: A.id, stepIndex: A.index });
      break;
    }
    if (A.checkpoint.kind !== "skip") {
      r == null || r({ phase: "checking", stepId: A.id, stepIndex: A.index });
      const K = await o.validate(c.snapshot());
      if (H.validate = K, !K.valid && A.checkpoint.kind !== "may-fail") {
        H.outcome = "hard-fail", y.push(H), r == null || r({ phase: "done", stepId: A.id, stepIndex: A.index });
        break;
      }
      if (A.checkpoint.kind === "run" && g) {
        r == null || r({ phase: "running", stepId: A.id, stepIndex: A.index });
        const ne = await g.run(c.snapshot(), A.checkpoint.options, {
          timeoutMs: A.checkpoint.timeoutMs,
          ...f ? { signal: f } : {}
        }), ee = v1((E = A.expected) == null ? void 0 : E.metrics, ne.finalMetrics);
        if (H.run = {
          runId: ne.runId,
          status: ne.status,
          durationMs: ne.durationMs,
          finalMetrics: ne.finalMetrics,
          unmet: ee
        }, ne.status !== "succeeded") {
          H.outcome = "hard-fail", y.push(H), r == null || r({ phase: "done", stepId: A.id, stepIndex: A.index });
          break;
        }
        ee.length > 0 && (H.outcome = "soft-fail");
      }
    }
    y.push(H), r == null || r({ phase: "done", stepId: A.id, stepIndex: A.index });
    const G = A === l[l.length - 1];
    h && h > 0 && !G && !(f != null && f.aborted) && await m(h);
  }
  return y;
}
const E1 = 900, T1 = 8;
async function _1(l, u, c) {
  const { onNote: o, onStepState: r, say: f } = c, h = Tp(l), m = lo({ graph: u.graph, draft: u.draft });
  if (m.issues.length > 0)
    return l.ui.toast(f.compileFailed(m.issues[0].message), "error"), { compiled: m, stoppedBecause: "checks" };
  if (!h.location().atTopLevel)
    return l.ui.toast(f.blocked, "warning"), { compiled: m, stoppedBecause: "block-open" };
  const g = h.snapshot();
  if (g.nodes.length > 0 || g.edges.length > 0) {
    const N = await Gb(l, g, /* @__PURE__ */ new Date());
    if (!N.ok)
      return l.ui.toast(f.backupFailed(N.error), "error"), { compiled: m, stoppedBecause: "backup" };
    l.ui.toast(f.backedUp(N.name), "info");
  }
  const y = m.steps.map((N) => ({
    id: N.id,
    index: N.index,
    ops: N.ops,
    checkpoint: N.checkpoint,
    expected: N.expected
  })), _ = /* @__PURE__ */ new Map(), E = await S1(y, {
    graph: h,
    validate: wp(l),
    run: Ap(l),
    bindings: _,
    paceMs: E1,
    onProgress: (N) => {
      N.phase === "clearing" || !N.stepId || r(
        N.stepId,
        N.phase === "done" ? "ok" : N.phase === "running" ? "running" : N.phase === "checking" ? "checking" : "applying"
      );
    }
  });
  E.forEach((N, H) => {
    N.outcome === "hard-fail" && r(m.steps[H].id, "failed");
  });
  const A = E.filter((N) => N.outcome !== "hard-fail").length;
  if (o(f.replayFinished(A, m.steps.length)), A < m.steps.length) return { compiled: m, stoppedBecause: "replay" };
  const R = h.snapshot(), O = await A1(l, m, R, _, c);
  if (!O) return { compiled: m, stoppedBecause: "screenshots" };
  o(f.exportBuilding);
  try {
    const N = /* @__PURE__ */ new Date(), H = c1({
      problem: u.problem,
      locale: u.locale,
      graph: R,
      draft: u.draft,
      compiled: m,
      report: E,
      images: new Map([...O].map(([ee, he]) => [ee, { width: he.width, height: he.height }])),
      provenance: {
        provider: u.provenance.provider,
        model: u.provenance.model,
        toolRounds: u.provenance.toolRounds,
        validateCalls: m.steps.length,
        runCalls: m.steps.filter((ee) => ee.checkpoint.kind === "run").length,
        repairs: u.provenance.repairs
      },
      at: N
    }), G = /* @__PURE__ */ new Map();
    for (const ee of H.steps) {
      const he = O.get(ee.id);
      ee.screenshot && he && G.set(ee.screenshot.asset, he.bytes);
    }
    const K = Lb(
      H,
      G,
      (ee) => {
        const he = G.get(ee);
        return he ? WS(he) : "";
      },
      N
    ), ne = G.size + T1;
    return o(f.exportReady(ne)), { compiled: m, lesson: H, archive: { ...K, fileCount: ne } };
  } catch (N) {
    return l.ui.toast(f.exportFailed(Qp(N)), "error"), { compiled: m, stoppedBecause: "package" };
  }
}
async function A1(l, u, c, o, { onNote: r, onShots: f, say: h }) {
  const m = XS();
  try {
    const g = await y1(
      u.steps.map((_) => ({ id: _.id, introduces: _.introduces })),
      {
        capture: m,
        graph: c,
        bindings: o,
        onProgress: (_, E) => r(h.shotTaking(E + 1, u.steps.length))
      }
    ), y = /* @__PURE__ */ new Map();
    for (const [_, E] of g) y.set(_, w1(E));
    return f(y), r(h.shotDone(y.size)), g;
  } catch (g) {
    return l.ui.toast(h.shotFailed(Qp(g)), "error"), null;
  } finally {
    m.release();
  }
}
function w1(l) {
  return URL.createObjectURL(new Blob([l.bytes.slice().buffer], { type: "image/png" }));
}
function Qp(l) {
  return l instanceof Error ? l.message : String(l);
}
function Zp(l, u) {
  const [c, o] = _e.useState(!1), [r, f] = _e.useState({}), [h, m] = _e.useState(null), [g, y] = _e.useState(/* @__PURE__ */ new Map()), [_, E] = _e.useState(void 0);
  _e.useEffect(
    () => () => {
      for (const R of g.values()) URL.revokeObjectURL(R);
    },
    [g]
  );
  async function A(R) {
    o(!0), f({}), m(null), E(void 0);
    try {
      const O = await _1(l, R, {
        onNote: m,
        onStepState: (N, H) => (
          // A step that already failed stays failed: a later progress event
          // for the same step would otherwise paint over the reason it stopped.
          f((G) => ({ ...G, [N]: G[N] === "failed" ? "failed" : H }))
        ),
        onShots: y,
        say: {
          blocked: u("replay.blocked"),
          backupFailed: (N) => u("replay.backupFailed", { error: N }),
          backedUp: (N) => u("replay.backedUp", { name: N }),
          compileFailed: (N) => u("replay.compileFailed", { first: N }),
          replayFinished: (N, H) => u("replay.finished", { ok: N, total: H }),
          shotTaking: (N, H) => u("shot.taking", { n: N, total: H }),
          shotDone: (N) => u("shot.done", { n: N }),
          shotFailed: (N) => u("shot.failed", { error: N }),
          exportBuilding: u("export.building"),
          exportReady: (N) => u("export.ready", { n: N }),
          exportFailed: (N) => u("export.failed", { error: N })
        }
      });
      return O.archive && E(O.archive), O;
    } finally {
      o(!1);
    }
  }
  return { busy: c, states: r, note: h, shots: g, archive: _ ?? null, start: A, setNote: m };
}
function kp({
  steps: l,
  states: u,
  shots: c,
  note: o,
  archive: r,
  t: f
}) {
  return /* @__PURE__ */ X.jsxs(X.Fragment, { children: [
    /* @__PURE__ */ X.jsx("ol", { className: "sl-steps", children: l.map((h) => /* @__PURE__ */ X.jsx(
      z1,
      {
        step: h,
        state: u[h.id] ?? "pending",
        shot: c.get(h.id),
        t: f
      },
      h.id
    )) }),
    o && /* @__PURE__ */ X.jsx("p", { className: "sl-note", "data-tone": "ok", children: o }),
    r && /* @__PURE__ */ X.jsx("button", { className: "sl-primary", onClick: () => FS(r.bytes, r.name), children: f("export.download") })
  ] });
}
function z1({ step: l, state: u, shot: c, t: o }) {
  const r = l.checkpoint.kind === "run" ? o("step.milestone") : l.checkpoint.kind === "may-fail" ? o("step.mayFail") : null, f = o(u === "running" ? "run.milestone" : `step.${u}`);
  return /* @__PURE__ */ X.jsxs("li", { className: "sl-step", "data-state": u, children: [
    /* @__PURE__ */ X.jsx("span", { className: "sl-step-index", children: l.index }),
    /* @__PURE__ */ X.jsxs("span", { className: "sl-step-title", children: [
      l.title,
      r && /* @__PURE__ */ X.jsx("em", { className: "sl-step-badge", children: r })
    ] }),
    /* @__PURE__ */ X.jsx("span", { className: "sl-step-state", children: c ? /* @__PURE__ */ X.jsx("a", { className: "sl-shot", href: c, target: "_blank", rel: "noreferrer", children: o("shot.open") }) : f })
  ] });
}
function M1({ api: l, t: u }) {
  const c = Zp(l, u), [o, r] = _e.useState(""), [f, h] = _e.useState("idle"), [m, g] = _e.useState([]), y = _e.useRef(null), _ = f !== "idle" || c.busy;
  _e.useEffect(() => () => {
    var A;
    return (A = y.current) == null ? void 0 : A.abort();
  }, []);
  async function E() {
    if (!o.trim()) {
      l.ui.toast(u("compose.needsProblem"), "warning");
      return;
    }
    const A = new AbortController();
    y.current = A, g([]);
    try {
      const R = Mp(l), O = Jc(l), N = Tp(l);
      h("building");
      const H = await lv(o, {
        llm: O,
        graph: N,
        validate: wp(l),
        run: Ap(l),
        provider: R.provider,
        model: R.model,
        ...R.apiKey ? { apiKey: R.apiKey } : {},
        ...R.baseUrl ? { baseUrl: R.baseUrl } : {},
        signal: A.signal,
        onProgress: (K) => c.setNote(u("compose.building", { turn: K.turn ?? 0, max: 25 }))
      });
      if (H.status !== "built") {
        l.ui.toast(u("compose.buildFailed", { reason: H.reason ?? H.status }), "error");
        return;
      }
      for (const K of H.lint) l.ui.toast(K.message, "warning");
      h("decomposing"), c.setNote(u("compose.decomposing"));
      const G = await xv(
        H.graph,
        { problem: o, locale: "zh-TW" },
        {
          llm: O,
          provider: R.provider,
          model: R.model,
          ...R.apiKey ? { apiKey: R.apiKey } : {},
          ...R.baseUrl ? { baseUrl: R.baseUrl } : {},
          signal: A.signal
        }
      );
      if (G.issues.length > 0) {
        l.ui.toast(
          u("replay.compileFailed", { first: G.issues[0].message }),
          "error"
        );
        return;
      }
      g(x1(H.graph, G.draft)), h("idle"), await c.start({
        problem: o,
        locale: "zh-TW",
        graph: H.graph,
        draft: G.draft,
        provenance: {
          provider: R.provider,
          model: R.model,
          toolRounds: H.turns,
          repairs: G.attempts - 1
        }
      });
    } catch (R) {
      R instanceof io ? l.ui.toast(u("replay.blocked"), "warning") : l.ui.toast(R instanceof Error ? R.message : String(R), "error");
    } finally {
      h("idle"), y.current = null;
    }
  }
  return /* @__PURE__ */ X.jsxs("section", { className: "sl-compose", children: [
    /* @__PURE__ */ X.jsxs("label", { className: "sl-field", children: [
      /* @__PURE__ */ X.jsx("span", { children: u("compose.problem") }),
      /* @__PURE__ */ X.jsx(
        "textarea",
        {
          value: o,
          onChange: (A) => r(A.target.value),
          placeholder: u("compose.placeholder"),
          rows: 3,
          disabled: _
        }
      )
    ] }),
    /* @__PURE__ */ X.jsx("button", { className: "sl-primary", onClick: E, disabled: _, children: u(f === "building" ? "replay.running" : f === "decomposing" ? "compose.decomposing" : "compose.generate") }),
    /* @__PURE__ */ X.jsx(
      kp,
      {
        steps: m,
        states: c.states,
        shots: c.shots,
        note: c.note,
        archive: c.archive,
        t: u
      }
    )
  ] });
}
function x1(l, u) {
  return lo({ graph: l, draft: u }).steps;
}
const O1 = "Train a CNN on MNIST", R1 = "Load MNIST, batch it, define a small CNN, and train it for a capped number of steps while plotting the loss.", U1 = [{ id: "start", type: "Start", position: { x: -280, y: 200 }, data: { params: {} } }, { id: "dataset", type: "Dataset", position: { x: -40, y: 200 }, data: { params: { name: "MNIST", split: "train", data_dir: "./data" } } }, { id: "dataloader", type: "DataLoader", position: { x: 220, y: 200 }, data: { params: { batch_size: 64, shuffle: !0, num_workers: 0 } } }, { id: "model", type: "SequentialModel", position: { x: 480, y: 20 }, data: { params: { layers: '{"version":2,"nodes":[{"id":"in","type":"Input","ports":[{"id":"p_x","name":"x"}]},{"id":"c1","type":"Conv2d","params":{"in_channels":1,"out_channels":32,"kernel_size":3,"padding":1}},{"id":"r1","type":"ReLU"},{"id":"p1","type":"MaxPool2d","params":{"kernel_size":2,"stride":2}},{"id":"c2","type":"Conv2d","params":{"in_channels":32,"out_channels":64,"kernel_size":3,"padding":1}},{"id":"r2","type":"ReLU"},{"id":"p2","type":"MaxPool2d","params":{"kernel_size":2,"stride":2}},{"id":"f","type":"Flatten"},{"id":"l1","type":"Linear","params":{"in_features":3136,"out_features":128}},{"id":"r3","type":"ReLU"},{"id":"l2","type":"Linear","params":{"in_features":128,"out_features":10}},{"id":"out","type":"Output","ports":[{"id":"p_y","name":"y"}]}],"edges":[{"id":"e1","source":"in","sourceHandle":"p_x","target":"c1"},{"id":"e2","source":"c1","target":"r1"},{"id":"e3","source":"r1","target":"p1"},{"id":"e4","source":"p1","target":"c2"},{"id":"e5","source":"c2","target":"r2"},{"id":"e6","source":"r2","target":"p2"},{"id":"e7","source":"p2","target":"f"},{"id":"e8","source":"f","target":"l1"},{"id":"e9","source":"l1","target":"r3"},{"id":"e10","source":"r3","target":"l2"},{"id":"e11","source":"l2","target":"out","targetHandle":"p_y"}]}' } } }, { id: "loss", type: "Loss", position: { x: 480, y: 380 }, data: { params: { type: "CrossEntropyLoss" } } }, { id: "optimizer", type: "Optimizer", position: { x: 740, y: 20 }, data: { params: { type: "Adam", lr: 1e-3 } } }, { id: "train_loop", type: "TrainingLoop", position: { x: 1e3, y: 200 }, data: { params: { epochs: 1, device: "cpu", max_steps: 50 } } }, { id: "viz", type: "Visualize", position: { x: 1260, y: 200 }, data: { params: { title: "Training loss", plot_type: "line" } } }], C1 = [{ id: "e_trigger", source: "start", sourceHandle: "trigger", target: "dataset", targetHandle: "__trigger", type: "trigger" }, { id: "e_ds", source: "dataset", sourceHandle: "dataset", target: "dataloader", targetHandle: "dataset" }, { id: "e_dl", source: "dataloader", sourceHandle: "dataloader", target: "train_loop", targetHandle: "dataloader" }, { id: "e_model", source: "model", sourceHandle: "model", target: "train_loop", targetHandle: "model" }, { id: "e_optmodel", source: "model", sourceHandle: "model", target: "optimizer", targetHandle: "model" }, { id: "e_loss", source: "loss", sourceHandle: "loss_fn", target: "train_loop", targetHandle: "loss_fn" }, { id: "e_opt", source: "optimizer", sourceHandle: "optimizer", target: "train_loop", targetHandle: "optimizer" }, { id: "e_losses", source: "train_loop", sourceHandle: "losses", target: "viz", targetHandle: "data" }], D1 = [], N1 = [], $1 = [], H1 = {
  name: O1,
  description: R1,
  nodes: U1,
  edges: C1,
  presets: D1,
  segmentGroups: N1,
  subgraphs: $1
}, j1 = ["A hand-written stand-in for what the decompose phase will later ask an LLM for.", "It exists so that everything downstream of the model - deriving the step", "operations, replaying them, verifying milestones, screenshotting, and emitting", "the lesson - can be built and tested before any LLM is wired up. When the model", "finally arrives, the model is the only new variable.", "", "Refs are the type-derived names planRefs() assigns to mnist-cnn.graph.json.", "The groups follow the canonical order (start, dataset, dataloader, model, loss,", "optimizer, train_loop, viz), so this fixture is expected to PASS every", "mechanical check - which is what makes it useful as the green baseline."], L1 = "用 MNIST 訓練一個小型卷積網路", q1 = "載入 MNIST 手寫數字資料集，分批送進一個小型卷積網路（convolutional neural network，CNN），用交叉熵損失（cross entropy loss）與 Adam 最佳化器訓練它，並把訓練過程中的損失畫出來。", B1 = "修過一學期 Python、第一次接觸深度學習的大學部學生", G1 = 35, Y1 = ["知道什麼是陣列與迴圈", "看得懂「訓練資料」與「測試資料」的差別"], X1 = [{ id: "goal-pipeline", text: "說得出一個訓練流程由哪幾塊組成，以及它們的先後順序", steps: ["step-01-data", "step-02-batching", "step-05-training"] }, { id: "goal-objective", text: "分得清「模型」「損失函數」「最佳化器」各自負責什麼", steps: ["step-03-model", "step-04-objective"] }, { id: "goal-evidence", text: "會用損失曲線判斷模型到底有沒有在學", steps: ["step-06-visualise"] }], V1 = [{ id: "step-01-data", title: "先有資料：放上起點與資料集", summary: "Start 決定流程從哪裡開始，Dataset 負責把 MNIST 拿進來。", body: "每一張 CodefyUI 的圖都要有一個 Start 節點，它是流程的起點（entry point）——沒有它，按下執行時系統不知道該從哪一格開始算。\n\n接著放 Dataset，把 `name` 設成 MNIST、`split` 設成 train。MNIST 是六萬張 28×28 的手寫數字灰階圖，每一張都附一個 0 到 9 的正確答案；`split` 選 train 表示我們現在只拿訓練用的那一份，把測試用的那一份留著，等模型訓練完再拿出來考它。\n\n把 Start 的觸發輸出接到 Dataset。這條線跟其他線不一樣：它不搬資料，只表示「先做這一格」。", refs: ["start", "dataset"], checkpoint: "validate", expectedCanvas: "畫布上有兩格：Start 和 Dataset，中間一條觸發線。", terms: [{ zh: "起點", en: "entry point", gloss: "圖開始執行的第一個節點。" }, { zh: "資料集", en: "dataset", gloss: "一批帶著正確答案的資料，用來訓練或評估模型。" }] }, { id: "step-02-batching", title: "分批：加上 DataLoader", summary: "一次餵六萬張會爆記憶體，所以把資料切成小批。", body: `DataLoader 把資料集切成一小批一小批（batch）送出去。這裡把 \`batch_size\` 設成 64，意思是每次拿 64 張圖一起算。

為什麼不一次全部丟進去？兩個理由。一是記憶體裝不下；二是每算完一批就更新一次模型，模型在一輪之內就能被修正很多次，學得比較快。

\`shuffle\` 打開，讓每一輪的順序都不一樣——如果每次都照同樣順序看資料，模型有機會把順序本身背起來，那不是我們要的。

把 Dataset 的輸出接到 DataLoader 的輸入。`, refs: ["dataloader"], checkpoint: "validate", expectedCanvas: "Dataset 後面多了一格 DataLoader，兩者之間一條資料線。", terms: [{ zh: "批次", en: "batch", gloss: "一次一起送進模型計算的一小群樣本。" }] }, { id: "step-03-model", title: "模型：一個小型卷積網路", summary: "SequentialModel 裡面已經疊好一組卷積層，先看懂它的形狀。", body: `放上 SequentialModel。它的內容是一疊按順序執行的層（layer）：兩組「卷積（convolution）→ ReLU → 最大池化（max pooling）」，接著攤平成一維，再走兩層全連接層（fully connected layer），最後輸出 10 個數字。

這 10 個數字對應 0 到 9 十個答案，哪一個最大就代表模型認為答案是哪個。

卷積層負責找出圖上的局部花樣——邊緣、轉角、筆畫的方向；池化層把圖縮小，讓後面的層看到更大的範圍。這一步先不用動任何參數，之後的練習題會請你自己補。`, refs: ["sequentialmodel"], checkpoint: "validate", expectedCanvas: "畫布上多了一格 SequentialModel，還沒有接線。", terms: [{ zh: "層", en: "layer", gloss: "神經網路裡的一段運算，輸入一組數字、輸出另一組。" }, { zh: "卷積", en: "convolution", gloss: "用一個小視窗滑過整張圖，找出局部花樣的運算。" }, { zh: "池化", en: "pooling", gloss: "把一小塊區域壓成一個值，讓圖變小、視野變大。" }] }, { id: "step-04-objective", title: "目標與方法：損失函數與最佳化器", summary: "Loss 說「錯多少」，Optimizer 說「那要怎麼改」。", body: `訓練需要兩樣東西，很容易搞混，所以分開講。

Loss（損失函數，loss function）是計分板：模型猜完之後，它算出這次猜得有多離譜，得到一個數字。分類問題用交叉熵損失（cross entropy loss），它會特別懲罰「很有自信但猜錯」的情況。

Optimizer（最佳化器，optimizer）是修改的人：拿到「錯多少」之後，決定每個參數該往哪個方向、動多少。這裡用 Adam，\`lr\`（學習率，learning rate）0.001 是每一步要走多大。太大會衝過頭，太小會走很久。

Optimizer 需要知道它在改哪個模型，所以把 SequentialModel 的輸出也接一條到 Optimizer。`, refs: ["loss", "optimizer"], checkpoint: "validate", expectedCanvas: "多了 Loss 和 Optimizer 兩格，SequentialModel 有一條線接到 Optimizer。", terms: [{ zh: "損失函數", en: "loss function", gloss: "把「猜得多離譜」變成一個數字的算法。" }, { zh: "最佳化器", en: "optimizer", gloss: "根據損失決定每個參數該怎麼調整的算法。" }, { zh: "學習率", en: "learning rate", gloss: "每一次調整參數時要走多大一步。" }] }, { id: "step-05-training", title: "接起來：訓練迴圈", summary: "TrainingLoop 把資料、模型、損失、最佳化器四條線收在一起，這一步按執行就會真的開始訓練。", body: "TrainingLoop 是把前面所有東西接起來的地方。它有四個必接的輸入：`dataloader`（資料從哪來）、`model`（要訓練誰）、`loss_fn`（怎麼算錯）、`optimizer`（怎麼改）。四條都接上，訓練才成立——少一條，執行時會直接告訴你哪一個沒接。\n\n`epochs` 設 1，表示把訓練資料完整看過一遍；`max_steps` 設 50，表示這堂課只跑 50 批就停，免得等太久。真正要訓練出好模型時會把這個上限拿掉。\n\n現在按執行。你會看到損失從一開始的兩點多掉下來——那就是模型正在學。", refs: ["trainingloop"], checkpoint: "run", expectedCanvas: "TrainingLoop 的四個輸入都接上了，執行後節點邊框轉為完成狀態。", expectedMetrics: [{ name: "train_loss", max: 2, note: "隨機猜十個類別的損失大約是 ln(10) ≈ 2.30；50 批之後應該明顯低於這個數字。" }], terms: [{ zh: "訓練輪", en: "epoch", gloss: "把訓練資料完整看過一遍。" }] }, { id: "step-06-visualise", title: "看見它在學：把損失畫出來", summary: "數字掉下來不夠有說服力，畫成曲線才看得出趨勢。", body: "TrainingLoop 除了輸出訓練好的模型，還會輸出每一步的損失。把 `losses` 接到 Visualize，`plot_type` 選 line，就會得到一條損失曲線。\n\n這條曲線是判斷訓練有沒有出問題最快的方法。往下掉代表在學；平的代表學不動（可能學習率太小，或是接線接錯）；上上下下劇烈跳動通常代表學習率太大。\n\n再按一次執行，這次你會同時得到訓練結果跟那張圖。", refs: ["visualize"], checkpoint: "run", expectedCanvas: "TrainingLoop 的 losses 輸出接到 Visualize，執行後可以在結果面板看到損失曲線。", expectedMetrics: [{ name: "train_loss", max: 2 }], terms: [{ zh: "損失曲線", en: "loss curve", gloss: "把每一步的損失照時間畫出來的折線圖。" }] }], Q1 = { removeRefs: ["dataloader", "optimizer"], brief: "這張起始圖故意少了兩格。畫布上其他節點都已經擺好、線也接了一部分，但資料集後面少了「分批」那一格，模型跟訓練迴圈之間少了「決定怎麼修改參數」那一格。把它們補回去、接上線，讓整張圖能跑起來。", hints: ["資料集一次給出全部六萬張，訓練迴圈要的是一批一批。中間少了誰？", "訓練迴圈的 optimizer 輸入是空的。那一格還需要知道它要改的是哪個模型，所以它自己也有一個輸入要接。"], rationales: { dataloader: "把 DataLoader 拿掉，學生才會發現「資料集」跟「一批資料」不是同一件事——這是初學者最常混在一起的兩個概念。", optimizer: "Optimizer 有一個容易被忽略的輸入：它必須連到模型本身。少了這一條，學生會以為最佳化器只跟損失有關。" } }, Z1 = {
  _comment: j1,
  title: L1,
  problemRestated: q1,
  audience: B1,
  estimatedMinutes: G1,
  prerequisites: Y1,
  goals: X1,
  steps: V1,
  exercise: Q1
}, pp = H1, Kc = Z1;
function k1({ api: l, t: u }) {
  const c = Zp(l, u), o = _e.useMemo(
    () => lo({ graph: pp, draft: Kc }),
    []
  );
  async function r() {
    try {
      await c.start({
        problem: Kc.problemRestated,
        locale: "zh-TW",
        graph: pp,
        draft: Kc,
        provenance: { provider: "fixture", model: "hand-written", toolRounds: 0, repairs: 0 }
      });
    } catch (f) {
      f instanceof io ? l.ui.toast(u("replay.blocked"), "warning") : l.ui.toast(f instanceof Error ? f.message : String(f), "error");
    }
  }
  return /* @__PURE__ */ X.jsxs("section", { className: "sl-replay", children: [
    /* @__PURE__ */ X.jsx("button", { className: "sl-secondary", onClick: r, disabled: c.busy, children: c.busy ? u("replay.running") : u("replay.run") }),
    /* @__PURE__ */ X.jsx("p", { className: "sl-subtitle", children: u("replay.subtitle") }),
    /* @__PURE__ */ X.jsx(
      kp,
      {
        steps: o.steps,
        states: c.states,
        shots: c.shots,
        note: c.note,
        archive: c.archive,
        t: u
      }
    )
  ] });
}
const mp = [
  { id: "openai-codex", needsKey: !1 },
  { id: "openai", needsKey: !0 },
  { id: "anthropic", needsKey: !0 },
  { id: "openrouter", needsKey: !0 },
  { id: "custom", needsKey: !0 }
];
function K1({ api: l, t: u }) {
  var R;
  const [c, o] = _e.useState(() => Mp(l)), [r, f] = _e.useState([]), [h, m] = _e.useState(null), [g, y] = _e.useState(!1), _ = ((R = mp.find((O) => O.id === c.provider)) == null ? void 0 : R.needsKey) ?? !0;
  _e.useEffect(() => {
    if (c.provider !== "openai-codex") return;
    let O = !1;
    return Jc(l).codexStatus().then((N) => {
      O || m(N);
    }), () => {
      O = !0;
    };
  }, [l, c.provider]);
  function E(O) {
    const N = { ...c, ...O };
    o(N), A0(l, N);
  }
  async function A() {
    y(!0);
    try {
      const O = await Jc(l).listModels(
        c.provider,
        c.apiKey || void 0,
        c.baseUrl || void 0
      );
      f(O), O.length > 0 && !O.includes(c.model) && E({ model: O[0] });
    } catch (O) {
      l.ui.toast(
        u("settings.modelsFailed", { error: O instanceof Error ? O.message : String(O) }),
        "error"
      );
    } finally {
      y(!1);
    }
  }
  return /* @__PURE__ */ X.jsxs("section", { className: "sl-settings", children: [
    /* @__PURE__ */ X.jsxs("label", { className: "sl-field", children: [
      /* @__PURE__ */ X.jsx("span", { children: u("settings.provider") }),
      /* @__PURE__ */ X.jsx(
        "select",
        {
          value: c.provider,
          onChange: (O) => E({ provider: O.target.value }),
          children: mp.map((O) => /* @__PURE__ */ X.jsx("option", { value: O.id, children: O.id }, O.id))
        }
      )
    ] }),
    c.provider === "openai-codex" && h && /* @__PURE__ */ X.jsx("p", { className: "sl-note", "data-tone": h.signedIn ? "ok" : "warn", children: h.signedIn ? u("settings.codexSignedIn", { account: h.account ?? "" }) : u("settings.codexSignedOut") }),
    c.provider === "custom" && /* @__PURE__ */ X.jsxs("label", { className: "sl-field", children: [
      /* @__PURE__ */ X.jsx("span", { children: u("settings.baseUrl") }),
      /* @__PURE__ */ X.jsx(
        "input",
        {
          type: "url",
          value: c.baseUrl ?? "",
          onChange: (O) => E({ baseUrl: O.target.value }),
          placeholder: "https://..."
        }
      )
    ] }),
    _ && /* @__PURE__ */ X.jsxs("label", { className: "sl-field", children: [
      /* @__PURE__ */ X.jsx("span", { children: u("settings.apiKey") }),
      /* @__PURE__ */ X.jsx(
        "input",
        {
          type: "password",
          value: c.apiKey,
          onChange: (O) => E({ apiKey: O.target.value }),
          autoComplete: "off"
        }
      ),
      /* @__PURE__ */ X.jsx("small", { className: "sl-warn", children: u("settings.keyPlaintext") })
    ] }),
    /* @__PURE__ */ X.jsxs("label", { className: "sl-field", children: [
      /* @__PURE__ */ X.jsx("span", { children: u("settings.model") }),
      r.length > 0 ? /* @__PURE__ */ X.jsx("select", { value: c.model, onChange: (O) => E({ model: O.target.value }), children: r.map((O) => /* @__PURE__ */ X.jsx("option", { value: O, children: O }, O)) }) : /* @__PURE__ */ X.jsx(
        "input",
        {
          type: "text",
          value: c.model,
          onChange: (O) => E({ model: O.target.value })
        }
      )
    ] }),
    /* @__PURE__ */ X.jsx("button", { className: "sl-secondary", onClick: A, disabled: g, children: u(g ? "settings.loadingModels" : "settings.loadModels") })
  ] });
}
function J1({ api: l, onClose: u }) {
  const c = _e.useMemo(() => no(to()), []), [o, r] = _e.useState(0);
  _e.useEffect(() => l.graph.onGraphChanged(() => r((E) => E + 1)), [l]);
  const f = _e.useMemo(() => l.graph.getGraph(), [l, o]), h = _e.useMemo(() => l.graph.getView(), [l, o]), m = _e.useMemo(() => l.graph.getNodeDefinitions().length, [l, o]), g = f.nodes.length, y = f.edges.length, _ = g === 0 && y === 0;
  return /* @__PURE__ */ X.jsxs("div", { className: "sl-root", children: [
    /* @__PURE__ */ X.jsxs("div", { className: "sl-header", children: [
      /* @__PURE__ */ X.jsxs("div", { children: [
        /* @__PURE__ */ X.jsx("h2", { className: "sl-title", children: c("panel.title") }),
        /* @__PURE__ */ X.jsx("p", { className: "sl-subtitle", children: c("panel.subtitle") })
      ] }),
      /* @__PURE__ */ X.jsx("button", { className: "sl-close", onClick: u, "aria-label": "close", title: "close", children: "✕" })
    ] }),
    /* @__PURE__ */ X.jsxs("dl", { className: "sl-facts", children: [
      /* @__PURE__ */ X.jsx("dt", { children: c("status.apiVersion") }),
      /* @__PURE__ */ X.jsx("dd", { children: l.apiVersion }),
      /* @__PURE__ */ X.jsx("dt", { children: c("status.nodeTypes") }),
      /* @__PURE__ */ X.jsx("dd", { children: m }),
      /* @__PURE__ */ X.jsx("dt", { children: c("status.graph") }),
      /* @__PURE__ */ X.jsx("dd", { children: c("status.graphCount", { nodes: g, edges: y }) }),
      /* @__PURE__ */ X.jsx("dt", { children: c("status.location") }),
      /* @__PURE__ */ X.jsx("dd", { children: h.atTopLevel ? c("status.atTopLevel") : c("status.insideBlock", { path: h.path.map((E) => E.name).join(" > ") }) })
    ] }),
    /* @__PURE__ */ X.jsx("p", { className: "sl-note", "data-tone": _ ? "ok" : "warn", children: c(_ ? "canvas.empty" : "canvas.busyWarning") }),
    /* @__PURE__ */ X.jsx(M1, { api: l, t: c }),
    /* @__PURE__ */ X.jsxs("details", { className: "sl-disclosure", children: [
      /* @__PURE__ */ X.jsx("summary", { children: c("compose.settings") }),
      /* @__PURE__ */ X.jsx(K1, { api: l, t: c })
    ] }),
    /* @__PURE__ */ X.jsxs("details", { className: "sl-disclosure", children: [
      /* @__PURE__ */ X.jsx("summary", { children: c("compose.demo") }),
      /* @__PURE__ */ X.jsx(k1, { api: l, t: c })
    ] })
  ] });
}
function F1({ api: l, host: u }) {
  const [c, o] = _e.useState(!0);
  return _e.useEffect(() => {
    u.style.display = c ? "" : "none";
  }, [u, c]), _e.useEffect(() => l.ui.addToolbarButton({
    id: Uy,
    icon: "◈",
    tooltip: no(to())("toolbar.tooltip"),
    onClick: () => o((f) => !f)
  }), [l]), c ? /* @__PURE__ */ X.jsx(J1, { api: l, onClose: () => o(!1) }) : null;
}
const I1 = (l) => {
  const u = no(to());
  if (l.apiVersion < Ah || typeof l.graph.getView != "function") {
    l.ui.toast(
      u("gate.tooOld", { required: Ah, actual: l.apiVersion }),
      "error"
    );
    return;
  }
  const c = l.ui.addFloatingWidget({ id: "main" });
  c.setAttribute("aria-label", u("panel.title")), Ry.createRoot(c).render(
    /* @__PURE__ */ X.jsx(_e.StrictMode, { children: /* @__PURE__ */ X.jsx(F1, { api: l, host: c }) })
  );
};
export {
  I1 as default
};
