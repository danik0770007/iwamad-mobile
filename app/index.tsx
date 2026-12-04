import React, { useState } from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import { Link } from "expo-router";

export default function HomeScreen() {
  const [likes, setLikes] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, World!</Text>
      <Text style={styles.name}>Danial Tynymbay</Text>

      {/* Счетчик лайков из Week 8 */}
      <Text style={styles.counter}>Likes: {likes}</Text>

      {/* Кнопка Like */}
      <Pressable
        onPress={() => setLikes(likes + 1)}
        style={({ pressed }) => [
          styles.button,
          styles.likeButton,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>Like</Text>
      </Pressable>

      {/* Кнопка Events для перехода к списку */}
      <Link href="/events" asChild>
        <Pressable>
          {({ pressed }) => (
            <View
              style={[
                styles.button,
                styles.eventsButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>Events</Text>
            </View>
          )}
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 6,
  },
  name: {
    fontSize: 18,
    color: "#4b5563",
    marginBottom: 24,
  },
  counter: {
    fontSize: 22,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16,
  },
  button: {
    minHeight: 44, // Требование методички: тач-таргет не менее 44pt
    minWidth: 180,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  likeButton: {
    backgroundColor: "#2563eb", // Насыщенный синий фон
  },
  eventsButton: {
    backgroundColor: "#059669", // Насыщенный зеленый фон
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: "#ffffff", // Белый текст на контрастном цветном фоне
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
