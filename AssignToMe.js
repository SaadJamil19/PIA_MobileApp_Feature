import React, { useContext } from "react";
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
  Navigation,
} from "react-native";
import { ComplaintContext } from "./Context";
import { Card } from "react-native-paper";
import ComplaintDetails from "./ComplaintDetails";
const AssignToMe = ({ navigation }) => {
  const { userName, getAssignedComplaints } = useContext(ComplaintContext);
  const assigned = getAssignedComplaints(userName);

  const renderComplaint = ({ item }) => {
    const isResolved = item.status === "resolved";

    return (
      <Card style={styles.card}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate("ComplaintDetails", { complaint: item })
          }
        >
          <View style={styles.summaryRow}>
            <View style={styles.infoSection}>
              <Text style={styles.dateText}>Date: {item.date || "N/A"}</Text>
              <Text style={styles.detailText} numberOfLines={1}>
                {item.requestDetails}
              </Text>
              <Text style={styles.detailText} numberOfLines={1}>
                Category: {item.categories?.join(", ") || "N/A"}
              </Text>
              <Text style={styles.statusText}>
                Status: {isResolved ? "Resolved ✅" : "Pending ⏳"}
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </View>
        </TouchableOpacity>
      </Card>
    );
  };
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Assigned Complaints</Text>
      {assigned.length === 0 ? (
        <Text style={styles.noData}>No complaints assigned to you.</Text>
      ) : (
        <FlatList
          data={assigned}
          keyExtractor={(item) => item.id}
          renderItem={renderComplaint}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#f0f0f0" },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
    color: "#004d40",
  },
  noData: { textAlign: "center", marginTop: 20, fontSize: 16 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 15,
    marginVertical: 6,
    elevation: 2,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  infoSection: {
    flex: 1,
    paddingRight: 10,
  },
  dateText: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 2,
    color: "#004d40",
  },
  detailText: {
    fontSize: 14,
    color: "#444",
  },
  statusText: {
    marginTop: 4,
    fontWeight: "bold",
    color: "#004d40",
  },
  arrow: {
    fontSize: 24,
    color: "#004d40",
  },
});

export default AssignToMe;
