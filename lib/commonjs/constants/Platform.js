"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isIOS = exports.isAndroid = exports.PLAYSTORE_REGEX = void 0;
var _reactNative = require("react-native");
const isAndroid = exports.isAndroid = _reactNative.Platform.OS === 'android';
const isIOS = exports.isIOS = _reactNative.Platform.OS === 'ios';
const PLAYSTORE_REGEX = exports.PLAYSTORE_REGEX = /^https?:\/\/(www\.)?play\.google\.com\/store\/apps\/details\?id=[\w\.]+(&[\w-]+(=[\w%-]*)?)*/;
//# sourceMappingURL=Platform.js.map