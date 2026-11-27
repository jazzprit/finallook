-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Nov 27, 2026 at 04:27 AM
-- Server version: 8.0.31
-- PHP Version: 8.2.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `finallook`
--

-- --------------------------------------------------------

--
-- Table structure for table `appointments`
--

DROP TABLE IF EXISTS `appointments`;
CREATE TABLE IF NOT EXISTS `appointments` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `appointment_number` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customer_id` bigint UNSIGNED NOT NULL,
  `master_id` bigint UNSIGNED NOT NULL,
  `appointment_date` date NOT NULL,
  `start_time` time NOT NULL,
  `end_time` time NOT NULL,
  `duration_minutes` int NOT NULL,
  `subtotal` decimal(10,2) NOT NULL,
  `discount_amount` decimal(10,2) NOT NULL DEFAULT '0.00',
  `tax_amount` decimal(10,2) NOT NULL DEFAULT '0.00',
  `total_amount` decimal(10,2) NOT NULL,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Pending',
  `customer_notes` text COLLATE utf8mb4_unicode_ci,
  `admin_notes` text COLLATE utf8mb4_unicode_ci,
  `cancelled_at` timestamp NULL DEFAULT NULL,
  `cancelled_by` bigint UNSIGNED DEFAULT NULL,
  `cancellation_reason` text COLLATE utf8mb4_unicode_ci,
  `completed_at` timestamp NULL DEFAULT NULL,
  `created_by` bigint UNSIGNED DEFAULT NULL,
  `updated_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `appointments_appointment_number_unique` (`appointment_number`),
  KEY `appointments_customer_id_foreign` (`customer_id`),
  KEY `appointments_master_id_foreign` (`master_id`)
) ENGINE=InnoDB AUTO_INCREMENT=328 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `appointments`
--

