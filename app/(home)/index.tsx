import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { PieChart } from "react-native-gifted-charts";

const App = () => {

  const [ valueOne, setValueOne ] = useState(1);
  const [ valueTwo, setValueTwo ] = useState(10);
  const [ valueThree, setValueThree ] = useState(11);
  const [ focus, setFocus ] = useState(false);

  const pieData = [
  { value: valueOne, color: '#009FFF', gradientCenterColor: '#006DFF' }, // focused: aumenta tamanho do campo
  { value: valueTwo, color: '#93FCF8', gradientCenterColor: '#3BE9DE' },
  { value: valueThree, color: '#BDB2FA', gradientCenterColor: '#8F80F3' }
];

const renderDot = (color: any) => {
  return (
    <View
      style={{
        height: 10,
        width: 10,
        borderRadius: 5,
        backgroundColor: color,
        marginRight: 10,
      }}
    />
  );
};

const renderLegendComponent = () => {
  return (
    <>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          marginBottom: 10,
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            width: 120,
            marginRight: 20,
          }}>
          {renderDot('#006DFF')}
          <Text style={{color: 'white'}}>Unit 1: {valueOne}</Text>
        </View>
        <View
          style={{flexDirection: 'row', alignItems: 'center', width: 120}}>
          {renderDot('#8F80F3')}
          <Text style={{color: 'white'}}>Unit 2: {valueTwo}</Text>
        </View>
      </View>
      <View style={{flexDirection: 'row', justifyContent: 'center'}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            width: 120,
            marginStart: "-41%",
          }}>
          {renderDot('#3BE9DE')}
          <Text style={{color: 'white'}}>Unit 3: {valueThree}</Text>
        </View>
      </View>
    </>
  );
};

function addValueOne() { setValueOne(valueOne + 1); }
function removeValueOne() { setValueOne(valueOne - 1); }

function addValueTwo() { setValueTwo(valueTwo + 1); }
function removeValueTwo() { setValueTwo(valueTwo - 1); }

function addValueThree() { setValueThree(valueThree + 1); }
function removeValueThree() { setValueThree(valueThree - 1); }

return (
  <View
    style={{
      paddingVertical: 100,
      backgroundColor: '#ffffff',
      flex: 1,
    }}>
    <View
      style={{
        margin: 20,
        padding: 16,
        borderRadius: 20,
        backgroundColor: '#232B5D',
      }}>
      <Text style={{color: 'white', fontSize: 16, fontWeight: 'bold'}}>
        Performance
      </Text>
      <View style={{padding: 20, alignItems: 'center'}}>
        <PieChart
          data={pieData}
          donut
          showGradient
          sectionAutoFocus
          radius={90}
          innerRadius={60}
          innerCircleColor={'#232B5D'}
          centerLabelComponent={() => {
            return (
              <View style={{justifyContent: 'center', alignItems: 'center'}}>
                <Text
                  style={{fontSize: 22, color: 'white', fontWeight: 'bold'}}>
                  {valueOne}
                </Text>
                <Text style={{fontSize: 14, color: 'white'}}>Excellent</Text>
              </View>
            );
          }}
        />
      </View>
      {renderLegendComponent()}
    </View>

    <TouchableOpacity style={[styles.buttonStyle, { backgroundColor: "#009FFF", marginStart: 40 }]} onPress={addValueOne}>
      <Text style={ styles.textStyle }>+1</Text>
    </TouchableOpacity>

    <TouchableOpacity style={[styles.buttonStyle, { backgroundColor: "#009FFF", top: '1%', marginStart: 40 }]} onPress={removeValueOne}>
      <Text style={ styles.textStyle }>-1</Text>
    </TouchableOpacity>

    <TouchableOpacity style={[styles.buttonStyle, { backgroundColor: "#93FCF8", top: '-20%', marginStart: 90 }]} onPress={addValueTwo}>
      <Text style={ styles.textStyle }>+2</Text>
    </TouchableOpacity>

    <TouchableOpacity style={[styles.buttonStyle, { backgroundColor: "#93FCF8", top: '-19%', marginStart: 90 }]} onPress={removeValueTwo}>
      <Text style={ styles.textStyle }>-2</Text>
    </TouchableOpacity>

    <TouchableOpacity style={[styles.buttonStyle, { backgroundColor: "#BDB2FA", top: '-40%', marginStart: 140  }]} onPress={addValueThree}>
      <Text style={ styles.textStyle }>+3</Text>
    </TouchableOpacity>

    <TouchableOpacity style={[styles.buttonStyle, { backgroundColor: "#BDB2FA", top: '-39%', marginStart: 140 }]} onPress={removeValueThree}>
      <Text style={ styles.textStyle }>-3</Text>
    </TouchableOpacity>


    <TouchableOpacity 
      style={{ height: '10%', width: '80%', backgroundColor: "#BDB2FA", marginTop: '-60%', marginStart: '10%' }} 
      onPress={removeValueThree}>
      <Text style={ styles.textStyle }>-3</Text>
    </TouchableOpacity>

  </View>);
}

export default App;

const styles = StyleSheet.create({
      
      buttonStyle: { 
        height: '10%',
        width:'10%',
        alignItems:"center",
        justifyContent: "center",
        borderRadius: 10,
      },

      textStyle: { 
        color: "#FFFFFF",
        fontWeight: "bold" 
      }

});