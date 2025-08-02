import {
  BackHandler,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {version} from 'react';
import {BG_COLOR, BLACK, TEXT_COLOR, WHITE} from '../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {useNavigation} from '@react-navigation/native';

const SelectUser = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Image
        style={styles.logo}
        source={require('../../images/jobconnect.png')}
      />
      <Text style={styles.userTypeText}>What are You looking for?</Text>
      <TouchableOpacity
        style={styles.employerBtn}
        onPress={() => navigation.navigate('JobPostingNavigator')}>
        <Text style={styles.employerBtnText}>I'm an Employer</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.jobSeekerBtn}
        onPress={() => {
          navigation.navigate('JobSearchingNavigator');
        }}>
        <Text style={styles.jobSeekerBtnText}>I'm a Job Seeker</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.ExitBtn}
        onPress={() => BackHandler.exitApp()}>
        <Text style={styles.ExitBtnText}>Exit App</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SelectUser;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: scale(80),
    height: scale(80),
    marginBottom: moderateVerticalScale(60),
  },
  userTypeText: {
    fontSize: moderateScale(20),
    color: '#000',
    fontWeight: '500',
  },
  employerBtn: {
    width: '90%',
    height: verticalScale(50),
    backgroundColor: BLACK,
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  employerBtnText: {
    color: WHITE,
    fontSize: moderateScale(16),
    fontWeight: '500',
  },
  jobSeekerBtn: {
    width: '90%',
    height: verticalScale(50),
    backgroundColor: WHITE,
    borderWidth: 1,
    borderColor: BLACK,
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  jobSeekerBtnText: {
    color: BLACK,
    fontSize: moderateScale(16),
    fontWeight: '500',
  },
  ExitBtn: {
    width: '90%',
    height: verticalScale(45),
    backgroundColor: BLACK,
    borderRadius: moderateScale(10),
    position: 'absolute',
    bottom: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ExitBtnText: {
    color: WHITE,
    fontSize: moderateScale(16),
    fontWeight: '500',
  },
});
