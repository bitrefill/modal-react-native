function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
import { useRef } from 'react';
import { Animated, StyleSheet, TouchableOpacity } from 'react-native';
const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);
function Touchable({
  children,
  onPress,
  style,
  ...props
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const styles = StyleSheet.flatten([style]);
  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true
    }).start();
  };
  const onPressOut = () => {
    Animated.spring(scale, {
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
export default Touchable;
//# sourceMappingURL=Touchable.js.map