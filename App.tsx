/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {Text,  StyleSheet,  View, Button, Alert, Image} from 'react-native';

//import { createNativeStackNavigator } from '@react-navigation/native-stack';

import {NavigationContainer} from "@react-navigation/native";

import { supabase } from './utils/supabase'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useChallengeStore} from "./stores/challengeStores.ts";
import {useEffect} from "react";

//let test = supabase; //just to avoid unused import error


//const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// function App() {
//   const isDarkMode = useColorScheme() === 'dark';
//
//   return (
//     <SafeAreaProvider>
//       <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
//       <AppContent />
//     </SafeAreaProvider>
//   );
// }

// @ts-ignore
function AppContent({ navigation }: any) {
    const challengeObj = useChallengeStore((state) => state.challenge);
    const setChallenge = useChallengeStore((state) => state.setChallenge);

    const grabImprovement = async () => {
        try {
            const { data, error } = await supabase
                .from('challenges')
                .select('*');

            if (error) {
                console.error(error);
                Alert.alert("Error", "Failed to fetch challenge");
                return;
            }

            if (!data || data.length === 0) {
                Alert.alert("No Challenges", "No challenges found in database");
                return;
            }

            // pick a random challenge (better than always [0])
            const random = data[Math.floor(Math.random() * data.length)];

            setChallenge(random);

            Alert.alert(
                "Daily Improvement",
                `${random.challenge} (+${random.points} pts)`
            );

        } catch (err) {
            console.error(err);
            Alert.alert("Error", "Something went wrong");
        }
    };

    return (
        <View>
            <View style={styles.headerContainer}>
                <Image
                    source={require('./imgs/impRouletteNoBG.png')}
                    style={{ width: 100, height: 100 }}
                />
                <Text style={styles.headerText}>Improvement Roulette</Text>
            </View>

            <View style={styles.bodyContainer}>
                <Text style={styles.instructionText}>
                    Click the button below to get your daily improvement challenge.
                </Text>

                <Button title="I'm Ready to Improve!" onPress={grabImprovement} />

                {challengeObj && (
                    <Text style={{ marginTop: 20 }}>
                        Current: {challengeObj.challenge} ({challengeObj.points} pts)
                    </Text>
                )}
            </View>

            <View style={styles.footerContainer}>
                <Text>Footer</Text>
            </View>
        </View>
    );
}

function DetailsScreen() {
    return (
        <View>
            <Text>Details Screen</Text>
        </View>
    );
}


function SettingsScreen() {
    return (
        <View>
            <Text>Settings Screen</Text>
        </View>
    );
}


//  function grabImprovement()
// {
//
// useEffect(() =>
//
//
// {
//
// const fetchChallenges = async () => {
//
//     const {data, error} =
//         supabase.from('challenges').select('challenge, points')  ;
//
//
//     if(error)
//     {
//         console.error('kill yourself');
//     }
//     else{
//         console.log(data, 'epic chungus win, kill yourself');
//     }
//     setChallenge(data || []);
// }
//
//
// });




//     //in theory this is where we grab the improvement challenge
//     let test = "this is where the challenge will be, preferably in a card with an animation or something. ";
//
//
//
//     Alert.alert("Daily Improvement", test);
// }
//


const styles = StyleSheet.create({
    headerContainer: {
      //  flex: 1,
        backgroundColor: 'white',
       height: '15%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        borderRadius:30,
        boxShadow: '5px 5px 5px 0px rgba(0, 0, 0, 0.5)',
        marginBottom: 40,
    },

    instructionText: {
        marginBottom: 20,
    },

    button: {
      color: 'white',
        backgroundColor: 'blue',
        padding: 10,


    },
    bodyContainer: {
   // flex: 2,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'white',
      height: '70%',

    },

    headerText: {
      color: 'black',
        fontSize: 30,
        fontWeight: 'bold',
    },

    footerContainer: {
        backgroundColor: 'white',
        height: '15%',
        flexDirection: 'row',




    },

    parent: {
        flexDirection: 'column',
        backgroundColor: 'white',

    }

});

export default function App() {
    return (
        // <NavigationContainer>
        //     <Stack.Navigator>
        //         <Stack.Screen name="Home" options={ {title : 'Home', headerShown : false} } component={AppContent} />
        //         <Stack.Screen name="Details" options={ {title : 'Details', headerShown : true} }  component={DetailsScreen} />
        //     </Stack.Navigator>
        // </NavigationContainer>

    <NavigationContainer>
        <Tab.Navigator>


            <Tab.Screen name="Details" component={DetailsScreen} options={{

                        headerShown: true,
                        tabBarIcon: ({ color, size, focused }) => (
                            <Ionicons
                                name={focused ? 'albums' : 'albums-outline'}
                                size={size}
                                color={color}
                            />
                        ),
                    }}
            />

            <Tab.Screen name="Home" component={AppContent}
                        options={{
                            headerShown: false,
                            tabBarIcon: ({ color, size, focused }) => (
                                <Ionicons
                                    name={focused ? 'home' : 'home-outline'}
                                    size={size}
                                    color={color}
                                />
                            ),
                        }}
            />



            <Tab.Screen name="Settings" component={SettingsScreen}
                        options={{
                            headerShown: true,
                            tabBarIcon: ({ color, size, focused }) => (
                                <Ionicons
                                    name={focused ? 'settings' : 'settings-outline'}
                                    size={size}
                                    color={color}
                                />
                            ),
                        }}
            />

        </Tab.Navigator>
    </NavigationContainer>
    );
}