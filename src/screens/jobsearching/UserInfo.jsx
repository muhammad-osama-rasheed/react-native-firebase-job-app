import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, BLACK, WHITE} from '../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import Modal from 'react-native-modal';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import {FlatList} from 'react-native-gesture-handler';
import DatePicker from 'react-native-date-picker';

const UserInfo = () => {
  const [showSkillModal, setShowSkillModal] = useState(false);
  const [skill, setSkill] = useState('');
  const [skillList, setSkillList] = useState('');

  const [showExpModal, setShowExpModal] = useState(false);
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');

  const [expList, setExpList] = useState('');
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [openStartDate, setOpenStartDate] = useState(false);
  const [openEndDate, setOpenEndDate] = useState(false);

  const [institute, setInstitute] = useState('');
  const [degree, setDegree] = useState('');
  const [grade, setGrade] = useState('');
  const [showEduModal, setShowEduModal] = useState(false);
  const [eduList, setEduList] = useState('');

  const [showEduUpdateModal, setShowEduUpdateModal] = useState(false);
  const [eduId, setEduId] = useState('');

  const navigation = useNavigation();
  const isFocused = useIsFocused();

  useEffect(() => {
    getSkill();
    getExp();
    getEdu();
  }, [isFocused]);

  const updateUsersSkill = async () => {
    try {
      const userId = await AsyncStorage.getItem('USERID');

      await firestore()
        .collection('users')
        .doc(userId)
        .update({
          skills: firestore.FieldValue.arrayUnion(skill),
        });
    } catch (error) {
      console.log(error.message);
    }
  };

  const addSkill = async () => {
    try {
      const id = await AsyncStorage.getItem('USERID');

      if (skill === '') {
        Alert.alert('Please Enter your skill to submit.');
        return;
      }

      await firestore().collection('skills').add({
        skill,
        userId: id,
      });

      setSkill('');
      getSkill();
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Skill added.',
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to add Skill.',
      });
    }
  };

  const getSkill = async () => {
    try {
      const id = await AsyncStorage.getItem('USERID');
      const res = await firestore()
        .collection('skills')
        .where('userId', '==', id)
        .get();

      const data = res.docs.map(item => {
        return {
          id: item.id,
          ...item.data(),
        };
      });

      setSkillList(data);
    } catch (error) {
      console.log(error.message);
    }
  };

  const deleteSkill = async (id, skill) => {
    try {
      await firestore().collection('skills').doc(id).delete();

      const userId = await AsyncStorage.getItem('USERID');
      await firestore()
        .collection('users')
        .doc(userId)
        .update({
          skills: firestore.FieldValue.arrayRemove(skill),
        });

      getSkill();
    } catch (error) {
      console.log('Failed to delete: ', error.message);
    }
  };

  const addExp = async () => {
    try {
      const id = await AsyncStorage.getItem('USERID');

      if (jobTitle == '' || company == '' || startDate == '' || endDate == '') {
        Alert.alert('Each field is required to submit.');
        return;
      }

      await firestore().collection('experience').add({
        jobTitle,
        company,
        startDate,
        endDate,
        userId: id,
      });

      setJobTitle('');
      setCompany('');
      setStartDate('');
      setEndDate('');
      getExp();

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Experience added.',
      });

      setJobTitle('');
      setCompany('');
      setStartDate(new Date());
      setEndDate(new Date());
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to add Experience.',
      });
    }
  };

  const getExp = async () => {
    try {
      const id = await AsyncStorage.getItem('USERID');
      const res = await firestore()
        .collection('experience')
        .where('userId', '==', id)
        .get();

      const data = res.docs.map(item => {
        return {
          id: item.id,
          ...item.data(),
        };
      });

      setExpList(data);
    } catch (error) {
      console.log(error.message);
    }
  };

  const deleteExp = async id => {
    try {
      await firestore().collection('experience').doc(id).delete();
      getExp();
    } catch (error) {
      console.log('Failed to delete: ', error.message);
    }
  };

  const addEdu = async () => {
    try {
      const id = await AsyncStorage.getItem('USERID');

      if (
        institute == '' ||
        grade == '' ||
        degree == '' ||
        endDate == '' ||
        startDate == ''
      ) {
        Alert.alert('Each field is required to submit.');
        return;
      }

      await firestore().collection('education').add({
        institute,
        degree,
        grade,
        startDate,
        endDate,
        userId: id,
      });

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Education added.',
      });

      getEdu();

      setInstitute('');
      setDegree('');
      setGrade('');
      setStartDate(new Date());
      setEndDate(new Date());
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to add Education.',
      });
    }
  };

  const getEdu = async () => {
    try {
      const id = await AsyncStorage.getItem('USERID');
      const res = await firestore()
        .collection('education')
        .where('userId', '==', id)
        .get();

      const data = res.docs.map(item => {
        return {
          id: item.id,
          ...item.data(),
        };
      });

      setEduList(data);
    } catch (error) {
      console.log(error.message);
    }
  };

  const updateEdu = async () => {
    try {
      if (
        institute == '' ||
        grade == '' ||
        degree == '' ||
        endDate == '' ||
        startDate == ''
      ) {
        Alert.alert('Each field is required to submit.');
        return;
      }

      if (eduId) {
        await firestore().collection('education').doc(eduId).update({
          institute,
          degree,
          grade,
          startDate,
          endDate,
        });

        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Education Updated.',
        });

        getEdu();

        setInstitute('');
        setDegree('');
        setGrade('');
        setStartDate(new Date());
        setEndDate(new Date());
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to Update Education.',
      });
    }
  };

  const openUpdateModal = item => {
    setInstitute(item.institute);
    setDegree(item.degree);
    setGrade(item.grade);
    setStartDate(item.startDate ? new Date(item.startDate.toDate()) : '');
    setEndDate(item.endDate ? new Date(item.endDate.toDate()) : '');
    setShowEduUpdateModal(true);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.crossImgView}
        onPress={() => navigation.goBack()}>
        <Image
          style={styles.crossImg}
          source={require('../../images/cross.png')}
        />
      </TouchableOpacity>

      <FlatList
        data={[1, 1, 1]}
        renderItem={({index}) => {
          return (
            <>
              {index == 0 && (
                <>
                  <View style={styles.headingView}>
                    <Text style={styles.heading}>Education</Text>
                    <TouchableOpacity onPress={() => setShowEduModal(true)}>
                      <Image
                        style={styles.plusImg}
                        source={require('../../images/add.png')}
                      />
                    </TouchableOpacity>
                  </View>

                  {eduList && eduList.length > 0 ? (
                    <FlatList
                      data={eduList}
                      renderItem={({item, index}) => {
                        return (
                          <>
                            <View style={styles.listView}>
                              <Image
                                style={styles.experience}
                                source={require('../../images/education.png')}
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

                              <TouchableOpacity
                                style={{
                                  position: 'absolute',
                                  right: moderateScale(40),
                                  bottom: 0,
                                }}
                                onPress={() => {
                                  openUpdateModal(item);
                                  setEduId(item.id);
                                }}>
                                <Image
                                  style={styles.bin}
                                  source={require('../../images/pen.png')}
                                />
                              </TouchableOpacity>

                              <TouchableOpacity
                                style={{
                                  position: 'absolute',
                                  right: moderateScale(10),
                                  bottom: 0,
                                }}
                                onPress={() => deleteExp(item.id)}>
                                <Image
                                  style={styles.bin}
                                  source={require('../../images/trash.png')}
                                />
                              </TouchableOpacity>
                            </View>

                            <View style={styles.seperator}></View>

                            <View
                              style={{
                                marginBottom:
                                  expList.length - 1 == index
                                    ? moderateVerticalScale(20)
                                    : moderateVerticalScale(5),
                              }}></View>
                          </>
                        );
                      }}
                    />
                  ) : null}
                </>
              )}

              {index == 1 && (
                <View>
                  <View style={styles.headingView}>
                    <Text style={styles.heading}>Skills</Text>
                    <TouchableOpacity onPress={() => setShowSkillModal(true)}>
                      <Image
                        style={styles.plusImg}
                        source={require('../../images/add.png')}
                      />
                    </TouchableOpacity>
                  </View>

                  {skillList && skillList.length > 0 ? (
                    <FlatList
                      data={skillList}
                      renderItem={({item, index}) => {
                        return (
                          <>
                            <View style={styles.listView}>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                }}>
                                <Text style={styles.listText}>
                                  {item.skill}
                                </Text>
                              </View>
                              <TouchableOpacity
                                onPress={() =>
                                  deleteSkill(item.id, item.skill)
                                }>
                                <Image
                                  style={styles.bin}
                                  source={require('../../images/trash.png')}
                                />
                              </TouchableOpacity>
                            </View>

                            <View style={styles.seperator}></View>

                            <View
                              style={{
                                marginBottom:
                                  skillList.length - 1 == index
                                    ? moderateVerticalScale(20)
                                    : moderateVerticalScale(5),
                              }}></View>
                          </>
                        );
                      }}
                    />
                  ) : null}
                </View>
              )}

              {index == 2 && (
                <View>
                  <View style={styles.headingView}>
                    <Text style={styles.heading}>Experience</Text>
                    <TouchableOpacity onPress={() => setShowExpModal(true)}>
                      <Image
                        style={styles.plusImg}
                        source={require('../../images/add.png')}
                      />
                    </TouchableOpacity>
                  </View>

                  {expList && expList.length > 0 ? (
                    <FlatList
                      data={expList}
                      renderItem={({item, index}) => {
                        return (
                          <>
                            <View style={styles.listView}>
                              <Image
                                style={styles.experience}
                                source={require('../../images/career1.png')}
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

                              <TouchableOpacity
                                style={{
                                  position: 'absolute',
                                  right: moderateScale(10),
                                  top: 0,
                                }}
                                onPress={() => deleteExp(item.id)}>
                                <Image
                                  style={styles.bin}
                                  source={require('../../images/trash.png')}
                                />
                              </TouchableOpacity>
                            </View>

                            <View style={styles.seperator}></View>

                            <View
                              style={{
                                marginBottom:
                                  expList.length - 1 == index
                                    ? moderateVerticalScale(20)
                                    : moderateVerticalScale(5),
                              }}></View>
                          </>
                        );
                      }}
                    />
                  ) : null}
                </View>
              )}
            </>
          );
        }}
      />

      <Modal
        style={{margin: 0}}
        isVisible={showSkillModal}
        onBackButtonPress={() => setShowSkillModal(false)}
        onBackdropPress={() => setShowSkillModal(false)}
        backdropOpacity={0.3}>
        <View style={styles.SkillModal}>
          <View style={styles.headerView}>
            <Text style={styles.headerText}>Add Skills</Text>
            <TouchableOpacity onPress={() => setShowSkillModal(false)}>
              <Image
                style={styles.cross}
                source={require('../../images/cross.png')}
              />
            </TouchableOpacity>
          </View>

          <TextInput
            value={skill}
            onChangeText={text => setSkill(text)}
            style={styles.input}
            placeholder="Enter Skill Name"
            placeholderTextColor={'#999'}
          />

          <TouchableOpacity
            style={styles.Btn}
            onPress={() => {
              setShowSkillModal(false);
              addSkill();
              updateUsersSkill();
            }}>
            <Text style={styles.btnText}>Submit Skill</Text>
          </TouchableOpacity>
        </View>
      </Modal>
      <Modal
        style={{margin: 0}}
        isVisible={showExpModal}
        onBackButtonPress={() => setShowExpModal(false)}
        onBackdropPress={() => setShowExpModal(false)}
        backdropOpacity={0.3}>
        <View style={styles.SkillModal}>
          <View style={styles.headerView}>
            <Text style={styles.headerText}>Add Experience</Text>
            <TouchableOpacity onPress={() => setShowExpModal(false)}>
              <Image
                style={styles.cross}
                source={require('../../images/cross.png')}
              />
            </TouchableOpacity>
          </View>

          <TextInput
            value={jobTitle}
            onChangeText={text => setJobTitle(text)}
            style={styles.input}
            placeholder="Enter Job Title"
            placeholderTextColor={'#999'}
          />

          <TextInput
            value={company}
            onChangeText={text => setCompany(text)}
            style={styles.input}
            placeholder="Enter Company Name"
            placeholderTextColor={'#999'}
          />
          <TouchableOpacity onPress={() => setOpenStartDate(true)}>
            <TextInput
              style={styles.input}
              placeholder="Start Date"
              placeholderTextColor={'#999'}
              value={startDate ? startDate.toLocaleDateString() : ''}
              editable={false}
            />
          </TouchableOpacity>

          {/* Date Picker Modal for Start Date */}
          <DatePicker
            modal
            open={openStartDate}
            date={startDate}
            mode="date"
            onConfirm={date => {
              setOpenStartDate(false);
              setStartDate(date);
            }}
            onCancel={() => setOpenStartDate(false)}
          />

          <TouchableOpacity onPress={() => setOpenEndDate(true)}>
            <TextInput
              style={styles.input}
              placeholder="End Date"
              placeholderTextColor={'#999'}
              value={endDate ? endDate.toLocaleDateString() : ''}
              editable={false}
            />
          </TouchableOpacity>

          {/* Date Picker Modal for End Date */}
          <DatePicker
            modal
            open={openEndDate}
            date={endDate}
            mode="date"
            onConfirm={date => {
              setOpenEndDate(false);
              setEndDate(date);
            }}
            onCancel={() => setOpenEndDate(false)}
          />

          <TouchableOpacity
            style={styles.Btn}
            onPress={() => {
              setShowExpModal(false);
              addExp();
            }}>
            <Text style={styles.btnText}>Submit Experience</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      <Modal
        style={{margin: 0}}
        isVisible={showEduModal}
        onBackButtonPress={() => setShowEduModal(false)}
        onBackdropPress={() => setShowEduModal(false)}
        backdropOpacity={0.3}>
        <View style={styles.SkillModal}>
          <View style={styles.headerView}>
            <Text style={styles.headerText}>Add Education</Text>
            <TouchableOpacity onPress={() => setShowEduModal(false)}>
              <Image
                style={styles.cross}
                source={require('../../images/cross.png')}
              />
            </TouchableOpacity>
          </View>

          <TextInput
            value={institute}
            onChangeText={text => setInstitute(text)}
            style={styles.input}
            placeholder="Enter Institute Name"
            placeholderTextColor={'#999'}
          />

          <TextInput
            value={degree}
            onChangeText={text => setDegree(text)}
            style={styles.input}
            placeholder="Degree/Program"
            placeholderTextColor={'#999'}
          />

          <TextInput
            value={grade}
            onChangeText={text => setGrade(text)}
            style={styles.input}
            placeholder="Grade/CGPA"
            placeholderTextColor={'#999'}
          />
          <TouchableOpacity onPress={() => setOpenStartDate(true)}>
            <TextInput
              style={styles.input}
              placeholder="Start Date"
              placeholderTextColor={'#999'}
              value={startDate ? startDate.toLocaleDateString() : ''}
              editable={false}
            />
          </TouchableOpacity>

          {/* Date Picker Modal for Start Date */}
          <DatePicker
            modal
            open={openStartDate}
            date={startDate}
            mode="date"
            onConfirm={date => {
              setOpenStartDate(false);
              setStartDate(date);
            }}
            onCancel={() => setOpenStartDate(false)}
          />

          <TouchableOpacity onPress={() => setOpenEndDate(true)}>
            <TextInput
              style={styles.input}
              placeholder="End Date"
              placeholderTextColor={'#999'}
              value={endDate ? endDate.toLocaleDateString() : ''}
              editable={false}
            />
          </TouchableOpacity>

          {/* Date Picker Modal for End Date */}
          <DatePicker
            modal
            open={openEndDate}
            date={endDate}
            mode="date"
            onConfirm={date => {
              setOpenEndDate(false);
              setEndDate(date);
            }}
            onCancel={() => setOpenEndDate(false)}
          />

          <TouchableOpacity
            style={styles.Btn}
            onPress={() => {
              setShowEduModal(false);
              addEdu();
            }}>
            <Text style={styles.btnText}>Submit Education</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      <Modal
        style={{margin: 0}}
        isVisible={showEduUpdateModal}
        onBackButtonPress={() => {
          setShowEduUpdateModal(false);
          setInstitute('');
          setDegree('');
          setGrade('');
          setStartDate(new Date());
          setEndDate(new Date());
        }}
        onBackdropPress={() => {
          setShowEduUpdateModal(false);
          setInstitute('');
          setDegree('');
          setGrade('');
          setStartDate(new Date());
          setEndDate(new Date());
        }}
        backdropOpacity={0.3}>
        <View style={styles.SkillModal}>
          <View style={styles.headerView}>
            <Text style={styles.headerText}>Update Education</Text>
            <TouchableOpacity
              onPress={() => {
                setShowEduUpdateModal(false);
                setInstitute('');
                setDegree('');
                setGrade('');
                setStartDate(new Date());
                setEndDate(new Date());
              }}>
              <Image
                style={styles.cross}
                source={require('../../images/cross.png')}
              />
            </TouchableOpacity>
          </View>

          <TextInput
            value={institute}
            onChangeText={text => setInstitute(text)}
            style={styles.input}
            placeholder="Enter Institute Name"
            placeholderTextColor={'#999'}
          />

          <TextInput
            value={degree}
            onChangeText={text => setDegree(text)}
            style={styles.input}
            placeholder="Degree/Program"
            placeholderTextColor={'#999'}
          />

          <TextInput
            value={grade}
            onChangeText={text => setGrade(text)}
            style={styles.input}
            placeholder="Grade/CGPA"
            placeholderTextColor={'#999'}
          />
          <TouchableOpacity onPress={() => setOpenStartDate(true)}>
            <TextInput
              style={styles.input}
              placeholder="Start Date"
              placeholderTextColor={'#999'}
              value={
                startDate
                  ? startDate.toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })
                  : ''
              }
              editable={false}
            />
          </TouchableOpacity>

          {/* Date Picker Modal for Start Date */}
          <DatePicker
            modal
            open={openStartDate}
            date={startDate}
            mode="date"
            onConfirm={date => {
              setOpenStartDate(false);
              setStartDate(date);
            }}
            onCancel={() => setOpenStartDate(false)}
          />

          <TouchableOpacity onPress={() => setOpenEndDate(true)}>
            <TextInput
              style={styles.input}
              placeholder="End Date"
              placeholderTextColor={'#999'}
              value={
                endDate
                  ? endDate.toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })
                  : ''
              }
              editable={false}
            />
          </TouchableOpacity>

          {/* Date Picker Modal for End Date */}
          <DatePicker
            modal
            open={openEndDate}
            date={endDate}
            mode="date"
            onConfirm={date => {
              setOpenEndDate(false);
              setEndDate(date);
            }}
            onCancel={() => setOpenEndDate(false)}
          />

          <TouchableOpacity
            style={styles.Btn}
            onPress={() => {
              setShowEduUpdateModal(false);
              updateEdu();
              setInstitute('');
              setDegree('');
              setGrade('');
              setStartDate(new Date());
              setEndDate(new Date());
            }}>
            <Text style={styles.btnText}>Submit Education</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

