import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator()

import HomeScreen from "../screenss/HomeScreen";
import AnimalsScreen from "../screenss/AnimalsScreen";
import ProfilScreen from "../screenss/ProfilScreen";
import QuizScreen from "../screenss/QuizScreen";
 



const StackNavigation = () => {
  return (
    <Stack.Navigator initialRouteName="Home"
    screenOptions={{
        headerStyle: {
backgroundColor:'#E9F5FF' 
        },
        headerTintColor:'#7246C8',
        headerTitleStyle:{
            fontWeight:'bold'
        }
    }}
    >
      <Stack.Screen name=  "Home" component={HomeScreen} />
       <Stack.Screen name=  "Animals" component={AnimalsScreen} />
       <Stack.Screen name= "Quiz" component={QuizScreen}/>
       <Stack.Screen name= "Profile" component={ProfilScreen}/>
    </Stack.Navigator>
  )
}

export default StackNavigation;