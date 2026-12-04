import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams, Link } from "expo-router";
import { events } from "../../src/data/events";

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = events.find((e) => String(e.id) === String(id));
  const description =
    event && "description" in event && typeof event.description === "string"
      ? event.description
      : undefined;

  if (!event) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorTitle}>Event not found</Text>
        <Text style={styles.errorSub}>No event with id {id}.</Text>
        <Link href="/events" style={styles.backLink}>
          Back to events
        </Link>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.meta}>
        {event.date} · {event.place}
      </Text>
      {description && <Text style={styles.description}>{description}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  meta: {
    fontSize: 16,
    color: "#666",
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333",
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#dc2626",
    marginBottom: 8,
  },
  errorSub: {
    fontSize: 16,
    color: "#4b5563",
    marginBottom: 16,
  },
  backLink: {
    fontSize: 16,
    color: "#2563eb",
    textDecorationLine: "underline",
  },
});
