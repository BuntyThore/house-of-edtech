import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function Index({ navigation }) {

  const buttons = [
    {
      id: 1,
      title: 'Webview',
      url: 'Webview'
    },
    {
      id: 2,
      title: 'Video Player',
      url: 'Video'
    }
  ]

  return (
    <View style={styles.main}>
      {buttons.map((item) => {
        return (
          <View>
            <TouchableOpacity style={styles.buttons} onPress={() => {
              navigation.navigate(`${item.url}`)
            }}>
              <Text style={{ color: 'white' }}>
                {item.title}
              </Text>
            </TouchableOpacity>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  buttons: {
    padding: 10,
    backgroundColor: "#020617",
    margin: 10,
    borderRadius: 10,
    width: 150,
    alignItems: "center",
    height: 50,
    justifyContent: "center"
  }
})