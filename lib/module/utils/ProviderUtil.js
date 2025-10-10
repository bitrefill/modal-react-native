import UniversalProvider from '@walletconnect/universal-provider';
export async function createUniversalProvider({
  projectId,
  relayUrl,
  metadata
}) {
  return UniversalProvider.init({
    logger: __DEV__ ? 'info' : undefined,
    relayUrl,
    projectId,
    metadata
  });
}
//# sourceMappingURL=ProviderUtil.js.map