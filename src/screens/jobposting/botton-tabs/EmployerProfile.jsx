import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, BLACK} from '../../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import ProfileOptionsItem from '../../../components/ProfileOptionsItem';

const EmployerProfile = () => {
  const [gender, setGender] = useState('');
  const [name, setName] = useState('');
  const [jobs, setJobs] = useState('');
  const [profileImg, setProfileImg] = useState(null);

  const isFocused = useIsFocused();
  const navigation = useNavigation();

  useEffect(() => {
    loaclUserData();
  }, [isFocused]);

  const loaclUserData = async () => {
    const localGender = await AsyncStorage.getItem('GENDER');

    const ProfileImage = await AsyncStorage.getItem('PROFILE_IMAGE');

    if (ProfileImage != null) {
      setProfileImg(ProfileImage);
    } else {
      setProfileImg(null);
    }

    setName(await AsyncStorage.getItem('NAME'));
    setJobs(await AsyncStorage.getItem('JOBSLENGTH'));

    if (localGender) {
      const userGender = localGender.toLowerCase();
      setGender(userGender);
    } else {
      setGender('');
    }
  };

  const deleteProfile = async () => {
    await AsyncStorage.removeItem('PROFILE_IMAGE');
    loaclUserData();
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('EMPLOYERID');
      await AsyncStorage.removeItem('NAME');
      await AsyncStorage.removeItem('EMAIL');
      await AsyncStorage.removeItem('USERTYPE');
      await AsyncStorage.removeItem('GENDER');
      await AsyncStorage.removeItem('PROFILE_IMAGE');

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
    <View style={styles.container}>
      {/* <Text style={styles.heading}>JobConnet</Text> */}

      <TouchableOpacity style={styles.imageView}>
        {gender == 'male' ? (
          <Image
            source={
              profileImg && profileImg != null
                ? {uri: profileImg}
                : require('../../../images/man1.png')
            }
            style={styles.profileImage}
          />
        ) : gender === 'female' ? (
          <Image
            source={
              profileImg && profileImg != null
                ? {uri: profileImg}
                : require('../../../images/women.png')
            }
            style={styles.profileImage}
          />
        ) : (
          <Image
            source={require('../../../images/defaultprofile.png')}
            style={styles.profileImage}
          />
        )}

        <TouchableOpacity style={styles.profilePlusImageView}>
          <Image
            source={require('../../../images/plus.png')}
            style={styles.profilePlusImage}
          />
        </TouchableOpacity>
      </TouchableOpacity>

      <Text style={styles.nameText}>{name}</Text>

      <View style={styles.ProfileImageIconsView}>
        <TouchableOpacity onPress={() => deleteProfile()}>
          <Image
            style={styles.ProfileImageIcons}
            source={require('../../../images/delete.png')}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            navigation.navigate('ChangeProfilePicture', {
              gender: gender,
              img: profileImg,
            })
          }>
          <Image
            style={styles.ProfileImageIcons}
            source={require('../../../images/uploadProfile.png')}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('UpdateProfileForEmployer')}>
          <Image
            style={styles.ProfileImageIcons}
            source={require('../../../images/editProfile.png')}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            handleLogout();
          }}>
          <Image
            style={{width: scale(20), height: scale(20)}}
            source={require('../../../images/logout.png')}
          />
        </TouchableOpacity>
      </View>

      <ProfileOptionsItem
        icon={require('../../../images/jobs.png')}
        title={`My Jobs (${jobs})`}
        onJobsClick={() => navigation.navigate('DashboardForEmployer')}
      />
      <ProfileOptionsItem
        icon={require('../../../images/contact.png')}
        title={'Contact us'}
      />
      <ProfileOptionsItem
        icon={require('../../../images/theme.png')}
        title={'Theme'}
      />
      <ProfileOptionsItem
        icon={require('../../../images/logout1.png')}
        title={'Logout'}
      />
    </View>
  );
};

export default EmployerProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  heading: {
    width: '90%',
    alignSelf: 'center',
    fontSize: moderateScale(22),
    marginTop: moderateVerticalScale(15),
    color: BLACK,
    fontWeight: '600',
    opacity: 0.8,
  },
  imageView: {
    width: scale(100),
    height: scale(100),
    marginTop: moderateVerticalScale(25),
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    alignSelf: 'center',
    borderRadius: moderateScale(50),
    marginTop: moderateVerticalScale(30),
  },
  profilePlusImageView: {
    width: scale(22),
    height: scale(22),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: BG_COLOR,
    borderRadius: moderateScale(50),
    position: 'absolute',
    right: 0,
    bottom: -10,
    borderWidth: moderateScale(1),
    borderColor: '#F5F5F5',
  },
  profilePlusImage: {
    width: scale(12),
    height: scale(12),
  },
  nameText: {
    marginTop: moderateVerticalScale(25),
    alignSelf: 'center',
    color: BLACK,
    fontSize: moderateScale(20),
    fontWeight: '600',
    opacity: 0.8,
  },
  ProfileImageIconsView: {
    width: '80%',
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: moderateVerticalScale(25),
    backgroundColor: '#F5F5F5',
    padding: moderateScale(10),
    borderRadius: moderateScale(50),
    marginBottom: moderateVerticalScale(25),
  },
  ProfileImageIcons: {
    width: scale(22),
    height: scale(22),
  },
});
