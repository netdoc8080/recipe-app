import AsyncStorage from '@react-native-async-storage/async-storage'
import Animated from "react-native-reanimated";
import {useEffect, useState} from "react";

const CachedImage = (props: any) => {
    const [cachedSource, setCachedSource] = useState({});
    const {uri} = props;

    useEffect(() => {
        const getCachedImage = async () => {
            try{
                const cachedImageData = await AsyncStorage.getItem(uri);
                if(cachedImageData){
                    setCachedSource({uri: cachedImageData});
                } else{
                    const response = await fetch(uri);
                    const imageBlob = await response.blob();
                    const base64Data = await new Promise<string>((resolve, reject) => {
                        const reader = new FileReader();
                        reader.readAsDataURL(imageBlob);
                        reader.onloadend = () => {
                            if (typeof reader.result === 'string') {
                                resolve(reader.result);
                            } else {
                                reject(new Error('FileReader result is not a string'));
                            }
                        };
                        reader.onerror = reject;
                    });

                    await AsyncStorage.setItem(uri, base64Data);
                    setCachedSource({uri: base64Data});
                }

            } catch (error) {
                console.error("Error in caching image: ", error);
                setCachedSource({uri});
            }
        }

        getCachedImage();
    }, []);

    return <Animated.Image source={cachedSource} {...props}/>;

}
export default CachedImage
