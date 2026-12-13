## Prisma Push

npx prisma db push -> Đồng bộ với Database

## Migration

- Lịch sử thay đổi của Database
- Kiểm soát việc áp dụng vào cấu trúc của Database (SQL)
- Sinh ra file migration, DB có table đánh dấu xem file nào đã được áp dụng
- Dựa vào Schema -> So sánh -> Tự sinh ra file -> Review -> Áp dụng

Product: npx prisma migrate deploy

Dev:

- npx prisma migrate dev --name "ten-file" --create-only
- Review -> Sửa lại sql (Nếu cần)
- npx prisma migrate dev
