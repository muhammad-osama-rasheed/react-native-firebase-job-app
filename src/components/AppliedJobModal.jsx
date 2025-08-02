import {
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Modal from 'react-native-modal';
import {BG_COLOR, BLACK, WHITE} from '../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import CoverLetter from './CoverLetter';
import {Timestamp} from 'firebase/firestore';

const AppliedJobModal = ({showModal, setShowModal, data}) => {
  const [cover, setcover] = useState('');
  const [coverModal, setcoverModal] = useState(false);

  const handleLinkPress = () => {
    if (data.resume) {
      Linking.openURL(data.resume).catch(err =>
        console.error('An error occurred', err),
      );
    }
  };

  return (
    <>
      <Modal
        style={{margin: 0}}
        isVisible={showModal}
        onBackButtonPress={() => setShowModal(false)}
        onBackdropPress={() => setShowModal(false)}
        backdropOpacity={0.3}>
        {data ? (
          <View style={styles.modalView}>
            <View style={styles.headerView}>
              <Text style={styles.heading}>Application Details</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Image
                  style={styles.crossImg}
                  source={require('../images/cross.png')}
                />
              </TouchableOpacity>
            </View>
            <View style={styles.seperator}></View>

            <View style={styles.contentView}>
              <Text style={styles.sectionTitle}>Candidate Details</Text>
              <Text style={styles.label}>
                Name: {data.candidateDetails.name}
              </Text>
              <Text style={styles.label}>
                Email: {data.candidateDetails.email}
              </Text>
              <Text style={styles.label}>
                Phone: {data.candidateDetails.contact}
              </Text>

              <View style={{marginTop: moderateVerticalScale(20)}}></View>

              <Text style={styles.sectionTitle}>Job Details</Text>
              <Text style={styles.label}>
                Job Title: {data.jobDetails.jobTitle}
              </Text>
              <Text style={styles.label}>
                Category: {data.jobDetails.category}
              </Text>
              <Text style={styles.label}>
                Company: {data.jobDetails.company}
              </Text>

              <View style={{marginTop: moderateVerticalScale(20)}}></View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <Text style={styles.sectionTitle}>Resume</Text>
                <TouchableOpacity
                  onPress={handleLinkPress}
                  style={styles.resumeBtn}>
                  <Text style={styles.linkText}>Open Resume</Text>
                </TouchableOpacity>
              </View>

              <View style={{marginTop: moderateVerticalScale(10)}}></View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <Text style={styles.sectionTitle}>Cover Letter</Text>
                {data && data.coverLetter != 'N/A' ? (
                  <TouchableOpacity
                    onPress={() => {
                      setcover(data.coverLetter);
                      setcoverModal(true);
                    }}
                    style={styles.resumeBtn}>
                    <Text style={styles.linkText}>See Cover Letter</Text>
                  </TouchableOpacity>
                ) : (
                  <Text style={styles.nAText}>N/A</Text>
                )}
              </View>

              <View style={{marginTop: moderateVerticalScale(20)}}></View>

              <Text style={styles.sectionTitle}>Other Information</Text>

              <Text style={styles.label}>Availabilty: {data.availability}</Text>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: moderateVerticalScale(10),
                }}>
                <Image
                  style={styles.iconImg}
                  source={require('../images/linkedin.png')}
                />
                {data && data.linkedin != 'N/A' ? (
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(data.linkedin);
                    }}
                    style={styles.Btns}>
                    <Text style={styles.linkText1}>Open LinkedIn</Text>
                  </TouchableOpacity>
                ) : (
                  <Text style={styles.nAText1}>N/A</Text>
                )}
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: moderateVerticalScale(10),
                }}>
                <Image
                  style={styles.iconImg}
                  source={require('../images/github.png')}
                />
                {data && data.gitHub != 'N/A' ? (
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(data.gitHub);
                    }}
                    style={styles.Btns}>
                    <Text style={styles.linkText1}>Open GitHub</Text>
                  </TouchableOpacity>
                ) : (
                  <Text style={styles.nAText1}>N/A</Text>
                )}
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: moderateVerticalScale(10),
                }}>
                <Image
                  style={styles.iconImg}
                  source={require('../images/linkedin.png')}
                />
                {data && data.portfolio != 'N/A' ? (
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(data.portfolio);
                    }}
                    style={styles.Btns}>
                    <Text style={styles.linkText1}>Open Portfolio</Text>
                  </TouchableOpacity>
                ) : (
                  <Text style={styles.nAText1}>N/A</Text>
                )}
              </View>
            </View>
          </View>
        ) : (
          ''
        )}
      </Modal>

      <CoverLetter
        cover={cover}
        coverModal={coverModal}
        setcoverModal={setcoverModal}
      />
    </>
  );
};

export default AppliedJobModal;

const styles = StyleSheet.create({
  modalView: {
    width: '100%',
    height: '90%',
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
  contentView: {
    width: '90%',
    alignSelf: 'center',
    marginBottom: moderateVerticalScale(20),
  },
  sectionTitle: {
    fontSize: moderateScale(14),
    fontWeight: '700',
    color: BLACK,
    marginBottom: moderateVerticalScale(5),
  },
  label: {
    fontSize: moderateScale(12),
    fontWeight: '500',
    color: BLACK,
    opacity: 0.7,
    marginTop: moderateVerticalScale(5),
  },
  resumeBtn: {
    width: '40%',
    height: verticalScale(20),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#9e9e9e',
    borderRadius: moderateScale(50),
    backgroundColor: BLACK,
  },
  linkText: {
    fontSize: moderateScale(11),
    fontWeight: '500',
    color: WHITE,
  },
  nAText: {
    fontSize: moderateScale(15),
    fontWeight: '500',
    color: BLACK,
    marginRight: moderateScale(10),
    color: 'red',
  },
  label1: {
    fontSize: moderateScale(14),
    fontWeight: '500',
    color: BLACK,
    opacity: 0.7,
    marginTop: moderateVerticalScale(5),
  },
  iconImg: {
    width: scale(22),
    height: scale(22),
  },
  nAText1: {
    fontSize: moderateScale(13),
    fontWeight: '500',
    color: BLACK,
    marginLeft: moderateScale(15),
    color: 'red',
  },
  Btns: {
    width: '30%',
    height: verticalScale(20),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#9e9e9e',
    borderRadius: moderateScale(50),
    marginLeft: moderateScale(10),
  },
  linkText1: {
    fontSize: moderateScale(11),
    fontWeight: '500',
    color: BLACK,
  },
});
