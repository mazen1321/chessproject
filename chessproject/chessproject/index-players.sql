-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: May 24, 2024 at 04:18 PM
-- Server version: 5.7.40
-- PHP Version: 8.2.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `chessplayers`
--

-- --------------------------------------------------------

--
-- Table structure for table `chess_players`
--

DROP TABLE IF EXISTS `chess_players`;
CREATE TABLE IF NOT EXISTS `chess_players` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `nationality` varchar(50) NOT NULL,
  `date_of_birth` date NOT NULL,
  `rating` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=9 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `chess_players`
--

INSERT INTO `chess_players` (`id`, `name`, `nationality`, `date_of_birth`, `rating`) VALUES
(1, 'Hikaru Nakamura', 'USA', '1987-12-09', 2789),
(2, 'Fabiano Caruana', 'USA', '1992-07-30', 2804),
(3, 'Ian Nepomniachtchi', 'Russia', '1990-07-14', 2775),
(4, 'Dommaraju Gukesh', 'India', '2006-05-29', 2730),
(5, 'Alireza Firouzja', 'France', '2003-06-18', 2759),
(6, 'Praggnanandhaa', 'India', '2005-08-10', 2710),
(7, 'Vidit Gujrathi', 'India', '1994-10-24', 2726),
(8, 'Nijat Abasov', 'Azerbaijan', '1995-05-14', 2653);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
