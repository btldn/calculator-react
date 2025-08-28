import styles from './Display.module.css'

type DisplayProps = {
    label: string | number
}

function Display(props: DisplayProps) {
    return (
        <div className={styles.calc__display}>
            {props.label}
        </div>
    )

}

export default Display