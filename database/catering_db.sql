CREATE DATABASE IF NOT EXISTS db_catering_kel5;
USE db_catering_kel5;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  address TEXT,
  role ENUM('ADMIN', 'CUSTOMER') DEFAULT 'CUSTOMER',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE menus (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  category ENUM('Harian', 'Prasmanan', 'Nasi Box') NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  min_order INT NOT NULL DEFAULT 1,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  delivery_date DATE NOT NULL,
  delivery_address TEXT NOT NULL,
  total_amount DECIMAL(12, 2) NOT NULL,
  status ENUM('Menunggu Konfirmasi', 'Diproses', 'Dikirim', 'Selesai', 'Dibatalkan') DEFAULT 'Menunggu Konfirmasi',
  payment_proof VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  menu_id INT NOT NULL,
  quantity INT NOT NULL,
  price_at_order DECIMAL(10, 2) NOT NULL,
  notes TEXT,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (menu_id) REFERENCES menus(id) ON DELETE RESTRICT
);

INSERT INTO menus (name, description, category, price, min_order, image_url) VALUES
('Paket Harian Sehat A', 'Nasi merah/putih, Ayam panggang madu, Tumis buncis wortel, Sup jagung, Buah potong.', 'Harian', 25000, 5, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600'),
('Nasi Box Rendang Komplit', 'Nasi putih pulen, Rendang daging sapi, Sambal ijo, Daun singkong rebus, Kerupuk udang.', 'Nasi Box', 35000, 10, 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600'),
('Paket Prasmanan Hajatan', 'Nasi putih, Gurame asam manis, Sate ayam, Capcay seafood, Es buah segar, Air mineral.', 'Prasmanan', 65000, 50, 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600');