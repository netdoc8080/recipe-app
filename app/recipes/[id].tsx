import {View, Text, ScrollView, TouchableOpacity} from 'react-native'
import React, {useEffect, useState} from 'react'
import {useLocalSearchParams, useRouter} from "expo-router";
import {Recipe} from "@/interface/Recipe";
import {heightPercentageToDP as hp, widthPercentageToDP as wp} from 'react-native-responsive-screen'
import CachedImage from "@/components/CachedImage";
import {StatusBar} from "expo-status-bar";
import {ChevronLeftIcon} from "react-native-heroicons/outline";
import {HeartIcon} from "react-native-heroicons/solid";

const RecipeDetails = () => {
    const params: Recipe = useLocalSearchParams();
    const ingredients = JSON.parse(params.ingredients);
    const steps = JSON.parse(params.steps);
    const router = useRouter();

    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        console.log("Route params:", params.name);
    }, [params]);

    return (
        <ScrollView
            className="bg-white flex-1"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: 30}}>

            <StatusBar style={"light"}/>
            {/*<Text style={{fontSize: hp(3)}} className="font-semibold text-neutral-600">{params.name}</Text>*/}

            <View className="flex-row justify-center">
                <CachedImage
                    uri={params.image}
                    style={{width: wp(100), height: hp(60)}}
                />
            </View>

            <View className="w-full absolute flex-row justify-between items-center pt-14">
                <TouchableOpacity className="p-2 rounded-full ml-5 bg-white" onPress={() => router.back()}>
                    <ChevronLeftIcon size={hp(3.5)} strokeWidth={4.5} color="#059669"/>
                </TouchableOpacity>
                <TouchableOpacity className="p-2 rounded-full mr-5 bg-white" onPress={() => setIsFavorite(!isFavorite)}>
                    <HeartIcon size={hp(3.5)} strokeWidth={4.5} color={isFavorite ? "red" : "gray"}/>
                </TouchableOpacity>
            </View>

            <View className="px-4 flex justify-between space-y-4 pt-4">
                <View className="space-y-2">
                    <Text style={{fontSize: hp(3)}} className="font-bold flex-1 text-neutral-700">{params.name}</Text>
                </View>
            </View>

            <View className="space-y-4 px-4" style={{marginTop: hp(3)}}>
                <Text style={{fontSize: hp(2)}} className="font-bold flex-1 text-neutral-700">Ingredients</Text>
                {
                    ingredients.map((item: string, index: number) => (
                    <View key={index} className="flex-row items-start mb-1">
                        <View className="w-2 h-2 mt-2 rounded-full bg-emerald-600 mr-2" />
                        <Text style={{ fontSize: hp(2) }} className="text-neutral-600 flex-shrink">
                            {item}
                        </Text>
                    </View>
                ))}
            </View>

            <View className="space-y-4 px-4" style={{marginTop: hp(3)}}>
                <Text style={{fontSize: hp(2)}} className="font-bold flex-1 text-neutral-700">Instructions</Text>
                {
                    steps.map((item: string, index: number) => (
                        <View key={index} className="flex-row items-start mb-1">
                            <View className="w-2 h-2 mt-2 rounded-full bg-emerald-600 mr-2" />
                            <Text style={{ fontSize: hp(2) }} className="text-neutral-600 flex-shrink">
                                {item}
                            </Text>
                        </View>
                    ))}
            </View>

        </ScrollView>
    )
}

export default RecipeDetails
