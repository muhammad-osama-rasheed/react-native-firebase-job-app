import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import NoLoginComponents from '../../../components/NoLoginComponents';
import {BG_COLOR, BLACK, WHITE} from '../../../utils/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import {FlatList} from 'react-native-gesture-handler';
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from 'react-native-size-matters';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const Applies = () => {
  const [isLogin, setIsLogin] = useState(null);
  const [apply, setApply] = useState('');
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState(false);
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  useEffect(() => {
    userLocalData();
    AppliedJobsData();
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

  const AppliedJobsData = async () => {
    try {
      setLoading(true);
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

      const updatedData = data.map(item => ({
        ...item,
        jobDetails: {
          ...item.jobDetails,
          jobTitle: capitalizeWords(item.jobDetails.jobTitle),
        },
        candidateDetails: {
          ...item.candidateDetails,
          name: capitalizeWords(item.candidateDetails.name),
        },
      }));

      setApply(updatedData);
      setIsFirstLoad(false);

      // console.log(updatedData);

      await AsyncStorage.setItem('APPLIED_JOBS', updatedData.length + '');
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error('Error: ', error.message);
    }
  };

  const capitalizeWords = text => {
    const words = text.split(' ');
    const capitalized = words.map(
      word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
    );
    return capitalized.join(' ');
  };

  const formatTimestamp = time => {
    const date = time.toDate();
    return `Date: ${date.toLocaleDateString()}, Time ${date.toLocaleTimeString()}`;
  };

  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

  return (
    <View style={styles.container}>
      {!isLogin && isLogin != null && apply.length < 1 ? (
        <NoLoginComponents
          heading={'Your Application Dashboard Awaits'}
          desc={
            'Sign in to view and manage your job applications. Track the status of your submissions and explore new job opportunities.'
          }
        />
      ) : isLogin && loading && isFirstLoad ? (
        <FlatList
          data={[1, 1, 1, 1, 1, 1]}
          renderItem={() => {
            return (
              <View style={styles.shimmerView}>
                <ShimmerPlaceholder style={[styles.shimmer, {width: '90%'}]} />

                <ShimmerPlaceholder
                  style={[
                    styles.shimmer,
                    {width: '70%', marginTop: moderateVerticalScale(10)},
                  ]}
                />
                <ShimmerPlaceholder
                  style={[
                    styles.shimmer,
                    {width: '60%', marginTop: moderateVerticalScale(5)},
                  ]}
                />
                <ShimmerPlaceholder
                  style={[
                    styles.shimmer,
                    {width: '80%', marginTop: moderateVerticalScale(5)},
                  ]}
                />
              </View>
            );
          }}
        />
      ) : isLogin && apply && apply.length > 0 ? (
        <FlatList
          data={apply}
          renderItem={({item, index}) => {
            return (
              <View key={index} style={styles.appliedJobsView}>
                <Text style={styles.title}>{item.jobDetails.jobTitle}</Text>
                <Text style={styles.subTitle}>
                  Category: {item.jobDetails.category}
                </Text>
                <Text style={styles.subTitle}>
                  Company: {item.jobDetails.company}
                </Text>
                <Text style={styles.subTitle}>
                  Applied at: {formatTimestamp(item.time)}
                </Text>
              </View>
            );
          }}
        />
      ) : (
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
                width: '90%',
                fontSize: moderateScale(20),
                fontWeight: '600',
                color: 'black',
                textAlign: 'center',
              }}>
              You have not applied for any jobs yet.
            </Text>
          </View>
        )
      )}
    </View>
  );
};

export default Applies;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  appliedJobsView: {
    width: '90%',
    padding: moderateScale(15),
    alignSelf: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(10),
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
  shimmerView: {
    width: '90%',
    padding: moderateScale(15),
    alignSelf: 'center',
    // backgroundColor: '#FAFAFA',
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(10),
  },
  shimmer: {
    borderRadius: moderateScale(10),
    height: verticalScale(15),
  },
});
