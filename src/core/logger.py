
import logging
import os

# Logs folder create
LOG_DIR = "logs"
os.makedirs(LOG_DIR, exist_ok=True)

# Logging configuration
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
    handlers=[
        logging.FileHandler(
            os.path.join(LOG_DIR, "app.log"),
            encoding="utf-8"
        ),
        logging.StreamHandler()
    ]
)


def get_logger(name: str):
    """Return a configured logger."""
    return logging.getLogger(name)
