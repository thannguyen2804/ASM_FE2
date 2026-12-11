This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Chạy và mở bài

Trong thư mục `demo`, chạy:

```bash
npm install
npm run dev
```

Lệnh `npm run dev` sẽ tự khởi động Next.js và json-server cùng lúc. Mở `http://localhost:3003/labs` để chọn bài; có thể mở thẳng `/lab5`, `/lab6`, `/lab7`, hoặc `/lab8`.

## Lab 5–6: Quản lý dữ liệu qua API

Mở `/lab5` để thêm, sửa, ẩn/hiện và xóa danh mục, sản phẩm. Mở `/lab6` để quản lý người dùng. API Next.js tương ứng vẫn có thể mở trực tiếp tại các URL bên dưới.

| Method | Endpoint | Mô tả |
| --- | --- | --- |
| GET, POST | `/api/categories` | Lấy danh sách hoặc thêm danh mục (`id`, `name`) |
| GET, POST | `/api/products` | Lọc danh sách hoặc thêm sản phẩm (`name`, `category`, `price`) |
| GET, POST | `/api/users` | Lấy danh sách hoặc thêm người dùng (`name`, `email`) |
| PATCH, DELETE | `/api/categories/[id]` | Sửa/ẩn/hiện hoặc xóa danh mục |
| PATCH, DELETE | `/api/products/[id]` | Sửa/ẩn/hiện hoặc xóa sản phẩm |
| PATCH, DELETE | `/api/users/[id]` | Sửa/ẩn/hiện hoặc xóa người dùng |

POST trả về `{ "data": ... }` khi thành công và `{ "error": "..." }` khi dữ liệu không hợp lệ. API người dùng chỉ lưu tên và email, không lưu mật khẩu.
PATCH nhận các trường cần sửa; gửi `{ "isHidden": true }` để ẩn và `{ "isHidden": false }` để hiện. GET mặc định không trả về dữ liệu đã ẩn; thêm `?includeHidden=true` để lấy cả dữ liệu ẩn. Không thể xóa danh mục mặc định hoặc danh mục đang có sản phẩm.

## Lab 7: Đăng nhập/đăng ký bằng React Context

Mở `/lab7` để vào bài. Dùng nút đăng ký hoặc đăng nhập; sau khi đăng nhập, tên tài khoản và nút đăng xuất hiện trên đầu trang. Đây là demo trong bộ nhớ trình duyệt, tải lại trang sẽ xóa trạng thái. Không dùng mật khẩu thật.

## Lab 8: Quản lý sản phẩm

Mở `/lab8` để xem danh sách sản phẩm; các trang thêm và sửa lần lượt là `/lab8/add-product` và `/lab8/edit-product/:id`. Bài dùng React Router, TanStack React Query để lấy/cập nhật dữ liệu và React Hook Form để kiểm tra form. Dữ liệu local được lưu trong `db.json` bằng json-server.

## Deploy lên Netlify

Project có cấu hình Netlify Next.js plugin trong `netlify.toml`. Để deploy:

1. Đẩy thư mục project lên GitHub.
2. Đăng nhập Netlify, chọn **Add new site → Import an existing project**, rồi kết nối repository.
3. Chọn thư mục `demo` làm **Base directory** nếu repository chứa nhiều thư mục; dùng `npm run build` làm build command.
4. Chọn **Deploy**. Các lần push tiếp theo sẽ tự động build lại.

Khi deploy, json-server local không chạy trên Netlify; Lab 8 dùng API Next.js và dữ liệu mẫu trong bộ nhớ server.

## Getting Started

Run the app and both local servers:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3003/labs](http://localhost:3003/labs) to choose a lab.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
