import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { FenceLogScreen } from '../screens/FenceLogScreen';
import { GateListScreen } from '../screens/GateListScreen';
import { GateRecordScreen } from '../screens/GateRecordScreen';
import { HourFenceScreen } from '../screens/HourFenceScreen';
import { gateInk } from '../theme/gateInk';

export type GateStackParamList = {
  FenceLog: undefined;
  GateList: undefined;
  HourFence: undefined;
  GateRecord: undefined;
};

const Stack = createNativeStackNavigator<GateStackParamList>();

const gateTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: gateInk.field,
    card: gateInk.field,
    primary: gateInk.orange,
    text: gateInk.mark,
    border: gateInk.orange,
    notification: gateInk.orange,
  },
};

export function GateNavigator() {
  return (
    <NavigationContainer theme={gateTheme}>
      <Stack.Navigator
        initialRouteName="FenceLog"
        screenOptions={{
          headerStyle: { backgroundColor: gateInk.field },
          headerTintColor: gateInk.mark,
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: gateInk.field },
        }}
      >
        <Stack.Screen
          name="FenceLog"
          component={FenceLogScreen}
          options={{ title: 'Miototo gate log' }}
        />
        <Stack.Screen name="GateList" component={GateListScreen} options={{ title: 'Gates' }} />
        <Stack.Screen name="HourFence" component={HourFenceScreen} options={{ title: 'Fence at that time' }} />
        <Stack.Screen name="GateRecord" component={GateRecordScreen} options={{ title: 'Gate log' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
