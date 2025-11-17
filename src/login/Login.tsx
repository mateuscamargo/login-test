import { AutoAwesome, Visibility, VisibilityOff } from "@mui/icons-material";
import {
    Alert,
    Avatar,
    Button,
    IconButton,
    InputAdornment,
    Snackbar,
    TextField,
    Tooltip,
} from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { fetchRandomUser } from "../services/randomUserService";

type LoginForm = { email: string; password: string };

export default function Login() {
    const {
        register,
        handleSubmit,
        setValue,
        getValues,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<LoginForm>();

    const [showPassword, setShowPassword] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);
    const [snackOpen, setSnackOpen] = useState(false);
    const [snackMsg, setSnackMsg] = useState("");
    const [loginSnackOpen, setLoginSnackOpen] = useState(false);
    const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

    const toggleShowPassword = () => setShowPassword((v) => !v);
    const handleMouseDownPassword = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
    };

    const onSubmit = async (data: LoginForm) => {
        setApiError(null);
        console.log("Login submit:", data);
        setLoginSnackOpen(true);
    };

    const handleFillFromRandomUser = async () => {
        try {
            setApiError(null);
            const user = await fetchRandomUser();
            setValue("email", user.email, { shouldValidate: true, shouldDirty: true });
            setValue("password", user.login.password, { shouldValidate: true, shouldDirty: true });
            setAvatarUrl(user.picture?.large || user.picture?.medium || user.picture?.thumbnail || null);
        } catch (err: any) {
            setApiError(err?.message ?? "Falha ao buscar usuário aleatório.");
        }
    };

    const handleForgotPassword = () => {
        const email = getValues("email");
        setSnackMsg(
            email
                ? `Enviamos um e-mail para ${email} com instruções de recuperação.`
                : "Se o e-mail estiver cadastrado, enviaremos instruções de recuperação."
        );
        setSnackOpen(true);
    };

    const emailValue = watch("email");

    return (
        <div className="flex items-center justify-center min-h-screen bg-[#F5F5F5]">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
                <h1 className="text-3xl font-bold text-[#004C4C] text-center">Login</h1>
                <div className="flex justify-center mt-3 mb-4">
                    <Tooltip title={avatarUrl ? "Avatar carregado da API" : "Sem avatar"}>
                        <Avatar
                            src={avatarUrl || undefined}
                            alt="Usuário"
                            sx={{ width: 72, height: 72, bgcolor: "#004C4C", fontWeight: 700, fontSize: 24 }}
                        />
                    </Tooltip>
                </div>

                <div className="flex justify-end mb-3">
                    <Button
                        type="button"
                        variant="outlined"
                        color="primary"
                        onClick={handleFillFromRandomUser}
                        startIcon={<AutoAwesome />}
                    >
                        Login por API
                    </Button>
                </div>

                {apiError && (
                    <Alert severity="error" className="mb-4">
                        {apiError}
                    </Alert>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                    <TextField
                        label="E-mail"
                        fullWidth
                        {...register("email", {
                            required: "E-mail é obrigatório",
                            pattern: { value: /^\S+@\S+$/i, message: "E-mail inválido" },
                        })}
                        error={!!errors.email}
                        helperText={errors.email?.message}
                        InputLabelProps={{ shrink: Boolean(getValues("email")) }}
                    />

                    <div>
                        <TextField
                            label="Senha"
                            type={showPassword ? "text" : "password"}
                            fullWidth
                            {...register("password", { required: "Senha é obrigatória" })}
                            error={!!errors.password}
                            helperText={errors.password?.message}
                            InputLabelProps={{ shrink: Boolean(getValues("password")) }}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                                            onClick={toggleShowPassword}
                                            onMouseDown={handleMouseDownPassword}
                                            edge="end"
                                        >
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />
                        
                        {!errors.email && emailValue && /^\S+@\S+\.\S+$/.test(emailValue) && (
                            <div className="mt-1 flex justify-end">
                                <button
                                    type="button"
                                    onClick={handleForgotPassword}
                                    className="text-sm text-[#004C4C] hover:underline"
                                >
                                    Esqueci minha senha
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-center">
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={isSubmitting}
                            sx={{
                                minWidth: 200,
                                backgroundColor: "#004C4C",
                                "&:hover": { backgroundColor: "#003838" },
                            }}
                        >
                            Entrar
                        </Button>
                    </div>
                </form>

                <div className="text-center mt-4 text-sm">
                    <span className="text-[#333333]">Não tem conta? </span>
                    <Link to="/register" className="text-[#004C4C] font-semibold hover:underline">
                        Cadastre-se
                    </Link>
                </div>

                <Snackbar
                    open={snackOpen}
                    autoHideDuration={3500}
                    onClose={() => setSnackOpen(false)}
                    anchorOrigin={{ vertical: "top", horizontal: "center" }}
                >
                    <Alert onClose={() => setSnackOpen(false)} severity="info" variant="filled" sx={{ width: "100%" }}>
                        {snackMsg}
                    </Alert>
                </Snackbar>

                <Snackbar
                    open={loginSnackOpen}
                    autoHideDuration={3500}
                    onClose={() => setLoginSnackOpen(false)}
                    anchorOrigin={{ vertical: "top", horizontal: "center" }}
                >
                    <Alert onClose={() => setLoginSnackOpen(false)} severity="success" variant="filled" sx={{ width: "100%" }}>
                        Login realizado com sucesso!
                    </Alert>
                </Snackbar>
            </div>
        </div>
    );
}