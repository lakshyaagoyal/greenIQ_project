#!/usr/bin/env bash
# ==============================================
# GreenIQ - Test Full Docker Stack Locally
# ==============================================
# This script:
#   1. Creates a .env file with development defaults
#   2. Builds and starts all Docker services
#   3. Waits for services to be healthy
#   4. Runs a quick health check
#   5. Shows instructions to stop and clean up
#
# Prerequisites: Docker and Docker Compose installed
# Usage: bash scripts/docker-stack.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"

# Detect Docker Compose command (v2 vs v1)
COMPOSE_CMD="docker compose"
if ! command -v docker &>/dev/null; then
  echo "❌ Docker is not installed. Please install Docker first."
  echo "   See: https://docs.docker.com/engine/install/"
  exit 1
fi
if ! docker compose version &>/dev/null; then
  if docker-compose version &>/dev/null; then
    COMPOSE_CMD="docker-compose"
  else
    echo "❌ Docker Compose is not installed."
    echo "   See: https://docs.docker.com/compose/install/"
    exit 1
  fi
fi

echo "=============================================="
echo "  GreenIQ Docker Stack Test"
echo "  Using: $COMPOSE_CMD"
echo "=============================================="

# Ensure we have a .env file at project root for docker-compose
if [ ! -f "$PROJECT_DIR/.env" ]; then
  echo "Creating .env file with development defaults..."
  cat > "$PROJECT_DIR/.env" << 'EOF'
USER_ACCESS_SECRET=dev-secret-key-change-in-production
OPENAI_API_KEY=
EOF
  echo "  -> .env file created."
  echo "  -> NOTE: OpenAI features won't work without OPENAI_API_KEY"
fi

# Build and start
echo ""
echo "Building and starting Docker services..."
echo "  (This may take a few minutes on first run)"
cd "$PROJECT_DIR" && $COMPOSE_CMD up -d --build

# Wait for services
echo ""
echo "Waiting for services to be healthy..."

# Wait for PostgreSQL
echo "  - PostgreSQL..."
for i in {1..30}; do
  if $COMPOSE_CMD exec -T postgres pg_isready -U greeniq -d greeniq > /dev/null 2>&1; then
    echo "    ✅ Ready!"
    break
  fi
  if [ "$i" -eq 30 ]; then
    echo "    ❌ Timeout waiting for PostgreSQL"
    echo "    Run '$COMPOSE_CMD logs postgres' to debug"
    exit 1
  fi
  sleep 2
done

# Wait for backend
echo "  - Backend API..."
for i in {1..30}; do
  if curl -s http://localhost:5000/ > /dev/null 2>&1; then
    echo "    ✅ Ready!"
    break
  fi
  if [ "$i" -eq 30 ]; then
    echo "    ❌ Timeout waiting for backend"
    echo "    Run '$COMPOSE_CMD logs backend' to debug"
    exit 1
  fi
  sleep 2
done

# Wait for frontend
echo "  - Frontend..."
for i in {1..30}; do
  if curl -s http://localhost:80/ > /dev/null 2>&1; then
    echo "    ✅ Ready!"
    break
  fi
  if [ "$i" -eq 30 ]; then
    echo "    ❌ Timeout waiting for frontend"
    echo "    Run '$COMPOSE_CMD logs frontend' to debug"
    exit 1
  fi
  sleep 2
done

# Health checks
echo ""
echo "=============================================="
echo "  Health Checks"
echo "=============================================="

echo -n "  Root endpoint: "
ROOT_CHECK=$(curl -s http://localhost:5000/ 2>/dev/null || echo "FAILED")
echo "$ROOT_CHECK" | grep -q "API is Up" && echo "✅" || echo "❌"

echo -n "  Frontend serving: "
FRONTEND_CHECK=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:80/ 2>/dev/null || echo "000")
[ "$FRONTEND_CHECK" = "200" ] && echo "✅ (HTTP $FRONTEND_CHECK)" || echo "❌ (HTTP $FRONTEND_CHECK)"

echo ""
echo "=============================================="
echo "  Stack is running! 🚀"
echo "=============================================="
echo ""
echo "  Frontend:  http://localhost:80"
echo "  Backend:   http://localhost:5000"
echo ""
echo "  To stop:   $COMPOSE_CMD down"
  echo "  To reset:  $COMPOSE_CMD down -v"
  echo "  To view logs: $COMPOSE_CMD logs -f"
echo ""
echo "  NOTE: OpenAI features (chatbot) need OPENAI_API_KEY set in .env"
