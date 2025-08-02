import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, BLACK, WHITE} from '../../utils/Colors';
import {useIsFocused, useNavigation, useRoute} from '@react-navigation/native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import AsyncStorage from '@react-native-async-storage/async-storage';
import firestore from '@react-native-firebase/firestore';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import {opacity} from 'react-native-reanimated/lib/typescript/Colors';

const JobDetailsPage = () => {
  const [isJobSaved, setIsJobSaved] = useState(false);
  const [saveJobId, setSaveJobId] = useState('');
  const [loading, setLoading] = useState(false);
  const [applied, setApplied] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const navigation = useNavigation();
  const route = useRoute();
  const isFocused = useIsFocused();

  const ShimmerPlaceHolder = createShimmerPlaceholder(LinearGradient);

  useEffect(() => {
    getSavedJobs();
    userLocalData();
    checkAppliedJob();
  }, [isFocused]);

  const userLocalData = async () => {
    const id = await AsyncStorage.getItem('USERID');
    const type = await AsyncStorage.getItem('USERTYPE');

    if (id != null && type != null) {
      if (type == 'user') {
        setIsLogin(true);
      }
    } else {
      setIsLogin(false);
    }
  };

  const capitalizeFirstLetter = string => {
    const words = string.split(' ');

    const capitalizedWords = words.map(
      word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
    );

    return capitalizedWords.join(' ');
  };

  const saveJobs = async () => {
    const id = await AsyncStorage.getItem('USERID');
    firestore()
      .collection('saved_jobs')
      .add({
        userId: id,
        ...route.params.data,
      })
      .then(() => {
        console.log('Job saved Successfully.');
        getSavedJobs();
      })
      .catch(error => {
        console.log('Error: ', error.message);
      });
  };

  const getSavedJobs = async () => {
    const id = await AsyncStorage.getItem('USERID');

    firestore()
      .collection('saved_jobs')
      .where('userId', '==', id)
      .get()
      .then(data => {
        const job = data.docs.find(
          item => item.data().id === route.params.data.id,
        );

        if (job) {
          setIsJobSaved(true);
          setSaveJobId(job.id);
        } else {
          setIsJobSaved(false);
          setSaveJobId('');
        }
      })
      .catch(error => {
        console.error('Error: ', error.message);
      });
  };

  const removeSavedJob = async () => {
    firestore()
      .collection('saved_jobs')
      .doc(saveJobId)
      .delete()
      .then(() => {
        getSavedJobs();
      });
  };

  const checkAppliedJob = async () => {
    try {
      setLoading(true);
      const id = await AsyncStorage.getItem('USERID');

      const res = await firestore()
        .collection('appliedJobs')
        .where('candidateDetails.userId', '==', id)
        .where('jobDetails.id', '==', route.params.data.id)
        .get();

      if (!res.empty) {
        setApplied(true);
      } else {
        setApplied(false);
      }
      setLoading(false);
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <TouchableOpacity
          style={styles.headerView}
          onPress={() => navigation.goBack()}>
          <Image
            style={styles.crossImage}
            source={require('../../images/cross.png')}
          />
        </TouchableOpacity>

        {loading ? (
          <View style={styles.shimmerView}>
            <ShimmerPlaceHolder style={[styles.shimmer, {width: '90%'}]} />

            <ShimmerPlaceHolder
              style={[
                styles.shimmer,
                {width: '60%', marginTop: moderateScale(20)},
              ]}
            />
            <ShimmerPlaceHolder style={[styles.shimmer, {width: '60%'}]} />

            <ShimmerPlaceHolder
              style={[
                styles.shimmer,
                {width: '40%', marginTop: moderateScale(40)},
              ]}
            />
            <ShimmerPlaceHolder style={[styles.shimmer, {width: '90%'}]} />

            <ShimmerPlaceHolder
              style={[
                styles.shimmer,
                {width: '40%', marginTop: moderateScale(20)},
              ]}
            />
            <ShimmerPlaceHolder style={[styles.shimmer, {width: '90%'}]} />

            <ShimmerPlaceHolder
              style={[
                styles.shimmer,
                {width: '40%', marginTop: moderateScale(20)},
              ]}
            />
            <ShimmerPlaceHolder style={[styles.shimmer, {width: '90%'}]} />

            <ShimmerPlaceHolder
              style={[
                styles.shimmer,
                {width: '40%', marginTop: moderateScale(20)},
              ]}
            />
            <ShimmerPlaceHolder style={[styles.shimmer, {width: '90%'}]} />

            <ShimmerPlaceHolder
              style={[
                styles.shimmer,
                {width: '40%', marginTop: moderateScale(20)},
              ]}
            />
            <ShimmerPlaceHolder style={[styles.shimmer, {width: '90%'}]} />

            <ShimmerPlaceHolder
              style={[
                styles.shimmer,
                {width: '40%', marginTop: moderateScale(20)},
              ]}
            />
            <ShimmerPlaceHolder style={[styles.shimmer, {width: '90%'}]} />
          </View>
        ) : (
          <>
            <Text style={styles.titleText}>
              {capitalizeFirstLetter(route.params.data.jobTitle)}
            </Text>

            <View style={styles.seperator}></View>

            <View style={styles.topView}>
              <Text style={styles.name}>
                <Text style={{fontWeight: '600'}}>Company Name:</Text>{' '}
                {route.params.data.company}
              </Text>
              <Text style={styles.name}>
                <Text style={{fontWeight: '600'}}>Job Posted by:</Text>{' '}
                {route.params.data.postedBy.name}
              </Text>
            </View>

            <View style={styles.MaindetailsView}>
              <View style={styles.detailsView}>
                <Text style={styles.detailsHeading}>Job Description</Text>
                <Text style={styles.detailsText}>
                  {route.params.data.jobDesc}
                </Text>
              </View>

              <View style={styles.detailsView}>
                <Text style={styles.detailsHeading}>Experience</Text>
                <Text style={styles.detailsText}>
                  {route.params.data.experience} Years
                </Text>
              </View>

              <View style={styles.detailsView}>
                <Text style={styles.detailsHeading}>Job Category</Text>
                <Text style={styles.detailsText}>
                  {route.params.data.category}
                </Text>
              </View>

              <View style={styles.detailsView}>
                <Text style={styles.detailsHeading}>Skill Required</Text>
                <Text style={styles.detailsText}>
                  {route.params.data.skill}
                </Text>
              </View>

              <View style={styles.detailsView}>
                <Text style={styles.detailsHeading}>Job Category</Text>
                <Text style={styles.detailsText}>
                  {route.params.data.category}
                </Text>
              </View>

              <View style={styles.detailsView}>
                <Text style={styles.detailsHeading}>Job Salary</Text>
                <Text style={styles.detailsText}>
                  {route.params.data.salary} PKR
                </Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>

      <View style={styles.btnView}>
        <TouchableOpacity
          disabled={!isLogin ? true : false}
          style={styles.saveBtn}
          onPress={() => {
            if (isJobSaved) {
              removeSavedJob();
            } else {
              saveJobs();
            }
          }}>
          {isJobSaved ? (
            <Image
              style={styles.saveImage}
              source={require('../../images/darksave.png')}
            />
          ) : (
            <Image
              style={styles.saveImage}
              source={require('../../images/lightsave.png')}
            />
          )}
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            if (isLogin) {
              !applied &&
                navigation.navigate('AppliedJob', {
                  data: route.params.data,
                });
            } else {
              navigation.navigate('JobSeekerLogin');
            }
          }}
          style={[
            styles.applyBtn,
            applied && styles.applyBtnDisabled,
            {opacity: applied ? 0.8 : 1},
          ]}
          disabled={applied}>
          {applied ? (
            <Text style={styles.applyText}>Applied</Text>
          ) : (
            <Text style={styles.applyText}>
              {!isLogin ? 'Login To Apply ' : 'Apply To Job'}
            </Text>
          )}
        </TouchableOpacity>
      </View>

      {loading && (
        <View style={styles.btnShimmerView}>
          <ShimmerPlaceHolder style={styles.btnShimmer1} />
          <ShimmerPlaceHolder style={styles.btnShimmer2} />
        </View>
      )}
    </View>
  );
};

export default JobDetailsPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  headerView: {
    padding: moderateScale(10),
    marginTop: moderateVerticalScale(10),
  },

  crossImage: {
    width: scale(28),
    height: scale(28),
  },

  titleText: {
    width: '90%',
    alignSelf: 'center',
    color: BLACK,
    fontSize: moderateScale(18),
    fontWeight: '600',
    paddingLeft: moderateScale(10),
    paddingRight: moderateScale(10),
    marginTop: moderateVerticalScale(10),
  },
  topView: {
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateScale(20),
    paddingLeft: moderateScale(10),
    paddingRight: moderateScale(10),
    marginBottom: moderateVerticalScale(10),
  },
  name: {
    color: BLACK,
    marginTop: moderateVerticalScale(2),
    fontSize: moderateScale(12),
    opacity: 0.7,
    fontWeight: '500',
  },
  detailsView: {
    marginTop: moderateScale(10),
  },

  detailsHeading: {
    fontSize: moderateScale(15),
    color: BLACK,
    fontWeight: '500',
  },
  detailsText: {
    fontSize: moderateScale(12),
    color: 'black',
    fontWeight: '500',
    marginTop: moderateVerticalScale(2),
    opacity: 0.7,
  },
  seperator: {
    width: '90%',
    alignSelf: 'center',
    height: verticalScale(0.5),
    backgroundColor: '#9e9e9e',
    marginTop: moderateVerticalScale(20),
    opacity: 0.5,
  },
  MaindetailsView: {
    width: '90%',
    alignSelf: 'center',
    paddingBottom: moderateVerticalScale(20),
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(10),
    paddingLeft: moderateScale(10),
    paddingRight: moderateScale(10),
  },
  btnView: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    bottom: moderateScale(15),
    justifyContent: 'space-between',
  },
  saveBtn: {
    width: '25%',
    height: verticalScale(40),
    borderWidth: 0.8,
    borderColor: BLACK,
    borderRadius: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyBtn: {
    width: '72%',
    height: verticalScale(40),
    backgroundColor: BLACK,
    borderRadius: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveImage: {
    width: scale(18),
    height: scale(18),
  },
  applyText: {
    color: WHITE,
    fontSize: moderateScale(15),
    fontWeight: '500',
  },
  shimmerView: {
    width: '90%',
    alignSelf: 'center',
    // marginTop: moderateVerticalScale(10),
    padding: moderateScale(10),
  },
  shimmer: {
    height: verticalScale(15),
    borderRadius: moderateScale(10),
    marginTop: moderateScale(10),
  },
  btnShimmerView: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    bottom: moderateScale(15),
    justifyContent: 'space-between',
  },
  btnShimmer1: {
    width: '25%',
    height: verticalScale(40),
    borderRadius: moderateScale(10),
  },
  btnShimmer2: {
    width: '72%',
    height: verticalScale(40),
    borderRadius: moderateScale(10),
  },
  applyBtnDisabled: {
    backgroundColor: '#6c757d',
  },
});

// if (data.docs.length > 0) {
//   data.docs.forEach(item => {
//     if (item.data().id == route.params.data.id) {
//       setIsJobSaved(true);
//       setSaveJobId(item.id);
//     } else {
//       setIsJobSaved(false);
//       setSaveJobId('');
//     }
//   });
// } else {
//   setIsJobSaved(false);
//   setSaveJobId('');
// }
