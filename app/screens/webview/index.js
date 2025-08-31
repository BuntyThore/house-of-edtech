import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import React, { useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { WebView } from 'react-native-webview';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export default function Index({ navigation }) {

  useEffect(() => {
    registerForPushNotificationsAsync();
    const subscription = Notifications.addNotificationResponseReceivedListener(response => {
      const screen = response.notification.request.content.data.screen;
      if (screen) {
        navigation.navigate(screen);
      }
      else {
        console.log('something went wrong');
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);


  async function scheduleSiteLoadedNotification() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Load Complete!",
        body: 'The website has successfully loaded in the WebView.',
      },
      trigger: { seconds: 3 },
    });
  }

  async function registerForPushNotificationsAsync() {
    let token;
    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== 'granted') {
        alert('Failed to get push token for push notification!');
        return;
      }
      token = (await Notifications.getExpoPushTokenAsync()).data;
      console.log(token);
    } else {
      alert('Must use physical device for Push Notifications');
    }

    if (Platform.OS === 'android') {
      Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    return token;
  }

  async function gotoVideooage() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Deep Linking",
        body: 'Now you can go to directy to video page',
        data: {
          screen: 'Video'
        }
      },
      trigger: { seconds: 3 },
    });
  }


  return (
    <View style={styles.container}>
      <WebView
        style={styles.webview}
        source={{ uri: 'https://houseofedtech.in/' }}
      />
      <TouchableOpacity
        style={styles.flotingbutton}
        onPress={() => {
          scheduleSiteLoadedNotification()
        }}>
        <Text>Notify websit is loaded</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.flotingbuttons}
        onPress={() => {
          gotoVideooage()
        }}>
        <Text>Go to video page</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
  flotingbutton: {
    height: 40,
    width: '80%',
    position: 'absolute',
    bottom: 20,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: "center",
    borderRadius: 10,
    alignSelf: "center"
  },
  flotingbuttons: {
    height: 40,
    width: '80%',
    position: 'absolute',
    bottom: 70,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: "center",
    borderRadius: 10,
    alignSelf: "center"
  }
});