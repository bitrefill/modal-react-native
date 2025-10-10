"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.UiUtil = void 0;
var _reactNative = require("react-native");
const UiUtil = exports.UiUtil = {
  layoutAnimation() {
    return _reactNative.LayoutAnimation.configureNext(_reactNative.LayoutAnimation.create(200, 'easeInEaseOut', 'opacity'));
  },
  getWalletName(name, short = false) {
    return short ? name.split(' ')[0] : name;
  }
};
//# sourceMappingURL=UiUtil.js.map