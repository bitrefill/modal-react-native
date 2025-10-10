function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
import Svg, { Path } from 'react-native-svg';
const SvgCheckmark = props => /*#__PURE__*/React.createElement(Svg, _extends({
  width: 16,
  height: 16,
  fill: "none",
  viewBox: "0 0 16 16"
}, props), /*#__PURE__*/React.createElement(Path, {
  fill: props.fill || '#fff',
  fillRule: "evenodd",
  d: "M13.653 2.132a.75.75 0 0 1 .233 1.035L7.319 13.535a1 1 0 0 1-1.625.09L2.162 9.21a.75.75 0 0 1 1.172-.937l2.874 3.593a.25.25 0 0 0 .406-.023l6.004-9.48a.75.75 0 0 1 1.035-.232Z",
  clipRule: "evenodd"
}));
export default SvgCheckmark;
//# sourceMappingURL=Checkmark.js.map