import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {Bubble, GiftedChat, InputToolbar, Send} from 'react-native-gifted-chat';
import {BG_COLOR, BLACK} from '../../../utils/Colors';
import {useNavigation, useRoute} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';

const Message = () => {
  const route = useRoute();
  const [gender, setGender] = useState('');
  const [messages, setMessages] = useState([]);

  const navigation = useNavigation();

  const fetchLocalGender = () => {
    const userGender = route.params.data.candidateDetails.gender.toLowerCase();
    if (userGender) {
      setGender(userGender);
    } else {
      setGender('');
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

  useEffect(() => {
    fetchLocalGender();
    const subscriber = firestore()
      .collection('chats')
      .doc(route.params.employerId + route.params.data.candidateDetails.userId)
      .collection('messages')
      .orderBy('createdAt', 'desc');

    const unsubscribe = subscriber.onSnapshot(querysnapshot => {
      const allmessages = querysnapshot.docs.map(item => {
        return {...item._data};
      });
      setMessages(allmessages);
    });

    return () => unsubscribe();
  }, []);

  const onSend = useCallback(async (messages = []) => {
    const msg = messages[0];
    console.log(msg);
    const myMsg = {
      ...msg,
      sendBy: route.params.employerId,
      sendTo: route.params.data.candidateDetails.userId,
      createdAt: Date.parse(msg.createdAt),
    };
    setMessages(previousMessages => GiftedChat.append(previousMessages, myMsg));

    firestore()
      .collection('chats')
      .doc(
        '' +
          route.params.employerId +
          route.params.data.candidateDetails.userId,
      )
      .collection('messages')
      .add(myMsg);

    firestore()
      .collection('chats')
      .doc(
        '' +
          route.params.data.candidateDetails.userId +
          route.params.employerId,
      )
      .collection('messages')
      .add(myMsg);

    const employerGender = await AsyncStorage.getItem('GENDER');
    let lowerGender = '';
    if (employerGender) {
      lowerGender = employerGender.toLowerCase();
    }

    firestore()
      .collection('employerMsg')
      .doc(
        '' +
          route.params.employerId +
          route.params.data.candidateDetails.userId,
      )
      .set({
        isSend: true,
        employerProfile: await AsyncStorage.getItem('PROFILE_IMAGE'),
        text: msg.text,
        employer: route.params.data.jobDetails.postedBy,
        candidate: route.params.user,
        employerGender: lowerGender,
        time: firestore.FieldValue.serverTimestamp(),
      });
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.headerView}>
        <TouchableOpacity
          style={styles.backBtnView}
          onPress={() => navigation.goBack()}>
          <Image
            style={styles.backImg}
            source={require('../../../images/backarrow.png')}
          />
        </TouchableOpacity>

        <Text style={styles.headerText}>
          {capitalizedName(route.params.data.candidateDetails.name)}
        </Text>
      </View>

      <GiftedChat
        messages={messages}
        onSend={messages => onSend(messages)}
        user={{
          _id: route.params.employerId,
        }}
        renderAvatar={props => {
          return (
            <View>
              {gender && gender == 'male' ? (
                <Image
                  source={
                    route.params.image && route.params.image != null
                      ? {uri: route.params.image}
                      : require('../../../images/man2.png')
                  }
                  style={{
                    width: scale(25),
                    height: scale(25),
                    borderRadius: moderateScale(30),
                    marginLeft: moderateScale(10),
                  }}
                />
              ) : gender && gender == 'female' ? (
                <Image
                  source={
                    route.params.image && route.params.image != null
                      ? {uri: route.params.image}
                      : require('../../../images/girl.png')
                  }
                  style={{
                    width: scale(25),
                    height: scale(25),
                    borderRadius: moderateScale(30),
                    marginLeft: moderateScale(10),
                  }}
                />
              ) : (
                <Image
                  source={require('../../../images/defaultprofile.png')}
                  style={{
                    width: scale(25),
                    height: scale(25),
                    borderRadius: moderateScale(30),
                    marginLeft: moderateScale(10),
                  }}
                />
              )}
            </View>
          );
        }}
        textInputStyle={styles.contentContainer}
        renderInputToolbar={props => {
          return (
            <InputToolbar
              {...props}
              containerStyle={{
                width: '90%',
                alignSelf: 'center',
                borderColor: '#9e9e9e',
                borderWidth: 0.3,
                borderRadius: moderateScale(30),
                marginTop: moderateVerticalScale(10),
                marginBottom: moderateVerticalScale(10),
              }}
            />
          );
        }}
        renderSend={props => {
          return (
            <Send
              {...props}
              containerStyle={{
                justifyContent: 'center',
              }}>
              <Image
                style={styles.sendIcon}
                source={require('../../../images/send.png')}
              />
            </Send>
          );
        }}
        renderBubble={props => {
          return (
            <Bubble
              {...props}
              wrapperStyle={{right: {backgroundColor: 'black'}}}
            />
          );
        }}
      />
    </View>
  );
};

export default Message;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  sendIcon: {
    width: scale(20),
    height: scale(20),
    marginRight: moderateScale(20),
  },
  contentContainer: {
    color: 'black',
  },
  headerView: {
    width: '100%',
    height: verticalScale(45),
    flexDirection: 'row',
    padding: moderateScale(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnView: {
    position: 'absolute',
    left: moderateScale(10),
  },

  backImg: {
    width: scale(20),
    height: scale(20),
  },
  headerText: {
    color: BLACK,
    fontSize: moderateScale(18),
    fontWeight: '600',
    textAlign: 'center',
  },
});
