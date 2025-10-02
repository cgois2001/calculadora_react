import Button from "./components/Button";
import Input from "./components/Input";

import {Content, Container, Row} from './styles'
import { useState } from "react";

const App = ({titulo}) => {

    const [currentNumber, setCurrentNumber] = useState('0');
    const [firstNumber, setFirstNumber] = useState('0');
    const [operation, setOperation] = useState('');

    const handleClear = () => {
        setCurrentNumber('0')
        setFirstNumber('')
        setOperation('')
    }

    const handleBackspace = () => {
        setCurrentNumber(currentNumber.substring(0, currentNumber.length - 1))
    }

    const handleAddNumber = (number) => {
        setCurrentNumber(prev => {
            if(number === '.' && prev.includes('.'))
                return prev
            return `${prev === '0' ? '' : prev}${number}`
        })
    }

    const handleSum = () => {
        if(firstNumber === ''){
            setFirstNumber(String(currentNumber))
            setCurrentNumber('')
            setOperation('+')
            return
        }
        const sum = Number(firstNumber) + Number(currentNumber)
        setCurrentNumber(String(sum))
        setFirstNumber('')
        setOperation('')
    }

    const handleSubtract = () => {
        if(firstNumber === ''){
            setFirstNumber(String(currentNumber))
            setCurrentNumber('')
            setOperation('-')
            return
        }
        const diference = Number(firstNumber) - Number(currentNumber)
        setCurrentNumber(String(diference))
        setFirstNumber('')
        setOperation('')
    }

    const handleMultiply = () => {
        if(firstNumber === ''){
            setFirstNumber(String(currentNumber))
            setCurrentNumber('')
            setOperation('*')
            return
        }
        const product = Number(firstNumber) * Number(currentNumber)
        setCurrentNumber(String(product))
        setFirstNumber('')
        setOperation('')
    }

    const handleDivide = () => {
        if(firstNumber === ''){
            setFirstNumber(String(currentNumber))
            setCurrentNumber('')
            setOperation('/')
            return
        }
        const quotient = Number(firstNumber) / Number(currentNumber)
        setCurrentNumber(String(quotient))
        setFirstNumber('')
        setOperation('')
    }

    const handleEquals = () => {
        if(firstNumber !== '' && operation !== '' && currentNumber !== ''){
            setFirstNumber(String(currentNumber))
            setCurrentNumber('')
            switch (operation) {
                case '+':
                    handleSum()
                    break
                case '-':
                    handleSubtract()
                    break
                case '*':
                    handleMultiply()
                    break
                case '/':
                    handleDivide()
                    break
                default :
                    break
            }
        }
    }

    return (
        <div className="App">
            <Container>
                <Content>
                    <Input value={currentNumber}/>
                    <Row>
                        <Button label={'7'} onClick={() => handleAddNumber('7')}/>
                        <Button label={'8'} onClick={() => handleAddNumber('8')}/>
                        <Button label={'9'} onClick={() => handleAddNumber('9')}/>
                        <Button label={'+'} onClick={() => handleSum()}/>
                    </Row>
                    <Row>
                        <Button label={'4'} onClick={() => handleAddNumber('4')}/>
                        <Button label={'5'} onClick={() => handleAddNumber('5')}/>
                        <Button label={'6'} onClick={() => handleAddNumber('6')}/>
                        <Button label={'-'} onClick={() => handleSubtract()}/>
                    </Row>
                    <Row>
                        <Button label={'1'} onClick={() => handleAddNumber('1')}/>
                        <Button label={'2'} onClick={() => handleAddNumber('2')}/>
                        <Button label={'3'} onClick={() => handleAddNumber('3')}/>
                        <Button label={'*'} onClick={() => handleMultiply()}/>
                    </Row>
                    <Row>
                        <Button label={'C'} onClick={() => handleClear()}/>
                        <Button label={'0'} onClick={() => handleAddNumber('0')}/>
                        <Button label={'.'} onClick={() => handleAddNumber('.')}/>
                        <Button label={'/'} onClick={() => handleDivide()}/>
                    </Row>
                    <Row>
                        <Button label={'<'} onClick={() => handleBackspace()}/>
                        <Button label={'='} onClick={() => handleEquals()}/>
                    </Row>
                </Content>
            </Container>
        </div>
    );
}
export default App;
