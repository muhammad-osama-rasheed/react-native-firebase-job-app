import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import JobPostingNavigator from './JobPostingNavigator';
import JobSearchingNavigator from './JobSearchingNavigator';
import SelectUser from '../screens/onboarding/SelectUser';
import Splash from '../screens/onboarding/Splash';
import EmployerHome from '../screens/jobposting/botton-tabs/EmployerHome';
import EditJob from '../screens/jobposting/botton-tabs/EditJob';
import UpdateProfileForEmployer from '../screens/jobposting/botton-tabs/UpdateProfileForEmployer';
import ChangeProfilePicture from '../components/ChangeProfilePicture';
import EmployerAppliedJobs from '../screens/jobposting/botton-tabs/EmployerAppliedJobs';
import CoverLetter from '../components/CoverLetter';
import JobApplicationDetails from '../screens/jobposting/botton-tabs/JobApplicationDetails';
import Message from '../screens/jobposting/botton-tabs/Message';
import EmployerMsg from '../screens/jobposting/botton-tabs/EmployerMsg';
import UserInfoForSearch from '../screens/jobposting/botton-tabs/UserInfoForSearch';
import SearchMessage from '../screens/jobposting/botton-tabs/SearchMessage';

const Stack = createStackNavigator();

const MainNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Splash"
          component={Splash}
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

        <Stack.Screen
          name="SelectUser"
          component={SelectUser}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="EditJob"
          component={EditJob}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="JobPostingNavigator"
          component={JobPostingNavigator}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="JobSearchingNavigator"
          component={JobSearchingNavigator}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="UpdateProfileForEmployer"
          component={UpdateProfileForEmployer}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="ChangeProfilePicture"
          component={ChangeProfilePicture}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="EmployerAppliedJobs"
          component={EmployerAppliedJobs}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="JobApplicationDetails"
          component={JobApplicationDetails}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="Message"
          component={Message}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="SearchMessage"
          component={SearchMessage}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="EmployerMsg"
          component={EmployerMsg}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="UserInfoForSearch"
          component={UserInfoForSearch}
          options={{headerShown: false}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainNavigator;

const styles = StyleSheet.create({});
