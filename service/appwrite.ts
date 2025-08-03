import {Category} from "@/interface/Category";
import {Client, Databases, Storage, Query} from "appwrite";
import {Recipe} from "@/interface/Recipe";

const client = new Client()
    .setEndpoint('https://cloud.appwrite.io/v1')
    .setProject('688da855001024c692cb');

const databases = new Databases(client);
const storage = new Storage(client);

export const fetchCategories = async (): Promise<Category[]> => {
    const res = await databases.listDocuments('688f8c45003046a986e0', '688f9046000fa2ede485');
    return res.documents.map((doc: any) => ({
        ...doc,
        image: storage.getFileView('688f8d1e003d355ad578', doc.imageId),
    }));
};

export const fetchRecipesByCategory = async (categoryId: string): Promise<Recipe[]> => {
    const res = await databases.listDocuments(
        "688f8c45003046a986e0",
        "688f8c65002d29bb472b",
        [Query.equal("categoryId", categoryId)]
    );

    return res.documents.map((doc: any) => ({
        ...doc,
        image: storage.getFileView("688f8d1e003d355ad578", doc.imageId),
    }));
};