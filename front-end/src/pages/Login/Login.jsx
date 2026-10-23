import style from './Login.module.css'
import '../../styles/tokens.css'
import InputBox from '../../components/InputBox'
import Button from '../../components/Button'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema } from '../../schemas/loginSchema'
import { login } from '../../services/authService'
import { useState } from 'react'

export default function Login() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(false)

    //Lógica React
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting, isValid },
    } = useForm({
        resolver: zodResolver(loginSchema),
        mode: "onChange",
    })

    const onSubmit = async (data) => {
        try {
            setIsLoading(true)
            setError("")
            const response = await login(data)
            console.log(response)

        } catch {
            setError(error.message)
        } finally {
            setIsLoading(false)
        }
    }


    return (
        <section className={style.loginSection}>
            <div className={style.gradientArea}>
                <div className={style.descArea}>
                    <div className={style.logoSystem}>
                        <h2>CBSP</h2>
                        <span>SYSTEM</span>
                    </div>
                    <div className={style.infoSystem}>
                        <h2>Portal de <br /> Gestão <br /> Integrada</h2>
                        <p>Plataforma centralizada de operações de alta disponibilidade para suporte a decisões estratégicas.</p>
                    </div>
                </div>

                <div className={style.cardsArea}>
                    <h5>MÓDULOS INTEGRADOS</h5>
                    <div className={style.cards}>
                        <div className={style.card}>
                            Técnico
                        </div>
                        <div className={style.card}>
                            Comercial
                        </div>
                        <div className={style.card}>
                            Financeiro
                        </div>
                        <div className={style.card}>
                            Administrativo
                        </div>
                    </div>
                </div>
            </div>
            <div className={style.formArea}>
                <div className={style.formHeader}>
                    <h2>Credenciais Corporativas</h2>
                    <p>Identificação segura para colaboradores geral@cbsp</p>
                </div>
                <hr />
                <form autoComplete='off' onSubmit={handleSubmit(onSubmit)}>
                    <div className={style.inputs}>
                        <InputBox type="text" autoFill="email" placeholder="seuemail@gmail.com" id="email" text="Email" register={register} error={errors.email?.message} name="email" maxLength="30" />


                        <InputBox type="password" autoFill="new-password" placeholder="Sua Senha" id="senha" text="Senha" register={register} error={errors.password?.message} name="password" maxLength="21" />

                        <Button text="Acessar CBSP System" type="submit" />
                    </div>
                </form>
                <div className={style.obsInfo}>
                    <p>Acesso restrito a colaboradores autorizados CBSP. Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
                </div>
            </div>
        </section>
    )
}