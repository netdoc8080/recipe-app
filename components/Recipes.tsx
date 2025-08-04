import {View, Text, Pressable, Image} from 'react-native'
import React from 'react'
import {heightPercentageToDP as hp} from 'react-native-responsive-screen'
import MasonryList from '@react-native-seoul/masonry-list';
import Animated, { FadeInDown} from "react-native-reanimated";
import {Recipe} from "@/interface/Recipe";
import CachedImage from "@/components/CachedImage";
import {useRouter} from "expo-router";

type Props = {
    recipes: Recipe[];
};
const Recipes = ({recipes}: Props) => {
    return (
        <View className="mx-4 mt-4 space-y-3">
            <Text style={{fontSize: hp(3)}} className="font-semibold text-neutral-600">Recipes</Text>
            <View className="mt-4">
                <MasonryList
                    data={recipes}
                    keyExtractor={(item): string => item.id}
                    numColumns={2}
                    showsVerticalScrollIndicator={false}
                    renderItem={({item, i}: any) => <RecipeCard item={item} index={i}/>}
                    onEndReachedThreshold={0.1}
                />
            </View>
        </View>
    )
}

const RecipeCard = ({item, index}: any) => {
    let isEven = index % 2 === 0
    const router = useRouter();
    return (
        <Animated.View entering={FadeInDown.delay(index * 100).duration(600).springify().damping(12)}>
            <Pressable
                style={{width: '100%', paddingLeft: isEven ? 0 : 8, paddingRight: isEven ? 8 : 0}}
                className="flex justify-center mb-4 space-y-1"
                onPress={() => router.push({
                    pathname: '/recipes/[id]',
                    params: {...item},
                })}
            >
                <CachedImage
                    uri={item.image}
                    style={{width: '100%', height: index % 3 == 0 ? hp(25) : hp(35), borderRadius: 35}}
                    className="bg-black/5"
                ></CachedImage>
                <Text style={{fontSize: hp(1.5)}} className="font-semibold ml-2 text-neutral-600">
                    {
                        item.name.length > 20 ? item.name.slice(0,20) + '...' : item.name
                    }
                </Text>
            </Pressable>
        </Animated.View>
    )
}

export default Recipes
