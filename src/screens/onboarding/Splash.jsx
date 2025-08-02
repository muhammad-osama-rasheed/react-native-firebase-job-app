import {Image, StatusBar, StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';
import {BG_COLOR, BLACK, TEXT_COLOR} from '../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Splash = () => {
  const navigation = useNavigation();

  useEffect(() => {
    setTimeout(() => {
      getData();
    }, 2000);
  }, []);

  const getData = async () => {
    const userType = await AsyncStorage.getItem('USERTYPE');
    if (userType != null) {
      if (userType == 'employer') {
        navigation.navigate('EmployerHome');
      } else {
        navigation.navigate('JobSearchingNavigator');
      }
    } else {
      navigation.navigate('SelectUser');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={BLACK} />
      <Image
        style={styles.logo}
        source={require('../../images/jobconnect.png')}
      />
      <Text style={styles.logoText}>J o b {''} C o n n e c t</Text>
      <Text style={styles.slogan}>
        Simplifying Your Job Search with One Tap!
      </Text>
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: scale(100),
    height: scale(100),
  },
  logoText: {
    marginTop: moderateVerticalScale(10),
    fontSize: moderateScale(25),
    color: TEXT_COLOR,
    fontWeight: '700',
  },
  slogan: {
    position: 'absolute',
    bottom: 50,
    fontSize: moderateScale(16),
    color: TEXT_COLOR,
    opacity: 0.8,
    fontStyle: 'italic',
  },
});
