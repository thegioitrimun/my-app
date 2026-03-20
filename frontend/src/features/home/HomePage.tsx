import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";

export const HomePage = () => {
  return (
    <div className="space-y-8">
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Chào mừng đến với My App
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Nền tảng React + Vite + Node.js kết nối Supabase — kiến trúc feature-based,
          dễ bảo trì và mở rộng.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <FeatureCard
          title="React + Vite"
          description="Frontend hiện đại với React 19, Vite, TanStack Query và Tailwind CSS."
        />
        <FeatureCard
          title="Node.js + Express"
          description="Backend Node.js với kiến trúc layered (controllers → services → db)."
        />
        <FeatureCard
          title="Supabase"
          description="PostgreSQL + Auth + Realtime từ Supabase. Không cần server riêng."
        />
      </div>

      <section className="rounded-xl bg-primary-50 p-8 text-center">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Bắt đầu ngay</h2>
        <p className="text-gray-600 mb-6">
          Đăng ký tài khoản để trải nghiệm đầy đủ tính năng của ứng dụng.
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="/register"
            className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            Đăng ký miễn phí
          </a>
          <a
            href="/login"
            className="px-6 py-2.5 border border-gray-300 bg-white text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            Đăng nhập
          </a>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ title, description }: { title: string; description: string }) => (
  <Card>
    <CardHeader>
      <CardTitle>{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-gray-600">{description}</p>
    </CardContent>
  </Card>
);
