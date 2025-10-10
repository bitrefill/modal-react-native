"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _jsxRuntime = require("react/jsx-runtime");
var _react = require("react");
var _reactNative = require("react-native");
var _Platform = require("../constants/Platform");
function Image({
  source,
  style
}) {
  const opacity = (0, _react.useRef)(new _reactNative.Animated.Value(0));
  // Fade in image on load for iOS. Android does this by default.
  const onLoadEnd = () => {
    _reactNative.Animated.timing(opacity.current, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true
    }).start();
  };
  return _Platform.isIOS ? (0, _jsxRuntime.jsx)(_reactNative.Animated.Image, {
    source: {
      uri: source
    },
    onLoadEnd: onLoadEnd,
    style: [{
      opacity: opacity.current
    }, style]
  }) : (0, _jsxRuntime.jsx)(_reactNative.Image, {
    source: {
      uri: source
    },
    style: style
  });
}
var _default = exports.default = Image;
//# sourceMappingURL=Image.js.map