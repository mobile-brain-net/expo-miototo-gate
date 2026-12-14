import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { hydrateFenceWatch } from './src/gate';
import { GateNavigator } from './src/navigation/GateNavigator';
import { gateInk } from './src/theme/gateInk';

export default function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let live = true;
    hydrateFenceWatch().finally(() => {
      if (live) {
        setOpen(true);
      }
    });
    return () => {
      live = false;
    };
  }, []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        {open ? (
          <GateNavigator />
        ) : (
          <View style={styles.boot}>
            <ActivityIndicator color={gateInk.orange} />
          </View>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: gateInk.field,
  },
  boot: {
    flex: 1,
    backgroundColor: gateInk.field,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
