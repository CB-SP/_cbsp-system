import style from './InputBox.module.css'
import Input from '../../components/Input'
import Label from '../../components/Label'


export default function ({ type, text, id, placeholder, autoFill, icon: Icon, register, error, name, maxLength }) {
    return (
        <div className={style.inputBox}>
            <Label text={text} id={id} />
            <div className={style.passInput}>
                <Input type={type} autoFill={autoFill} placeholder={placeholder} id={id} register={register} error={error} name={name} maxLength={maxLength} />
            </div>

        </div>
    )
}