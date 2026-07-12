import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'


export default function favorite() {
  return (
    <SafeAreaView className='flex-1 bg-orange-100' edges={["top"]}>
      <Text>favorite</Text>
    </SafeAreaView>
  )
}