import {Alert, Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import {BG_COLOR, BLACK} from '../../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import CustomInput from '../../../components/CustomInput';
import CustomSolidButton from '../../../components/CustomSolidButton';
import CustomBorderButton from '../../../components/CustomBorderButton';
import {useNavigation} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import Loader from '../../../components/Loader';
import AsyncStorage from '@react-native-async-storage/async-storage';

const JobSeekerLogin = () => {
  const [email, setEmail] = useState('');
  const [badEmail, setBadEmail] = useState('');

  const [password, setPassword] = useState('');
  const [badPassword, setBadPassword] = useState('');

  const [loading, setLoading] = useState(false);

  const [secureEntry, setSecureEntry] = useState(true);

  const navigation = useNavigation();

  const validation = () => {
    let emailRegex = /^[a-z0-9._%+-]+@[a-z0-9]+\.[a-z]{2,}$/;
    let validEmail = true;
    let validPassword = true;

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

    if (password == '') {
      validPassword = false;
      setBadPassword('Please Enter a Password.');
    } else if (password != '' && password.length < 6) {
      validPassword = false;
      setBadPassword('Please Enter Min 6 Characters.');
    } else if (password != '' && password.length >= 6) {
      validPassword = true;
      setBadPassword('');
    }

    return validEmail && validPassword;
  };

  const handleLogin = async () => {
    setLoading(true);
    await firestore()
      .collection('users')
      .where('email', '==', email)
      .get()
      .then(data => {
        setLoading(false);
        // console.log('Data: ', data.docs);
        if (data.docs.length > 0) {
          data.docs.forEach(item => {
            if (item.data().password == password) {
              setBadEmail('');
              setBadPassword('');
              saveUserData(
                item.id,
                item.data().email,
                item.data().name,
                item.data().gender,
                item.data().profileImage,
                item.data().contact,
              );
            } else {
              setBadPassword('Wrong Password');
            }
          });
        } else {
          setBadEmail('No User exist with this Email');
        }
      })
      .catch(error => {
        setLoading(false);
        console.error('Error: ', error.message);
      });
  };

  const saveUserData = async (id, email, name, gender, url, contact) => {
    await AsyncStorage.setItem('NAME', name);
    await AsyncStorage.setItem('EMAIL', email);
    await AsyncStorage.setItem('GENDER', gender);
    await AsyncStorage.setItem('USERID', id);
    await AsyncStorage.setItem('USERTYPE', 'user');

    if (url) {
      await AsyncStorage.setItem('PROFILE_IMAGE', url);
    }
    await AsyncStorage.setItem('CONTACT', contact);
    navigation.navigate('Main');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image
        style={styles.logo}
        source={require('../../../images/jobconnect.png')}
      />
      <Text style={styles.title}>Login</Text>
      <CustomInput
        value={email}
        onChangeText={text => setEmail(text)}
        title={'Email'}
        placeholder={'abc@gmail.com'}
        bad={badEmail != '' ? true : false}
      />
      {badEmail && <Text style={styles.errorMessage}>{badEmail}</Text>}

      <View>
        <CustomInput
          value={password}
          onChangeText={text => setPassword(text)}
          title={'Password'}
          placeholder={'******'}
          bad={badPassword != '' ? true : false}
          secureTextEntry={secureEntry}
        />
        <TouchableOpacity
          style={styles.eyeView}
          onPressIn={() => setSecureEntry(false)}
          onPressOut={() => setSecureEntry(true)}>
          <Image
            style={styles.eye}
            source={
              secureEntry
                ? require('../../../images/seen.png')
                : require('../../../images/hide.png')
            }
          />
        </TouchableOpacity>
      </View>
      {badPassword && <Text style={styles.errorMessage}>{badPassword}</Text>}
      <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
      <CustomSolidButton
        title={'Login'}
        onClick={() => {
          if (validation()) {
            handleLogin();
          }
        }}
      />
      <CustomBorderButton
        title={'Create Account'}
        onClick={() => navigation.navigate('JobSeekerSignup')}
      />
      <Loader visible={loading} />
    </SafeAreaView>
  );
};

export default JobSeekerLogin;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  logo: {
    width: scale(80),
    height: scale(80),
    alignSelf: 'center',
    marginTop: moderateVerticalScale(40),
  },
  title: {
    fontSize: moderateScale(25),
    alignSelf: 'center',
    color: BLACK,
    fontWeight: '500',
    marginTop: moderateVerticalScale(40),
    marginBottom: moderateVerticalScale(10),
  },
  forgotPasswordText: {
    alignSelf: 'flex-end',
    marginRight: moderateScale(25),
    marginTop: moderateVerticalScale(10),
    color: BLACK,
    fontSize: moderateScale(15),
    fontWeight: '500',
    marginBottom: moderateVerticalScale(10),
  },
  errorMessage: {
    marginLeft: moderateScale(25),
    color: 'red',
  },
  eye: {
    width: scale(14),
    height: scale(14),
  },
  eyeView: {
    position: 'absolute',
    right: moderateScale(10),
    top: moderateVerticalScale(37),
    paddingRight: moderateScale(25),
  },
});
