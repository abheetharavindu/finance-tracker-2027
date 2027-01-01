CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    monthly_salary DECIMAL(12,2) DEFAULT 138000.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE liabilities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    type ENUM('pawn', 'card', 'loan') NOT NULL,
    provider VARCHAR(100) NOT NULL,
    item_name VARCHAR(150) NOT NULL,
    ticket_no VARCHAR(60),
    principal_amount DECIMAL(12,2) NOT NULL,
    credit_limit DECIMAL(12,2) DEFAULT NULL,
    monthly_interest_rate DECIMAL(5,2) DEFAULT 0.00,
    start_date DATE NOT NULL,
    expire_date DATE NULL,
    status ENUM('active', 'settled') DEFAULT 'active',
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    tx_date DATE NOT NULL,
    tx_type ENUM('income', 'expense', 'debt_pay') NOT NULL,
    category VARCHAR(60) NOT NULL,
    payment_method ENUM('cash', 'card', 'bank') DEFAULT 'cash',
    amount DECIMAL(12,2) NOT NULL,
    liability_id INT NULL,
    note VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES users(id)
);
