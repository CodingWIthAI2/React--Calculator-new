import React, { useState } from 'react';
import './Calculator.css'; // Import your CSS file for styling

function Calculator() {
    const [currentInput, setCurrentInput] = useState('0');
    const [previousInput, setPreviousInput] = useState('');
    const [operation, setOperation] = useState(null);

    const handleNumber = (value) => {
        setCurrentInput(prev => 
            prev === '0' && value !== '.' ? value : prev + value
        );
    };

    const handleOperator = (value) => {
        switch (value) {
            case 'C':
                setCurrentInput('0');
                setPreviousInput('');
                setOperation(null);
                break;
            case '⌫':
                setCurrentInput(prev => {
                    const newValue = prev.slice(0, -1);
                    return newValue === '' ? '0' : newValue;
                });
                break;
            case '=':
                calculate();
                break;
            default:
                setOperation(value);
                setPreviousInput(currentInput);
                setCurrentInput('0');
                break;
        }
    };

    const calculate = () => {
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);
        if (isNaN(prev) || isNaN(current)) return;

        let result;
        switch (operation) {
            case '+': result = prev + current; break;
            case '-': result = prev - current; break;
            case '×': result = prev * current; break;
            case '÷': result = prev / current; break;
            default: return;
        }

        setCurrentInput(String(result));
        setOperation(null);
        setPreviousInput('');
    };

    const handleInput = (value) => {
        if (!isNaN(value) || value === '.') {
            handleNumber(value);
        } else {
            handleOperator(value);
        }
    };

    return (
        <div className="calculator">
            <div className="display">
                <div className="equation" data-equation>
                    {previousInput} {operation}
                </div>
                <div className="result" data-result>
                    {currentInput}
                </div>
            </div>
            <div className="buttons">
                <button data-value="C" onClick={() => handleInput('C')}>C</button>
                <button data-value="⌫" onClick={() => handleInput('⌫')}>⌫</button>
                <button data-value="%" onClick={() => handleInput('%')}>%</button>
                <button data-value="÷" onClick={() => handleInput('÷')}>÷</button>
                <button data-value="7" onClick={() => handleInput('7')}>7</button>
                <button data-value="8" onClick={() => handleInput('8')}>8</button>
                <button data-value="9" onClick={() => handleInput('9')}>9</button>
                <button data-value="×" onClick={() => handleInput('×')}>×</button>
                <button data-value="4" onClick={() => handleInput('4')}>4</button>
                <button data-value="5" onClick={() => handleInput('5')}>5</button>
                <button data-value="6" onClick={() => handleInput('6')}>6</button>
                <button data-value="-" onClick={() => handleInput('-')}>-</button>
                <button data-value="1" onClick={() => handleInput('1')}>1</button>
                <button data-value="2" onClick={() => handleInput('2')}>2</button>
                <button data-value="3" onClick={() => handleInput('3')}>3</button>
                <button data-value="+" onClick={() => handleInput('+')}>+</button>
                <button data-value="0" onClick={() => handleInput('0')}>0</button>
                <button data-value="." onClick={() => handleInput('.')}>.</button>
                <button data-value="=" onClick={() => handleInput('=')}>=</button>
            </div>
        </div>
    );
}

export default Calculator;