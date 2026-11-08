import style from './Button.module.css'

export default function ({ text, type, disabled }) {
    return <button className={style.button} type={type} disabled={disabled}>
        {text}
    </button>
}