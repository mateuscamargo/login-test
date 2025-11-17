// src/pages/Register.tsx
import { AutoAwesome, Visibility, VisibilityOff } from "@mui/icons-material";
import {
  Alert,
  Avatar,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  IconButton,
  InputAdornment,
  Snackbar,
  TextField,
  Tooltip,
} from "@mui/material";
import { useMemo, useState } from "react";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import { Link } from "react-router-dom";
import { CpfMask, PhoneMask } from "../components/Marks";
import { fetchRandomUser } from "../services/randomUserService";
import { isValidCPF, unmask } from "../utils/Masks";

type RegisterFormValues = {
  nome: string;
  sobrenome: string;
  cpf: string;
  telefone?: string;
  email: string;
  senha: string;
  confirmarSenha: string;
  termos: boolean;
};

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

export default function Register() {
  const {
    register,
    handleSubmit,
    watch,
    control,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormValues>();

  const [showPassword, setShowPassword] = useState(false);
  const toggleShowPassword = () => setShowPassword((v) => !v);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [snackOpen, setSnackOpen] = useState(false);
  const handleMouseDownPassword = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };

  const nomeValue = watch("nome") ?? "";
  const sobrenomeValue = watch("sobrenome") ?? "";
  const emailValue = watch("email") ?? "";
  const senhaValue = watch("senha") ?? "";
  const confirmarValue = watch("confirmarSenha") ?? "";

  const initials = useMemo(() => {
    const n = (nomeValue || "").trim();
    const s = (sobrenomeValue || "").trim();
    const fi = n ? n[0].toUpperCase() : "";
    const si = s ? s[0].toUpperCase() : "";
    return (fi + si) || "U";
  }, [nomeValue, sobrenomeValue]);

  const checks = {
    length: senhaValue.length >= 8,
    lower: /[a-z]/.test(senhaValue),
    upper: /[A-Z]/.test(senhaValue),
    digit: /\d/.test(senhaValue),
    symbol: /[^A-Za-z0-9]/.test(senhaValue),
  };

  const onSubmit: SubmitHandler<RegisterFormValues> = (data) => {
    const payload = {
      ...data,
      cpf: unmask(data.cpf),
      telefone: data.telefone ? unmask(data.telefone) : undefined,
      avatarUrl: avatarUrl ?? undefined,
    };
    console.log("Cadastro (normalizado):", payload);
    setSnackOpen(true);
  };

  const handleFillRandomOnRegister = async () => {
    try {
      const user = await fetchRandomUser();
      setValue("nome", user.name.first, { shouldValidate: true, shouldDirty: true });
      setValue("sobrenome", user.name.last, { shouldValidate: true, shouldDirty: true });
      setValue("email", user.email, { shouldValidate: true, shouldDirty: true });

      const digits = (user.cell || user.phone || "").replace(/\D/g, "");
      if (digits) setValue("telefone", digits, { shouldValidate: true, shouldDirty: true });

      const strongDemo = "Tgcv#1594!";
      setValue("senha", strongDemo, { shouldValidate: true, shouldDirty: true });
      setValue("confirmarSenha", strongDemo, { shouldValidate: true, shouldDirty: true });

      setAvatarUrl(
        user.picture?.large || user.picture?.medium || user.picture?.thumbnail || null
      );
    } catch {
      alert("Não foi possível carregar dados aleatórios agora.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F5F5F5]">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-xl">
        <h1 className="text-3xl font-bold text-[#004C4C] mb-3 text-center">
          Cadastro
        </h1>

        <div className="flex justify-center mb-4">
          <Tooltip title={avatarUrl ? "Avatar carregado da API" : "Sem avatar"}>
            <Avatar
              alt={`${nomeValue} ${sobrenomeValue}`.trim() || "User"}
              src={avatarUrl || undefined}
              sx={{ width: 72, height: 72, bgcolor: "#004C4C", fontWeight: 700, fontSize: 24 }}
            >
              {initials}
            </Avatar>
          </Tooltip>
        </div>

        <div className="flex justify-end mb-6">
          <Button
            type="button"
            variant="outlined"
            color="primary"
            onClick={handleFillRandomOnRegister}
            startIcon={<AutoAwesome />}
            title="Preencher por API">
            Cadastro por API
          </Button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              label="Nome"
              {...register("nome", { required: "Nome é obrigatório" })}
              error={!!errors.nome}
              helperText={errors.nome?.message}
              fullWidth
              InputLabelProps={{ shrink: Boolean(nomeValue) }}/>
            <TextField
              label="Sobrenome"
              {...register("sobrenome", { required: "Sobrenome é obrigatório" })}
              error={!!errors.sobrenome}
              helperText={errors.sobrenome?.message}
              fullWidth
              InputLabelProps={{ shrink: Boolean(sobrenomeValue) }}/>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Controller
              name="cpf"
              control={control}
              rules={{
                required: "CPF é obrigatório",
                validate: (value) => isValidCPF(value) || "Informe um CPF válido",
              }}
              render={({ field }) => (
                <TextField
                  label="CPF"
                  fullWidth
                  value={field.value || ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={!!errors.cpf}
                  helperText={errors.cpf?.message}
                  inputMode="numeric"
                  InputProps={{ inputComponent: CpfMask as any }}
                  InputLabelProps={{ shrink: Boolean(field.value) }}/>
              )}
            />
            <Controller
              name="telefone"
              control={control}
              rules={{
                validate: (value) => {
                  if (!value) return true;
                  const d = unmask(value);
                  return d.length === 10 || d.length === 11 || "Telefone inválido";
                },
              }}
              render={({ field }) => (
                <TextField
                  label="Telefone (opcional)"
                  placeholder="(99) 99999-9999"
                  fullWidth
                  value={field.value || ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={!!errors.telefone}
                  helperText={errors.telefone?.message}
                  inputMode="tel"
                  InputProps={{ inputComponent: PhoneMask as any }}
                  InputLabelProps={{ shrink: Boolean(field.value) }}/>
              )}
            />
          </div>

          <TextField
            label="E-mail"
            {...register("email", {
              required: "E-mail é obrigatório",
              pattern: { value: /^\S+@\S+$/i, message: "E-mail inválido" },
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
            fullWidth
            InputLabelProps={{ shrink: Boolean(emailValue) }}/>

          <TextField
            label="Senha"
            type={showPassword ? "text" : "password"}
            placeholder="Mínimo 8 caracteres, com maiúscula, minúscula, número e símbolo"
            {...register("senha", {
              required: "Senha é obrigatória",
              pattern: {
                value: PASSWORD_REGEX,
                message:
                  "A senha deve ter 8+ caracteres, 1 maiúscula, 1 minúscula, 1 número e 1 símbolo",
              },
            })}
            error={!!errors.senha}
            helperText={errors.senha?.message}
            fullWidth
            InputLabelProps={{ shrink: Boolean(senhaValue) }}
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

          <ul className="text-sm mt-1 text-[#555] space-y-1">
            <li style={{ color: checks.length ? "green" : "#b00020" }}>• 8+ caracteres</li>
            <li style={{ color: checks.upper ? "green" : "#b00020" }}>• 1 letra maiúscula</li>
            <li style={{ color: checks.lower ? "green" : "#b00020" }}>• 1 letra minúscula</li>
            <li style={{ color: checks.digit ? "green" : "#b00020" }}>• 1 número</li>
            <li style={{ color: checks.symbol ? "green" : "#b00020" }}>• 1 símbolo</li>
          </ul>

          <TextField
            label="Confirmar Senha"
            type={showPassword ? "text" : "password"}
            {...register("confirmarSenha", {
              required: "Confirme sua senha",
              validate: (value) => value === senhaValue || "As senhas não coincidem",
            })}
            error={!!errors.confirmarSenha}
            helperText={errors.confirmarSenha?.message}
            fullWidth
            InputLabelProps={{ shrink: Boolean(confirmarValue) }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={
                      showPassword
                        ? "Ocultar confirmação de senha"
                        : "Mostrar confirmação de senha"
                    }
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

          <div className="flex items-start mt-2">
            <FormControlLabel
              control={<Checkbox {...register("termos", { required: true })} />}
              label={
                <span className="text-sm text-[#333333]">
                  Ao preencher o formulário, você concorda com os nossos{" "}
                  <Link to="#" className="text-[#004C4C] underline">Termos de uso</Link>{" "}
                  e nossa{" "}
                  <Link to="#" className="text-[#004C4C] underline">Política de Privacidade</Link>.
                </span>
              }
            />
          </div>
          {errors.termos && (
            <FormHelperText error>
              Você deve aceitar os termos para continuar.
            </FormHelperText>
          )}

          <div className="flex justify-center mt-4">
            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: "#004C4C",
                color: "#fff",
                fontWeight: "bold",
                padding: "8px 24px",
                "&:hover": { backgroundColor: "#003838" },
              }}>
              Cadastre-se
            </Button>
          </div>
        </form>

        <p className="text-center mt-4 text-[#333333]">
          Já tem conta?{" "}
          <Link to="/" className="text-[#004C4C] font-semibold hover:underline">
            Login
          </Link>
        </p>

        <Snackbar
          open={snackOpen}
          autoHideDuration={3500}
          onClose={() => setSnackOpen(false)}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert
            onClose={() => setSnackOpen(false)}
            severity="success"
            variant="filled"
            sx={{ width: "100%" }}
          >
            Cadastro realizado com sucesso!
          </Alert>
        </Snackbar>
      </div>
    </div>
  );
}