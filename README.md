
# AI-Powered Personal Productivity Dashboard

>An all-in-one productivity dashboard powered by AI. Manage your tasks, calendar, notes, and get smart suggestions to boost your daily workflow.

---

## 🚀 Project Structure
- **frontend/** – React (Vite, TypeScript, Material UI)
- **backend/** – Spring Boot (Java, MySQL, JWT, REST API)

## 🛠️ Tech Stack
- **Frontend:** React, Vite, TypeScript, Material UI, Axios, React Router
- **Backend:** Spring Boot, Java, MySQL, Spring Security, JPA/Hibernate, JWT
- **AI:** OpenAI API or HuggingFace (integrated via backend)

## ✨ Features
- User authentication (JWT)
- Task manager (CRUD tasks, deadlines, priorities)
- Calendar view (events, reminders)
- Notes (rich text/markdown)
- Dashboard with stats and quick actions
- AI integrations:
  - Smart task suggestions
  - Task prioritization
  - Natural language input for tasks/notes
  - Semantic/AI-powered search
  - (Optional) Daily/weekly summary

## 🏁 Getting Started

### Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs at [http://localhost:5173](http://localhost:5173)

### Backend
1. Open `backend` in your IDE or use [Spring Initializr](https://start.spring.io/) with Web, Security, JPA, Lombok, MySQL.
2. Configure `src/main/resources/application.properties` for your MySQL database:
	```properties
	spring.datasource.url=jdbc:mysql://localhost:3306/your_db
	spring.datasource.username=your_user
	spring.datasource.password=your_password
	spring.jpa.hibernate.ddl-auto=update
	spring.jpa.show-sql=true
	jwt.secret=your_jwt_secret
	```
3. Build and run the Spring Boot app:
	```bash
	./mvnw spring-boot:run
	```

## 📦 Usage
- Register and log in to access your personal dashboard.
- Add, edit, and manage tasks, events, and notes.
- Use AI features for smart suggestions and natural language input.

## 🤝 Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## 📄 License
This project is open source. See the LICENSE file for details.
