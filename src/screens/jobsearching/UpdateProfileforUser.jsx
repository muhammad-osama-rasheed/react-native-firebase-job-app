import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, BLACK} from '../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

import {useIsFocused, useNavigation} from '@react-navigation/native';
import {ScrollView} from 'react-native-gesture-handler';
import firestore from '@react-native-firebase/firestore';
import CustomInput from '../../components/CustomInput';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomHeader from '../../components/CustomHeader';
import Loader from '../../components/Loader';
import CustomSolidButton from '../../components/CustomSolidButton';

const UpdateProfileforUser = () => {
  const [name, setName] = useState('');
  const [badName, setBadName] = useState('');

  const [email, setEmail] = useState('');
  const [badEmail, setBadEmail] = useState('');

  const [contact, setContact] = useState('');
  const [badContact, setBadContact] = useState('');

  const [gender, setGender] = useState('');
  const [badGender, setBadGender] = useState('');

  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();

  const validation = () => {
    let nameRegex = /^[A-Za-z]+([ -][A-Za-z]+)*$/;
    let emailRegex = /^[a-z0-9._%+-]+@[a-z0-9]+\.[a-z]{2,}$/;
    let contactRegex = /^\d+$/;
    let validName = true;
    let validEmail = true;
    let validContact = true;
    let validGender = true;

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

    if (contact == '') {
      validContact = false;
      setBadContact('Please Enter a Contact.');
    } else if (contact != '' && contact.length < 11) {
      validContact = false;
      setBadContact('Please Enter a Valid Contact.');
    } else if (
      contact != '' &&
      contact.length >= 11 &&
      !contact.match(contactRegex)
    ) {
      validContact = false;
      setBadContact('Please Enter a Valid Contact.');
    } else if (
      contact != '' &&
      contact.length >= 11 &&
      contact.match(contactRegex)
    ) {
      validContact = true;
      setBadContact('');
    }

    if (gender != undefined) {
      const LowerCaseGender = gender.toLowerCase();
      if (gender == '') {
        validGender = false;
        setBadGender('Please Enter your Gender.');
      } else if (
        gender != '' &&
        LowerCaseGender != 'male' &&
        LowerCaseGender != 'female'
      ) {
        validGender = false;
        setBadGender('Gender must male or female.');
      } else {
        validGender = true;
        setBadGender('');
      }
    }

    return validName && validEmail && validContact && validGender;
  };

  const updateUser = async () => {
    setLoading(true);

    const id = await AsyncStorage.getItem('USERID');

    await firestore()
      .collection('users')
      .doc(id)
      .update({
        name,
        email,
        contact,
        gender,
      })
      .then(async () => {
        await AsyncStorage.setItem('GENDER', gender);
        await AsyncStorage.setItem('NAME', name);

        setLoading(false);

        navigation.goBack();
      })
      .catch(error => {
        setLoading(false);
        console.error('Error', error.message);
      });
  };

  const getUserData = async () => {
    const userEmail = await AsyncStorage.getItem('EMAIL');

    firestore()
      .collection('users')
      .where('email', '==', userEmail)
      .get()
      .then(res => {
        res.docs.forEach(item => {
          setName(item.data().name);
          setEmail(item.data().email);
          setContact(item.data().contact);
          setGender(item.data().gender);
        });
      });
  };

  useEffect(() => {
    getUserData();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerView}>
        <TouchableOpacity
          style={styles.crossImgBtn}
          onPress={() => navigation.goBack()}>
          <Image
            style={styles.cross}
            source={require('../../images/cross.png')}
          />
        </TouchableOpacity>
        <Text style={styles.editText}>Edit Profile</Text>
      </View>

      <View style={{marginBottom: moderateVerticalScale(20)}}></View>

      <ScrollView>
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
        <CustomInput
          value={contact}
          onChangeText={text => setContact(text)}
          title={'Contact'}
          placeholder={'+92 3** *******'}
          bad={badContact != '' ? true : false}
        />
        {badContact && <Text style={styles.errorMessage}>{badContact}</Text>}

        <CustomInput
          value={gender}
          onChangeText={text => setGender(text)}
          title={'Gender'}
          placeholder={'ex. male or female'}
          bad={badGender != '' ? true : false}
        />
        {badGender && <Text style={styles.errorMessage}>{badGender}</Text>}

        <CustomSolidButton
          title={'Update Profile'}
          onClick={() => {
            if (validation()) {
              updateUser();
            }
          }}
        />

        <Loader visible={loading} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default UpdateProfileforUser;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },

  headerView: {
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateScale(15),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  crossImgBtn: {
    position: 'absolute',
    left: 0,
  },

  cross: {
    width: scale(25),
    height: scale(25),
  },

  editText: {
    fontSize: moderateScale(18),
    color: BLACK,
    fontWeight: '600',
  },

  errorMessage: {
    marginLeft: moderateScale(25),
    color: 'red',
  },
});
