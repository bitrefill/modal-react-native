"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _jsxRuntime = require("react/jsx-runtime");
var _react = require("react");
var _reactNative = require("react-native");
var _valtio = require("valtio");
var _WalletItem = _interopRequireWildcard(require("../components/WalletItem"));
var _ModalHeader = _interopRequireDefault(require("../components/ModalHeader"));
var _ExplorerCtrl = require("../controllers/ExplorerCtrl");
var _OptionsCtrl = require("../controllers/OptionsCtrl");
var _WcConnectionCtrl = require("../controllers/WcConnectionCtrl");
var _useTheme = _interopRequireDefault(require("../hooks/useTheme"));
var _ThemeCtrl = require("../controllers/ThemeCtrl");
var _SearchBar = _interopRequireDefault(require("../components/SearchBar"));
var _DataUtil = require("../utils/DataUtil");
var _Text = _interopRequireDefault(require("../components/Text"));
var _useDebounceCallback = require("../hooks/useDebounceCallback");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function ViewAllExplorer({
  isPortrait,
  windowHeight,
  windowWidth
}) {
  const Theme = (0, _useTheme.default)();
  const {
    isDataLoaded
  } = (0, _valtio.useSnapshot)(_OptionsCtrl.OptionsCtrl.state);
  const {
    pairingUri
  } = (0, _valtio.useSnapshot)(_WcConnectionCtrl.WcConnectionCtrl.state);
  const {
    themeMode
  } = (0, _valtio.useSnapshot)(_ThemeCtrl.ThemeCtrl.state);
  const {
    wallets
  } = (0, _valtio.useSnapshot)(_ExplorerCtrl.ExplorerCtrl.state);
  const recentWallet = _DataUtil.DataUtil.getRecentWallet();
  const shouldLoadWallets = wallets.listings.length === 0;
  const [walletsLoading, setWalletsLoading] = (0, _react.useState)(false);
  const loading = !isDataLoaded || !pairingUri || walletsLoading;
  const [search, setSearch] = (0, _react.useState)('');
  const onChangeText = (0, _useDebounceCallback.useDebounceCallback)({
    callback: setSearch
  });
  (0, _react.useEffect)(() => {
    async function getWallets() {
      if (shouldLoadWallets) {
        setWalletsLoading(true);
        await _ExplorerCtrl.ExplorerCtrl.getWallets();
        setWalletsLoading(false);
      }
    }
    getWallets();
  }, [shouldLoadWallets]);
  return (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
    children: [(0, _jsxRuntime.jsx)(_ModalHeader.default, {
      shadow: true,
      children: (0, _jsxRuntime.jsx)(_SearchBar.default, {
        onChangeText: onChangeText,
        style: styles.searchbar
      })
    }), loading ? (0, _jsxRuntime.jsx)(_reactNative.ActivityIndicator, {
      style: {
        height: Math.round(windowHeight * 0.6)
      },
      color: Theme.accent
    }) : (0, _jsxRuntime.jsx)(_reactNative.FlatList, {
      data: _DataUtil.DataUtil.getAllWallets({
        search
      }),
      style: {
        height: Math.round(windowHeight * 0.6),
        backgroundColor: Theme.background1
      },
      contentContainerStyle: styles.listContentContainer,
      indicatorStyle: themeMode === 'dark' ? 'white' : 'black',
      showsVerticalScrollIndicator: true,
      numColumns: isPortrait ? 4 : 7,
      fadingEdgeLength: 20,
      ListEmptyComponent: (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [styles.emptyContainer, {
          height: Math.round(windowHeight * 0.6)
        }],
        children: (0, _jsxRuntime.jsx)(_Text.default, {
          style: [styles.emptyText, {
            color: Theme.foreground2
          }],
          children: "No results found"
        })
      }),
      getItemLayout: (_data, index) => ({
        length: _WalletItem.WALLET_FULL_HEIGHT,
        offset: _WalletItem.WALLET_FULL_HEIGHT * index,
        index
      }),
      renderItem: ({
        item
      }) => (0, _jsxRuntime.jsx)(_WalletItem.default, {
        currentWCURI: pairingUri,
        walletInfo: item,
        isRecent: item.id === (recentWallet === null || recentWallet === void 0 ? void 0 : recentWallet.id),
        style: {
          width: isPortrait ? Math.round(windowWidth / 4) : Math.round(windowWidth / 7)
        }
      })
    }, isPortrait ? 'portrait' : 'landscape')]
  });
}
const styles = _reactNative.StyleSheet.create({
  listContentContainer: {
    paddingBottom: 12
  },
  searchbar: {
    marginLeft: 16
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600'
  }
});
var _default = exports.default = ViewAllExplorer;
//# sourceMappingURL=ViewAllExplorer.js.map