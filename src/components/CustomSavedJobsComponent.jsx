import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, BLACK} from '../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import firestore from '@react-native-firebase/firestore';
import {FlatList} from 'react-native-gesture-handler';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NoLoginComponents from './NoLoginComponents';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const CustomSavedJobsComponent = () => {
  const [jobs, setJobs] = useState('');
  const [isLogin, setIsLogin] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showShimmer, setShowShimmer] = useState(true);

  const navigation = useNavigation();
  const isFocused = useIsFocused();

  useEffect(() => {
    userLocalData();
    getSavedJob();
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

  const getSavedJob = async text => {
    setLoading(true);
    const id = await AsyncStorage.getItem('USERID');

    firestore()
      .collection('saved_jobs')
      .where('userId', '==', id)
      .get()
      .then(data => {
        let temp = [];
        data.docs.forEach(item => {
          temp.push({savedJobId: item.id, ...item.data()});
        });
        setJobs(temp);
        setLoading(false);
        setShowShimmer(false);
      })
      .catch(error => {
        console.log(error);
        setLoading(false);
      });
  };

  const capitalizeFirstLetter = item => {
    const words = item.split(' ');

    const capitalizedWords = words.map(word => {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    });

    return capitalizedWords.join(' ');
  };

  const removeSavedJob = async id => {
    if (jobs) {
      firestore()
        .collection('saved_jobs')
        .doc(id)
        .delete()
        .then(() => {
          getSavedJob();
        })
        .catch(error => {
          console.error('Error: '.error.message);
        });
    }
  };

  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{
          marginTop: moderateVerticalScale(20),
          marginLeft: moderateScale(20),
        }}>
        <Image
          style={styles.crossImage}
          source={require('../images/cross.png')}
        />
      </TouchableOpacity>

      {loading && showShimmer && (
        <FlatList
          data={[1, 1, 1, 1, 1, 1, 1]}
          renderItem={() => {
            return <ShimmerPlaceholder style={styles.shimmer} />;
          }}
        />
      )}

      {isLogin && jobs.length > 0 ? (
        <FlatList
          data={jobs}
          renderItem={({item, index}) => {
            return (
              <TouchableOpacity
                style={styles.searchJobView}
                onPress={() =>
                  navigation.navigate('JobDetailsPage', {
                    data: item,
                  })
                }>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text style={styles.title}>
                    {capitalizeFirstLetter(item.jobTitle)}
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      removeSavedJob(item.savedJobId);
                    }}>
                    <Image
                      style={styles.saveImage}
                      source={require('../images/darksave.png')}
                    />
                  </TouchableOpacity>
                </View>
                <Text style={styles.subTitle}>
                  {'Job Category: ' + item.category}
                </Text>
                <Text style={styles.subTitle}>
                  {'Posted By: ' + item.postedBy.name}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      ) : (
        !loading &&
        isLogin && (
          <View
            style={{
              width: '100%',
              height: '100%',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text
              style={{
                fontSize: moderateScale(20),
                fontWeight: '600',
                color: 'black',
              }}>
              You didn't save any Job.
            </Text>
          </View>
        )
      )}

      {!isLogin && jobs.length < 1 && isLogin != null ? (
        <NoLoginComponents
          heading={'Your Saved Jobs Are Just a Click Away'}
          desc={
            'Sign in to view and manage your saved jobs. Keep track of positions you’re interested in and easily apply when you’re ready.'
          }
        />
      ) : null}
    </View>
  );
};

export default CustomSavedJobsComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },

  crossImage: {
    width: scale(28),
    height: scale(28),
  },
  input: {
    width: '80%',
    marginLeft: moderateScale(10),
    fontSize: moderateScale(16),
    color: BLACK,
  },
  searchJobView: {
    width: '90%',
    backgroundColor: '#F5F5F5',
    alignSelf: 'center',
    marginTop: moderateScale(10),
    padding: moderateScale(15),
    borderRadius: moderateScale(10),
  },
  title: {
    width: '90%',
    fontSize: moderateScale(16),
    color: BLACK,
    fontWeight: '600',
    opacity: 0.8,
  },
  subTitle: {
    fontSize: moderateScale(10),
    fontWeight: '500',
    color: '#2e2e2e',
    marginTop: moderateVerticalScale(5),
    opacity: 0.8,
    paddingLeft: moderateScale(2),
  },
  saveImage: {
    width: scale(16),
    height: scale(16),
  },
  shimmer: {
    width: '90%',
    alignSelf: 'center',
    backgroundColor: '#F5F5F5',
    marginTop: moderateVerticalScale(10),
    borderRadius: moderateScale(10),
    height: verticalScale(90),
  },
});
