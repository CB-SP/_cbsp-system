import { maxLength } from 'zod'
import style from './Input.module.css'

export default function ({ id, placeholder, type, autoFill, register, error, name, maxLength }) {
    return (
        <>
            <input autoComplete={autoFill} className={style.input} type={type} placeholder={placeholder} id={id} maxLength={maxLength} {...register(name)} />
            {error && <span className={style.erro}>{error}</span>}
        </>
    )
}