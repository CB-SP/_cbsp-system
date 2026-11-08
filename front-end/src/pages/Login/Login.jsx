import style from './Login.module.css'
import '../../styles/tokens.css'
import InputBox from '../../components/InputBox'
import Button from '../../components/Button'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema } from '../../schemas/loginSchema'
import { useAuth } from '../../hooks/useAuth'
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify'

export default function Login() {
    const navigate = useNavigate()

    const { login, isLoading } = useAuth()


    //Lógica React
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting, isValid },
    } = useForm({
        resolver: zodResolver(loginSchema),
        mode: "onChange",
    })

    const handleLogin = async (data) => {
        try {
            const response = await login(data)

            toast.success("Login efectuado com sucesso!")
            //console.log(response)

            navigate("../Dashboard")

            return response
        } catch (error) {
            toast.error("Ocorreu algum erro!")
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
                <form autoComplete='off' onSubmit={handleSubmit(handleLogin)}>
                    <div className={style.inputs}>
                        <InputBox type="text" autoFill="email" placeholder="seuemail@gmail.com" id="email" text="Email" register={register} error={errors.email?.message} name="email" maxLength="30" />


                        <InputBox type="password" autoFill="new-password" placeholder="Sua Senha" id="senha" text="Senha" register={register} error={errors.password?.message} name="password" />

                        <Button text={isLoading ? "Autenticando..." : "Acessar CBSP System"} type="submit" disabled={isLoading} />
                    </div>
                </form>
                <div className={style.obsInfo}>
                    <p>Acesso restrito a colaboradores autorizados CBSP. </p>
                </div>
            </div>
        </section>
    )
}