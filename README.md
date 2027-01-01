# Cargo Shipment Management System (DBMS PBL)

A relational MySQL database project for managing cargo bookings, customers, employees, vehicles, locations, shipment tracking, payments, and deliveries—normalized to Third Normal Form (3NF)—along with an interactive Cloudflare Worker web prototype.

**Authors:** B. Karthik (`25R11A6206`), B. Harshavardhan (`25R11A6207`), K. Dhanush (`25R11A6232`)  
**Course:** Database Management Systems (PBL)  
**Guide:** Dr. M. V. Kamal, Professor & Dean (III Cell), Dept. of CSE – Cyber Security  
**Institution:** Geethanjali College of Engineering and Technology (UGC Autonomous)

## Database Architecture (`cargo_shipment_db.sql`)

- **9 Normalized Tables (3NF):** `Customers`, `Employees`, `Vehicles`, `Locations`, `Cargo`, `Shipments`, `Shipment_Tracking`, `Payments`, `Deliveries`
- **3 Views:** `Shipment_Details`, `Customer_Payments`, `Shipment_Report`
- **3 Stored Procedures:** `GetShipment(sid)`, `AddCustomer(...)`, `UpdateShipmentStatus(sid, new_status)`
- **2 Triggers:** `UpdateShipmentAfterDelivery` (auto-updates `Shipments.shipment_status = 'Delivered'` on successful delivery), `ValidateCargoWeight` (rejects `weight_kg <= 0`)
- **4 Indexes:** `idx_customer_name`, `idx_shipment_status`, `idx_booking_date`, `idx_tracking_shipment`
- **ACID Transaction Demo:** Atomically inserts a shipment and its corresponding payment record.

## How to Run in MySQL

```bash
mysql -u root -p < cargo_shipment_db.sql
```

## Cloudflare Web Prototype

`worker.js` serves an interactive dashboard pre-loaded with the `CargoShipmentDB` dataset, simulating `Shipment_Details`, `Customer_Payments`, `Shipment_Tracking`, `Deliveries` (with trigger-based status updates), and atomic shipment+payment booking.
