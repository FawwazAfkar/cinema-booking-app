-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Jul 03, 2026 at 06:42 AM
-- Server version: 11.4.2-MariaDB-log
-- PHP Version: 8.4.11

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `cinema_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `movies`
--

CREATE TABLE `movies` (
  `id` int(11) NOT NULL,
  `movie_name` varchar(200) NOT NULL,
  `genre` varchar(100) DEFAULT NULL,
  `duration` int(11) DEFAULT NULL,
  `release_date` date DEFAULT NULL,
  `price` decimal(10,2) DEFAULT 0.00,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `movies`
--

INSERT INTO `movies` (`id`, `movie_name`, `genre`, `duration`, `release_date`, `price`, `image`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'Interstellar', 'Sci-Fi', 169, '2014-11-07', 45000.00, NULL, '2026-07-02 04:08:25', NULL, NULL),
(2, 'Inception', 'Action', 148, '2010-07-16', 40000.00, NULL, '2026-07-02 04:08:25', NULL, NULL),
(3, 'Batman', 'action', 150, '2026-07-03', 45000.00, NULL, '2026-07-03 03:06:08', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `movie_id` int(11) NOT NULL,
  `watch_at` datetime DEFAULT NULL,
  `seat` varchar(50) DEFAULT NULL,
  `ticket` int(11) DEFAULT 1,
  `price` decimal(10,2) DEFAULT 0.00,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `movie_id`, `watch_at`, `seat`, `ticket`, `price`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 1, 1, '2026-07-10 19:00:00', 'A1', 2, 45000.00, '2026-07-03 04:28:28', NULL, '2026-07-03 04:28:28'),
(2, 6, 3, '2026-07-03 11:29:00', 'a1', 1, 45000.00, '2026-07-03 04:29:33', NULL, '2026-07-03 05:45:49'),
(3, 1, 1, '2026-07-10 19:00:00', 'A1', 2, 45000.00, '2026-07-03 04:31:37', NULL, '2026-07-03 04:31:37'),
(4, 6, 2, '2026-07-04 11:33:00', 'a2', 1, 40000.00, '2026-07-03 04:33:27', NULL, '2026-07-03 05:45:48'),
(5, 1, 1, '2026-07-10 19:00:00', 'A1', 1, 38500.00, '2026-07-03 05:36:42', NULL, '2026-07-03 05:36:42'),
(6, 1, 1, '2026-07-10 19:00:00', 'A1', 1, 49500.00, '2026-07-03 05:41:00', NULL, '2026-07-03 05:41:00'),
(7, 6, 3, '2026-07-02 12:45:00', 'a1', 1, 49500.00, '2026-07-03 05:46:04', NULL, '2026-07-03 05:46:08'),
(8, 4, 3, '2026-07-02 12:48:00', 'a1', 1, 49500.00, '2026-07-03 05:48:20', NULL, NULL),
(9, 4, 3, '2026-07-03 13:34:00', 'a1, a2', 2, 49500.00, '2026-07-03 06:34:25', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `password`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'ahmad', 'ahmad@gmail.com', '12345', '2026-07-02 04:08:25', NULL, NULL),
(2, 'adi', 'adi@gmail.com', 'adi123', '2026-07-02 04:08:25', NULL, NULL),
(4, 'rani', 'rani@gmail.com', 'rani123', '2026-07-03 02:50:58', NULL, NULL),
(5, 'hari', 'hari@gmail.com', 'hari123', '2026-07-03 03:04:53', NULL, NULL),
(6, 'budi', 'budi@gmail.com', 'budi123', '2026-07-03 04:02:19', NULL, NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `movies`
--
ALTER TABLE `movies`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_order_user` (`user_id`),
  ADD KEY `fk_order_movie` (`movie_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `movies`
--
ALTER TABLE `movies`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `fk_order_movie` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`id`),
  ADD CONSTRAINT `fk_order_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
