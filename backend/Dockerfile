FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

# Install Poetry
RUN curl -sSL https://install.python-poetry.org | python3 -
ENV PATH="/root/.local/bin:$PATH"

# Configure poetry to not create virtualenvs inside the project
RUN poetry config virtualenvs.create false

# Copy dependency definition
COPY pyproject.toml poetry.lock* /app/

# Install dependencies
# Force fresh resolution to ensure email-validator is picked up
RUN rm -f poetry.lock && poetry install --no-interaction --no-ansi --no-root

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
