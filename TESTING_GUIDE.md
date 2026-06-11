# LifeOS - Complete Testing Guide

## 🧪 Comprehensive Manual Testing Checklist

**URL**: http://localhost:3000  
**Status**: ✅ Dev server running on port 3000

Follow this step-by-step guide to thoroughly test all features of LifeOS.

---

## 📋 Pre-Testing Setup

1. **Open the Application**
   - Navigate to http://localhost:3000 in your browser
   - Wait for the page to fully load
   - You should see the LifeOS dashboard with sample data

2. **Open Browser Developer Tools**
   - Press F12 (Windows/Linux) or Cmd+Option+I (Mac)
   - Go to the Console tab
   - Check for any errors (there should be none)

---

## 1️⃣ Daily Planner Testing

### Initial State
- [ ] **Today view is displayed by default**
  - Should show "Today's Schedule" header
  - Should display progress bar (X of Y tasks completed)
  - Should show Next Task indicator card (highlighted in blue)

### Sample Data Verification
- [ ] **5 sample tasks are visible:**
  1. Morning Study Session - Data Structures (8:00-9:30)
  2. Gym Workout (10:00-11:00)
  3. DSA Practice - LeetCode (14:00-16:00)
  4. Japanese Language Learning (18:00-19:00)
  5. AI/ML Project - Neural Networks (20:00-21:30)

### Task Interaction
- [ ] **Expand a task**
  - Click "Show subtasks" on first task
  - Verify subtasks appear
  - Progress bar should show 2/3 completed (66%)

- [ ] **Complete a subtask**
  - Click checkbox next to an incomplete subtask
  - ✅ Checkbox should turn blue
  - ✅ Text should have strikethrough
  - ✅ Progress bar should update

- [ ] **Delete a subtask**
  - Hover over a subtask
  - Click the X button that appears
  - ✅ Subtask should be removed
  - ✅ Progress updates

### Add New Task
- [ ] **Click "Add Task" button**
  - Modal should open with form
  - Title: "Test Task"
  - Date: Today's date (should be pre-filled)
  - Start Time: "15:00"
  - End Time: "16:00"
  - Click "Add Task"
  - ✅ Modal closes
  - ✅ New task appears in list (sorted by time)

### Complete a Task
- [ ] **Click checkbox on a task**
  - ✅ **Confetti animation** should play! 🎉
  - ✅ Celebration message appears briefly
  - ✅ Task becomes semi-transparent (75% opacity)
  - ✅ Title has strikethrough
  - ✅ Progress bar updates (X+1 of Y tasks)

### Delete a Task
- [ ] **Click trash icon on a task**
  - Confirmation dialog appears
  - Click "OK"
  - ✅ Task is removed from list
  - ✅ Progress bar updates

### Next Task Indicator
- [ ] **Verify Next Task card**
  - Should highlight the next upcoming task
  - Should show countdown: "Starts in X hours/minutes"
  - Blue pulsing animation
  - If current time is past all tasks, indicator won't show (expected)

### Add Subtask to Existing Task
- [ ] **Expand a task**
  - Click "Add Subtask" button
  - Type "New subtask item"
  - Press Enter or click "Add"
  - ✅ Subtask appears in list
  - Can also click "Cancel" to abort

---

## 2️⃣ Habit Tracker Testing

### Navigate to Habits
- [ ] **Click "Habits" in sidebar**
  - Habits page loads
  - Header: "Habit Tracker"
  - Statistics cards show:
    - Completed Today
    - Total Streak Days
    - Longest Streak

### Sample Habits Verification
- [ ] **5 sample habits visible:**
  1. 🏃 Morning Exercise (5-day streak)
  2. 💻 Daily Coding (12-day streak)
  3. 📚 Read for 30 minutes (3-day streak)
  4. 🧘 Meditation (7-day streak)
  5. 💧 Drink 8 glasses of water (2-day streak)

