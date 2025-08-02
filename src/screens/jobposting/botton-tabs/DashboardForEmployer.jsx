import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, BLACK, WHITE} from '../../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {FlatList} from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';
import DeleteModal from '../../../components/DeleteModal';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const DashboardForEmployer = () => {
  const [jobs, setJobs] = useState([]);
  const isFocused = useIsFocused();
  const [selectedItem, setSelectedItem] = useState('');
  const [confirmationModal, setConfirmationModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [appliedJobs, setAppliedJobs] = useState(true);
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  const navigation = useNavigation();

  // useEffect(() => {
  //   getJobs();
  // }, []);

  useEffect(() => {
    getJobs();
  }, [isFocused]);

  const getJobs = async () => {
    setLoading(true);
    const id = await AsyncStorage.getItem('EMPLOYERID');

    firestore()
      .collection('jobs')
      .where('postedBy.id', '==', id)
      .get()
      .then(async data => {
        let temp = [];
        data.docs.forEach(item => {
          temp.push({id: item.id, ...item.data()});
        });
        await AsyncStorage.setItem('JOBSLENGTH', temp.length + '');

        setJobs(temp);
        // console.log(temp);

        setLoading(false);
        setIsFirstLoad(false);
      })

      .catch(error => {
        console.log(error.message);
      });
  };

  const deleteJob = async () => {
    try {
      setLoading(true);
      await firestore().collection('jobs').doc(selectedItem).delete();

      getJobs();

      setLoading(false);
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Job Deleted Successfully!',
      });
      setSelectedItem('');
    } catch (error) {
      setLoading(false);
      Toast.show({
        type: 'success',
        text1: 'Failed to Delete a Job.',
      });
    }
  };

  const capital = string => {
    const words = string.split(' ');

    const capitalWrods = words.map(
      item => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase(),
    );

    return capitalWrods.join(' ');
  };

  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

  return (
    <SafeAreaView style={styles.container}>
      {/* <Text style={styles.heading}>JobConnet</Text> */}
      {loading && isFirstLoad && (
        <View>
          <FlatList
            data={[1, 2, 3]}
            contentContainerStyle={{paddingBottom: moderateVerticalScale(40)}}
            renderItem={({index, data = [1, 2, 3]}) => {
              return (
                <View
                  style={[
                    styles.shimmerView,
                    {
                      marginBottom:
                        data.length - 1 == index
                          ? moderateVerticalScale(20)
                          : '',
                    },
                  ]}>
                  <ShimmerPlaceholder
                    style={[styles.shimmer, {width: '70%'}]}
                  />
                  <ShimmerPlaceholder
                    style={[styles.shimmer, {width: '90%'}]}
                  />
                  <ShimmerPlaceholder
                    style={[styles.shimmer, {width: '50%'}]}
                  />
                  <ShimmerPlaceholder
                    style={[styles.shimmer, {width: '70%'}]}
                  />
                  <ShimmerPlaceholder
                    style={[styles.shimmer, {width: '60%'}]}
                  />
                  <View style={styles.btnView}>
                    <ShimmerPlaceholder style={styles.btnShimmer} />
                    <ShimmerPlaceholder style={styles.btnShimmer} />
                    <ShimmerPlaceholder style={styles.btnShimmer} />
                  </View>
                </View>
              );
            }}
          />
        </View>
      )}

      {jobs.length > 0 ? (
        <FlatList
          data={jobs}
          renderItem={({item, index}) => {
            return (
              <View
                style={[
                  styles.jobPosterView,
                  {
                    marginBottom:
                      jobs.length - 1 == index
                        ? moderateVerticalScale(30)
                        : moderateVerticalScale(5),
                  },
                ]}>
                <Text style={styles.title}>{capital(item.jobTitle)}</Text>
                <Text style={styles.desc}>Description: {item.jobDesc}</Text>
                <Text style={styles.jobItemText}>Company: {item.company}</Text>
                <Text style={styles.jobItemText}>
                  Category: {item.category}
                </Text>
                <Text style={styles.jobItemText}>Skill: {item.skill}</Text>
                <Text style={styles.jobItemText}>
                  Experience: {item.experience} Years
                </Text>
                <Text style={styles.jobItemText}>Salary: {item.salary}</Text>

                {appliedJobs ? (
                  <View style={styles.btnView1}>
                    <TouchableOpacity
                      style={styles.appliedApplicationBtn}
                      onPress={() =>
                        navigation.navigate('EmployerAppliedJobs', {
                          data: item,
                        })
                      }>
                      <Text style={{fontSize: moderateScale(13), color: BLACK}}>
                        Applications
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.editBtn1}
                      onPress={() =>
                        navigation.navigate('EditJob', {
                          data: item,
                        })
                      }>
                      <Text style={{fontSize: moderateScale(13), color: BLACK}}>
                        Edit Job
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.deleteBtn1}
                      onPress={() => {
                        setConfirmationModal(true);
                        setSelectedItem(item.id);
                      }}>
                      <Text style={{fontSize: moderateScale(13), color: WHITE}}>
                        Delete Job
                      </Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={styles.btnView}>
                    <TouchableOpacity
                      style={styles.editBtn}
                      onPress={() =>
                        navigation.navigate('EditJob', {
                          data: item,
                        })
                      }>
                      <Text style={{fontSize: moderateScale(14), color: BLACK}}>
                        Edit Job
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.deleteBtn}
                      onPress={() => {
                        setConfirmationModal(true);
                        setSelectedItem(item.id);
                      }}>
                      <Text style={{fontSize: moderateScale(14), color: WHITE}}>
                        Delete Job
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          }}
        />
      ) : (
        <View style={styles.noJobView}>
          <Text style={styles.noJobText}>No Job available</Text>
        </View>
      )}

      <DeleteModal
        confirmationModal={confirmationModal}
        setConfirmationModal={setConfirmationModal}
        title={'Job'}
        onClick={deleteJob}
      />
    </SafeAreaView>
  );
};

