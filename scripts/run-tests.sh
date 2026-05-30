#!/usr/bin/env bash
# ==============================================
# GreenIQ - Run Backend Tests with Docker PostgreSQL
# ==============================================
# This script:
#   1. Starts a PostgreSQL container for testing
#   2. Runs Prisma migrations
#   3. Executes the test suite
#   4. Cleans up the test database
#
# Prerequisites: Docker installed and running
# Usage: bash scripts/run-tests.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
BACKEND_DIR="$PROJECT_DIR/backend"

echo "=============================================="
echo "  GreenIQ Test Runner"
echo "=============================================="

# Clean up any existing test containers
echo "Cleaning up any previous test containers..."
docker rm -f greeniq-test-db 2>/dev/null || true

# Start PostgreSQL for testing
echo "Starting PostgreSQL test database..."
docker run -d \
  --name greeniq-test-db \
  -e POSTGRES_USER=greeniq \
  -e POSTGRES_PASSWORD=greeniq_test \
  -e POSTGRES_DB=greeniq_test \
  -p 5433:5432 \
  postgres:15-alpine

echo "Waiting for PostgreSQL to be ready..."
for i in {1..30}; do
  if docker exec greeniq-test-db pg_isready -U greeniq -d greeniq_test > /dev/null 2>&1; then
    echo "PostgreSQL is ready!"
    break
  fi
  sleep 1
done

# Set test environment
export DATABASE_URL="postgresql://greeniq:greeniq_test@localhost:5433/greeniq_test?schema=public"
export USER_ACCESS_SECRET="test-secret-key-greeniq"
export NODE_ENV="test"

# Install dependencies if needed
if [ ! -d "$BACKEND_DIR/node_modules" ]; then
  echo "Installing backend dependencies..."
  cd "$BACKEND_DIR" && npm install
fi

# Run Prisma migrations
echo "Running database migrations..."
cd "$BACKEND_DIR" && npx prisma migrate deploy

# Run tests (disable set -e so we can capture exit code)
echo "=============================================="
echo "  Running test suite..."
echo "=============================================="
set +e
cd "$BACKEND_DIR" && npm test
TEST_EXIT_CODE=$?
set -e

# Cleanup
echo ""
echo "Cleaning up test database container..."
docker rm -f greeniq-test-db 2>/dev/null || true

if [ "$TEST_EXIT_CODE" -ne 0 ]; then
  echo "❌ Tests failed with exit code $TEST_EXIT_CODE"
  exit $TEST_EXIT_CODE
else
  echo "✅ All tests passed!"
  exit 0
fi
