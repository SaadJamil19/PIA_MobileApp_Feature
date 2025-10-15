import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
  Alert,
  ScrollView,
} from "react-native";
import { Card, Button } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { ComplaintContext } from "./Context";

const RequestStatus = ({ navigation }) => {
  const { complaints, editComplaint, deleteComplaint, userRole } =
    useContext(ComplaintContext);
  const [expandedId, setExpandedId] = useState(null);
  const [filter, setFilter] = useState(null);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editData, setEditData] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleDelete = (id) => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this complaint?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteComplaint(id),
        },
      ]
    );
  };

  const handleEdit = (item) => {
    setEditData({ ...item });
    setEditModalVisible(true);
  };

  const toggleCategory = (category) => {
    if (!editData) return;

    setEditData((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((cat) => cat !== category)
        : [...prev.categories, category],
    }));
  };

  const saveEdit = () => {
    if (!editData.requestDetails.trim()) {
      Alert.alert("Error", "Request details cannot be empty.");
      return;
    }

    editComplaint(editData);
    setEditModalVisible(false);
    setExpandedId(null);
  };

  const filtered = complaints.filter(
    (c) =>
      (userRole === "A" || c.createdBy === userRole) &&
      (filter ? c.status === filter : true)
  );

  const renderComplaint = ({ item }) => {
    const isResolved = item.status === "resolved";

    return (
      <Card style={styles.card}>
        <View style={styles.summaryRow}>
          <View style={styles.infoSection}>
            <Text style={styles.dateText}>📅 {item.date}</Text>
            <Text style={styles.detailText} numberOfLines={1}>
              📝 {item.requestDetails}
            </Text>
            <Text style={styles.detailText} numberOfLines={1}>
              🛠️ Category: {item.categories.join(", ")}
            </Text>
            <View style={styles.statusRow}>
              <Icon
                name={isResolved ? "check-circle-outline" : "clock-outline"}
                size={20}
                color="#004d40"
                style={{ marginRight: 5 }}
              />
              <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
            </View>
          </View>

          {/* Only this arrow icon is tappable and opens the details screen */}
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("ComplaintDetails", { complaint: item })
            }
            style={{ padding: 5 }}
          >
            <Icon name="chevron-right" size={28} color="#004d40" />
          </TouchableOpacity>
        </View>
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Service Requests</Text>

      <View style={styles.filterContainer}>
        {["pending", "resolved", null].map((key, index) => {
          const label =
            key === "pending"
              ? "Pending"
              : key === "resolved"
              ? "Resolved"
              : "All";
          const isSelected = filter === key;

          return (
            <TouchableOpacity
              key={index}
              onPress={() => setFilter(key)}
              style={[
                styles.filterButton,
                isSelected && styles.filterButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  isSelected && styles.filterTextActive,
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderComplaint}
        ListEmptyComponent={
          <Text style={{ textAlign: "center" }}>No complaints to show.</Text>
        }
      />

      {/* Edit Modal */}
      <Modal visible={editModalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <ScrollView>
              <Text style={styles.modalTitle}>Edit Complaint</Text>

              <TextInput
                style={styles.input}
                placeholder="Request Details"
                value={editData?.requestDetails}
                onChangeText={(text) =>
                  setEditData((prev) => ({ ...prev, requestDetails: text }))
                }
              />

              <Text style={styles.categoryLabel}>Edit Problem Categories:</Text>
              <View style={styles.categoryContainer}>
                {["Hardware", "Software", "Network", "Internet"].map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => toggleCategory(cat)}
                    style={[
                      styles.catOption,
                      editData?.categories.includes(cat) &&
                        styles.catOptionSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.catText,
                        editData?.categories.includes(cat) &&
                          styles.catTextSelected,
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.modalButtons}>
                <Button
                  onPress={saveEdit}
                  mode="contained"
                  buttonColor="#004d40"
                >
                  Save
                </Button>
                <Button
                  onPress={() => setEditModalVisible(false)}
                  textColor="#004d40"
                >
                  Cancel
                </Button>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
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
  filterContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: "#e0f2f1",
    padding: 5,
    borderRadius: 10,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#004d40",
    marginHorizontal: 5,
    backgroundColor: "white",
  },
  filterButtonActive: {
    backgroundColor: "#004d40",
  },
  filterText: {
    color: "#004d40",
    fontWeight: "bold",
  },
  filterTextActive: {
    color: "white",
  },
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
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  statusText: {
    color: "#004d40",
    fontWeight: "bold",
  },
  details: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
    paddingTop: 8,
  },
  actionIcons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#00000088",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "90%",
    maxHeight: "90%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#004d40",
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 15,
  },
  categoryLabel: {
    fontWeight: "bold",
    marginBottom: 5,
  },
  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 15,
  },
  catOption: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#004d40",
    margin: 4,
  },
  catOptionSelected: {
    backgroundColor: "#004d40",
  },
  catText: {
    color: "#004d40",
  },
  catTextSelected: {
    color: "white",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
});

export default RequestStatus;