export default DashboardForEmployer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  heading: {
    width: '90%',
    alignSelf: 'center',
    fontSize: moderateScale(22),
    marginTop: moderateVerticalScale(15),
    color: BLACK,
    fontWeight: '600',
    opacity: 0.8,
  },
  jobPosterView: {
    width: '90%',
    alignSelf: 'center',
    backgroundColor: '#F5F5F5',
    marginTop: moderateVerticalScale(20),
    borderRadius: moderateScale(10),
    padding: moderateScale(10),
  },
  title: {
    color: BLACK,
    fontSize: moderateScale(18),
    opacity: 0.8,
    fontWeight: '500',
  },
  desc: {
    color: BLACK,
    fontSize: moderateScale(14),
    opacity: 0.8,
    marginTop: moderateVerticalScale(10),
  },

  jobItemText: {
    color: BLACK,
    fontSize: moderateScale(14),
    opacity: 0.8,
    marginTop: moderateVerticalScale(2),
  },
  btnView: {
    marginTop: moderateVerticalScale(15),
    width: '100%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginBottom: moderateVerticalScale(10),
  },
  editBtn: {
    width: '40%',
    height: verticalScale(30),
    backgroundColor: '#F5F5F5',
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: BLACK,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteBtn: {
    width: '40%',
    height: verticalScale(30),
    backgroundColor: BLACK,
    borderRadius: moderateScale(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  noJobView: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noJobText: {
    color: BLACK,
    fontSize: moderateScale(16),
  },

  shimmerView: {
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
    borderWidth: 1,
    borderColor: '#F5F5F5',
    padding: moderateScale(10),
    borderRadius: moderateScale(10),
  },
  shimmer: {
    width: '70%',
    height: verticalScale(15),
    borderRadius: moderateScale(10),
    marginTop: moderateScale(10),
  },
  btnShimmerView: {
    marginTop: moderateVerticalScale(20),
    width: '100%',
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: moderateVerticalScale(10),
  },
  btnShimmer: {
    width: '30%',
    height: verticalScale(30),
    borderRadius: moderateScale(8),
  },

  btnView1: {
    marginTop: moderateVerticalScale(15),
    width: '100%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginBottom: moderateVerticalScale(10),
  },

  appliedApplicationBtn: {
    width: '30%',
    height: verticalScale(30),
    backgroundColor: '#F5F5F5',
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: BLACK,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editBtn1: {
    width: '30%',
    height: verticalScale(30),
    backgroundColor: '#F5F5F5',
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: BLACK,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteBtn1: {
    width: '30%',
    height: verticalScale(30),
    backgroundColor: BLACK,
    borderRadius: moderateScale(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

// const deleteJob = async id => {
//   try {
//     setLoading(true);
//     await firestore().collection('jobs').doc(id).delete();

//     getJobs();

//     setLoading(false);
//     Toast.show({
//       type: 'success',
//       text1: 'Success',
//       text2: 'Job Deleted Successfully!',
//     });
//   } catch (error) {
//     setLoading(false);
//     Toast.show({
//       type: 'success',
//       text1: 'Failed to Delete a Job.',
//     });
//   }
// };
