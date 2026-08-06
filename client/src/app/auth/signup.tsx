import { View, Text, Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS } from '../../../constants'

export default function signup() {
  return (
    <SafeAreaView className='flex-1' edges={["top"]} style={{backgroundColor:COLORS.surface}}>

      <View className='flex-1 items-center'>
        <Image source={require("../../../assets/welcome/welcome-1.png")} className='w-[25%] h-[25%]'/>
      </View>

    </SafeAreaView>
  )
}