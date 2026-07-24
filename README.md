#  Drone Swarm Coordination System for Search & Rescue and Reconnaissance

> An intelligent swarm coordination system that enables multiple autonomous drones to collaborate efficiently for search & rescue and reconnaissance missions through autonomous area division, real-time communication, and collision avoidance.



##  Project Overview

Natural disasters such as earthquakes, floods, forest fires, and landslides require rapid search and rescue operations. A single drone has limited battery life, restricted coverage, and represents a single point of failure.

This project proposes a **Drone Swarm Coordination System** where multiple drones work together to cover large disaster areas efficiently while sharing their location, mission status, and battery information in real time.

The project focuses on swarm intelligence, autonomous coordination, efficient area coverage, and safe multi-drone operation.



##  Objectives

- Divide the search area automatically among multiple drones
- Coordinate drones using swarm communication
- Prevent mid-air collisions
- Share live GPS position and mission progress
- Reduce overall mission completion time
- Improve reliability through multi-drone collaboration



##  Problem Statement

Traditional search operations using a single drone suffer from:

- Limited flight time
- Small operational coverage
- Slow rescue response
- Single point of failure
- Inefficient scanning of large disaster zones

Our solution overcomes these challenges using coordinated drone swarms.



##  Features

-  Autonomous swarm coordination
-  Grid-based area division
-  Continuous drone-to-drone communication
-  Real-time GPS tracking
-  Collision avoidance
-  Battery status monitoring
-  Mission progress visualization
-  Coverage mapping



##  System Workflow

Mission Input
      ↓
Area Division
      ↓
Drone Assignment
      ↓
Swarm Communication
      ↓
Autonomous Search
      ↓
Result Collection
      ↓
Mission Report



##  Swarm Coordination Logic

Each drone:

- Receives a unique Drone ID
- Shares its GPS location periodically
- Gets an assigned search zone
- Maintains safe distance from neighboring drones
- Sends mission updates to the central controller
- Completes its assigned search area autonomously



##  System Architecture

The system consists of four major modules:

### Mission Planner
- Defines mission parameters
- Creates search regions
- Starts swarm mission

### Communication Module
- Wi-Fi / LoRa / RF communication
- Position synchronization
- Battery updates

### Swarm Drones
Each drone contains:

- GPS
- Camera
- Ultrasonic Sensors
- Flight Controller
- Unique Drone ID

### Dashboard

Displays:

- Live drone locations
- Battery percentage
- Coverage progress
- Mission status


##  Applications

- Search & Rescue Operations
- Forest Fire Monitoring
- Flood Assessment
- Earthquake Relief
- Border Surveillance
- Military Reconnaissance
- Disaster Management


##  Team

Developed as a Second Semester Engineering Project.



## 📜 License

This project is developed for academic and educational purposes.
