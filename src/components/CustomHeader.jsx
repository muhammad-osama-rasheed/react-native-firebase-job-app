import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {BLACK} from '../utils/Colors';

const CustomHeader = ({title, onBackPress}) => {
  return (
    <View style={styles.headerView}>
      <TouchableOpacity onPress={() => onBackPress()}>
        <Image
          style={styles.backImage}
          source={require('../images/back.png')}
        />
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

export default CustomHeader;

const styles = StyleSheet.create({
  headerView: {
    width: '100%',
    height: verticalScale(60),
    flexDirection: 'row',
    paddingLeft: moderateScale(15),
    paddingRight: moderateScale(15),
    alignItems: 'center',
  },
  backImage: {
    width: scale(18),
    height: scale(18),
  },
  title: {
    fontSize: moderateScale(18),
    color: BLACK,
    marginLeft: moderateScale(10),
  },
});
