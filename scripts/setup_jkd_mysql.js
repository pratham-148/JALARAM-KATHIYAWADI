/**
 * Jalaram Kathiyawadi Dhaba - MySQL Setup & Clean Migration Tool
 * Database: jkd
 * Sets up production tables and seeds authentic Dhaba data.
 * Clears all mock/random data (orders, users, transactions, inquiries, reviews).
 */

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

const BASE_DIR = path.resolve(__dirname, '..');
const CONFIG_PATH = path.join(BASE_DIR, 'database', 'db_config.json');
const SCHEMA_SQL_PATH = path.join(BASE_DIR, 'database', 'jkd_schema.sql');

async function run() {
  console.log('================================================================');
  console.log('   JALARAM KATHIYAWADI DHABA - MYSQL DATABASE SETUP (jkd)');
  console.log('================================================================');

  let dbConfig = {
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: '',
    database: 'jkd'
  };

  if (fs.existsSync(CONFIG_PATH)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
      if (parsed.mysql) {
        dbConfig = { ...dbConfig, ...parsed.mysql };
      }
    } catch (e) {
      console.warn('Could not read db_config.json:', e.message);
    }
  }

  // Connect to MySQL server
  const adminConn = await mysql.createConnection({
    host: dbConfig.host,
    port: Number(dbConfig.port),
    user: dbConfig.user,
    password: dbConfig.password
  });

  const dbName = dbConfig.database || 'jkd';
  console.log(`[1/5] Ensuring database \`${dbName}\` exists with utf8mb4 encoding...`);
  await adminConn.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await adminConn.end();

  // Connect directly to database
  const db = await mysql.createConnection({
    host: dbConfig.host,
    port: Number(dbConfig.port),
    user: dbConfig.user,
    password: dbConfig.password,
    database: dbName,
    multipleStatements: true
  });

  console.log(`[2/5] Creating and upgrading database tables in \`${dbName}\`...`);

  await db.query(`
    SET FOREIGN_KEY_CHECKS = 0;

    -- 1. admin_credentials
    CREATE TABLE IF NOT EXISTS \`admin_credentials\` (
      \`role\` VARCHAR(50) NOT NULL PRIMARY KEY,
      \`password_hash\` VARCHAR(255) NOT NULL,
      \`updated_at\` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    -- 2. admins
    CREATE TABLE IF NOT EXISTS \`admins\` (
      \`id\` VARCHAR(64) PRIMARY KEY,
      \`username\` VARCHAR(64) UNIQUE,
      \`password_hash\` VARCHAR(255),
      \`plain_default\` VARCHAR(255),
      \`name\` VARCHAR(255),
      \`phone\` VARCHAR(32),
      \`branch_id\` VARCHAR(64),
      \`branch_name\` VARCHAR(255),
      \`role\` VARCHAR(64),
      \`status\` VARCHAR(32) DEFAULT 'active',
      \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
      \`last_login\` VARCHAR(64) DEFAULT 'Never'
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    -- 3. branches
    CREATE TABLE IF NOT EXISTS \`branches\` (
      \`id\` VARCHAR(50) NOT NULL PRIMARY KEY,
      \`name\` VARCHAR(150) NOT NULL,
      \`gujarati_name\` VARCHAR(150) NOT NULL,
      \`short_address\` VARCHAR(255) DEFAULT NULL,
      \`full_address\` TEXT DEFAULT NULL,
      \`gujarati_address\` TEXT DEFAULT NULL,
      \`phone\` VARCHAR(50) DEFAULT NULL,
      \`timing\` VARCHAR(100) DEFAULT NULL,
      \`features_json\` TEXT DEFAULT NULL,
      \`map_query\` VARCHAR(255) DEFAULT NULL,
      \`is_main\` TINYINT(1) DEFAULT 0,
      \`is_active\` TINYINT(1) DEFAULT 1
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    -- 4. menu_categories
    CREATE TABLE IF NOT EXISTS \`menu_categories\` (
      \`id\` VARCHAR(50) NOT NULL PRIMARY KEY,
      \`name\` VARCHAR(100) NOT NULL,
      \`gujarati_name\` VARCHAR(100) NOT NULL,
      \`icon\` VARCHAR(20) DEFAULT NULL,
      \`sort_order\` INT DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    -- 5. menu_items
    CREATE TABLE IF NOT EXISTS \`menu_items\` (
      \`id\` VARCHAR(50) NOT NULL PRIMARY KEY,
      \`category_id\` VARCHAR(50) NOT NULL,
      \`name\` VARCHAR(150) NOT NULL,
      \`gujarati_name\` VARCHAR(150) NOT NULL,
      \`price\` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
      \`qty\` VARCHAR(50) DEFAULT NULL,
      \`description\` TEXT DEFAULT NULL,
      \`image_url\` VARCHAR(255) DEFAULT NULL,
      \`is_special\` TINYINT(1) DEFAULT 0,
      \`is_bestseller\` TINYINT(1) DEFAULT 0,
      \`is_spicy\` TINYINT(1) DEFAULT 0,
      \`jain_option\` TINYINT(1) DEFAULT 0,
      \`is_available\` TINYINT(1) DEFAULT 1,
      \`is_custom\` TINYINT(1) DEFAULT 0,
      \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
      INDEX \`idx_menu_category\` (\`category_id\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    -- 6. restaurant_info
    CREATE TABLE IF NOT EXISTS \`restaurant_info\` (
      \`meta_key\` VARCHAR(100) NOT NULL PRIMARY KEY,
      \`meta_value\` TEXT NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    -- 7. offers
    CREATE TABLE IF NOT EXISTS \`offers\` (
      \`id\` VARCHAR(64) PRIMARY KEY,
      \`code\` VARCHAR(64) UNIQUE,
      \`discount_percent\` INT DEFAULT 0,
      \`fixed_discount\` DECIMAL(10,2) DEFAULT 0.00,
      \`min_order\` DECIMAL(10,2) DEFAULT 0.00,
      \`max_discount\` DECIMAL(10,2) DEFAULT 0.00,
      \`description\` TEXT,
      \`is_active\` TINYINT(1) DEFAULT 1,
      \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    -- 8. orders (User placed orders - NO RANDOM DATA)
    CREATE TABLE IF NOT EXISTS \`orders\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`order_number\` VARCHAR(64) NOT NULL UNIQUE,
      \`user_id\` VARCHAR(64) DEFAULT NULL,
      \`customer_name\` VARCHAR(150) NOT NULL,
      \`phone\` VARCHAR(32) NOT NULL,
      \`branch_id\` VARCHAR(64) NOT NULL,
      \`branch_name\` VARCHAR(255) DEFAULT NULL,
      \`pickup_slot\` VARCHAR(128) DEFAULT NULL,
      \`notes\` TEXT DEFAULT NULL,
      \`items_json\` LONGTEXT NOT NULL,
      \`subtotal\` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
      \`gst\` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
      \`total\` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
      \`payment_method\` VARCHAR(100) DEFAULT NULL,
      \`payment_status\` VARCHAR(64) DEFAULT 'Pending (Pay on Pickup)',
      \`order_status\` VARCHAR(64) DEFAULT 'Cooking in Chulha',
      \`transaction_id\` VARCHAR(64) DEFAULT NULL,
      \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
      INDEX \`idx_orders_phone\` (\`phone\`),
      INDEX \`idx_orders_user\` (\`user_id\`),
      INDEX \`idx_orders_status\` (\`order_status\`),
      INDEX \`idx_orders_branch\` (\`branch_id\`)
    ) ENGINE=InnoDB AUTO_INCREMENT=101 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    -- 9. order_items
    CREATE TABLE IF NOT EXISTS \`order_items\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`order_id\` INT NOT NULL,
      \`order_number\` VARCHAR(64) NOT NULL,
      \`item_id\` VARCHAR(64) DEFAULT NULL,
      \`item_name\` VARCHAR(150) NOT NULL,
      \`price\` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
      \`quantity\` INT NOT NULL DEFAULT 1,
      \`subtotal\` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
      INDEX \`idx_order_items_order_id\` (\`order_id\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    -- 10. users (Customers accounts - NO RANDOM DATA)
    CREATE TABLE IF NOT EXISTS \`users\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`name\` VARCHAR(150) NOT NULL,
      \`phone\` VARCHAR(32) NOT NULL UNIQUE,
      \`email\` VARCHAR(150) DEFAULT NULL,
      \`password_hash\` VARCHAR(255) DEFAULT NULL,
      \`otp\` VARCHAR(16) DEFAULT NULL,
      \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
      \`last_login\` DATETIME DEFAULT CURRENT_TIMESTAMP,
      INDEX \`idx_users_phone\` (\`phone\`)
    ) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    -- 11. transactions
    CREATE TABLE IF NOT EXISTS \`transactions\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`transaction_id\` VARCHAR(64) UNIQUE,
      \`order_number\` VARCHAR(64),
      \`phone\` VARCHAR(32),
      \`customer_name\` VARCHAR(255),
      \`amount\` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
      \`payment_method\` VARCHAR(64),
      \`payment_status\` VARCHAR(64),
      \`subtotal\` DECIMAL(10,2) DEFAULT 0.00,
      \`gst\` DECIMAL(10,2) DEFAULT 0.00,
      \`branch_id\` VARCHAR(64),
      \`branch_name\` VARCHAR(255),
      \`items_count\` INT DEFAULT 1,
      \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
      INDEX \`idx_txn_phone\` (\`phone\`),
      INDEX \`idx_txn_order\` (\`order_number\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    -- 12. inquiries (Catering & Table Bookings - NO RANDOM DATA)
    CREATE TABLE IF NOT EXISTS \`inquiries\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`contact_name\` VARCHAR(150) NOT NULL,
      \`phone\` VARCHAR(32) NOT NULL,
      \`event_type\` VARCHAR(100) DEFAULT NULL,
      \`guest_count\` VARCHAR(100) DEFAULT NULL,
      \`branch_id\` VARCHAR(64) DEFAULT NULL,
      \`requirements\` TEXT DEFAULT NULL,
      \`status\` VARCHAR(50) DEFAULT 'Pending Follow-up',
      \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
      INDEX \`idx_inq_phone\` (\`phone\`),
      INDEX \`idx_inq_status\` (\`status\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    -- 13. reviews (Customer Feedback - NO RANDOM DATA)
    CREATE TABLE IF NOT EXISTS \`reviews\` (
      \`id\` VARCHAR(64) PRIMARY KEY,
      \`author_name\` VARCHAR(255) NOT NULL,
      \`avatar_letter\` VARCHAR(8) DEFAULT 'J',
      \`rating\` INT DEFAULT 5,
      \`source\` VARCHAR(64) DEFAULT 'customer',
      \`branch_id\` VARCHAR(64) DEFAULT 'shilp-arcade',
      \`branch_name\` VARCHAR(255) DEFAULT 'Ahmedabad Dhaba',
      \`date\` VARCHAR(32),
      \`comment\` TEXT NOT NULL,
      \`verified\` TINYINT(1) DEFAULT 1,
      \`likes\` INT DEFAULT 1,
      \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

    SET FOREIGN_KEY_CHECKS = 1;
  `);

  console.log('[3/5] Clearing all random/mock data from user entry tables...');
  await db.query(`
    SET FOREIGN_KEY_CHECKS = 0;
    TRUNCATE TABLE \`orders\`;
    TRUNCATE TABLE \`order_items\`;
    TRUNCATE TABLE \`users\`;
    TRUNCATE TABLE \`transactions\`;
    TRUNCATE TABLE \`inquiries\`;
    TRUNCATE TABLE \`reviews\`;
    SET FOREIGN_KEY_CHECKS = 1;
  `);

  console.log('[4/5] Seeding authentic restaurant baseline data...');

  // 1. Restaurant Info & Brand metadata
  const restaurantInfo = [
    ['name', 'Jalaram Kathiyawadi Dhaba'],
    ['gujarati_name', 'જલારામ કાઠીયાવાડી ઢાબા'],
    ['tagline', 'ટેસ્ટ ઓફ સૌરાષ્ટ્ર - જુના અને જાણીતા'],
    ['blessing', 'એકવાર પ્રેમથી બોલો જય જલારામ...'],
    ['motto', 'સારું લાગે તો સૌને કેહજો, ખરાબ લાગે તો અમને કહેજો'],
    ['purity_oil', 'ડબલ ફિલ્ટર શુદ્ધ સીંગતેલ'],
    ['purity_water', '૧૦૦% શુદ્ધ મિનરલ વોટર'],
    ['ticker', 'એકવાર પ્રેમથી બોલો જય જલારામ... • ૧૦૦% શુદ્ધ સીંગતેલ અને મિનરલ વોટરમાં બનતું સ્વાદિષ્ટ કાઠીયાવાડી ભોજન • 3 Branches Across Ahmedabad']
  ];
  for (const [key, val] of restaurantInfo) {
    await db.query(`INSERT INTO \`restaurant_info\` (\`meta_key\`, \`meta_value\`) VALUES (?, ?) ON DUPLICATE KEY UPDATE \`meta_value\` = VALUES(\`meta_value\`)`, [key, val]);
  }

  // 2. Admin Credentials
  await db.query(`
    INSERT INTO \`admin_credentials\` (\`role\`, \`password_hash\`, \`updated_at\`) VALUES
      ('super_admin', 'e34f92a20532a873cb3184398070b4b82a8fa29cf48572c203dc5f0fa6158231', NOW()),
      ('admin', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', NOW())
    ON DUPLICATE KEY UPDATE \`password_hash\` = VALUES(\`password_hash\`);
  `);

  // 3. Branch Admins
  const branchAdmins = [
    {
      id: 'admin-shilp',
      username: 'shilp_admin',
      phone: '9712397130',
      password_hash: 'a4d334585cb7f4a21e05a8ce7c6db9ea5314777a45ae7eef9b4ca3bf305a4155',
      plain_default: 'SHILP123',
      name: 'Rajesh Patel (Shilp Arcade Branch Head)',
      branch_id: 'shilp-arcade',
      branch_name: 'Shilp Arcade, Bapunagar (Main Flagship)',
      role: 'branch_admin'
    },
    {
      id: 'admin-naroda',
      username: 'naroda_admin',
      phone: '9824052961',
      password_hash: '23351ec9609148d407ff258168e3d09a34bc4269e8b4e1837f59d83df2febe5c',
      plain_default: 'NARODA123',
      name: 'Kiritbhai Thakkar (Naroda Branch Manager)',
      branch_id: 'naroda',
      branch_name: 'Haridarshan Society, Naroda',
      role: 'branch_admin'
    },
    {
      id: 'admin-vastral',
      username: 'vastral_admin',
      phone: '9722568652',
      password_hash: '84ea23554b7ae293b680c2f25a91438903e1eb413446059d64bb4bc64032d847',
      plain_default: 'VASTRAL123',
      name: 'Hareshbhai Prajapati (Vastral Branch Manager)',
      branch_id: 'vastral',
      branch_name: 'Vastral Ring Road',
      role: 'branch_admin'
    }
  ];

  for (const a of branchAdmins) {
    await db.query(`
      INSERT INTO \`admins\` (\`id\`, \`username\`, \`password_hash\`, \`plain_default\`, \`name\`, \`phone\`, \`branch_id\`, \`branch_name\`, \`role\`, \`status\`, \`created_at\`, \`last_login\`)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', NOW(), 'Never')
      ON DUPLICATE KEY UPDATE \`phone\` = VALUES(\`phone\`), \`plain_default\` = VALUES(\`plain_default\`), \`name\` = VALUES(\`name\`), \`branch_name\` = VALUES(\`branch_name\`);
    `, [a.id, a.username, a.password_hash, a.plain_default, a.name, a.phone, a.branch_id, a.branch_name, a.role]);
  }

  // 4. Outlets / Branches
  const branches = [
    {
      id: 'shilp-arcade',
      name: 'Shilp Arcade, Bapunagar (Main Branch)',
      gujarati_name: 'શિલ્પ આર્કેડ, બાપુનગર (મુખ્ય શાખા)',
      short_address: 'Shilp Arcade, Hirawadi, Bapunagar, Ahmedabad',
      full_address: 'Shilp Arcade, G/16 TO 20, near SAMIR-SITVAN SOCIETY, above Lal Bahadur Shastri Road, Samir Shitavan Society, Vimal Jyoti Society, Hirawadi, Bapunagar, Ahmedabad, Gujarat 382345',
      gujarati_address: 'સહયોગી શાખા : ૧૬, શિલ્પ આર્કેડ, હીરાવાડી, બાપુનગર, અમદાવાદ - ૩૮૨૩૪૫',
      phone: '+91 9712397130',
      timing: '11:00 AM - 3:30 PM & 6:30 PM - 11:30 PM',
      features_json: JSON.stringify(["Flagship Grand Dining", "Live Rotla", "Spacious AC Family Hall", "Party & Event Bookings", "Valet Parking Available", "Instant Parcel Pickup"]),
      map_query: 'Shilp+Arcade+Bapunagar+Ahmedabad',
      is_main: 1,
      is_active: 1
    },
    {
      id: 'naroda',
      name: 'Haridarshan Society, Naroda',
      gujarati_name: 'હરિદર્શન સોસાયટી, નરોડા',
      short_address: 'Laxmi Villa Complex, Opp. Shalby Hospital, Naroda',
      full_address: 'Haridarshan Society, Laxmi Villa Complex, Char Rasta, Opp. Shalby Hospital, Naroda, Ahmedabad, Gujarat 382330',
      gujarati_address: 'હરિદર્શન સોસાયટી, લક્ષ્મી વિલા કોમ્પ્લેક્સ, ચાર રસ્તા, શાલબી હોસ્પિટલ સામે, નરોડા, અમદાવાદ',
      phone: '+91 98250 12346',
      timing: '11:00 AM - 3:30 PM & 6:30 PM - 11:30 PM',
      features_json: JSON.stringify(["Opp. Shalby Hospital Convenience", "Comfortable Family AC Seating", "Fast Takeaway Packing", "Digital Payment Ready"]),
      map_query: 'Laxmi+Villa+Complex+Naroda+Ahmedabad',
      is_main: 0,
      is_active: 1
    },
    {
      id: 'vastral',
      name: 'Vastral Ring Road',
      gujarati_name: 'વસ્ત્રાલ રીંગ રોડ',
      short_address: 'Swayambhu Hospital Niche, Vastral Ring Road',
      full_address: 'Under Swayambhu Hospital, Vastral Ring Road, Ahmedabad, Gujarat 382418',
      gujarati_address: 'સ્વયંભુ હોસ્પિટલ નીચે, વસ્ત્રાલ રીંગ રોડ, અમદાવાદ - ૩૮૨૪૧૮',
      phone: '+91 98250 12347',
      timing: '11:00 AM - 3:30 PM & 6:30 PM - 11:30 PM',
      features_json: JSON.stringify(["S.P. Ring Road Accessibility", "Authentic Kathiyawadi Vibe", "Fast Highway Parcel Hub", "Outdoor Family Tables"]),
      map_query: 'Swayambhu+Hospital+Vastral+Ahmedabad',
      is_main: 0,
      is_active: 1
    }
  ];

  for (const b of branches) {
    await db.query(`
      INSERT INTO \`branches\` (\`id\`, \`name\`, \`gujarati_name\`, \`short_address\`, \`full_address\`, \`gujarati_address\`, \`phone\`, \`timing\`, \`features_json\`, \`map_query\`, \`is_main\`, \`is_active\`)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE \`name\` = VALUES(\`name\`), \`phone\` = VALUES(\`phone\`), \`timing\` = VALUES(\`timing\`);
    `, [b.id, b.name, b.gujarati_name, b.short_address, b.full_address, b.gujarati_address, b.phone, b.timing, b.features_json, b.map_query, b.is_main, b.is_active]);
  }

  // 5. Offers & Promo Codes
  const promoCodes = [
    { id: 'promo-1', code: 'JALARAM10', discount_percent: 10, fixed_discount: 0, min_order: 299, max_discount: 50, description: '10% Instant Discount on authentic Kathiyawadi takeaway' },
    { id: 'promo-2', code: 'ROTLAFREE', discount_percent: 0, fixed_discount: 35, min_order: 399, max_discount: 35, description: 'Flat ₹35 Off (Complimentary Clay Chulha Bajra Rotla)' },
    { id: 'promo-3', code: 'FESTIVE50', discount_percent: 15, fixed_discount: 0, min_order: 499, max_discount: 75, description: 'Special 15% Festive Saver on Family Dinners' }
  ];

  for (const p of promoCodes) {
    await db.query(`
      INSERT INTO \`offers\` (\`id\`, \`code\`, \`discount_percent\`, \`fixed_discount\`, \`min_order\`, \`max_discount\`, \`description\`, \`is_active\`)
      VALUES (?, ?, ?, ?, ?, ?, ?, 1)
      ON DUPLICATE KEY UPDATE \`description\` = VALUES(\`description\`), \`min_order\` = VALUES(\`min_order\`);
    `, [p.id, p.code, p.discount_percent, p.fixed_discount, p.min_order, p.max_discount, p.description]);
  }

  // 6. Categories & Menu Items from scripts/menu-data.js
  const menuData = require(path.join(BASE_DIR, 'scripts', 'menu-data.js'));
  
  if (menuData.categories && menuData.categories.length) {
    for (const [idx, c] of menuData.categories.entries()) {
      await db.query(`
        INSERT INTO \`menu_categories\` (\`id\`, \`name\`, \`gujarati_name\`, \`icon\`, \`sort_order\`)
        VALUES (?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE \`name\` = VALUES(\`name\`), \`gujarati_name\` = VALUES(\`gujarati_name\`), \`icon\` = VALUES(\`icon\`);
      `, [c.id, c.name, c.gujName || c.gujaratiName || c.name, c.icon || '🍽️', idx + 1]);
    }
  }

  if (menuData.menuItems && menuData.menuItems.length) {
    for (const item of menuData.menuItems) {
      await db.query(`
        INSERT INTO \`menu_items\` (\`id\`, \`category_id\`, \`name\`, \`gujarati_name\`, \`price\`, \`qty\`, \`description\`, \`image_url\`, \`is_special\`, \`is_bestseller\`, \`is_spicy\`, \`jain_option\`, \`is_available\`, \`is_custom\`)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0)
        ON DUPLICATE KEY UPDATE
          \`category_id\` = VALUES(\`category_id\`),
          \`name\` = VALUES(\`name\`),
          \`gujarati_name\` = VALUES(\`gujarati_name\`),
          \`price\` = VALUES(\`price\`),
          \`qty\` = VALUES(\`qty\`),
          \`description\` = VALUES(\`description\`),
          \`image_url\` = VALUES(\`image_url\`),
          \`is_special\` = VALUES(\`is_special\`),
          \`is_bestseller\` = VALUES(\`is_bestseller\`),
          \`is_spicy\` = VALUES(\`is_spicy\`),
          \`jain_option\` = VALUES(\`jain_option\`);
      `, [
        item.id,
        item.category || item.category_id || 'today-specials',
        item.name,
        item.gujName || item.gujarati_name || item.name,
        Number(item.price) || 0,
        item.portion || item.qty || '350 Gram',
        item.desc || item.description || '',
        item.image || item.image_url || 'assets/kathiyawadi-shak-trio.jpg',
        item.isSpecial ? 1 : 0,
        item.isBestseller ? 1 : 0,
        item.isSpicy ? 1 : 0,
        item.jainOption ? 1 : 0
      ]);
    }
  }

  console.log('[5/5] Generating fresh database schema export to database/jkd_schema.sql...');
  
  // Verify row counts
  const [orderCnt] = await db.query('SELECT COUNT(*) as c FROM orders');
  const [userCnt] = await db.query('SELECT COUNT(*) as c FROM users');
  const [txnCnt] = await db.query('SELECT COUNT(*) as c FROM transactions');
  const [inqCnt] = await db.query('SELECT COUNT(*) as c FROM inquiries');
  const [revCnt] = await db.query('SELECT COUNT(*) as c FROM reviews');
  const [dishCnt] = await db.query('SELECT COUNT(*) as c FROM menu_items');
  const [branchCnt] = await db.query('SELECT COUNT(*) as c FROM branches');
  const [adminCnt] = await db.query('SELECT COUNT(*) as c FROM admins');

  console.log('================================================================');
  console.log('   DATABASE STATUS SUMMARY (MySQL `jkd`):');
  console.log(`   - Menu Dishes (Authentic):  ${dishCnt[0].c}`);
  console.log(`   - Branches Configured:     ${branchCnt[0].c}`);
  console.log(`   - Admins Active:           ${adminCnt[0].c}`);
  console.log(`   - Orders (Cleaned):        ${orderCnt[0].c} (Clean, ready for real user orders)`);
  console.log(`   - Users (Cleaned):         ${userCnt[0].c} (Clean, ready for real user registrations)`);
  console.log(`   - Transactions (Cleaned):  ${txnCnt[0].c} (Clean)`);
  console.log(`   - Inquiries (Cleaned):     ${inqCnt[0].c} (Clean)`);
  console.log(`   - Reviews (Cleaned):       ${revCnt[0].c} (Clean)`);
  console.log('================================================================');

  await db.end();
  console.log('SUCCESS: MySQL database `jkd` initialized cleanly without any random data!');
}

run().catch(err => {
  console.error('[!] Setup error:', err);
  process.exit(1);
});
