#!/usr/bin/env python3
"""
Jalaram Kathiyawadi Dhaba - MySQL Migration & Setup Utility
Migrates data from SQLite / JSON to MySQL and initializes database tables.
"""

import os
import sys
import json
import argparse
import sqlite3

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONFIG_PATH = os.path.join(BASE_DIR, 'database', 'db_config.json')
SQL_PATH = os.path.join(BASE_DIR, 'database', 'jkd_schema.sql')
SQLITE_PATH = os.path.join(BASE_DIR, 'data', 'jkd_database.sqlite')

def load_config():
    config = {
        "engine": "mysql",
        "mysql": {
            "host": "localhost",
            "port": 3306,
            "user": "root",
            "password": "",
            "database": "jkd",
            "charset": "utf8mb4"
        }
    }
    if os.path.exists(CONFIG_PATH):
        try:
            with open(CONFIG_PATH, 'r', encoding='utf-8') as f:
                loaded = json.load(f)
                config.update(loaded)
        except Exception as e:
            print(f"Notice: Could not parse {CONFIG_PATH}: {e}")
    return config

def get_mysql_connection(cfg, use_database=True):
    try:
        import pymysql
    except ImportError:
        print("\n[!] Error: 'pymysql' package is required. Install it using:")
        print("    pip install pymysql\n")
        return None

    db_settings = cfg.get("mysql", {})
    host = db_settings.get("host", "localhost")
    port = int(db_settings.get("port", 3306))
    user = db_settings.get("user", "root")
    password = db_settings.get("password", "")
    database = db_settings.get("database", "jkd") if use_database else None
    charset = db_settings.get("charset", "utf8mb4")

    try:
        conn = pymysql.connect(
            host=host,
            port=port,
            user=user,
            password=password,
            database=database,
            charset=charset,
            cursorclass=pymysql.cursors.DictCursor,
            connect_timeout=5,
            autocommit=True
        )
        return conn
    except Exception as e:
        return None, str(e)

def test_connection(cfg):
    print("=" * 60)
    print(" JKD MySQL Connection Diagnostic")
    print("=" * 60)
    db_settings = cfg.get("mysql", {})
    host = db_settings.get("host", "localhost")
    port = db_settings.get("port", 3306)
    user = db_settings.get("user", "root")
    dbname = db_settings.get("database", "jkd")

    print(f"Target: {user}@{host}:{port} -> Database: '{dbname}'")
    
    res = get_mysql_connection(cfg, use_database=False)
    if isinstance(res, tuple):
        err = res[1]
        print(f"\n[FAIL] Cannot connect to MySQL Server:")
        print(f"       {err}\n")
        print("Troubleshooting tips:")
        print("1. If using XAMPP/WAMP, make sure MySQL is started in the XAMPP Control Panel.")
        print("2. If using MySQL Service, start it with: net start MySQL")
        print("3. Check credentials in 'database/db_config.json'.")
        return False
    elif res:
        print("[SUCCESS] Connected to MySQL Server successfully!")
        with res.cursor() as cursor:
            cursor.execute("SELECT VERSION() AS ver")
            row = cursor.fetchone()
            print(f"MySQL Version: {row.get('ver')}")
        res.close()
        return True
    return False

def run_migration(cfg):
    print("=" * 60)
    print(" Jalaram Kathiyawadi Dhaba - MySQL Database Migration")
    print("=" * 60)

    # 1. Regenerate latest SQL schema from source menu and sqlite
    generator_script = os.path.join(BASE_DIR, 'scripts', 'generate_schema_sql.py')
    if os.path.exists(generator_script):
        print("Step 1: Generating fresh SQL schema and seed data...")
        os.system(f'"{sys.executable}" "{generator_script}"')
    
    if not os.path.exists(SQL_PATH):
        print(f"[!] Error: SQL schema file not found at {SQL_PATH}")
        return False

    # 2. Connect to MySQL server (without selecting DB first)
    print("\nStep 2: Connecting to MySQL server...")
    res = get_mysql_connection(cfg, use_database=False)
    if isinstance(res, tuple):
        err = res[1]
        print(f"[!] Connection failed: {err}")
        print("\nPlease start your MySQL service (e.g. XAMPP / MySQL Service) and run this script again.")
        return False
    conn = res

    db_name = cfg.get("mysql", {}).get("database", "jkd")

    with conn.cursor() as cursor:
        print(f"Step 3: Creating database `{db_name}` if not exists...")
        cursor.execute(f"CREATE DATABASE IF NOT EXISTS `{db_name}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;")
        cursor.execute(f"USE `{db_name}`;")
        cursor.execute("SET NAMES utf8mb4;")

        print(f"Step 4: Executing schema and data migration from {os.path.basename(SQL_PATH)}...")
        with open(SQL_PATH, 'r', encoding='utf-8') as f:
            sql_script = f.read()

        # Split commands cleanly
        statements = []
        cur_stmt = []
        for line in sql_script.splitlines():
            line_strip = line.strip()
            if not line_strip or line_strip.startswith('--') or line_strip.startswith('/*'):
                continue
            cur_stmt.append(line)
            if line_strip.endswith(';'):
                stmt = "\n".join(cur_stmt).strip()
                if stmt:
                    statements.append(stmt)
                cur_stmt = []

        success_count = 0
        for stmt in statements:
            try:
                cursor.execute(stmt)
                success_count += 1
            except Exception as ex:
                # Ignore non-fatal drop table warnings
                if "DROP TABLE" not in stmt:
                    print(f"Warning on query: {stmt[:60]}... -> {ex}")

        print(f"Executed {success_count} SQL statements successfully.")

        # Step 5: Verification of table row counts
        print("\nStep 5: Verifying MySQL tables and row counts:")
        tables = ['admin_credentials', 'users', 'branches', 'menu_categories', 'menu_items', 'orders', 'order_items', 'inquiries']
        for t in tables:
            try:
                cursor.execute(f"SELECT COUNT(*) AS cnt FROM `{t}`")
                row = cursor.fetchone()
                cnt = row.get('cnt', 0) if row else 0
                print(f"  - `{t}`: {cnt} rows")
            except Exception as e:
                print(f"  - `{t}`: Not found or error ({e})")

    conn.close()
    print("\n" + "=" * 60)
    print(" [DONE] MySQL Database Setup & Migration Completed Successfully!")
    print(f" Database: {db_name}")
    print("=" * 60)
    return True

def main():
    parser = argparse.ArgumentParser(description="JKD MySQL Database Setup & Migration")
    parser.add_argument("--test", action="store_true", help="Test MySQL connection only")
    parser.add_argument("--host", help="MySQL Host")
    parser.add_argument("--port", type=int, help="MySQL Port")
    parser.add_argument("--user", help="MySQL User")
    parser.add_argument("--password", help="MySQL Password")
    parser.add_argument("--database", help="MySQL Database Name")
    args = parser.parse_args()

    cfg = load_config()
    if args.host: cfg["mysql"]["host"] = args.host
    if args.port: cfg["mysql"]["port"] = args.port
    if args.user: cfg["mysql"]["user"] = args.user
    if args.password is not None: cfg["mysql"]["password"] = args.password
    if args.database: cfg["mysql"]["database"] = args.database

    if args.test:
        test_connection(cfg)
    else:
        run_migration(cfg)

if __name__ == '__main__':
    main()
