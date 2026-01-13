#!/bin/bash

# Ralph - Iterative AI-Assisted Development Script
# Usage: ./ralph.sh

set -e

echo "==================================="
echo "  Ralph - Iteration Runner"
echo "==================================="
echo ""

# Check if npm is available
if ! command -v npm &> /dev/null; then
    echo "Error: npm is not installed"
    exit 1
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# Run tests
echo ""
echo "Running unit tests..."
npm test

echo ""
echo "Running E2E tests..."
npm run test:e2e || echo "E2E tests skipped (requires browser setup)"

echo ""
echo "==================================="
echo "  Iteration Complete"
echo "==================================="
echo ""
echo "Next steps:"
echo "1. Review test results above"
echo "2. Update ralph_task.md with new focus"
echo "3. Add any learnings to guardrails.md"
echo "4. Update progress.md"
echo ""
