import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {BLACK, WHITE} from '../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from 'react-native-size-matters';

const CustomSolidButton = ({title, onClick}) => {
  return (
    <TouchableOpacity style={styles.btn} onPress={() => onClick()}>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
};

export default CustomSolidButton;

const styles = StyleSheet.create({
  btn: {
    width: '90%',
    height: verticalScale(45),
    alignSelf: 'center',
    backgroundColor: BLACK,
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: WHITE,
    fontSize: moderateScale(16),
    fontWeight: '500',
  },
});
