import os
import sys
import json
import sqlite3

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTPUT_SQL_PATH = os.path.join(BASE_DIR, 'database', 'jkd_schema.sql')
DB_PATH = os.path.join(BASE_DIR, 'data', 'jkd_database.sqlite')

# Import menu data
sys.path.insert(0, os.path.join(BASE_DIR, 'scripts'))
try:
    import build_full_menu
    categories_data = build_full_menu.categories
    items_data = build_full_menu.items
except Exception as e:
    print(f"Warning: Could not import build_full_menu: {e}")
    categories_data = []
    items_data = []

outlets_data = [
    {
        "id": "shilp-arcade",
        "is_main": True,
        "name": "Shilp Arcade, Bapunagar (Main Branch)",
        "gujarati_name": "શિલ્પ આર્કેડ, બાપુનગર (મુખ્ય શાખા)",
        "short_address": "Shilp Arcade, Hirawadi, Bapunagar, Ahmedabad",
        "full_address": "Shilp Arcade, G/16 TO 20, near SAMIR-SITVAN SOCIETY, above Lal Bahadur Shastri Road, Samir Shitavan Society, Vimal Jyoti Society, Hirawadi, Bapunagar, Ahmedabad, Gujarat 382345",
        "gujarati_address": "સહયોગી શાખા : ૧૬, શિલ્પ આર્કેડ, હીરાવાડી, બાપુનગર, અમદાવાદ - ૩૮૨૩૪૫",
        "phone": "+91 9712397130",
        "timing": "11:00 AM - 3:30 PM & 6:30 PM - 11:30 PM",
        "features": ["Flagship Grand Dining", "Live Rotla", "Spacious AC Family Hall", "Party & Event Bookings", "Valet Parking Available", "Instant Parcel Pickup"],
        "map_query": "Shilp+Arcade+Bapunagar+Ahmedabad"
    },
    {
        "id": "naroda",
        "is_main": False,
        "name": "Haridarshan Society, Naroda",
        "gujarati_name": "હરિદર્શન સોસાયટી, નરોડા",
        "short_address": "Laxmi Villa Complex, Opp. Shalby Hospital, Naroda",
        "full_address": "Haridarshan Society, Laxmi Villa Complex, Char Rasta, Opp. Shalby Hospital, Naroda, Ahmedabad, Gujarat 382330",
        "gujarati_address": "હરિદર્શન સોસાયટી, લક્ષ્મી વિલા કોમ્પ્લેક્સ, ચાર રસ્તા, શાલબી હોસ્પિટલ સામે, નરોડા, અમદાવાદ",
        "phone": "+91 98250 12346",
        "timing": "11:00 AM - 3:30 PM & 6:30 PM - 11:30 PM",
        "features": ["Opp. Shalby Hospital Convenience", "Comfortable Family AC Seating", "Fast Takeaway Packing", "Digital Payment Ready"],
        "map_query": "Laxmi+Villa+Complex+Naroda+Ahmedabad"
    },
    {
        "id": "vastral",
        "is_main": False,
        "name": "Vastral Ring Road",
        "gujarati_name": "વસ્ત્રાલ રીંગ રોડ",
        "short_address": "Swayambhu Hospital Niche, Vastral Ring Road",
        "full_address": "Under Swayambhu Hospital, Vastral Ring Road, Ahmedabad, Gujarat 382418",
        "gujarati_address": "સ્વયંભુ હોસ્પિટલ નીચે, વસ્ત્રાલ રીંગ રોડ, અમદાવાદ - ૩૮૨૪૧૮",
        "phone": "+91 98250 12347",
        "timing": "11:00 AM - 3:30 PM & 6:30 PM - 11:30 PM",
        "features": ["S.P. Ring Road Accessibility", "Authentic Kathiyawadi Vibe", "Fast Highway Parcel Hub", "Outdoor Family Tables"],
        "map_query": "Swayambhu+Hospital+Vastral+Ahmedabad"
    }
]

def esc(val):
    if val is None:
        return 'NULL'
    if isinstance(val, bool):
        return '1' if val else '0'
    if isinstance(val, (int, float)):
        return str(val)
    s = str(val).replace("'", "''").replace("\\", "\\\\")
    return f"'{s}'"

