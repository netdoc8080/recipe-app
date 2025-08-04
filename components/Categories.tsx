import {View, Text, ScrollView, TouchableOpacity, Image} from 'react-native'
import React from 'react'
import {heightPercentageToDP as hp} from "react-native-responsive-screen";
import Animated, { FadeInDown} from "react-native-reanimated";
import {Category} from "@/interface/Category";
import CachedImage from "@/components/CachedImage";

type Props = {
    activeCategoryId: string;
    setActiveCategoryId: React.Dispatch<React.SetStateAction<string>>;
    categories: Category[];
};

const Categories = ({activeCategoryId, setActiveCategoryId, categories} : Props) => {
    return (
        <Animated.View entering={FadeInDown.duration(500).springify()}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="space-x-4"
                contentContainerStyle={{paddingHorizontal: 15}}
            >

                {
                    categories.map((category, index) => {
                        let isActive = activeCategoryId === category.$id;
                        let isActiveClass = isActive ? "bg-emerald-600" : "bg-black/10"
                        return (
                            <TouchableOpacity
                                key={index}
                                className="flex items-center space-y-1"
                                style={{ marginRight: 16 }}
                                onPress={() => setActiveCategoryId(category.$id)}
                            >
                                <View
                                    className={"rounded-full p-[6px] " + isActiveClass}
                                >
                                    <CachedImage
                                        uri={category.image}
                                        style={{width: hp(10), height: hp(10)}}
                                        className="rounded-full"
                                    />
                                </View>
                                <Text className="text-neutral-600" style={{fontSize: hp(1.6)}}>
                                    {category.name}
                                </Text>
                            </TouchableOpacity>
                        )
                    })
                }

            </ScrollView>
        </Animated.View>
    )
}
export default Categories
