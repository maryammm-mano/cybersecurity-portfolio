# Cybersecurity Portfolio

Create a modern, responsive personal portfolio website for a 5th-semester BS Cyber Security student. The purpose is to introduce the student and present their learning journey to instructors, classmates and future internship reviewers.

Use these sections: (1) Home with my display name and a short introduction, (2) About Me, (3) Education, (4) Technical Skills, (5) Projects, (6) Certifications/Achievements, and (7) Contact.

My details:

Display name: Maryam Munir
Program: Bachelor of Science in Cybersecurity, Air University, Islamabad (2024 - 2028 expected), currently in 4th semester.
Short intro / About: Cybersecurity student with hands-on experience in basic cybersecurity practices and tools such as Nmap, Burp Suite and Wireshark for network scanning and traffic analysis. Interested in understanding security threats and investigating digital evidence, and looking for opportunities to grow in the field of digital forensics.

Education:
- BS Cybersecurity, Air University, Islamabad, 2024 - 2028 (expected)
- ICS (Physics), Punjab College H-11/4, Islamabad, 2022 - 2024

Technical Skills (group them by category):
- Programming Languages: Python, C++, Bash, MASM
- Security Tools: Burp Suite, Nmap, Wireshark, Kali Linux
- Operating Systems: Kali Linux (primary), Ubuntu, Windows
- Soft Skills: Communication, MS Office, Report Writing, Teamwork

Projects (show each as a card with its title, tech tags and a short description):
1. Port Scanner Tool (Python, Linux, Network Security): multi-threaded port scanner that identifies open, closed and filtered ports across defined ranges, with OS fingerprinting to detect the operating system of scanned hosts. Useful for security audits and firewall testing.
2. Digital Signature Verification Tool (C++, Cryptography): command-line tool to generate, sign and verify digital signatures for messages and files using hash-based signing, with a custom hashing function; demonstrates non-repudiation and tamper detection.
3. File Integrity Checker (C++, OOP, Security): file integrity monitoring tool that detects unauthorized modifications by comparing hash values over time, using a custom hash function and stored baseline fingerprints; built with OOP principles.
4. IP Address Geolocation Tool (C++, REST APIs, Networking): command-line app that retrieves location data (country, city, GPS) by querying the ipinfo.io API, with IPv4 validation using regular expressions and HTTP requests via the curl library.
5. VPN Automation Tool - WireGuard and Zero-Touch Provisioning (C++, WireGuard, Bash, Linux): automates VPN deployment with key generation, interface setup, NAT and IP forwarding, plus QR codes for mobile onboarding; deployed across a Kali Linux server, Ubuntu client and mobile device.
6. Financial Fraud Detection System - Hawala/Hundi Detection (C++, Data Structures, Graph Algorithms): models transaction relationships as a graph using adjacency lists and hash maps, uses BFS traversal to trace money flows and classify entities as Collectors, Distributors or Front Companies, and loads transaction records from CSV files.

Achievements: COOK3D CTF Competition at Air University, Islamabad - Certificate of Participation. Hands-on challenges covering network analysis, cryptography and exploitation.

Contact: a LinkedIn button linking to https://linkedin.com/in/maryam-munir-23471a324 and a short friendly message inviting people to connect. Do not display any phone number or home address.

Design: clean, professional and accessible; use a navy/blue palette with a restrained accent color, readable typography, consistent spacing, clear navigation and attractive project cards. Make it responsive on mobile, tablet and desktop. Add working section navigation and functional links. Do not invent qualifications, certificates, employment, links or achievements beyond what I have provided. Generate a complete working website and explain the main files/components created.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d8d6db53-c45b-4d94-ade6-a14339619030).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
Updated in Part 6 of the ICT Lab project
