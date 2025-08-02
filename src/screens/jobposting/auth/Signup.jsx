import {
  Alert,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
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
import {ScrollView} from 'react-native-gesture-handler';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import Loader from '../../../components/Loader';

const Signup = () => {
  const [name, setName] = useState('');
  const [badName, setBadName] = useState('');

  const [email, setEmail] = useState('');
  const [badEmail, setBadEmail] = useState('');

  const [contact, setContact] = useState('');
  const [badContact, setBadContact] = useState('');

  const [company, setCompany] = useState('');
  const [badCompany, setBadCompany] = useState('');

  const [address, setAddress] = useState('');
  const [badAddress, setBadAddress] = useState('');

  const [gender, setGender] = useState('');
  const [badGender, setBadGender] = useState('');

  const [password, setPassword] = useState('');
  const [badPassword, setBadPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [accountCreated, setAccountCreated] = useState(false);

  const [secureEntry, setSecureEntry] = useState(true);

  const navigation = useNavigation();

  const validation = () => {
    let nameRegex = /^[A-Za-z]+([ -][A-Za-z]+)*$/;
    let emailRegex = /^[a-z0-9._%+-]+@[a-z0-9]+\.[a-z]{2,}$/;
    let contactRegex = /^\d+$/;
    let validName = true;
    let validEmail = true;
    let validContact = true;
    let validCompany = true;
    let validAddress = true;
    let validPassword = true;
    let validGender = false;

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

    if (company == '') {
      validCompany = false;
      setBadCompany('Please Enter a Company.');
    } else if (company != '') {
      validCompany = true;
      setBadCompany('');
    }

    if (address == '') {
      validAddress = false;
      setBadAddress('Please Enter an Address.');
    } else if (address != '') {
      validAddress = true;
      setBadAddress('');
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

    return (
      validName &&
      validEmail &&
      validContact &&
      validAddress &&
      validCompany &&
      validPassword
    );
  };

  const handleSignup = async () => {
    setLoading(true);

    await firestore()
      .collection('employers')
      .add({
        name,
        email,
        contact,
        gender,
        company,
        address,
        password,
      })
      .then(() => {
        setName(''),
          setEmail(''),
          setContact(''),
          setCompany(''),
          setGender(''),
          setAddress(''),
          setPassword('');
        setLoading(false);
        setAccountCreated(true);
        setTimeout(() => {
          navigation.navigate('Login');
        }, 3000);
      })
      .catch(error => {
        setLoading(false);
        console.error('Error', error.message);
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      {!accountCreated ? (
        <ScrollView>
          <Image
            style={styles.logo}
            source={require('../../../images/jobconnect.png')}
          />
          <Text style={styles.title}>Create Account</Text>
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

          <CustomInput
            value={company}
            onChangeText={text => setCompany(text)}
            title={'Company Name'}
            placeholder={'ex. abcCompany'}
            bad={badCompany != '' ? true : false}
          />
          {badCompany && <Text style={styles.errorMessage}>{badCompany}</Text>}
          <CustomInput
            value={address}
            onChangeText={text => setAddress(text)}
            title={'Address'}
            placeholder={'ex. Karachi'}
            bad={badAddress != '' ? true : false}
            secureTextEntry={secureEntry}
          />
          {badAddress && <Text style={styles.errorMessage}>{badAddress}</Text>}

          <View>
            <CustomInput
              value={password}
              onChangeText={text => setPassword(text)}
              title={'Password'}
              placeholder={'******'}
              bad={badPassword != '' ? true : false}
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
          {badPassword && (
            <Text style={styles.errorMessage}>{badPassword}</Text>
          )}
          <CustomSolidButton
            title={'Signup'}
            onClick={() => {
              if (validation()) {
                handleSignup();
              }
            }}
          />
          <CustomBorderButton
            title={'Login'}
            onClick={() => navigation.navigate('Login')}
          />
          <View style={{marginBottom: moderateVerticalScale(20)}}></View>
          <Loader visible={loading} />
        </ScrollView>
      ) : (
        <View style={styles.checkImageView}>
          <Image
            style={styles.checkImage}
            source={require('../../../images/check.png')}
          />
          <Text style={styles.checkText}>Account Created Successfully!</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default Signup;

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
  errorMessage: {
    marginLeft: moderateScale(25),
    color: 'red',
  },
  checkImageView: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkImage: {
    width: scale(60),
    height: scale(60),
  },
  checkText: {
    marginTop: moderateVerticalScale(20),
    color: BLACK,
    fontSize: moderateScale(18),
    fontWeight: '600',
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