### Streak Colors
- [ ] **Verify color coding:**
  - 0-6 days: Blue text (primary)
  - 7-13 days: Amber text (warning) - check Meditation
  - 14-29 days: Orange text - check Daily Coding
  - 30+ days: Red text (legendary)

### Complete a Habit
- [ ] **Click the large completion button on a habit**
  - ✅ **Confetti animation plays!** 🎉
  - ✅ Button turns green with checkmark
  - ✅ Streak number increases by 1
  - ✅ Flame icon flickers
  - ✅ "Completed Today" stat updates
  - Note: Future completions same day won't increase streak (expected)

### Milestone Celebration
- [ ] **Complete a habit multiple days to reach 7 days**
  - (You may need to use browser DevTools to modify localStorage)
  - On 7th, 14th, or 30th day:
  - ✅ Special celebration overlay appears
  - ✅ Message like "🔥 7-day streak! You're unstoppable!"

### Add New Habit
- [ ] **Click "Add Habit" button**
  - Modal opens
  - Click an emoji (e.g., 🎨)
  - Type habit name: "Creative Work"
  - Click "Add Habit"
  - ✅ Modal closes
  - ✅ New habit appears with 0 streak
  - Badge says "No streak"

### Delete a Habit
- [ ] **Click trash icon on a habit**
  - Confirmation appears: "Are you sure..."
  - Click "OK"
  - ✅ Habit is removed

---

## 3️⃣ Pomodoro Timer Testing

### Navigate to Focus Timer
- [ ] **Click "Focus Timer" in sidebar**
  - Timer page loads
  - Header: "Focus Timer"
  - Mode badge shows "Focus Time" (blue)

### Initial State
- [ ] **Timer displays 25:00**
  - Large circular progress ring (gray background)
  - Mode indicator: "Focus Time" with lightning bolt
  - Sessions completed: Should show a number (3 from sample data)

### Start Timer
- [ ] **Click "Start" button**
  - ✅ Timer begins counting down: 24:59, 24:58...
  - ✅ Blue progress ring starts filling clockwise
  - ✅ Button changes to "Pause"
  - ✅ Status text changes from "Paused" to "In Progress"
  - **Watch for 5-10 seconds to confirm countdown works**

### Pause Timer
- [ ] **Click "Pause" button**
  - ✅ Timer stops
  - ✅ Time remains frozen
  - ✅ Button changes back to "Start"
  - ✅ Status: "Paused"

### Resume Timer
- [ ] **Click "Start" again**
  - ✅ Timer resumes from paused time
  - ✅ Countdown continues

### Reset Timer
- [ ] **Click "Reset" button**
  - ✅ Timer returns to 25:00
  - ✅ Progress ring resets to empty
  - ✅ Timer is paused

### Mode Switching
- [ ] **Click "5 min Break" button**
  - ✅ Timer resets to 05:00
  - ✅ Mode badge changes to "Break Time" (green)
  - ✅ Progress ring color changes to green
  - ✅ Motivational message changes (break-themed)

- [ ] **Click "25 min Work" button**
  - ✅ Returns to work mode (25:00, blue)

### Timer Completion (Optional - Takes Time)
- [ ] **Let timer run to 00:00** *(or manually set in DevTools)*
  - ✅ **Beep sound plays!** 🔊
  - ✅ Automatically switches to break mode
  - ✅ Sessions counter increments
  - ✅ Timer resets to 05:00 (break time)

---

## 4️⃣ Weekly Board Testing

### Navigate to Weekly Board
- [ ] **Click "Weekly Board" in sidebar**
  - Board page loads
  - Header: "Weekly Board"
  - Statistics cards visible

### Verify Columns
- [ ] **Three columns present:**
  - **To Do** (Gray background)
  - **Doing** (Blue background)
  - **Done** (Green background)
  - Each shows task count badge

