import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

import { renderGateWatchPage, useFenceWatch } from '../gate';
import { gateInk } from '../theme/gateInk';

export function GateRecordScreen() {
  const { watch } = useFenceWatch();
  const html = renderGateWatchPage(watch);

  return (
    <WebView
      source={{ html }}
      originWhitelist={['about:blank']}
      javaScriptEnabled={false}
      domStorageEnabled={false}
      setSupportMultipleWindows={false}
      allowFileAccess={false}
      onShouldStartLoadWithRequest={(request) => request.url === 'about:blank'}
      style={styles.page}
    />
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: gateInk.field,
  },
});
