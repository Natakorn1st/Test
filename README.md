# Docker Fullstack DB Demo

ตัวอย่าง project จำลอง:

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: PostgreSQL
- Docker Compose รันทั้ง 3 ส่วนพร้อมกัน

## วิธีรัน

```powershell
cd docker_fullstack_db_demo
docker compose build
docker compose up -d
```

หรือถ้าใช้ make:

```powershell
make build
make up
```

## URL

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:3000
```

Health check:

```text
http://localhost:3000/api/health
```

ดึงข้อมูล users จาก PostgreSQL:

```text
http://localhost:3000/api/users
```

เพิ่ม user:

```powershell
curl -X POST http://localhost:3000/api/users `
  -H "Content-Type: application/json" `
  -d "{\"name\":\"Somchai\"}"
```

## ดู container

```powershell
docker compose ps
```

## ดู log

```powershell
docker compose logs -f
```

## เข้า PostgreSQL shell

```powershell
docker exec -it demo-postgres psql -U demo_user -d demo_db
```

หรือ:

```powershell
make db-shell
```

## ปิดระบบ

```powershell
docker compose down
```

## ลบ container พร้อมลบ database volume

ระวัง: ข้อมูล database จะหาย

```powershell
docker compose down -v
```

## Backup database

```powershell
docker exec demo-postgres pg_dump -U demo_user demo_db > backup.sql
```

## Restore database

```powershell
type backup.sql | docker exec -i demo-postgres psql -U demo_user -d demo_db
```
