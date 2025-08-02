import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import CustomHeader from '../../../components/CustomHeader';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import {FlatList} from 'react-native-gesture-handler';
import {BG_COLOR, BLACK} from '../../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const AllReviews = () => {
  const navigation = useNavigation();
  const [reviews, setReviews] = useState('');
  const [loading, setLoading] = useState(false);

  const [id, setId] = useState('');
  const isFocused = useIsFocused();

  useEffect(() => {
    getAllReviews();
  }, [isFocused]);

  const getAllReviews = async () => {
    try {
      setLoading(true);
      const localUserId = await AsyncStorage.getItem('USERID');

      if (localUserId) {
        setId(localUserId);
      } else {
        setId('');
      }

      const res = await firestore()
        .collection('reviews')
        .orderBy('time', 'desc')
        .get();

      const reviewData = res.docs.map(doc => {
        return {
          id: doc.id,
          ...doc.data(),
        };
      });
      setReviews(reviewData);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  };

  const deleteReview = async id => {
    try {
      await firestore().collection('reviews').doc(id).delete();
      getAllReviews();
    } catch (error) {
      console.log('Failed to delete a review.');
    }
  };

  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title={'Reviews'} onBackPress={() => navigation.goBack()} />

      {loading && (
        <FlatList
          data={[1, 1, 1, 1, 1, 1, 1]}
          renderItem={({item, index}) => {
            return <ShimmerPlaceholder style={styles.shimmer} />;
          }}
        />
      )}

      {!loading && reviews != '' && (
        <FlatList
          data={reviews && reviews}
          renderItem={({item, index}) => {
            return (
              <>
                <View style={styles.reviewItemView}>
                  <View style={styles.reviewTopView}>
                    {item.postedBy.gender && item.postedBy.gender == 'male' ? (
                      <Image
                        style={styles.ProfileImg}
                        source={require('../../../images/man2.png')}
                      />
                    ) : item.postedBy.gender &&
                      item.postedBy.gender == 'female' ? (
                      <Image
                        style={styles.ProfileImg}
                        source={require('../../../images/girl.png')}
                      />
                    ) : (
                      <Image
                        style={styles.ProfileImg}
                        source={require('../../../images/defaultprofile.png')}
                      />
                    )}

                    <View style={{marginLeft: moderateScale(10)}}>
                      <Text style={styles.nameText}>{item.postedBy.name}</Text>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                        <Text style={styles.ratingText}>{item.ratings}/5</Text>
                        <Image
                          style={styles.star}
                          source={require('../../../images/star.png')}
                        />
                      </View>
                    </View>
                  </View>

                  {id && id === item.postedBy.userId && (
                    <TouchableOpacity
                      style={styles.delete}
                      onPress={() => deleteReview(item.id)}>
                      <Image
                        style={styles.deleteImg}
                        source={require('../../../images/delete.png')}
                      />
                    </TouchableOpacity>
                  )}

                  <Text style={styles.reviewText}>{item.review}</Text>
                </View>

                <View
                  style={{
                    marginBottom:
                      reviews.length - 1 == index
                        ? moderateVerticalScale(50)
                        : moderateScale(5),
                  }}></View>
              </>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
};

export default AllReviews;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  reviewItemView: {
    width: '90%',
    alignSelf: 'center',
    backgroundColor: '#F5F5F5',
    marginTop: moderateVerticalScale(10),
    borderRadius: moderateScale(10),
    padding: moderateScale(10),
    paddingBottom: moderateScale(15),
  },
  reviewTopView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ProfileImg: {
    width: scale(40),
    height: scale(40),
  },
  nameText: {
    color: BLACK,
    fontSize: moderateScale(14),
  },
  ratingText: {
    color: BLACK,
    fontSize: moderateScale(12),
    fontWeight: '500',
  },
  star: {
    width: scale(14),
    height: scale(14),
    marginLeft: moderateScale(5),
  },
  reviewText: {
    color: BLACK,
    marginTop: moderateVerticalScale(5),
    opacity: 0.7,
  },
  delete: {
    position: 'absolute',
    top: moderateVerticalScale(15),
    right: moderateScale(20),
  },
  deleteImg: {
    width: scale(22),
    height: scale(22),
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
