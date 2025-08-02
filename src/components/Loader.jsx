import {ActivityIndicator, Modal, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {moderateScale, scale} from 'react-native-size-matters';
import {BG_COLOR, BLACK} from '../utils/Colors';

const Loader = ({visible}) => {
  return (
    <Modal transparent visible={visible} style={styles.modal}>
      <View style={styles.modalView}>
        <ActivityIndicator size={'large'} color={BLACK} />
      </View>
    </Modal>
  );
};

export default Loader;

const styles = StyleSheet.create({
  modal: {
    flex: 1,
  },
  modalView: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  // modalInnerView: {
  //   width: scale(80),
  //   height: scale(80),
  //   backgroundColor: BG_COLOR,
  //   borderRadius: moderateScale(10),
  //   justifyContent: 'center',
  //   alignItems: 'center',
  // },
});
