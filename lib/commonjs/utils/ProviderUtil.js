"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createUniversalProvider = createUniversalProvider;
var _universalProvider = _interopRequireDefault(require("@walletconnect/universal-provider"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
async function createUniversalProvider({
  projectId,
  relayUrl,
  metadata
}) {
  return _universalProvider.default.init({
    logger: __DEV__ ? 'info' : undefined,
    relayUrl,
    projectId,
    metadata
  });
}
//# sourceMappingURL=ProviderUtil.js.map