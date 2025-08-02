import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {BG_COLOR, BLACK} from '../utils/Colors';
import Modal from 'react-native-modal';
import {ScrollView} from 'react-native-gesture-handler';

const CoverLetter = ({cover, setcoverModal, coverModal}) => {
  const navigation = useNavigation();

  return (
    <Modal
      style={{margin: 0}}
      isVisible={coverModal}
      onBackButtonPress={() => setcoverModal(false)}
      onBackdropPress={() => setcoverModal(false)}
      backdropOpacity={0.2}>
      <View style={styles.modalView}>
        <View style={styles.headerView}>
          <Text style={styles.heading}>Cover Letter</Text>
          <TouchableOpacity onPress={() => setcoverModal(false)}>
            <Image
              style={styles.crossImg}
              source={require('../images/cross.png')}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.seperator}></View>

        <ScrollView>
          <Text style={styles.coverLetterText}>{cover}</Text>
        </ScrollView>
      </View>
    </Modal>
  );
};

export default CoverLetter;

const styles = StyleSheet.create({
  modalView: {
    width: '100%',
    height: '80%',
    backgroundColor: BG_COLOR,
    position: 'absolute',
    bottom: 0,
    borderTopLeftRadius: moderateScale(10),
    borderTopRightRadius: moderateScale(10),
  },
  headerView: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: moderateVerticalScale(15),
  },
  crossImg: {
    width: scale(25),
    height: scale(25),
  },
  heading: {
    color: BLACK,
    fontSize: moderateScale(16),
    fontWeight: '700',
    opacity: 0.8,
  },
  seperator: {
    width: '90%',
    alignSelf: 'center',
    height: verticalScale(0.4),
    backgroundColor: '#9e9e9e',
    marginTop: moderateVerticalScale(15),
    marginBottom: moderateVerticalScale(20),
  },
  coverLetterText: {
    color: BLACK,
    width: '85%',
    alignSelf: 'center',
    fontSize: moderateScale(14),
    opacity: 0.7,
  },
});
