import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {BLACK, WHITE} from '../../utils/Colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {FlatList} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';

const PopularJobs = () => {
  const navigation = useNavigation();
  const jobCategories = [
    {
      id: 1,
      title: 'IT & Software',
      image: require('../../images/it.jpg'),
    },
    {
      id: 2,
      title: 'Marketing',
      image: require('../../images/marketing.jpg'),
    },
    {
      id: 3,
      title: 'Human Resource',
      image: require('../../images/hr.jpg'),
    },
    {
      id: 4,
      title: 'Design',
      image: require('../../images/design.webp'),
    },

    {
      id: 5,
      title: 'Healthcare',
      image: require('../../images/health.jpg'),
    },
    {
      id: 6,
      title: 'Finance',
      image: require('../../images/finance.jpg'),
    },
  ];

  return (
    <View style={styles.headingView}>
      <Text style={styles.heading}>Popular Jobs Categories</Text>
      <View style={styles.outline}></View>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={jobCategories}
        renderItem={({item, index}) => {
          return (
            <TouchableOpacity
              onPress={() => navigation.navigate('SearchJob')}
              style={[
                styles.popularCategoriesCard,
                {marginLeft: index != 0 ? moderateScale(10) : ''},
              ]}>
              <Image style={styles.img} source={item.image} />
              <View style={styles.overlay} />
              <Text style={styles.title}>{item.title}</Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default PopularJobs;

const styles = StyleSheet.create({
  headingView: {
    width: '90%',
    alignSelf: 'center',
  },

  heading: {
    color: BLACK,
    fontSize: moderateScale(16),
    marginTop: moderateScale(30),
    fontWeight: '700',
  },
  outline: {
    width: '40%',
    height: verticalScale(2),
    backgroundColor: '#E0E0E0',
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(1),
  },
  popularCategoriesCard: {
    width: scale(100),
    height: scale(80),
    backgroundColor: '#F5F5F5',
    marginTop: moderateVerticalScale(20),
    borderRadius: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  img: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(10),
  },
  title: {
    color: WHITE,
    fontSize: moderateScale(14),
    fontWeight: '600',
    position: 'absolute',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: moderateScale(10),
  },
});
