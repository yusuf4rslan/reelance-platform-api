const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [50, "Name must be less than 50 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please provide a valid email address",
      ],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false,
    },
    role: {
      type: String,
      enum: ["freelancer", "employer", "admin"],
      default: "freelancer",
    },
    bio: {
      type: String,
      maxlength: [500, "Bio must be less than 500 characters"],
      default: "",
    },
    skills: [
      {
        type: String,
        trim: true,
      },
    ],
    company: {
      type: String,
      trim: true,
      maxlength: [100, "Company name must be less than 100 characters"],
    },
    avatar: {
      type: String,
      default:
        "https://cdn.pixabay.com/photo/2022/12/01/04/42/man-7628305_1280.jpg",
    },
    phone: {
      type: String,
      trim: true,
      match: [/^\+?[1-9]\d{1,15}$/, "Please provide a valid phone number"],
    },
    location: {
      type: String,
      trim: true,
      maxlength: [100, "Location must be less than 100 characters"],
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);
userSchema.virtual("passwordChangedAt").get(function () {
  if (this.password) {
    return this.updatedAt;
  }
  return undefined;
});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};
userSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
  if (this.passwordChangedAt) {
    const changedTimestamp = parseInt(
      this.passwordChangedAt.getTime() / 1000,
      10
    );
    return JWTTimestamp < changedTimestamp;
  }
  return false;
};

userSchema.add({
  passwordResetToken: { type: String, select: false },
  passwordResetExpires: { type: Date, select: false },
});

const User = mongoose.model("User", userSchema);
module.exports = User;
