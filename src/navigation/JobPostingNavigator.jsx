import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import Login from '../screens/jobposting/auth/Login';
import Signup from '../screens/jobposting/auth/Signup';
import DashboardForEmployer from '../screens/jobposting/botton-tabs/DashboardForEmployer';
import EmployerHome from '../screens/jobposting/botton-tabs/EmployerHome';

const Stack = createStackNavigator();

const JobPostingNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Login"
        component={Login}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Signup"
        component={Signup}
        options={{headerShown: false}}
      />

      {/* <Stack.Screen
        name="DashboardForEmployer"
        component={DashboardForEmployer}
        options={{headerShown: false}}
      /> */}

      <Stack.Screen
        name="EmployerHome"
        component={EmployerHome}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};

export default JobPostingNavigator;

const styles = StyleSheet.create({});
