import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, BLACK, WHITE} from '../../../utils/Colors';
import {useIsFocused, useNavigation, useRoute} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import {FlatList} from 'react-native-gesture-handler';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {moderateVerticalScale} from 'react-native-size-matters';
import AsyncStorage from '@react-native-async-storage/async-storage';

const UserInfoForSearch = () => {
  const route = useRoute();
  const [skill, setSkill] = useState('');
  const [exp, setExp] = useState('');
  const [id, setId] = useState('');
  const [isOpened, setIsOpened] = useState(false);
  const [isOpenedExp, setIsOpenedExp] = useState(false);
  const isFocused = useIsFocused();
  const navigation = useNavigation();

  const [edu, setEdu] = useState('');
  const [isOpenedEdu, setIsOpenedEdu] = useState(false);

  const height = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => {
    return {
      height: height.value,
    };
  });

  const rotate = useSharedValue(0);
  const rotateStyle = useAnimatedStyle(() => {
    return {
      transform: [{rotate: `${rotate.value}deg`}],
    };
  });

  const heightExp = useSharedValue(0);
  const rotateExp = useSharedValue(0);

  const animatedStyleExp = useAnimatedStyle(() => {
    return {
      height: heightExp.value,
    };
  });

  const rotateStyleExp = useAnimatedStyle(() => {
    return {
      transform: [{rotate: `${rotateExp.value}deg`}],
    };
  });

  const heightEdu = useSharedValue(0);
  const rotateEdu = useSharedValue(0);

  const animatedStyleEdu = useAnimatedStyle(() => {
    return {
      height: heightEdu.value,
    };
  });

  const rotateStyleEdu = useAnimatedStyle(() => {
    return {
      transform: [{rotate: `${rotateEdu.value}deg`}],
    };
  });

  const scaleMsg = useSharedValue(1);

  const rotateStyleMsg = useAnimatedStyle(() => {
    return {
      transform: [{scale: scaleMsg.value}],
    };
  });

  const scaleImg = useSharedValue(1);

  const rotateStyleImg = useAnimatedStyle(() => {
    return {
      transform: [{scale: scaleImg.value}],
    };
  });

  useEffect(() => {
    getUserSkills();
    getUserExperience();
    getUserEducation();
    localId();
  }, [isFocused]);

  const getUserSkills = async () => {
    try {
      const res = await firestore()
        .collection('skills')
        .where('userId', '==', route.params.data.id)
        .get();

      const data = res.docs.map(item => {
        return {
          id: item.id,
          ...item.data(),
        };
      });

      setSkill(data);
    } catch (error) {
      console.error('Error: ', error.message);
    }
  };

  const getUserExperience = async () => {
    try {
      const res = await firestore()
        .collection('experience')
        .where('userId', '==', route.params.data.id)
        .get();

      const data = res.docs.map(item => {
        return {
          id: item.id,
          ...item.data(),
        };
      });

      setExp(data);
    } catch (error) {
      console.error('Error: ', error.message);
    }
  };

  const getUserEducation = async () => {
    try {
      const res = await firestore()
        .collection('education')
        .where('userId', '==', route.params.data.id)
        .get();

      const data = res.docs.map(item => {
        return {
          id: item.id,
          ...item.data(),
        };
      });

      setEdu(data);
    } catch (error) {
      console.error('Error: ', error.message);
    }
  };

  const capitalizedName = string => {
    const limitedName = string.split(' ');
    const words = limitedName.slice(0, 2).join(' ');
    const newWords = words
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');

    return newWords;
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

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}>
          <Image
            style={styles.back}
            source={require('../../../images/backarrow.png')}
          />
        </TouchableOpacity>
        <Text style={styles.headerText}>Candidate Details</Text>
      </View>

      <FlatList
        data={[1, 1, 1, 1]}
        renderItem={({index, data = [1, 1, 1, 1]}) => {
          return (
            <>
              {index == 0 && (
                <View style={styles.userDetailsView}>
                  <TouchableOpacity
                    activeOpacity={1}
                    onPressIn={() => {
                      scaleImg.value = withSpring(1.5, {duration: 300});
                    }}
                    onPressOut={() =>
                      (scaleImg.value = withSpring(1, {
                        damping: 20,
                        stiffness: 100,
                      }))
                    }>
                    <Animated.View style={rotateStyleImg}>
                      {route.params.data &&
                      route.params.data.gender &&
                      route.params.data.gender.toLowerCase() == 'male' ? (
                        <Image
                          style={styles.profileImg}
                          source={
                            route.params.data.profileImage
                              ? {uri: route.params.data.profileImage}
                              : require('../../../images/man2.png')
                          }
                        />
                      ) : route.params.data &&
                        route.params.data.gender &&
                        route.params.data.gender.toLowerCase() == 'female' ? (
                        <Image
                          style={styles.profileImg}
                          source={
                            route.params.data.profileImage
                              ? {uri: route.params.data.profileImage}
                              : require('../../../images/girl.png')
                          }
                        />
                      ) : (
                        <Image
                          style={styles.profileImg}
                          source={require('../../../images/defaultprofile.png')}
                        />
                      )}
                    </Animated.View>
                  </TouchableOpacity>

                  <Text style={styles.userNameText}>
                    Name: {capitalizedName(route.params.data.name)}
                  </Text>
                  <View style={[styles.seperator, {width: '40%'}]}></View>

                  <Text style={styles.userText}>
                    Email: {capitalizedName(route.params.data.email)}
                  </Text>
                  <View style={[styles.seperator, {width: '40%'}]}></View>

                  <Text style={styles.userText}>
                    Contact: {capitalizedName(route.params.data.contact)}
                  </Text>
                  <View style={[styles.seperator, {width: '40%'}]}></View>
                </View>
              )}

              {index == 1 && (
                <>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.dropDownBtn}
                    onPress={() => {
                      setIsOpened(!isOpened);
                      if (isOpened) {
                        height.value = withTiming(0, {duration: 100});
                        rotate.value = withTiming(0, {duration: 100});
                      } else {
                        height.value = withSpring(
                          verticalScale(50) * skill.length,
                          {
                            duration: 300,
                          },
                        );
                        rotate.value = withTiming(180, {duration: 100});
                      }
                    }}>
                    <Text style={styles.skillText}>Skills</Text>

                    <Animated.View style={rotateStyle}>
                      <Image
                        style={styles.arrow}
                        source={require('../../../images/down-arrow.png')}
                      />
                    </Animated.View>
                  </TouchableOpacity>
                  <Animated.View style={[styles.animatedView, animatedStyle]}>
                    <FlatList
                      data={skill}
                      renderItem={({item, index}) => {
                        return (
                          <>
                            <View style={styles.skillsView}>
                              <Text style={styles.skillsText}>
                                {item.skill}
                              </Text>
                            </View>

                            {skill.length - 1 != index && (
                              <View style={styles.seperator}></View>
                            )}
                          </>
                        );
                      }}
                    />
                  </Animated.View>
                </>
              )}

              {index == 2 && (
                <>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.dropDownBtn}
                    onPress={() => {
                      setIsOpenedExp(!isOpenedExp);
                      if (isOpenedExp) {
                        heightExp.value = withTiming(0, {duration: 100});
                        rotateExp.value = withTiming(0, {duration: 100});
                      } else {
                        heightExp.value = withSpring(
                          verticalScale(80) * exp.length,
                          {
                            duration: 300,
                          },
                        );
                        rotateExp.value = withTiming(180, {duration: 100});
                      }
                    }}>
                    <Text style={styles.skillText}>Experience</Text>

                    <Animated.View style={rotateStyleExp}>
                      <Image
                        style={styles.arrow}
                        source={require('../../../images/down-arrow.png')}
                      />
                    </Animated.View>
                  </TouchableOpacity>

                  <Animated.View
                    style={[styles.animatedView, animatedStyleExp]}>
                    <FlatList
                      data={exp}
                      renderItem={({item, index}) => {
                        return (
                          <>
                            <View style={styles.listView}>
                              <Image
                                style={styles.experience}
                                source={require('../../../images/career1.png')}
                              />

                              <View style={{width: '80%'}}>
                                <Text
                                  numberOfLines={2}
                                  ellipsizeMode="tail"
                                  style={[
                                    styles.expText,
                                    {
                                      marginBottom: moderateVerticalScale(2),
                                    },
                                  ]}>
                                  {item.jobTitle}
                                </Text>

                                <Text style={styles.expcompanyText}>
                                  Company: {item.company}
                                </Text>
                                <Text style={styles.expDateText}>
                                  {item.startDate
                                    ? new Date(
                                        item.startDate.toDate(),
                                      ).toLocaleDateString()
                                    : ''}{' '}
                                  -{' '}
                                  {item.endDate
                                    ? new Date(
                                        item.endDate.toDate(),
                                      ).toLocaleDateString()
                                    : ''}
                                </Text>
                              </View>
                            </View>
                            {skill.length - 1 != index && (
                              <View style={styles.seperator}></View>
                            )}
                          </>
                        );
                      }}
                    />
                  </Animated.View>
                </>
              )}

              {index == 3 && (
                <>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.dropDownBtn}
                    onPress={() => {
                      setIsOpenedEdu(!isOpenedEdu);
                      if (isOpenedEdu) {
                        heightEdu.value = withTiming(0, {duration: 100});
                        rotateEdu.value = withTiming(0, {duration: 100});
                      } else {
                        heightEdu.value = withSpring(
                          verticalScale(120) * edu.length,
                          {
                            duration: 300,
                          },
                        );
                        rotateEdu.value = withTiming(180, {duration: 100});
                      }
                    }}>
                    <Text style={styles.skillText}>Education</Text>

                    <Animated.View style={rotateStyleEdu}>
                      <Image
                        style={styles.arrow}
                        source={require('../../../images/down-arrow.png')}
                      />
                    </Animated.View>
                  </TouchableOpacity>

                  <Animated.View
                    style={[styles.animatedView, animatedStyleEdu]}>
                    <FlatList
                      data={edu}
                      renderItem={({item, index}) => {
                        return (
                          <>
                            <View
                              style={[
                                styles.listView,
                                {height: verticalScale(120)},
                              ]}>
                              <Image
                                style={styles.experience}
                                source={require('../../../images/education.png')}
                              />

                              <View style={{width: '80%'}}>
                                <Text
                                  numberOfLines={2}
                                  ellipsizeMode="tail"
                                  style={[
                                    styles.expText,
                                    {
                                      marginBottom: moderateVerticalScale(2),
                                    },
                                  ]}>
                                  {item.institute}
                                </Text>

                                <Text style={styles.expcompanyText}>
                                  {item.degree}
                                </Text>

                                <Text style={styles.expcompanyText}>
                                  Grade: {item.grade}
                                </Text>
                                <Text style={styles.expDateText}>
                                  {item.startDate
                                    ? new Date(
                                        item.startDate.toDate(),
                                      ).toLocaleDateString()
                                    : ''}{' '}
                                  -{' '}
                                  {item.endDate
                                    ? new Date(
                                        item.endDate.toDate(),
                                      ).toLocaleDateString()
                                    : ''}
                                </Text>
                              </View>
                            </View>
                            {skill.length - 1 == index && (
                              <View style={styles.seperator}></View>
                            )}
                          </>
                        );
                      }}
                    />
                  </Animated.View>
                </>
              )}

              {data.length - 1 == index && (
                <View style={{marginBottom: moderateVerticalScale(80)}}></View>
              )}
            </>
          );
        }}
      />

      <TouchableOpacity
        activeOpacity={0.5}
        style={styles.messageBtn}
        onPress={() => {
          navigation.navigate('SearchMessage', {
            data: route.params.data,
            employerId: id ? id : '',
          });
        }}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Image
            style={styles.msg}
            source={require('../../../images/msg.png')}
          />

          <Text style={styles.msgText}>Message</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default UserInfoForSearch;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  header: {
    width: '90%',
    alignSelf: 'center',
    height: verticalScale(45),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtn: {
    position: 'absolute',
    left: 0,
  },
  back: {
    width: scale(20),
    height: scale(20),
  },
  headerText: {
    fontSize: moderateScale(18),
    color: BLACK,
  },
  dropDownBtn: {
    width: '90%',
    alignSelf: 'center',
    height: verticalScale(40),
    backgroundColor: BLACK,
    borderRadius: moderateScale(30),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: moderateScale(15),
    paddingRight: moderateScale(15),
    marginTop: moderateVerticalScale(20),
  },
  skillText: {
    color: WHITE,
    fontSize: moderateScale(16),
    fontWeight: '600',
  },
  arrow: {
    width: scale(10),
    height: scale(10),
    tintColor: WHITE,
  },
  animatedView: {
    width: '90%',
    height: verticalScale(150),
    alignSelf: 'center',
    backgroundColor: '#FAFAFA',
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(15),
    overflow: 'hidden',
  },
  skillsView: {
    width: '90%',
    alignSelf: 'center',
    height: verticalScale(50),
    justifyContent: 'center',
  },
  skillsText: {
    color: BLACK,
    fontSize: moderateScale(15),
    fontWeight: '600',
  },
  seperator: {
    width: '90%',
    height: verticalScale(0.3),
    backgroundColor: 'grey',
    alignSelf: 'center',
    opacity: 0.5,
  },
  userDetailsView: {
    width: '90%',
    alignSelf: 'center',
    padding: moderateScale(10),
    backgroundColor: '#FAFAFA',
    marginTop: moderateVerticalScale(20),
    borderRadius: moderateScale(10),
  },
  profileImg: {
    width: scale(60),
    height: scale(60),
    alignSelf: 'center',
    borderRadius: moderateScale(30),
  },
  userNameText: {
    color: BLACK,
    textAlign: 'center',
    marginTop: moderateScale(10),
    fontSize: moderateScale(15),
    fontWeight: '600',
    marginBottom: moderateVerticalScale(10),
    opacity: 0.7,
  },
  userText: {
    color: BLACK,
    textAlign: 'center',
    marginTop: moderateScale(10),
    fontSize: moderateScale(13),
    fontWeight: '600',
    marginBottom: moderateVerticalScale(10),
    opacity: 0.7,
  },
  listView: {
    width: '90%',
    alignSelf: 'center',
    height: verticalScale(80),
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },

  listText: {
    width: '90%',
    color: BLACK,
    fontSize: moderateScale(14),
    fontWeight: '500',
  },
  experience: {
    width: scale(35),
    height: scale(35),
  },
  expText: {
    color: BLACK,
    fontSize: moderateScale(14),
    fontWeight: '700',
    opacity: 0.8,
    marginLeft: moderateScale(10),
  },
  expcompanyText: {
    color: BLACK,
    fontSize: moderateScale(12),
    marginLeft: moderateScale(12),
  },
  expDateText: {
    color: 'grey',
    fontSize: moderateScale(12),
    marginLeft: moderateScale(12),
  },
  messageBtn: {
    width: '40%',
    height: verticalScale(35),
    backgroundColor: BLACK,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: moderateScale(50),
    position: 'absolute',
    bottom: moderateVerticalScale(35),
    right: moderateScale(20),
  },
  msgText: {
    color: WHITE,
    fontSize: moderateScale(14),
    fontWeight: '600',
    marginLeft: moderateScale(6),
  },
  msg: {
    width: scale(15),
    height: scale(15),
    tintColor: WHITE,
  },
});
