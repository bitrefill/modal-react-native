"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ModalRouter = ModalRouter;
var _react = require("react");
var _valtio = require("valtio");
var _useOrientation = require("../hooks/useOrientation");
var _QRCodeView = _interopRequireDefault(require("../views/QRCodeView"));
var _ViewAllExplorer = _interopRequireDefault(require("../views/ViewAllExplorer"));
var _RouterCtrl = require("../controllers/RouterCtrl");
var _InitialExplorer = _interopRequireDefault(require("../views/InitialExplorer"));
var _ConnectingView = _interopRequireDefault(require("../views/ConnectingView"));
var _useTheme = _interopRequireDefault(require("../hooks/useTheme"));
var _reactNative = require("react-native");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ModalRouter(props) {
  const routerState = (0, _valtio.useSnapshot)(_RouterCtrl.RouterCtrl.state);
  const Theme = (0, _useTheme.default)();
  const {
    height,
    width,
    isPortrait
  } = (0, _useOrientation.useOrientation)();
  const ViewComponent = (0, _react.useMemo)(() => {
    switch (routerState.view) {
      case 'ConnectWallet':
        return _InitialExplorer.default;
      case 'WalletExplorer':
        return _ViewAllExplorer.default;
      case 'Qrcode':
        return _QRCodeView.default;
      case 'Connecting':
        return _ConnectingView.default;
      default:
        return _InitialExplorer.default;
    }
  }, [routerState.view]);
  return /*#__PURE__*/React.createElement(_reactNative.View, {
    style: [styles.wrapper, {
      backgroundColor: Theme.background1
    }]
  }, /*#__PURE__*/React.createElement(ViewComponent, _extends({
    windowHeight: height,
    windowWidth: width,
    isPortrait: isPortrait
  }, props)));
}
const styles = _reactNative.StyleSheet.create({
  wrapper: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  }
});
//# sourceMappingURL=ModalRouter.js.map