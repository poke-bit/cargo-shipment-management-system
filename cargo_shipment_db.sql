-- ============================================================
-- CARGO SHIPMENT MANAGEMENT SYSTEM
-- DBMS PROJECT BASED LEARNING (PBL)
-- COMPLETE MYSQL SOURCE CODE
-- ============================================================

-- DATABASE CREATION
CREATE DATABASE IF NOT EXISTS CargoShipmentDB;
USE CargoShipmentDB;

-- RESET PROJECT OBJECTS
SET FOREIGN_KEY_CHECKS = 0;

DROP VIEW IF EXISTS Customer_Payments;
DROP VIEW IF EXISTS Shipment_Details;
DROP VIEW IF EXISTS Shipment_Report;

DROP PROCEDURE IF EXISTS GetShipment;
DROP PROCEDURE IF EXISTS AddCustomer;
DROP PROCEDURE IF EXISTS UpdateShipmentStatus;

DROP TRIGGER IF EXISTS UpdateShipmentAfterDelivery;
DROP TRIGGER IF EXISTS ValidateCargoWeight;

DROP TABLE IF EXISTS Deliveries;
DROP TABLE IF EXISTS Payments;
DROP TABLE IF EXISTS Shipment_Tracking;
DROP TABLE IF EXISTS Shipments;
DROP TABLE IF EXISTS Cargo;
DROP TABLE IF EXISTS Locations;
DROP TABLE IF EXISTS Vehicles;
DROP TABLE IF EXISTS Employees;
DROP TABLE IF EXISTS Customers;

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- 1. CUSTOMERS TABLE
-- ============================================================
CREATE TABLE Customers (
    customer_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(15) NOT NULL,
    address VARCHAR(255),
    registration_date DATE DEFAULT (CURRENT_DATE)
);

-- ============================================================
-- 2. EMPLOYEES TABLE
-- ============================================================
CREATE TABLE Employees (
    employee_id INT AUTO_INCREMENT PRIMARY KEY,
    employee_name VARCHAR(100) NOT NULL,
    designation VARCHAR(50),
    phone VARCHAR(15),
    salary DECIMAL(10,2),
    hire_date DATE
);

-- ============================================================
-- 3. VEHICLES TABLE
-- ============================================================
CREATE TABLE Vehicles (
    vehicle_id INT AUTO_INCREMENT PRIMARY KEY,
    vehicle_number VARCHAR(20) UNIQUE NOT NULL,
    vehicle_type VARCHAR(50),
    capacity_kg DECIMAL(10,2),
    availability_status ENUM(
        'Available',
        'In Transit',
        'Maintenance'
    ) DEFAULT 'Available'
);

-- ============================================================
-- 4. LOCATIONS TABLE
-- ============================================================
CREATE TABLE Locations (
    location_id INT AUTO_INCREMENT PRIMARY KEY,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100),
    country VARCHAR(100),
    postal_code VARCHAR(15)
);

-- ============================================================
-- 5. CARGO TABLE
-- ============================================================
CREATE TABLE Cargo (
    cargo_id INT AUTO_INCREMENT PRIMARY KEY,
    cargo_name VARCHAR(100) NOT NULL,
    cargo_type VARCHAR(50),
    weight_kg DECIMAL(10,2) NOT NULL,
    quantity INT DEFAULT 1,
    description TEXT,
    CHECK (weight_kg > 0),
    CHECK (quantity > 0)
);

-- ============================================================
-- 6. SHIPMENTS TABLE
-- ============================================================
CREATE TABLE Shipments (
    shipment_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    cargo_id INT NOT NULL,
    employee_id INT,
    vehicle_id INT,
    source_location INT NOT NULL,
    destination_location INT NOT NULL,
    booking_date DATE NOT NULL,
    expected_delivery DATE,
    shipment_status ENUM(
        'Booked',
        'Picked Up',
        'In Transit',
        'Out for Delivery',
        'Delivered',
        'Cancelled'
    ) DEFAULT 'Booked',
    shipping_cost DECIMAL(10,2) NOT NULL,

    FOREIGN KEY (customer_id)
        REFERENCES Customers(customer_id),
    FOREIGN KEY (cargo_id)
        REFERENCES Cargo(cargo_id),
    FOREIGN KEY (employee_id)
        REFERENCES Employees(employee_id),
    FOREIGN KEY (vehicle_id)
        REFERENCES Vehicles(vehicle_id),
    FOREIGN KEY (source_location)
        REFERENCES Locations(location_id),
    FOREIGN KEY (destination_location)
        REFERENCES Locations(location_id),

    CHECK (shipping_cost >= 0),
    CHECK (source_location <> destination_location)
);

