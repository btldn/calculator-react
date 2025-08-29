import styles from './Display.module.css'

type DisplayProps = {
    label: string | number
    operator: string | null
    prevNumber: number
    isEqual: boolean
}

function Display(props: DisplayProps) {
    return (
        <div className={styles.calc__display}>
            {props.label}
            <div className={
                props.isEqual ? styles.calc__operator__hidden : styles.calc__operator
                }>
                {props.prevNumber} {props.operator}
            </div>
        </div>
    )

}

export default Display