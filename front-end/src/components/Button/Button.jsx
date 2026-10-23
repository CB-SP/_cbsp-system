import style from './Button.module.css'

export default function ({ text, type }) {
    return <button className={style.button} type={type}>{text}</button>
}