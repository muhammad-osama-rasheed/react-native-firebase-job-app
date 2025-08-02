import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Home from './tabs/Home';
import CandidateProfile from './tabs/CandidateProfile';
import Inbox from './tabs/Inbox';
import Applies from './tabs/Applies';

const Bottom = createBottomTabNavigator();

const DrawerScreen = () => {
  return (
    <Bottom.Navigator
      screenOptions={{
        tabBarStyle: {height: 60},
        tabBarShowLabel: false,
        headerShown: false,
      }}>
      <Bottom.Screen
        options={{
          tabBarIcon: ({size, focused}) => {
            return (
              <Image
                source={
                  focused
                    ? require('../../images/darkhome.png')
                    : require('../../images/lighthome.png')
                }
                style={{
                  height: size,
                  width: size,
                }}
              />
            );
          },
        }}
        name="Home"
        component={Home}
      />

      <Bottom.Screen
        options={{
          tabBarIcon: ({size, focused}) => {
            return (
              <Image
                source={
                  focused
                    ? require('../../images/applies.png')
                    : require('../../images/applies1.png')
                }
                style={{
                  height: size,
                  width: size,
                }}
              />
            );
          },
        }}
        name="Applies"
        component={Applies}
      />

      <Bottom.Screen
        options={{
          tabBarIcon: ({size, focused}) => {
            return (
              <Image
                source={
                  focused
                    ? require('../../images/darkchat.png')
                    : require('../../images/lightchat.png')
                }
                style={{
                  height: size,
                  width: size,
                }}
              />
            );
          },
        }}
        name="Inbox"
        component={Inbox}
      />

      <Bottom.Screen
        options={{
          tabBarIcon: ({size, focused}) => {
            return (
              <Image
                source={
                  focused
                    ? require('../../images/darkprofile1.png')
                    : require('../../images/lightprofile1.png')
                }
                style={{
                  height: size,
                  width: size,
                }}
              />
            );
          },
        }}
        name="CandidateProfile"
        component={CandidateProfile}
      />
    </Bottom.Navigator>
  );
};

export default DrawerScreen;
