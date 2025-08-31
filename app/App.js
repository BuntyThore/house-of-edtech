import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar'; // 1. Import the component
import React from 'react';
import { LogBox } from 'react-native';
import Home from './screens/home/index.js';
import Video from './screens/videoplayer/index.js';
import Webview from './screens/webview/index.js';


export default function App() {

  const Stack = createNativeStackNavigator();

  LogBox.ignoreAllLogs()

  function RootStack() {
    return (
      <Stack.Navigator screenOptions={{
        headerTitleAlign: "center"
      }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name='Webview' component={Webview} options={{title:"Web View"}} />
        <Stack.Screen name='Video' component={Video} options={{title:"Video Player"}} />
      </Stack.Navigator>
    );
  }

  return (<>
    <StatusBar style="dark" />
    <RootStack />
  </>
  )
}