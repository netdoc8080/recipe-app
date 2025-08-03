import {ScrollView, Text, View} from "react-native";
import {StatusBar} from "expo-status-bar";
import SearchBar from "@/components/SearchBar";
import {useRouter} from "expo-router";
import Categories from "@/components/Categories";
import {useState} from "react";

export default function Index() {

    const router = useRouter();

    const [activeCategory, setActiveCategory] = useState('Starter');
    return (
        <View className="flex-1 bg-white">
            <StatusBar style="dark"/>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{paddingBottom: 50}}
                className="space-y-6 pt-14"
            >
                <SearchBar
                    placeholder={"Search any recipe..."}
                    onPress={() => router.push("/search")}
                />

                <Categories activeCategory={activeCategory} setActiveCategory={setActiveCategory}/>

            </ScrollView>
        </View>
    );
}
