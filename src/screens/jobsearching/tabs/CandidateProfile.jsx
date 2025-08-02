import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import NoLoginComponents from '../../../components/NoLoginComponents';
import {BG_COLOR, BLACK} from '../../../utils/Colors';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Text} from 'react-native-paper';
import Toast from 'react-native-toast-message';
import ProfileOptionsItem from '../../../components/ProfileOptionsItem';
import DeleteModal from '../../../components/DeleteModal';
import firestore from '@react-native-firebase/firestore';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {FlatList} from 'react-native-gesture-handler';

const CandidateProfile = () => {
  const [isLogin, setIsLogin] = useState(null);
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [profileImg, setProfileImg] = useState(null);
  const [jobs, setJobs] = useState('');
  const [confirmationModal, setConfirmationModal] = useState(false);
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState(false);
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  useEffect(() => {
    userLocalData();
    AppliedJobsData();
  }, [isFocused]);

  const AppliedJobsData = async () => {
    try {
      const id = await AsyncStorage.getItem('USERID');

      const response = await firestore()
        .collection('appliedJobs')
        .where('candidateDetails.userId', '==', id)
        .get();

      const data = response.docs.map(item => {
        return {
          id: item.id,
          ...item.data(),
        };
      });

      await AsyncStorage.setItem('APPLIED_JOBS', data.length + '');

      const aplliedJobs = await AsyncStorage.getItem('APPLIED_JOBS');

      if (aplliedJobs) {
        setJobs(aplliedJobs);
      } else {
        setJobs('');
      }
    } catch (error) {
      console.error('Error: ', error.message);
    }
  };

  const userLocalData = async () => {
    setLoading(true);
    const id = await AsyncStorage.getItem('USERID');
    const type = await AsyncStorage.getItem('USERTYPE');
    const name = await AsyncStorage.getItem('NAME');
    const gender = await AsyncStorage.getItem('GENDER');

    const ProfileImage = await AsyncStorage.getItem('PROFILE_IMAGE');

    if (ProfileImage != null) {
      setProfileImg(ProfileImage);
    } else {
      setProfileImg(null);
    }

    if (id != null && type != null) {
      if (type == 'user') {
        setIsLogin(true);
      }
    } else {
      setIsLogin(false);
    }

    if (gender) {
      const userGender = gender.toLowerCase();
      setGender(userGender);
    } else {
      setGender('');
    }

    if (name) {
      const words = name.split(' ');
      const limitedName = words.slice(0, 2).join(' ');
      const allWords = limitedName
        .split(' ')
        .map(
          word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
        );
      const capitalizedName = allWords.join(' ');
      setName(capitalizedName);
    } else {
      setName('');
    }
    setLoading(false);
    setIsFirstLoad(false);
  };

  const deleteProfile = async () => {
    await AsyncStorage.removeItem('PROFILE_IMAGE');

    userLocalData();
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

  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

  return (
    <View style={styles.container}>
      {loading && isFirstLoad ? (
        <View>
          <ShimmerPlaceholder
            style={[styles.imageView, {borderRadius: moderateScale(50)}]}
          />

          <ShimmerPlaceholder
            style={[styles.nameText, {borderRadius: moderateScale(50)}]}
          />

          <ShimmerPlaceholder style={styles.ProfileImageIconsViewShimmer} />

          <FlatList
            data={[1, 1, 1, 1]}
            renderItem={() => {
              return (
                <>
                  <View style={styles.ProfileOptionsItemShimmer}>
                    <ShimmerPlaceholder style={styles.shimmerImg} />
                    <ShimmerPlaceholder style={styles.shimmerText} />
                  </View>
                  <View style={styles.seperator}></View>
                </>
              );
            }}
          />
        </View>
      ) : (
        isLogin && (
          <>
            <TouchableOpacity
              style={styles.imageView}
              onPress={() =>
                navigation.navigate('ChangeUserProfileImage', {
                  gender: gender,
                  img: profileImg,
                })
              }>
              {gender && gender == 'male' ? (
                <Image
                  source={
                    profileImg && profileImg != null
                      ? {uri: profileImg}
                      : require('../../../images/man2.png')
                  }
                  style={styles.profileImage}
                />
              ) : gender === 'female' ? (
                <Image
                  source={
                    profileImg && profileImg != null
                      ? {uri: profileImg}
                      : require('../../../images/girl.png')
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
              <TouchableOpacity
                disabled={profileImg == null ? true : false}
                onPress={() => {
                  setConfirmationModal(true);
                }}>
                <Image
                  style={[
                    styles.ProfileImageIcons,
                    {opacity: profileImg == null ? 0.5 : 1},
                  ]}
                  source={require('../../../images/delete.png')}
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('ChangeUserProfileImage', {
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
                onPress={() => navigation.navigate('UpdateProfileforUser')}>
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
              icon={require('../../../images/apply.png')}
              title={`My Applied Jobs (${jobs})`}
              onJobsClick={() => navigation.navigate('Applies')}
            />

            <ProfileOptionsItem
              icon={require('../../../images/update.png')}
              title={'Skills, Experience & Education'}
              onJobsClick={() => navigation.navigate('UserInfo')}
            />

            <ProfileOptionsItem
              icon={require('../../../images/allrating.png')}
              title={'Ratings'}
              onJobsClick={() => navigation.navigate('AllReviews')}
            />

            <ProfileOptionsItem
              icon={require('../../../images/power.png')}
              title={'Logout'}
              onJobsClick={() => handleLogout()}
            />
          </>
        )
      )}

      <DeleteModal
        confirmationModal={confirmationModal}
        setConfirmationModal={setConfirmationModal}
        title={'Photo'}
        onClick={deleteProfile}
      />
      {!isLogin && isLogin != null && (
        <NoLoginComponents
          heading={'Login to Access Your Profile'}
          desc={'Please login to access your profile and apply for jobs.'}
        />
      )}
    </View>
  );
};

export default CandidateProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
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
    resizeMode: 'contain',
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
    marginTop: moderateVerticalScale(30),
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
  ProfileImageIconsViewShimmer: {
    width: '80%',
    height: verticalScale(40),
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: moderateVerticalScale(25),
    backgroundColor: '#F5F5F5',
    borderRadius: moderateScale(50),
    marginBottom: moderateVerticalScale(25),
  },
  ProfileOptionsItemShimmer: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: moderateVerticalScale(20),
    paddingRight: moderateScale(10),
    paddingLeft: moderateScale(10),
  },
  shimmerImg: {
    width: scale(20),
    height: scale(20),
    borderRadius: moderateScale(50),
  },
  shimmerText: {
    marginLeft: moderateScale(20),
    borderRadius: moderateScale(50),
  },
  seperator: {
    width: '90%',
    height: verticalScale(1),
    alignSelf: 'center',
    backgroundColor: '#F5F5F5',
    marginTop: moderateVerticalScale(10),
  },
});
