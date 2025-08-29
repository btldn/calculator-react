import styles from './Button.module.css'

type ButtonProps = {
    name: number | string;
    addValue: (name: number | string) => void;
}

function NumberButton(props: ButtonProps) {
    return (
        <button 
            type='button' 
            className={styles.calc__buttonNumber} 
            onClick={() => props.addValue(props.name)}>
            <span>{props.name}</span>
        </button>
    )
}

export default NumberButton