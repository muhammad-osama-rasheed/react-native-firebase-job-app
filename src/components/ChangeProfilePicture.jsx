import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import {BG_COLOR, BLACK, WHITE} from '../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import {useNavigation, useRoute} from '@react-navigation/native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import storage from '@react-native-firebase/storage';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import Loader from './Loader';

const ChangeProfilePicture = () => {
  const [profileImage, setProfileImage] = useState(null);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const route = useRoute();

  const openCamera = async () => {
    try {
      const res = await launchCamera({mediaType: 'photo'});
      if (!res.didCancel && res.assets && res.assets.length > 0) {
        setProfileImage(res);
      }
    } catch (error) {
      console.log('Error opening camera:', error);
    }
  };

  const openGallery = async () => {
    try {
      const res = await launchImageLibrary({mediaType: 'photo'});
      if (!res.didCancel && res.assets && res.assets.length > 0) {
        setProfileImage(res);
      }
    } catch (error) {
      console.log('Error opening gallery:', error);
    }
  };

  const uploadProfile = async () => {
    try {
      setLoading(true);
      const id = await AsyncStorage.getItem('EMPLOYERID');

      const reference = storage().ref(profileImage.assets[0].fileName);
      const pathToFile = profileImage.assets[0].uri;

      await reference.putFile(pathToFile);

      const url = await storage()
        .ref(profileImage.assets[0].fileName)
        .getDownloadURL();

      await firestore().collection('employers').doc(id).update({
        profileImage: url,
      });

      await AsyncStorage.setItem('PROFILE_IMAGE', url);

      setLoading(false);

      Toast.show({
        type: 'success',
        text1: 'Success!',
        text2: 'Profile Image Uploaded',
      });
      navigation.goBack();
    } catch (error) {
      setLoading(false);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to Upload an Image. Please Try again.',
      });
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.crossImageView}
        onPress={() => navigation.goBack()}>
        <Image
          style={styles.crossImage}
          source={require('../images/cross.png')}
        />
      </TouchableOpacity>

      {route.params.gender && route.params.gender == 'male' ? (
        <Image
          source={
            route.params.img != null && profileImage == null
              ? {uri: route.params.img}
              : profileImage && profileImage != null
              ? {uri: profileImage.assets[0].uri}
              : require('../images/man1.png')
          }
          style={styles.profileImage}
        />
      ) : route.params.gender && route.params.gender == 'female' ? (
        <Image
          source={
            route.params.img != null && profileImage == null
              ? {uri: route.params.img}
              : profileImage && profileImage != null
              ? {uri: profileImage.assets[0].uri}
              : require('../images/women.png')
          }
          style={styles.profileImage}
        />
      ) : (
        <Image
          source={require('../images/women.png')}
          style={styles.profileImage}
        />
      )}

      <TouchableOpacity style={styles.Btn} onPress={() => openCamera()}>
        <Text style={styles.BtnText}>Take a Photo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.Btn}
        onPress={() =>
          setTimeout(() => {
            openGallery();
          }, 200)
        }>
        <Text style={styles.BtnText}>Open Gallery</Text>
      </TouchableOpacity>

      {profileImage != null ? (
        <TouchableOpacity
          onPress={() => uploadProfile()}
          style={styles.uploadBtn}>
          <Text style={styles.photoBtnText}>Upload Photo</Text>
        </TouchableOpacity>
      ) : route.params.img != null ? (
        <TouchableOpacity
          onPress={() => openGallery()}
          style={styles.uploadBtn}>
          <Text style={styles.photoBtnText}>Change Photo</Text>
        </TouchableOpacity>
      ) : (
        ''
      )}

      <Loader visible={loading} />
    </View>
  );
};

export default ChangeProfilePicture;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  crossImageView: {
    width: '100%',
    padding: moderateScale(20),
  },
  crossImage: {
    width: scale(35),
    height: scale(35),
  },
  profileImage: {
    width: scale(150),
    height: scale(150),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: moderateVerticalScale(10),
    marginBottom: moderateVerticalScale(20),
    borderRadius: moderateScale(150),
  },

  Btn: {
    width: '60%',
    alignSelf: 'center',
    padding: moderateScale(10),
    borderWidth: 1,
    borderColor: BLACK,
    backgroundColor: BG_COLOR,
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadBtn: {
    width: '60%',
    alignSelf: 'center',
    padding: moderateScale(10),
    backgroundColor: BLACK,
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  BtnText: {
    color: BLACK,
    fontSize: moderateScale(15),
    fontWeight: '500',
  },
  photoBtnText: {
    color: WHITE,
    fontSize: moderateScale(15),
    fontWeight: '500',
  },
});
