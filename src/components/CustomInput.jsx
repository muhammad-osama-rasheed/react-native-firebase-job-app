import {StyleSheet, Text, TextInput, View} from 'react-native';
import React from 'react';
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from 'react-native-size-matters';
import {BG_COLOR, BLACK} from '../utils/Colors';

const CustomInput = ({
  title,
  placeholder,
  value,
  onChangeText,
  bad,
  keyboardType,
  inputHeight,
  justify,
  secureTextEntry,
}) => {
  return (
    <View
      style={[
        styles.input,
        {
          borderColor: bad ? 'red' : '#9e9e9e',
          height: inputHeight ? verticalScale(100) : verticalScale(50),
          justifyContent: justify ? '' : 'center',
        },
      ]}>
      <Text style={[styles.title, {color: bad ? 'red' : 'black'}]}>
        {title}
      </Text>
      <TextInput
        style={{
          color: 'black',
        }}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={'#999'}
        keyboardType={keyboardType ? keyboardType : 'default'}
        // multiline={true}
        secureTextEntry={secureTextEntry ? secureTextEntry : false}
      />
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  input: {
    width: '90%',
    height: verticalScale(50),
    alignSelf: 'center',
    borderWidth: 0.4,
    marginTop: moderateVerticalScale(20),
    borderRadius: moderateScale(10),
    paddingLeft: moderateScale(10),
    paddingRight: moderateScale(10),
    // justifyContent: 'center',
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
});
