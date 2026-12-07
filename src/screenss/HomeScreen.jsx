import { StyleSheet, Text, View, Image,TouchableOpacity } from 'react-native'


const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text stle={styles.logo}> mangal partisi</Text>
      <Text style={styles.subtitle}>futbol topu </Text>
      <Image source={{
        uri: 'https://plus.unsplash.com/premium_photo-1663133623858-f9573e2e587b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'

      }}
      
      style={styles.image}/>

    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  image:{
    widht: '100%',
    height:250,
    borderRadius:25
  }
})


