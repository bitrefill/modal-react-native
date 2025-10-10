"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _reactNative = require("react-native");
var _useTheme = _interopRequireDefault(require("../hooks/useTheme"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Text({
  children,
  style,
  ...props
}) {
  const Theme = (0, _useTheme.default)();
  return /*#__PURE__*/React.createElement(_reactNative.Text, _extends({
    style: [{
      color: Theme.foreground1
    }, style]
  }, props), children);
}
var _default = exports.default = Text;
//# sourceMappingURL=Text.js.map