def generate():
    sql = []
    sql.append("-- ============================================================")
    sql.append("-- Jalaram Kathiyawadi Dhaba - MySQL Production Database Schema")
    sql.append("-- Character Set: utf8mb4 (Full Gujarati & Emoji Unicode support)")
    sql.append("-- Generated for JKD Full-Stack Web Application")
    sql.append("-- ============================================================\n")
    
    sql.append("CREATE DATABASE IF NOT EXISTS `jkd_restaurant`")
    sql.append("  CHARACTER SET utf8mb4")
    sql.append("  COLLATE utf8mb4_unicode_ci;\n")
    sql.append("USE `jkd_restaurant`;\n")
    sql.append("SET NAMES utf8mb4;\n")
    sql.append("SET FOREIGN_KEY_CHECKS = 0;\n")

    # Table: admin_credentials
    sql.append("-- ------------------------------------------------------------")
    sql.append("-- 1. Table: admin_credentials (Staff Admin & Super Admin)")
    sql.append("-- ------------------------------------------------------------")
    sql.append("DROP TABLE IF EXISTS `admin_credentials`;")
    sql.append("""CREATE TABLE `admin_credentials` (
  `role` VARCHAR(50) NOT NULL PRIMARY KEY,
  `password_hash` VARCHAR(255) NOT NULL,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n""")

    # Table: users
    sql.append("-- ------------------------------------------------------------")
    sql.append("-- 2. Table: users (Client/Customer Accounts)")
    sql.append("-- ------------------------------------------------------------")
    sql.append("DROP TABLE IF EXISTS `users`;")
    sql.append("""CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(20) NOT NULL UNIQUE,
  `email` VARCHAR(150) NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_users_phone` (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n""")

    # Table: branches
    sql.append("-- ------------------------------------------------------------")
    sql.append("-- 3. Table: branches (Outlets / Dhaba Locations)")
    sql.append("-- ------------------------------------------------------------")
    sql.append("DROP TABLE IF EXISTS `branches`;")
    sql.append("""CREATE TABLE `branches` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `gujarati_name` VARCHAR(150) NOT NULL,
  `short_address` VARCHAR(255) DEFAULT NULL,
  `full_address` TEXT DEFAULT NULL,
  `gujarati_address` TEXT DEFAULT NULL,
  `phone` VARCHAR(50) DEFAULT NULL,
  `timing` VARCHAR(100) DEFAULT NULL,
  `features_json` TEXT DEFAULT NULL,
  `map_query` VARCHAR(255) DEFAULT NULL,
  `is_main` TINYINT(1) DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n""")

    # Table: menu_categories
    sql.append("-- ------------------------------------------------------------")
    sql.append("-- 4. Table: menu_categories (Menu Sections)")
    sql.append("-- ------------------------------------------------------------")
    sql.append("DROP TABLE IF EXISTS `menu_categories`;")
    sql.append("""CREATE TABLE `menu_categories` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `gujarati_name` VARCHAR(100) NOT NULL,
  `icon` VARCHAR(20) DEFAULT NULL,
  `sort_order` INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n""")

    # Table: menu_items
    sql.append("-- ------------------------------------------------------------")
    sql.append("-- 5. Table: menu_items (Food Dishes & Pricing)")
    sql.append("-- ------------------------------------------------------------")
    sql.append("DROP TABLE IF EXISTS `menu_items`;")
    sql.append("""CREATE TABLE `menu_items` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `category_id` VARCHAR(50) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `gujarati_name` VARCHAR(150) NOT NULL,
  `price` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `qty` VARCHAR(50) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `image_url` VARCHAR(255) DEFAULT NULL,
  `is_special` TINYINT(1) DEFAULT 0,
  `is_bestseller` TINYINT(1) DEFAULT 0,
  `is_spicy` TINYINT(1) DEFAULT 0,
  `jain_option` TINYINT(1) DEFAULT 0,
  `is_available` TINYINT(1) DEFAULT 1,
  INDEX `idx_menu_category` (`category_id`),
  CONSTRAINT `fk_menu_category` FOREIGN KEY (`category_id`) REFERENCES `menu_categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n""")

    # Table: orders
    sql.append("-- ------------------------------------------------------------")
    sql.append("-- 6. Table: orders (Online Takeaway & Dine-in Parcel Orders)")
    sql.append("-- ------------------------------------------------------------")
    sql.append("DROP TABLE IF EXISTS `orders`;")
    sql.append("""CREATE TABLE `orders` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_number` VARCHAR(50) NOT NULL UNIQUE,
  `user_id` VARCHAR(50) DEFAULT NULL,
  `customer_name` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `branch_id` VARCHAR(50) NOT NULL,
  `branch_name` VARCHAR(150) DEFAULT NULL,
  `pickup_slot` VARCHAR(100) DEFAULT NULL,
  `notes` TEXT DEFAULT NULL,
  `items_json` LONGTEXT NOT NULL,
  `subtotal` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `gst` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `total` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `payment_method` VARCHAR(100) DEFAULT NULL,
  `payment_status` VARCHAR(50) DEFAULT 'Pending (Pay on Pickup)',
  `order_status` VARCHAR(50) DEFAULT 'Cooking in Chulha',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_orders_phone` (`phone`),
  INDEX `idx_orders_user` (`user_id`),
  INDEX `idx_orders_status` (`order_status`),
  INDEX `idx_orders_branch` (`branch_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n""")

    # Table: order_items
    sql.append("-- ------------------------------------------------------------")
    sql.append("-- 7. Table: order_items (Normalized Dish Details per Order)")
    sql.append("-- ------------------------------------------------------------")
    sql.append("DROP TABLE IF EXISTS `order_items`;")
    sql.append("""CREATE TABLE `order_items` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_id` INT NOT NULL,
  `order_number` VARCHAR(50) NOT NULL,
  `item_id` VARCHAR(50) DEFAULT NULL,
  `item_name` VARCHAR(150) NOT NULL,
  `price` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `quantity` INT NOT NULL DEFAULT 1,
  `subtotal` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  INDEX `idx_order_items_order_id` (`order_id`),
  CONSTRAINT `fk_order_items_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n""")

    # Table: inquiries
    sql.append("-- ------------------------------------------------------------")
    sql.append("-- 8. Table: inquiries (Catering & Event Inquiries)")
    sql.append("-- ------------------------------------------------------------")
    sql.append("DROP TABLE IF EXISTS `inquiries`;")
    sql.append("""CREATE TABLE `inquiries` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `contact_name` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `event_type` VARCHAR(100) DEFAULT NULL,
  `guest_count` VARCHAR(100) DEFAULT NULL,
  `branch_id` VARCHAR(50) DEFAULT NULL,
  `requirements` TEXT DEFAULT NULL,
  `status` VARCHAR(50) DEFAULT 'Pending Follow-up',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_inq_phone` (`phone`),
  INDEX `idx_inq_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n""")

    # Table: restaurant_info
    sql.append("-- ------------------------------------------------------------")
    sql.append("-- 9. Table: restaurant_info (Brand Metadata & Policies)")
    sql.append("-- ------------------------------------------------------------")
    sql.append("DROP TABLE IF EXISTS `restaurant_info`;")
    sql.append("""CREATE TABLE `restaurant_info` (
  `meta_key` VARCHAR(100) NOT NULL PRIMARY KEY,
  `meta_value` TEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n""")

    # Seed data
    sql.append("-- ============================================================")
    sql.append("-- SEED DATA INSERTS")
    sql.append("-- ============================================================\n")

    # Seed restaurant_info
    sql.append("-- Brand Info")
    sql.append("INSERT INTO `restaurant_info` (`meta_key`, `meta_value`) VALUES")
    sql.append(f"  ('name', {esc('Jalaram Kathiyawadi Dhaba')}),")
    sql.append(f"  ('gujarati_name', {esc('જલારામ કાઠીયાવાડી ઢાબા')}),")
    sql.append(f"  ('tagline', {esc('ટેસ્ટ ઓફ સૌરાષ્ટ્ર - જુના અને જાણીતા')}),")
    sql.append(f"  ('blessing', {esc('એકવાર પ્રેમથી બોલો જય જલારામ...')}),")
    sql.append(f"  ('motto', {esc('સારું લાગે તો સૌને કેહજો, ખરાબ લાગે તો અમને કહેજો')}),")
    sql.append(f"  ('purity_oil', {esc('ડબલ ફિલ્ટર શુદ્ધ સીંગતેલ')}),")
    sql.append(f"  ('purity_water', {esc('૧૦૦% શુદ્ધ મિનરલ વોટર')});\n")

    # Seed Admin Credentials
    conn = None
    if os.path.exists(DB_PATH):
        conn = sqlite3.connect(DB_PATH)

    sql.append("-- Admin Default Credentials")
    admin_rows = [
        ('admin', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', '2026-09-21 12:34:49'),
        ('super_admin', 'e34f92a20532a873cb3184398070b4b82a8fa29cf48572c203dc5f0fa6158231', '2026-09-21 12:34:18')
    ]
    if conn:
        try:
            cursor = conn.cursor()
            db_creds = cursor.execute("SELECT role, password_hash, updated_at FROM admin_credentials").fetchall()
            if db_creds:
                admin_rows = db_creds
        except Exception:
            pass

    admin_values = []
    for r, h, u in admin_rows:
        admin_values.append(f"({esc(r)}, {esc(h)}, {esc(u)})")
    sql.append(f"INSERT INTO `admin_credentials` (`role`, `password_hash`, `updated_at`) VALUES\n  " + ",\n  ".join(admin_values) + ";\n")

    # Seed Branches
    sql.append("-- Outlets / Branches")
    branch_vals = []
    for b in outlets_data:
        branch_vals.append(f"({esc(b['id'])}, {esc(b['name'])}, {esc(b['gujarati_name'])}, {esc(b['short_address'])}, {esc(b['full_address'])}, {esc(b['gujarati_address'])}, {esc(b['phone'])}, {esc(b['timing'])}, {esc(json.dumps(b['features']))}, {esc(b['map_query'])}, {esc(b['is_main'])}, 1)")
    sql.append("INSERT INTO `branches` (`id`, `name`, `gujarati_name`, `short_address`, `full_address`, `gujarati_address`, `phone`, `timing`, `features_json`, `map_query`, `is_main`, `is_active`) VALUES\n  " + ",\n  ".join(branch_vals) + ";\n")

    # Seed Menu Categories
    sql.append("-- Menu Categories")
    cat_vals = []
    for i, c in enumerate(categories_data):
        cat_vals.append(f"({esc(c['id'])}, {esc(c['name'])}, {esc(c['gujName'])}, {esc(c.get('icon', ''))}, {i+1})")
    if cat_vals:
        sql.append("INSERT INTO `menu_categories` (`id`, `name`, `gujarati_name`, `icon`, `sort_order`) VALUES\n  " + ",\n  ".join(cat_vals) + ";\n")

    # Seed Menu Items
    sql.append("-- Authentic Menu Items")
    item_vals = []
    for it in items_data:
        cat_id = it.get('category')
        # Skip dummy 'all' category if present
        if cat_id == 'all':
            continue
        item_vals.append(
            f"({esc(it['id'])}, {esc(cat_id)}, {esc(it['name'])}, {esc(it.get('gujName', ''))}, {it.get('price', 0)}, "
            f"{esc(it.get('qty', ''))}, {esc(it.get('desc', ''))}, {esc(it.get('image', ''))}, "
            f"{esc(it.get('isSpecial', False))}, {esc(it.get('isBestSeller', False))}, "
            f"{esc(it.get('isSpicy', False))}, {esc(it.get('jainOption', False))}, 1)"
        )
    if item_vals:
        sql.append("INSERT INTO `menu_items` (`id`, `category_id`, `name`, `gujarati_name`, `price`, `qty`, `description`, `image_url`, `is_special`, `is_bestseller`, `is_spicy`, `jain_option`, `is_available`) VALUES\n  " + ",\n  ".join(item_vals) + ";\n")

    # Seed Users from SQLite
    if conn:
        try:
            cursor = conn.cursor()
            users = cursor.execute("SELECT id, name, phone, email, password_hash, created_at FROM users").fetchall()
            if users:
                sql.append("-- Existing Customer Accounts")
                u_vals = []
                for u in users:
                    u_vals.append(f"({u[0]}, {esc(u[1])}, {esc(u[2])}, {esc(u[3])}, {esc(u[4])}, {esc(u[5])})")
                sql.append("INSERT INTO `users` (`id`, `name`, `phone`, `email`, `password_hash`, `created_at`) VALUES\n  " + ",\n  ".join(u_vals) + ";\n")
        except Exception as e:
            print("Error reading users:", e)

    # Seed Orders from SQLite
    order_items_to_insert = []
    if conn:
        try:
            cursor = conn.cursor()
            orders = cursor.execute("""
                SELECT id, order_number, customer_name, phone, branch_id, branch_name,
                       pickup_slot, notes, items_json, subtotal, gst, total,
                       payment_method, payment_status, order_status, created_at, user_id
                FROM orders
            """).fetchall()
            if orders:
                sql.append("-- Existing Orders")
                o_vals = []
                for o in orders:
                    (oid, onum, cname, ph, bid, bname, pslot, notes, ij, subt, gst, tot, pmethod, pstat, ostat, cat, uid) = o
                    o_vals.append(
                        f"({oid}, {esc(onum)}, {esc(uid)}, {esc(cname)}, {esc(ph)}, {esc(bid)}, {esc(bname)}, "
                        f"{esc(pslot)}, {esc(notes)}, {esc(ij)}, {subt or 0}, {gst or 0}, {tot or 0}, "
                        f"{esc(pmethod)}, {esc(pstat)}, {esc(ostat)}, {esc(cat)})"
                    )
                    # Extract items for order_items table
                    try:
                        parsed_items = json.loads(ij)
                        for itm in parsed_items:
                            order_items_to_insert.append((
                                oid, onum, itm.get('id', ''), itm.get('name', 'Item'),
                                itm.get('price', 0), itm.get('qty', 1), itm.get('subtotal', itm.get('price', 0) * itm.get('qty', 1))
                            ))
                    except Exception:
                        pass
                sql.append("""INSERT INTO `orders` (
  `id`, `order_number`, `user_id`, `customer_name`, `phone`, `branch_id`, `branch_name`,
  `pickup_slot`, `notes`, `items_json`, `subtotal`, `gst`, `total`,
  `payment_method`, `payment_status`, `order_status`, `created_at`
) VALUES\n  """ + ",\n  ".join(o_vals) + ";\n")
        except Exception as e:
            print("Error reading orders:", e)

    # Seed Order Items
    if order_items_to_insert:
        sql.append("-- Individual Order Items")
        oi_vals = []
        for oi in order_items_to_insert:
            oi_vals.append(f"({oi[0]}, {esc(oi[1])}, {esc(oi[2])}, {esc(oi[3])}, {oi[4]}, {oi[5]}, {oi[6]})")
        sql.append("INSERT INTO `order_items` (`order_id`, `order_number`, `item_id`, `item_name`, `price`, `quantity`, `subtotal`) VALUES\n  " + ",\n  ".join(oi_vals) + ";\n")

    # Seed Inquiries from SQLite
    if conn:
        try:
            cursor = conn.cursor()
            inquiries = cursor.execute("SELECT id, contact_name, phone, event_type, guest_count, branch_id, requirements, status, created_at FROM inquiries").fetchall()
            if inquiries:
                sql.append("-- Catering & Event Inquiries")
                inq_vals = []
                for inq in inquiries:
                    inq_vals.append(f"({inq[0]}, {esc(inq[1])}, {esc(inq[2])}, {esc(inq[3])}, {esc(inq[4])}, {esc(inq[5])}, {esc(inq[6])}, {esc(inq[7])}, {esc(inq[8])})")
                sql.append("""INSERT INTO `inquiries` (
  `id`, `contact_name`, `phone`, `event_type`, `guest_count`, `branch_id`, `requirements`, `status`, `created_at`
) VALUES\n  """ + ",\n  ".join(inq_vals) + ";\n")
        except Exception as e:
            print("Error reading inquiries:", e)

    sql.append("SET FOREIGN_KEY_CHECKS = 1;")
    sql.append("-- ============================================================")
    sql.append("-- End of Schema & Seed")
    sql.append("-- ============================================================\n")

    if conn:
        conn.close()

    os.makedirs(os.path.dirname(OUTPUT_SQL_PATH), exist_ok=True)
    with open(OUTPUT_SQL_PATH, 'w', encoding='utf-8') as f:
        f.write("\n".join(sql))

    print(f"Successfully generated MySQL schema file at:\n  {OUTPUT_SQL_PATH}")
    print(f"  Categories: {len(categories_data)}")
    print(f"  Items: {len(items_data)}")
    print(f"  Branches: {len(outlets_data)}")

if __name__ == '__main__':
    generate()
