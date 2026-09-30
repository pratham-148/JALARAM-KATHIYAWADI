"""
Jalaram Kathiyawadi Dhaba - Unified Database Manager
Provides transparent connection pooling and query execution for MySQL
with automated fallback to SQLite if MySQL is offline.
"""

import os
import json
import sqlite3
from datetime import datetime

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, 'data')
CONFIG_PATH = os.path.join(BASE_DIR, 'database', 'db_config.json')
SQLITE_PATH = os.path.join(DATA_DIR, 'jkd_database.sqlite')

_logged_engine = None

def load_db_config():
    config = {
        "engine": "mysql",
        "mysql": {
            "host": "localhost",
            "port": 3306,
            "user": "root",
            "password": "",
            "database": "jkd",
            "charset": "utf8mb4"
        },
        "sqlite": {
            "path": "data/jkd_database.sqlite"
        },
        "auto_fallback_to_sqlite": True
    }
    if os.path.exists(CONFIG_PATH):
        try:
            with open(CONFIG_PATH, 'r', encoding='utf-8') as f:
                loaded = json.load(f)
                config.update(loaded)
        except Exception:
            pass
    return config

import queue
import threading

class MySQLPool:
    """Thread-safe connection pool for PyMySQL."""
    def __init__(self, max_size=25):
        self.max_size = max_size
        self._pool = queue.Queue(maxsize=max_size)
        self._lock = threading.Lock()
        self._current_size = 0

    def _create_raw_conn(self, cfg):
        import pymysql
        import pymysql.cursors
        m_cfg = cfg.get("mysql", {})
        return pymysql.connect(
            host=m_cfg.get("host", "localhost"),
            port=int(m_cfg.get("port", 3306)),
            user=m_cfg.get("user", "root"),
            password=m_cfg.get("password", ""),
            database=m_cfg.get("database", "jkd_restaurant"),
            charset=m_cfg.get("charset", "utf8mb4"),
            cursorclass=pymysql.cursors.DictCursor,
            connect_timeout=2,
            autocommit=True
        )

    def get_connection(self, cfg, timeout=5.0):
        # Try to get an idle connection from the pool
        try:
            conn = self._pool.get_nowait()
            try:
                conn.ping(reconnect=True)
                return conn
            except Exception:
                try:
                    conn.close()
                except Exception:
                    pass
                with self._lock:
                    self._current_size = max(0, self._current_size - 1)
        except queue.Empty:
            pass

        # If pool was empty, check if we can create a new connection up to max_size
        with self._lock:
            if self._current_size < self.max_size:
                conn = self._create_raw_conn(cfg)
                self._current_size += 1
                return conn

        # Otherwise wait for a connection to be returned
        conn = self._pool.get(timeout=timeout)
        try:
            conn.ping(reconnect=True)
            return conn
        except Exception:
            try:
                conn.close()
            except Exception:
                pass
            with self._lock:
                self._current_size = max(0, self._current_size - 1)
            return self._create_raw_conn(cfg)

    def release_connection(self, conn):
        if not conn:
            return
        try:
            self._pool.put_nowait(conn)
        except queue.Full:
            try:
                conn.close()
            except Exception:
                pass
            with self._lock:
                self._current_size = max(0, self._current_size - 1)

_mysql_pool = MySQLPool(max_size=25)

class DatabaseConnection:
    """Wrapper that normalizes MySQL and SQLite execution and results."""
    def __init__(self, raw_conn, engine_type, pool=None):
        self.raw = raw_conn
        self.engine = engine_type  # 'mysql' or 'sqlite'
        self._pool = pool
        self._closed = False

    def _prepare_sql(self, sql):
        if self.engine == 'mysql':
            return sql.replace('?', '%s')
        return sql

    def _clean_val(self, v):
        from decimal import Decimal
        from datetime import datetime, date
        if isinstance(v, Decimal):
            return float(v)
        if isinstance(v, (datetime, date)):
            return v.strftime("%Y-%m-%d %H:%M:%S")
        return v

    def _clean_dict(self, d):
        if not d:
            return d
        return {k: self._clean_val(v) for k, v in d.items()}

    def query(self, sql, params=None):
        """Execute SELECT query and return list of dicts."""
        params = tuple(params) if params is not None else ()
        prepared = self._prepare_sql(sql)
        cursor = self.raw.cursor()
        cursor.execute(prepared, params)
        if self.engine == 'sqlite':
            rows = cursor.fetchall()
            result = [self._clean_dict(dict(r)) for r in rows]
        else:
            rows = cursor.fetchall() or []
            result = [self._clean_dict(r) for r in rows]
        cursor.close()
        return result

    def query_one(self, sql, params=None):
        """Execute SELECT query and return a single dict or None."""
        params = tuple(params) if params is not None else ()
        prepared = self._prepare_sql(sql)
        cursor = self.raw.cursor()
        cursor.execute(prepared, params)
        if self.engine == 'sqlite':
            row = cursor.fetchone()
            result = self._clean_dict(dict(row)) if row else None
        else:
            row = cursor.fetchone()
            result = self._clean_dict(row) if row else None
        cursor.close()
        return result

    def execute(self, sql, params=None):
        """Execute INSERT / UPDATE / DELETE query and return cursor.lastrowid."""
        params = tuple(params) if params is not None else ()
        prepared = self._prepare_sql(sql)
        cursor = self.raw.cursor()
        cursor.execute(prepared, params)
        if self.engine == 'sqlite':
            self.raw.commit()
        last_id = cursor.lastrowid
        cursor.close()
        return last_id

    def close(self):
        if self._closed:
            return
        self._closed = True
        if self.engine == 'mysql' and self._pool:
            self._pool.release_connection(self.raw)
        else:
            try:
                self.raw.close()
            except Exception:
                pass

def get_db():
    """
    Connect to MySQL via connection pool if configured and available.
    Automatically fall back to SQLite if MySQL is offline or unavailable.
    """
    global _logged_engine
    cfg = load_db_config()
    target_engine = cfg.get("engine", "mysql").lower()
    auto_fallback = cfg.get("auto_fallback_to_sqlite", True)

    if target_engine == "mysql":
        try:
            raw_conn = _mysql_pool.get_connection(cfg)
            if _logged_engine != "mysql":
                m_cfg = cfg.get("mysql", {})
                print(f"[DB] Connected to MySQL Server Pool at {m_cfg.get('host')}:{m_cfg.get('port')} (DB: {m_cfg.get('database')})")
                _logged_engine = "mysql"
            return DatabaseConnection(raw_conn, "mysql", pool=_mysql_pool)
        except Exception as e:
            if not auto_fallback:
                raise e
            if _logged_engine != "sqlite":
                print(f"[DB] MySQL offline or unavailable ({e}). Using SQLite fallback: {SQLITE_PATH}")
                _logged_engine = "sqlite"

    # SQLite connection
    os.makedirs(os.path.dirname(SQLITE_PATH), exist_ok=True)
    raw_conn = sqlite3.connect(SQLITE_PATH)
    raw_conn.row_factory = sqlite3.Row
    return DatabaseConnection(raw_conn, "sqlite")
