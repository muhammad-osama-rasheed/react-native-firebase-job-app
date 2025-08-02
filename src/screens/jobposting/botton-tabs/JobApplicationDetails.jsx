import {
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, BLACK, WHITE} from '../../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {useIsFocused, useNavigation, useRoute} from '@react-navigation/native';
import CoverLetter from '../../../components/CoverLetter';
import {FlatList} from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import firestore from '@react-native-firebase/firestore';

const JobApplicationDetails = () => {
  const [coverModal, setcoverModal] = useState(false);
  const [cover, setCover] = useState(false);
  const [id, setId] = useState('');
  const [image, setImage] = useState('');
  const navigation = useNavigation();
  const route = useRoute();
  const isFocused = useIsFocused();
  const [user, setUser] = useState('');

  const formatTimestamp = timestamp => {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate(); // Convert Firestore timestamp to JS Date
    return `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`; // Format date and time
  };

  const localId = async () => {
    const employerID = await AsyncStorage.getItem('EMPLOYERID');

    console.log(employerID);

    if (employerID) {
      setId(employerID);
    } else {
      setId('');
    }
  };

  const userImage = async () => {
    const res = await firestore()
      .collection('users')
      .doc(route.params.data.candidateDetails.userId)
      .get();

    const data = res.data();
    setImage(data.profileImage);
  };

  const userData = async () => {
    const res = await firestore()
      .collection('users')
      .doc(route.params.data.candidateDetails.userId)
      .get();

    const data = res.data();

    const userDataWithId = {...data, id: res.id};
    setUser(userDataWithId);
  };

  useEffect(() => {
    localId();
    userImage();
    userData();
  }, [isFocused]);

  return (
    <View style={styles.container}>
      <View style={styles.headerView}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            style={styles.crossImg}
            source={require('../../../images/cross.png')}
          />
        </TouchableOpacity>

        <Text style={styles.heading}>Application Details</Text>
      </View>

      <FlatList
        data={[1, 1, 1, 1, 1]}
        renderItem={({index}) => {
          return (
            <View>
              {index == 0 && (
                <>
                  <View style={styles.contentView}>
                    <Text style={styles.sectionTitle}>Candidate Details</Text>
                    <Text style={styles.label}>
                      Name: {route.params.data.candidateDetails.name}
                    </Text>
                    <Text style={styles.label}>
                      Email: {route.params.data.candidateDetails.email}
                    </Text>
                    <Text style={styles.label}>
                      Phone: {route.params.data.candidateDetails.contact}
                    </Text>
                  </View>

                  <View style={styles.seperator}></View>
                </>
              )}

              {index == 1 && (
                <>
                  <View style={styles.contentView}>
                    <Text style={styles.sectionTitle}>Job Details</Text>
                    <Text style={styles.label}>
                      Job Title: {route.params.data.jobDetails.jobTitle}
                    </Text>
                    <Text style={styles.label}>
                      Category: {route.params.data.jobDetails.category}
                    </Text>
                    <Text style={styles.label}>
                      Company: {route.params.data.jobDetails.company}
                    </Text>
                  </View>
                  <View style={styles.seperator}></View>
                </>
              )}

              {index == 2 && (
                <>
                  <View style={styles.contentView}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}>
                      <Text style={styles.sectionTitle}>Resume</Text>
                      <TouchableOpacity
                        onPress={() =>
                          Linking.openURL(route.params.data.resume)
                        }
                        style={styles.resumeBtn}>
                        <Text style={styles.linkText}>Open Resume</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  <View style={styles.contentView}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}>
                      <Text style={styles.sectionTitle}>Cover Letter</Text>
                      {route.params.data &&
                      route.params.data.coverLetter != 'N/A' ? (
                        <TouchableOpacity
                          onPress={() => {
                            setCover(route.params.data.coverLetter);
                            setcoverModal(true);
                          }}
                          style={styles.resumeBtn}>
                          <Text style={styles.linkText}>See Cover Letter</Text>
                        </TouchableOpacity>
                      ) : (
                        <Text style={styles.nAText}>N/A</Text>
                      )}
                    </View>
                  </View>

                  <View style={styles.seperator}></View>
                </>
              )}

              {index == 3 && (
                <>
                  <View style={styles.contentView}>
                    <Text style={styles.sectionTitle}>Other Information</Text>
                    <FlatList
                      data={[
                        {
                          title: 'LinkedIn',
                          icon: require('../../../images/linkedin.png'),
                        },
                        {
                          title: 'GitHub',
                          icon: require('../../../images/github.png'),
                        },
                        {
                          title: 'Portfolio',
                          icon: require('../../../images/name.png'),
                        },
                      ]}
                      renderItem={({item, index}) => {
                        return (
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              marginTop: moderateVerticalScale(10),
                            }}>
                            <Image style={styles.iconImg} source={item.icon} />
                            <View
                              style={{
                                width: '90%',
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                              }}>
                              <Text
                                style={[
                                  styles.label,
                                  {marginLeft: moderateScale(10)},
                                ]}>
                                {item.title}
                              </Text>

                              {index === 0 &&
                              route.params.data &&
                              route.params.data.linkedin != 'N/A' ? (
                                <TouchableOpacity
                                  onPress={() =>
                                    Linking.openURL(route.params.data.linkedin)
                                  }
                                  style={styles.Btns}>
                                  <Text style={styles.linkText1}>
                                    Open LinkedIn
                                  </Text>
                                </TouchableOpacity>
                              ) : index === 1 &&
                                route.params.data &&
                                route.params.data.gitHub != 'N/A' ? (
                                <TouchableOpacity
                                  onPress={() =>
                                    Linking.openURL(route.params.data.gitHub)
                                  }
                                  style={styles.Btns}>
                                  <Text style={styles.linkText1}>
                                    Open GitHub
                                  </Text>
                                </TouchableOpacity>
                              ) : index === 2 &&
                                route.params.data &&
                                route.params.data.portfolio != 'N/A' ? (
                                <TouchableOpacity
                                  onPress={() =>
                                    Linking.openURL(route.params.data.portfolio)
                                  }
                                  style={styles.Btns}>
                                  <Text style={styles.linkText1}>
                                    Open Portfolio
                                  </Text>
                                </TouchableOpacity>
                              ) : (
                                <Text style={styles.nAText1}>N/A</Text>
                              )}
                            </View>
                          </View>
                        );
                      }}
                    />
                  </View>

                  <View style={styles.seperator}></View>
                </>
              )}

              {index == 4 && (
                <>
                  <View style={styles.contentView}>
                    <Text style={styles.sectionTitle}>Availability & Date</Text>
                    <Text style={styles.label}>
                      Availability: {route.params.data.availability}
                    </Text>
                    <Text style={[styles.label]}>
                      Applied Time & Date:{' '}
                      <Text style={{color: 'green'}}>
                        {formatTimestamp(route.params.data.time)}
                      </Text>
                    </Text>
                  </View>

                  <View style={styles.seperator}></View>
                </>
              )}
            </View>
          );
        }}
      />

      <TouchableOpacity
        style={styles.msgBtn}
        onPress={() =>
          navigation.navigate('Message', {
            data: route.params.data,
            employerId: id ? id : '',
            image: image ? image : null,
            user: user,
          })
        }>
        <Text style={styles.msgText}>Send a Message</Text>
      </TouchableOpacity>

      <CoverLetter
        cover={cover}
        coverModal={coverModal}
        setcoverModal={setcoverModal}
      />
    </View>
  );
};

