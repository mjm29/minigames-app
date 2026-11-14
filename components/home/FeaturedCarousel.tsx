import {
  Dimensions,
  FlatList,
  Image,
  ImageSourcePropType,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Text,
  View,
} from "react-native";

import "@/global.css";
import { useEffect, useRef, useState } from "react";

interface CarouselItemProps {
  id: number;
  image: ImageSourcePropType;
}

const FeaturedCarousel = () => {
  const screenWidth = Dimensions.get("window").width;
  const [activeIndex, setActiveIndex] = useState(0);
  const flatlistRef = useRef<FlatList<CarouselItemProps>>(null);

  const carouselData: CarouselItemProps[] = [
    {
      id: 1,
      image: require("../../assets/images/home-images/wordle-banner.png"),
    },
    {
      id: 2,
      image: require("../../assets/images/home-images/betting-banner.jpg"),
    },
    {
      id: 3,
      image: require("../../assets/images/home-images/dice-banner.jpg"),
    },
  ];

  //Auto scroll - if activeIndex === lastIndex, set it back to 0
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex =
        activeIndex === carouselData.length - 1 ? 0 : activeIndex + 1;

      flatlistRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
    }, 5000); //duration in ms per banner before chagning

    return () => clearInterval(interval);
  }, [activeIndex, carouselData.length]);

  //Page indicators
  const indicators = () => {
    return carouselData.map((item, index) => (
      <View
        key={item.id}
        className={`rounded-full h-2.5 w-2.5 ${
          activeIndex === index ? "bg-black/60" : "bg-gray-600/60"
        }`}
      />
    ));
  };

  //Handle scroll
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / screenWidth);
    setActiveIndex(index);
  };

  return (
    <View className="relative">
      <Text className="text-black dark:text-white text-2xl font-bold p-4">
        Featured Games
      </Text>
      <FlatList
        data={carouselData}
        ref={flatlistRef}
        getItemLayout={(data, index) => ({
          length: screenWidth,
          offset: screenWidth * index,
          index: index,
        })}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <Image
              source={item.image}
              style={{ height: 200, width: screenWidth }}
            />
          </View>
        )}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      />
      <View className="absolute bottom-3 left-0 right-0 flex-row justify-center gap-2 mt-2">
        {indicators()}
      </View>
    </View>
  );
};

export default FeaturedCarousel;
