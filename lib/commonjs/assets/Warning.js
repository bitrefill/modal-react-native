"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _reactNativeSvg = _interopRequireWildcard(require("react-native-svg"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SvgWarning = props => /*#__PURE__*/React.createElement(_reactNativeSvg.default, _extends({
  width: 18,
  height: 16,
  viewBox: "0 0 18 16",
  fill: "none"
}, props), /*#__PURE__*/React.createElement(_reactNativeSvg.Path, {
  fill: props.fill || '#fff',
  d: "M10 5.083a1 1 0 0 0-2 0v2.334a1 1 0 0 0 2 0V5.083Zm-1 7A1.167 1.167 0 1 0 9 9.75a1.167 1.167 0 0 0 0 2.333Z"
}), /*#__PURE__*/React.createElement(_reactNativeSvg.Path, {
  fill: props.fill || '#fff',
  fillRule: "evenodd",
  d: "M9 0A8.001 8.001 0 0 0 .998 8 8 8 0 0 0 9 16a8.001 8.001 0 0 0 8.003-8c0-4.418-3.583-8-8.003-8ZM2.998 8A6 6 0 0 1 9 2a6.001 6.001 0 1 1 0 12 6.001 6.001 0 0 1-6.002-6Z",
  clipRule: "evenodd"
}));
var _default = exports.default = SvgWarning;
//# sourceMappingURL=Warning.js.map