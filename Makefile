.PHONY: build up down restart logs ps db-shell db-backup db-restore

build:
	docker compose build

up:
	docker compose up -d

down:
	docker compose down

down-volume:
	docker compose down -v

restart:
	docker compose down
	docker compose up -d

logs:
	docker compose logs -f

logs-frontend:
	docker compose logs -f frontend

logs-backend:
	docker compose logs -f backend

logs-db:
	docker compose logs -f db

ps:
	docker compose ps

db-shell:
	docker exec -it demo-postgres psql -U demo_user -d demo_db

db-backup:
	docker exec demo-postgres pg_dump -U demo_user demo_db > backup.sql

db-restore:
	type backup.sql | docker exec -i demo-postgres psql -U demo_user -d demo_db
