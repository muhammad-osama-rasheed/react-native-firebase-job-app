import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import Main from '../screens/jobsearching/Main';
import SearchJob from '../screens/jobsearching/SearchJob';
import JobDetailsPage from '../screens/jobsearching/JobDetailsPage';
import JobSeekerLogin from '../screens/jobsearching/auth/JobSeekerLogin';
import JobSeekerSignup from '../screens/jobsearching/auth/JobSeekerSignup';
import CustomSavedJobsComponent from '../components/CustomSavedJobsComponent';
import AddReview from '../screens/jobsearching/review/AddReview';
import AllReviews from '../screens/jobsearching/review/AllReviews';
import AppliedJob from '../screens/jobsearching/AppliedJob';
import UserMsg from '../screens/jobsearching/UserMsg';
import UserInfo from '../screens/jobsearching/UserInfo';
import UpdateProfileforUser from '../screens/jobsearching/UpdateProfileforUser';
import ChangeUserProfileImage from '../screens/jobsearching/ChangeUserProfileImage';

const Stack = createStackNavigator();
const JobSearchingNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Main"
        component={Main}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="JobSeekerLogin"
        component={JobSeekerLogin}
        options={{headerShown: true, headerTitle: ''}}
      />

      <Stack.Screen
        name="JobSeekerSignup"
        component={JobSeekerSignup}
        options={{headerShown: true, headerTitle: ''}}
      />

      <Stack.Screen
        name="SearchJob"
        component={SearchJob}
        options={{
          headerShown: true,
          headerTitle: 'Search Jobs',
          headerTitleAlign: 'center',
        }}
      />

      <Stack.Screen
        name="JobDetailsPage"
        component={JobDetailsPage}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="CustomSavedJobsComponent"
        component={CustomSavedJobsComponent}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="AddReview"
        component={AddReview}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="AllReviews"
        component={AllReviews}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="AppliedJob"
        component={AppliedJob}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="UserMsg"
        component={UserMsg}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="UserInfo"
        component={UserInfo}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="UpdateProfileforUser"
        component={UpdateProfileforUser}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="ChangeUserProfileImage"
        component={ChangeUserProfileImage}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default JobSearchingNavigator;

const styles = StyleSheet.create({});
