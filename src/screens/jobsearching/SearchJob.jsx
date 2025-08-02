import {
  Alert,
  Image,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, BLACK} from '../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import firestore from '@react-native-firebase/firestore';
import {FlatList} from 'react-native-gesture-handler';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SearchJob = () => {
  const [search, setSearch] = useState('');
  const [jobs, setJobs] = useState('');
  const [savedJobs, setSavedJobs] = useState('');
  const [isLogin, setIsLogin] = useState(false);

  const navigation = useNavigation();
  const isFocused = useIsFocused();

  useEffect(() => {
    getSavedJobs();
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

  const jobSearch = text => {
    if (text == '') {
      setJobs('');
      return;
    }

    const startText = text.toLowerCase();
    const endText = startText + '\uf8ff';

    firestore()
      .collection('jobs')
      .where('jobTitle', '>=', startText)
      .where('jobTitle', '<=', endText)
      .get()
      .then(data => {
        let temp = [];
        data.docs.forEach(item => {
          temp.push({id: item.id, ...item.data()});
        });
        setJobs(temp);
        // console.log(temp);
      })
      .catch(error => {
        console.log(error);
      });
  };

  const capitalizeFirstLetter = item => {
    const words = item.split(' ');

    const capitalizedWords = words.map(word => {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    });

    return capitalizedWords.join(' ');
  };

  const getSavedJobs = async () => {
    try {
      const id = await AsyncStorage.getItem('USERID');

      const res = await firestore()
        .collection('saved_jobs')
        .where('userId', '==', id)
        .get();

      if (res.docs.length > 0) {
        const jobs = res.docs.map(doc => {
          return {
            savedId: doc.id,
            ...doc.data(),
          };
        });
        setSavedJobs(jobs);
      } else {
        setSavedJobs('');
      }
    } catch (error) {
      console.log('Error: ', error.message);
    }
  };

  const checkSavedJob = id => {
    if (savedJobs) {
      return savedJobs.some(item => item.id == id);
    }
  };

  const deleteSaveJob = async id => {
    try {
      const docId = await getSavedJobId(id);

      await firestore().collection('saved_jobs').doc(docId).delete();

      getSavedJobs();
    } catch (error) {
      console.error('Error', error.message);
    }
  };

  const getSavedJobId = async id => {
    try {
      const res = await firestore().collection('saved_jobs').get();

      const jobId = res.docs.find(item => item.data().id == id);

      console.log('job: ', jobId);

      return jobId ? jobId.id : null;
    } catch (error) {
      console.log(error.message);
    }
  };

  const saveJob = async data => {
    try {
      const id = await AsyncStorage.getItem('USERID');

      await firestore()
        .collection('saved_jobs')
        .add({
          userId: id,
          ...data,
        });

      getSavedJobs();
    } catch (error) {
      console.error('Error saving job:', error.message);
    }
  };

  const searchExampleItems = [
    // Development/Technical Roles
    {id: 1, skill: 'Web'},
    {id: 2, skill: 'React Developer'},
    {id: 3, skill: 'React Native Developer'},
    {id: 4, skill: 'JavaScript Developer'},

    {id: 5, skill: 'Dot Net Developer'},

    // Management Roles
    {id: 6, skill: 'Project Manager'},
    {id: 7, skill: 'HR Manager'},

    // Finance Roles
    {id: 8, skill: 'Financial Analyst'},
    {id: 9, skill: 'Accountant'},

    // Design Roles
    {id: 10, skill: 'Graphic Designer'},

    // Quality Assurance Role
    {id: 11, skill: 'SQA Engineer'},

    // Artificial Intelligence and Data Roles
    {id: 12, skill: 'AI Engineer'},
    {id: 13, skill: 'Data Scientist'},
  ];

  return (
    <View style={styles.container}>
      <View style={styles.SearchBoxView}>
        <Image
          style={styles.searchImage}
          source={require('../../images/search.png')}
        />

        <TextInput
          value={search}
          onChangeText={text => {
            setSearch(text);
            jobSearch(text);
          }}
          style={styles.input}
          placeholder="Search Job here..."
          placeholderTextColor={'#999'}
        />

        {search != '' && (
          <TouchableOpacity
            onPress={() => {
              setSearch('');
              setJobs('');
            }}>
            <Image
              style={styles.crossImage}
              source={require('../../images/cross.png')}
            />
          </TouchableOpacity>
        )}
      </View>

      {search == '' ? (
        <>
          <View style={styles.suggestionView}>
            <Image
              style={styles.search}
              source={require('../../images/glass.png')}
            />
            <Text style={styles.suggestionText}>Search your Jobs</Text>
          </View>
          <View style={[styles.seperator, {width: '100%'}]}></View>

          <FlatList
            data={searchExampleItems}
            renderItem={({item, index}) => {
              return (
                <>
                  <TouchableOpacity
                    style={styles.exampleSkillView}
                    onPress={() => {
                      setSearch(item.skill);
                      jobSearch(item.skill);
                    }}>
                    <Text style={styles.exampleSkillText}>{item.skill}</Text>
                  </TouchableOpacity>

                  <View style={styles.seperator}></View>

                  {searchExampleItems - 1 == index ? (
                    <View
                      style={{marginBottom: moderateVerticalScale(20)}}></View>
                  ) : (
                    ''
                  )}
                </>
              );
            }}
          />
        </>
      ) : (
        ''
      )}

      {jobs.length > 0 && search !== '' ? (
        <FlatList
          data={jobs}
          renderItem={({item, index}) => {
            // const isSaved = checkSavedJob(item.id);
            return (
              <TouchableOpacity
                style={styles.searchJobView}
                onPress={() =>
                  navigation.navigate('JobDetailsPage', {
                    data: item,
                  })
                }>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text style={styles.title}>
                    {capitalizeFirstLetter(item.jobTitle)}
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      if (isLogin) {
                        if (checkSavedJob(item.id)) {
                          deleteSaveJob(item.id);
                        } else {
                          saveJob(item);
                        }
                      } else {
                        Alert.alert('Please Login or Signup to Save a Job.');
                      }
                    }}>
                    <Image
                      style={styles.saveImage}
                      source={
                        checkSavedJob(item.id)
                          ? require('../../images/darksave.png')
                          : require('../../images/lightsave.png')
                      }
                    />
                  </TouchableOpacity>
                </View>
                <Text style={styles.subTitle}>
                  {'Job Category: ' + item.category}
                </Text>
                <Text style={styles.subTitle}>
                  {'Posted By: ' + item.postedBy.name}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      ) : (
        ''
      )}
    </View>
  );
};

export default SearchJob;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  SearchBoxView: {
    width: '90%',
    height: verticalScale(40),
    borderWidth: 0.5,
    borderColor: '#9e9e9e',
    marginTop: moderateVerticalScale(20),
    alignSelf: 'center',
    borderRadius: moderateScale(30),
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: moderateScale(10),
  },

  searchImage: {
    width: scale(20),
    height: scale(20),
    tintColor: 'grey',
  },
  crossImage: {
    width: scale(20),
    height: scale(20),
    tintColor: 'grey',
  },
  input: {
    width: '80%',
    marginLeft: moderateScale(10),
    fontSize: moderateScale(16),
    color: BLACK,
  },
  searchJobView: {
    width: '90%',
    backgroundColor: '#F5F5F5',
    alignSelf: 'center',
    marginTop: moderateScale(10),
    padding: moderateScale(15),
    borderRadius: moderateScale(10),
  },
  title: {
    width: '90%',
    fontSize: moderateScale(16),
    color: BLACK,
    fontWeight: '600',
    opacity: 0.8,
  },
  subTitle: {
    fontSize: moderateScale(10),
    fontWeight: '500',
    color: '#2e2e2e',
    marginTop: moderateVerticalScale(5),
    opacity: 0.8,
    paddingLeft: moderateScale(2),
  },
  saveImage: {
    width: scale(16),
    height: scale(16),
  },
  skill: {
    color: BLACK,
    marginLeft: moderateScale(10),
    fontSize: moderateScale(11),
    opacity: 0.6,
    fontWeight: '500',
  },
  seperator: {
    width: '90%',
    alignSelf: 'center',
    height: verticalScale(1),
    backgroundColor: '#F5F5F5',
  },
  exampleSkillView: {
    width: '90%',
    alignSelf: 'center',
    padding: moderateScale(10),
    justifyContent: 'center',
    marginTop: moderateScale(8),
  },
  exampleSkillText: {
    color: BLACK,
    fontSize: moderateScale(13),
    opacity: 0.5,
    fontWeight: '600',
  },
  suggestionView: {
    width: '90%',
    height: verticalScale(45),
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: moderateScale(15),
  },
  suggestionText: {
    color: BLACK,
    fontSize: moderateScale(16),
    opacity: 0.7,
    fontWeight: '600',
    marginLeft: moderateScale(5),
  },
  search: {
    width: scale(18),
    height: scale(18),
  },
});
