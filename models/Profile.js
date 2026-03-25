const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  bio: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  skills: [{
    type: String
  }],
  contactEmail: {
    type: String
  },
  linkedinUrl: {
    type: String
  },
  githubUrl: {
    type: String
  },
  whatsappUrl: {
    type: String
  },
});

module.exports = mongoose.model('Profile', ProfileSchema);
