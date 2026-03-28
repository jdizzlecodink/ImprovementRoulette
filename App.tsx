/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {Text, StatusBar, StyleSheet, useColorScheme, View, Button, Alert, Image} from 'react-native';
import {
  SafeAreaProvider,

} from 'react-native-safe-area-context';


function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {

  return (
            <View >

                <View style={styles.headerContainer}>
                    {/*header of the page*/}

                    <Image  source={require('./imgs/impRouletteNoBG.png')}
                            style={{width: 100, height: 100}}/>
                    <Text style={styles.headerText}>
                        Improvement Roulette
                    </Text>

                </View>
                <View style={styles.bodyContainer}>

                    {/*body of the page*/}
                    <Text style={ styles.instructionText }>Click the button below to get your daily improvement challenge.</Text>
                    <Button  title="I'm Ready to Improve!" onPress={grabImprovement} />

                </View>
                <View style={styles.footerContainer}>

                    {/*footer / nav bar of the page*/}

                    <Text>nav bar </Text>
                </View>


            </View>


  );
}



function grabImprovement()
{


    //in theory this is where we grab the improvement challenge
    let test = "this is where the challenge will be, preferably in a card with an animation or something. ";



    Alert.alert("Daily Improvement", test);
}



const styles = StyleSheet.create({
    headerContainer: {
      //  flex: 1,
        backgroundColor: 'white',
       height: '15%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        borderRadius:50,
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



    },

    parent: {
        flexDirection: 'column',

    }

});

export default App;
