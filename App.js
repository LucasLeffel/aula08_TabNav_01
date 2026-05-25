import { StatusBar } from 'react-native';
import Home from './src/Telas/Home';
import Portfolio from './src/Telas/Portfolio';
import Contato from './src/Telas/Contato';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons, SimpleLineIcons, Octicons } from '@expo/vector-icons';

function App() {
  const Tab = createBottomTabNavigator();
  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content"
                 backgroundColor="darkblue" />
      <Tab.Navigator
        screenOptions={{
          tabBarActiveBackgroundColor : 'green',
          tabBarActiveTintColor: 'black',
          tabBarLabelPosition: 'below-icon',
          tabBarLabelStyle: {
            fontSize: 8,
          },
        }}
      >
        <Tab.Screen
          name='Home'
          component={Home}
          options={{
            tabBarIcon: () => <MaterialIcons name='home' size={20} color='blue' />,
          }}
        />
        <Tab.Screen
          name='Portfolio'
          component={Portfolio}
          options={{
            tabBarIcon: () => <SimpleLineIcons name='support' size={22} color='#7B1FA2' />,
          }}
        />
        <Tab.Screen
          name='Contato'
          component={Contato}
          options={{
            tabBarIcon: () => <Octicons name='person-fill' size={22} color='#B71C1C' />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
export default App;
