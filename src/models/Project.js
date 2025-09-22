const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    trim: true,
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  budget: {
    type: Number,
    required: [true, 'Project budget is required'],
    min: [1, 'Budget cannot be less than 1'],
    max: [1000000, 'Budget cannot exceed 1,000,000']
  },
  deadline: {
    type: Date,
    required: [true, 'Project deadline is required'],
    validate: {
      validator: function(value) {
        return value > new Date(); 
      },
      message: 'Deadline must be a future date'
    }
  },
  category: {
    type: String,
    required: [true, 'Project category is required'],
    enum: ['web-development', 'mobile-development', 'graphic-design', 'content-writing', 'digital-marketing', 'other']
  },
  status: {
    type: String,
    enum: ['open', 'in-progress', 'completed', 'cancelled'],
    default: 'open'
  },
  employer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Employer is required']
  },
  assignedFreelancer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  requiredSkills: {
    type: [String],
    validate: {
      validator: (arr) => Array.isArray(arr) && arr.length > 0,
      message: 'At least one required skill is needed'
    }
  },
  attachments: [{
    type: String,
    trim: true
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

projectSchema.virtual('duration').get(function() {
  if (this.deadline) {
    const now = new Date();
    const diffTime = this.deadline - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  }
  return null;
});

projectSchema.virtual('statusText').get(function() {
  const statusMap = {
    'open': 'Açık',
    'in-progress': 'Devam Ediyor',
    'completed': 'Tamamlandı',
    'cancelled': 'İptal Edildi'
  };
  return statusMap[this.status] || this.status;
});

projectSchema.index(
  { title: 'text', description: 'text' },
  { weights: { title: 5, description: 1 } }
);
projectSchema.index({ category: 1, status: 1 });
projectSchema.index({ budget: 1 });
projectSchema.index({ deadline: 1 });

const Project = mongoose.model('Project', projectSchema);

module.exports = Project;