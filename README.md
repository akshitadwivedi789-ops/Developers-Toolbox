# Developer Toolbox

## Overview

Developer Toolbox is a browser-based utility application built using JavaScript, HTML, CSS and Node.js.

The application combines data conversion, prompt analysis and real-time microcontroller monitoring within a single interface. Its WebSocket backend enables communication between embedded devices and the browser.

## Features

- JSON to YAML conversion
- YAML validation and formatting
- Syntax error handling
- Prompt token estimation
- Word and character counting
- Approximate API cost estimation
- Real-time microcontroller monitoring
- WebSocket-based communication
- Device-specific terminal output
- Connection status and error handling
- Dynamic page navigation
- Responsive dark-themed interface
- Integrated user guide

## Tech Stack

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- WebSockets (ws)
- js-yaml
- ESP32
- Arduino C++

## Application Modules

### JSON and YAML

Converts JSON into YAML and validates and reformats existing YAML input using the js-yaml library.

Invalid input is handled through exception handling and displayed in the output panel.

### Token Analyser

Analyses user-provided text and calculates:

- Estimated token count
- Word count
- Character count
- Approximate API cost
- Prompt length warnings

Token counts are estimated using a character-based approximation rather than an actual model tokenizer. Cost calculations use a fixed example rate.

### MCU Net

Provides real-time monitoring of microcontroller messages through a WebSocket connection.

The Node.js backend receives messages from connected devices and broadcasts them to connected clients. The browser filters incoming messages according to the selected device and displays them in a dedicated terminal.

### Guide

Provides instructions for using the available developer tools.

## System Architecture

ESP32 Clients → WebSocket Server → Browser Client → Device Filtering → MCU Net Terminal

The frontend uses state-based navigation to manage application modes and interface visibility.

The JSON/YAML converter and token analyser operate independently of the backend.

## Project Structure

```text
Developers-Toolbox/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── backend/
│   ├── MCU_NetServer.js
│   ├── package.json
│   └── package-lock.json
├── example/
│   └── esp32s3_client.cpp
├── .gitignore
└── README.md
```

## Requirements

- Modern web browser
- Node.js 18 or later
- npm
- Internet connection for loading js-yaml

Optional requirements for microcontroller communication:

- ESP32
- PlatformIO
- Arduino framework
- WebSocketsClient library

## Installation and Usage

Navigate to the backend directory:

```bash
cd backend
```

Install the required dependencies:

```bash
npm install
```

Start the WebSocket server:

```bash
npm start
```

The server listens on port 3000.

Open `frontend/index.html` in a web browser to access Developer Toolbox.

The JSON/YAML converter and token analyser can be used without starting the backend.

## Microcontroller Communication

An example ESP32 WebSocket client is provided in `examples/esp32_client.cpp`.

To use the example:

1. Create an ESP32 PlatformIO project using the Arduino framework.
2. Install the WebSockets library by Markus Sattler.
3. Copy the example source code into `src/main.cpp`.
4. Configure the Wi-Fi credentials and server IP address.
5. Start the Node.js backend.
6. Compile and upload the example to the ESP32.
7. Open MCU Net in Developer Toolbox.

The ESP32 and backend host must be connected to the same trusted local network.

Messages should follow the device identifier format:

```text
Device1: 90
Device2: 99
Device3: 120
```

Select the corresponding device in MCU Net to monitor its incoming messages.

The provided example sends a sample message once per second while connected.

## Development Objectives

This project explores:

- Frontend and backend integration
- Client-server architecture
- Event-driven programming
- Real-time communication
- Hardware-software integration
- DOM manipulation
- Data parsing and validation
- State-based interface navigation
- Dependency management using npm

## Development Status

Developer Toolbox is an experimental development project designed to explore browser-based utilities and real-time embedded communication.

Current limitations include:

- Approximate token estimation
- Fixed example API pricing
- Predefined microcontroller identifiers
- Hardcoded WebSocket server address
- External CDN dependency for YAML parsing
- Receive-only browser monitoring
- No WebSocket authentication or encryption

The WebSocket backend is intended for experimentation within trusted local networks and is not designed for public deployment.