-- ============================================================
-- 7. SHIPMENT TRACKING TABLE
-- ============================================================
CREATE TABLE Shipment_Tracking (
    tracking_id INT AUTO_INCREMENT PRIMARY KEY,
    shipment_id INT NOT NULL,
    current_location INT NOT NULL,
    status VARCHAR(50) NOT NULL,
    tracking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    remarks TEXT,

    FOREIGN KEY (shipment_id)
        REFERENCES Shipments(shipment_id),
    FOREIGN KEY (current_location)
        REFERENCES Locations(location_id)
);

-- ============================================================
-- 8. PAYMENTS TABLE
-- ============================================================
CREATE TABLE Payments (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    shipment_id INT NOT NULL,
    payment_date DATE,
    amount DECIMAL(10,2) NOT NULL,
    payment_method ENUM(
        'Cash',
        'UPI',
        'Card',
        'Bank Transfer'
    ),
    payment_status ENUM(
        'Pending',
        'Paid',
        'Failed',
        'Refunded'
    ) DEFAULT 'Pending',

    FOREIGN KEY (shipment_id)
        REFERENCES Shipments(shipment_id),
    CHECK (amount >= 0)
);

-- ============================================================
-- 9. DELIVERIES TABLE
-- ============================================================
CREATE TABLE Deliveries (
    delivery_id INT AUTO_INCREMENT PRIMARY KEY,
    shipment_id INT NOT NULL UNIQUE,
    delivery_date DATE,
    received_by VARCHAR(100),
    delivery_status ENUM(
        'Pending',
        'Successful',
        'Failed'
    ) DEFAULT 'Pending',
    remarks TEXT,

    FOREIGN KEY (shipment_id)
        REFERENCES Shipments(shipment_id)
);

-- ============================================================
-- INSERT SAMPLE CUSTOMERS
-- ============================================================
INSERT INTO Customers
(customer_name, email, phone, address)
VALUES
('Rahul Sharma','rahul@gmail.com','9876543210','Hyderabad'),
('Priya Reddy','priya@gmail.com','9876543211','Bangalore'),
('Arjun Kumar','arjun@gmail.com','9876543212','Chennai'),
('Sneha Patel','sneha@gmail.com','9876543213','Mumbai'),
('Vikram Singh','vikram@gmail.com','9876543214','Delhi'),
('Aditya Rao','aditya@gmail.com','9876543215','Pune');

-- ============================================================
-- INSERT EMPLOYEES
-- ============================================================
INSERT INTO Employees
(employee_name, designation, phone, salary, hire_date)
VALUES
('Amit Verma','Manager','9000000001',45000,'2023-01-10'),
('Kiran Rao','Delivery Agent','9000000002',25000,'2023-05-15'),
('Suresh Kumar','Logistics Officer','9000000003',30000,'2024-02-20'),
('Manoj Das','Driver','9000000004',22000,'2024-06-10');

-- ============================================================
-- INSERT VEHICLES
-- ============================================================
INSERT INTO Vehicles
(vehicle_number, vehicle_type, capacity_kg)
VALUES
('TS09AB1234','Truck',5000),
('KA05CD5678','Mini Truck',2000),
('TN10EF9012','Container Truck',10000),
('MH12GH3456','Van',1000);

-- ============================================================
-- INSERT LOCATIONS
-- ============================================================
INSERT INTO Locations
(city,state,country,postal_code)
VALUES
('Hyderabad','Telangana','India','500001'),
('Bangalore','Karnataka','India','560001'),
('Chennai','Tamil Nadu','India','600001'),
('Mumbai','Maharashtra','India','400001'),
('Delhi','Delhi','India','110001'),
('Pune','Maharashtra','India','411001');

-- ============================================================
-- INSERT CARGO
-- ============================================================
INSERT INTO Cargo
(cargo_name,cargo_type,weight_kg,quantity,description)
VALUES
('Electronics','Fragile',200,10,'Electronic equipment'),
('Furniture','Heavy',500,5,'Office furniture'),
('Clothing','General',100,50,'Garments'),
('Machinery','Industrial',1500,2,'Industrial machines'),
('Books','General',80,100,'Educational books'),
('Medical Equipment','Fragile',300,4,'Hospital equipment');

-- ============================================================
-- INSERT SHIPMENTS
-- ============================================================
INSERT INTO Shipments
(customer_id,cargo_id,employee_id,vehicle_id,
source_location,destination_location,
booking_date,expected_delivery,shipment_status,shipping_cost)
VALUES
(1,1,2,1,1,2,'2026-10-20','2026-10-23','In Transit',5000),
(2,2,3,2,2,3,'2026-10-21','2026-10-25','Booked',3500),
(3,3,4,3,3,4,'2026-10-22','2026-10-26','Delivered',2500),
(4,4,1,1,4,5,'2026-10-23','2026-10-28','Picked Up',8000),
(5,5,2,4,5,1,'2026-10-24','2026-10-27','Delivered',1500),
(6,6,3,3,6,1,'2026-10-25','2026-10-29','Booked',6000);

