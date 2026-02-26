import { StyleSheet, Text, View } from 'react-native';

import { PieChart } from "react-native-gifted-charts";

export default function TabOneScreen() {

  const data=[ {value:50}, {value:80}, {value:90}, {value:70} ]

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab One</Text>
      
      <PieChart 
        data={data}
        radius={100}
        shadow={true}
        shadowColor={""}
        backgroundColor='#ffffff'
        showText={true}
        textColor='#ff0000'
        textSize={20}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },

});
