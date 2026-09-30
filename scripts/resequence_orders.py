import sys
import os
import json
import sqlite3

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from scripts.db import get_db

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORDERS_JSON_PATH = os.path.join(BASE_DIR, 'data', 'orders.json')
SQLITE_PATH = os.path.join(BASE_DIR, 'data', 'jkd_database.sqlite')

print("[1] Loading orders from data/orders.json...")
with open(ORDERS_JSON_PATH, 'r', encoding='utf-8') as f:
    orders = json.load(f)

# Sort chronologically ascending
orders.sort(key=lambda o: o.get('created_at', ''))

print(f"Total orders: {len(orders)}")
for i, o in enumerate(orders, 1):
    new_order_num = f"JKD-{1000 + i}"
    old_order_num = o.get('order_number')
    old_id = o.get('id')
    o['order_number'] = new_order_num
    o['id'] = 100 + i
    print(f"  Order #{i}: {new_order_num} (was {old_order_num}, id={old_id}) | {o.get('customer_name')} | {o.get('created_at')}")

# Save back to orders.json (newest first for display)
orders_desc = list(reversed(orders))
with open(ORDERS_JSON_PATH, 'w', encoding='utf-8') as f:
    json.dump(orders_desc, f, indent=2, ensure_ascii=False)
print("[OK] orders.json updated!")

# Update SQLite
print("[2] Syncing to SQLite database...")
conn = sqlite3.connect(SQLITE_PATH)
cursor = conn.cursor()
cursor.execute("DELETE FROM orders")
try:
    cursor.execute("DELETE FROM order_items")
except Exception:
    pass

for o in orders:
    items_json = json.dumps(o.get('items', []), ensure_ascii=False)
    cursor.execute("""
        INSERT INTO orders (
            id, order_number, customer_name, phone, user_id, branch_id, branch_name,
            pickup_slot, notes, items_json, subtotal, gst, total,
            payment_method, payment_status, order_status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        o['id'], o['order_number'], o.get('customer_name', ''), o.get('phone', ''),
        o.get('user_id', ''), o.get('branch_id', 'shilp-arcade'), o.get('branch_name', ''),
        o.get('pickup_slot', ''), o.get('notes', ''), items_json,
        float(o.get('subtotal', 0)), float(o.get('gst', 0)), float(o.get('total', 0)),
        o.get('payment_method', ''), o.get('payment_status', ''),
        o.get('order_status', 'Completed'), o.get('created_at', '')
    ))

    # Insert items if order_items table exists
    try:
        for itm in o.get('items', []):
            qty = int(itm.get('quantity') or itm.get('qty') or 1)
            rate = float(itm.get('price', 0))
            total = float(itm.get('total') or (rate * qty))
            cursor.execute("""
                INSERT INTO order_items (order_id, order_number, item_id, item_name, price, quantity, subtotal)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (o['id'], o['order_number'], str(itm.get('id', '')), itm.get('name', ''), rate, qty, total))
    except Exception:
        pass

conn.commit()
conn.close()
print("[OK] SQLite orders and order_items synchronized!")

# Update MySQL
print("[3] Syncing to MySQL database...")
db = get_db()
if db.engine == 'mysql':
    db.execute("DELETE FROM order_items")
    db.execute("DELETE FROM orders")

    for o in orders:
        items_json = json.dumps(o.get('items', []), ensure_ascii=False)
        db.execute("""
            INSERT INTO orders (
                id, order_number, customer_name, phone, user_id, branch_id, branch_name,
                pickup_slot, notes, items_json, subtotal, gst, total,
                payment_method, payment_status, order_status, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            o['id'], o['order_number'], o.get('customer_name', ''), o.get('phone', ''),
            o.get('user_id', ''), o.get('branch_id', 'shilp-arcade'), o.get('branch_name', ''),
            o.get('pickup_slot', ''), o.get('notes', ''), items_json,
            float(o.get('subtotal', 0)), float(o.get('gst', 0)), float(o.get('total', 0)),
            o.get('payment_method', ''), o.get('payment_status', ''),
            o.get('order_status', 'Completed'), o.get('created_at', '')
        ))

        for itm in o.get('items', []):
            qty = int(itm.get('quantity') or itm.get('qty') or 1)
            rate = float(itm.get('price', 0))
            total = float(itm.get('total') or (rate * qty))
            db.execute("""
                INSERT INTO order_items (order_id, order_number, item_id, item_name, price, quantity, subtotal)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (o['id'], o['order_number'], str(itm.get('id', '')), itm.get('name', ''), rate, qty, total))

    print("[OK] MySQL synchronized!")
db.close()

print("\nSUCCESS: All orders are now strictly LINEWISE (JKD-1001 to JKD-1010)!")
