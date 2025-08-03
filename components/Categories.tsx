import {View, Text, ScrollView, TouchableOpacity, Image} from 'react-native'
import React from 'react'
import {heightPercentageToDP as hp} from "react-native-responsive-screen";
import {categoryData} from "@/constants/data";

type Props = {
    activeCategory: string;
    setActiveCategory: React.Dispatch<React.SetStateAction<string>>;
};

const Categories = ({activeCategory, setActiveCategory} : Props) => {
    return (
        <View>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="space-x-4"
                contentContainerStyle={{paddingHorizontal: 15}}
            >

                {
                    categoryData.map((category, index) => {
                        let isActive = activeCategory === category.name;
                        let isActiveClass = isActive ? "bg-emerald-100" : "bg-black/10"
                        return (
                            <TouchableOpacity
                                key={index}
                                className="flex items-center space-y-1"
                                style={{ marginRight: 16 }}
                                onPress={() => setActiveCategory(category.name)}
                            >
                                <View
                                    className={"rounded-full p-[6px] " + isActiveClass}
                                >
                                    <Image
                                        source={{uri: category.image}}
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
        </View>
    )
}
export default Categories
