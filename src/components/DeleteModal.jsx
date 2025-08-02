import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Modal from 'react-native-modal';

import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from 'react-native-size-matters';
import {BG_COLOR, BLACK, WHITE} from '../utils/Colors';

const DeleteModal = ({
  confirmationModal,
  setConfirmationModal,
  onClick,
  title,
}) => {
  return (
    <Modal
      isVisible={confirmationModal}
      backdropOpacity={0.3}
      onBackdropPress={() => setConfirmationModal(false)}
      onBackButtonPress={() => setConfirmationModal(false)}>
      <View style={styles.confirmationModal}>
        <Text style={styles.confirmationModalText}>
          Do you want to delete this {title}?
        </Text>

        <View style={styles.confirmationModalButton}>
          <TouchableOpacity
            style={styles.cancelbtn}
            onPress={() => setConfirmationModal(false)}>
            <Text style={styles.cancelbtnText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deletebtn}
            onPress={() => {
              setConfirmationModal(false);
              onClick();
            }}>
            <Text style={styles.deletebtnText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default DeleteModal;

const styles = StyleSheet.create({
  confirmationModal: {
    width: '80%',
    backgroundColor: BG_COLOR,
    alignSelf: 'center',
    borderRadius: moderateScale(10),
    paddingBottom: moderateScale(30),
  },
  confirmationModalText: {
    width: '80%',
    alignSelf: 'center',
    fontSize: moderateScale(18),
    color: BLACK,
    marginTop: moderateVerticalScale(15),
  },
  confirmationModalButton: {
    width: '90%',
    alignSelf: 'center',
    justifyContent: 'flex-end',
    flexDirection: 'row',
    marginTop: moderateVerticalScale(20),
  },
  cancelbtn: {
    width: '35%',
    height: verticalScale(35),
    borderWidth: 1,
    borderColor: BLACK,
    borderRadius: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(10),
  },
  cancelbtnText: {
    color: BLACK,
    fontSize: moderateScale(15),
    fontWeight: '400',
  },

  deletebtn: {
    width: '35%',
    height: verticalScale(35),
    backgroundColor: BLACK,
    borderRadius: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  deletebtnText: {
    color: WHITE,
    fontSize: moderateScale(15),
    fontWeight: '400',
  },
});
