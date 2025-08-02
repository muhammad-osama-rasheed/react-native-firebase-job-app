import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import DashboardForEmployer from './DashboardForEmployer';
import Search from './Search';
import AddJob from './AddJob';
import EmployerProfile from './EmployerProfile';
import Chatting from './Chatting';
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from 'react-native-size-matters';
import {BLACK} from '../../../utils/Colors';

const Bottom = createBottomTabNavigator();

const EmployerHome = () => {
  return (
    <Bottom.Navigator
      screenOptions={{
        tabBarStyle: {height: 60},
        tabBarShowLabel: false,
        headerShown: false,
      }}>
      <Bottom.Screen
        options={{
          headerShown: true,
          headerTitleAlign: 'center',
          headerTitle: 'JobConnect',
          headerTitleStyle: {fontSize: moderateScale(20)},
          tabBarIcon: ({size, focused}) => {
            return (
              <Image
                source={
                  focused
                    ? require('../../../images/darkhome.png')
                    : require('../../../images/lighthome.png')
                }
                style={{
                  height: size,
                  width: size,
                }}
              />
            );
          },
        }}
        name="DashboardForEmployer"
        component={DashboardForEmployer}
      />

      <Bottom.Screen
        options={{
          headerShown: true,
          headerTitleAlign: 'center',
          headerTitle: 'Search Candidate',
          headerTitleStyle: {fontSize: moderateScale(16)},
          tabBarIcon: ({size, focused}) => {
            return (
              <Image
                source={
                  focused
                    ? require('../../../images/darksearch.png')
                    : require('../../../images/lightsearch.png')
                }
                style={{
                  height: verticalScale(25),
                  width: size,
                }}
              />
            );
          },
        }}
        name="Search"
        component={Search}
      />

      <Bottom.Screen
        options={{
          tabBarIcon: ({size, focused}) => {
            return (
              <Image
                source={
                  focused
                    ? require('../../../images/darkaddpost.png')
                    : require('../../../images/lightaddpost.png')
                }
                style={{
                  height: size,
                  width: size,
                }}
              />
            );
          },
        }}
        name="AddJob"
        component={AddJob}
      />

      <Bottom.Screen
        options={{
          headerShown: true,
          headerTitleAlign: 'center',
          headerTitle: 'Inbox',
          headerTitleStyle: {fontSize: moderateScale(18)},
          tabBarIcon: ({size, focused}) => {
            return (
              <Image
                source={
                  focused
                    ? require('../../../images/darkchat.png')
                    : require('../../../images/lightchat.png')
                }
                style={{
                  height: size,
                  width: size,
                }}
              />
            );
          },
        }}
        name="Chatting"
        component={Chatting}
      />

      <Bottom.Screen
        options={{
          headerShown: true,
          headerTitleAlign: 'center',
          headerTitle: 'My Profile',
          headerTitleStyle: {fontSize: moderateScale(18)},
          tabBarIcon: ({size, focused}) => {
            return (
              <Image
                source={
                  focused
                    ? require('../../../images/darkprofile1.png')
                    : require('../../../images/lightprofile1.png')
                }
                style={{
                  height: size,
                  width: size,
                }}
              />
            );
          },
        }}
        name="EmployerProfile"
        component={EmployerProfile}
      />
    </Bottom.Navigator>
  );
};

export default EmployerHome;
