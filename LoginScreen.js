import React, { useState, useContext } from "react";
import { View, Text, TextInput, StyleSheet, Button, Alert } from "react-native";
import { ComplaintContext } from "./Context";

const LoginScreen = ({ navigation }) => {
  const [role, setRole] = useState("");

  const { setUserRole, setUserName } = useContext(ComplaintContext);

  const handleLogin = () => {
    const roleUpper = role.trim().toUpperCase();
    if (roleUpper === "A" || roleUpper === "F" || roleUpper === "E") {
      setUserRole(roleUpper);

      if (roleUpper === "F") {
        setUserName("Mr Asim"); // ✅ set engineer name here
      }

      navigation.navigate("HomeScreen");
    } else {
      Alert.alert(
        "Invalid Role",
        "Please enter A (Admin), F (Field Engineer), or E (Employee)."
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Service Request App</Text>
      <Text style={styles.label}>What is your role?</Text>
      <TextInput
        style={styles.input}
        placeholder="Type A for Admin, F for Field Engineer, E for Employee"
        value={role}
        onChangeText={setRole}
        autoCapitalize="characters"
        maxLength={1}
      />
      <Button title="Login" onPress={handleLogin} color="#004d40" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    justifyContent: "center",
    backgroundColor: "#f0f0f0",
  },
  title: {
    fontSize: 22,
    textAlign: "center",
    marginBottom: 30,
    color: "#004d40",
    fontWeight: "bold",
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
    color: "#004d40",
  },
  input: {
    borderWidth: 1,
    borderColor: "#004d40",
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
    backgroundColor: "white",
  },
});

export default LoginScreen;
