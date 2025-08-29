import styles from './Button.module.css'

type ButtonProps = {
    name: string;
    addOperator: (name: string) => void;
}

function OperatorButton(props: ButtonProps) {
    return (
        <button 
            type='button' 
            className={styles.calc__buttonOperator} 
            onClick={() => props.addOperator(props.name)}>
            <span>{props.name}</span>
        </button>
    )
}

export default OperatorButton