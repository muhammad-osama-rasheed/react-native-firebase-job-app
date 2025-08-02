import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, BLACK, WHITE} from '../../utils/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {FlatList} from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';

const CustomDrawer = ({navigation}) => {
  const [gender, setGender] = useState('');
  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [profileImg, setProfileImg] = useState(null);

  // const navigation = useNavigation();

  const isFocused = useIsFocused();

  useEffect(() => {
    fetchLocalData();
  }, [isFocused]);

  const fetchLocalData = async () => {
    const localGender = await AsyncStorage.getItem('GENDER');
    const id = await AsyncStorage.getItem('USERID');
    const type = await AsyncStorage.getItem('USERTYPE');
    const userName = await AsyncStorage.getItem('NAME');
    const userEmail = await AsyncStorage.getItem('EMAIL');
    const ProfileImage = await AsyncStorage.getItem('PROFILE_IMAGE');

    if (ProfileImage != null) {
      setProfileImg(ProfileImage);
    } else {
      setProfileImg(null);
    }

    if (userName) {
      const firstWord = userName.split(' ')[0];

      const capitalizedFirstWord =
        firstWord.charAt(0).toUpperCase() + firstWord.slice(1).toLowerCase();

      setName(capitalizedFirstWord);
    }

    if (userEmail) {
      setEmail(userEmail);
    } else {
      setEmail('');
    }

    if (localGender) {
      const userGender = localGender.toLowerCase();
      setGender(userGender);
    } else {
      setGender('');
    }

    if (id != null && type != null) {
      if (type == 'user') {
        setIsLogin(true);
      }
    } else {
      setIsLogin(false);
    }
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.clear();

      navigation.reset({
        index: 0,
        routes: [{name: 'SelectUser'}],
      });

      // navigation.navigate('Select User');

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Logout Successfully',
      });
    } catch (error) {
      console.error('Error: ', error.message);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to Logout',
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topView}>
        {gender && gender == 'male' ? (
          <Image
            style={styles.DrawerImage}
            source={
              profileImg ? {uri: profileImg} : require('../../images/man2.png')
            }
          />
        ) : gender && gender == 'female' ? (
          <Image
            style={styles.DrawerImage}
            source={
              profileImg ? {uri: profileImg} : require('../../images/girl.png')
            }
          />
        ) : (
          <Image
            style={styles.DrawerImage}
            source={require('../../images/defaultprofile.png')}
          />
        )}

        <View>
          {isLogin ? (
            <Text style={[styles.heading, {width: isLogin ? '100%' : '80%'}]}>
              Hello, {name}
            </Text>
          ) : (
            <Text style={styles.heading}>Build Your Profile</Text>
          )}

          {isLogin ? (
            <Text style={[styles.subHeading, {width: isLogin ? '80%' : '60%'}]}>
              {email}
            </Text>
          ) : (
            <Text style={styles.subHeading}>
              Job Opportunities are waiting for you at JobConnect!
            </Text>
          )}
        </View>
      </View>

      {!isLogin && (
        <View style={styles.btnView}>
          <TouchableOpacity
            style={styles.loginBtn}
            onPress={() => {
              navigation.closeDrawer();
              navigation.navigate('JobSeekerLogin');
            }}>
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.signupBtn}
            onPress={() => {
              navigation.closeDrawer();
              navigation.navigate('JobSeekerSignup');
            }}>
            <Text style={styles.signupText}>Signup</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.seperator}></View>

      <FlatList
        contentContainerStyle={{marginTop: moderateVerticalScale(20)}}
        data={[
          {title: 'Saved Jobs', icon: require('../../images/save.png')},
          {title: 'Reviews', icon: require('../../images/rating.png')},
          {title: 'Leave a Review', icon: require('../../images/review.png')},
          {title: 'Theme', icon: require('../../images/theme1.png')},
          ...(isLogin
            ? [{title: 'Logout', icon: require('../../images/logout2.png')}]
            : []),
        ]}
        renderItem={({item, index}) => {
          return (
            <TouchableOpacity
              style={styles.listView}
              onPress={() => {
                if (item.title == 'Logout') {
                  handleLogout();
                } else if (item.title == 'Saved Jobs') {
                  navigation.closeDrawer();
                  navigation.navigate('CustomSavedJobsComponent');
                } else if (item.title == 'Leave a Review') {
                  navigation.closeDrawer();
                  navigation.navigate('AddReview');
                } else if (item.title == 'Reviews') {
                  navigation.closeDrawer();
                  navigation.navigate('AllReviews');
                }
              }}>
              <TouchableOpacity
                style={styles.listInnerView}
                onPress={() => {
                  if (item.title == 'Logout') {
                    handleLogout();
                  } else if (item.title == 'Saved Jobs') {
                    navigation.closeDrawer();
                    navigation.navigate('CustomSavedJobsComponent');
                  }
                }}>
                <Image source={item.icon} style={styles.listImage} />
                <Text style={styles.title}>{item.title}</Text>
              </TouchableOpacity>
              <Image
                style={styles.nextImage}
                source={require('../../images/next.png')}
              />
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default CustomDrawer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  DrawerImage: {
    width: scale(50),
    height: scale(50),
    marginLeft: moderateScale(10),
    marginTop: moderateVerticalScale(20),
    borderRadius: moderateScale(50),
  },
  topView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heading: {
    fontSize: moderateScale(18),
    width: '80%',
    marginLeft: moderateScale(10),
    marginTop: moderateVerticalScale(20),
    color: BLACK,
    fontWeight: '700',
    opacity: 0.8,
  },
  subHeading: {
    fontSize: moderateScale(10),
    width: '60%',
    marginLeft: moderateScale(10),
    color: BLACK,
    opacity: 0.8,
  },
  btnView: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: moderateVerticalScale(30),
  },
  loginBtn: {
    width: '45%',
    height: verticalScale(30),
    borderWidth: 1,
    borderColor: BLACK,
    borderRadius: moderateScale(50),
    justifyContent: 'center',
    alignItems: 'center',
  },
  signupBtn: {
    width: '45%',
    height: verticalScale(30),
    backgroundColor: BLACK,
    borderRadius: moderateScale(50),
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    color: BLACK,
    fontSize: moderateScale(12),
    fontWeight: '500',
  },
  signupText: {
    color: WHITE,
    fontSize: moderateScale(12),
    fontWeight: '500',
  },
  seperator: {
    width: '80%',
    alignSelf: 'center',
    height: verticalScale(0.5),
    backgroundColor: '#9e9e9e',
    marginTop: moderateVerticalScale(30),
    opacity: 0.5,
  },
  listView: {
    width: '90%',
    height: verticalScale(40),
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: moderateVerticalScale(10),
  },
  listInnerView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listImage: {
    width: scale(24),
    height: scale(24),
  },
  title: {
    marginLeft: moderateScale(10),
    fontSize: moderateScale(14),
    color: BLACK,
    fontWeight: '500',
  },
  nextImage: {
    width: scale(20),
    height: scale(20),
  },
});
