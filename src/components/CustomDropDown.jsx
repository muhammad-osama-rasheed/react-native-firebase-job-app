import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {BG_COLOR, BLACK} from '../utils/Colors';

const CustomDropDown = ({title, placeholder, bad, onClick}) => {
  return (
    <TouchableOpacity
      onPress={() => onClick()}
      style={[styles.input, {borderColor: bad ? 'red' : '#9e9e9e'}]}>
      <Text style={[styles.title, {color: bad ? 'red' : 'black'}]}>
        {title}
      </Text>
      <Text
        style={{
          color: placeholder.includes('Select') ? '#9e9e9e' : BLACK,
        }}>
        {placeholder}
      </Text>
      <Image
        style={styles.downArrowImage}
        source={require('../images/down-arrow.png')}
      />
    </TouchableOpacity>
  );
};

export default CustomDropDown;

const styles = StyleSheet.create({
  input: {
    width: '90%',
    height: verticalScale(50),
    alignSelf: 'center',
    borderWidth: 0.4,
    marginTop: moderateVerticalScale(20),
    borderRadius: moderateScale(10),
    paddingLeft: moderateScale(15),
    paddingRight: moderateScale(15),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    alignSelf: 'flex-start',
    marginLeft: moderateScale(20),
    position: 'absolute',
    top: -moderateVerticalScale(10),
    color: BLACK,
    backgroundColor: BG_COLOR,
    paddingLeft: moderateScale(10),
    paddingRight: moderateScale(10),
  },
  downArrowImage: {
    width: scale(10),
    height: scale(10),
  },
});