### Sample Task Distribution
- [ ] **Initial state:**
  - To Do: Should have most tasks
  - Doing: Sample task "Morning Study Session" (boardColumn: 'doing')
  - Done: Empty initially

### Task Cards
- [ ] **Each task card shows:**
  - Title
  - Time range (clock icon)
  - Subtask progress (if has subtasks)
  - Progress bar
  - Move buttons

### Move Task Between Columns
- [ ] **Click "Doing →" button on a To Do task**
  - ✅ Task moves to Doing column
  - ✅ Column counts update
  - ✅ Statistics update

- [ ] **Click "Done →" button on a Doing task**
  - ✅ Task moves to Done column
  - ✅ Completion rate updates

- [ ] **Click "← Doing" button on a Done task**
  - ✅ Task moves back to Doing column

### Statistics Updates
- [ ] **Verify stats update in real-time:**
  - To Do count
  - In Progress count
  - Completed count
  - Completion Rate percentage

---

## 5️⃣ Motivation System Testing

### Header Quotes
- [ ] **Observe header motivational quote**
  - Random quote displayed at top
  - Should rotate every 30 seconds (wait and confirm)
  - Examples: "✨ You're capable of amazing things!"

### Time-Based Greeting
- [ ] **Check greeting in header**
  - Morning (before 12pm): "Good morning! ☀️"
  - Afternoon (12pm-5pm): "Good afternoon! 🌤️"
  - Evening (5pm-9pm): "Good evening! 🌆"
  - Night (after 9pm): "Good night! 🌙"

### Task Completion Celebrations
- [ ] **Already tested:**
  - Confetti on task complete ✅
  - Celebration message overlay ✅

### Habit Streak Celebrations
- [ ] **Already tested:**
  - Confetti on habit complete ✅
  - Milestone celebrations (7, 14, 30 days) ✅

### Contextual Messages
- [ ] **Timer page shows different quotes:**
  - Work mode: Task start prompts
  - Break mode: Break reminders

---

## 6️⃣ Responsive Design Testing

### Desktop View (>1024px)
- [ ] **Sidebar is always visible**
- [ ] **Header shows full content**
- [ ] **Motivational quote visible on right**
- [ ] **Three-column layout on Weekly Board**

### Tablet View (768px - 1024px)
- [ ] **Resize browser to ~800px width**
  - ✅ Sidebar still visible
  - ✅ Layout adjusts
  - ✅ Two-column grid for habits

### Mobile View (<768px)
- [ ] **Resize browser to ~375px width**
  - ✅ Sidebar hidden by default
  - ✅ Hamburger menu icon appears (☰)
  - ✅ Click menu icon → sidebar slides in from left
  - ✅ Dark overlay appears behind sidebar
  - ✅ Click outside sidebar → closes
  - ✅ Click X button → closes
  - ✅ Single column layout for tasks
  - ✅ Motivational quote moves to separate row
  - ✅ Statistics stack vertically
  - ✅ Kanban board stacks vertically

---

## 7️⃣ Data Persistence Testing

### localStorage Verification
- [ ] **Complete several actions:**
  - Add a task
  - Complete a habit
  - Start timer (let it run for 10 seconds)

