// import React, { useState } from 'react';
// import { View, StyleSheet, Dimensions } from 'react-native';
// import { Text } from 'react-native-paper';
// import { TabView, SceneMap, TabBar } from 'react-native-tab-view';

// import ComplaintForm from './ComplaintForm';
// import RequestStatus from './RequestStatus';

// const initialLayout = { width: Dimensions.get('window').width };

// const MyServiceRequests = () => (
//   <RequestStatus  />
// );

// const AssignToMe = () => (
//   <View style={styles.placeholder}>
//     <Text>Assign to Me tab content will come here.</Text>
//   </View>
// );

// const LogNewRequest = () => (
//   <ComplaintForm />
// );

// const ServiceRequestScreen = () => {
//   const [index, setIndex] = useState(0);
//   const [routes] = useState([
//     { key: 'myRequests', title: 'My Service Request' },
//     { key: 'assignToMe', title: 'Assign to Me' },
//     { key: 'logRequest', title: 'Log New Request' },
//   ]);

//   const renderScene = SceneMap({
//     myRequests: MyServiceRequests,
//     assignToMe: AssignToMe,
//     logRequest: LogNewRequest,
//   });

//   const renderTabBar = (props) => (
//     <TabBar
//       {...props}
//       indicatorStyle={{ backgroundColor: '#004d40' }}
//       style={{ backgroundColor: 'white' }}
//       renderLabel={({ route, focused }) => (
//         <Text style={{ color: focused ? '#004d40' : 'gray', fontWeight: 'bold' }}>
//           {route.title}
//         </Text>
//       )}
//     />
//   );

//   return (
//     <TabView
//       navigationState={{ index, routes }}
//       renderScene={renderScene}
//       renderTabBar={renderTabBar}
//       onIndexChange={setIndex}
//       initialLayout={initialLayout}
//     />
//   );
// };

// const styles = StyleSheet.create({
//   placeholder: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
// });

// export default ServiceRequestScreen;
