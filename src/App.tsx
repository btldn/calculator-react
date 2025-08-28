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


  function addValue(value: string | number) {
    let newCurrentValue = value
    setCurrentValue(`${currentValue}${newCurrentValue}`)
  }

  function addOperator(label: string) {
    setOperands([...operands, +currentValue])
    console.log(operands)
    setCurrentValue('')
    setOperator(label)
    console.log(label)
  }

  function calculateExpression() {
    const nextOperands = [...operands, +currentValue]

    let total = 0

    switch (operator) {
      case '+':
        total = nextOperands.reduce((result, n) => result + n, 0)
        break;
      case '-':
        total = nextOperands.reduce((result, n) => result - n)
        break
      case '/':
        total = nextOperands.reduce((result, n) => result / n)
        break
      case '*':
        total = nextOperands.reduce((result, n) => result * n)
        break
    }

    setCurrentValue(String(total))

  }

  return (
    <div className="calc__wrapper">
      <Display label={currentValue} />
      <div className="calc__keypad">

        <OperatorButton name='+' addOperator={addOperator} />
        <OperatorButton name='-' addOperator={addOperator} />
        <OperatorButton name='/' addOperator={addOperator} />
        <OperatorButton name='*' addOperator={addOperator} />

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

        <EqualButton name='=' calculate={calculateExpression} />
      </div>
    </div>
  )
}

export default App
