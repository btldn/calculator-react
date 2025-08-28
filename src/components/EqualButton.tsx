import styles from './Button.module.css'

type ButtonProps = {
    name: string;
    calculate: (name: string) => void;
}

function EqualButton(props: ButtonProps) {
    return (
        <button 
            type='button' 
            className={styles.calc__buttonNumber} 
            onClick={() => props.calculate(props.name)}>
            <span>{props.name}</span>
        </button>
    )
}

export default EqualButton