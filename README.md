# Todo List (Vanilla JS)

Простой и красивый todolist на чистом JavaScript.

## Локальный запуск

Откройте `index.html` в браузере или используйте любой статический сервер.

```bash
python3 -m http.server 8080
# затем: http://localhost:8080
```

## Docker

```bash
# сборка
docker build -t mh-todo:latest .
# запуск
docker run -p 8080:80 mh-todo:latest
```

## GitHub Container Registry

При пуше в ветку `main`/`master` GitHub Actions собирает образ и публикует его в `ghcr.io/<owner>/<repo>:<tag>`.

## Лицензия

MIT
