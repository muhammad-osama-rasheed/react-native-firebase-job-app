import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import firestore from '@react-native-firebase/firestore';
import {BG_COLOR, BLACK} from '../../../utils/Colors';
import {FlatList, TextInput} from 'react-native-gesture-handler';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {useNavigation} from '@react-navigation/native';

const Search = () => {
  const [users, setUsers] = useState('');
  const [search, setSearch] = useState('');
  const navigation = useNavigation();

  const searchUser = async searchText => {
    try {
      if (searchText == '') {
        setUsers('');
        return;
      }

      const usersSnapshot = await firestore().collection('users').get();
      const lowerCaseSearchText = searchText.toLowerCase();

      const matchingUsers = [];

      usersSnapshot.docs.forEach(doc => {
        const user = doc.data();
        if (user.skills) {
          const matchingSkills = user.skills.filter(skill =>
            skill.toLowerCase().startsWith(lowerCaseSearchText),
          );
          if (matchingSkills.length > 0) {
            matchingUsers.push({
              id: doc.id,
              ...user,
              matchingSkills,
            });
          }
        }
      });

      // console.log('Matching users with skills:', matchingUsers);
      setUsers(matchingUsers);

      if (matchingUsers.length > 0) {
        // console.log('Found users:', matchingUsers);
      } else {
        console.log('No matching users found.');
      }
    } catch (error) {
      console.log('Error fetching users:', error.message);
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

  const capitalizedSkill = string => {
    const words = string.split(' ');

    const newWords = words
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');

    return newWords;
  };

  const searchExampleItems = [
    {id: 1, skill: 'React'},
    {id: 2, skill: 'React Native'},
    {id: 3, skill: 'JavaScript'},
    {id: 4, skill: 'Java Spring Boot'},
    {id: 5, skill: 'AWS'},
    {id: 6, skill: 'SEO'},
    {id: 7, skill: 'Financial Analysis'},
    {id: 8, skill: 'Accounting'},
    {id: 10, skill: 'Graphic Design'},
    {id: 11, skill: 'UI/UX Design'},
    {id: 12, skill: 'Social Media Management'},
    {id: 13, skill: 'Project Management'},
  ];

  return (
    <View style={styles.container}>
      <View style={styles.SearchBoxView}>
        <Image
          style={styles.searchImage}
          source={require('../../../images/search.png')}
        />

        <TextInput
          value={search}
          onChangeText={text => {
            setSearch(text);
            searchUser(text);
          }}
          style={styles.input}
          placeholder="Search candidates by Skill..."
          placeholderTextColor={'#999'}
        />

        {search != '' && (
          <TouchableOpacity
            onPress={() => {
              setSearch('');
              searchUser('');
              setUsers('');
            }}>
            <Image
              style={styles.crossImage}
              source={require('../../../images/cross.png')}
            />
          </TouchableOpacity>
        )}
      </View>

      {search == '' ? (
        <>
          <View style={styles.suggestionView}>
            <Image
              style={styles.search}
              source={require('../../../images/glass.png')}
            />
            <Text style={styles.suggestionText}>Suggested Skills</Text>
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
                      searchUser(item.skill);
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

      {users.length > 0 && search != '' ? (
        <FlatList
          data={users}
          renderItem={({item, index}) => {
            return (
              <>
                <TouchableOpacity
                  style={styles.searchesView}
                  onPress={() => {
                    navigation.navigate('UserInfoForSearch', {
                      data: item,
                    });
                  }}>
                  {item &&
                  item.gender &&
                  item.gender.toLowerCase() == 'male' ? (
                    <Image
                      style={styles.profile}
                      source={
                        item.profileImage
                          ? {uri: item.profileImage}
                          : require('../../../images/man2.png')
                      }
                    />
                  ) : item &&
                    item.gender &&
                    item.gender.toLowerCase() == 'female' ? (
                    <Image
                      style={styles.profile}
                      source={
                        item.profileImage
                          ? {uri: item.profileImage}
                          : require('../../../images/girl.png')
                      }
                    />
                  ) : (
                    <Image
                      style={styles.profile}
                      source={require('../../../images/defaultprofile.png')}
                    />
                  )}

                  <View style={{width: '70%'}}>
                    <Text style={styles.name}>
                      {capitalizedName(item.name)}
                    </Text>

                    <FlatList
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      data={item.matchingSkills}
                      renderItem={({item, index}) => {
                        return (
                          <Text style={styles.skill}>
                            {capitalizedSkill(item)}
                          </Text>
                        );
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View style={styles.seperator}></View>
              </>
            );
          }}
        />
      ) : (
        ''
      )}
    </View>
  );
};

export default Search;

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
  searchesView: {
    width: '90%',
    alignSelf: 'center',
    padding: moderateScale(10),
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: moderateScale(8),
    // backgroundColor: '#FAFAFA',
    // borderRadius: moderateScale(10),
  },
  profile: {
    width: scale(35),
    height: scale(35),
    borderRadius: moderateScale(50),
  },
  name: {
    color: BLACK,
    marginLeft: moderateScale(10),
    fontSize: moderateScale(14),
    fontWeight: '500',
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
