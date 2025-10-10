"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _jsxRuntime = require("react/jsx-runtime");
var _reactNative = require("react-native");
var _ExplorerCtrl = require("../controllers/ExplorerCtrl");
var _useTheme = _interopRequireDefault(require("../hooks/useTheme"));
var _Touchable = _interopRequireDefault(require("./Touchable"));
var _WalletItem = require("./WalletItem");
var _WalletImage = _interopRequireDefault(require("./WalletImage"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function ViewAllBox({
  onPress,
  wallets,
  style
}) {
  const Theme = (0, _useTheme.default)();
  const _wallets = wallets.slice(0, 4);
  const _emptyBoxes = Array.from(Array(4 - _wallets.length).keys());
  return (0, _jsxRuntime.jsxs)(_Touchable.default, {
    onPress: onPress,
    style: [styles.container, style],
    children: [(0, _jsxRuntime.jsx)(_reactNative.View, {
      style: [styles.icons, {
        borderColor: Theme.overlayThin
      }],
      children: (0, _jsxRuntime.jsxs)(_reactNative.View, {
        style: styles.row,
        children: [_wallets.map(wallet => (0, _jsxRuntime.jsx)(_WalletImage.default, {
          size: "xs",
          url: _ExplorerCtrl.ExplorerCtrl.getWalletImageUrl(wallet.image_id),
          style: styles.icon
        }, wallet.id)), _emptyBoxes.map((_, i) => (0, _jsxRuntime.jsx)(_WalletImage.default, {
          size: "xs",
          style: styles.icon
        }, i))]
      })
    }), (0, _jsxRuntime.jsx)(_reactNative.View, {
      children: (0, _jsxRuntime.jsx)(_reactNative.Text, {
        style: [styles.text, {
          color: Theme.foreground1
        }],
        numberOfLines: 1,
        children: "View All"
      })
    })]
  });
}
const styles = _reactNative.StyleSheet.create({
  container: {
    width: _WalletItem.WALLET_WIDTH,
    height: _WalletItem.WALLET_HEIGHT,
    alignItems: 'center',
    marginVertical: _WalletItem.WALLET_MARGIN
  },
  icons: {
    height: 60,
    width: 60,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  icon: {
    margin: 1
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center'
  },
  text: {
    marginTop: 5,
    maxWidth: 100,
    fontWeight: '600',
    fontSize: 12,
    textAlign: 'center'
  }
});
var _default = exports.default = ViewAllBox;
//# sourceMappingURL=ViewAllBox.js.map