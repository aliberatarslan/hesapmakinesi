import { StyleSheet, Text, View,Image,TouchableOpacity,StyleSheet,scrollView } from 'react-native'
import React from 'react'

const AnimalsScreen = () => {
  const animals =[
    {
      name:'kedi',
      emoji:'🐈',
      image:'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      color:'#FFE3EC',
    },
    {
      name:'köpek',
      emoji:'🐕‍🦺',
      image:'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      color:'#E1F0FF'
    },
      {
      name:'aslan',
      emoji:'🦁',
      image:'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      color:'#FFF0CB'
    },
      {
      name:'panda',
      emoji:'🐼',
      image:'https://images.unsplash.com/photo-1703248187251-c897f32fe4ec?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      color:'#E4F8E7'
    },


  ]

  return(
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🐾Hayvanlar Dünyasi </Text>

      <Text styles={styles.subtitle}>Haydi Hayvanlari Taniyalim!</Text>
      <View style={styles.grid}>

        {animals.map((animal, index)=>
        <View key={index} style={[Styles.card,{backgroundColor:animal.color}]}>

          <Image source={{uri: animal.image}} style={styles.image} />

          <Text style={styles.name}> {animal.emoji} {animal.name}</Text>
        </View>
      )}

      </View>

      <TouchableOpacity style={styles.button} onPress={()=> Navigation.navigate('Quiz')}>

        <Text style={styles.buttonText}>mini Quize Geç</Text>

      </TouchableOpacity>
    </ScrollView>
  )
}

export default AnimalsScreen

const styles = StyleSheet.create({

  container:{},
   title:{},
  subtitle:{},
  grid:{},
  card:{},
  name:{},
  button:{},
  buttonText:{},
  image:{
    widht:'100%',
    height:125,
    borderRadius:15
  }
})