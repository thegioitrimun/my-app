import type { ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui";

export const MainLayout = ({ children }: { children?: ReactNode }): ReactNode => {
  const navigate = useNavigate();
  const token = localStorage.getItem("access_token");

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <Link to="/" className="text-xl font-bold text-primary-600">
            My App
          </Link>

          <nav className="flex items-center gap-4">
            <Link to="/" className="text-sm font-medium text-gray-600 hover:text-gray-900">
              Trang chủ
            </Link>
            {token ? (
              <>
                <Link
                  to="/profile"
                  className="text-sm font-medium text-gray-600 hover:text-gray-900"
                >
                  Hồ sơ
                </Link>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  Đăng xuất
                </Button>
              </>
            ) : (
              <Button size="sm" onClick={() => navigate("/login")}>
                Đăng nhập
              </Button>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-8">{children}</main>

      <footer className="border-t border-gray-200 bg-white py-6">
        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} My App. All rights reserved.
        </p>
      </footer>
    </div>
  );
};
