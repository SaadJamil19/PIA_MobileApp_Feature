import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./HomeScreen";
import ComplaintForm from "./ComplaintForm";
import RequestStatus from "./RequestStatus";
import LoginScreen from "./LoginScreen"; // ← import
import { Provider as PaperProvider } from "react-native-paper";
import { ContextProvider } from "./Context";
import ComplaintDetails from "./ComplaintDetails";
import AssignToMe from "./AssignToMe";
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ContextProvider>
      <PaperProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="LoginScreen">
            <Stack.Screen
              name="LoginScreen"
              component={LoginScreen}
              options={{ title: "Login" }}
            />
            <Stack.Screen
              name="HomeScreen"
              component={HomeScreen}
              options={{ title: "Service Request Manager" }}
            />
            <Stack.Screen
              name="ComplaintForm"
              component={ComplaintForm}
              options={{ title: "Log Request" }}
            />
            <Stack.Screen
              name="RequestStatus"
              component={RequestStatus}
              options={{ title: "Request Status" }}
            />
            <Stack.Screen
              name="AssignToMe"
              component={AssignToMe}
              options={{ title: "Complaint Details" }}
            />

            <Stack.Screen
              name="ComplaintDetails"
              component={ComplaintDetails}
              options={{ title: "Complaint Details" }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </ContextProvider>
  );
}
