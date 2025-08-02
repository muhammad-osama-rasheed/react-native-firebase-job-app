import {
  Image,
  Keyboard,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, BLACK, WHITE} from '../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import DocumentPicker from 'react-native-document-picker';
import {useIsFocused, useNavigation, useRoute} from '@react-navigation/native';
import CustomInput from '../../components/CustomInput';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ScrollView} from 'react-native-gesture-handler';
import CustomSolidButton from '../../components/CustomSolidButton';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import Toast from 'react-native-toast-message';
import Loader from '../../components/Loader';
import RNFS from 'react-native-fs';

const AppliedJob = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const [badName, setBadName] = useState('');
  const [badEmail, setBadEmail] = useState('');
  const [badCover, setBadCover] = useState('');
  const [badLinkedIn, setBadLinkedIn] = useState('');
  const [badGit, setBadGit] = useState('');
  const [badPortfolio, setBadPortfolio] = useState('');
  const [badAvailability, setBadAvailability] = useState('');
  const [badDocument, setBadDocument] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [cover, setCover] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [git, setGit] = useState('');
  const [portfolio, setPortfolio] = useState('');
  const [availability, setAvailability] = useState('');
  const [document, setDocument] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    userLocalData();
  }, []);

  const userLocalData = async () => {
    const userName = await AsyncStorage.getItem('NAME');
    const userEmail = await AsyncStorage.getItem('EMAIL');

    if (userName) {
      setName(userName);
    } else {
      setName('');
    }

    if (userEmail) {
      setEmail(userEmail);
    } else {
      setEmail('');
    }
  };

  const validation = () => {
    let nameRegex = /^[A-Za-z]+([ -][A-Za-z]+)*$/;
    let emailRegex = /^[a-z0-9._%+-]+@[a-z0-9]+\.[a-z]{2,}$/;
    const urlRegex =
      /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}\/?.*$/;
    let validName = true;
    let validEmail = true;
    let validCover = true;
    let validLinkedIn = true;
    let validGit = true;
    let validPortfolio = true;
    let validAvailability = true;
    let validResume = true;

    if (name == '') {
      setBadName('Please Enter a Name.');
      validName = false;
    } else if (name != '' && name.length < 3) {
      validName = false;
      setBadName('Please Enter a Valid Name.');
    } else if (
      name != '' &&
      name.length >= 3 &&
      !name.toString().match(nameRegex)
    ) {
      validName = false;
      setBadName('Please Enter a Valid Name.');
    } else if (
      name != '' &&
      name.length >= 3 &&
      name.toString().match(nameRegex)
    ) {
      validName = true;
      setBadName('');
    }

    if (email == '') {
      validEmail = false;
      setBadEmail('Please Enter an Email.');
    } else if (email != '' && !email.toString().match(emailRegex)) {
      setBadEmail('Please Enter a Valid Email.');
      validEmail = false;
    } else if (email != '' && email.toString().match(emailRegex)) {
      setBadEmail('');
      validEmail = true;
    }

    if (cover != '' && cover.length < 80) {
      validCover = false;
      setBadCover('Please Write a brief Cover letter');
    } else {
      validCover = true;
      setBadCover('');
    }

    if (linkedin != '' && !linkedin.toString().match(urlRegex)) {
      validLinkedIn = false;
      setBadLinkedIn('Please enter a valid url.');
    } else {
      validLinkedIn = true;
      setBadLinkedIn('');
    }

    if (git != '' && !git.toString().match(urlRegex)) {
      validGit = false;
      setBadGit('Please enter a valid url.');
    } else {
      validGit = true;
      setBadGit('');
    }

    if (portfolio != '' && !portfolio.toString().match(urlRegex)) {
      validPortfolio = false;
      setBadPortfolio('Please enter a valid url.');
    } else {
      validPortfolio = true;
      setBadPortfolio('');
    }

    if (availability != '' && availability.trim().length === 0) {
      validAvailability = false;
      setBadAvailability('Please enter valid availability information.');
    } else {
      validAvailability = true;
      setBadAvailability('');
    }

    if (document == '') {
      validResume = false;
      setBadDocument('Please upload your resume.');
    } else {
      validResume = true;
      setBadDocument('');
    }

    return (
      validName &&
      validEmail &&
      validCover &&
      validLinkedIn &&
      validPortfolio &&
      validGit &&
      validAvailability &&
      validResume
    );
  };

  const openDocument = async () => {
    try {
      const doc = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.pdf],
      });

      setDocument(doc);
      console.log(doc);
    } catch (error) {
      if (DocumentPicker.isCancel(error)) {
        console.log(error);
      } else {
        console.log(error);
      }
    }
  };

  const handleApply = async () => {
    try {
      setLoading(true);
      if (!document || !document.uri || !document.name) {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Resume is missing or invalid.',
        });
        setLoading(false);
        return;
      }

      const userId = await AsyncStorage.getItem('USERID');
      const gender = await AsyncStorage.getItem('GENDER');
      const profileImage = await AsyncStorage.getItem('PROFILE_IMAGE');
      const contact = await AsyncStorage.getItem('CONTACT');

      const fileContent = await RNFS.readFile(document.uri, 'base64');

      const reference = storage().ref(document.name);
      // const pathToFile = document.uri;

      await reference.putString(fileContent, 'base64', {
        contentType: 'application/pdf',
      });

      const url = await storage().ref(document.name).getDownloadURL();

      await firestore()
        .collection('appliedJobs')
        .add({
          candidateDetails: {
            name,
            email,
            userId,
            gender,
            contact,
            profileImage: profileImage ? profileImage : null,
          },
          jobDetails: {
            ...route.params.data,
          },
          resume: url,
          coverLetter: cover ? cover : 'N/A',
          linkedin: linkedin ? linkedin : 'N/A',
          gitHub: git ? git : 'N/A',
          portfolio: portfolio ? portfolio : 'N/A',
          availability: availability ? availability : 'N/A',
          time: firestore.FieldValue.serverTimestamp(),
        });
      Toast.show({
        type: 'success',
        text1: 'Congratulations!',
        text2: 'Your application has been sent. Best of luck!',
      });
      setLoading(false);
      navigation.goBack();
    } catch (error) {
      setLoading(false);
      console.log('Error:', error.message);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to apply. Please Try again.',
      });
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView keyboardShouldPersistTaps={'always'}>
        <TouchableOpacity
          style={styles.crossImgView}
          onPress={() => navigation.goBack()}>
          <Image
            source={require('../../images/cross.png')}
            style={styles.crossImg}
          />
        </TouchableOpacity>

        <CustomInput
          value={name}
          onChangeText={text => setName(text)}
          title={'Name'}
          placeholder={'ex. abc'}
          bad={badName != '' ? true : false}
        />
        {badName && <Text style={styles.errorMessage}>{badName}</Text>}

        <CustomInput
          value={email}
          onChangeText={text => setEmail(text)}
          title={'Email'}
          placeholder={'ex. abc@gmail.com'}
          bad={badEmail != '' ? true : false}
        />
        {badEmail && <Text style={styles.errorMessage}>{badEmail}</Text>}

        <View
          style={[
            styles.input,
            {borderColor: badDocument != '' ? 'red' : '#9e9e9e'},
          ]}>
          <Text style={[styles.title, {color: 'black'}]}>Resume</Text>
          <TouchableOpacity
            style={styles.resumeBtn}
            onPress={() => openDocument()}>
            {document != '' ? (
              <Text style={[styles.resumeBtnText, {color: 'black'}]}>
                {document.name}
              </Text>
            ) : (
              <Text style={styles.resumeBtnText}>Upload Resume (PDF)</Text>
            )}

            <Image
              style={styles.uploadImg}
              source={require('../../images/upload.png')}
            />
          </TouchableOpacity>
        </View>
        {badDocument && <Text style={styles.errorMessage}>{badDocument}</Text>}

        <CustomInput
          value={cover}
          onChangeText={text => setCover(text)}
          title={'Cover Letter (Optional)'}
          placeholder={'ex. Enter a brief cover letter...'}
          inputHeight={true}
          justify={true}
          bad={badCover != '' ? true : false}
        />
        {badCover && <Text style={styles.errorMessage}>{badCover}</Text>}

        <CustomInput
          value={linkedin}
          onChangeText={text => setLinkedin(text)}
          title={'LinkedIn (Optional)'}
          placeholder={'Enter your Linkedin Profile link'}
          bad={badLinkedIn != '' ? true : false}
        />
        {badLinkedIn && <Text style={styles.errorMessage}>{badLinkedIn}</Text>}

        <CustomInput
          value={git}
          onChangeText={text => setGit(text)}
          title={'GitHub (Optional)'}
          placeholder={'Enter your GitHub Profile link'}
          bad={badGit != '' ? true : false}
        />
        {badGit && <Text style={styles.errorMessage}>{badGit}</Text>}

        <CustomInput
          value={portfolio}
          onChangeText={text => setPortfolio(text)}
          title={'Portfolio (Optional)'}
          placeholder={'Enter your Portfolio URL'}
          bad={badPortfolio != '' ? true : false}
        />
        {badPortfolio && (
          <Text style={styles.errorMessage}>{badPortfolio}</Text>
        )}

        <CustomInput
          value={availability}
          onChangeText={text => setAvailability(text)}
          title={'Availabilty (Optional)'}
          placeholder={'Enter your availability (e.g., Monday)'}
          bad={badAvailability != '' ? true : false}
        />
        {badAvailability && (
          <Text style={styles.errorMessage}>{badAvailability}</Text>
        )}

        <CustomSolidButton
          title={'Apply'}
          onClick={() => {
            Keyboard.dismiss();
            if (validation()) {
              handleApply();
            }
          }}
        />
        <View style={{marginTop: moderateVerticalScale(40)}}></View>
        <Loader visible={loading} />
      </ScrollView>
    </View>
  );
};

export default AppliedJob;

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
  input: {
    width: '90%',
    padding: moderateScale(15),
    alignSelf: 'center',
    borderWidth: 0.4,
    marginTop: moderateVerticalScale(20),
    borderRadius: moderateScale(10),
    paddingLeft: moderateScale(10),
    paddingRight: moderateScale(10),
    justifyContent: 'center',
  },
  title: {
    alignSelf: 'flex-start',
    marginLeft: moderateScale(20),
    position: 'absolute',
    top: -moderateVerticalScale(10),
    color: BLACK,
    backgroundColor: BG_COLOR,
    paddingLeft: moderateScale(10),
    paddingRight: moderateScale(10),
  },
  resumeBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: moderateScale(10),
  },
  resumeBtnText: {
    fontSize: moderateScale(13),
    color: '#9e9e9e',
  },
  uploadImg: {
    width: scale(20),
    height: scale(20),
  },
  errorMessage: {
    marginLeft: moderateScale(25),
    color: 'red',
  },
});
