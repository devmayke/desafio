#!/bin/bash

# Exit on error
set -e

echo "Starting Application Entrypoint..."

# 1. Initialize and Start PostgreSQL
echo "Configuring PostgreSQL environment..."
# Ensure the runtime directory for the Unix socket exists
mkdir -p /var/run/postgresql
chown -R postgres:postgres /var/run/postgresql

echo "Setting data directory permissions..."
mkdir -p /var/lib/postgresql/data
chown -R postgres:postgres /var/lib/postgresql/data
chmod 700 /var/lib/postgresql/data

if [ -z "$(ls -A /var/lib/postgresql/data)" ]; then
    echo "Initializing database..."
    su postgres -c "/usr/lib/postgresql/15/bin/initdb -D /var/lib/postgresql/data"
    
    # Start temporary server to create user/db
    echo "Starting temporary PostgreSQL instance..."
    su postgres -c "/usr/lib/postgresql/15/bin/pg_ctl -D /var/lib/postgresql/data -l /var/lib/postgresql/logfile start"
    
    echo "Creating user and database..."
    su postgres -c "psql --command \"CREATE USER $POSTGRES_USER WITH SUPERUSER PASSWORD '$POSTGRES_PASSWORD';\""
    su postgres -c "psql --command \"CREATE DATABASE $POSTGRES_DB OWNER $POSTGRES_USER;\""
    
    echo "Stopping temporary instance..."
    su postgres -c "/usr/lib/postgresql/15/bin/pg_ctl -D /var/lib/postgresql/data stop"
fi

echo "Starting PostgreSQL in the background..."
# Run Postgres and redirect output to the container logs
su postgres -c "/usr/lib/postgresql/15/bin/postgres -D /var/lib/postgresql/data" 2>&1 &

# 2. Start LibreTranslate in background
echo "Starting LibreTranslate (this may take a while to download models)..."
libretranslate --host 0.0.0.0 --port 5000 --load-only ${LT_LOAD_ONLY} &

# 3. Wait for services to be ready
echo "Waiting for PostgreSQL to be ready..."
until pg_isready -h localhost -p 5432 -U "$POSTGRES_USER" -d "$POSTGRES_DB"; do
  sleep 2
done

echo "Waiting for LibreTranslate to be ready..."
until curl -s http://localhost:5000/languages > /dev/null; do
  sleep 5
  echo "Still waiting for LibreTranslate..."
done

# Export Env Vars just in case for current shell
export DATABASE_URL="postgresql://$POSTGRES_USER:$POSTGRES_PASSWORD@localhost:5432/$POSTGRES_DB"

# 4. Run Prisma migrations
echo "Running database migrations..."
npx prisma migrate deploy

# 5. Seed the database
echo "Seeding database..."
npx prisma db seed

# 6. Start Cloudflared Tunnel
# Use provided token if available, otherwise use the one from the user request as default
TOKEN=${CLOUDFLARED_TOKEN:-"eyJhIjoiMjhiMmVlOTc3YmY3NGNiMjAyMzA1YzQzZjRiMjYyN2EiLCJ0IjoiZTU2MjFmMWUtYTdhYi00MmYwLTlmYjEtYWRmNjU2ZDg5NWFjIiwicyI6Ik1EZzBNV0l5TXpFdE1qWTFNeTAwTWpWbExXRXdNVEV0WmpFMFpEZ3pNV0l4TXpVMCJ9"}

echo "Starting Cloudflared Tunnel..."
cloudflared tunnel run --token "$TOKEN" &

# 7. Start the Backend in background
echo "Starting Backend on port 3000..."
node dist/app.js &

# 8. Start Nginx in foreground
echo "Starting Nginx on port 80..."
nginx -g "daemon off;"
