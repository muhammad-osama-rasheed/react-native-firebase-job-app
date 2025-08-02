import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, BLACK, WHITE} from '../../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {ScrollView} from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PopularJobs from '../PopularJobs';
import firestore from '@react-native-firebase/firestore';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';

const Home = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [profileImg, setProfileImg] = useState(null);
  const [jobs, setJobs] = useState('');
  const [save, setSave] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  useEffect(() => {
    userLocalData();
    AppliedJobsData();
    SavedJobsData();
  }, [isFocused]);

  const SavedJobsData = async () => {
    try {
      const id = await AsyncStorage.getItem('USERID');

      const response = await firestore()
        .collection('saved_jobs')
        .where('userId', '==', id)
        .get();

      const data = response.docs.map(item => {
        return {
          id: item.id,
          ...item.data(),
        };
      });

      await AsyncStorage.setItem('SAVED_JOBS', data.length + '');

      const SavedJobs = await AsyncStorage.getItem('SAVED_JOBS');

      if (SavedJobs) {
        setSave(SavedJobs);
      } else {
        setSave('');
      }
    } catch (error) {
      console.error('Error: ', error.message);
    }
  };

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

      setLoading(false);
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

  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.waveView}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text style={styles.welcomeText}>
              Hello, {name ? name : 'User'}
            </Text>

            <Image
              style={styles.wave}
              source={require('../../../images/wave.png')}
            />
          </View>

          {gender && gender == 'male' ? (
            <TouchableOpacity
              style={styles.profileView}
              onPress={() => navigation.navigate('CandidateProfile')}>
              <Image
                style={styles.profile}
                source={
                  profileImg && profileImg != null
                    ? {uri: profileImg}
                    : require('../../../images/man2.png')
                }
              />
            </TouchableOpacity>
          ) : gender && gender == 'female' ? (
            <TouchableOpacity
              style={styles.profileView}
              onPress={() => navigation.navigate('CandidateProfile')}>
              <Image
                style={styles.profile}
                source={
                  profileImg && profileImg != null
                    ? {uri: profileImg}
                    : require('../../../images/girl.png')
                }
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.profileView}
              onPress={() => navigation.navigate('CandidateProfile')}>
              <Image
                style={styles.profile}
                source={require('../../../images/defaultprofile.png')}
              />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          activeOpacity={1}
          style={styles.searchBoxView}
          onPress={() => navigation.navigate('SearchJob')}>
          <Image
            style={styles.serachImage}
            source={require('../../../images/search.png')}
          />
          <Text style={styles.searchBoxText}>Search Job here...</Text>
        </TouchableOpacity>

        {!isLogin ? (
          <>
            <Text style={styles.heading}>
              You are just one step away from getting a good job.
            </Text>
            <View style={styles.notesView}>
              <Image
                style={styles.bulletImage}
                source={require('../../../images/bullet.png')}
              />
              <Text style={styles.notesText}>
                Login or Signup to unlock great job opportunities.
              </Text>
            </View>
            <View style={styles.notesView}>
              <Image
                style={styles.bulletImage}
                source={require('../../../images/bullet.png')}
              />
              <Text style={styles.notesText}>
                Connect directly with recruiters for personalized opportunities.
              </Text>
            </View>
            <View style={styles.btnView}>
              <TouchableOpacity
                style={styles.loginBtn}
                onPress={() => navigation.navigate('JobSeekerLogin')}>
                <Text style={styles.loginText}>Login</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.signupBtn}
                onPress={() => navigation.navigate('JobSeekerSignup')}>
                <Text style={styles.signupText}>Signup</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.jobSearchView}>
              <Image
                style={styles.jobSearchImage}
                source={require('../../../images/jobsearch.png')}
              />
              <TextInput
                placeholder="Enter Job Title"
                placeholderTextColor={'black'}
                style={styles.input}
              />
              <TextInput
                placeholder="Enter Job Title"
                placeholderTextColor={'black'}
                style={styles.input}
              />
              <TouchableOpacity style={styles.searchBtn}>
                <Text style={styles.searchBtnText}>Search Job</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            <Text style={styles.heading}>
              Useful Tips to Land Your Next Job.
            </Text>
            <View style={styles.notesView}>
              <Image
                style={styles.bullet}
                source={require('../../../images/bullet.png')}
              />
              <Text style={styles.notesText}>
                Keep Your Resume Updated to reflect your latest skills and
                experiences.
              </Text>
            </View>
            <View style={styles.notesView}>
              <Image
                style={styles.bullet}
                source={require('../../../images/bullet.png')}
              />
              <Text style={styles.notesText}>
                Update your profile with current info and a photo to attract
                recruiters.
              </Text>
            </View>
            <View style={styles.notesView}>
              <Image
                style={styles.bullet}
                source={require('../../../images/bullet.png')}
              />
              <Text style={styles.notesText}>
                Build connections in your industry to increase your job
                opportunities.
              </Text>
            </View>
            <View style={styles.notesView}>
              <Image
                style={styles.bullet}
                source={require('../../../images/bullet.png')}
              />
              <Text style={styles.notesText}>
                Research the company and practice common interview questions.
              </Text>
            </View>

            <View style={styles.subHeadingView}>
              <Text style={styles.subHeading}>Your Job Connect Stats</Text>
              <View style={styles.outline}></View>

              <View style={styles.statsView}>
                <TouchableOpacity
                  style={styles.stats1View}
                  onPress={() => navigation.navigate('Applies')}>
                  <Text style={styles.statsText}>Jobs Applied</Text>
                  <View style={styles.statNumView}>
                    <Text style={styles.statsNumText}>{jobs}</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.stats1View}
                  onPress={() =>
                    navigation.navigate('CustomSavedJobsComponent')
                  }>
                  <Text style={styles.statsText}>Saved Jobs</Text>
                  <View style={styles.statNumView}>
                    <Text style={styles.statsNumText}>{save}</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <PopularJobs />

            <View style={{marginBottom: moderateVerticalScale(20)}}></View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  waveView: {
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
    marginBottom: moderateVerticalScale(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  // profileView: {
  //   position: 'absolute',
  //   right: moderateScale(5),
  // },
  profile: {
    width: scale(25),
    height: scale(25),
    borderRadius: moderateScale(50),
    resizeMode: 'contain',
  },
  welcomeText: {
    color: BLACK,
    fontSize: moderateScale(16),
    marginRight: moderateScale(5),
    fontWeight: '600',
  },
  wave: {
    width: scale(20),
    height: scale(20),
  },
  searchBoxView: {
    width: '90%',
    height: verticalScale(45),
    alignSelf: 'center',
    backgroundColor: BG_COLOR,
    borderWidth: 0.5,
    borderRadius: moderateScale(30),
    marginTop: moderateVerticalScale(20),
    borderColor: '#9e9e9e',
    alignItems: 'center',
    flexDirection: 'row',
    paddingLeft: moderateScale(15),
    paddingRight: moderateScale(15),
  },
  serachImage: {
    width: scale(18),
    height: scale(18),
    tintColor: 'grey',
  },
  searchBoxText: {
    marginLeft: moderateScale(10),
    fontSize: moderateScale(14),
    color: 'grey',
  },
  heading: {
    width: '90%',
    alignSelf: 'center',
    fontSize: moderateScale(22),
    color: BLACK,
    opacity: 0.8,
    marginTop: moderateVerticalScale(30),
    fontWeight: '700',
  },
  notesView: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: moderateScale(12),
    marginTop: moderateVerticalScale(10),
  },
  bulletImage: {
    width: scale(18),
    height: scale(18),
  },
  bullet: {
    width: scale(14),
    height: scale(14),
  },
  notesText: {
    color: BLACK,
    marginLeft: moderateScale(10),
  },
  btnView: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: moderateVerticalScale(20),
  },
  loginBtn: {
    width: '45%',
    height: verticalScale(35),
    borderWidth: 1,
    borderColor: BLACK,
    borderRadius: moderateScale(50),
    justifyContent: 'center',
    alignItems: 'center',
  },
  signupBtn: {
    width: '45%',
    height: verticalScale(35),
    backgroundColor: BLACK,
    borderRadius: moderateScale(50),
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    color: BLACK,
    fontSize: moderateScale(14),
    fontWeight: '500',
  },
  signupText: {
    color: WHITE,
    fontSize: moderateScale(14),
    fontWeight: '500',
  },
  jobSearchView: {
    width: '90%',
    paddingBottom: moderateVerticalScale(20),
    alignSelf: 'center',
    backgroundColor: '#F5F5F5',
    marginTop: moderateVerticalScale(30),
    borderRadius: moderateScale(10),
    marginBottom: moderateVerticalScale(20),
  },
  jobSearchImage: {
    width: scale(50),
    height: scale(50),
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
    marginBottom: moderateVerticalScale(5),
  },
  input: {
    width: '90%',
    height: verticalScale(35),
    alignSelf: 'center',
    borderRadius: moderateScale(15),
    borderWidth: 1,
    paddingLeft: moderateScale(15),
    paddingRight: moderateScale(15),
    borderColor: '#9e9e9e',
    marginTop: moderateVerticalScale(10),
    color: 'black',
  },
  searchBtn: {
    width: '90%',
    height: verticalScale(35),
    alignSelf: 'center',
    borderRadius: moderateScale(15),
    backgroundColor: BLACK,
    marginTop: moderateVerticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBtnText: {
    color: WHITE,
    fontSize: moderateScale(14),
    fontWeight: '500',
  },
  subHeadingView: {
    width: '90%',
    alignSelf: 'center',
  },

  subHeading: {
    color: BLACK,
    fontSize: moderateScale(16),
    marginTop: moderateScale(30),
    fontWeight: '700',
  },
  outline: {
    width: '40%',
    height: verticalScale(2),
    backgroundColor: '#E0E0E0',
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(1),
  },
  statsView: {
    width: '90%',
    padding: moderateScale(20),
    backgroundColor: '#F5F5F5',
    alignSelf: 'center',
    marginTop: moderateScale(20),
    borderRadius: moderateScale(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  stats1View: {
    width: scale(100),
    height: scale(80),
    backgroundColor: BG_COLOR,
    borderRadius: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsText: {
    fontSize: moderateScale(13),
    color: BLACK,
    fontWeight: '700',
    marginBottom: moderateVerticalScale(10),
  },
  statNumView: {
    width: scale(40),
    height: scale(20),
    backgroundColor: '#F5F5F5',
    borderRadius: moderateScale(50),
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsNumText: {
    fontSize: moderateScale(12),
    color: BLACK,
    fontWeight: '600',
  },
});
