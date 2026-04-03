# 🏥 Smart AI Doctor & Patient Management System

> 🚀 An AI-powered healthcare system that converts patient-described symptoms into structured medical data and manages a smart priority queue for doctors.

---

## 📌 Overview

This project is a modern healthcare management system that uses **AI (Large Language Models)** to improve how patients and doctors interact.

It helps:
- Patients describe symptoms easily  
- Doctors receive structured and summarized data  
- Hospitals manage patients based on urgency  

---

## 🧠 Key Features

### 👤 Patient Side
- Describe symptoms in **any language**
- AI extracts:
  - Symptoms  
  - Severity score (1–10)  
  - Medical department  
  - Recommended doctor  
- Fill basic details and register  

---

### 👨‍⚕️ Doctor Dashboard
- View **incoming patients (priority-based queue)**
- Access **previous patients**
- See **AI-generated summaries**
- Mark:
  - Completed  
  - Needs follow-up  

---

### 🧠 AI Capabilities
- Multilingual understanding  
- Intelligent triage system  
- Automatic clinical summaries  
- Department classification  

---

## 🚨 Smart Queue System

Patients are prioritized based on:

1. Severity (higher first)  
2. Arrival time (earlier first)  

### Emergency Handling
- If severity ≥ 9:
  - Patient moves to top  
  - Highlighted as emergency  
  - Immediate attention  

---

## ⏱️ Additional Features

- Estimated wait time prediction  
- Patient history tracking  
- Doctor analytics (patients handled, avg severity)  
- Follow-up tracking system  
- AI chat assistant (optional)  
- Prescription placeholder (future feature)  

---

## 🔄 System Flow

### 🧾 Patient Flow
Patient Input (any language)
↓
AI Processing (LLM)
↓
Structured Data (Symptoms, Severity, Department)
↓
Patient Registration
↓
Added to Smart Queue



---

### 👨‍⚕️ Doctor Flow
Doctor Login
↓
Dashboard
↓
Incoming Patients (Sorted Queue)
↓
View AI Summary
↓
Treat Patient
↓
Mark Completed / Follow-up