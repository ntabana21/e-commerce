## Docker: build and run

Build the image locally:

```bash
docker build -t e-commerce:latest .
```

Run the container:

```bash
docker run -p 3000:3000 --name e-commerce --env-file .env -d e-commerce:latest
```

Using docker-compose:

```bash
docker-compose up --build -d
```

Notes:
- The `Dockerfile` uses a multi-stage build and expects a `npm run build` script that outputs compiled files to `dist`.
- If your app listens on a different port, update `EXPOSE` in `Dockerfile` and `ports` in `docker-compose.yml`.