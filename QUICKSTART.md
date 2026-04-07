# IT Training Group Database - Quick Start Guide

## Prerequisites

- Node.js installed
- MySQL running
- Database created with the provided SQL

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Create .env File

Create a `.env` file in the root directory:

```
DATABASE_URL=mysql://root:password@localhost:3306/TRAINING
```

Replace:

- `root` with your MySQL username
- `password` with your MySQL password
- `localhost` with your database host
- `TRAINING` with your database name

## Step 3: Create Database

Run the SQL commands provided in `database.sql`:

```bash
mysql -u root -p TRAINING < database.sql
```

Or manually run the CREATE TABLE and INSERT statements in MySQL client.

## Step 4: Start the Server

```bash
node src/index.js
```

Or use npm script if available:

```bash
npm start
```

You should see:

```
Server is running on http://localhost:3000
Database URL: mysql://root:password@localhost:3306/TRAINING
```

## Step 5: Access the Dashboard

Open your browser and navigate to:

```
http://localhost:3000
```

## Using the Dashboard

### Dashboard Tab

- View real-time statistics
- Shows total instructors, courses, trainees, sessions, enrollments, teams

### Instructors Tab

- **Add Instructor**: Enter ID, Name, Specialization, Status (Teaching/Research)
- **View**: See all instructors in table format
- **Search**: Filter by name or specialization
- **Delete**: Remove instructor (soft delete recommended for production)

### Courses Tab

- **Add Course**: Enter ID, Course Name, Duration (weeks)
- **View**: See all courses
- **Search**: Filter courses
- **Delete**: Remove course

### Trainees Tab

- **Add Trainee**: Enter ID, Name, Email, Phone
- **View**: See all trainees
- **Search**: Filter trainees
- **Delete**: Remove trainee

### Sessions Tab

- **Add Session**: Enter ID, Start Date, End Date, Max Capacity (≤100)
- **View**: See all sessions
- **Search**: Filter sessions
- **Delete**: Remove session

### Teams Tab

- **Create Team**: Enter ID, Course ID
- **Add Members**: Add Instructor to Team (max 2 teams per instructor)
- **View**: See all teams with member counts
- **Delete**: Remove team

### Enrollments Tab

- **Add Enrollment**: Enter ID, Trainee ID, Course ID, Session ID
- **View**: See all enrollments
- **Search**: Filter enrollments
- **Delete**: Remove enrollment

## Database Structure Summary

| Table            | Purpose                                   |
| ---------------- | ----------------------------------------- |
| Instructor       | Stores instructor information and status  |
| Course           | Stores course details                     |
| Training_Session | Stores training session schedules         |
| Trainee          | Stores trainee information                |
| Teaching_Team    | Links courses to teaching teams           |
| Instructor_Team  | Links instructors to teams (many-to-many) |
| Enrollment       | Links trainees to courses/sessions        |

## Important Constraints

| Constraint               | Limit         | Enforced By                |
| ------------------------ | ------------- | -------------------------- |
| Max Instructors          | 10            | Database Trigger           |
| Max Teams per Instructor | 2             | API Validation + Trigger   |
| Max Trainees per Session | 100           | API Validation + Trigger   |
| Unique Enrollment        | 1 per session | Database UNIQUE Constraint |

## Common Operations

### View All Data

1. Click on respective tab (Instructors, Courses, etc.)
2. Data loads automatically
3. Use search bar to filter

### Add New Record

1. Fill in all required fields (marked with \*)
2. Click "Add [Entity]" button
3. Success message appears
4. Data immediately reflects in table

### Delete Record

1. Locate record in table
2. Click "Delete" button
3. Confirm deletion in popup
4. Record removed from table

### Search Records

1. Click on relevant tab
2. Use search bar at top
3. Results filter in real-time

## Troubleshooting

### Server won't start

- Check if MySQL is running
- Verify DATABASE_URL in .env file
- Check if port 3000 is already in use

### Can't connect to database

- Verify DATABASE_URL format
- Check MySQL credentials
- Ensure database TRAINING exists
- Check if tables are created

### Dashboard won't load

- Check browser console for errors (F12)
- Verify server is running (http://localhost:3000)
- Check network tab in browser dev tools
- Ensure static files are in public/ directory

### Can't add/edit records

- Verify all required fields are filled
- Check browser console for errors
- Check server console for database errors
- Verify database constraints (max 10 instructors, etc.)

## API Testing

### Using cURL

```bash
# Get all instructors
curl http://localhost:3000/api/instructors

# Get dashboard stats
curl http://localhost:3000/api/dashboard/stats

# Add instructor
curl -X POST http://localhost:3000/api/instructors \
  -H "Content-Type: application/json" \
  -d '{"name":"John","specialization":"AI","status":"Teaching","email":null,"phone":null}'
```

### Using Postman

1. Create new GET request to `http://localhost:3000/api/instructors`
2. Send request
3. View JSON response

## File Locations

```
dbstudio/
├── src/
│   ├── index.js           Server entry point
│   ├── config.js          Environment config
│   ├── database.js        DB connection
│   ├── queries.js         Database queries
│   └── routes.js          API endpoints
├── public/
│   └── dashboard.html     Web interface
├── prisma/
│   └── schema.prisma      Prisma schema
├── package.json           Dependencies
├── database.sql           SQL setup
├── .env                   Environment variables
└── IMPLEMENTATION_GUIDE.md Full documentation
```

## Next Steps

1. ✅ Set up environment variables
2. ✅ Create database and tables
3. ✅ Start the server
4. ✅ Open dashboard in browser
5. ✅ Add sample data
6. ✅ Test all CRUD operations
7. Consider adding authentication
8. Consider adding validation rules
9. Consider adding pagination
10. Consider adding reporting features

## Support

For issues or questions:

1. Check IMPLEMENTATION_GUIDE.md for detailed documentation
2. Verify database structure against ER_DIAGRAM.md
3. Check server logs for error messages
4. Verify browser console for client-side errors

---

**Happy Database Management! 🎓**
