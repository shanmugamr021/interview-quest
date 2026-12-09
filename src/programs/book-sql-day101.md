# SQL (Scaler)
order: 22
part: Day 101: Schema design - 1

## P: Design Scaler Academy Schema - RT
level: medium
tags: book, scaler, sql
Students join batches and attend daily lectures on topics. Each lecture has an instructor, pre-lecture content, notes, an assignment and homework with 0 to 10 problems each. Students see their timeline, solve percentage, attendance and problem status. Instructors see past and upcoming classes and manage lessons. A streak is also calculated.
### Solution
```text
batch            lecture (class)   assignment   problem status
                                  and homework
   student(student_id PK, name, email UQ)
   batch(batch_id PK, name, start_date)
   enrollment(student_id FK, batch_id FK, joined_at, PK(student_id, batch_id))
   instructor(instructor_id PK, name, email UQ)
   lesson(lesson_id PK, topic, pre_content_url, notes_url)
   class_session(class_id PK, batch_id FK, lesson_id FK,
                             instructor_id FK, starts_at)
   attendance(class_id FK, student_id FK, minutes, PK(class_id, student_id))
   problem(problem_id PK, title, difficulty)
   class_problem(class_id FK, problem_id FK, kind, -- ASSIGNMENT or HOMEWORK
                             position, PK(class_id, problem_id))
   progress(student_id FK, class_id FK, problem_id FK, status, solved_at,
                   PK(student_id, class_id, problem_id))
Relationships
• Student and batch: many to many (enrollment).
• Batch to class_session: one to many. Lesson to class_session: one to many, so a lesson
    is reused across batches.
• Class and problem: many to many (class_problem). The limit of 10 per kind is checked
    by the application.
Indexes: class_session(batch_id, starts_at), class_session(instructor_id, starts_at),
progress(student_id, solved_at), attendance(student_id).
How the screens are answered
1. Timeline: class_session of the student's batch ordered by starts_at.
2. Solve percentage: solved rows in progress divided by rows in class_problem.
3. Streak: distinct solved dates of the student, counted backwards from today.
```
**Other ways this can be asked**
- Design Udemy or an LMS.
