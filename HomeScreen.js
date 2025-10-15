import React from "react";
import { useState, useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Card, Title } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { ComplaintContext } from "./Context";
import { AssignToMe } from "./AssignToMe";
const HomeScreen = ({ navigation }) => {
  const { userRole } = useContext(ComplaintContext);

  return (
    <View style={styles.container}>
      <Text style={styles.roleText}>Logged in as: {getRoleName(userRole)}</Text>

      {/* Removed title from here since it's now in header */}
      <View style={styles.cardContainer}>
        <Card
          style={styles.card}
          onPress={() => navigation.navigate("ComplaintForm")}
        >
          <Card.Content style={styles.cardContent}>
            <Icon name="hand-extended-outline" size={50} color="#004d40" />
            <Text style={styles.cardText}>Log New Request</Text>
          </Card.Content>
        </Card>

        <Card
          style={styles.card}
          onPress={() => navigation.navigate("RequestStatus")}
        >
          <Card.Content style={styles.cardContent}>
            <Icon name="file-document-outline" size={50} color="#004d40" />
            <Text style={styles.cardText}>View My Requests</Text>
          </Card.Content>
        </Card>

        {userRole === "F" && (
          <Card
            style={styles.card}
            onPress={() => navigation.navigate("AssignToMe")}
          >
            <Card.Content style={styles.cardContent}>
              <Icon name="account-tie-outline" size={50} color="#004d40" />
              <Text style={styles.cardText}>Assigned To Me</Text>
            </Card.Content>
          </Card>
        )}

        {/* Disabled Card */}
        {/* <Card style={[styles.card, styles.disabledCard]} onPress={() => navigation.navigate('ServiceRequestScreen')}>
          <Card.Content style={styles.cardContent}>
            <Icon name="clipboard-list-outline" size={50} color="#004d40" />
            <Text style={styles.cardText}>View All Service Requests</Text>
          </Card.Content>
        </Card> */}
      </View>
    </View>
  );
};
const getRoleName = (role) => {
  if (role === "A") return "Admin";
  if (role === "F") return "Field Engineer";
  if (role === "E") return "Employee";
  return "Unknown";
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  roleText: { fontSize: 16, color: "#004d40", marginBottom: 30 },
  cardContainer: {
    flexDirection: "column",
    alignItems: "center",
    gap: 20,
  },
  card: {
    width: "90%",
    borderRadius: 12,
    elevation: 4,
    backgroundColor: "#ffffff",
    marginBottom: 20,
  },
  disabledCard: {
    opacity: 0.6,
  },
  cardContent: {
    alignItems: "center",
    paddingVertical: 25,
  },
  cardText: {
    fontSize: 16,
    marginTop: 10,
    color: "#004d40",
    textAlign: "center",
    fontWeight: "bold",
  },
});

export default HomeScreen;
