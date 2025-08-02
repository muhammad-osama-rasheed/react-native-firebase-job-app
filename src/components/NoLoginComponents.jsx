import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {moderateScale, moderateVerticalScale} from 'react-native-size-matters';
import {BLACK} from '../utils/Colors';
import CustomSolidButton from './CustomSolidButton';
import {useNavigation} from '@react-navigation/native';

const NoLoginComponents = ({heading, desc}) => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{heading ? heading : ''}</Text>
      <Text style={styles.desc}>{desc}</Text>
      <CustomSolidButton
        title={'login'}
        onClick={() => navigation.navigate('JobSeekerLogin')}
      />
      <View style={styles.signupText}>
        <Text style={styles.text1}>Don't have an account?</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('JobSeekerSignup')}>
          <Text style={styles.text2}>Create Account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default NoLoginComponents;

const styles = StyleSheet.create({
  heading: {
    width: '90%',
    fontSize: moderateScale(25),
    alignSelf: 'center',
    color: BLACK,
    fontWeight: '600',
    opacity: 0.8,
    marginTop: moderateScale(100),
    textAlign: 'center',
  },
  desc: {
    width: '80%',
    alignSelf: 'center',
    fontSize: moderateScale(15),
    textAlign: 'center',
    marginTop: moderateVerticalScale(10),
    color: BLACK,
    marginBottom: moderateVerticalScale(10),
    opacity: 0.6,
  },
  signupText: {
    width: '90%',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: moderateVerticalScale(30),
  },
  text1: {
    color: 'grey',
    fontSize: moderateScale(15),
    fontWeight: '500',
  },
  text2: {
    color: BLACK,
    fontSize: moderateScale(15),
    marginLeft: moderateScale(5),
    fontWeight: '700',
  },
});
