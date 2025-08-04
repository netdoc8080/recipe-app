import {ScrollView, Text, View} from "react-native";
import {StatusBar} from "expo-status-bar";
import SearchBar from "@/components/SearchBar";
import {useRouter} from "expo-router";
import Categories from "@/components/Categories";
import {useEffect, useState} from "react";
import {Category} from "@/interface/Category";
import Recipes from "@/components/Recipes";
import {fetchCategories, fetchRecipesByCategory} from "@/service/appwrite";
import {Recipe} from "@/interface/Recipe";
import Loading from "@/components/Loading";

export default function Index() {

    const router = useRouter();

    const [categories, setCategories] = useState<Category[]>([]);
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [activeCategoryId, setActiveCategoryId] = useState<string>("688f916d002f46ba49ec");

    useEffect(() => {
        console.log("Fetching categories...");
        fetchCategories()
            .then(setCategories)
            .catch((err) => console.error("Error fetching categories:", err));
    }, []);

    useEffect(() => {
        const getRecipes = async () => {
            try {
                const recipes = await fetchRecipesByCategory(activeCategoryId);
                setRecipes(recipes);
            } catch (error) {
                console.error("Error fetching recipes:", error);
            }
        };

        getRecipes();
    }, [activeCategoryId]);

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

                {/*categories*/}
                {categories.length == 0 ? <Loading/> : <Categories activeCategoryId={activeCategoryId}
                            setActiveCategoryId={setActiveCategoryId}
                            categories={categories}/>}

            {/*    recipes*/}
                {recipes.length == 0 ? <Loading size="large" className="mt-20"/> : <Recipes recipes={recipes}/>}
            </ScrollView>
        </View>
    );
}