- [ ] **Refresh the page (F5 or Ctrl+R)**
  - ✅ All tasks still present
  - ✅ Completed habits still show increased streak
  - ✅ Timer resets (expected - timers don't persist)
  - ✅ Session count persists

### Check localStorage in DevTools
- [ ] **Open DevTools → Application → Local Storage**
  - Should see keys:
    - `lifeos_tasks`
    - `lifeos_habits`
    - `lifeos_sessions`
    - `lifeos_user`
  - Click each to verify JSON data is stored

---

## 8️⃣ Error Handling & Edge Cases

### Empty States
- [ ] **Delete all tasks**
  - ✅ Shows friendly empty state
  - ✅ "No tasks scheduled for today" message
  - ✅ Calendar emoji: 📅
  - ✅ "Add Your First Task" button

- [ ] **Delete all habits**
  - ✅ Shows empty state: 🎯
  - ✅ "No habits yet" message

### Form Validation
- [ ] **Try to add task without title**
  - ✅ Error message: "Task title is required"

- [ ] **Try to add task with end time before start time**
  - ✅ Error message: "End time must be after start time"

- [ ] **Try to add habit without name**
  - ✅ Error message appears

### User Interactions
- [ ] **Try to complete same habit twice in one day**
  - ✅ Button stays checked (no double-counting)

- [ ] **Modal interactions:**
  - ✅ Press ESC key → modal closes
  - ✅ Click outside modal → modal closes
  - ✅ Click X button → modal closes

---

## 9️⃣ Performance Testing

### Load Time
- [ ] **Clear cache and hard reload (Ctrl+Shift+R)**
  - ✅ Page loads in < 2 seconds
  - ✅ No layout shift

### Animation Performance
- [ ] **Complete multiple tasks rapidly**
  - ✅ Confetti animations don't lag
  - ✅ UI remains responsive

### Large Data Sets
- [ ] **Add 20+ tasks**
  - ✅ Scrolling is smooth
  - ✅ No performance degradation

---

## 🔟 Browser Console Check

### No Errors
- [ ] **Check Console tab in DevTools**
  - ✅ No red errors
  - ✅ Only info messages or warnings (if any) related to dev mode

### Expected Console Messages
- [ ] **Should see:**
  - "✨ Storage initialized with sample data" (on first load only)
  - Vite HMR messages (development only)

---

## 🎯 Feature Completeness Checklist

### Daily Planner
- [x] Display time-blocked tasks ✅
- [x] Add new tasks ✅
- [x] Delete tasks ✅
- [x] Task subtasks ✅
- [x] Progress tracking ✅
- [x] Next task indicator ✅
- [x] Completion celebrations ✅

### Habit Tracker
- [x] Display habits ✅
- [x] Add new habits ✅
- [x] Delete habits ✅
- [x] Daily completion ✅
- [x] Streak counter ✅
- [x] Color-coded streaks ✅
- [x] Milestone celebrations ✅

### Pomodoro Timer
- [x] 25/5 minute modes ✅
- [x] Start/Pause/Reset ✅
- [x] Circular progress ✅
- [x] Auto mode switching ✅
- [x] Sound notification ✅
- [x] Session counter ✅

### Weekly Board
- [x] Kanban layout ✅
- [x] Three columns ✅
- [x] Move tasks ✅
- [x] Statistics ✅

### Motivation System
- [x] Random quotes ✅
- [x] Quote rotation ✅
- [x] Time-based greetings ✅
- [x] Celebration animations ✅
- [x] Contextual messages ✅

### General
- [x] Responsive design ✅
- [x] localStorage persistence ✅
- [x] Error handling ✅
- [x] Empty states ✅
- [x] Loading states ✅

---

## 🐛 Bug Reporting Template

If you find any issues, report them using this format:

```
**Bug**: [Brief description]
**Steps to Reproduce**:
1. [First step]
2. [Second step]
3. [Third step]

**Expected**: [What should happen]
**Actual**: [What actually happens]
**Screenshot**: [If applicable]
**Browser**: [Chrome/Firefox/Safari + version]
```

---

## ✅ Testing Complete!

Once you've completed all sections above, the app is fully tested and verified.

### Expected Results:
- ✅ All features work as designed
- ✅ No console errors
- ✅ Smooth animations
- ✅ Data persists across refresh
- ✅ Responsive on all screen sizes
- ✅ Intuitive user experience

### Next Steps:
1. 🎨 Customize the design if needed
2. 🚀 Deploy to production (Vercel, Netlify, etc.)
3. 📱 Build mobile version (React Native)
4. 🔧 Add advanced features (backend, auth, AI)

---

**Enjoy your productivity app!** 💪🚀

*Consistency > Motivation*
