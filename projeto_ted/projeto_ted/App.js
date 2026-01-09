import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// IMPORTA AS TELAS
import Screen1 from "./Screens/HomeScreen";
import MenuScreen from "./Screens/MenuScreen";
import SelectSubjectScreen from "./Screens/SelectSubjectScreen";
import SelectTopicScreen from "./Screens/SelectTopicScreen";
import QuestionScreen from "./Screens/QuestionScreen";





const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
     <Stack.Navigator screenOptions={{ headerShown: false }}>

  <Stack.Screen name="Screen1" component={Screen1} />
  <Stack.Screen name="Menu" component={MenuScreen} />
  <Stack.Screen name="SelectSubject" component={SelectSubjectScreen} />
  <Stack.Screen name="SelectTopic" component={SelectTopicScreen} />
  <Stack.Screen name="Question" component={QuestionScreen} />

</Stack.Navigator>

    </NavigationContainer>
  );
}
