-- MySQL dump 10.13  Distrib 9.3.0, for macos15.2 (arm64)
--
-- Host: localhost    Database: car
-- ------------------------------------------------------
-- Server version	9.3.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `car_brands`
--

DROP TABLE IF EXISTS `car_brands`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `car_brands` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_car_brands_name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `car_brands`
--

LOCK TABLES `car_brands` WRITE;
/*!40000 ALTER TABLE `car_brands` DISABLE KEYS */;
INSERT INTO `car_brands` VALUES (1,'Toyota',1,'2026-11-22 19:06:15','2026-11-22 19:06:15'),(2,'Honda',1,'2026-11-22 19:06:15','2026-11-22 19:06:15'),(3,'Ford',1,'2026-11-22 19:06:15','2026-11-22 19:06:15'),(4,'Isuzu',1,'2026-11-22 19:06:15','2026-11-22 19:06:15'),(5,'Mitsubishi',1,'2026-11-22 19:06:15','2026-11-22 19:06:15'),(6,'Nissan',1,'2026-11-22 19:06:15','2026-11-22 19:06:15'),(7,'Mazda',1,'2026-11-22 19:06:15','2026-11-22 19:06:15');
/*!40000 ALTER TABLE `car_brands` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `car_histories`
--

DROP TABLE IF EXISTS `car_histories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `car_histories` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `carId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `action` enum('CREATE','UPDATE','DELETE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `oldData` json DEFAULT NULL,
  `newData` json DEFAULT NULL,
  `performedById` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `performedBySnapshot` json NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `car_histories_carId_createdAt_idx` (`carId`,`createdAt`),
  KEY `car_histories_performedById_idx` (`performedById`),
  CONSTRAINT `car_histories_carId_fkey` FOREIGN KEY (`carId`) REFERENCES `cars` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `car_histories_performedById_fkey` FOREIGN KEY (`performedById`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `car_histories`
--

LOCK TABLES `car_histories` WRITE;
/*!40000 ALTER TABLE `car_histories` DISABLE KEYS */;
INSERT INTO `car_histories` VALUES ('4e9f3a1f-64c8-4d9b-a03f-afc7ad1a0896','1a8ea1f9-a260-4bf1-8745-78a7e1fcdf77','CREATE',NULL,'{\"id\": \"1a8ea1f9-a260-4bf1-8745-78a7e1fcdf77\", \"note\": null, \"brand\": \"Ford\", \"model\": \"Ranger\", \"licensePlate\": \"กข-1234\"}','2f177708-e66a-11f1-b262-6ce434550e46','{\"id\": \"2f177708-e66a-11f1-b262-6ce434550e46\", \"name\": \"Panu Buchatragool\", \"role\": \"ADMIN\", \"employeeCode\": \"EMP001\"}','2026-11-22 21:16:07.636');
/*!40000 ALTER TABLE `car_histories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `car_models`
--

DROP TABLE IF EXISTS `car_models`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `car_models` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_car_models_name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `car_models`
--

LOCK TABLES `car_models` WRITE;
/*!40000 ALTER TABLE `car_models` DISABLE KEYS */;
INSERT INTO `car_models` VALUES (1,'Vios',1,'2026-11-22 19:06:21','2026-11-22 19:06:21'),(2,'Yaris',1,'2026-11-22 19:06:21','2026-11-22 19:06:21'),(3,'Camry',1,'2026-11-22 19:06:21','2026-11-22 19:06:21'),(4,'Civic',1,'2026-11-22 19:06:21','2026-11-22 19:06:21'),(5,'Accord',1,'2026-11-22 19:06:21','2026-11-22 19:06:21'),(6,'Ranger',1,'2026-11-22 19:06:21','2026-11-22 19:06:21'),(7,'D-Max',1,'2026-11-22 19:06:21','2026-11-22 19:06:21'),(8,'Triton',1,'2026-11-22 19:06:21','2026-11-22 19:06:21'),(9,'Navara',1,'2026-11-22 19:06:21','2026-11-22 19:06:21'),(10,'CX-5',1,'2026-11-22 19:06:21','2026-11-22 19:06:21');
/*!40000 ALTER TABLE `car_models` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cars`
--

DROP TABLE IF EXISTS `cars`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cars` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `licensePlate` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `provinceId` int NOT NULL,
  `brand` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `model` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `note` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `updatedById` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `deletedAt` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_cars_licensePlate_provinceId` (`licensePlate`,`provinceId`),
  KEY `cars_deletedAt_idx` (`deletedAt`),
  KEY `cars_brand_idx` (`brand`),
  KEY `cars_createdById_fkey` (`createdById`),
  KEY `cars_updatedById_fkey` (`updatedById`),
  KEY `fk_cars_province` (`provinceId`),
  CONSTRAINT `cars_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `cars_updatedById_fkey` FOREIGN KEY (`updatedById`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_cars_province` FOREIGN KEY (`provinceId`) REFERENCES `provinces` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cars`
--

LOCK TABLES `cars` WRITE;
/*!40000 ALTER TABLE `cars` DISABLE KEYS */;
INSERT INTO `cars` VALUES ('1a8ea1f9-a260-4bf1-8745-78a7e1fcdf77','กข-1234',1,'Ford','Ranger',NULL,'2f177708-e66a-11f1-b262-6ce434550e46','2f177708-e66a-11f1-b262-6ce434550e46',NULL,'2026-11-22 21:16:07.627','2026-11-22 21:16:07.627');
/*!40000 ALTER TABLE `cars` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `departments`
--

DROP TABLE IF EXISTS `departments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `departments` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `code` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `departments_code_key` (`code`),
  UNIQUE KEY `departments_name_key` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `departments`
--

LOCK TABLES `departments` WRITE;
/*!40000 ALTER TABLE `departments` DISABLE KEYS */;
INSERT INTO `departments` VALUES ('2f1468a6-e66a-11f1-b262-6ce434550e46','SD','Software Development','2026-11-22 18:45:15.619','2026-11-22 18:45:15.619');
/*!40000 ALTER TABLE `departments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `positions`
--

DROP TABLE IF EXISTS `positions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `positions` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `code` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `positions_code_key` (`code`),
  UNIQUE KEY `positions_name_key` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `positions`
--

LOCK TABLES `positions` WRITE;
/*!40000 ALTER TABLE `positions` DISABLE KEYS */;
INSERT INTO `positions` VALUES ('2f166502-e66a-11f1-b262-6ce434550e46','SD_DEVELOPER','Software Developer','2026-11-22 18:45:15.624','2026-11-22 18:45:15.624');
/*!40000 ALTER TABLE `positions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `provinces`
--

DROP TABLE IF EXISTS `provinces`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `provinces` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nameTh` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nameEn` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_provinces_nameTh` (`nameTh`)
) ENGINE=InnoDB AUTO_INCREMENT=78 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `provinces`
--

LOCK TABLES `provinces` WRITE;
/*!40000 ALTER TABLE `provinces` DISABLE KEYS */;
INSERT INTO `provinces` VALUES (1,'กรุงเทพมหานคร','Bangkok',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(2,'กระบี่','Krabi',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(3,'กาญจนบุรี','Kanchanaburi',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(4,'กาฬสินธุ์','Kalasin',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(5,'กำแพงเพชร','Kamphaeng Phet',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(6,'ขอนแก่น','Khon Kaen',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(7,'จันทบุรี','Chanthaburi',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(8,'ฉะเชิงเทรา','Chachoengsao',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(9,'ชลบุรี','Chon Buri',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(10,'ชัยนาท','Chai Nat',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(11,'ชัยภูมิ','Chaiyaphum',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(12,'ชุมพร','Chumphon',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(13,'เชียงราย','Chiang Rai',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(14,'เชียงใหม่','Chiang Mai',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(15,'ตรัง','Trang',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(16,'ตราด','Trat',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(17,'ตาก','Tak',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(18,'นครนายก','Nakhon Nayok',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(19,'นครปฐม','Nakhon Pathom',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(20,'นครพนม','Nakhon Phanom',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(21,'นครราชสีมา','Nakhon Ratchasima',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(22,'นครศรีธรรมราช','Nakhon Si Thammarat',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(23,'นครสวรรค์','Nakhon Sawan',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(24,'นนทบุรี','Nonthaburi',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(25,'นราธิวาส','Narathiwat',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(26,'น่าน','Nan',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(27,'บึงกาฬ','Bueng Kan',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(28,'บุรีรัมย์','Buri Ram',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(29,'ปทุมธานี','Pathum Thani',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(30,'ประจวบคีรีขันธ์','Prachuap Khiri Khan',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(31,'ปราจีนบุรี','Prachin Buri',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(32,'ปัตตานี','Pattani',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(33,'พระนครศรีอยุธยา','Phra Nakhon Si Ayutthaya',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(34,'พะเยา','Phayao',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(35,'พังงา','Phang Nga',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(36,'พิจิตร','Phichit',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(37,'พิษณุโลก','Phitsanulok',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(38,'เพชรบุรี','Phetchaburi',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(39,'เพชรบูรณ์','Phetchabun',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(40,'แพร่','Phrae',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(41,'พัทลุง','Phatthalung',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(42,'ภูเก็ต','Phuket',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(43,'มหาสารคาม','Maha Sarakham',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(44,'มุกดาหาร','Mukdahan',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(45,'แม่ฮ่องสอน','Mae Hong Son',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(46,'ยโสธร','Yasothon',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(47,'ยะลา','Yala',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(48,'ร้อยเอ็ด','Roi Et',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(49,'ระนอง','Ranong',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(50,'ระยอง','Rayong',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(51,'ราชบุรี','Ratchaburi',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(52,'ลพบุรี','Lop Buri',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(53,'ลำปาง','Lampang',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(54,'ลำพูน','Lamphun',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(55,'เลย','Loei',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(56,'ศรีสะเกษ','Sisaket',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(57,'สกลนคร','Sakon Nakhon',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(58,'สงขลา','Songkhla',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(59,'สตูล','Satun',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(60,'สมุทรปราการ','Samut Prakan',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(61,'สมุทรสงคราม','Samut Songkhram',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(62,'สมุทรสาคร','Samut Sakhon',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(63,'สระแก้ว','Sa Kaeo',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(64,'สระบุรี','Saraburi',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(65,'สิงห์บุรี','Sing Buri',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(66,'สุโขทัย','Sukhothai',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(67,'สุพรรณบุรี','Suphan Buri',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(68,'สุราษฎร์ธานี','Surat Thani',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(69,'สุรินทร์','Surin',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(70,'หนองคาย','Nong Khai',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(71,'หนองบัวลำภู','Nong Bua Lamphu',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(72,'อ่างทอง','Ang Thong',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(73,'อำนาจเจริญ','Amnat Charoen',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(74,'อุดรธานี','Udon Thani',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(75,'อุตรดิตถ์','Uttaradit',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(76,'อุทัยธานี','Uthai Thani',1,'2026-11-22 19:23:06','2026-11-22 19:23:06'),(77,'อุบลราชธานี','Ubon Ratchathani',1,'2026-11-22 19:23:06','2026-11-22 19:23:06');
/*!40000 ALTER TABLE `provinces` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `employeeCode` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `passwordHash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('ADMIN','STAFF') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'STAFF',
  `departmentId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `positionId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_employeeCode_key` (`employeeCode`),
  UNIQUE KEY `users_email_key` (`email`),
  KEY `users_departmentId_idx` (`departmentId`),
  KEY `users_positionId_idx` (`positionId`),
  CONSTRAINT `users_departmentId_fkey` FOREIGN KEY (`departmentId`) REFERENCES `departments` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `users_positionId_fkey` FOREIGN KEY (`positionId`) REFERENCES `positions` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES ('2f177708-e66a-11f1-b262-6ce434550e46','EMP001','Panu Buchatragool','admin@test.com','$2b$12$dOoyDpFK7q2gzNaGEzN4dO0V6E8p16zdtNPjn19Y98X9Sz/4Popba','ADMIN','2f1468a6-e66a-11f1-b262-6ce434550e46','2f166502-e66a-11f1-b262-6ce434550e46','2026-11-22 18:45:16.583','2026-11-22 18:45:16.583'),('6aa30664-e66c-11f1-b262-6ce434550e46','EMP002','Staff Test','staff@test.com','$2b$12$dOoyDpFK7q2gzNaGEzN4dO0V6E8p16zdtNPjn19Y98X9Sz/4Popba','STAFF','2f1468a6-e66a-11f1-b262-6ce434550e46','2f166502-e66a-11f1-b262-6ce434550e46','2026-11-22 19:01:14.511','2026-11-22 19:01:14.511');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'car'
--

--
-- Dumping routines for database 'car'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-22 22:39:54