-- ============================================================
-- INSERT TRACKING DETAILS
-- ============================================================
INSERT INTO Shipment_Tracking
(shipment_id,current_location,status,remarks)
VALUES
(1,1,'In Transit','Dispatched from Hyderabad'),
(1,2,'In Transit','Reached Bangalore'),
(2,2,'Booked','Booking confirmed'),
(3,4,'Delivered','Delivered in Mumbai'),
(4,4,'Picked Up','Cargo picked up from Mumbai'),
(5,1,'Delivered','Delivered in Hyderabad'),
(6,6,'Booked','Shipment booked in Pune');

-- ============================================================
-- INSERT PAYMENTS
-- ============================================================
INSERT INTO Payments
(shipment_id,payment_date,amount,payment_method,payment_status)
VALUES
(1,'2026-10-20',5000,'UPI','Paid'),
(2,'2026-10-21',3500,'Card','Pending'),
(3,'2026-10-22',2500,'Cash','Paid'),
(4,'2026-10-23',8000,'Bank Transfer','Paid'),
(5,'2026-10-24',1500,'UPI','Paid'),
(6,'2026-10-25',6000,'Card','Pending');

-- ============================================================
-- INSERT DELIVERIES
-- ============================================================
INSERT INTO Deliveries
(shipment_id,delivery_date,received_by,delivery_status,remarks)
VALUES
(3,'2026-10-25','Ramesh','Successful','Delivered safely'),
(5,'2026-10-27','Sanjay','Successful','Delivered successfully');

-- ============================================================
-- VIEWS
-- ============================================================
CREATE VIEW Shipment_Details AS
SELECT
    s.shipment_id,
    c.customer_name,
    cg.cargo_name,
    l1.city AS Source,
    l2.city AS Destination,
    s.booking_date,
    s.expected_delivery,
    s.shipping_cost,
    s.shipment_status
FROM Shipments s
JOIN Customers c ON s.customer_id=c.customer_id
JOIN Cargo cg ON s.cargo_id=cg.cargo_id
JOIN Locations l1 ON s.source_location=l1.location_id
JOIN Locations l2 ON s.destination_location=l2.location_id;

CREATE VIEW Customer_Payments AS
SELECT
    c.customer_name,
    s.shipment_id,
    p.amount,
    p.payment_method,
    p.payment_status
FROM Customers c
JOIN Shipments s ON c.customer_id=s.customer_id
JOIN Payments p ON s.shipment_id=p.shipment_id;

CREATE VIEW Shipment_Report AS
SELECT
    s.shipment_id,
    c.customer_name,
    e.employee_name,
    v.vehicle_number,
    cg.cargo_name,
    s.shipping_cost,
    s.shipment_status
FROM Shipments s
JOIN Customers c ON s.customer_id=c.customer_id
JOIN Cargo cg ON s.cargo_id=cg.cargo_id
LEFT JOIN Employees e ON s.employee_id=e.employee_id
LEFT JOIN Vehicles v ON s.vehicle_id=v.vehicle_id;

-- ============================================================
-- STORED PROCEDURES
-- ============================================================
DELIMITER //

CREATE PROCEDURE GetShipment(IN sid INT)
BEGIN
    SELECT *
    FROM Shipment_Details
    WHERE shipment_id=sid;
END //

CREATE PROCEDURE AddCustomer(
    IN cname VARCHAR(100),
    IN cemail VARCHAR(100),
    IN cphone VARCHAR(15),
    IN caddress VARCHAR(255)
)
BEGIN
    INSERT INTO Customers
    (customer_name,email,phone,address)
    VALUES
    (cname,cemail,cphone,caddress);
END //

CREATE PROCEDURE UpdateShipmentStatus(
    IN sid INT,
    IN new_status VARCHAR(30)
)
BEGIN
    UPDATE Shipments
    SET shipment_status=new_status
    WHERE shipment_id=sid;
END //

DELIMITER ;

-- ============================================================
-- TRIGGERS
-- ============================================================
DELIMITER //

CREATE TRIGGER UpdateShipmentAfterDelivery
AFTER INSERT ON Deliveries
FOR EACH ROW
BEGIN
    IF NEW.delivery_status='Successful' THEN
        UPDATE Shipments
        SET shipment_status='Delivered'
        WHERE shipment_id=NEW.shipment_id;
    END IF;
END //

CREATE TRIGGER ValidateCargoWeight
BEFORE INSERT ON Cargo
FOR EACH ROW
BEGIN
    IF NEW.weight_kg<=0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT='Cargo weight must be greater than zero';
    END IF;
END //

