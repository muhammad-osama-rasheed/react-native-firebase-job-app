import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {
  Avatar,
  Bubble,
  GiftedChat,
  InputToolbar,
  Send,
} from 'react-native-gifted-chat';

import {useIsFocused, useNavigation, useRoute} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import {BG_COLOR, BLACK} from '../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';

const UserMsg = () => {
  const route = useRoute();
  const [messages, setMessages] = useState([]);
  const navigation = useNavigation();

  const capitalize = string => {
    const words = string.split(' ');
    const newWords = words.map(
      word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
    );
    return newWords.join(' ');
  };

  useEffect(() => {
    const subscriber = firestore()
      .collection('chats')
      .doc(route.params.userId + route.params.data.employer.id)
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
    const myMsg = {
      ...msg,
      sendBy: route.params.userId,
      sendTo: route.params.data.employer.id,
      createdAt: Date.parse(msg.createdAt),
    };
    setMessages(previousMessages => GiftedChat.append(previousMessages, myMsg));

    firestore()
      .collection('chats')
      .doc('' + route.params.userId + route.params.data.employer.id)
      .collection('messages')
      .add(myMsg);

    firestore()
      .collection('chats')
      .doc('' + route.params.data.employer.id + route.params.userId)
      .collection('messages')
      .add(myMsg);

    firestore().collection('employerMsg').doc(route.params.data.id).update({
      text: msg.text,
      time: firestore.FieldValue.serverTimestamp(),
    });
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.headerView}>
        <TouchableOpacity
          style={styles.backbtnView}
          onPress={() => navigation.goBack()}>
          <Image
            style={styles.back}
            source={require('../../images/backarrow.png')}
          />
        </TouchableOpacity>
        <Text style={styles.headerText}>
          {capitalize(route.params.data.employer.name)}
        </Text>
      </View>
      <GiftedChat
        messages={messages}
        onSend={messages => onSend(messages)}
        user={{
          _id: route.params.userId,
        }}
        renderAvatar={props => {
          return (
            <View>
              {route.params.data.employerGender &&
              route.params.data.employerGender == 'male' ? (
                <Image
                  source={
                    route.params.img && route.params.img != null
                      ? {uri: route.params.img}
                      : require('../../images/man1.png')
                  }
                  style={{
                    width: scale(25),
                    height: scale(25),
                    borderRadius: moderateScale(30),
                    marginLeft: moderateScale(10),
                  }}
                />
              ) : route.params.data.employerGender &&
                route.params.data.employerGender == 'female' ? (
                <Image
                  source={
                    route.params.img && route.params.img != null
                      ? {uri: route.params.img}
                      : require('../../images/women.png')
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
                  source={
                    route.params.img && route.params.img != null
                      ? {uri: route.params.img}
                      : require('../../images/defaultprofile.png')
                  }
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
                source={require('../../images/send.png')}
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

export default UserMsg;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  headerView: {
    width: '100%',
    height: verticalScale(50),
    padding: moderateScale(15),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backbtnView: {
    position: 'absolute',
    left: moderateScale(10),
  },
  back: {
    width: scale(25),
    height: scale(25),
  },
  headerText: {
    color: BLACK,
    fontSize: moderateScale(18),
    fontWeight: '500',
  },
  sendIcon: {
    width: scale(20),
    height: scale(20),
    marginRight: moderateScale(20),
  },
  contentContainer: {
    color: 'black',
  },
});
