"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = exports.WALLET_WIDTH = exports.WALLET_MARGIN = exports.WALLET_HEIGHT = exports.WALLET_FULL_HEIGHT = void 0;
var _reactNative = require("react-native");
var _ExplorerUtil = require("../utils/ExplorerUtil");
var _useTheme = _interopRequireDefault(require("../hooks/useTheme"));
var _ExplorerCtrl = require("../controllers/ExplorerCtrl");
var _RouterCtrl = require("../controllers/RouterCtrl");
var _DataUtil = require("../utils/DataUtil");
var _UiUtil = require("../utils/UiUtil");
var _Touchable = _interopRequireDefault(require("./Touchable"));
var _WalletImage = _interopRequireDefault(require("./WalletImage"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const WALLET_MARGIN = exports.WALLET_MARGIN = 8;
const WALLET_WIDTH = exports.WALLET_WIDTH = 80;
const WALLET_HEIGHT = exports.WALLET_HEIGHT = 98;
const WALLET_FULL_HEIGHT = exports.WALLET_FULL_HEIGHT = WALLET_HEIGHT + WALLET_MARGIN * 2;
function WalletItem({
  currentWCURI,
  walletInfo,
  style,
  isRecent
}) {
  const Theme = (0, _useTheme.default)();
  const imageUrl = _ExplorerCtrl.ExplorerCtrl.getWalletImageUrl(walletInfo.image_id);
  const onPress = () => {
    if (currentWCURI) {
      _DataUtil.DataUtil.setRecentWallet(walletInfo);
      _ExplorerUtil.ExplorerUtil.navigateDeepLink(walletInfo.mobile.universal, walletInfo.mobile.native, currentWCURI);
      _RouterCtrl.RouterCtrl.push('Connecting', {
        wallet: walletInfo
      });
    }
  };
  return /*#__PURE__*/React.createElement(_Touchable.default, {
    onPress: onPress,
    key: walletInfo.id,
    style: [styles.container, style]
  }, /*#__PURE__*/React.createElement(_WalletImage.default, {
    size: "md",
    url: imageUrl
  }), /*#__PURE__*/React.createElement(_reactNative.Text, {
    style: [styles.name, {
      color: Theme.foreground1
    }],
    numberOfLines: 1
  }, _UiUtil.UiUtil.getWalletName(walletInfo.name, true)), (isRecent || walletInfo.isInstalled) && /*#__PURE__*/React.createElement(_reactNative.Text, {
    style: [styles.status, {
      color: Theme.foreground3
    }]
  }, isRecent ? 'RECENT' : 'INSTALLED'));
}
const styles = _reactNative.StyleSheet.create({
  container: {
    width: WALLET_WIDTH,
    height: WALLET_HEIGHT,
    alignItems: 'center',
    marginVertical: WALLET_MARGIN
  },
  name: {
    marginTop: 5,
    maxWidth: 100,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 2
  },
  status: {
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center'
  }
});
var _default = exports.default = WalletItem;
//# sourceMappingURL=WalletItem.js.maprts.default = WalletItem;
//# sourceMappingURL=WalletItem.js.map