DELIMITER ;

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX idx_customer_name ON Customers(customer_name);
CREATE INDEX idx_shipment_status ON Shipments(shipment_status);
CREATE INDEX idx_booking_date ON Shipments(booking_date);
CREATE INDEX idx_tracking_shipment ON Shipment_Tracking(shipment_id);

-- ============================================================
-- CRUD OPERATIONS
-- ============================================================
INSERT INTO Customers (customer_name,email,phone,address)
VALUES ('Rohit Kumar','rohit@gmail.com','9876543216','Hyderabad');

SELECT * FROM Customers;

UPDATE Customers SET phone='9999999999' WHERE customer_id=1;

DELETE FROM Customers WHERE customer_id=7;

-- ============================================================
-- JOIN QUERIES
-- ============================================================
SELECT * FROM Shipment_Details;
SELECT * FROM Customer_Payments;
SELECT * FROM Shipment_Report;

SELECT
    s.shipment_id,
    l1.city AS Source,
    l2.city AS Destination
FROM Shipments s
JOIN Locations l1 ON s.source_location=l1.location_id
JOIN Locations l2 ON s.destination_location=l2.location_id;

-- ============================================================
-- AGGREGATE AND SUBQUERY OPERATIONS
-- ============================================================
SELECT * FROM Shipments WHERE shipment_status='In Transit';
SELECT * FROM Shipments WHERE shipment_status='Delivered';
SELECT SUM(shipping_cost) AS Total_Revenue FROM Shipments WHERE shipment_status <> 'Cancelled';
SELECT SUM(amount) AS Total_Payments FROM Payments WHERE payment_status='Paid';
SELECT * FROM Shipments ORDER BY shipping_cost DESC LIMIT 1;
SELECT SUM(weight_kg) AS Total_Weight FROM Cargo;
SELECT shipment_status, COUNT(*) AS Total_Shipments FROM Shipments GROUP BY shipment_status;

SELECT
    e.employee_name,
    COUNT(s.shipment_id) AS Total_Shipments
FROM Employees e
LEFT JOIN Shipments s ON e.employee_id=s.employee_id
GROUP BY e.employee_id,e.employee_name;

SELECT * FROM Shipments
WHERE shipping_cost > (SELECT AVG(shipping_cost) FROM Shipments);

SELECT * FROM Customer_Payments WHERE payment_status='Pending';

SELECT * FROM Shipments
WHERE expected_delivery<CURRENT_DATE
AND shipment_status NOT IN ('Delivered','Cancelled');

SELECT
    c.customer_name,
    COUNT(s.shipment_id) AS Total_Shipments
FROM Customers c
JOIN Shipments s ON c.customer_id=s.customer_id
GROUP BY c.customer_id,c.customer_name
ORDER BY Total_Shipments DESC
LIMIT 5;

SELECT
    v.vehicle_number,
    COUNT(s.shipment_id) AS Total_Shipments
FROM Vehicles v
LEFT JOIN Shipments s ON v.vehicle_id=s.vehicle_id
GROUP BY v.vehicle_id,v.vehicle_number;

SELECT
    st.shipment_id,
    l.city,
    st.status,
    st.tracking_date,
    st.remarks
FROM Shipment_Tracking st
JOIN Locations l ON st.current_location=l.location_id
ORDER BY st.shipment_id,st.tracking_date;

-- ============================================================
-- TRANSACTION DEMONSTRATION
-- ============================================================
START TRANSACTION;

INSERT INTO Shipments
(customer_id,cargo_id,employee_id,vehicle_id,
source_location,destination_location,
booking_date,expected_delivery,shipment_status,shipping_cost)
VALUES
(1,1,2,1,1,3,CURRENT_DATE,
DATE_ADD(CURRENT_DATE,INTERVAL 4 DAY),'Booked',4500);

SET @new_shipment_id=LAST_INSERT_ID();

INSERT INTO Payments
(shipment_id,payment_date,amount,payment_method,payment_status)
VALUES
(@new_shipment_id,CURRENT_DATE,4500,'UPI','Pending');

COMMIT;

-- ============================================================
-- STORED PROCEDURE EXECUTION & FINAL VERIFICATION
-- ============================================================
CALL GetShipment(1);

SELECT DATABASE() AS Current_Database;
SHOW TABLES;

SELECT * FROM Customers;
SELECT * FROM Employees;
SELECT * FROM Vehicles;
SELECT * FROM Locations;
SELECT * FROM Cargo;
SELECT * FROM Shipments;
SELECT * FROM Shipment_Tracking;
SELECT * FROM Payments;
SELECT * FROM Deliveries;
SELECT * FROM Shipment_Details;
SELECT * FROM Customer_Payments;
SELECT * FROM Shipment_Report;

-- ============================================================
-- END OF PROJECT: CARGO SHIPMENT MANAGEMENT SYSTEM
-- ============================================================
