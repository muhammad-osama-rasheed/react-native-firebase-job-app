import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import NoLoginComponents from '../../../components/NoLoginComponents';
import {BG_COLOR, BLACK} from '../../../utils/Colors';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {FlatList} from 'react-native-gesture-handler';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import ImageModalForUserScreen from '../../../components/ImageModalForUserScreen';

const Inbox = () => {
  const [appliedData, SetAppliedData] = useState('');
  const [id, setId] = useState('');
  const [item, setItem] = useState('');
  const [isLogin, setIsLogin] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const isFocused = useIsFocused();
  const navigation = useNavigation();
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  useEffect(() => {
    fetchEmployerMsg();
  }, [isFocused]);

  useEffect(() => {
    userLocalData();
  }, [isFocused]);

  const userLocalData = async () => {
    const id = await AsyncStorage.getItem('USERID');
    const type = await AsyncStorage.getItem('USERTYPE');

    if (id != null && type != null) {
      if (type == 'user') {
        setIsLogin(true);
      }
    } else {
      setIsLogin(false);
    }
  };

  const fetchEmployerMsg = async () => {
    try {
      setLoading(true);
      const userId = await AsyncStorage.getItem('USERID');

      if (userId) {
        setId(userId);
      } else {
        setId('');
      }

      const res = await firestore()
        .collection('employerMsg')
        .where('candidate.id', '==', userId)
        .where('isSend', '==', true)
        .get();

      const docs = res.docs.map(item => {
        return {
          id: item.id,
          ...item.data(),
        };
      });

      const sortedDoc = docs.sort((a, b) => b.time - a.time); // Descending order
      SetAppliedData(sortedDoc);

      // SetAppliedData(docs);
      // console.log(docs);
      setLoading(false);
      setIsFirstLoad(false);
    } catch (error) {
      setLoading(false);
      setIsFirstLoad(false);
      console.error(error.message);
    }
  };

  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

  return (
    <View style={styles.container}>
      {isLogin && loading && isFirstLoad ? (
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
      ) : isLogin && appliedData && appliedData.length > 0 ? (
        <FlatList
          data={appliedData}
          renderItem={({item, index}) => {
            return (
              <>
                <TouchableOpacity
                  style={styles.msgView}
                  onPress={() =>
                    navigation.navigate('UserMsg', {
                      data: item,
                      userId: id,
                      img: item.employerProfile,
                    })
                  }>
                  {item.employerGender &&
                  item.employerGender.toLowerCase() == 'male' ? (
                    <TouchableOpacity
                      onPress={() => {
                        setItem(item);
                        setShowModal(true);
                      }}>
                      <Image
                        source={
                          item.employerProfile && item.employerProfile != null
                            ? {uri: item.employerProfile}
                            : require('../../../images/man1.png')
                        }
                        style={styles.profileImage}
                      />
                    </TouchableOpacity>
                  ) : item.employerGender &&
                    item.employerGender.toLowerCase() == 'female' ? (
                    <TouchableOpacity
                      onPress={() => {
                        setItem(item);
                        setShowModal(true);
                      }}>
                      <Image
                        source={
                          item.employerProfile && item.employerProfile != null
                            ? {uri: item.employerProfile}
                            : require('../../../images/women.png')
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
                    <Text style={styles.name}>{item.employer.name}</Text>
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
        isLogin && (
          <View>
            <Text style={styles.heading}>No Messages from Recruiters Yet</Text>
            <Text style={styles.desc}>
              You haven't received any messages from recruiters so far. Keep
              checking for updates or visit regularly to ensure you stay
              informed about potential opportunities.
            </Text>
          </View>
        )
      )}

      {!isLogin && appliedData.length < 1 && isLogin != null && (
        <NoLoginComponents
          heading={'No New Messages Yet'}
          desc={
            'Log in to start receiving important updates and messages from potential employers. Stay informed about your job applications and opportunities.'
          }
        />
      )}

      <ImageModalForUserScreen
        showModal={showModal}
        setShowModal={setShowModal}
        item={item}
      />
    </View>
  );
};

export default Inbox;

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
    color: BLACK,
    fontSize: moderateScale(14),
    marginLeft: moderateScale(10),
    fontWeight: '500',
  },
  text: {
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
});
