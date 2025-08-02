import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {BLACK} from '../utils/Colors';

const ProfileOptionsItem = ({icon, title, onJobsClick}) => {
  return (
    <>
      <TouchableOpacity
        style={styles.container}
        onPress={() => (onJobsClick ? onJobsClick() : {})}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Image style={styles.totalJobImage} source={icon} />
          <Text style={styles.title}>{title}</Text>
        </View>
        <Image
          style={styles.nextImage}
          source={require('../images/next.png')}
        />
      </TouchableOpacity>
      <View style={styles.seperator}></View>
    </>
  );
};

export default ProfileOptionsItem;

const styles = StyleSheet.create({
  container: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: moderateVerticalScale(20),
    paddingRight: moderateScale(10),
    paddingLeft: moderateScale(10),
  },
  totalJobImage: {
    width: scale(20),
    height: scale(20),
  },
  title: {
    fontSize: moderateScale(15),
    color: BLACK,
    opacity: 0.8,
    marginLeft: moderateScale(20),
  },
  nextImage: {
    width: scale(18),
    height: scale(18),
    tintColor: 'grey',
  },
  seperator: {
    width: '90%',
    height: verticalScale(1),
    alignSelf: 'center',
    backgroundColor: '#F5F5F5',
    marginTop: moderateVerticalScale(10),
  },
});
