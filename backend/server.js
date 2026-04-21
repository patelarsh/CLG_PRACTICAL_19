import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const app = express()
const PORT = Number(process.env.PORT || 5001)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/practical191'

app.use(cors())
app.use(express.json())

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    contactNumber: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true }
  },
  { timestamps: true }
)

const studentSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    course: { type: String, required: true, trim: true },
    branch: { type: String, required: true, trim: true },
    fee: { type: Number, required: true, min: 0 }
  },
  { timestamps: true }
)

const User = mongoose.model('User', userSchema)
const Student = mongoose.model('Student', studentSchema)

function isDatabaseConnected() {
  return mongoose.connection.readyState === 1
}

function sendDbUnavailable(res) {
  return res.status(503).json({
    success: false,
    code: 'DB_UNAVAILABLE',
    message: 'MongoDB is not connected. Please start MongoDB and try again.'
  })
}

function sendServerError(res, message, error) {
  console.error(message, error)
  return res.status(500).json({
    success: false,
    code: 'INTERNAL_ERROR',
    message
  })
}

app.get('/api/health', (_req, res) => {
  return res.json({
    success: true,
    databaseConnected: isDatabaseConnected()
  })
})

app.post('/api/auth/signup', async (req, res) => {
  if (!isDatabaseConnected()) {
    return sendDbUnavailable(res)
  }

  try {
    const { name, email, contactNumber, password } = req.body
    if (!name || !email || !contactNumber || !password) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'name, email, contactNumber, and password are required.'
      })
    }

    const existingUser = await User.findOne({ email: String(email).toLowerCase() })
    if (existingUser) {
      return res.status(409).json({
        success: false,
        code: 'EMAIL_EXISTS',
        message: `A user with email ${email} already exists.`
      })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const created = await User.create({
      name,
      email,
      contactNumber,
      passwordHash
    })

    return res.status(201).json({
      success: true,
      message: 'Registration successful.',
      user: {
        id: created._id,
        name: created.name,
        email: created.email,
        contactNumber: created.contactNumber
      }
    })
  } catch (error) {
    return sendServerError(res, 'Sign-up failed due to an unexpected server error.', error)
  }
})

app.post('/api/auth/signin', async (req, res) => {
  if (!isDatabaseConnected()) {
    return sendDbUnavailable(res)
  }

  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'email and password are required.'
      })
    }

    const user = await User.findOne({ email: String(email).toLowerCase() })
    if (!user) {
      return res.status(401).json({
        success: false,
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid email or password.'
      })
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash)
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid email or password.'
      })
    }

    return res.json({
      success: true,
      message: 'Sign-in successful.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        contactNumber: user.contactNumber
      }
    })
  } catch (error) {
    return sendServerError(res, 'Sign-in failed due to an unexpected server error.', error)
  }
})

app.get('/api/students', async (_req, res) => {
  if (!isDatabaseConnected()) {
    return sendDbUnavailable(res)
  }

  try {
    const students = await Student.find().sort({ createdAt: -1 })
    return res.json({ success: true, students })
  } catch (error) {
    return sendServerError(res, 'Failed to fetch student records.', error)
  }
})

app.post('/api/students', async (req, res) => {
  if (!isDatabaseConnected()) {
    return sendDbUnavailable(res)
  }

  try {
    const { studentId, name, course, branch, fee } = req.body
    if (!studentId || !name || !course || !branch || fee === undefined) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'studentId, name, course, branch, and fee are required.'
      })
    }

    const existing = await Student.findOne({ studentId })
    if (existing) {
      return res.status(409).json({
        success: false,
        code: 'STUDENT_ID_EXISTS',
        message: `Student ID ${studentId} already exists.`
      })
    }

    const createdStudent = await Student.create({
      studentId,
      name,
      course,
      branch,
      fee: Number(fee)
    })

    return res.status(201).json({ success: true, student: createdStudent })
  } catch (error) {
    return sendServerError(res, 'Failed to create student record.', error)
  }
})

app.put('/api/students/:id', async (req, res) => {
  if (!isDatabaseConnected()) {
    return sendDbUnavailable(res)
  }

  try {
    const { id } = req.params
    const { studentId, name, course, branch, fee } = req.body

    if (!studentId || !name || !course || !branch || fee === undefined) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'studentId, name, course, branch, and fee are required.'
      })
    }

    const duplicate = await Student.findOne({ studentId, _id: { $ne: id } })
    if (duplicate) {
      return res.status(409).json({
        success: false,
        code: 'STUDENT_ID_EXISTS',
        message: `Student ID ${studentId} already exists.`
      })
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      {
        studentId,
        name,
        course,
        branch,
        fee: Number(fee)
      },
      { new: true, runValidators: true }
    )

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        code: 'NOT_FOUND',
        message: `Student record ${id} was not found.`
      })
    }

    return res.json({ success: true, student: updatedStudent })
  } catch (error) {
    return sendServerError(res, 'Failed to update student record.', error)
  }
})

app.delete('/api/students/:id', async (req, res) => {
  if (!isDatabaseConnected()) {
    return sendDbUnavailable(res)
  }

  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id)
    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        code: 'NOT_FOUND',
        message: `Student record ${req.params.id} was not found.`
      })
    }

    return res.json({ success: true, message: 'Student record deleted successfully.' })
  } catch (error) {
    return sendServerError(res, 'Failed to delete student record.', error)
  }
})

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log(`MongoDB connected: ${MONGODB_URI}`)
    app.listen(PORT, () => {
      console.log(`Backend running on http://localhost:${PORT}`)
    })
  })
  .catch((error) => {
    console.error('MongoDB connection failed', error)
    process.exit(1)
  })
