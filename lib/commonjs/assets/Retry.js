"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _reactNativeSvg = _interopRequireWildcard(require("react-native-svg"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SvgRetry = props => /*#__PURE__*/React.createElement(_reactNativeSvg.default, _extends({
  width: 12,
  height: 16,
  viewBox: "0 0 12 16",
  fill: "none"
}, props), /*#__PURE__*/React.createElement(_reactNativeSvg.Path, {
  fill: "#fff",
  d: "M5.986 2.03A.75.75 0 0 0 4.926.97L1.601 4.293a1 1 0 0 0 0 1.415L4.925 9.03a.75.75 0 0 0 1.06-1.06L4.194 6.176a.25.25 0 0 1 .177-.427h2.086a4 4 0 1 1-3.931 4.746c-.077-.407-.405-.746-.82-.746-.414 0-.755.338-.699.749a5.501 5.501 0 1 0 5.45-6.249H4.37a.25.25 0 0 1-.177-.426L5.986 2.03Z"
}));
var _default = exports.default = SvgRetry;
//# sourceMappingURL=Retry.js.map