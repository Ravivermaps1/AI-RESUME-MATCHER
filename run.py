
import uvicorn

from src.core.config import settings


if __name__ == "__main__":
    print("=" * 50)
    print(f"  {settings.APP_NAME}")
    print(f"  Version: {settings.APP_VERSION}")
    print("=" * 50)

    uvicorn.run(
        "src.main:app",
        host="127.0.0.1",
        port=8000,
        reload=True
    )
