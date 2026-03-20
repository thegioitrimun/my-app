import { useMe } from "@/features/auth";
import { Card, CardHeader, CardTitle, CardContent, Button } from "@/components/ui";

export const ProfilePage = () => {
  const { data, isLoading, isError } = useMe();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-600 border-t-transparent" />
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 mb-4">Không thể tải thông tin hồ sơ.</p>
        <Button onClick={() => window.location.reload()}>Thử lại</Button>
      </div>
    );
  }

  const user = data.data;

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Hồ sơ của tôi</h1>

      <Card>
        <CardHeader>
          <CardTitle>Thông tin tài khoản</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ProfileField label="ID" value={user.id} />
          <ProfileField label="Email" value={user.email} />
          <ProfileField label="Họ tên" value={user.fullName ?? "Chưa cập nhật"} />
          {user.createdAt && (
            <ProfileField
              label="Ngày tạo"
              value={new Date(user.createdAt).toLocaleDateString("vi-VN")}
            />
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cài đặt</CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            variant="destructive"
            onClick={() => {
              localStorage.removeItem("access_token");
              window.location.href = "/login";
            }}
          >
            Đăng xuất
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

const ProfileField = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col gap-1">
    <span className="text-xs font-medium uppercase text-gray-500">{label}</span>
    <span className="text-sm text-gray-900 break-all">{value}</span>
  </div>
);
