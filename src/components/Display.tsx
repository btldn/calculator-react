import styles from './Display.module.css'

type DisplayProps = {
    label: string | number
    operator: string | null
    prevNumber: number
    isEqual: boolean
    isOverflow: string 
}

function Display(props: DisplayProps) {
    return (
        <div className={`${styles.calc__display} ${styles[props.isOverflow]}`}>
            <span className={styles.calc__displayText}>{props.label}</span>
            <div className={
                props.isEqual || !props.operator ? styles.calc__operator__hidden : styles.calc__operator
                }>
                {props.prevNumber} {props.operator}
            </div>
        </div>
    )

}

export default Display