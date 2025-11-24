import { StyleSheet, Text, StatusBar } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Deposits = () => {
  return (
     <>
          <StatusBar barStyle="dark-content" />
          <SafeAreaView style={styles.container}>
            <Text style={styles.text}>Deposits</Text>
          </SafeAreaView>
        </>
  )
}

export default Deposits

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text:{
    fontSize: 24,
    fontWeight: 700,
  }
});