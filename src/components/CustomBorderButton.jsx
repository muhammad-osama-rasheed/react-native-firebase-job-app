import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {BG_COLOR, BLACK, WHITE} from '../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from 'react-native-size-matters';

const CustomBorderButton = ({title, onClick}) => {
  return (
    <TouchableOpacity style={styles.btn} onPress={() => onClick()}>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
};

export default CustomBorderButton;

const styles = StyleSheet.create({
  btn: {
    width: '90%',
    height: verticalScale(50),
    alignSelf: 'center',
    backgroundColor: BG_COLOR,
    borderWidth: 1,
    borderColor: BLACK,
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: BLACK,
    fontSize: moderateScale(16),
    fontWeight: '500',
  },
});
