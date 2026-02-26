FROM node:20-alpine AS frontend-builder

WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./

ENV VITE_API_URL=/api
RUN npm run build


FROM node:20-alpine AS backend-builder

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npx prisma generate
RUN npx tsc


FROM node:20-bookworm


RUN apt-get update && apt-get install -y \
    postgresql \
    postgresql-contrib \
    nginx \
    python3 \
    python3-pip \
    python3-venv \
    curl \
    gnupg \
    locales \
    && sed -i '/en_US.UTF-8/s/^# //' /etc/locale.gen && locale-gen \
    && rm -rf /var/lib/apt/lists/*

ENV LANG=en_US.UTF-8
ENV LANGUAGE=en_US:en
ENV LC_ALL=en_US.UTF-8


RUN mkdir -p --mode=0755 /usr/share/keyrings && \
    curl -fsSL https://pkg.cloudflare.com/cloudflare-public-v2.gpg | tee /usr/share/keyrings/cloudflare-public-v2.gpg >/dev/null && \
    echo 'deb [signed-by=/usr/share/keyrings/cloudflare-public-v2.gpg] https://pkg.cloudflare.com/cloudflared any main' | tee /etc/apt/sources.list.d/cloudflared.list && \
    apt-get update && apt-get install -y cloudflared

RUN python3 -m venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"
RUN pip install libretranslate

WORKDIR /app


COPY --from=backend-builder /app/package*.json ./
COPY --from=backend-builder /app/node_modules ./node_modules
COPY --from=backend-builder /app/dist ./dist
COPY --from=backend-builder /app/prisma ./prisma
COPY --from=backend-builder /app/prisma.config.js ./


COPY --from=frontend-builder /app/frontend/dist /usr/share/nginx/html


COPY nginx.conf /etc/nginx/sites-available/default
RUN ln -sf /etc/nginx/sites-available/default /etc/nginx/sites-enabled/default


COPY entrypoint.sh ./entrypoint.sh
RUN chmod +x ./entrypoint.sh


ENV POSTGRES_USER=pokerface
ENV POSTGRES_PASSWORD=pokerface_pass
ENV POSTGRES_DB=pokerface_db
ENV DATABASE_URL=postgresql://pokerface:pokerface_pass@localhost:5432/pokerface_db
ENV TRANSLATOR_URL=http://localhost:5000
ENV LT_LOAD_ONLY=en,pt

EXPOSE 80 3000 5432 5000

CMD ["./entrypoint.sh"]
