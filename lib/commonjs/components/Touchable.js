"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = require("react");
var _reactNative = require("react-native");
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const AnimatedTouchable = _reactNative.Animated.createAnimatedComponent(_reactNative.TouchableOpacity);
function Touchable({
  children,
  onPress,
  style,
  ...props
}) {
  const scale = (0, _react.useRef)(new _reactNative.Animated.Value(1)).current;
  const styles = _reactNative.StyleSheet.flatten([style]);
  const onPressIn = () => {
    _reactNative.Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true
    }).start();
  };
  const onPressOut = () => {
    _reactNative.Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true
    }).start();
  };
  return /*#__PURE__*/React.createElement(AnimatedTouchable, _extends({
    onPressIn: onPressIn,
    onPressOut: onPressOut,
    onPress: onPress,
    activeOpacity: 0.8,
    style: [styles, {
      transform: [{
        scale
      }]
    }]
  }, props), children);
}
var _default = exports.default = Touchable;
//# sourceMappingURL=Touchable.js.map