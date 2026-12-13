import { Text, View, ActivityIndicator } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import MyProfileScreen from "../screens/MyProfileScreen";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import CreateABuskScreen from "../screens/CreateABuskScreen";
import colours from "../config/colours";

const Stack = createNativeStackNavigator();

function UserStack({ navigation }) {
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [userId, setUserId] = useState(null);
	const [isLoading, setIsLoading] = useState(true);

	const nav = useNavigation();

	useEffect(() => {
		Promise.all([
			AsyncStorage.getItem("isAuthenticated"),
			AsyncStorage.getItem("userId"),
		]).then(([flag, storedUserId]) => {
			if (flag === "true" && storedUserId) {
				setUserId(Number(storedUserId));
				setIsAuthenticated(true);
				// nav.reset({index: 0,
				//     routes:[{name: 'MyProfile'}]
				// })
			}
			setIsLoading(false);
		});
	}, []);

	if (isLoading) {
		return (
			<View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
				<ActivityIndicator size="large" color="#008b8b" />
			</View>
		);
	}

	return (
		<Stack.Navigator initialRouteName={isAuthenticated ? "MyProfile" : "Login"}>
			<Stack.Screen name="Login" component={LoginScreen} />
			<Stack.Screen name="SignUp" component={SignupScreen} />
			<Stack.Screen
				name="MyProfile"
				component={MyProfileScreen}
				initialParams={{ userId }}
			/>
			<Stack.Screen
				name="CreateABusk"
				component={CreateABuskScreen}
				options={{
					title: "Create New Busk",
					headerTitleStyle: {
						fontWeight: "bold",
						fontSize: 23,
					},
					headerStyle: {
						backgroundColor: colours.secondaryBackground,
					},
				}}
			/>
		</Stack.Navigator>
	);
}

export default UserStack;
