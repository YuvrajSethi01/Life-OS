# LifeOS - Personal AI Life Manager

![LifeOS Banner](https://img.shields.io/badge/LifeOS-Personal%20Productivity-blue?style=for-the-badge)

**LifeOS** is a comprehensive personal productivity application that combines daily planning, habit tracking, Pomodoro focus timer, and motivational coaching into one beautiful, distraction-free dashboard.

## ✨ Features

### 📅 Daily Planner
- Time-blocked daily schedule
- Add, edit, and delete tasks
- Task breakdown with subtasks
- Progress tracking
- Next task indicator with countdown
- Completion celebrations

### 🎯 Habit Tracker
- Track daily habits with visual streaks
- Beautiful streak visualizations with color coding
- Completion history and statistics
- Motivational milestone celebrations
- Daily completion tracking

### ⏱️ Pomodoro Focus Timer
- 25/5 minute work/break cycles
- Beautiful circular progress indicator
- Session counter
- Sound notifications
- Auto-switch between work and break modes

### 📊 Weekly Board
- Kanban-style task organization
- Three columns: To Do, Doing, Done
- Drag tasks between columns
- Visual progress tracking
- Completion statistics

### 💪 Motivation System
- Random motivational quotes
- Contextual encouragement messages
- Task completion celebrations
- Streak milestone animations
- Time-based greetings

## 🚀 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Canvas Confetti
- **Date Handling**: date-fns
- **Storage**: localStorage (fully offline)
- **Drag and Drop**: @dnd-kit

## 📋 Prerequisites

- Node.js 16+ and npm

## 🛠️ Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd lifeos
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   The app will automatically open at `http://localhost:3000`

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

To preview the production build:
```bash
npm run preview
```

## 🎯 Usage Guide

### Getting Started

1. **Today View (Daily Planner)**
   - Click "Add Task" to create your first task
   - Set title, date, and time slots
   - Add subtasks by expanding the task
   - Check off tasks as you complete them

2. **Habits**
   - Navigate to "Habits" from the sidebar
   - Click "Add Habit" to create a new habit
   - Complete habits daily to build streaks
   - Watch your streaks grow with visual feedback

3. **Focus Timer**
   - Go to "Focus Timer"
   - Click "Start" to begin a 25-minute work session
   - Take 5-minute breaks when prompted
   - Track your completed sessions

4. **Weekly Board**
   - View all tasks in Kanban format
   - Move tasks between To Do, Doing, and Done
   - Track your weekly progress

## 🎨 Design Philosophy

- **Minimal & Clean**: Distraction-free interface
- **Low Cognitive Load**: Maximum 2-3 clicks per action
- **Motivational**: Positive reinforcement throughout
- **Fast**: Instant interaction with localStorage
- **Responsive**: Works on all device sizes

## 📁 Project Structure

```
lifeos/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── board/       # Weekly board components
│   │   ├── focus/       # Pomodoro timer
│   │   ├── habits/      # Habit tracker
│   │   ├── layout/      # Layout components
│   │   ├── planner/     # Daily planner
│   │   └── shared/      # Reusable components
│   ├── context/         # React Context providers
│   ├── utils/           # Utility functions
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── tailwind.config.js   # Tailwind configuration
```

## 🎓 Key Concepts

### Data Persistence
All data is stored in browser localStorage:
- Tasks persist across browser sessions
- Habits and streaks are automatically saved
- No backend required for MVP

### Sample Data
On first load, the app initializes with sample data to demonstrate features. You can delete these and start fresh.

### Streaks
Habits use smart streak calculation:
- Completing a habit today increases the streak
- Missing a day resets the streak
- Streaks are color-coded based on length

## 🔮 Future Enhancements

- [ ] Backend integration (Firebase/MongoDB)
- [ ] User authentication
- [ ] AI schedule suggestions
- [ ] Calendar sync (Google Calendar)
- [ ] Advanced analytics dashboard
- [ ] Push notifications
- [ ] Mobile app (React Native)
- [ ] Team features and sharing
- [ ] Custom themes
- [ ] Data export (JSON, CSV)

## 🐛 Troubleshooting

**App not loading?**
- Clear browser cache and localStorage
- Ensure Node.js 16+ is installed
- Delete `node_modules` and reinstall: `npm install`

**Data lost?**
- Check if localStorage is enabled in your browser
- Ensure you're using the same browser/profile

**Build errors?**
- Run `npm install` again
- Check Node.js version: `node --version`

## 📝 License

MIT License - feel free to use this for personal or educational purposes!

## 💖 Credits

Built with ❤️ for students, developers, and anyone looking to improve their productivity and build better habits.

---

**Remember**: Consistency > Motivation 🚀

Start small, show up daily, and watch your life transform!