INSERT INTO `appointments` (`id`, `appointment_number`, `customer_id`, `master_id`, `appointment_date`, `start_time`, `end_time`, `duration_minutes`, `subtotal`, `discount_amount`, `tax_amount`, `total_amount`, `status`, `customer_notes`, `admin_notes`, `cancelled_at`, `cancelled_by`, `cancellation_reason`, `completed_at`, `created_by`, `updated_by`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'BAR-20260626-0001', 19, 4, '2026-06-26', '09:00:00', '09:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:23', '2026-08-25 11:49:23', NULL),
(2, 'BAR-20260626-0002', 23, 5, '2026-06-26', '09:00:00', '09:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'No Show', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, 1, '2026-08-25 11:49:23', '2026-08-25 12:02:45', NULL),
(3, 'BAR-20260626-0003', 17, 6, '2026-06-26', '16:00:00', '16:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:23', '2026-08-25 11:49:23', NULL),
(4, 'BAR-20260627-0004', 18, 5, '2026-06-27', '16:00:00', '16:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:24', '2026-08-25 11:49:24', NULL),
(5, 'BAR-20260627-0005', 11, 4, '2026-06-27', '10:00:00', '10:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:24', '2026-08-25 11:49:24', NULL),
(6, 'BAR-20260627-0006', 21, 4, '2026-06-27', '09:00:00', '09:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:24', '2026-08-25 11:49:24', NULL),
(7, 'BAR-20260627-0007', 11, 6, '2026-06-27', '17:00:00', '17:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:24', '2026-08-25 11:49:24', NULL),
(8, 'BAR-20260628-0008', 22, 6, '2026-06-28', '14:00:00', '14:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:24', '2026-08-25 11:49:24', NULL),
(9, 'BAR-20260628-0009', 15, 5, '2026-06-28', '11:00:00', '11:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:24', '2026-08-25 11:49:24', NULL),
(10, 'BAR-20260628-0010', 16, 6, '2026-06-28', '17:00:00', '17:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:24', '2026-08-25 11:49:24', NULL),
(11, 'BAR-20260628-0011', 14, 5, '2026-08-26', '09:00:00', '09:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, 1, '2026-08-25 11:49:24', '2026-09-01 09:46:22', NULL),
(12, 'BAR-20260628-0012', 21, 4, '2026-06-28', '09:00:00', '09:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:25', '2026-08-25 11:49:25', NULL),
(13, 'BAR-20260629-0013', 14, 6, '2026-06-29', '17:00:00', '17:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:25', '2026-08-25 11:49:25', NULL),
(14, 'BAR-20260629-0014', 16, 6, '2026-06-29', '09:00:00', '09:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:25', '2026-08-25 11:49:25', NULL),
(15, 'BAR-20260629-0015', 12, 5, '2026-06-29', '14:00:00', '14:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:25', '2026-08-25 11:49:25', NULL),
(16, 'BAR-20260629-0016', 14, 6, '2026-06-29', '16:00:00', '16:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:25', '2026-08-25 11:49:25', NULL),
(17, 'BAR-20260629-0017', 19, 5, '2026-06-29', '10:00:00', '10:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:25', '2026-08-25 11:49:25', NULL),
(18, 'BAR-20260630-0018', 22, 6, '2026-06-30', '13:00:00', '13:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:25', '2026-08-25 11:49:25', NULL),
(19, 'BAR-20260630-0019', 16, 6, '2026-06-30', '17:00:00', '17:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:25', '2026-08-25 11:49:25', NULL),
(20, 'BAR-20260630-0020', 16, 5, '2026-06-30', '10:00:00', '10:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:26', '2026-08-25 11:49:26', NULL),
(21, 'BAR-20260630-0021', 15, 4, '2026-06-30', '14:00:00', '14:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:26', '2026-08-25 11:49:26', NULL),
(22, 'BAR-20260701-0022', 20, 6, '2026-07-01', '14:00:00', '14:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:26', '2026-08-25 11:49:26', NULL),
(23, 'BAR-20260701-0023', 10, 4, '2026-07-01', '10:00:00', '10:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:26', '2026-08-25 11:49:26', NULL),
(24, 'BAR-20260701-0024', 24, 5, '2026-07-01', '09:00:00', '09:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:26', '2026-08-25 11:49:26', NULL),
(25, 'BAR-20260701-0025', 20, 6, '2026-07-01', '11:00:00', '11:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:26', '2026-08-25 11:49:26', NULL),
(26, 'BAR-20260701-0026', 24, 5, '2026-07-01', '13:00:00', '13:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:26', '2026-08-25 11:49:26', NULL),
(27, 'BAR-20260701-0027', 23, 4, '2026-07-01', '17:00:00', '17:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:26', '2026-08-25 11:49:26', NULL),
(28, 'BAR-20260702-0028', 20, 6, '2026-07-02', '10:00:00', '10:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:27', '2026-08-25 11:49:27', NULL),
(29, 'BAR-20260702-0029', 20, 4, '2026-07-02', '11:00:00', '11:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:27', '2026-08-25 11:49:27', NULL),
(30, 'BAR-20260702-0030', 12, 5, '2026-07-02', '09:00:00', '09:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:27', '2026-08-25 11:49:27', NULL),
(31, 'BAR-20260702-0031', 11, 5, '2026-07-02', '13:00:00', '13:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:27', '2026-08-25 11:49:27', NULL),
(32, 'BAR-20260703-0032', 21, 6, '2026-07-03', '14:00:00', '14:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:27', '2026-08-25 11:49:27', NULL),
(33, 'BAR-20260703-0033', 10, 5, '2026-07-03', '10:00:00', '10:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:27', '2026-08-25 11:49:27', NULL),
(34, 'BAR-20260703-0034', 11, 6, '2026-07-03', '16:00:00', '16:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:27', '2026-08-25 11:49:27', NULL),
(35, 'BAR-20260703-0035', 17, 5, '2026-07-03', '13:00:00', '13:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:28', '2026-08-25 11:49:28', NULL),
(36, 'BAR-20260703-0036', 15, 4, '2026-07-03', '11:00:00', '11:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:28', '2026-08-25 11:49:28', NULL),
(37, 'BAR-20260703-0037', 11, 5, '2026-07-03', '17:00:00', '17:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:28', '2026-08-25 11:49:28', NULL),
(38, 'BAR-20260704-0038', 17, 4, '2026-07-04', '13:00:00', '13:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:28', '2026-08-25 11:49:28', NULL),
(39, 'BAR-20260704-0039', 19, 4, '2026-07-04', '17:00:00', '17:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:28', '2026-08-25 11:49:28', NULL),
(40, 'BAR-20260704-0040', 14, 6, '2026-07-04', '15:00:00', '15:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:28', '2026-08-25 11:49:28', NULL),
(41, 'BAR-20260704-0041', 24, 6, '2026-07-04', '09:00:00', '09:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:28', '2026-08-25 11:49:28', NULL),
(42, 'BAR-20260704-0042', 10, 5, '2026-07-04', '14:00:00', '14:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:29', '2026-08-25 11:49:29', NULL),
(43, 'BAR-20260705-0043', 10, 5, '2026-07-05', '09:00:00', '09:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:29', '2026-08-25 11:49:29', NULL),
(44, 'BAR-20260705-0044', 10, 5, '2026-07-05', '15:00:00', '15:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:29', '2026-08-25 11:49:29', NULL),
(45, 'BAR-20260705-0045', 14, 4, '2026-07-05', '14:00:00', '14:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:29', '2026-08-25 11:49:29', NULL),
(46, 'BAR-20260705-0046', 12, 4, '2026-07-05', '17:00:00', '17:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:29', '2026-08-25 11:49:29', NULL),
(47, 'BAR-20260705-0047', 11, 6, '2026-07-05', '11:00:00', '11:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:29', '2026-08-25 11:49:29', NULL),
(48, 'BAR-20260705-0048', 20, 6, '2026-07-05', '16:00:00', '16:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:29', '2026-08-25 11:49:29', NULL),
(49, 'BAR-20260706-0049', 12, 4, '2026-07-06', '13:00:00', '13:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:29', '2026-08-25 11:49:29', NULL),
(50, 'BAR-20260706-0050', 15, 4, '2026-07-06', '17:00:00', '17:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:30', '2026-08-25 11:49:30', NULL),
(51, 'BAR-20260706-0051', 15, 5, '2026-07-06', '09:00:00', '09:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:30', '2026-08-25 11:49:30', NULL),
(52, 'BAR-20260706-0052', 18, 6, '2026-07-06', '14:00:00', '14:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:30', '2026-08-25 11:49:30', NULL),
(53, 'BAR-20260706-0053', 19, 4, '2026-07-06', '16:00:00', '16:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:30', '2026-08-25 11:49:30', NULL),
(54, 'BAR-20260706-0054', 22, 5, '2026-07-06', '11:00:00', '11:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:30', '2026-08-25 11:49:30', NULL),
(55, 'BAR-20260707-0055', 15, 5, '2026-07-07', '10:00:00', '10:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:30', '2026-08-25 11:49:30', NULL),
(56, 'BAR-20260707-0056', 16, 4, '2026-07-07', '14:00:00', '14:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:30', '2026-08-25 11:49:30', NULL),
(57, 'BAR-20260707-0057', 24, 4, '2026-07-07', '16:00:00', '16:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:30', '2026-08-25 11:49:30', NULL),
(58, 'BAR-20260708-0058', 17, 6, '2026-07-08', '16:00:00', '16:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:31', '2026-08-25 11:49:31', NULL),
(59, 'BAR-20260708-0059', 24, 4, '2026-07-08', '10:00:00', '10:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:31', '2026-08-25 11:49:31', NULL),
(60, 'BAR-20260708-0060', 20, 5, '2026-07-08', '17:00:00', '17:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:31', '2026-08-25 11:49:31', NULL),
(61, 'BAR-20260708-0061', 19, 6, '2026-07-08', '13:00:00', '13:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:31', '2026-08-25 11:49:31', NULL),
(62, 'BAR-20260708-0062', 14, 5, '2026-07-08', '09:00:00', '09:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:31', '2026-08-25 11:49:31', NULL),
(63, 'BAR-20260708-0063', 17, 6, '2026-07-08', '15:00:00', '15:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:31', '2026-08-25 11:49:31', NULL),
(64, 'BAR-20260709-0064', 22, 4, '2026-07-09', '16:00:00', '16:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:31', '2026-08-25 11:49:31', NULL),
(65, 'BAR-20260709-0065', 12, 4, '2026-07-09', '10:00:00', '10:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:31', '2026-08-25 11:49:31', NULL),
(66, 'BAR-20260709-0066', 20, 4, '2026-07-09', '09:00:00', '09:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:32', '2026-08-25 11:49:32', NULL),
(67, 'BAR-20260709-0067', 15, 6, '2026-07-09', '11:00:00', '11:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:32', '2026-08-25 11:49:32', NULL),
(68, 'BAR-20260710-0068', 17, 4, '2026-07-10', '17:00:00', '17:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:32', '2026-08-25 11:49:32', NULL),
(69, 'BAR-20260710-0069', 13, 4, '2026-07-10', '13:00:00', '13:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:32', '2026-08-25 11:49:32', NULL),
(70, 'BAR-20260710-0070', 14, 6, '2026-07-10', '14:00:00', '14:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:32', '2026-08-25 11:49:32', NULL),
(71, 'BAR-20260710-0071', 14, 5, '2026-07-10', '10:00:00', '10:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:32', '2026-08-25 11:49:32', NULL),
(72, 'BAR-20260710-0072', 17, 4, '2026-07-10', '15:00:00', '15:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:32', '2026-08-25 11:49:32', NULL),
(73, 'BAR-20260711-0073', 20, 4, '2026-07-11', '10:00:00', '10:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:33', '2026-08-25 11:49:33', NULL),
(74, 'BAR-20260711-0074', 14, 5, '2026-07-11', '11:00:00', '11:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:33', '2026-08-25 11:49:33', NULL),
(75, 'BAR-20260711-0075', 11, 6, '2026-07-11', '14:00:00', '14:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:33', '2026-08-25 11:49:33', NULL),
(76, 'BAR-20260711-0076', 15, 5, '2026-07-11', '17:00:00', '17:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:33', '2026-08-25 11:49:33', NULL),
(77, 'BAR-20260712-0077', 23, 5, '2026-07-12', '17:00:00', '17:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:33', '2026-08-25 11:49:33', NULL),
(78, 'BAR-20260712-0078', 10, 6, '2026-07-12', '15:00:00', '15:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:33', '2026-08-25 11:49:33', NULL),
(79, 'BAR-20260712-0079', 20, 6, '2026-07-12', '10:00:00', '10:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:33', '2026-08-25 11:49:33', NULL),
(80, 'BAR-20260712-0080', 24, 4, '2026-07-12', '09:00:00', '09:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:33', '2026-08-25 11:49:33', NULL),
(81, 'BAR-20260712-0081', 11, 5, '2026-07-12', '16:00:00', '16:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:34', '2026-08-25 11:49:34', NULL),
(82, 'BAR-20260712-0082', 22, 6, '2026-07-12', '14:00:00', '14:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:34', '2026-08-25 11:49:34', NULL),
(83, 'BAR-20260713-0083', 21, 5, '2026-07-13', '13:00:00', '13:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:34', '2026-08-25 11:49:34', NULL),
(84, 'BAR-20260713-0084', 16, 6, '2026-07-13', '14:00:00', '14:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:34', '2026-08-25 11:49:34', NULL),
(85, 'BAR-20260713-0085', 23, 5, '2026-07-13', '15:00:00', '15:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:34', '2026-08-25 11:49:34', NULL),
(86, 'BAR-20260713-0086', 11, 6, '2026-07-13', '09:00:00', '09:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:34', '2026-08-25 11:49:34', NULL),
(87, 'BAR-20260714-0087', 15, 6, '2026-07-14', '17:00:00', '17:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:34', '2026-08-25 11:49:34', NULL),
(88, 'BAR-20260714-0088', 13, 6, '2026-07-14', '16:00:00', '16:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:35', '2026-08-25 11:49:35', NULL),
(89, 'BAR-20260714-0089', 16, 5, '2026-07-14', '09:00:00', '09:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:35', '2026-08-25 11:49:35', NULL),
(90, 'BAR-20260714-0090', 18, 5, '2026-07-14', '13:00:00', '13:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:35', '2026-08-25 11:49:35', NULL),
(91, 'BAR-20260714-0091', 24, 6, '2026-07-14', '14:00:00', '14:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:35', '2026-08-25 11:49:35', NULL),
(92, 'BAR-20260715-0092', 13, 4, '2026-07-15', '09:00:00', '09:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:35', '2026-08-25 11:49:35', NULL),
(93, 'BAR-20260715-0093', 13, 6, '2026-07-15', '14:00:00', '14:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:35', '2026-08-25 11:49:35', NULL),
(94, 'BAR-20260715-0094', 22, 4, '2026-07-15', '13:00:00', '13:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:35', '2026-08-25 11:49:35', NULL),
(95, 'BAR-20260716-0095', 21, 4, '2026-07-16', '11:00:00', '11:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:35', '2026-08-25 11:49:35', NULL),
(96, 'BAR-20260716-0096', 17, 4, '2026-07-16', '15:00:00', '15:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:36', '2026-08-25 11:49:36', NULL),
(97, 'BAR-20260716-0097', 21, 6, '2026-07-16', '14:00:00', '14:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:36', '2026-08-25 11:49:36', NULL),
(98, 'BAR-20260716-0098', 15, 5, '2026-07-16', '16:00:00', '16:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:36', '2026-08-25 11:49:36', NULL),
(99, 'BAR-20260716-0099', 20, 4, '2026-07-16', '17:00:00', '17:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:36', '2026-08-25 11:49:36', NULL),
(100, 'BAR-20260716-0100', 10, 5, '2026-07-16', '13:00:00', '13:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:36', '2026-08-25 11:49:36', NULL),
(101, 'BAR-20260717-0101', 22, 4, '2026-07-17', '13:00:00', '13:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:36', '2026-08-25 11:49:36', NULL),
(102, 'BAR-20260717-0102', 16, 4, '2026-07-17', '15:00:00', '15:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:36', '2026-08-25 11:49:36', NULL),
(103, 'BAR-20260717-0103', 18, 5, '2026-07-17', '11:00:00', '11:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:36', '2026-08-25 11:49:36', NULL),
(104, 'BAR-20260717-0104', 17, 6, '2026-07-17', '10:00:00', '10:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:37', '2026-08-25 11:49:37', NULL),
(105, 'BAR-20260718-0105', 17, 6, '2026-07-18', '11:00:00', '11:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:37', '2026-08-25 11:49:37', NULL),
(106, 'BAR-20260718-0106', 10, 5, '2026-07-18', '09:00:00', '09:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:37', '2026-08-25 11:49:37', NULL),
(107, 'BAR-20260718-0107', 20, 5, '2026-07-18', '13:00:00', '13:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:37', '2026-08-25 11:49:37', NULL),
(108, 'BAR-20260718-0108', 21, 4, '2026-07-18', '16:00:00', '16:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:37', '2026-08-25 11:49:37', NULL),
(109, 'BAR-20260718-0109', 19, 6, '2026-07-18', '17:00:00', '17:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:37', '2026-08-25 11:49:37', NULL),
(110, 'BAR-20260719-0110', 12, 4, '2026-07-19', '10:00:00', '10:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:37', '2026-08-25 11:49:37', NULL),
(111, 'BAR-20260719-0111', 13, 4, '2026-07-19', '16:00:00', '16:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:37', '2026-08-25 11:49:37', NULL),
(112, 'BAR-20260719-0112', 15, 5, '2026-07-19', '14:00:00', '14:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:38', '2026-08-25 11:49:38', NULL),
(113, 'BAR-20260720-0113', 13, 5, '2026-07-20', '14:00:00', '14:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:38', '2026-08-25 11:49:38', NULL),
(114, 'BAR-20260720-0114', 13, 6, '2026-07-20', '11:00:00', '11:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:38', '2026-08-25 11:49:38', NULL),
(115, 'BAR-20260720-0115', 14, 5, '2026-07-20', '10:00:00', '10:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:38', '2026-08-25 11:49:38', NULL),
(116, 'BAR-20260720-0116', 22, 5, '2026-07-20', '15:00:00', '15:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:38', '2026-08-25 11:49:38', NULL),
(117, 'BAR-20260720-0117', 20, 5, '2026-07-20', '17:00:00', '17:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:38', '2026-08-25 11:49:38', NULL),
(118, 'BAR-20260721-0118', 22, 4, '2026-07-21', '10:00:00', '10:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:38', '2026-08-25 11:49:38', NULL),
(119, 'BAR-20260721-0119', 10, 6, '2026-07-21', '13:00:00', '13:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:39', '2026-08-25 11:49:39', NULL),
(120, 'BAR-20260721-0120', 14, 6, '2026-07-21', '16:00:00', '16:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:39', '2026-08-25 11:49:39', NULL),
(121, 'BAR-20260721-0121', 22, 6, '2026-07-21', '09:00:00', '09:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:39', '2026-08-25 11:49:39', NULL),
(122, 'BAR-20260721-0122', 17, 5, '2026-07-21', '14:00:00', '14:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:39', '2026-08-25 11:49:39', NULL),
(123, 'BAR-20260722-0123', 20, 4, '2026-07-22', '10:00:00', '10:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:39', '2026-08-25 11:49:39', NULL),
(124, 'BAR-20260722-0124', 21, 5, '2026-07-22', '16:00:00', '16:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:39', '2026-08-25 11:49:39', NULL),
(125, 'BAR-20260722-0125', 22, 5, '2026-07-22', '17:00:00', '17:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:39', '2026-08-25 11:49:39', NULL),
(126, 'BAR-20260722-0126', 10, 5, '2026-07-22', '09:00:00', '09:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:40', '2026-08-25 11:49:40', NULL),
(127, 'BAR-20260722-0127', 21, 6, '2026-07-22', '13:00:00', '13:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:40', '2026-08-25 11:49:40', NULL),
(128, 'BAR-20260722-0128', 14, 5, '2026-07-22', '15:00:00', '15:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:40', '2026-08-25 11:49:40', NULL),
(129, 'BAR-20260723-0129', 21, 6, '2026-07-23', '15:00:00', '15:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:40', '2026-08-25 11:49:40', NULL),
(130, 'BAR-20260723-0130', 11, 5, '2026-07-23', '16:00:00', '16:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:40', '2026-08-25 11:49:40', NULL),
(131, 'BAR-20260723-0131', 10, 6, '2026-07-23', '17:00:00', '17:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:40', '2026-08-25 11:49:40', NULL),
(132, 'BAR-20260723-0132', 15, 5, '2026-07-23', '14:00:00', '14:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:40', '2026-08-25 11:49:40', NULL),
(133, 'BAR-20260723-0133', 21, 4, '2026-07-23', '09:00:00', '09:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:41', '2026-08-25 11:49:41', NULL),
(134, 'BAR-20260723-0134', 19, 6, '2026-07-23', '10:00:00', '10:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:41', '2026-08-25 11:49:41', NULL),
(135, 'BAR-20260724-0135', 18, 5, '2026-07-24', '14:00:00', '14:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:41', '2026-08-25 11:49:41', NULL),
(136, 'BAR-20260724-0136', 15, 5, '2026-07-24', '16:00:00', '16:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:41', '2026-08-25 11:49:41', NULL),
(137, 'BAR-20260724-0137', 15, 6, '2026-07-24', '09:00:00', '09:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:41', '2026-08-25 11:49:41', NULL),
(138, 'BAR-20260724-0138', 22, 6, '2026-07-24', '11:00:00', '11:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:41', '2026-08-25 11:49:41', NULL),
(139, 'BAR-20260724-0139', 24, 5, '2026-07-24', '15:00:00', '15:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:41', '2026-08-25 11:49:41', NULL),
(140, 'BAR-20260725-0140', 11, 5, '2026-07-25', '11:00:00', '11:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:42', '2026-08-25 11:49:42', NULL),
(141, 'BAR-20260725-0141', 10, 4, '2026-07-25', '09:00:00', '09:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:42', '2026-08-25 11:49:42', NULL),
(142, 'BAR-20260725-0142', 24, 5, '2026-07-25', '10:00:00', '10:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:42', '2026-08-25 11:49:42', NULL),
(143, 'BAR-20260725-0143', 23, 5, '2026-07-25', '15:00:00', '15:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:42', '2026-08-25 11:49:42', NULL),
(144, 'BAR-20260725-0144', 21, 5, '2026-07-25', '16:00:00', '16:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:42', '2026-08-25 11:49:42', NULL),
(145, 'BAR-20260726-0145', 10, 4, '2026-07-26', '17:00:00', '17:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:42', '2026-08-25 11:49:42', NULL),
(146, 'BAR-20260726-0146', 23, 4, '2026-07-26', '14:00:00', '14:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:42', '2026-08-25 11:49:42', NULL),
(147, 'BAR-20260726-0147', 14, 6, '2026-07-26', '10:00:00', '10:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:43', '2026-08-25 11:49:43', NULL),
(148, 'BAR-20260726-0148', 20, 6, '2026-07-26', '09:00:00', '09:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:43', '2026-08-25 11:49:43', NULL),
(149, 'BAR-20260726-0149', 17, 5, '2026-07-26', '16:00:00', '16:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:43', '2026-08-25 11:49:43', NULL),
(150, 'BAR-20260727-0150', 24, 6, '2026-07-27', '11:00:00', '11:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:43', '2026-08-25 11:49:43', NULL),
(151, 'BAR-20260727-0151', 17, 4, '2026-07-27', '13:00:00', '13:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:43', '2026-08-25 11:49:43', NULL),
(152, 'BAR-20260727-0152', 19, 6, '2026-07-27', '10:00:00', '10:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:43', '2026-08-25 11:49:43', NULL),
(153, 'BAR-20260727-0153', 24, 6, '2026-07-27', '09:00:00', '09:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:43', '2026-08-25 11:49:43', NULL),
(154, 'BAR-20260727-0154', 18, 4, '2026-07-27', '14:00:00', '14:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:44', '2026-08-25 11:49:44', NULL),
(155, 'BAR-20260728-0155', 17, 4, '2026-07-28', '17:00:00', '17:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:44', '2026-08-25 11:49:44', NULL),
(156, 'BAR-20260728-0156', 20, 6, '2026-07-28', '09:00:00', '09:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:44', '2026-08-25 11:49:44', NULL),
(157, 'BAR-20260728-0157', 21, 5, '2026-07-28', '13:00:00', '13:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:44', '2026-08-25 11:49:44', NULL),
(158, 'BAR-20260728-0158', 19, 6, '2026-07-28', '15:00:00', '15:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:44', '2026-08-25 11:49:44', NULL),
(159, 'BAR-20260728-0159', 19, 5, '2026-07-28', '14:00:00', '14:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:44', '2026-08-25 11:49:44', NULL),
(160, 'BAR-20260728-0160', 20, 6, '2026-07-28', '10:00:00', '10:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:44', '2026-08-25 11:49:44', NULL),
(161, 'BAR-20260729-0161', 22, 5, '2026-07-29', '10:00:00', '10:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:45', '2026-08-25 11:49:45', NULL),
(162, 'BAR-20260729-0162', 22, 6, '2026-07-29', '11:00:00', '11:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:45', '2026-08-25 11:49:45', NULL),
(163, 'BAR-20260729-0163', 13, 4, '2026-07-29', '17:00:00', '17:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:45', '2026-08-25 11:49:45', NULL),
(164, 'BAR-20260729-0164', 20, 5, '2026-07-29', '13:00:00', '13:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:45', '2026-08-25 11:49:45', NULL),
(165, 'BAR-20260729-0165', 20, 6, '2026-07-29', '16:00:00', '16:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:45', '2026-08-25 11:49:45', NULL),
(166, 'BAR-20260730-0166', 14, 4, '2026-07-30', '14:00:00', '14:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:45', '2026-08-25 11:49:45', NULL),
(167, 'BAR-20260730-0167', 22, 6, '2026-07-30', '10:00:00', '10:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:45', '2026-08-25 11:49:45', NULL),
(168, 'BAR-20260730-0168', 15, 5, '2026-07-30', '17:00:00', '17:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:46', '2026-08-25 11:49:46', NULL),
(169, 'BAR-20260730-0169', 13, 5, '2026-07-30', '16:00:00', '16:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:46', '2026-08-25 11:49:46', NULL),
(170, 'BAR-20260730-0170', 21, 4, '2026-07-30', '13:00:00', '13:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:46', '2026-08-25 11:49:46', NULL),
(171, 'BAR-20260730-0171', 22, 4, '2026-07-30', '15:00:00', '15:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:46', '2026-08-25 11:49:46', NULL),
(172, 'BAR-20260731-0172', 15, 6, '2026-07-31', '17:00:00', '17:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:46', '2026-08-25 11:49:46', NULL),
(173, 'BAR-20260731-0173', 13, 5, '2026-07-31', '16:00:00', '16:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:46', '2026-08-25 11:49:46', NULL),
(174, 'BAR-20260731-0174', 24, 6, '2026-07-31', '15:00:00', '15:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:46', '2026-08-25 11:49:46', NULL),
(175, 'BAR-20260731-0175', 18, 5, '2026-07-31', '10:00:00', '10:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:47', '2026-08-25 11:49:47', NULL),
(176, 'BAR-20260731-0176', 13, 5, '2026-07-31', '11:00:00', '11:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:47', '2026-08-25 11:49:47', NULL),
(177, 'BAR-20260731-0177', 24, 4, '2026-07-31', '13:00:00', '13:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:47', '2026-08-25 11:49:47', NULL),
(178, 'BAR-20260801-0178', 18, 6, '2026-08-01', '14:00:00', '14:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:47', '2026-08-25 11:49:47', NULL),
(179, 'BAR-20260801-0179', 24, 4, '2026-08-01', '16:00:00', '16:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:47', '2026-08-25 11:49:47', NULL),
(180, 'BAR-20260801-0180', 10, 6, '2026-08-01', '17:00:00', '17:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:47', '2026-08-25 11:49:47', NULL),
(181, 'BAR-20260801-0181', 14, 4, '2026-08-01', '10:00:00', '10:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:47', '2026-08-25 11:49:47', NULL),
(182, 'BAR-20260801-0182', 14, 6, '2026-08-01', '13:00:00', '13:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:48', '2026-08-25 11:49:48', NULL),
(183, 'BAR-20260801-0183', 22, 5, '2026-08-01', '11:00:00', '11:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:48', '2026-08-25 11:49:48', NULL),
(184, 'BAR-20260802-0184', 22, 4, '2026-08-02', '10:00:00', '10:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:48', '2026-08-25 11:49:48', NULL),
(185, 'BAR-20260802-0185', 22, 4, '2026-08-02', '14:00:00', '14:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:48', '2026-08-25 11:49:48', NULL),
(186, 'BAR-20260802-0186', 22, 6, '2026-08-02', '13:00:00', '13:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:48', '2026-08-25 11:49:48', NULL),
(187, 'BAR-20260802-0187', 10, 6, '2026-08-02', '15:00:00', '15:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:48', '2026-08-25 11:49:48', NULL),
(188, 'BAR-20260802-0188', 11, 6, '2026-08-02', '11:00:00', '11:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:48', '2026-08-25 11:49:48', NULL),
(189, 'BAR-20260803-0189', 15, 5, '2026-08-03', '14:00:00', '14:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:48', '2026-08-25 11:49:48', NULL),
(190, 'BAR-20260803-0190', 14, 4, '2026-08-03', '11:00:00', '11:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:49', '2026-08-25 11:49:49', NULL),
(191, 'BAR-20260803-0191', 24, 6, '2026-08-03', '15:00:00', '15:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:49', '2026-08-25 11:49:49', NULL),
(192, 'BAR-20260803-0192', 18, 4, '2026-08-03', '09:00:00', '09:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, 1, '2026-08-25 11:49:49', '2026-08-25 11:52:19', NULL),
(193, 'BAR-20260803-0193', 16, 4, '2026-08-03', '13:00:00', '13:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:49', '2026-08-25 11:49:49', NULL),
(194, 'BAR-20260803-0194', 12, 6, '2026-08-03', '09:00:00', '09:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:49', '2026-08-25 11:49:49', NULL),
(195, 'BAR-20260804-0195', 10, 5, '2026-08-04', '15:00:00', '15:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:49', '2026-08-25 11:49:49', NULL),
(196, 'BAR-20260804-0196', 15, 5, '2026-08-04', '09:00:00', '09:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:49', '2026-08-25 11:49:49', NULL),
(197, 'BAR-20260804-0197', 22, 4, '2026-08-04', '16:00:00', '16:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:49', '2026-08-25 11:49:49', NULL),
(198, 'BAR-20260804-0198', 18, 4, '2026-08-04', '14:00:00', '14:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:50', '2026-08-25 11:49:50', NULL),
(199, 'BAR-20260805-0199', 10, 4, '2026-08-05', '09:00:00', '09:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:50', '2026-08-25 11:49:50', NULL),
(200, 'BAR-20260805-0200', 23, 4, '2026-08-05', '11:00:00', '11:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:50', '2026-08-25 11:49:50', NULL),
(201, 'BAR-20260805-0201', 15, 6, '2026-08-05', '16:00:00', '16:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:50', '2026-08-25 11:49:50', NULL),
(202, 'BAR-20260806-0202', 17, 4, '2026-08-06', '13:00:00', '13:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:50', '2026-08-25 11:49:50', NULL),
(203, 'BAR-20260806-0203', 10, 5, '2026-08-06', '16:00:00', '16:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:50', '2026-08-25 11:49:50', NULL);
INSERT INTO `appointments` (`id`, `appointment_number`, `customer_id`, `master_id`, `appointment_date`, `start_time`, `end_time`, `duration_minutes`, `subtotal`, `discount_amount`, `tax_amount`, `total_amount`, `status`, `customer_notes`, `admin_notes`, `cancelled_at`, `cancelled_by`, `cancellation_reason`, `completed_at`, `created_by`, `updated_by`, `created_at`, `updated_at`, `deleted_at`) VALUES
(204, 'BAR-20260806-0204', 24, 6, '2026-08-06', '10:00:00', '10:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:50', '2026-08-25 11:49:50', NULL),
(205, 'BAR-20260807-0205', 12, 4, '2026-08-07', '10:00:00', '10:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:50', '2026-08-25 11:49:50', NULL),
(206, 'BAR-20260807-0206', 14, 5, '2026-08-07', '17:00:00', '17:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:51', '2026-08-25 11:49:51', NULL),
(207, 'BAR-20260807-0207', 21, 6, '2026-08-07', '16:00:00', '16:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:51', '2026-08-25 11:49:51', NULL),
(208, 'BAR-20260807-0208', 11, 5, '2026-08-07', '09:00:00', '09:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:51', '2026-08-25 11:49:51', NULL),
(209, 'BAR-20260807-0209', 21, 5, '2026-08-07', '11:00:00', '11:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:51', '2026-08-25 11:49:51', NULL),
(210, 'BAR-20260807-0210', 19, 4, '2026-08-07', '13:00:00', '13:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:51', '2026-08-25 11:49:51', NULL),
(211, 'BAR-20260808-0211', 10, 4, '2026-08-08', '14:00:00', '14:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:51', '2026-08-25 11:49:51', NULL),
(212, 'BAR-20260808-0212', 24, 5, '2026-08-08', '11:00:00', '11:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:51', '2026-08-25 11:49:51', NULL),
(213, 'BAR-20260808-0213', 17, 4, '2026-08-08', '16:00:00', '16:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:51', '2026-08-25 11:49:51', NULL),
(214, 'BAR-20260809-0214', 19, 5, '2026-08-09', '11:00:00', '11:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:52', '2026-08-25 11:49:52', NULL),
(215, 'BAR-20260809-0215', 15, 6, '2026-08-09', '09:00:00', '09:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:52', '2026-08-25 11:49:52', NULL),
(216, 'BAR-20260809-0216', 21, 6, '2026-08-09', '10:00:00', '10:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:52', '2026-08-25 11:49:52', NULL),
(217, 'BAR-20260809-0217', 19, 4, '2026-08-09', '14:00:00', '14:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:52', '2026-08-25 11:49:52', NULL),
(218, 'BAR-20260810-0218', 11, 4, '2026-08-10', '15:00:00', '15:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:52', '2026-08-25 11:49:52', NULL),
(219, 'BAR-20260810-0219', 21, 6, '2026-08-10', '09:00:00', '09:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:52', '2026-08-25 11:49:52', NULL),
(220, 'BAR-20260810-0220', 20, 6, '2026-08-10', '13:00:00', '13:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:52', '2026-08-25 11:49:52', NULL),
(221, 'BAR-20260811-0221', 15, 6, '2026-08-11', '13:00:00', '13:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:52', '2026-08-25 11:49:52', NULL),
(222, 'BAR-20260811-0222', 16, 4, '2026-08-11', '10:00:00', '10:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:53', '2026-08-25 11:49:53', NULL),
(223, 'BAR-20260811-0223', 18, 4, '2026-08-11', '16:00:00', '16:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:53', '2026-08-25 11:49:53', NULL),
(224, 'BAR-20260811-0224', 21, 4, '2026-08-11', '14:00:00', '14:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:53', '2026-08-25 11:49:53', NULL),
(225, 'BAR-20260811-0225', 10, 6, '2026-08-11', '15:00:00', '15:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:53', '2026-08-25 11:49:53', NULL),
(226, 'BAR-20260812-0226', 23, 5, '2026-08-12', '17:00:00', '17:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:53', '2026-08-25 11:49:53', NULL),
(227, 'BAR-20260812-0227', 23, 4, '2026-08-12', '10:00:00', '10:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:53', '2026-08-25 11:49:53', NULL),
(228, 'BAR-20260812-0228', 10, 6, '2026-08-12', '09:00:00', '09:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:53', '2026-08-25 11:49:53', NULL),
(229, 'BAR-20260812-0229', 23, 5, '2026-08-12', '15:00:00', '15:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:53', '2026-08-25 11:49:53', NULL),
(230, 'BAR-20260813-0230', 14, 6, '2026-08-13', '13:00:00', '13:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:54', '2026-08-25 11:49:54', NULL),
(231, 'BAR-20260813-0231', 17, 6, '2026-08-13', '17:00:00', '17:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:54', '2026-08-25 11:49:54', NULL),
(232, 'BAR-20260813-0232', 13, 4, '2026-08-13', '14:00:00', '14:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:54', '2026-08-25 11:49:54', NULL),
(233, 'BAR-20260813-0233', 17, 5, '2026-08-13', '15:00:00', '15:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:54', '2026-08-25 11:49:54', NULL),
(234, 'BAR-20260814-0234', 22, 6, '2026-08-14', '16:00:00', '16:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:54', '2026-08-25 11:49:54', NULL),
(235, 'BAR-20260814-0235', 13, 4, '2026-08-14', '17:00:00', '17:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:54', '2026-08-25 11:49:54', NULL),
(236, 'BAR-20260814-0236', 24, 6, '2026-08-14', '09:00:00', '09:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:54', '2026-08-25 11:49:54', NULL),
(237, 'BAR-20260814-0237', 16, 5, '2026-08-14', '11:00:00', '11:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:54', '2026-08-25 11:49:54', NULL),
(238, 'BAR-20260815-0238', 20, 6, '2026-08-15', '16:00:00', '16:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:55', '2026-08-25 11:49:55', NULL),
(239, 'BAR-20260815-0239', 15, 4, '2026-08-15', '10:00:00', '10:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:55', '2026-08-25 11:49:55', NULL),
(240, 'BAR-20260815-0240', 19, 6, '2026-08-15', '09:00:00', '09:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:55', '2026-08-25 11:49:55', NULL),
(241, 'BAR-20260816-0241', 18, 4, '2026-08-16', '15:00:00', '15:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:55', '2026-08-25 11:49:55', NULL),
(242, 'BAR-20260816-0242', 11, 5, '2026-08-16', '17:00:00', '17:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:55', '2026-08-25 11:49:55', NULL),
(243, 'BAR-20260816-0243', 21, 5, '2026-08-16', '11:00:00', '11:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:55', '2026-08-25 11:49:55', NULL),
(244, 'BAR-20260816-0244', 23, 6, '2026-08-16', '09:00:00', '09:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:55', '2026-08-25 11:49:55', NULL),
(245, 'BAR-20260816-0245', 12, 4, '2026-08-16', '16:00:00', '16:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:55', '2026-08-25 11:49:55', NULL),
(246, 'BAR-20260816-0246', 13, 4, '2026-08-16', '10:00:00', '10:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:56', '2026-08-25 11:49:56', NULL),
(247, 'BAR-20260817-0247', 22, 4, '2026-08-17', '11:00:00', '11:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:56', '2026-08-25 11:49:56', NULL),
(248, 'BAR-20260817-0248', 17, 4, '2026-08-17', '14:00:00', '14:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:56', '2026-08-25 11:49:56', NULL),
(249, 'BAR-20260817-0249', 16, 6, '2026-08-17', '16:00:00', '16:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:56', '2026-08-25 11:49:56', NULL),
(250, 'BAR-20260817-0250', 15, 6, '2026-08-17', '09:00:00', '09:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:56', '2026-08-25 11:49:56', NULL),
(251, 'BAR-20260817-0251', 20, 4, '2026-08-17', '13:00:00', '13:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:56', '2026-08-25 11:49:56', NULL),
(252, 'BAR-20260817-0252', 13, 6, '2026-08-17', '10:00:00', '10:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:56', '2026-08-25 11:49:56', NULL),
(253, 'BAR-20260818-0253', 13, 5, '2026-08-18', '13:00:00', '13:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:56', '2026-08-25 11:49:56', NULL),
(254, 'BAR-20260818-0254', 21, 4, '2026-08-18', '16:00:00', '16:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:57', '2026-08-25 11:49:57', NULL),
(255, 'BAR-20260818-0255', 11, 4, '2026-08-18', '15:00:00', '15:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:57', '2026-08-25 11:49:57', NULL),
(256, 'BAR-20260818-0256', 21, 4, '2026-08-18', '11:00:00', '11:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:57', '2026-08-25 11:49:57', NULL),
(257, 'BAR-20260818-0257', 19, 4, '2026-08-18', '09:00:00', '09:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:57', '2026-08-25 11:49:57', NULL),
(258, 'BAR-20260818-0258', 10, 6, '2026-08-18', '14:00:00', '14:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:57', '2026-08-25 11:49:57', NULL),
(259, 'BAR-20260819-0259', 14, 5, '2026-08-19', '17:00:00', '17:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:57', '2026-08-25 11:49:57', NULL),
(260, 'BAR-20260819-0260', 16, 5, '2026-08-19', '10:00:00', '10:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:57', '2026-08-25 11:49:57', NULL),
(261, 'BAR-20260819-0261', 14, 4, '2026-08-19', '11:00:00', '11:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:57', '2026-08-25 11:49:57', NULL),
(262, 'BAR-20260819-0262', 19, 4, '2026-08-19', '09:00:00', '09:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:58', '2026-08-25 11:49:58', NULL),
(263, 'BAR-20260820-0263', 10, 4, '2026-08-20', '11:00:00', '11:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:58', '2026-08-25 11:49:58', NULL),
(264, 'BAR-20260820-0264', 13, 5, '2026-08-20', '13:00:00', '13:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:58', '2026-08-25 11:49:58', NULL),
(265, 'BAR-20260820-0265', 16, 5, '2026-08-20', '14:00:00', '14:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:58', '2026-08-25 11:49:58', NULL),
(266, 'BAR-20260820-0266', 14, 5, '2026-08-20', '16:00:00', '16:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:58', '2026-08-25 11:49:58', NULL),
(267, 'BAR-20260820-0267', 15, 6, '2026-08-20', '10:00:00', '10:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:58', '2026-08-25 11:49:58', NULL),
(268, 'BAR-20260820-0268', 12, 6, '2026-08-20', '09:00:00', '09:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:58', '2026-08-25 11:49:58', NULL),
(269, 'BAR-20260821-0269', 23, 5, '2026-08-21', '09:00:00', '09:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:59', '2026-08-25 11:49:59', NULL),
(270, 'BAR-20260821-0270', 24, 6, '2026-08-21', '17:00:00', '17:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:59', '2026-08-25 11:49:59', NULL),
(271, 'BAR-20260821-0271', 19, 5, '2026-08-21', '16:00:00', '16:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:59', '2026-08-25 11:49:59', NULL),
(272, 'BAR-20260822-0272', 19, 6, '2026-08-22', '09:00:00', '09:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:59', '2026-08-25 11:49:59', NULL),
(273, 'BAR-20260822-0273', 17, 4, '2026-08-22', '16:00:00', '16:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:59', '2026-08-25 11:49:59', NULL),
(274, 'BAR-20260822-0274', 23, 5, '2026-08-22', '17:00:00', '17:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:59', '2026-08-25 11:49:59', NULL),
(275, 'BAR-20260823-0275', 21, 5, '2026-08-23', '16:00:00', '16:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:59', '2026-08-25 11:49:59', NULL),
(276, 'BAR-20260823-0276', 13, 5, '2026-08-23', '10:00:00', '10:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:49:59', '2026-08-25 11:49:59', NULL),
(277, 'BAR-20260823-0277', 16, 5, '2026-08-23', '15:00:00', '15:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:50:00', '2026-08-25 11:50:00', NULL),
(278, 'BAR-20260823-0278', 12, 5, '2026-08-23', '14:00:00', '14:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:50:00', '2026-08-25 11:50:00', NULL),
(279, 'BAR-20260823-0279', 20, 6, '2026-08-23', '13:00:00', '13:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:50:00', '2026-08-25 11:50:00', NULL),
(280, 'BAR-20260824-0280', 20, 6, '2026-08-24', '17:00:00', '17:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:50:00', '2026-08-25 11:50:00', NULL),
(281, 'BAR-20260824-0281', 14, 4, '2026-08-24', '14:00:00', '14:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Cancelled', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:50:00', '2026-08-25 11:50:00', NULL),
(282, 'BAR-20260824-0282', 21, 5, '2026-08-24', '16:00:00', '16:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:50:00', '2026-08-25 11:50:00', NULL),
(283, 'BAR-20260825-0283', 17, 6, '2026-08-25', '14:00:00', '14:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:50:00', '2026-08-25 11:50:00', NULL),
(284, 'BAR-20260825-0284', 12, 6, '2026-08-25', '16:00:00', '16:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:00', '2026-09-01 09:46:22', NULL),
(285, 'BAR-20260825-0285', 11, 5, '2026-08-25', '11:00:00', '11:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:01', '2026-09-01 09:46:22', NULL),
(286, 'BAR-20260825-0286', 19, 4, '2026-08-25', '17:00:00', '17:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:01', '2026-09-01 09:46:22', NULL),
(287, 'BAR-20260825-0287', 11, 4, '2026-08-25', '10:00:00', '10:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-08-25 11:50:01', '2026-08-25 11:50:01', NULL),
(288, 'BAR-20260826-0288', 19, 6, '2026-08-26', '17:00:00', '17:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:01', '2026-09-01 09:46:22', NULL),
(289, 'BAR-20260826-0289', 22, 6, '2026-08-26', '13:00:00', '13:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:01', '2026-09-01 09:46:22', NULL),
(290, 'BAR-20260826-0290', 21, 6, '2026-08-26', '15:00:00', '15:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:01', '2026-09-01 09:46:22', NULL),
(291, 'BAR-20260827-0291', 11, 4, '2026-08-27', '11:00:00', '11:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:01', '2026-09-01 09:46:22', NULL),
(292, 'BAR-20260827-0292', 21, 6, '2026-08-27', '14:00:00', '14:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:02', '2026-09-01 09:46:22', NULL),
(293, 'BAR-20260827-0293', 19, 6, '2026-08-27', '15:00:00', '15:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:02', '2026-09-01 09:46:22', NULL),
(294, 'BAR-20260827-0294', 11, 5, '2026-08-27', '17:00:00', '17:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:02', '2026-09-01 09:46:22', NULL),
(295, 'BAR-20260827-0295', 21, 5, '2026-08-27', '09:00:00', '09:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:02', '2026-09-01 09:46:22', NULL),
(296, 'BAR-20260828-0296', 24, 4, '2026-08-28', '17:00:00', '17:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:02', '2026-09-01 09:46:22', NULL),
(297, 'BAR-20260828-0297', 11, 4, '2026-08-28', '10:00:00', '10:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:02', '2026-09-01 09:46:22', NULL),
(298, 'BAR-20260828-0298', 15, 6, '2026-08-28', '09:00:00', '09:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:02', '2026-09-01 09:46:22', NULL),
(299, 'BAR-20260829-0299', 21, 5, '2026-08-29', '11:00:00', '11:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:03', '2026-09-01 09:46:22', NULL),
(300, 'BAR-20260829-0300', 21, 6, '2026-08-29', '10:00:00', '10:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:03', '2026-09-01 09:46:22', NULL),
(301, 'BAR-20260829-0301', 18, 6, '2026-08-29', '15:00:00', '15:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:03', '2026-09-01 09:46:22', NULL),
(302, 'BAR-20260829-0302', 17, 6, '2026-08-29', '14:00:00', '14:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:03', '2026-09-01 09:46:22', NULL),
(303, 'BAR-20260829-0303', 21, 5, '2026-08-29', '16:00:00', '16:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:03', '2026-09-01 09:46:22', NULL),
(304, 'BAR-20260829-0304', 20, 4, '2026-08-29', '09:00:00', '09:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:03', '2026-09-01 09:46:22', NULL),
(305, 'BAR-20260830-0305', 10, 5, '2026-08-30', '11:00:00', '11:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:03', '2026-09-01 09:46:22', NULL),
(306, 'BAR-20260830-0306', 18, 5, '2026-08-30', '13:00:00', '13:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:03', '2026-09-01 09:46:22', NULL),
(307, 'BAR-20260830-0307', 22, 5, '2026-08-30', '17:00:00', '17:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:03', '2026-09-01 09:46:22', NULL),
(308, 'BAR-20260830-0308', 14, 6, '2026-08-30', '10:00:00', '10:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:04', '2026-09-01 09:46:22', NULL),
(309, 'BAR-20260830-0309', 21, 6, '2026-08-30', '09:00:00', '09:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:04', '2026-09-01 09:46:22', NULL),
(310, 'BAR-20260830-0310', 21, 6, '2026-08-30', '15:00:00', '15:30:00', 30, '35.00', '0.00', '0.00', '35.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:04', '2026-09-01 09:46:22', NULL),
(311, 'BAR-20260831-0311', 20, 5, '2026-08-31', '11:00:00', '11:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:04', '2026-09-01 09:46:22', NULL),
(312, 'BAR-20260831-0312', 23, 6, '2026-08-31', '16:00:00', '16:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:04', '2026-09-01 09:46:22', NULL),
(313, 'BAR-20260831-0313', 24, 6, '2026-08-31', '15:00:00', '15:25:00', 25, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 11:50:04', '2026-09-01 09:46:22', NULL),
(314, 'BAR-20260901-0314', 20, 9, '2026-09-01', '09:00:00', '09:30:00', 30, '40.00', '0.00', '0.00', '40.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-11-20 10:19:55', 1, 1, '2026-08-25 11:50:04', '2026-11-20 10:19:55', NULL),
(315, 'BAR-20260901-0315', 24, 5, '2026-09-01', '15:00:00', '15:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', 'Regular haircut and styling', NULL, NULL, NULL, NULL, '2026-11-20 10:19:55', 1, NULL, '2026-08-25 11:50:05', '2026-11-20 10:19:55', NULL),
(316, 'BAR-20260901-0316', 14, 5, '2026-09-01', '09:00:00', '09:45:00', 45, '55.00', '0.00', '0.00', '55.00', 'No Show', 'Regular haircut and styling', NULL, NULL, NULL, NULL, NULL, 1, 1, '2026-08-25 11:50:05', '2026-09-01 11:19:27', NULL),
(317, 'BAR-20260825-0317', 6, 5, '2026-08-25', '09:30:00', '10:00:00', 30, '40.00', '0.00', '0.00', '40.00', 'Completed', NULL, NULL, NULL, NULL, NULL, '2026-09-01 09:46:22', 1, NULL, '2026-08-25 12:01:00', '2026-09-01 09:46:22', NULL),
(318, 'BAR-20260901-0001', 6, 6, '2026-09-01', '14:00:00', '14:40:00', 40, '45.00', '0.00', '0.00', '45.00', 'Completed', NULL, NULL, NULL, NULL, NULL, '2026-11-20 10:19:55', NULL, NULL, '2026-09-01 09:48:14', '2026-11-20 10:19:55', NULL),
(319, 'BAR-20260901-0002', 6, 6, '2026-09-01', '10:45:00', '11:30:00', 45, '55.00', '0.00', '0.00', '55.00', 'No Show', NULL, NULL, NULL, NULL, NULL, NULL, 1, 1, '2026-09-01 09:50:40', '2026-09-01 11:19:22', NULL),
(320, 'BAR-20260901-0003', 6, 6, '2026-09-01', '11:45:00', '12:05:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', NULL, NULL, NULL, NULL, NULL, '2026-11-20 10:19:55', NULL, NULL, '2026-09-01 09:53:15', '2026-11-20 10:19:55', NULL),
(321, 'BAR-20260917-0004', 6, 9, '2026-09-17', '18:45:00', '19:15:00', 30, '40.00', '0.00', '0.00', '40.00', 'Completed', NULL, NULL, NULL, NULL, NULL, '2026-11-20 10:19:55', NULL, NULL, '2026-09-01 10:07:07', '2026-11-20 10:19:55', NULL),
(322, 'BAR-20260916-0005', 6, 6, '2026-09-16', '16:00:00', '16:20:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', NULL, NULL, NULL, NULL, NULL, '2026-11-20 10:19:55', NULL, NULL, '2026-09-01 10:26:58', '2026-11-20 10:19:55', NULL),
(323, 'BAR-20260921-0006', 6, 5, '2026-09-21', '12:45:00', '13:05:00', 20, '25.00', '0.00', '0.00', '25.00', 'Completed', NULL, NULL, NULL, NULL, NULL, '2026-11-20 10:19:55', NULL, NULL, '2026-09-01 10:29:17', '2026-11-20 10:19:55', NULL),
(324, 'BAR-20261120-0001', 6, 9, '2026-11-20', '11:15:00', '11:55:00', 40, '45.00', '0.00', '0.00', '45.00', 'Confirmed', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-11-20 10:18:20', '2026-11-20 10:18:20', NULL),
(325, 'BAR-20261120-0002', 6, 5, '2026-11-20', '09:45:00', '10:30:00', 45, '55.00', '0.00', '0.00', '55.00', 'Confirmed', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-11-20 10:18:48', '2026-11-20 10:18:48', NULL),
(326, 'BAR-20261120-0003', 6, 9, '2026-11-20', '09:30:00', '10:10:00', 40, '45.00', '0.00', '0.00', '45.00', 'Confirmed', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-11-20 10:19:41', '2026-11-20 10:19:41', NULL),
(327, 'BAR-20261121-0004', 6, 6, '2026-11-21', '09:45:00', '10:30:00', 45, '55.00', '0.00', '0.00', '55.00', 'Pending', NULL, NULL, NULL, NULL, NULL, NULL, 1, NULL, '2026-11-20 10:20:36', '2026-11-20 10:20:36', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `appointment_services`
--

DROP TABLE IF EXISTS `appointment_services`;
CREATE TABLE IF NOT EXISTS `appointment_services` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `appointment_id` bigint UNSIGNED NOT NULL,
  `service_id` bigint UNSIGNED NOT NULL,
  `service_name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `duration_minutes` int NOT NULL,
  `unit_price` decimal(10,2) NOT NULL,
  `quantity` int NOT NULL DEFAULT '1',
  `subtotal` decimal(10,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `appointment_services_appointment_id_foreign` (`appointment_id`),
  KEY `appointment_services_service_id_foreign` (`service_id`)
) ENGINE=InnoDB AUTO_INCREMENT=332 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `appointment_services`
--

INSERT INTO `appointment_services` (`id`, `appointment_id`, `service_id`, `service_name`, `duration_minutes`, `unit_price`, `quantity`, `subtotal`, `created_at`, `updated_at`) VALUES
(1, 1, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:23', '2026-08-25 11:49:23'),
(3, 3, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:24', '2026-08-25 11:49:24'),
(4, 4, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:24', '2026-08-25 11:49:24'),
(5, 5, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:24', '2026-08-25 11:49:24'),
(6, 6, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:24', '2026-08-25 11:49:24'),
(7, 7, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:24', '2026-08-25 11:49:24'),
(8, 8, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:24', '2026-08-25 11:49:24'),
(9, 9, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:24', '2026-08-25 11:49:24'),
(10, 10, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:24', '2026-08-25 11:49:24'),
(12, 12, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:25', '2026-08-25 11:49:25'),
(13, 13, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:25', '2026-08-25 11:49:25'),
(14, 14, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:25', '2026-08-25 11:49:25'),
(15, 15, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:25', '2026-08-25 11:49:25'),
(16, 16, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:25', '2026-08-25 11:49:25'),
(17, 17, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:25', '2026-08-25 11:49:25'),
(18, 18, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:25', '2026-08-25 11:49:25'),
(19, 19, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:26', '2026-08-25 11:49:26'),
(20, 20, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:26', '2026-08-25 11:49:26'),
(21, 21, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:26', '2026-08-25 11:49:26'),
(22, 22, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:26', '2026-08-25 11:49:26'),
(23, 23, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:26', '2026-08-25 11:49:26'),
(24, 24, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:26', '2026-08-25 11:49:26'),
(25, 25, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:26', '2026-08-25 11:49:26'),
(26, 26, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:26', '2026-08-25 11:49:26'),
(27, 27, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:27', '2026-08-25 11:49:27'),
(28, 28, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:27', '2026-08-25 11:49:27'),
(29, 29, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:27', '2026-08-25 11:49:27'),
(30, 30, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:27', '2026-08-25 11:49:27'),
(31, 31, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:27', '2026-08-25 11:49:27'),
(32, 32, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:27', '2026-08-25 11:49:27'),
(33, 33, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:27', '2026-08-25 11:49:27'),
(34, 34, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:27', '2026-08-25 11:49:27'),
(35, 35, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:28', '2026-08-25 11:49:28'),
(36, 36, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:28', '2026-08-25 11:49:28'),
(37, 37, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:28', '2026-08-25 11:49:28'),
(38, 38, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:28', '2026-08-25 11:49:28'),
(39, 39, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:28', '2026-08-25 11:49:28'),
(40, 40, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:28', '2026-08-25 11:49:28'),
(41, 41, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:28', '2026-08-25 11:49:28'),
(42, 42, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:29', '2026-08-25 11:49:29'),
(43, 43, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:29', '2026-08-25 11:49:29'),
(44, 44, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:29', '2026-08-25 11:49:29'),
(45, 45, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:29', '2026-08-25 11:49:29'),
(46, 46, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:29', '2026-08-25 11:49:29'),
(47, 47, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:29', '2026-08-25 11:49:29'),
(48, 48, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:29', '2026-08-25 11:49:29'),
(49, 49, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:29', '2026-08-25 11:49:29'),
(50, 50, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:30', '2026-08-25 11:49:30'),
(51, 51, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:30', '2026-08-25 11:49:30'),
(52, 52, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:30', '2026-08-25 11:49:30'),
(53, 53, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:30', '2026-08-25 11:49:30'),
(54, 54, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:30', '2026-08-25 11:49:30'),
(55, 55, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:30', '2026-08-25 11:49:30'),
(56, 56, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:30', '2026-08-25 11:49:30'),
(57, 57, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:30', '2026-08-25 11:49:30'),
(58, 58, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:31', '2026-08-25 11:49:31'),
(59, 59, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:31', '2026-08-25 11:49:31'),
(60, 60, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:31', '2026-08-25 11:49:31'),
(61, 61, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:31', '2026-08-25 11:49:31'),
(62, 62, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:31', '2026-08-25 11:49:31'),
(63, 63, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:31', '2026-08-25 11:49:31'),
(64, 64, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:31', '2026-08-25 11:49:31'),
(65, 65, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:32', '2026-08-25 11:49:32'),
(66, 66, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:32', '2026-08-25 11:49:32'),
(67, 67, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:32', '2026-08-25 11:49:32'),
(68, 68, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:32', '2026-08-25 11:49:32'),
(69, 69, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:32', '2026-08-25 11:49:32'),
(70, 70, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:32', '2026-08-25 11:49:32'),
(71, 71, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:32', '2026-08-25 11:49:32'),
(72, 72, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:33', '2026-08-25 11:49:33'),
(73, 73, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:33', '2026-08-25 11:49:33'),
(74, 74, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:33', '2026-08-25 11:49:33'),
(75, 75, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:33', '2026-08-25 11:49:33'),
(76, 76, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:33', '2026-08-25 11:49:33'),
(77, 77, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:33', '2026-08-25 11:49:33'),
(78, 78, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:33', '2026-08-25 11:49:33'),
(79, 79, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:33', '2026-08-25 11:49:33'),
(80, 80, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:34', '2026-08-25 11:49:34'),
(81, 81, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:34', '2026-08-25 11:49:34'),
(82, 82, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:34', '2026-08-25 11:49:34'),
(83, 83, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:34', '2026-08-25 11:49:34'),
(84, 84, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:34', '2026-08-25 11:49:34'),
(85, 85, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:34', '2026-08-25 11:49:34'),
(86, 86, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:34', '2026-08-25 11:49:34'),
(87, 87, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:34', '2026-08-25 11:49:34'),
(88, 88, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:35', '2026-08-25 11:49:35'),
(89, 89, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:35', '2026-08-25 11:49:35'),
(90, 90, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:35', '2026-08-25 11:49:35'),
(91, 91, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:35', '2026-08-25 11:49:35'),
(92, 92, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:35', '2026-08-25 11:49:35'),
(93, 93, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:35', '2026-08-25 11:49:35'),
(94, 94, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:35', '2026-08-25 11:49:35'),
(95, 95, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:36', '2026-08-25 11:49:36'),
(96, 96, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:36', '2026-08-25 11:49:36'),
(97, 97, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:36', '2026-08-25 11:49:36'),
(98, 98, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:36', '2026-08-25 11:49:36'),
(99, 99, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:36', '2026-08-25 11:49:36'),
(100, 100, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:36', '2026-08-25 11:49:36'),
(101, 101, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:36', '2026-08-25 11:49:36'),
(102, 102, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:36', '2026-08-25 11:49:36'),
(103, 103, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:37', '2026-08-25 11:49:37'),
(104, 104, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:37', '2026-08-25 11:49:37'),
(105, 105, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:37', '2026-08-25 11:49:37'),
(106, 106, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:37', '2026-08-25 11:49:37'),
(107, 107, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:37', '2026-08-25 11:49:37'),
(108, 108, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:37', '2026-08-25 11:49:37'),
(109, 109, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:37', '2026-08-25 11:49:37'),
(110, 110, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:37', '2026-08-25 11:49:37'),
(111, 111, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:38', '2026-08-25 11:49:38'),
(112, 112, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:38', '2026-08-25 11:49:38'),
(113, 113, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:38', '2026-08-25 11:49:38'),
(114, 114, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:38', '2026-08-25 11:49:38'),
(115, 115, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:38', '2026-08-25 11:49:38'),
(116, 116, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:38', '2026-08-25 11:49:38'),
(117, 117, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:38', '2026-08-25 11:49:38'),
(118, 118, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:38', '2026-08-25 11:49:38'),
(119, 119, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:39', '2026-08-25 11:49:39'),
(120, 120, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:39', '2026-08-25 11:49:39'),
(121, 121, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:39', '2026-08-25 11:49:39'),
(122, 122, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:39', '2026-08-25 11:49:39'),
(123, 123, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:39', '2026-08-25 11:49:39'),
(124, 124, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:39', '2026-08-25 11:49:39'),
(125, 125, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:39', '2026-08-25 11:49:39'),
(126, 126, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:40', '2026-08-25 11:49:40'),
(127, 127, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:40', '2026-08-25 11:49:40'),
(128, 128, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:40', '2026-08-25 11:49:40'),
(129, 129, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:40', '2026-08-25 11:49:40'),
(130, 130, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:40', '2026-08-25 11:49:40'),
(131, 131, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:40', '2026-08-25 11:49:40'),
(132, 132, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:40', '2026-08-25 11:49:40'),
(133, 133, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:41', '2026-08-25 11:49:41'),
(134, 134, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:41', '2026-08-25 11:49:41'),
(135, 135, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:41', '2026-08-25 11:49:41'),
(136, 136, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:41', '2026-08-25 11:49:41'),
(137, 137, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:41', '2026-08-25 11:49:41'),
(138, 138, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:41', '2026-08-25 11:49:41'),
(139, 139, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:41', '2026-08-25 11:49:41'),
(140, 140, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:42', '2026-08-25 11:49:42'),
(141, 141, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:42', '2026-08-25 11:49:42'),
(142, 142, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:42', '2026-08-25 11:49:42'),
(143, 143, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:42', '2026-08-25 11:49:42'),
(144, 144, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:42', '2026-08-25 11:49:42'),
(145, 145, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:42', '2026-08-25 11:49:42'),
(146, 146, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:42', '2026-08-25 11:49:42'),
(147, 147, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:43', '2026-08-25 11:49:43'),
(148, 148, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:43', '2026-08-25 11:49:43'),
(149, 149, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:43', '2026-08-25 11:49:43'),
(150, 150, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:43', '2026-08-25 11:49:43'),
(151, 151, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:43', '2026-08-25 11:49:43'),
(152, 152, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:43', '2026-08-25 11:49:43'),
(153, 153, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:44', '2026-08-25 11:49:44'),
(154, 154, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:44', '2026-08-25 11:49:44'),
(155, 155, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:44', '2026-08-25 11:49:44'),
(156, 156, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:44', '2026-08-25 11:49:44'),
(157, 157, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:44', '2026-08-25 11:49:44'),
(158, 158, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:44', '2026-08-25 11:49:44'),
(159, 159, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:44', '2026-08-25 11:49:44'),
(160, 160, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:44', '2026-08-25 11:49:44'),
(161, 161, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:45', '2026-08-25 11:49:45'),
(162, 162, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:45', '2026-08-25 11:49:45'),
(163, 163, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:45', '2026-08-25 11:49:45'),
(164, 164, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:45', '2026-08-25 11:49:45'),
(165, 165, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:45', '2026-08-25 11:49:45'),
(166, 166, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:45', '2026-08-25 11:49:45'),
(167, 167, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:45', '2026-08-25 11:49:45'),
(168, 168, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:46', '2026-08-25 11:49:46'),
(169, 169, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:46', '2026-08-25 11:49:46'),
(170, 170, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:46', '2026-08-25 11:49:46'),
(171, 171, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:46', '2026-08-25 11:49:46'),
(172, 172, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:46', '2026-08-25 11:49:46'),
(173, 173, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:46', '2026-08-25 11:49:46'),
(174, 174, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:46', '2026-08-25 11:49:46'),
(175, 175, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:47', '2026-08-25 11:49:47'),
(176, 176, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:47', '2026-08-25 11:49:47'),
(177, 177, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:47', '2026-08-25 11:49:47'),
(178, 178, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:47', '2026-08-25 11:49:47'),
(179, 179, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:47', '2026-08-25 11:49:47'),
(180, 180, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:47', '2026-08-25 11:49:47'),
(181, 181, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:47', '2026-08-25 11:49:47'),
(182, 182, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:48', '2026-08-25 11:49:48'),
(183, 183, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:48', '2026-08-25 11:49:48'),
(184, 184, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:48', '2026-08-25 11:49:48'),
(185, 185, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:48', '2026-08-25 11:49:48'),
(186, 186, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:48', '2026-08-25 11:49:48'),
(187, 187, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:48', '2026-08-25 11:49:48'),
(188, 188, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:48', '2026-08-25 11:49:48'),
(189, 189, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:48', '2026-08-25 11:49:48'),
(190, 190, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:49', '2026-08-25 11:49:49'),
(191, 191, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:49', '2026-08-25 11:49:49'),
(193, 193, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:49', '2026-08-25 11:49:49'),
(194, 194, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:49', '2026-08-25 11:49:49'),
(195, 195, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:49', '2026-08-25 11:49:49'),
(196, 196, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:49', '2026-08-25 11:49:49'),
(197, 197, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:49', '2026-08-25 11:49:49'),
(198, 198, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:50', '2026-08-25 11:49:50'),
(199, 199, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:50', '2026-08-25 11:49:50'),
(200, 200, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:50', '2026-08-25 11:49:50'),
(201, 201, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:50', '2026-08-25 11:49:50'),
(202, 202, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:50', '2026-08-25 11:49:50'),
(203, 203, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:50', '2026-08-25 11:49:50'),
(204, 204, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:50', '2026-08-25 11:49:50'),
(205, 205, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:51', '2026-08-25 11:49:51'),
(206, 206, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:51', '2026-08-25 11:49:51'),
(207, 207, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:51', '2026-08-25 11:49:51'),
(208, 208, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:51', '2026-08-25 11:49:51'),
(209, 209, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:51', '2026-08-25 11:49:51'),
(210, 210, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:51', '2026-08-25 11:49:51'),
(211, 211, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:51', '2026-08-25 11:49:51'),
(212, 212, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:51', '2026-08-25 11:49:51'),
(213, 213, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:52', '2026-08-25 11:49:52'),
(214, 214, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:52', '2026-08-25 11:49:52'),
(215, 215, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:52', '2026-08-25 11:49:52'),
(216, 216, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:52', '2026-08-25 11:49:52'),
(217, 217, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:52', '2026-08-25 11:49:52'),
(218, 218, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:52', '2026-08-25 11:49:52'),
(219, 219, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:52', '2026-08-25 11:49:52'),
(220, 220, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:52', '2026-08-25 11:49:52'),
(221, 221, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:53', '2026-08-25 11:49:53'),
(222, 222, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:53', '2026-08-25 11:49:53'),
(223, 223, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:53', '2026-08-25 11:49:53'),
(224, 224, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:53', '2026-08-25 11:49:53'),
(225, 225, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:53', '2026-08-25 11:49:53'),
(226, 226, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:53', '2026-08-25 11:49:53'),
(227, 227, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:53', '2026-08-25 11:49:53'),
(228, 228, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:53', '2026-08-25 11:49:53'),
(229, 229, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:54', '2026-08-25 11:49:54'),
(230, 230, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:54', '2026-08-25 11:49:54'),
(231, 231, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:54', '2026-08-25 11:49:54'),
(232, 232, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:54', '2026-08-25 11:49:54'),
(233, 233, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:54', '2026-08-25 11:49:54'),
(234, 234, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:54', '2026-08-25 11:49:54'),
(235, 235, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:54', '2026-08-25 11:49:54'),
(236, 236, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:54', '2026-08-25 11:49:54'),
(237, 237, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:54', '2026-08-25 11:49:54'),
(238, 238, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:55', '2026-08-25 11:49:55'),
(239, 239, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:55', '2026-08-25 11:49:55'),
(240, 240, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:55', '2026-08-25 11:49:55'),
(241, 241, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:55', '2026-08-25 11:49:55'),
(242, 242, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:55', '2026-08-25 11:49:55'),
(243, 243, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:55', '2026-08-25 11:49:55'),
(244, 244, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:55', '2026-08-25 11:49:55'),
(245, 245, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:55', '2026-08-25 11:49:55'),
(246, 246, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:56', '2026-08-25 11:49:56'),
(247, 247, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:56', '2026-08-25 11:49:56'),
(248, 248, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:56', '2026-08-25 11:49:56'),
(249, 249, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:56', '2026-08-25 11:49:56'),
(250, 250, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:56', '2026-08-25 11:49:56'),
(251, 251, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:56', '2026-08-25 11:49:56'),
(252, 252, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:56', '2026-08-25 11:49:56'),
(253, 253, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:57', '2026-08-25 11:49:57'),
(254, 254, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:57', '2026-08-25 11:49:57'),
(255, 255, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:57', '2026-08-25 11:49:57'),
(256, 256, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:57', '2026-08-25 11:49:57'),
(257, 257, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:57', '2026-08-25 11:49:57'),
(258, 258, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:57', '2026-08-25 11:49:57'),
(259, 259, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:57', '2026-08-25 11:49:57'),
(260, 260, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:57', '2026-08-25 11:49:57'),
(261, 261, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:58', '2026-08-25 11:49:58'),
(262, 262, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:58', '2026-08-25 11:49:58'),
(263, 263, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:58', '2026-08-25 11:49:58'),
(264, 264, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:58', '2026-08-25 11:49:58'),
(265, 265, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:58', '2026-08-25 11:49:58'),
(266, 266, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:58', '2026-08-25 11:49:58'),
(267, 267, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:58', '2026-08-25 11:49:58'),
(268, 268, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:58', '2026-08-25 11:49:58'),
(269, 269, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:59', '2026-08-25 11:49:59'),
(270, 270, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:49:59', '2026-08-25 11:49:59'),
(271, 271, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:49:59', '2026-08-25 11:49:59'),
(272, 272, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:59', '2026-08-25 11:49:59'),
(273, 273, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:59', '2026-08-25 11:49:59'),
(274, 274, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:49:59', '2026-08-25 11:49:59'),
(275, 275, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:49:59', '2026-08-25 11:49:59'),
(276, 276, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:49:59', '2026-08-25 11:49:59'),
(277, 277, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:50:00', '2026-08-25 11:50:00'),
(278, 278, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:50:00', '2026-08-25 11:50:00'),
(279, 279, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:50:00', '2026-08-25 11:50:00'),
(280, 280, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:50:00', '2026-08-25 11:50:00'),
(281, 281, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:50:00', '2026-08-25 11:50:00'),
(282, 282, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:50:00', '2026-08-25 11:50:00'),
(283, 283, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:50:00', '2026-08-25 11:50:00'),
(284, 284, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:50:01', '2026-08-25 11:50:01'),
(285, 285, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:50:01', '2026-08-25 11:50:01'),
(286, 286, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:50:01', '2026-08-25 11:50:01'),
(287, 287, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:50:01', '2026-08-25 11:50:01'),
(288, 288, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:50:01', '2026-08-25 11:50:01'),
(289, 289, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:50:01', '2026-08-25 11:50:01'),
(290, 290, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:50:01', '2026-08-25 11:50:01'),
(291, 291, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:50:02', '2026-08-25 11:50:02'),
(292, 292, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:50:02', '2026-08-25 11:50:02'),
(293, 293, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:50:02', '2026-08-25 11:50:02'),
(294, 294, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:50:02', '2026-08-25 11:50:02'),
(295, 295, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:50:02', '2026-08-25 11:50:02'),
(296, 296, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:50:02', '2026-08-25 11:50:02'),
(297, 297, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:50:02', '2026-08-25 11:50:02'),
(298, 298, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:50:02', '2026-08-25 11:50:02'),
(299, 299, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:50:03', '2026-08-25 11:50:03'),
(300, 300, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:50:03', '2026-08-25 11:50:03'),
(301, 301, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:50:03', '2026-08-25 11:50:03'),
(302, 302, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:50:03', '2026-08-25 11:50:03'),
(303, 303, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:50:03', '2026-08-25 11:50:03'),
(304, 304, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:50:03', '2026-08-25 11:50:03'),
(305, 305, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:50:03', '2026-08-25 11:50:03'),
(306, 306, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 11:50:03', '2026-08-25 11:50:03'),
(307, 307, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:50:04', '2026-08-25 11:50:04'),
(308, 308, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:50:04', '2026-08-25 11:50:04'),
(309, 309, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:50:04', '2026-08-25 11:50:04'),
(310, 310, 1, 'Classic Haircut', 30, '35.00', 1, '35.00', '2026-08-25 11:50:04', '2026-08-25 11:50:04'),
(311, 311, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:50:04', '2026-08-25 11:50:04'),
(312, 312, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:50:04', '2026-08-25 11:50:04'),
(313, 313, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:50:04', '2026-08-25 11:50:04'),
(315, 315, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-08-25 11:50:05', '2026-08-25 11:50:05'),
(316, 316, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 11:50:05', '2026-08-25 11:50:05'),
(317, 192, 5, 'Kids Haircut (Under 12)', 25, '25.00', 1, '25.00', '2026-08-25 11:52:19', '2026-08-25 11:52:19'),
(318, 317, 1, 'Classic Haircut', 30, '40.00', 1, '40.00', '2026-08-25 12:01:00', '2026-08-25 12:01:00'),
(319, 2, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-08-25 12:02:44', '2026-08-25 12:02:44'),
(320, 11, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-08-25 12:04:10', '2026-08-25 12:04:10'),
(321, 318, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-09-01 09:48:14', '2026-09-01 09:48:14'),
(322, 319, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-09-01 09:50:40', '2026-09-01 09:50:40'),
(323, 320, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-09-01 09:53:15', '2026-09-01 09:53:15'),
(324, 321, 1, 'Classic Haircut', 30, '40.00', 1, '40.00', '2026-09-01 10:07:07', '2026-09-01 10:07:07'),
(325, 322, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-09-01 10:26:58', '2026-09-01 10:26:58'),
(326, 323, 2, 'Beard Trim & Sculpting', 20, '25.00', 1, '25.00', '2026-09-01 10:29:17', '2026-09-01 10:29:17'),
(327, 314, 1, 'Classic Haircut', 30, '40.00', 1, '40.00', '2026-09-01 11:19:53', '2026-09-01 11:19:53'),
(328, 324, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-11-20 10:18:20', '2026-11-20 10:18:20'),
(329, 325, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-11-20 10:18:48', '2026-11-20 10:18:48'),
(330, 326, 4, 'Luxury Hot Towel Shave', 40, '45.00', 1, '45.00', '2026-11-20 10:19:41', '2026-11-20 10:19:41'),
(331, 327, 3, 'Haircut + Beard Trim', 45, '55.00', 1, '55.00', '2026-11-20 10:20:36', '2026-11-20 10:20:36');

-- --------------------------------------------------------

--
-- Table structure for table `audit_logs`
--

DROP TABLE IF EXISTS `audit_logs`;
CREATE TABLE IF NOT EXISTS `audit_logs` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` bigint UNSIGNED DEFAULT NULL,
  `action` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `module` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `record_id` bigint UNSIGNED DEFAULT NULL,
  `old_values` json DEFAULT NULL,
  `new_values` json DEFAULT NULL,
  `ip_address` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `contact_messages`
--

DROP TABLE IF EXISTS `contact_messages`;
CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `subject` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'New',
  `reply_message` text COLLATE utf8mb4_unicode_ci,
  `replied_at` timestamp NULL DEFAULT NULL,
  `replied_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `contact_messages_replied_by_foreign` (`replied_by`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `contact_messages`
--

INSERT INTO `contact_messages` (`id`, `name`, `email`, `phone`, `subject`, `message`, `status`, `reply_message`, `replied_at`, `replied_by`, `created_at`, `updated_at`) VALUES
(1, 'Michael Scott', 'mscott@dundermifflin.com', '(555) 234-5678', 'VIPP Membership & Special Appointment Request', 'Hello Final Look Barbershop! I would like to inquire about group bookings and VIP membership packages for my team.', 'Replied', 'Hello Michael, thank you for reaching out! We offer special group rates and VIP packages. We would love to host your team at Final Look Barbershop!', '2026-09-01 09:14:11', 1, '2026-09-01 09:14:09', '2026-09-01 09:14:11'),
(2, 'Jaspreet Singh Ramana', 'jazzpritsingh@gmail.com', '2368690052', 'Teest subject', 'test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test \n\ntest test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test test', 'Replied', 'Hello Final Look Barbershop! I would like to inquire about group bookings and VIP membership packages for my team. \n Hello Final Look Barbershop! I would like to inquire about group bookings and VIP membership packages for my team.', '2026-09-01 09:27:04', 1, '2026-09-01 09:24:56', '2026-09-01 09:27:04'),
(3, 'Jaspreet Singh Ramana', 'jazzpritsingh@gmail.com', '2368690052', 'test', 'testset', 'New', NULL, NULL, NULL, '2026-09-01 09:32:56', '2026-09-01 09:32:56');

-- --------------------------------------------------------

--
-- Table structure for table `customers`
--

DROP TABLE IF EXISTS `customers`;
CREATE TABLE IF NOT EXISTS `customers` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `first_name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `photo` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `gender` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `customers_email_index` (`email`),
  KEY `customers_phone_index` (`phone`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `customers`
--

INSERT INTO `customers` (`id`, `first_name`, `last_name`, `email`, `phone`, `photo`, `date_of_birth`, `gender`, `notes`, `status`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'John', 'Smith', 'john.smith@example.com', '604-555-1234', NULL, NULL, NULL, 'Prefers low fade haircuts', 'Active', '2026-08-10 10:43:45', '2026-08-10 10:43:45', NULL),
(2, 'Robert', 'Johnson', 'robert.j@example.com', '604-555-5678', NULL, NULL, NULL, 'Likes beard trim with straight razor line', 'Active', '2026-08-10 10:43:45', '2026-08-11 11:22:48', '2026-08-11 11:22:48'),
(3, 'Michael', 'Williams', 'mwilliams@example.com', '604-555-9012', NULL, NULL, NULL, 'Regular customer every 2 weeks', 'Active', '2026-08-10 10:43:45', '2026-08-10 10:43:45', NULL),
(4, 'David', 'Brown', 'dbrown@example.com', '604-555-3456', NULL, NULL, NULL, 'Prefers Mike Brown as barber', 'Active', '2026-08-10 10:43:45', '2026-08-10 10:43:45', NULL),
(5, 'James', 'Jones', 'jjones@example.com', '604-555-7890', NULL, NULL, NULL, 'First time customer', 'Active', '2026-08-10 10:43:45', '2026-08-10 10:43:45', NULL),
(6, 'Jaspreet', 'Ramana', 'jazzpritsingh@gmail.com', '2368690052', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 08:31:28', '2026-11-20 10:18:20', NULL),
(7, 'John', 'Doe', 'john.test@example.com', '555-0199', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:18:38', '2026-08-25 11:18:38', NULL),
(8, 'Jane', 'Smith', 'jane.test@example.com', '555-0188', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:19:40', '2026-08-25 11:19:40', NULL),
(9, 'Alice', 'Smith', 'alice@example.com', '555-0101', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:38:04', '2026-08-25 11:38:04', NULL),
(10, 'John', 'Smith', 'john.smith@gmail.com', '555-0101', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:22', '2026-08-25 11:49:22', NULL),
(11, 'Michael', 'Johnson', 'mjohnson@yahoo.com', '555-0102', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:22', '2026-08-25 11:49:22', NULL),
(12, 'David', 'Williams', 'david.w@hotmail.com', '555-0103', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:22', '2026-08-25 11:49:22', NULL),
(13, 'James', 'Brown', 'jbrown@outlook.com', '555-0104', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:22', '2026-08-25 11:49:22', NULL),
(14, 'Robert', 'Jones', 'rjones@gmail.com', '555-0105', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:22', '2026-08-25 11:49:22', NULL),
(15, 'William', 'Garcia', 'wgarcia@icloud.com', '555-0106', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:22', '2026-08-25 11:49:22', NULL),
(16, 'Joseph', 'Miller', 'jmiller@gmail.com', '555-0107', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:22', '2026-08-25 11:49:22', NULL),
(17, 'Thomas', 'Davis', 'tdavis@yahoo.com', '555-0108', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:23', '2026-08-25 11:49:23', NULL),
(18, 'Charles', 'Rodriguez', 'crodriguez@outlook.com', '555-0109', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:23', '2026-08-25 11:49:23', NULL),
(19, 'Daniel', 'Martinez', 'dmartinez@gmail.com', '555-0110', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:23', '2026-08-25 11:49:23', NULL),
(20, 'Matthew', 'Hernandez', 'mhernandez@yahoo.com', '555-0111', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:23', '2026-08-25 11:49:23', NULL),
(21, 'Anthony', 'Lopez', 'alopez@gmail.com', '555-0112', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:23', '2026-08-25 11:49:23', NULL),
(22, 'Mark', 'Gonzalez', 'mgonzalez@outlook.com', '555-0113', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:23', '2026-08-25 11:49:23', NULL),
(23, 'Donald', 'Wilson', 'dwilson@gmail.com', '555-0114', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:23', '2026-08-25 11:49:23', NULL),
(24, 'Steven', 'Anderson', 'sanderson@yahoo.com', '555-0115', NULL, NULL, NULL, NULL, 'Active', '2026-08-25 11:49:23', '2026-08-25 11:49:23', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `master_profiles`
--

DROP TABLE IF EXISTS `master_profiles`;
CREATE TABLE IF NOT EXISTS `master_profiles` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` bigint UNSIGNED NOT NULL,
  `bio` text COLLATE utf8mb4_unicode_ci,
  `experience_years` int NOT NULL DEFAULT '0',
  `display_order` int NOT NULL DEFAULT '0',
  `created_by` bigint UNSIGNED DEFAULT NULL,
  `updated_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `master_profiles_user_id_unique` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `master_profiles`
--

INSERT INTO `master_profiles` (`id`, `user_id`, `bio`, `experience_years`, `display_order`, `created_by`, `updated_by`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 4, 'Master barber specializing in classic fades, beard sculpting, and luxury hot towel shaves with 8 years of experience.', 8, 1, NULL, NULL, '2026-08-10 10:43:39', '2026-08-10 10:43:39', NULL),
(2, 5, 'Expert hair stylist & colorist focusing on modern hair trends, pompadours, and beard enhancements.', 6, 2, NULL, NULL, '2026-08-10 10:43:39', '2026-08-10 10:43:39', NULL),
(3, 6, 'Precision barber with a passion for clean lineups, razor edges, and custom hair designs.', 10, 3, NULL, NULL, '2026-08-10 10:43:39', '2026-08-10 10:43:39', NULL),
(4, 9, NULL, 20, 1, NULL, NULL, '2026-09-01 10:06:41', '2026-09-01 10:06:41', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `master_services`
--

DROP TABLE IF EXISTS `master_services`;
CREATE TABLE IF NOT EXISTS `master_services` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `master_id` bigint UNSIGNED NOT NULL,
  `service_id` bigint UNSIGNED NOT NULL,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Active',
  `created_by` bigint UNSIGNED DEFAULT NULL,
  `updated_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `master_services_master_id_service_id_unique` (`master_id`,`service_id`),
  KEY `master_services_service_id_foreign` (`service_id`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `master_services`
--

INSERT INTO `master_services` (`id`, `master_id`, `service_id`, `status`, `created_by`, `updated_by`, `created_at`, `updated_at`) VALUES
(1, 4, 1, 'Active', NULL, NULL, '2026-08-10 10:43:40', '2026-08-10 10:43:40'),
(2, 4, 2, 'Active', NULL, NULL, '2026-08-10 10:43:40', '2026-08-10 10:43:40'),
(3, 4, 3, 'Active', NULL, NULL, '2026-08-10 10:43:40', '2026-08-10 10:43:40'),
(4, 4, 4, 'Active', NULL, NULL, '2026-08-10 10:43:40', '2026-08-10 10:43:40'),
(5, 4, 5, 'Active', NULL, NULL, '2026-08-10 10:43:40', '2026-08-10 10:43:40'),
(6, 5, 1, 'Active', NULL, NULL, '2026-08-10 10:43:40', '2026-08-10 10:43:40'),
(7, 5, 2, 'Active', NULL, NULL, '2026-08-10 10:43:40', '2026-08-10 10:43:40'),
(8, 5, 3, 'Active', NULL, NULL, '2026-08-10 10:43:40', '2026-08-10 10:43:40'),
(9, 5, 4, 'Active', NULL, NULL, '2026-08-10 10:43:40', '2026-08-10 10:43:40'),
(10, 5, 5, 'Active', NULL, NULL, '2026-08-10 10:43:41', '2026-08-10 10:43:41'),
(13, 6, 3, 'Active', NULL, NULL, '2026-08-10 10:43:41', '2026-08-10 10:43:41'),
(14, 6, 4, 'Active', NULL, NULL, '2026-08-10 10:43:41', '2026-08-10 10:43:41'),
(15, 6, 5, 'Active', NULL, NULL, '2026-08-10 10:43:41', '2026-08-10 10:43:41'),
(17, 6, 2, 'Active', NULL, NULL, '2026-08-25 11:38:05', '2026-08-25 11:38:05'),
(18, 9, 1, 'Active', NULL, NULL, '2026-09-01 10:06:41', '2026-09-01 10:06:41'),
(19, 9, 3, 'Active', NULL, NULL, '2026-09-01 10:06:41', '2026-09-01 10:06:41'),
(20, 9, 5, 'Active', NULL, NULL, '2026-09-01 10:06:41', '2026-09-01 10:06:41'),
(21, 9, 2, 'Active', NULL, NULL, '2026-09-01 10:06:41', '2026-09-01 10:06:41'),
(22, 9, 4, 'Active', NULL, NULL, '2026-09-01 10:06:41', '2026-09-01 10:06:41');

-- --------------------------------------------------------

--
-- Table structure for table `master_working_hours`
--

DROP TABLE IF EXISTS `master_working_hours`;
CREATE TABLE IF NOT EXISTS `master_working_hours` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `master_id` bigint UNSIGNED NOT NULL,
  `day_of_week` smallint UNSIGNED NOT NULL,
  `is_working` tinyint(1) NOT NULL DEFAULT '1',
  `opening_time` time NOT NULL DEFAULT '09:00:00',
  `closing_time` time NOT NULL DEFAULT '18:00:00',
  `created_by` bigint UNSIGNED DEFAULT NULL,
  `updated_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `master_working_hours_master_id_day_of_week_unique` (`master_id`,`day_of_week`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `master_working_hours`
--

INSERT INTO `master_working_hours` (`id`, `master_id`, `day_of_week`, `is_working`, `opening_time`, `closing_time`, `created_by`, `updated_by`, `created_at`, `updated_at`) VALUES
(1, 4, 0, 0, '09:00:00', '18:00:00', NULL, NULL, '2026-08-10 10:43:41', '2026-08-10 10:43:41'),
(2, 4, 1, 1, '09:00:00', '18:00:00', NULL, NULL, '2026-08-10 10:43:42', '2026-08-10 10:43:42'),
(3, 4, 2, 1, '09:00:00', '18:00:00', NULL, NULL, '2026-08-10 10:43:42', '2026-08-10 10:43:42'),
(4, 4, 3, 1, '09:00:00', '18:00:00', NULL, NULL, '2026-08-10 10:43:42', '2026-08-10 10:43:42'),
(5, 4, 4, 1, '09:00:00', '20:00:00', NULL, NULL, '2026-08-10 10:43:42', '2026-08-10 10:43:42'),
(6, 4, 5, 1, '09:00:00', '20:00:00', NULL, NULL, '2026-08-10 10:43:42', '2026-08-10 10:43:42'),
(7, 4, 6, 1, '09:00:00', '17:00:00', NULL, NULL, '2026-08-10 10:43:42', '2026-08-10 10:43:42'),
(8, 5, 0, 0, '09:00:00', '18:00:00', NULL, NULL, '2026-08-10 10:43:42', '2026-08-10 10:43:42'),
(9, 5, 1, 1, '09:00:00', '18:00:00', NULL, NULL, '2026-08-10 10:43:42', '2026-08-10 10:43:42'),
(10, 5, 2, 1, '09:00:00', '18:00:00', NULL, NULL, '2026-08-10 10:43:42', '2026-08-10 10:43:42'),
(11, 5, 3, 1, '09:00:00', '18:00:00', NULL, NULL, '2026-08-10 10:43:42', '2026-08-10 10:43:42'),
(12, 5, 4, 1, '09:00:00', '20:00:00', NULL, NULL, '2026-08-10 10:43:42', '2026-08-10 10:43:42'),
(13, 5, 5, 1, '09:00:00', '20:00:00', NULL, NULL, '2026-08-10 10:43:42', '2026-08-10 10:43:42'),
(14, 5, 6, 1, '09:00:00', '17:00:00', NULL, NULL, '2026-08-10 10:43:42', '2026-08-10 10:43:42'),
(15, 6, 0, 0, '09:00:00', '18:00:00', NULL, NULL, '2026-08-10 10:43:42', '2026-08-10 10:43:42'),
(16, 6, 1, 1, '09:00:00', '18:00:00', NULL, NULL, '2026-08-10 10:43:43', '2026-08-10 10:43:43'),
(17, 6, 2, 1, '09:00:00', '18:00:00', NULL, NULL, '2026-08-10 10:43:43', '2026-08-10 10:43:43'),
(18, 6, 3, 1, '09:00:00', '18:00:00', NULL, NULL, '2026-08-10 10:43:43', '2026-08-10 10:43:43'),
(19, 6, 4, 1, '09:00:00', '20:00:00', NULL, NULL, '2026-08-10 10:43:43', '2026-08-10 10:43:43'),
(20, 6, 5, 1, '09:00:00', '20:00:00', NULL, NULL, '2026-08-10 10:43:43', '2026-08-10 10:43:43'),
(21, 6, 6, 1, '09:00:00', '17:00:00', NULL, NULL, '2026-08-10 10:43:43', '2026-08-10 10:43:43');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
CREATE TABLE IF NOT EXISTS `migrations` (
  `id` int UNSIGNED NOT NULL AUTO_INCREMENT,
  `migration` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '2026_01_01_000001_create_roles_table', 1),
(2, '2026_01_01_000002_create_permissions_table', 1),
(3, '2026_01_01_000003_create_role_permissions_table', 1),
(4, '2026_01_01_000004_create_users_table', 1),
(5, '2026_01_01_000005_create_master_profiles_table', 1),
(6, '2026_01_01_000006_create_customers_table', 1),
(7, '2026_01_01_000007_create_services_table', 1),
(8, '2026_01_01_000008_create_master_services_table', 1),
(9, '2026_01_01_000009_create_store_working_hours_table', 1),
(10, '2026_01_01_000010_create_master_working_hours_table', 1),
(11, '2026_01_01_000011_create_store_days_table', 1),
(12, '2026_01_01_000012_create_appointments_table', 1),
(13, '2026_01_01_000013_create_appointment_services_table', 1),
(14, '2026_01_01_000014_create_reviews_table', 1),
(15, '2026_01_01_000015_create_settings_table', 1),
(16, '2026_01_01_000016_create_contact_messages_table', 1),
(17, '2026_01_01_000017_create_notifications_table', 1),
(18, '2026_01_01_000018_create_audit_logs_table', 1),
(19, '2026_01_01_000019_create_password_reset_tokens_table', 1),
(20, '2026_01_01_000020_create_personal_access_tokens_table', 1);

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
CREATE TABLE IF NOT EXISTS `notifications` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_type` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_id` bigint UNSIGNED DEFAULT NULL,
  `type` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `data` json DEFAULT NULL,
  `read_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

DROP TABLE IF EXISTS `password_reset_tokens`;
CREATE TABLE IF NOT EXISTS `password_reset_tokens` (
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `permissions`
--

DROP TABLE IF EXISTS `permissions`;
CREATE TABLE IF NOT EXISTS `permissions` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `module` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `action` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `permissions_module_action_unique` (`module`,`action`)
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `permissions`
--

INSERT INTO `permissions` (`id`, `module`, `action`, `description`, `created_at`, `updated_at`) VALUES
(1, 'users', 'list', 'List users', '2026-08-10 10:43:31', '2026-08-10 10:43:31'),
(2, 'users', 'add', 'Add users', '2026-08-10 10:43:31', '2026-08-10 10:43:31'),
(3, 'users', 'edit', 'Edit users', '2026-08-10 10:43:31', '2026-08-10 10:43:31'),
(4, 'users', 'delete', 'Delete users', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(5, 'customers', 'list', 'List customers', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(6, 'customers', 'add', 'Add customers', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(7, 'customers', 'edit', 'Edit customers', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(8, 'customers', 'delete', 'Delete customers', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(9, 'services', 'list', 'List services', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(10, 'services', 'add', 'Add services', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(11, 'services', 'edit', 'Edit services', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(12, 'services', 'delete', 'Delete services', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(13, 'store_days', 'list', 'List store days', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(14, 'store_days', 'add', 'Add store days', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(15, 'store_days', 'edit', 'Edit store days', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(16, 'store_days', 'delete', 'Delete store days', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(17, 'appointments', 'list', 'List appointments', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(18, 'appointments', 'add', 'Add appointments', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(19, 'appointments', 'edit', 'Edit appointments', '2026-08-10 10:43:32', '2026-08-10 10:43:32'),
(20, 'appointments', 'delete', 'Delete appointments', '2026-08-10 10:43:33', '2026-08-10 10:43:33'),
(21, 'reviews', 'list', 'List reviews', '2026-08-10 10:43:33', '2026-08-10 10:43:33'),
(22, 'reviews', 'add', 'Add reviews', '2026-08-10 10:43:33', '2026-08-10 10:43:33'),
(23, 'reviews', 'edit', 'Edit reviews', '2026-08-10 10:43:33', '2026-08-10 10:43:33'),
(24, 'reviews', 'delete', 'Delete reviews', '2026-08-10 10:43:33', '2026-08-10 10:43:33'),
(25, 'settings', 'list', 'List settings', '2026-08-10 10:43:33', '2026-08-10 10:43:33'),
(26, 'settings', 'add', 'Add settings', '2026-08-10 10:43:33', '2026-08-10 10:43:33'),
(27, 'settings', 'edit', 'Edit settings', '2026-08-10 10:43:33', '2026-08-10 10:43:33'),
(28, 'settings', 'delete', 'Delete settings', '2026-08-10 10:43:33', '2026-08-10 10:43:33');

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

DROP TABLE IF EXISTS `personal_access_tokens`;
CREATE TABLE IF NOT EXISTS `personal_access_tokens` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `tokenable_type` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenable_id` bigint UNSIGNED NOT NULL,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `abilities` text COLLATE utf8mb4_unicode_ci,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\User', 1, 'admin_token', '3fe065cf4cd8a4ff9ccc11a5e65f90424ee891e35f96cb7f6a5a036b157b4bd1', '[\"*\"]', NULL, NULL, '2026-08-10 11:20:46', '2026-08-10 11:20:46'),
(2, 'App\\Models\\User', 1, 'admin_token', 'e856153fad701cd551ad78d1bf439898756eb9a939d82effa956e191449a3f59', '[\"*\"]', '2026-08-10 12:03:05', NULL, '2026-08-10 11:21:40', '2026-08-10 12:03:05'),
(3, 'App\\Models\\User', 1, 'admin_token', '612ef88f22abb387a89fd6215352a762ec61e128cd9ae3b1dfd4407850bf1f1d', '[\"*\"]', NULL, NULL, '2026-08-11 07:55:35', '2026-08-11 07:55:35'),
(5, 'App\\Models\\User', 1, 'admin_token', '508fc295e058cad17102c817986e78fb31b6c03518fcefcfb4fe604f2e06a678', '[\"*\"]', NULL, NULL, '2026-08-11 07:56:08', '2026-08-11 07:56:08'),
(9, 'App\\Models\\User', 1, 'admin_token', '51b64d84da4bc89f65319946608996a320b5a33ddb333494dc5c3cf92ceb99db', '[\"*\"]', '2026-08-25 11:50:23', NULL, '2026-08-25 11:50:23', '2026-08-25 11:50:23'),
(10, 'App\\Models\\User', 1, 'admin_token', 'dbdbf151656a3d4df6ac63a0179e09868c88c9726271eeef0433e1aa11249d33', '[\"*\"]', '2026-08-25 12:12:39', NULL, '2026-08-25 12:12:38', '2026-08-25 12:12:39'),
(11, 'App\\Models\\User', 1, 'admin_token', '15bfa04c26e263c68ec44c8029ad644770c37551fe83e35d9078d271c5ac2065', '[\"*\"]', '2026-09-01 09:14:11', NULL, '2026-09-01 09:14:11', '2026-09-01 09:14:11'),
(14, 'App\\Models\\User', 1, 'admin_token', '97a48f8e777ed87fc329220cc7822621f44e3dffd256e0e10f83332e9b768676', '[\"*\"]', '2026-09-03 08:48:32', NULL, '2026-09-03 08:48:32', '2026-09-03 08:48:32'),
(15, 'App\\Models\\User', 1, 'admin_token', '39414c0f94da68f193c31f444923897cb8570ba70a150797c17bca60de8d02af', '[\"*\"]', '2026-11-20 10:20:49', NULL, '2026-11-20 10:18:52', '2026-11-20 10:20:49'),
(16, 'App\\Models\\User', 1, 'admin_token', '3d4fd9765809394676c9dcf79fbf6dbb85924d3620dd534b2b97761aa29d3a37', '[\"*\"]', NULL, NULL, '2026-11-27 12:24:27', '2026-11-27 12:24:27');

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

DROP TABLE IF EXISTS `reviews`;
CREATE TABLE IF NOT EXISTS `reviews` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `customer_id` bigint UNSIGNED NOT NULL,
  `master_id` bigint UNSIGNED DEFAULT NULL,
  `rating` smallint UNSIGNED NOT NULL,
  `review` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Pending',
  `approved_at` timestamp NULL DEFAULT NULL,
  `approved_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `reviews_customer_id_foreign` (`customer_id`),
  KEY `reviews_master_id_foreign` (`master_id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `reviews`
--

INSERT INTO `reviews` (`id`, `customer_id`, `master_id`, `rating`, `review`, `status`, `approved_at`, `approved_by`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 24, 4, 5, 'Fantastic precision line up and great customer service.', 'Approved', NULL, NULL, '2026-08-25 11:50:05', '2026-08-25 11:50:05', NULL),
(2, 13, 4, 4, 'Nice shop, very clean environment.', 'Approved', NULL, NULL, '2026-08-25 11:50:05', '2026-08-25 11:50:05', NULL),
(3, 11, 4, 5, 'Fantastic precision line up and great customer service.', 'Approved', NULL, NULL, '2026-08-25 11:50:05', '2026-08-25 11:50:05', NULL),
(4, 13, 4, 4, 'Great haircut! Fast, clean, and very professional.', 'Approved', NULL, NULL, '2026-08-25 11:50:05', '2026-08-25 11:50:05', NULL),
(5, 13, 5, 5, 'Always pristine cuts and friendly atmosphere. 10/10!', 'Approved', NULL, NULL, '2026-08-25 11:50:05', '2026-08-25 11:50:05', NULL),
(6, 17, 5, 4, 'Nice shop, very clean environment.', 'Approved', NULL, NULL, '2026-08-25 11:50:05', '2026-08-25 11:50:05', NULL),
(7, 23, 5, 5, 'Fantastic precision line up and great customer service.', 'Approved', NULL, NULL, '2026-08-25 11:50:05', '2026-08-25 11:50:05', NULL),
(8, 19, 6, 5, 'Always pristine cuts and friendly atmosphere. 10/10!', 'Approved', NULL, NULL, '2026-08-25 11:50:05', '2026-08-25 11:50:05', NULL),
(9, 11, 6, 4, 'Nice shop, very clean environment.', 'Approved', NULL, NULL, '2026-08-25 11:50:05', '2026-08-25 11:50:05', NULL),
(10, 24, 6, 5, 'Always pristine cuts and friendly atmosphere. 10/10!', 'Approved', NULL, NULL, '2026-08-25 11:50:06', '2026-08-25 11:50:06', NULL),
(11, 18, 6, 4, 'Nice shop, very clean environment.', 'Approved', NULL, NULL, '2026-08-25 11:50:06', '2026-08-25 11:50:06', NULL),
(12, 6, NULL, 4, 'te tests', 'Approved', '2026-09-01 09:46:56', 1, '2026-09-01 09:45:50', '2026-09-01 09:46:56', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
CREATE TABLE IF NOT EXISTS `roles` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `roles_slug_unique` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `roles`
--

INSERT INTO `roles` (`id`, `name`, `slug`, `description`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Super Admin', 'super-admin', 'Full system access', 'Active', '2026-08-10 10:43:31', '2026-08-10 10:43:31'),
(2, 'Manager', 'manager', 'Business manager access', 'Active', '2026-08-10 10:43:31', '2026-08-10 10:43:31'),
(3, 'Receptionist', 'receptionist', 'Front-desk receptionist access', 'Active', '2026-08-10 10:43:31', '2026-08-10 10:43:31'),
(4, 'Master', 'master', 'Barber/Master staff access', 'Active', '2026-08-10 10:43:31', '2026-08-10 10:43:31');

-- --------------------------------------------------------

--
-- Table structure for table `role_permissions`
--

DROP TABLE IF EXISTS `role_permissions`;
CREATE TABLE IF NOT EXISTS `role_permissions` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `role_id` bigint UNSIGNED NOT NULL,
  `permission_id` bigint UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `role_permissions_role_id_permission_id_unique` (`role_id`,`permission_id`),
  KEY `role_permissions_permission_id_foreign` (`permission_id`)
) ENGINE=InnoDB AUTO_INCREMENT=71 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `role_permissions`
--

INSERT INTO `role_permissions` (`id`, `role_id`, `permission_id`, `created_at`, `updated_at`) VALUES
(1, 1, 1, NULL, NULL),
(2, 1, 2, NULL, NULL),
(3, 1, 3, NULL, NULL),
(4, 1, 4, NULL, NULL),
(5, 1, 5, NULL, NULL),
(6, 1, 6, NULL, NULL),
(7, 1, 7, NULL, NULL),
(8, 1, 8, NULL, NULL),
(9, 1, 9, NULL, NULL),
(10, 1, 10, NULL, NULL),
(11, 1, 11, NULL, NULL),
(12, 1, 12, NULL, NULL),
(13, 1, 13, NULL, NULL),
(14, 1, 14, NULL, NULL),
(15, 1, 15, NULL, NULL),
(16, 1, 16, NULL, NULL),
(17, 1, 17, NULL, NULL),
(18, 1, 18, NULL, NULL),
(19, 1, 19, NULL, NULL),
(20, 1, 20, NULL, NULL),
(21, 1, 21, NULL, NULL),
(22, 1, 22, NULL, NULL),
(23, 1, 23, NULL, NULL),
(24, 1, 24, NULL, NULL),
(25, 1, 25, NULL, NULL),
(26, 1, 26, NULL, NULL),
(27, 1, 27, NULL, NULL),
(28, 1, 28, NULL, NULL),
(29, 2, 1, NULL, NULL),
(30, 2, 2, NULL, NULL),
(31, 2, 3, NULL, NULL),
(32, 2, 4, NULL, NULL),
(33, 2, 5, NULL, NULL),
(34, 2, 6, NULL, NULL),
(35, 2, 7, NULL, NULL),
(36, 2, 8, NULL, NULL),
(37, 2, 9, NULL, NULL),
(38, 2, 10, NULL, NULL),
(39, 2, 11, NULL, NULL),
(40, 2, 12, NULL, NULL),
(41, 2, 13, NULL, NULL),
(42, 2, 14, NULL, NULL),
(43, 2, 15, NULL, NULL),
(44, 2, 16, NULL, NULL),
(45, 2, 17, NULL, NULL),
(46, 2, 18, NULL, NULL),
(47, 2, 19, NULL, NULL),
(48, 2, 20, NULL, NULL),
(49, 2, 21, NULL, NULL),
(50, 2, 22, NULL, NULL),
(51, 2, 23, NULL, NULL),
(52, 2, 24, NULL, NULL),
(53, 2, 25, NULL, NULL),
(54, 2, 26, NULL, NULL),
(55, 2, 27, NULL, NULL),
(56, 2, 28, NULL, NULL),
(57, 3, 5, NULL, NULL),
(58, 3, 6, NULL, NULL),
(59, 3, 7, NULL, NULL),
(60, 3, 17, NULL, NULL),
(61, 3, 18, NULL, NULL),
(62, 3, 19, NULL, NULL),
(63, 3, 20, NULL, NULL),
(64, 3, 9, NULL, NULL),
(65, 3, 21, NULL, NULL),
(66, 3, 22, NULL, NULL),
(67, 4, 17, NULL, NULL),
(68, 4, 19, NULL, NULL),
(69, 4, 5, NULL, NULL),
(70, 4, 9, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `services`
--

DROP TABLE IF EXISTS `services`;
CREATE TABLE IF NOT EXISTS `services` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `duration_minutes` int NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `buffer_minutes` int NOT NULL DEFAULT '0',
  `description` text COLLATE utf8mb4_unicode_ci,
  `photo` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `display_order` int NOT NULL DEFAULT '0',
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Active',
  `created_by` bigint UNSIGNED DEFAULT NULL,
  `updated_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `services_slug_unique` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `services`
--

INSERT INTO `services` (`id`, `name`, `slug`, `duration_minutes`, `price`, `buffer_minutes`, `description`, `photo`, `display_order`, `status`, `created_by`, `updated_by`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'Classic Haircut', 'classic-haircut', 30, '40.00', 5, 'Precision haircut including shampoo, hot towel neck shave, and style.', '/images/img_1.jpg', 1, 'Active', NULL, 1, '2026-08-10 10:43:39', '2026-08-25 12:00:09', NULL),
(2, 'Beard Trim & Sculpting', 'beard-trim-sculpting', 20, '25.00', 5, 'Expert beard shaping, razor line-up, conditioning oil, and hot towel service.', '/images/img_2.jpg', 2, 'Active', NULL, NULL, '2026-08-10 10:43:40', '2026-08-10 10:43:40', NULL),
(3, 'Haircut + Beard Trim', 'haircut-beard-trim', 45, '55.00', 10, 'The ultimate combo: custom haircut with full beard sculpting and hot towel treatment.', '/images/img_3.jpg', 3, 'Active', NULL, NULL, '2026-08-10 10:43:40', '2026-08-25 08:35:02', NULL),
(4, 'Luxury Hot Towel Shave', 'luxury-hot-towel-shave', 40, '45.00', 5, 'Traditional straight razor shave with essential oils, multi-stage hot towels, and moisturizing balm.', '/images/img_4.jpg', 4, 'Active', NULL, 1, '2026-08-10 10:43:40', '2026-08-25 08:35:02', NULL),
(5, 'Kids Haircut (Under 12)', 'kids-haircut', 25, '25.00', 5, 'Gentle and stylish haircut tailored for kids under 12 years old.', '/images/img_5.jpg', 5, 'Active', NULL, 1, '2026-08-10 10:43:40', '2026-08-25 08:35:02', NULL),
(6, 'test', 'test-431', 35, '40.00', 5, NULL, NULL, 3, 'Active', 1, 1, '2026-08-10 12:02:51', '2026-08-25 08:35:02', '2026-08-25 08:35:02');

-- --------------------------------------------------------

--
-- Table structure for table `settings`
--

DROP TABLE IF EXISTS `settings`;
CREATE TABLE IF NOT EXISTS `settings` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `setting_key` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `setting_value` text COLLATE utf8mb4_unicode_ci,
  `setting_type` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'string',
  `description` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_public` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `settings_setting_key_unique` (`setting_key`)
) ENGINE=InnoDB AUTO_INCREMENT=34 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `settings`
--

INSERT INTO `settings` (`id`, `setting_key`, `setting_value`, `setting_type`, `description`, `is_public`, `created_at`, `updated_at`) VALUES
(1, 'business_name', 'The Finallook Barber Shop', 'string', 'Business Name', 1, '2026-08-10 10:43:43', '2026-09-01 09:10:19'),
(2, 'business_logo', '/images/logo.png', 'string', 'Business Logo Path', 1, '2026-08-10 10:43:43', '2026-09-01 09:10:19'),
(3, 'timezone', 'America/Vancouver', 'string', 'Business Timezone', 1, '2026-08-10 10:43:43', '2026-09-01 09:10:19'),
(4, 'currency', '$', 'string', 'Currency Symbol', 1, '2026-08-10 10:43:43', '2026-09-01 09:10:19'),
(5, 'business_phone', '(236) 869-0052', 'string', 'Contact Phone Number', 1, '2026-08-10 10:43:43', '2026-09-01 09:35:02'),
(6, 'business_email', 'jazzpritsingh@gmail.com', 'string', 'Contact Email Address', 1, '2026-08-10 10:43:43', '2026-09-01 09:10:19'),
(7, 'business_address', '123 Granville Street, Vancouver, BC V6B 2W6', 'string', 'Business Address', 1, '2026-08-10 10:43:43', '2026-09-01 09:35:02'),
(8, 'business_city', 'Vancouver', 'string', 'City', 1, '2026-08-10 10:43:43', '2026-09-01 09:10:20'),
(9, 'business_province', 'BC', 'string', 'Province/State', 1, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(10, 'business_postal_code', 'V6B 2W6', 'string', 'Postal Code', 1, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(11, 'business_country', 'Canada', 'string', 'Country', 1, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(12, 'google_maps_url', 'https://maps.google.com', 'string', 'Google Maps URL', 1, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(13, 'facebook_url', 'https://facebook.com/finallookbarber', 'string', 'Facebook Page URL', 1, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(14, 'instagram_url', 'https://instagram.com/finallookbarber', 'string', 'Instagram Profile URL', 1, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(15, 'tiktok_url', 'https://tiktok.com/@finallookbarber', 'string', 'TikTok Profile URL', 1, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(16, 'appointment_booking_enabled', '1', 'boolean', 'Enable Online Appointment Booking', 1, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(17, 'minimum_booking_notice_hours', '2', 'integer', 'Minimum Booking Notice (Hours)', 1, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(18, 'maximum_booking_days', '60', 'integer', 'Maximum Booking Days in Advance', 1, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(19, 'cancellation_allowed', '1', 'boolean', 'Allow Customer Cancellation', 1, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(20, 'cancellation_notice_hours', '4', 'integer', 'Cancellation Notice Required (Hours)', 1, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(21, 'default_buffer_minutes', '5', 'integer', 'Default Appointment Buffer (Minutes)', 1, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(22, 'smtp_host', 'smtp.mailtrap.io', 'string', 'SMTP Host', 0, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(23, 'smtp_port', '2525', 'integer', 'SMTP Port', 0, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(24, 'smtp_username', NULL, 'string', 'SMTP Username', 0, '2026-08-10 10:43:44', '2026-09-01 09:10:20'),
(25, 'smtp_password', NULL, 'string', 'SMTP Password', 0, '2026-08-10 10:43:45', '2026-09-01 09:10:21'),
(26, 'smtp_encryption', 'tls', 'string', 'SMTP Encryption', 0, '2026-08-10 10:43:45', '2026-09-01 09:10:21'),
(27, 'mail_from_address', 'booking@finallookbarbers.com', 'string', 'From Email Address', 1, '2026-08-10 10:43:45', '2026-09-01 09:10:21'),
(28, 'mail_from_name', 'The Finallook Barber Shop', 'string', 'From Email Name', 1, '2026-08-10 10:43:45', '2026-09-01 09:10:21'),
(29, 'store_name', 'The Finallook Barber Shop', 'string', NULL, 1, '2026-09-01 09:35:02', '2026-09-01 09:35:02'),
(30, 'store_address', '123 Granville Street, Vancouver, BC V6B 2W6', 'string', NULL, 1, '2026-09-01 09:35:02', '2026-09-01 09:35:02'),
(31, 'store_phone', '(236) 869-0052', 'string', NULL, 1, '2026-09-01 09:35:02', '2026-09-01 09:35:02'),
(32, 'info_email', 'jazzpritsingh@gmail.com', 'string', NULL, 1, '2026-09-01 09:35:02', '2026-09-01 09:35:02'),
(33, 'admin_email', 'admin@barbershop.com', 'string', NULL, 1, '2026-09-01 09:35:02', '2026-09-01 09:35:02');

-- --------------------------------------------------------

--
-- Table structure for table `store_days`
--

DROP TABLE IF EXISTS `store_days`;
CREATE TABLE IF NOT EXISTS `store_days` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `owner_type` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner_id` bigint UNSIGNED DEFAULT NULL,
  `type` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `from_date` date NOT NULL,
  `to_date` date NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Active',
  `created_by` bigint UNSIGNED DEFAULT NULL,
  `updated_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `store_days_owner_id_foreign` (`owner_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `store_days`
--

INSERT INTO `store_days` (`id`, `owner_type`, `owner_id`, `type`, `from_date`, `to_date`, `description`, `status`, `created_by`, `updated_by`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'MASTER', 5, 'MULTIPLE', '2026-08-27', '2026-09-05', NULL, 'Active', 1, NULL, '2026-08-25 11:57:32', '2026-08-25 11:57:32', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `store_working_hours`
--

DROP TABLE IF EXISTS `store_working_hours`;
CREATE TABLE IF NOT EXISTS `store_working_hours` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `day_of_week` smallint UNSIGNED NOT NULL,
  `is_open` tinyint(1) NOT NULL DEFAULT '1',
  `opening_time` time NOT NULL DEFAULT '09:00:00',
  `closing_time` time NOT NULL DEFAULT '18:00:00',
  `created_by` bigint UNSIGNED DEFAULT NULL,
  `updated_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `store_working_hours_day_of_week_unique` (`day_of_week`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `store_working_hours`
--

INSERT INTO `store_working_hours` (`id`, `day_of_week`, `is_open`, `opening_time`, `closing_time`, `created_by`, `updated_by`, `created_at`, `updated_at`) VALUES
(1, 0, 0, '09:00:00', '18:00:00', NULL, 1, '2026-08-10 10:43:41', '2026-09-01 09:36:08'),
(2, 1, 1, '09:00:00', '21:00:00', NULL, 1, '2026-08-10 10:43:41', '2026-08-25 08:11:47'),
(3, 2, 1, '09:00:00', '18:00:00', NULL, 1, '2026-08-10 10:43:41', '2026-08-25 11:51:34'),
(4, 3, 1, '09:00:00', '18:00:00', NULL, 1, '2026-08-10 10:43:41', '2026-08-25 08:11:47'),
(5, 4, 1, '09:00:00', '20:00:00', NULL, 1, '2026-08-10 10:43:41', '2026-08-25 08:11:47'),
(6, 5, 1, '09:00:00', '20:00:00', NULL, 1, '2026-08-10 10:43:41', '2026-08-25 08:11:47'),
(7, 6, 1, '09:00:00', '16:00:00', NULL, 1, '2026-08-10 10:43:41', '2026-09-01 09:36:25');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT,
  `role_id` bigint UNSIGNED DEFAULT NULL,
  `first_name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `password` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `photo` mediumtext COLLATE utf8mb4_unicode_ci,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Active',
  `last_login_at` timestamp NULL DEFAULT NULL,
  `created_by` bigint UNSIGNED DEFAULT NULL,
  `updated_by` bigint UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`),
  KEY `users_role_id_foreign` (`role_id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `role_id`, `first_name`, `last_name`, `email`, `phone`, `password`, `photo`, `status`, `last_login_at`, `created_by`, `updated_by`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 1, 'Super', 'Admin', 'admin@barbershop.com', '604-555-0001', '$2y$12$2RSts6qP.qJIX.q8DXswDOA676w0wE71OVNTrtXsVadwSlvnPynGa', NULL, 'Active', '2026-11-27 12:24:27', NULL, NULL, '2026-08-10 10:43:38', '2026-11-27 12:24:27', NULL),
(2, 2, 'John', 'Manager', 'manager@barbershop.com', '604-555-0002', '$2y$12$zLkngR.q46x.otlnwl0pROLhkbIa2/VL.ORpo0u5QrbiC1iP/dmzu', NULL, 'Active', NULL, NULL, NULL, '2026-08-10 10:43:38', '2026-08-11 07:56:27', '2026-08-11 07:56:27'),
(3, 3, 'Jane', 'Smith', 'receptionist@barbershop.com', '604-555-0003', '$2y$12$.mnsDqCLPlLuy3snZEPf1uS7LwWDVEB3wSrWQkkSxoeS.m0XXsfBq', NULL, 'Active', NULL, NULL, NULL, '2026-08-10 10:43:38', '2026-08-11 07:56:25', '2026-08-11 07:56:25'),
(4, 4, 'Mike', 'Brown', 'mike@barbershop.com', '604-555-1001', '$2y$12$kjPCapI.IfZ/YtTsjpnSx.6G/ldjX3XP1.3xgF//T30MMR50MD4Wy', '/images/person_1.jpg', 'Active', NULL, NULL, NULL, '2026-08-10 10:43:39', '2026-08-25 11:59:15', '2026-08-25 11:59:15'),
(5, 4, 'David', 'Singh', 'david@barbershop.com', '604-555-1002', '$2y$12$DznZoezhwdaMs4ZdM6Plu.esAnauOG0NPK92/DF5EBQBUHwnKaoqi', 'data:image/jpeg;base64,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', 'Active', NULL, NULL, 1, '2026-08-10 10:43:39', '2026-09-01 11:27:52', NULL);
INSERT INTO `users` (`id`, `role_id`, `first_name`, `last_name`, `email`, `phone`, `password`, `photo`, `status`, `last_login_at`, `created_by`, `updated_by`, `created_at`, `updated_at`, `deleted_at`) VALUES
(6, 4, 'Alexaa', 'Rivera', 'alex@barbershop.com', '604-555-1003', '$2y$12$wNspb6IDnnYlGXgb2Ws3DeEAGfe6SG3PQQVyxLInDoGUw28nSjmVi', 'data:image/jpeg;base64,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', 'Active', NULL, NULL, 1, '2026-08-10 10:43:39', '2026-09-01 11:25:48', NULL),
(7, 2, 'Jaspreet', 'Ramana', 'preet.ramana@gmail.com', '2368690052', '$2y$12$uFzDyEPNfrcpDdATn/oh9O1ANzcX.IUvcn0djSbXBbw.4hOLMECnS', NULL, 'Active', NULL, 1, 1, '2026-08-11 08:29:04', '2026-08-11 08:29:29', NULL),
(8, 3, 'Jaspreet', 'Singh', 'reception@barbershop.com', NULL, '$2y$12$rDLYlFyXg2hAIXGerUyQO.ldgBRXBGF1IkZIGTqdmJ7kKgPKUVaAu', NULL, 'Active', NULL, 1, 1, '2026-08-25 08:28:58', '2026-08-25 08:29:31', NULL),
(9, 4, 'Jaspreet', 'Ramana', 'barber3@barbershop.com', '2368690052', '$2y$12$3V3u4aaLU6uv09JjtbS3.uyS2lMkz1zB5BtXMIYGtDdEWhbN2IcyC', NULL, 'Active', NULL, 1, NULL, '2026-09-01 10:06:41', '2026-09-01 10:06:41', NULL);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `appointments`
--
ALTER TABLE `appointments`
  ADD CONSTRAINT `appointments_customer_id_foreign` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `appointments_master_id_foreign` FOREIGN KEY (`master_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `appointment_services`
--
ALTER TABLE `appointment_services`
  ADD CONSTRAINT `appointment_services_appointment_id_foreign` FOREIGN KEY (`appointment_id`) REFERENCES `appointments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `appointment_services_service_id_foreign` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `contact_messages`
--
ALTER TABLE `contact_messages`
  ADD CONSTRAINT `contact_messages_replied_by_foreign` FOREIGN KEY (`replied_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `master_profiles`
--
ALTER TABLE `master_profiles`
  ADD CONSTRAINT `master_profiles_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `master_services`
--
ALTER TABLE `master_services`
  ADD CONSTRAINT `master_services_master_id_foreign` FOREIGN KEY (`master_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `master_services_service_id_foreign` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `master_working_hours`
--
ALTER TABLE `master_working_hours`
  ADD CONSTRAINT `master_working_hours_master_id_foreign` FOREIGN KEY (`master_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_customer_id_foreign` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reviews_master_id_foreign` FOREIGN KEY (`master_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `role_permissions`
--
ALTER TABLE `role_permissions`
  ADD CONSTRAINT `role_permissions_permission_id_foreign` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `role_permissions_role_id_foreign` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `store_days`
--
ALTER TABLE `store_days`
  ADD CONSTRAINT `store_days_owner_id_foreign` FOREIGN KEY (`owner_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_role_id_foreign` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
