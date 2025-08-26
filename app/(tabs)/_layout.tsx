import { Tabs } from 'expo-router';
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import Ionicons from '@expo/vector-icons/Ionicons';

const TabsLayout = () => (
  <Tabs
    screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: '#efe8ff',
        borderTopWidth: 0,
        elevation: 0,
        shadowOpacity: 0,
        paddingTop: 5,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        position: 'absolute',
        left: 0,
        right: 0,
        overflow: 'hidden',
      },
      tabBarActiveTintColor: '#5F33E1',
      tabBarInactiveTintColor: '#b6a1f2',
    }}>
    <Tabs.Screen
      name="index"
      options={{
        title: 'Home',
        tabBarIcon: ({ color, size, focused }) =>
          focused ? (
            <Entypo name="home" size={size} color={color} />
          ) : (
            <AntDesign name="home" size={size} color={color} />
          ),
      }}
    />
    <Tabs.Screen
      name="add-habit"
      options={{
        title: 'Add Habit',
        tabBarIcon: ({ color, size, focused }) =>
          focused ? (
            <Ionicons name="add-circle-sharp" size={size} color={color} />
          ) : (
            <Ionicons name="add-circle-outline" size={size} color={color} />
          ),
      }}
    />
    <Tabs.Screen
      name="tracker"
      options={{
        title: 'Tracker',
        tabBarIcon: ({ color, size, focused }) =>
          focused ? (
            <AntDesign name="areachart" size={size} color={color} />
          ) : (
            <AntDesign name="linechart" size={size} color={color} />
          ),
      }}
    />
  </Tabs>
);

export default TabsLayout;
