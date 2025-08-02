import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Modal from 'react-native-modal';
import {moderateScale, scale} from 'react-native-size-matters';

const ImageModalForUserScreen = ({showModal, setShowModal, item}) => {
  return (
    <Modal
      isVisible={showModal}
      onBackButtonPress={() => setShowModal(false)}
      onBackdropPress={() => setShowModal(false)}
      backdropOpacity={0.7}>
      <View style={styles.imgView}>
        {item &&
        item.employerGender &&
        item.employerGender.toLowerCase() == 'male' ? (
          <Image
            source={
              item.employerProfile && item.employerProfile != null
                ? {uri: item.employerProfile}
                : require('../images/man2.png')
            }
            style={styles.profileImage}
          />
        ) : item &&
          item.employerGender &&
          item.employerGender.toLowerCase() == 'female' ? (
          <Image
            source={
              item.employerProfile && item.employerProfile != null
                ? {uri: item.employerProfile}
                : require('../images/girl.png')
            }
            style={styles.profileImage}
          />
        ) : (
          <Image
            source={require('../images/defaultprofile.png')}
            style={styles.profileImage}
          />
        )}
      </View>
    </Modal>
  );
};

export default ImageModalForUserScreen;

const styles = StyleSheet.create({
  profileImage: {
    width: scale(180),
    height: scale(180),
    borderRadius: moderateScale(100),
    resizeMode: 'contain',
  },
  imgView: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
});
