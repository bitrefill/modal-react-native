"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _reactNativeSvg = _interopRequireWildcard(require("react-native-svg"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SvgChevron = props => /*#__PURE__*/React.createElement(_reactNativeSvg.default, _extends({
  width: 6,
  height: 12,
  viewBox: "0 0 6 12",
  fill: "none"
}, props), /*#__PURE__*/React.createElement(_reactNativeSvg.Path, {
  fill: props.fill || '#fff',
  fillRule: "evenodd",
  d: "M1.378.1a.75.75 0 0 1 1.023.278l2.433 4.258a2.75 2.75 0 0 1 0 2.729l-2.433 4.258a.75.75 0 0 1-1.302-.745l2.433-4.257a1.25 1.25 0 0 0 0-1.24l-2.433-4.26A.75.75 0 0 1 1.378.1Z",
  clipRule: "evenodd"
}));
var _default = exports.default = SvgChevron;
//# sourceMappingURL=Chevron.js.map