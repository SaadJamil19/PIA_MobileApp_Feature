import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import {
  Card,
  TextInput,
  Divider,
  Chip,
  Button,
  Menu,
} from "react-native-paper";
import { ComplaintContext } from "./Context";

const ComplaintDetails = ({ route, navigation }) => {
  const {
    userRole,
    userName,
    assignComplaint,
    updateComplaintStatus,
    resolveComplaint,
    addFEComment,
  } = useContext(ComplaintContext);
  const { complaint } = route.params;

  const [assignMenuVisible, setAssignMenuVisible] = useState(false);
  const [assignedEngineer, setAssignedEngineer] = useState("");
  const [newComment, setNewComment] = useState("");

  const engineers = [
    { id: "1", name: "Mr Asim" },
    // When integrated with API, dynamically fill this
  ];

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={100}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <Card style={styles.card} key={complaint.id}>
          <View>
            <Text style={styles.label}>
              Request Id: <Text style={styles.bold}>{complaint.id}</Text>
            </Text>
            <Chip
              style={[
                styles.statusChip,
                complaint.status === "resolved"
                  ? styles.resolved
                  : styles.pending,
                { alignSelf: "flex-start", marginTop: 6 },
              ]}
            >
              {complaint.status.toUpperCase()}
            </Chip>
          </View>

          <Divider style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.detail}>📅 Request Date: {complaint.date}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.detail}>📍 Location: {complaint.location}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.detail}>
              📞 Mobile No: {complaint.mobileNo}
            </Text>
          </View>
          {complaint.ipAddress ? (
            <View style={styles.row}>
              <Text style={styles.detail}>
                🌐 IP Address: {complaint.ipAddress}
              </Text>
            </View>
          ) : null}
          {complaint.phoneExt ? (
            <View style={styles.row}>
              <Text style={styles.detail}>
                ☎️ Phone Ext: {complaint.phoneExt}
              </Text>
            </View>
          ) : null}
          {complaint.roomNo ? (
            <View style={styles.row}>
              <Text style={styles.detail}>🏢 Room No: {complaint.roomNo}</Text>
            </View>
          ) : null}
          <View style={styles.row}>
            <Text style={styles.detail}>
              👤 Created By: {complaint.createdBy}
            </Text>
          </View>

          <Divider style={styles.divider} />

          <Text style={styles.label}>Details:</Text>
          <Text style={styles.content}>{complaint.requestDetails}</Text>

          <Text style={[styles.label, { marginTop: 10 }]}>Categories:</Text>
          <View style={styles.chipContainer}>
            {complaint.categories.map((cat, index) => (
              <Chip key={index} style={styles.categoryChip}>
                {cat}
              </Chip>
            ))}
          </View>

          {/* Communication Log - Static for now */}
          <Text style={[styles.label, { marginTop: 15 }]}>
            Communication Log
          </Text>
          <Text style={styles.logText}>12-Dec-2024 Request received</Text>
          <Text style={styles.logText}>13-Dec-2024 Assigned to Mr Asim</Text>
          <Text style={styles.logText}>14-Dec-2024 Forwarded to Mr Khan</Text>
          <Text style={styles.logText}>15-Dec-2024 Request resolved</Text>

          {/* Field Eng Comments Section */}
          <Text style={[styles.label, { marginTop: 15 }]}>
            Field Eng Comments
          </Text>

          {Array.isArray(complaint.feComments) &&
          complaint.feComments.length > 0 ? (
            complaint.feComments.map((c, index) => (
              <View key={index} style={styles.readOnlyComment}>
                <Text>{c.text}</Text>
                <Text style={{ fontSize: 10, color: "gray", marginTop: 4 }}>
                  - {c.author} on {c.time}
                </Text>
              </View>
            ))
          ) : (
            <Text style={styles.readOnlyComment}>No comments yet.</Text>
          )}

          {/* Field Engineer Only: Add Comment & Resolve */}
          {userRole === "F" && (
            <View>
              <TextInput
                style={styles.commentBox}
                placeholder="Write your comment here..."
                multiline
                value={newComment}
                onChangeText={setNewComment}
              />
              <Button
                mode="contained"
                onPress={() => {
                  if (!newComment.trim()) return;

                  addFEComment(complaint.id, {
                    text: newComment.trim(),
                    author: userName,
                    time: new Date().toLocaleString(),
                  });

                  setNewComment("");
                }}
                style={{ marginTop: 10, backgroundColor: "#004d40" }}
              >
                💬 Add Comment
              </Button>

              {complaint.status !== "resolved" && (
                <Button
                  mode="contained"
                  onPress={() => {
                    const commentText = newComment.trim();
                    const updatedComments = [...(complaint.feComments || [])];

                    if (commentText) {
                      updatedComments.push({
                        text: "✅ Resolved: " + commentText,
                        author: userName,
                        time: new Date().toLocaleString(),
                      });
                    } else {
                      updatedComments.push({
                        text: "✅ Resolved ",
                        author: userName,
                        time: new Date().toLocaleString(),
                      });
                    }

                    resolveComplaint(complaint.id, updatedComments);
                    setNewComment("");
                    Alert.alert("Success", "Complaint marked as resolved.");
                    navigation.goBack();
                  }}
                  style={{ marginTop: 10, backgroundColor: "#004d40" }}
                >
                  ✅ Resolve
                </Button>
              )}
            </View>
          )}

          {/* Admin Only: Assign Engineer */}
          {userRole === "A" && complaint.status !== "resolved" && (
            <View>
              <Text style={[styles.label, { marginTop: 15 }]}>Assign To</Text>
              <View style={{ alignSelf: "flex-start" }}>
                <Menu
                  visible={assignMenuVisible}
                  onDismiss={() => setAssignMenuVisible(false)}
                  anchor={
                    <Button
                      mode="outlined"
                      onPress={() => setAssignMenuVisible(true)}
                      style={styles.dropdownButton}
                      textColor="#004d40"
                      icon="chevron-down"
                      contentStyle={{ flexDirection: "row-reverse" }}
                    >
                      {assignedEngineer || "Select Engineer"}
                    </Button>
                  }
                >
                  {engineers.map((eng) => (
                    <Menu.Item
                      key={eng.id}
                      onPress={() => {
                        setAssignedEngineer(eng.name);
                        setAssignMenuVisible(false);
                        assignComplaint(complaint.id, eng.name);
                      }}
                      title={eng.name}
                    />
                  ))}
                </Menu>
              </View>
            </View>
          )}
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f0f0f0",
  },
  card: {
    padding: 20,
    borderRadius: 10,
    backgroundColor: "#ffffff",
    elevation: 3,
  },
  row: {
    flexDirection: "row",
    marginBottom: 6,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#004d40",
  },
  content: {
    fontSize: 15,
    color: "#333",
    marginTop: 4,
  },
  detail: {
    fontSize: 14,
    color: "#555",
  },
  logText: {
    fontSize: 13,
    color: "#555",
    marginTop: 3,
  },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 6,
  },
  categoryChip: {
    marginRight: 6,
    marginBottom: 6,
    backgroundColor: "#e0f2f1",
  },
  divider: {
    marginVertical: 10,
  },
  commentBox: {
    borderWidth: 1,
    borderColor: "#004d40",
    borderRadius: 8,
    padding: 10,
    minHeight: 80,
    marginTop: 6,
    backgroundColor: "#fff",
    textAlignVertical: "top",
  },
  bold: {
    fontWeight: "bold",
  },
  statusChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  resolved: {
    backgroundColor: "#e0f2f1",
  },
  pending: {
    backgroundColor: "#e0f2f1",
  },
  readOnlyComment: {
    fontSize: 14,
    color: "#555",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    marginTop: 6,
    textAlignVertical: "top",
  },
  dropdownButton: {
    marginTop: 10,
    borderColor: "#004d40",
    borderWidth: 1,
  },
});

export default ComplaintDetails;
