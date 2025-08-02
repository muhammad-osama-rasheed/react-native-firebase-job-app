import {
  Alert,
  Keyboard,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, BLACK, WHITE} from '../../../utils/Colors';
import CustomHeader from '../../../components/CustomHeader';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from 'react-native-size-matters';
import {Rating} from 'react-native-ratings';
import CustomInput from '../../../components/CustomInput';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import {ScrollView} from 'react-native-gesture-handler';

const AddReview = () => {
  const [ratings, setRatings] = useState('');
  const [badRatings, setBadRatings] = useState('');
  const [review, setReview] = useState('');
  const [badReview, setBadReview] = useState('');
  const [isLogin, setIsLogin] = useState(false);
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  useEffect(() => {
    userLocalData();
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

  const ratingCompleted = rating => {
    // console.log('Rating is: ' + rating);
    setRatings(rating);
  };

  const validation = () => {
    let validReview = true;
    let validRatings = true;

    if (review == '') {
      validReview = false;
      setBadReview('Please enter a review to submit.');
    } else {
      validReview = true;
      setBadReview('');
    }

    if (ratings == '') {
      validRatings = false;
      setBadRatings('Please add some ratings to submit.');
    } else {
      validRatings = true;
      setBadRatings('');
    }

    return validRatings && validReview;
  };

  const handleSubmit = async () => {
    Keyboard.dismiss();
    try {
      const name = await AsyncStorage.getItem('NAME');
      const userGender = await AsyncStorage.getItem('GENDER');
      const userId = await AsyncStorage.getItem('USERID');
      const profileImage = await AsyncStorage.getItem('PROFILE_IMAGE');

      const lowerCaseGender = userGender.toLowerCase();

      const words = name.split(' ');
      const capitalizeWords = words.map(word => {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      });

      const userName = capitalizeWords.join(' ');

      await firestore()
        .collection('reviews')
        .add({
          postedBy: {
            name: userName,
            userId,
            gender: lowerCaseGender,
            profileImage: profileImage ? profileImage : null,
          },
          review,
          ratings,
          time: firestore.FieldValue.serverTimestamp(),
        });
      Toast.show({
        type: 'success',
        text1: 'Success!',
        text2: 'Your review has been submitted successfully.',
      });
      setRatings(''), setReview('');
      navigation.goBack();
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Submission Error',
        text2:
          'An error occurred while submitting your review. Please try again later.',
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader
        title={'Add your Review'}
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView keyboardShouldPersistTaps={'always'}>
        <Text style={styles.heading}>Help Us Improve by Leaving a Review!</Text>

        <View style={styles.ratingView}>
          <Rating
            showRating
            onFinishRating={ratingCompleted}
            style={{paddingVertical: 10}}
            startingValue={0}
            ratingCount={5}
            minValue={0}
          />
        </View>
        {badRatings && <Text style={styles.errorMessage}>{badRatings}</Text>}

        <View style={{marginTop: moderateVerticalScale(20)}}>
          <CustomInput
            value={review}
            onChangeText={text => setReview(text)}
            title={'Add Review'}
            placeholder={'Type your Review here...'}
            bad={badReview != '' ? true : false}
          />
        </View>
        {badReview && <Text style={styles.errorMessage}>{badReview}</Text>}

        <TouchableOpacity
          style={styles.reviewSubmitBtn}
          onPress={() => {
            if (isLogin) {
              if (validation()) {
                handleSubmit();
              }
            } else {
              Alert.alert('Please Login or Signup to Submit a Review.');
            }
          }}>
          <Text style={styles.btnText}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddReview;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  heading: {
    width: '90%',
    alignSelf: 'center',
    color: BLACK,
    fontWeight: '500',
    fontSize: moderateScale(16),
    marginTop: moderateVerticalScale(60),
    opacity: 0.7,
    textAlign: 'center',
  },
  ratingView: {
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
  },
  reviewSubmitBtn: {
    width: '60%',
    height: verticalScale(40),
    alignSelf: 'center',
    backgroundColor: BLACK,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: moderateVerticalScale(40),
    borderRadius: moderateScale(10),
  },
  btnText: {
    color: WHITE,
    fontSize: moderateScale(14),
    fontWeight: '500',
  },
  errorMessage: {
    marginLeft: moderateScale(25),
    color: 'red',
  },
});
