import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import NumberButton from './components/NumberButton'
import OperatorButton from './components/OperatorButton'
import EqualButton from './components/EqualButton'
import Display from './components/Display'

function App() {

  const [currentValue, setCurrentValue] = useState('')
  const [operands, setOperands] = useState<number[]>([])
  const [operator, setOperator] = useState<null | string>(null);
  const [isEqual, setEqual] = useState<boolean>(false)

  function addValue(value: string | number) {
    let newCurrentValue = value
    console.log(isEqual)
    if (isEqual) {
      setEqual(false)
      setOperator(null) // очищаем оператор
      setCurrentValue(String(value))
    } else {
      setCurrentValue(`${currentValue}${newCurrentValue}`)
    }
  }

  const getFontSizeClass = () => {
    if (currentValue.length > 12) return 'xxsmall';
    if (currentValue.length > 9) return 'xsmall';
    if (currentValue.length > 6) return 'small';
    return '';
  };

  function addOperator(label: string) {
    setOperands([...operands, +currentValue])
    setCurrentValue('')
    setOperator(label)
    setEqual(false)

    if (operands.length > 2) {
      const nextOperands = [...operands, +currentValue]
      setCurrentValue(String(calc(nextOperands)))
    }
  }

  function cleanCalculator() {
    setCurrentValue('')
    setOperands([])
    setOperator(null)
    setEqual(false)
  }

  function changeSign() {
    setCurrentValue(String(-1 * Number(currentValue)))
  }

  function calculateExpression() {
    const nextOperands = [...operands, +currentValue]

    setOperands([])
    setCurrentValue(String(calc(nextOperands)))
    console.log(operands)
    setEqual(true)
  }

  function calc(operands: number[]) {
    let total = 0

    switch (operator) {
      case '+':
        total = operands.reduce((result, n) => result + n, 0)
        break;
      case '-':
        total = operands.reduce((result, n) => result - n)
        break
      case '/':
        total = operands.reduce((result, n) => result / n)
        break
      case '*':
        total = operands.reduce((result, n) => result * n)
        break
    }

    return total
  }

  

  return (
    <div className="calc__wrapper">
      <Display
        label={currentValue}
        operator={operator}
        prevNumber={operands[0]}
        isEqual={isEqual}
        isOverflow={getFontSizeClass()}
      />
      <div className="calc__keypad">
        <div className="calc__keypadOperators">
          <OperatorButton name='+/-' addOperator={changeSign} />
          <OperatorButton name='+' addOperator={addOperator} />
          <OperatorButton name='-' addOperator={addOperator} />
          <OperatorButton name='/' addOperator={addOperator} />
          <OperatorButton name='*' addOperator={addOperator} />
          <OperatorButton name='C' addOperator={cleanCalculator} />
        </div>
        <div className="calc__keypadOperands">
          <NumberButton name={1} addValue={addValue} />
          <NumberButton name={2} addValue={addValue} />
          <NumberButton name={3} addValue={addValue} />
          <NumberButton name={4} addValue={addValue} />
          <NumberButton name={5} addValue={addValue} />
          <NumberButton name={6} addValue={addValue} />
          <NumberButton name={7} addValue={addValue} />
          <NumberButton name={8} addValue={addValue} />
          <NumberButton name={9} addValue={addValue} />
          <NumberButton name={0} addValue={addValue} />
          <NumberButton name='.' addValue={addValue} />
          <EqualButton name='=' calculate={calculateExpression} />
        </div>

      </div>
    </div>
  )
}

export default App
