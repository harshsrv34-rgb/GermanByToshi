
import os
from sqlalchemy import create_engine, text
from app.core.config import settings

# Connect to default 'postgres' database to list all databases
# We assume the user 'postgres' has access.
# We replace the db name in the URL.
base_url = settings.DATABASE_URL.rsplit('/', 1)[0] + '/postgres'

try:
    engine = create_engine(base_url)
    with engine.connect() as connection:
        result = connection.execute(text("SELECT datname FROM pg_database WHERE datistemplate = false;"))
        dbs = [row[0] for row in result]
        print("Existing Databases:")
        for db in dbs:
            print(f" - {db}")
            
        if "german_learning_db" in dbs:
            print("\n✅ german_learning_db exists!")
        else:
            print("\n❌ german_learning_db NOT found!")
            
except Exception as e:
    print(f"Error: {e}")
