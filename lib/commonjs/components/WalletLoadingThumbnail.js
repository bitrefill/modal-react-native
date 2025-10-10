"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = require("react");
var _reactNative = require("react-native");
var _reactNativeSvg = _interopRequireWildcard(require("react-native-svg"));
var _useTheme = _interopRequireDefault(require("../hooks/useTheme"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const AnimatedRect = _reactNative.Animated.createAnimatedComponent(_reactNativeSvg.Rect);
function WalletLoadingThumbnail({
  children,
  showError
}) {
  const Theme = (0, _useTheme.default)();
  const spinValue = (0, _react.useRef)(new _reactNative.Animated.Value(0));
  (0, _react.useEffect)(() => {
    const animation = _reactNative.Animated.timing(spinValue.current, {
      toValue: 1,
      duration: 1150,
      useNativeDriver: true,
      easing: _reactNative.Easing.linear
    });
    const loop = _reactNative.Animated.loop(animation);
    loop.start();
    return () => {
      loop.stop();
    };
  }, [spinValue]);
  const spin = spinValue.current.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -371]
  });
  return /*#__PURE__*/React.createElement(_reactNative.View, {
    style: styles.container
  }, /*#__PURE__*/React.createElement(_reactNativeSvg.default, {
    width: 110,
    height: 110,
    viewBox: "0 0 110 110",
    style: styles.loader
  }, /*#__PURE__*/React.createElement(AnimatedRect, {
    x: "2",
    y: "2",
    width: 106,
    height: 106,
    rx: 31,
    stroke: showError ? 'transparent' : Theme.accent,
    strokeWidth: 2,
    fill: "transparent",
    strokeDasharray: '116 255',
    strokeDashoffset: spin
  })), showError && /*#__PURE__*/React.createElement(_reactNative.View, {
    style: [styles.error, {
      borderColor: Theme.negative
    }]
  }), children);
}
const styles = _reactNative.StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  loader: {
    position: 'absolute'
  },
  error: {
    position: 'absolute',
    borderWidth: 2,
    height: 106,
    width: 106,
    borderRadius: 31
  }
});
var _default = exports.default = WalletLoadingThumbnail;
//# sourceMappingURL=WalletLoadingThumbnail.js.map = exports.default = WalletLoadingThumbnail;
//# sourceMappingURL=WalletLoadingThumbnail.js.map