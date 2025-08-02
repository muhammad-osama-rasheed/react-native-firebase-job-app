import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useIsFocused, useNavigation, useRoute} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import {BG_COLOR, BLACK} from '../../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {FlatList} from 'react-native-gesture-handler';
import AppliedJobModal from '../../../components/AppliedJobModal';

const EmployerAppliedJobs = () => {
  const route = useRoute();
  const isFocused = useIsFocused();
  const navigation = useNavigation();
  const [applyData, setApplyData] = useState('');

  useEffect(() => {
    AppliedJobsData();
  }, [isFocused]);

  const AppliedJobsData = async () => {
    try {
      const response = await firestore()
        .collection('appliedJobs')
        .where('jobDetails.id', '==', route.params.data.id)
        .get();

      const data = response.docs.map(item => {
        return {
          id: item.id,
          ...item.data(),
        };
      });

      const updatedData = data.map(item => ({
        ...item,
        jobDetails: {
          ...item.jobDetails,
          jobTitle: capitalizeWords(item.jobDetails.jobTitle),
        },
        candidateDetails: {
          ...item.candidateDetails,
          name: capitalizeWords(item.candidateDetails.name),
        },
      }));

      setApplyData(updatedData);
      // console.log(data);
    } catch (error) {
      console.error('Error: ', error.message);
    }
  };

  const capitalizeWords = text => {
    const words = text.split(' ');
    const capitalized = words.map(
      word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
    );
    return capitalized.join(' ');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.crossImgBtn}
        onPress={() => navigation.goBack()}>
        <Image
          source={require('../../../images/cross.png')}
          style={styles.crossImg}
        />
      </TouchableOpacity>

      <FlatList
        data={applyData}
        renderItem={({item, index}) => {
          return (
            <View style={styles.appliesAppliListView}>
              <View style={styles.topView}>
                <Text
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  style={styles.title}>
                  {item.jobDetails.jobTitle}
                </Text>

                <TouchableOpacity
                  style={styles.viewDetailsBtn}r
                  onPress={() =>
                    navigation.navigate('JobApplicationDetails', {
                      data: item,
                    })
                  }>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Image
                      style={styles.viewImg}
                      source={require('../../../images/viewDetails.png')}
                    />
                    <Text style={styles.text}>Details</Text>
                  </View>
                </TouchableOpacity>
              </View>
              <Text style={styles.name}>
                Applied by: {item.candidateDetails.name}
              </Text>
              <Text style={styles.name}>
                Candidate Email: {item.candidateDetails.email}
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
};

export default EmployerAppliedJobs;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  crossImgBtn: {
    marginTop: moderateVerticalScale(15),
    marginLeft: moderateScale(15),
    marginBottom: moderateVerticalScale(5),
  },
  crossImg: {
    width: scale(30),
    height: scale(30),
  },
  appliesAppliListView: {
    width: '90%',
    paddingBottom: moderateVerticalScale(10),
    alignSelf: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(10),
  },
  title: {
    width: '70%',
    color: BLACK,
    fontSize: moderateScale(14),
    fontWeight: '700',
    opacity: 0.8,
  },
  name: {
    width: '90%',
    color: BLACK,
    alignSelf: 'center',
    marginTop: moderateVerticalScale(5),
    fontSize: moderateScale(12),
    fontWeight: '600',
    opacity: 0.7,
  },
  viewDetailsBtn: {
    width: '25%',
    height: verticalScale(20),
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: '#9e9e9e',
    paddingLeft: moderateScale(10),
    paddingLeft: moderateScale(10),
    borderRadius: moderateScale(10),
  },
  viewImg: {
    width: scale(12),
    height: scale(12),
  },
  text: {
    fontSize: moderateScale(11),
    marginLeft: moderateScale(5),
    color: BLACK,
    fontWeight: '500',
  },
  topView: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'space-between',
    marginTop: moderateVerticalScale(10),
  },
});
