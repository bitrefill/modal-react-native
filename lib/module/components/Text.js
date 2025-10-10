function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
import { Text as RNText } from 'react-native';
import useTheme from '../hooks/useTheme';
function Text({
  children,
  style,
  ...props
}) {
  const Theme = useTheme();
  return /*#__PURE__*/React.createElement(RNText, _extends({
    style: [{
      color: Theme.foreground1
    }, style]
  }, props), children);
}
export default Text;
//# sourceMappingURL=Text.js.map