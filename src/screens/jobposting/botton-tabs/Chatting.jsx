import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {FlatList} from 'react-native-gesture-handler';
import ImageModal from '../../../components/ImageModal';
import {BG_COLOR, BLACK} from '../../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const Chatting = () => {
  const isFocused = useIsFocused();
  const [data, setData] = useState('');
  const [id, setId] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [item, setItem] = useState('');
  const [isFirstLoad, setIsFirstLoad] = useState(true);
  const [loading, setLoading] = useState(false);
  const [isLogin, setIsLogin] = useState(null);
  const navigation = useNavigation();

  useEffect(() => {
    fectchMsgList();
  }, [isFocused]);

  const fectchMsgList = async () => {
    try {
      setLoading(true);
      const id = await AsyncStorage.getItem('EMPLOYERID');

      if (id) {
        setId(id);
      } else {
        setId('');
      }

      const data = await firestore()
        .collection('employerMsg')
        .where('employer.id', '==', id)
        .where('isSend', '==', true)
        .get();

      const doc = data.docs.map(item => {
        return {
          msgId: item.id,
          ...item.data(),
        };
      });

      const sortedDoc = doc.sort((a, b) => b.time - a.time); // Descending order
      setData(sortedDoc);
      // setData(doc);
      // console.log(doc);

      setLoading(false);
      setIsFirstLoad(false);
    } catch (error) {
      console.log('Error: ', error.message);
    }
  };

  const capital = string => {
    const splitedWords = string.split(' ').slice(0, 3).join(' ');
    const word = splitedWords
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');

    return word;
  };

  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

  return (
    <View style={styles.container}>
      {loading && isFirstLoad ? (
        <FlatList
          data={[1, 1, 1, 1, 1, 1, 1, 1]}
          renderItem={() => {
            return (
              <>
                <View style={styles.msgView}>
                  <ShimmerPlaceholder style={styles.profileImage} />
                  <View style={{width: '80%'}}>
                    <ShimmerPlaceholder
                      style={[styles.name, {borderRadius: moderateScale(10)}]}
                    />
                    <ShimmerPlaceholder
                      style={[
                        styles.text,
                        {
                          borderRadius: moderateScale(10),
                          marginTop: moderateVerticalScale(5),
                          width: '60%',
                        },
                      ]}
                    />
                  </View>
                  <ShimmerPlaceholder
                    style={[
                      styles.chatImage,
                      {borderRadius: moderateScale(30)},
                    ]}
                  />
                </View>
                <View style={styles.sepeartor}></View>
              </>
            );
          }}
        />
      ) : data && data.length > 0 ? (
        <FlatList
          data={data}
          renderItem={({item, index}) => {
            return (
              <>
                <TouchableOpacity
                  style={styles.msgView}
                  onPress={() =>
                    navigation.navigate('EmployerMsg', {
                      data: item,
                      employerId: id,
                      img: item.candidate.profileImage,
                    })
                  }>
                  {item.candidate.gender &&
                  item.candidate.gender.toLowerCase() == 'male' ? (
                    <TouchableOpacity
                      onPress={() => {
                        setItem(item);
                        setShowModal(true);
                      }}>
                      <Image
                        source={
                          item.candidate.profileImage &&
                          item.candidate.profileImage != null
                            ? {uri: item.candidate.profileImage}
                            : require('../../../images/man2.png')
                        }
                        style={styles.profileImage}
                      />
                    </TouchableOpacity>
                  ) : item.candidate.gender &&
                    item.candidate.gender.toLowerCase() == 'female' ? (
                    <TouchableOpacity
                      onPress={() => {
                        setItem(item);
                        setShowModal(true);
                      }}>
                      <Image
                        source={
                          item.candidate.profileImage &&
                          item.candidate.profileImage != null
                            ? {uri: item.candidate.profileImage}
                            : require('../../../images/girl.png')
                        }
                        style={styles.profileImage}
                      />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      onPress={() => {
                        setItem(item);
                        setShowModal(true);
                      }}>
                      <Image
                        source={require('../../../images/defaultprofile.png')}
                        style={styles.profileImage}
                      />
                    </TouchableOpacity>
                  )}

                  <View style={{width: '80%'}}>
                    <Text style={styles.name}>
                      {capital(item.candidate.name)}
                    </Text>
                    <Text
                      numberOfLines={1}
                      ellipsizeMode="tail"
                      style={styles.text}>
                      {item.text}
                    </Text>
                  </View>

                  <Image
                    source={require('../../../images/chat.png')}
                    style={styles.chatImage}
                  />
                </TouchableOpacity>
                <View style={styles.sepeartor}></View>
              </>
            );
          }}
        />
      ) : (
        !isFirstLoad && (
          <View>
            <Text style={styles.heading}>No Messages Sent to Users Yet</Text>
            <Text style={styles.desc}>
              You haven't sent any messages to users so far. Keep engaging with
              potential candidates and start communicating with them for better
              opportunities.
            </Text>
          </View>
        )
      )}

      <ImageModal
        showModal={showModal}
        setShowModal={setShowModal}
        item={item}
      />
    </View>
  );
};

export default Chatting;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  msgView: {
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: scale(35),
    height: scale(35),
    borderRadius: moderateScale(50),
    resizeMode: 'contain',
  },
  name: {
    width: '90%',
    color: BLACK,
    fontSize: moderateScale(14),
    marginLeft: moderateScale(10),
    fontWeight: '500',
  },
  text: {
    width: '90%',
    fontSize: moderateScale(12),
    color: 'grey',
    marginLeft: moderateScale(10),
    fontWeight: '500',
  },
  chatImage: {
    width: scale(20),
    height: scale(20),
  },
  sepeartor: {
    width: '100%',
    height: verticalScale(0.6),
    backgroundColor: '#F5F5F5',
    marginTop: moderateVerticalScale(10),
  },
  heading: {
    width: '90%',
    fontSize: moderateScale(25),
    alignSelf: 'center',
    color: BLACK,
    fontWeight: '600',
    opacity: 0.8,
    marginTop: moderateScale(100),
    textAlign: 'center',
  },
  desc: {
    width: '80%',
    alignSelf: 'center',
    fontSize: moderateScale(15),
    textAlign: 'center',
    marginTop: moderateVerticalScale(10),
    color: BLACK,
    marginBottom: moderateVerticalScale(10),
    opacity: 0.6,
  },
  headerView: {
    width: '100%',
    height: verticalScale(45),
    flexDirection: 'row',
    padding: moderateScale(10),
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerText: {
    color: BLACK,
    fontSize: moderateScale(18),
    fontWeight: '600',
    textAlign: 'center',
  },
});