export default UserInfo;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  crossImgView: {
    padding: moderateScale(15),
  },
  crossImg: {
    width: scale(30),
    height: scale(30),
  },
  headingView: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: moderateVerticalScale(20),
    marginBottom: moderateVerticalScale(20),
  },
  heading: {
    fontSize: moderateScale(20),
    color: BLACK,
    fontWeight: '600',
  },
  plusImg: {
    width: scale(18),
    height: scale(18),
  },
  SkillModal: {
    width: '100%',
    paddingBottom: moderateVerticalScale(20),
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
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: moderateVerticalScale(10),
  },
  cross: {
    width: scale(24),
    height: scale(24),
  },
  headerText: {
    color: BLACK,
    fontSize: moderateScale(17),
    fontWeight: '500',
  },
  seperator: {
    width: '90%',
    alignSelf: 'center',
    height: verticalScale(0.5),
    backgroundColor: '#ccc',
    marginTop: moderateVerticalScale(10),
    marginBottom: moderateVerticalScale(10),
  },
  input: {
    width: '90%',
    height: verticalScale(40),
    alignSelf: 'center',
    borderWidth: moderateScale(1),
    borderColor: BLACK,
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(20),
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: moderateScale(10),
    paddingRight: moderateScale(10),
    color: BLACK,
  },
  Btn: {
    width: '90%',
    height: verticalScale(40),
    alignSelf: 'center',
    backgroundColor: BLACK,
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    color: WHITE,
    fontSize: moderateScale(15),
    fontWeight: '500',
  },
  listView: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: moderateScale(10),
  },
  bin: {
    width: scale(18),
    height: scale(18),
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
});
