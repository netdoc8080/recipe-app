import {View, Text, TextInput, ScrollView} from 'react-native'
import React from 'react'
import {heightPercentageToDP as hp} from "react-native-responsive-screen";
import {MagnifyingGlassIcon} from "react-native-heroicons/mini";

interface Props {
    placeholder: string,
    onPress: () => void,
}

const SearchBar = ( { placeholder, onPress} : Props) => {
    return (
        <View>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{paddingBottom: 50}}
                className="space-y-6 pt-14"
            >
                <View className="mx-4 flex-row items-center rounded-full bg-black/5 p-[6px]">
                    <TextInput
                        onPress={onPress}
                        placeholder={placeholder}
                        placeholderTextColor={'gray'}
                        style={{fontSize: hp(1.7)}}
                        className="flex-1 text-base mb-1 pl-3 tracking-wide"
                    />
                    <View className="bg-white rounded-full p-3">
                        <MagnifyingGlassIcon size={hp(2.5)} strokeWidth={3} color={'gray'} />
                    </View>
                </View>
            </ScrollView>
        </View>
    )
}
export default SearchBar
