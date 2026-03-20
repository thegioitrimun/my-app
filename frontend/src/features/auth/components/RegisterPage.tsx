import { useState } from "react";
import { Link } from "react-router-dom";
import { useRegister } from "../hooks/useAuth";
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from "@/components/ui";

export const RegisterPage = () => {
  const [form, setForm] = useState({ email: "", password: "", fullName: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const register = useRegister();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!form.email) newErrors.email = "Email is required";
    if (!form.password) newErrors.password = "Password is required";
    if (form.password.length < 8) newErrors.password = "Password must be at least 8 characters";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    register.mutate(form);
  };

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Đăng ký</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Họ và tên"
              name="fullName"
              type="text"
              placeholder="Nguyễn Văn A"
              value={form.fullName}
              onChange={handleChange}
              autoComplete="name"
            />
            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
              autoComplete="email"
            />
            <Input
              label="Mật khẩu"
              name="password"
              type="password"
              placeholder="Tối thiểu 8 ký tự"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
              autoComplete="new-password"
            />

            {register.isError && (
              <p className="text-sm text-red-500">
                {(register.error as Error)?.message ?? "Đăng ký thất bại"}
              </p>
            )}

            <Button type="submit" isLoading={register.isPending} className="w-full">
              Tạo tài khoản
            </Button>

            <p className="text-center text-sm text-gray-500">
              Đã có tài khoản?{" "}
              <Link to="/login" className="font-medium text-primary-600 hover:underline">
                Đăng nhập
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
