import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet, View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { COLORS } from './src/theme';
import Header from './src/components/Header';
import HomeScreen from './src/screens/HomeScreen';
import BookScreen from './src/screens/BookScreen';
import MastersScreen from './src/screens/MastersScreen';
import ServicesScreen from './src/screens/ServicesScreen';
import ContactScreen from './src/screens/ContactScreen';
import ReviewsScreen from './src/screens/ReviewsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.headerBg} />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            header: ({ navigation }) => (
              <Header onBookPress={() => navigation.navigate('Book')} />
            ),
            tabBarStyle: {
              backgroundColor: COLORS.headerBg,
              borderTopWidth: 2,
              borderTopColor: COLORS.cardBorder,
              height: 64,
              paddingBottom: 8,
              paddingTop: 6,
            },
            tabBarActiveTintColor: COLORS.primaryAmber,
            tabBarInactiveTintColor: COLORS.textMuted,
            tabBarLabelStyle: {
              fontSize: 10,
              fontWeight: '900',
              letterSpacing: 0.5,
            },
            tabBarIcon: ({ focused }) => {
              let icon = '💈';
              if (route.name === 'Home') icon = '🏠';
              else if (route.name === 'Book') icon = '🗓️';
              else if (route.name === 'Barbers') icon = '✂️';
              else if (route.name === 'Services') icon = '💈';
              else if (route.name === 'Contact') icon = '📍';
              else if (route.name === 'Reviews') icon = '⭐';

              return (
                <Text style={{ fontSize: focused ? 18 : 16 }}>{icon}</Text>
              );
            },
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
          <Tab.Screen name="Book" component={BookScreen} options={{ title: 'Book' }} />
          <Tab.Screen name="Barbers" component={MastersScreen} options={{ title: 'Barbers' }} />
          <Tab.Screen name="Services" component={ServicesScreen} options={{ title: 'Services' }} />
          <Tab.Screen name="Contact" component={ContactScreen} options={{ title: 'Contact' }} />
          <Tab.Screen name="Reviews" component={ReviewsScreen} options={{ title: 'Reviews' }} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.headerBg,
  },
});
