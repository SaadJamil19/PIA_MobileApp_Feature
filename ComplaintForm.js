import React, { useEffect, useState, useContext } from "react";
import {
  View,
  StyleSheet,
  Keyboard,
  TouchableWithoutFeedback,
  Platform,
  KeyboardAvoidingView,
  Alert,
  ScrollView,
} from "react-native";

import {
  Text,
  TextInput,
  Button,
  Checkbox,
  HelperText,
  Surface,
  Title,
  Menu,
  Icon,
} from "react-native-paper";
//import { ApiCalling ,ApiTokenGenerate} from './Network/Api';
import { ComplaintContext } from "./Context";
const ComplaintForm = ({ navigation }) => {
  const { addComplaint, userRole } = useContext(ComplaintContext);

  const [mobileNo, setMobileNo] = useState("");
  const [phoneExt, setPhoneExt] = useState("");
  const [roomNo, setRoomNo] = useState("");
  const [ipAddress, setIpAddress] = useState("");
  const [location, setLocation] = useState("");
  const [problemCategory, setProblemCategory] = useState([]);
  const [requestDetails, setRequestDetails] = useState("");
  const [allComplaints, setAllComplaints] = useState([]);
  const [programMenuVisible, setProgramMenuVisible] = useState(false);
  const [programName, setProgramName] = useState("");
  const [programId, setProgramId] = useState("");
  const [locationMenuVisible, setLocationMenuVisible] = useState(false);

  const locations = [
    { value: "MED_Air", label: "Airport Medical" },
    { value: "ISD", label: "Computer Building" },
    { value: "CREWMED", label: "Crew Medical" },
    { value: "DOMCAR", label: "Domestic Cargo" },
    { value: "ERP", label: "Emergency Response Planning" },
    { value: "EMP", label: "Employment Building" },
    { value: "ENGOVH", label: "Engine Overhaul" },
    { value: "FLT_KIT", label: "Flight Kitchen" },
    { value: "FLT OPS", label: "Flight Operation Building" },
    { value: "FLT SAFE", label: "Flight Safety Building" },
    { value: "FOKKER", label: "Fokker Gate" },
    { value: "HEAD OFF", label: "Head Office Building" },
    { value: "INTCAR", label: "International Cargo" },
    { value: "ISPAHANI", label: "Ispahani Hanger" },
    { value: "ITSTOR", label: "IT Store" },
    { value: "JT", label: "Jinnah Terminal" },
    { value: "KBO", label: "Karachi Booking Office" },
    { value: "KARSAZ", label: "Karsaz Medical" },
    { value: "MT", label: "Motor Transport Building" },
    { value: "OTHER", label: "Other locations" },
    { value: "PHEUM", label: "Pheumatic Shop" },
    { value: "PTC", label: "PIA Training Center" },
    { value: "PREC", label: "Precision Engineering" },
    { value: "P&L", label: "Procurement and Logistic Building" },
    { value: "SHFICRT", label: "Shafi Court" },
    { value: "SPEEDEX", label: "Speedex building" },
    { value: "TESTBCH", label: "Test Bench" },
    { value: "TGS", label: "TGS (Technical Ground Services)" },
    { value: "TOWNSHIP", label: "Town Ship Medical" },
  ];

  const programs = [
    { id: 1, name: "System Support" },
    { id: 2, name: "TMS" },
    { id: 4, name: "ERP" },
    { id: 5, name: "IT Infrastructure" },
    { id: 6, name: "Self Request Portal" },
  ];
  //useEffect(() => {
  // CallApi()
  //},[]);

  // const CallApi= async()=>{
  //  const res=  await ApiCalling(`https://piacconnect.piac.com.pk/SystemSupportMobileApi/WebService1.asmx/CreateSupportTicket?Subject=${1}&Body=&Pno=&token=${ApiTokenGenerate()}`)
  // console.location(res)
  // }
  // const submitToServer = async () => {
  //   const categories = problemCategory.join(",");

  //   const soapBody = `
  //   <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  //                  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  //                  xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  //     <soap:Body>
  //       <SaveComplaint xmlns="http://tempuri.org/">
  //         <mobileNo>${mobileNo}</mobileNo>
  //         <location>${location}</location>
  //         <programId>${programId}</programId>
  //         <programName>${programName}</programName>
  //         <problemCategory>${categories}</problemCategory>
  //         <requestDetails>${requestDetails}</requestDetails>
  //       </SaveComplaint>
  //     </soap:Body>
  //   </soap:Envelope>
  // `;

  //   try {
  //     const response = await fetch(
  //       "http://192.168.137.1:44326/WebService1.asmx/SaveComplaint",
  //       {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "text/xml;charset=UTF-8",
  //           SOAPAction: "http://tempuri.org/SaveComplaint",
  //         },
  //         body: soapBody,
  //       }
  //     );

  //     const text = await response.text();

  //     if (text.includes("<SaveComplaintResult>true</SaveComplaintResult>")) {
  //       Alert.alert("Success", "Complaint saved to server.");
  //     } else {
  //       Alert.alert("Failed", "Could not save complaint to server.");
  //     }
  //   } catch (error) {
  //     Alert.alert("Error", error.message);
  //   }
  // };

  const toggleCategory = (category) => {
    if (problemCategory.includes(category)) {
      setProblemCategory(problemCategory.filter((item) => item !== category));
    } else {
      setProblemCategory([...problemCategory, category]);
    }
  };

  const handleSubmit = () => {
    if (!programId || !programName) {
      Alert.alert(
        "Program Missing",
        "Please select a program before submitting."
      );
      return;
    }

    if (!mobileNo.trim() || !location.trim() || !requestDetails.trim()) {
      Alert.alert(
        "Incomplete Form",
        "Please fill all the fields before submitting."
      );
      return;
    }

    if (problemCategory.length === 0) {
      Alert.alert(
        "No Category Selected",
        "Please select at least one category"
      );
      return;
    }

    const newComplaint = {
      id: Date.now().toString(),
      mobileNo,
      phoneExt,
      roomNo,
      ipAddress,
      location,
      categories: problemCategory,
      requestDetails,
      status: "pending",
      date: new Date().toISOString().split("T")[0],
      createdBy: userRole,

      programId,
      programName,
    };

    //submitToServer();

    // Add to state array
    setAllComplaints([...allComplaints, newComplaint]);
    addComplaint(newComplaint);
    Alert.alert("Success", "Complaint submitted successfully!");

    // Reset form
    setMobileNo("");
    setPhoneExt("");
    setRoomNo("");
    setIpAddress("");
    setLocation("");
    setProblemCategory([]);
    setRequestDetails("");
    setProgramId("");
    setProgramName("");
  };

  const handleCheckRequests = () => {
    navigation.navigate("RequestStatus", { complaints: allComplaints });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "android" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "android" ? 20 : 100}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          {/* Form header */}
          {/* <Surface style={styles.mainBox}>
            <Title style={styles.main}>Complaint Form</Title>
          </Surface> */}

          <Text style={styles.heading}>User Information</Text>

          <TextInput
            label="Mobile No"
            value={mobileNo}
            onChangeText={setMobileNo}
            keyboardType="phone-pad"
            mode="outlined"
            style={styles.input}
            outlineColor="#004d40"
            activeOutlineColor="#004d40"
          />

          <TextInput
            label="Phone Extension (Ext)"
            value={phoneExt}
            onChangeText={setPhoneExt}
            keyboardType="number-pad"
            mode="outlined"
            style={styles.input}
            outlineColor="#004d40"
            activeOutlineColor="#004d40"
          />

          <TextInput
            label="Room Number"
            value={roomNo}
            onChangeText={setRoomNo}
            mode="outlined"
            style={styles.input}
            outlineColor="#004d40"
            activeOutlineColor="#004d40"
          />

          <TextInput
            label="IP Address"
            value={ipAddress}
            onChangeText={setIpAddress}
            keyboardType="decimal-pad"
            mode="outlined"
            style={styles.input}
            outlineColor="#004d40"
            activeOutlineColor="#004d40"
          />

          <Text style={styles.subHeading}>Select Location</Text>

          <Menu
            visible={locationMenuVisible}
            onDismiss={() => setLocationMenuVisible(false)}
            anchor={
              <TouchableWithoutFeedback
                onPress={() => setLocationMenuVisible(true)}
              >
                <View style={styles.customDropdown}>
                  <Text style={styles.dropdownText}>
                    {location || "Choose Location"}
                  </Text>
                  <Icon source="chevron-down" size={24} color="#004d40" />
                </View>
              </TouchableWithoutFeedback>
            }
          >
            <ScrollView style={{ maxHeight: 200 }}>
              {locations.map((loc) => (
                <Menu.Item
                  key={loc.value}
                  onPress={() => {
                    setLocation(loc.label);
                    setLocationMenuVisible(false);
                  }}
                  title={loc.label}
                />
              ))}
            </ScrollView>
          </Menu>

          <Text style={styles.subHeading}>Select Program</Text>

          <Menu
            visible={programMenuVisible}
            onDismiss={() => setProgramMenuVisible(false)}
            anchor={
              <TouchableWithoutFeedback
                onPress={() => setProgramMenuVisible(true)}
              >
                <View style={styles.customDropdown}>
                  <Text style={styles.dropdownText}>
                    {programName || "Choose Program"}
                  </Text>
                  <Icon source="chevron-down" size={24} color="#004d40" />
                </View>
              </TouchableWithoutFeedback>
            }
          >
            {programs.map((program) => (
              <Menu.Item
                key={program.id}
                onPress={() => {
                  setProgramId(program.id);
                  setProgramName(program.name);
                  setProgramMenuVisible(false);
                }}
                title={program.name}
              />
            ))}
          </Menu>

          <Text style={styles.heading}>Service Request Details</Text>

          <Text style={styles.subHeading}>Problem Category</Text>
          <View style={styles.checkboxContainer}>
            {["Hardware", "Software", "Network", "Internet"].map((category) => (
              <View key={category} style={styles.checkboxItem}>
                <Checkbox
                  status={
                    problemCategory.includes(category) ? "checked" : "unchecked"
                  }
                  onPress={() => toggleCategory(category)}
                  color="#004d40"
                />
                <Text>{category}</Text>
              </View>
            ))}
          </View>

          <TextInput
            label="Request Details"
            value={requestDetails}
            onChangeText={setRequestDetails}
            mode="outlined"
            multiline
            numberOfLines={5}
            style={styles.input}
            outlineColor="#004d40"
            activeOutlineColor="#004d40"
          />

          <Button
            mode="contained"
            onPress={handleSubmit}
            style={styles.submitButton}
            buttonColor="#004d40"
          >
            Submit
          </Button>

          <Button
            mode="outlined"
            onPress={handleCheckRequests}
            style={styles.secondaryButton}
            textColor="#004d40"
          >
            Check Your Requests
          </Button>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#FAFAFA",
  },
  mainBox: {
    backgroundColor: "#004d40",
    paddingVertical: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: "center",
    marginTop: 30,
  },
  main: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 15,
    textAlign: "center",
  },
  subHeading: {
    fontSize: 16,
    fontWeight: "900",
    marginTop: 10,
    marginBottom: 5,
  },
  input: {
    marginBottom: 15,
  },
  checkboxContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 15,
    justifyContent: "space-between",
  },
  checkboxItem: {
    flexDirection: "row",
    alignItems: "center",
    width: "48%",
    marginBottom: 10,
  },
  submitButton: {
    marginTop: 10,
  },
  secondaryButton: {
    marginTop: 10,
    borderColor: "#004d40",
    borderWidth: 1,
    marginBottom: 20,
  },
  dropdown: {
    marginBottom: 15,
    borderColor: "#004d40",
    borderRadius: 0,
  },
  customDropdown: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderColor: "#004d40",
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 4,
    marginBottom: 15,
    backgroundColor: "#ffffff",
  },
  dropdownText: {
    fontSize: 16,
    color: "#004d40",
  },
  dropdownIcon: {
    fontSize: 16,
    color: "#004d40",
  },
});

export default ComplaintForm;