export default JobApplicationDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  headerView: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: moderateVerticalScale(15),
    marginBottom: moderateVerticalScale(30),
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
    marginLeft: moderateScale(10),
  },
  contentView: {
    width: '90%',
    alignSelf: 'center',
    marginBottom: moderateVerticalScale(20),
    paddingLeft: moderateScale(10),
    paddingRight: moderateScale(10),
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
    borderRadius: moderateScale(50),
    backgroundColor: BLACK,
  },
  linkText: {
    fontSize: moderateScale(10),
    fontWeight: '500',
    color: WHITE,
  },
  nAText: {
    fontSize: moderateScale(11),
    fontWeight: '500',
    color: BLACK,
    marginRight: moderateScale(12),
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
    fontSize: moderateScale(11),
    fontWeight: '500',
    color: BLACK,
    color: 'red',
    marginRight: moderateScale(5),
  },
  Btns: {
    width: '35%',
    height: verticalScale(20),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#9e9e9e',
    borderRadius: moderateScale(50),
    marginLeft: moderateScale(10),
  },
  linkText1: {
    fontSize: moderateScale(10),
    fontWeight: '500',
    color: BLACK,
  },
  seperator: {
    width: '80%',
    alignSelf: 'center',
    height: verticalScale(0.4),
    backgroundColor: '#9e9e9e',
    marginBottom: moderateVerticalScale(20),
    marginTop: moderateVerticalScale(5),
  },
  msgBtn: {
    width: '90%',
    height: verticalScale(40),
    backgroundColor: BLACK,
    alignSelf: 'center',
    borderRadius: moderateScale(20),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateVerticalScale(20),
  },
  msgText: {
    color: WHITE,
    fontSize: moderateScale(14),
    fontWeight: '500',
  },
});
