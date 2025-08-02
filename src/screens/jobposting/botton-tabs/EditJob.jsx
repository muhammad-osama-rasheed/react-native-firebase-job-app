import {
  Image,
  Keyboard,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, BLACK} from '../../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import CustomInput from '../../../components/CustomInput';
import CustomDropDown from '../../../components/CustomDropDown';
import CustomSolidButton from '../../../components/CustomSolidButton';
import {useNavigation, useRoute} from '@react-navigation/native';
import {FlatList, ScrollView} from 'react-native-gesture-handler';
import {skills} from '../../../utils/Skills';
import Modal from 'react-native-modal';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import Loader from '../../../components/Loader';

const EditJob = () => {
  const route = useRoute();

  const [jobTitle, setJobTitle] = useState(route.params.data.jobTitle);
  const [badJobTitle, setBadJobTitle] = useState('');
  const [jobDesc, setJobDesc] = useState(route.params.data.jobDesc);
  const [badJobDesc, setBadJobDesc] = useState('');
  const [experience, setExperience] = useState(route.params.data.experience);
  const [badExperience, setBadExperience] = useState('');
  const [salary, setSalary] = useState(route.params.data.salary);
  const [badSalary, setBadSalary] = useState('');
  const [company, setCompany] = useState(route.params.data.company);
  const [badCompany, setBadCompany] = useState('');
  const [loading, setLoading] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState('Select Category');
  const [badJobCategory, setBadJobCategory] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('Select Skill');
  const [badJobSkill, setBadJobSkill] = useState('');

  const [categoryModal, setCategoryModal] = useState(false);
  const [skillsModal, setSkillsModal] = useState(false);

  const navigation = useNavigation();

  useEffect(() => {
    skills.map((item, index) => {
      if (route.params.data.category == item.category) {
        setSelectedCategory(index);
        item.keywords.map(item => {
          if (route.params.data.skill == item[0]) {
            setSelectedSkill(item[0]);
          }
        });
      }
    });
  }, []);

  const validation = () => {
    let expRegex = /^\d+$/;
    let validJobTitle = false;
    let validJobDesc = false;
    let validExperience = false;
    let validSalary = false;
    let validCompany = false;
    let validCategory = false;
    let validSkill = false;

    if (jobTitle == '') {
      validJobTitle = false;
      setBadJobTitle('Please Enter Job Title');
    } else if (jobTitle != '') {
      validJobTitle = true;
      setBadJobTitle('');
    }

    if (jobDesc == '') {
      validJobDesc = false;
      setBadJobDesc('Please Enter Job Description');
    } else if (jobDesc != '' && jobDesc.length < 20) {
      validJobDesc = false;
      setBadJobDesc('Please Enter Job Description Min 20 Characters');
    } else if (jobDesc != '' && jobDesc.length >= 20) {
      validJobDesc = true;
      setBadJobDesc('');
    }

    if (selectedCategory == 'Select Category') {
      validCategory = false;
      setBadJobCategory('Please Select Valid Job Category');
    } else if (selectedCategory != 'Select Category') {
      validCategory = true;
      setBadJobCategory('');
    }

    if (selectedSkill == 'Select Skill') {
      validSkill = false;
      setBadJobSkill('Please Select Valid Job Skill');
    } else if (selectedSkill != 'Select Skill') {
      validSkill = true;
      setBadJobSkill('');
    }

    if (experience == '') {
      validExperience = false;
      setBadExperience('Please Enter required Experience');
    } else if (experience != '' && experience.length > 2) {
      validExperience = false;
      setBadExperience('Please Enter a valid Experience');
    } else if (
      experience != '' &&
      experience.length < 3 &&
      !experience.match(expRegex)
    ) {
      validExperience = false;
      setBadExperience('Please Enter a valid Experience');
    } else if (
      experience != '' &&
      experience.length < 3 &&
      experience.match(expRegex)
    ) {
      validExperience = true;
      setBadExperience('');
    }

    if (salary == '') {
      validSalary = false;
      setBadSalary('Please Enter a Salary');
    } else if (salary != '' && !salary.match(expRegex)) {
      validSalary = false;
      setBadSalary('Please Enter a valid Salary');
    } else if (salary != '' && salary.match(expRegex)) {
      validSalary = true;
      setBadSalary('');
    }

    if (company == '') {
      validCompany = false;
      setBadCompany('Please Enter Company Name');
    } else if (company != '') {
      validCompany = true;
      setBadCompany('');
    }

    return (
      validJobTitle &&
      validJobDesc &&
      validCategory &&
      validSkill &&
      validExperience &&
      validSalary &&
      validCompany
    );
  };

  const UpdateJob = async () => {
    Keyboard.dismiss();
    try {
      const id = await AsyncStorage.getItem('EMPLOYERID');
      const name = await AsyncStorage.getItem('NAME');
      const email = await AsyncStorage.getItem('EMAIL');

      setLoading(true);

      await firestore()
        .collection('jobs')
        .doc(route.params.data.id)
        .update({
          postedBy: {
            id,
            name,
            email,
          },
          jobTitle: jobTitle.toLowerCase(),
          jobDesc,
          experience,
          salary,
          company,
          category:
            selectedCategory == 'Select Category'
              ? 'No Category'
              : skills[selectedCategory].category,
          skill: selectedSkill,
        });

      setLoading(false);
      setJobTitle('');
      setJobDesc('');
      setExperience('');
      setCompany('');
      setSalary('');
      setSelectedCategory('Select Category');
      setSelectedSkill('Select Skill');

      Toast.show({
        type: 'success',
        text1: 'Job Posted Successfully',
        text2: 'The job has been posted successfully.',
      });

      navigation.goBack();
    } catch (error) {
      setLoading(false);
      console.error(error.message);
      Toast.show({
        type: 'error',
        text1: 'Job Posting Failed',
        text2: 'There was an issue posting your job. Please try again!',
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView keyboardShouldPersistTaps={'always'}>
        <View style={styles.headerView}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image
              style={styles.crossImage}
              source={require('../../../images/cross.png')}
            />
          </TouchableOpacity>
          <Text style={styles.headerText}>Edit Job</Text>
        </View>

        <CustomInput
          value={jobTitle}
          onChangeText={text => setJobTitle(text)}
          title={'Job Title'}
          placeholder={'ex. Web Development'}
          bad={badJobTitle != '' ? true : false}
        />
        {badJobTitle && <Text style={styles.errorMessage}>{badJobTitle}</Text>}
        <CustomInput
          value={jobDesc}
          onChangeText={text => setJobDesc(text)}
          title={'Job Description'}
          placeholder={'ex. this is a Web Development job.'}
          bad={badJobDesc != '' ? true : false}
        />
        {badJobDesc && <Text style={styles.errorMessage}>{badJobDesc}</Text>}

        <CustomInput
          value={experience}
          onChangeText={text => setExperience(text)}
          title={'Experience'}
          placeholder={'ex. required experience 1 year'}
          keyboardType={'number-pad'}
          bad={badExperience != '' ? true : false}
        />
        {badExperience && (
          <Text style={styles.errorMessage}>{badExperience}</Text>
        )}

        <CustomInput
          value={salary}
          onChangeText={text => setSalary(text)}
          title={'Salary'}
          placeholder={'ex. 80K - 100K PKR'}
          keyboardType={'number-pad'}
          bad={badSalary != '' ? true : false}
        />
        {badSalary && <Text style={styles.errorMessage}>{badSalary}</Text>}

        <CustomDropDown
          title={'Category'}
          placeholder={
            selectedCategory == 'Select Category'
              ? 'Select Category'
              : skills[selectedCategory].category
          }
          onClick={() => setCategoryModal(true)}
          bad={badJobCategory != '' ? true : false}
        />
        {badJobCategory && (
          <Text style={styles.errorMessage}>{badJobCategory}</Text>
        )}

        <CustomDropDown
          title={'Skills'}
          placeholder={selectedSkill}
          onClick={() => setSkillsModal(true)}
          bad={badJobSkill != '' ? true : false}
        />
        {badJobSkill && <Text style={styles.errorMessage}>{badJobSkill}</Text>}

        <CustomInput
          value={company}
          onChangeText={text => setCompany(text)}
          title={'Company'}
          placeholder={'ex. Company Name '}
          bad={badCompany != '' ? true : false}
        />
        {badCompany && <Text style={styles.errorMessage}>{badCompany}</Text>}

        <CustomSolidButton
          title={'Update Job'}
          onClick={() => {
            if (validation()) {
              UpdateJob();
            }
          }}
        />
      </ScrollView>

      <Modal
        style={{margin: 0}}
        isVisible={categoryModal}
        backdropOpacity={0.3}
        animationIn="slideInDown"
        animationOut="slideOutUp"
        onBackButtonPress={() => setCategoryModal(false)}
        onBackdropPress={() => setCategoryModal(false)}>
        <View style={styles.modalMainView}>
          <View style={styles.modalHeaderView}>
            <Text style={styles.modalHeaderText}>Select Category</Text>
            <TouchableOpacity onPress={() => setCategoryModal(false)}>
              <Image
                source={require('../../../images/cross.png')}
                style={styles.modalHeaderCrossImage}
              />
            </TouchableOpacity>
          </View>

          <FlatList
            data={skills}
            renderItem={({item, index}) => {
              return (
                <>
                  <TouchableOpacity
                    style={styles.modalListingView}
                    onPress={() => {
                      setSelectedCategory(index);
                      setCategoryModal(false);
                    }}>
                    <View style={{flexDirection: 'row'}}>
                      <Image
                        source={require('../../../images/tick.png')}
                        style={styles.modalTickImage}
                      />
                      <Text
                        style={[
                          styles.modalItemsText,
                          {
                            marginBottom:
                              skills.length - 1 == index
                                ? moderateVerticalScale(40)
                                : moderateVerticalScale(5),
                          },
                        ]}>
                        {item.category}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  <View style={styles.itemSeperator}></View>
                </>
              );
            }}
          />
        </View>
      </Modal>

      <Modal
        style={{margin: 0}}
        isVisible={skillsModal}
        backdropOpacity={0.3}
        animationIn="slideInDown"
        animationOut="slideOutUp"
        onBackButtonPress={() => setSkillsModal(false)}
        onBackdropPress={() => setSkillsModal(false)}>
        <View style={styles.modalMainView}>
          <View style={styles.modalHeaderView}>
            <Text style={styles.modalHeaderText}>Select Skill</Text>
            <TouchableOpacity onPress={() => setSkillsModal(false)}>
              <Image
                source={require('../../../images/cross.png')}
                style={styles.modalHeaderCrossImage}
              />
            </TouchableOpacity>
          </View>

          <FlatList
            data={
              selectedCategory == 'Select Category'
                ? skills[0].keywords
                : skills[selectedCategory].keywords
            }
            renderItem={({item, index}) => {
              return (
                <>
                  <TouchableOpacity
                    style={styles.modalListingView}
                    onPress={() => {
                      setSelectedSkill(item[0]);
                      setSkillsModal(false);
                    }}>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      <Image
                        source={require('../../../images/dot.png')}
                        style={styles.modalDotImage}
                      />
                      <Text
                        style={[
                          styles.modalItemsText,
                          {
                            marginBottom:
                              skills.length - 1 == index
                                ? moderateVerticalScale(40)
                                : moderateVerticalScale(5),
                          },
                        ]}>
                        {item[0]}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  <View style={styles.itemSeperator}></View>
                </>
              );
            }}
          />
        </View>
      </Modal>
      <Loader visible={loading} />
    </SafeAreaView>
  );
};

export default EditJob;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  headerView: {
    width: '90%',
    height: verticalScale(45),
    alignSelf: 'center',
    flexDirection: 'row',
    marginTop: moderateVerticalScale(20),
    alignItems: 'center',
  },
  headerText: {
    fontSize: moderateScale(22),
    fontWeight: '600',
    color: BLACK,
    marginLeft: moderateScale(10),
    opacity: 0.8,
  },
  crossImage: {
    width: scale(26),
    height: scale(26),
  },

  modalMainView: {
    width: '100%',
    height: '80%',
    backgroundColor: BG_COLOR,
    position: 'absolute',
    top: 0,
    borderBottomLeftRadius: moderateScale(10),
    borderBottomRightRadius: moderateScale(10),
  },

  modalHeaderView: {
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalHeaderText: {
    color: BLACK,
    fontSize: moderateScale(18),
    fontWeight: '600',
    opacity: 0.8,
  },
  modalHeaderCrossImage: {
    width: scale(25),
    height: scale(25),
  },
  modalListingView: {
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
    paddingLeft: moderateScale(10),
    paddingRight: moderateScale(10),
  },
  modalItemsText: {
    color: BLACK,
    fontSize: moderateScale(15),
    opacity: 0.8,
    marginLeft: moderateScale(20),
  },
  itemSeperator: {
    width: '90%',
    height: 1,
    alignSelf: 'center',
    backgroundColor: 'lightgrey',
    marginTop: moderateVerticalScale(10),
  },
  modalTickImage: {
    width: scale(14),
    height: scale(14),
  },
  modalDotImage: {
    width: scale(10),
    height: scale(10),
  },
  errorMessage: {
    marginLeft: moderateScale(25),
    color: 'red',
  },
});
