const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Username is required"],
    minlength: [4, "Username must be at least 4 characters"],
    maxlength: [100, "Username must not exceed 100 characters"]
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    validate: {
      validator: function (v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      },
      message: "Please enter a valid email address"
    }
  },
  city: {
    type: String,
    required: [true, "City is required"],
    validate: {
      validator: function (v) {
        return /^[a-zA-Z ]+$/.test(v);
      },
      message: "City must contain only alphabets and spaces"
    }
  },
  website: {
    type: String,
    required: [true, "Website is required"],
    validate: {
      validator: function (v) {
        return /^https?:\/\/.+/.test(v);
      },
      message: "Website must be a valid URL starting with http or https"
    }
  },
  zipcode: {
    type: String,
    required: [true, "Zipcode is required"],
    validate: {
      validator: function (v) {
        return /^\d{5}-\d{4}$/.test(v);
      },
      message: "Zipcode must follow the format DDDDD-DDDD (e.g. 12345-1234)"
    }
  },
  phone: {
    type: String,
    required: [true, "Phone is required"],
    validate: {
      validator: function (v) {
        return /^\d-\d{3}-\d{3}-\d{4}$/.test(v);
      },
      message: "Phone must follow the format D-DDD-DDD-DDDD (e.g. 1-123-123-1234)"
    }
  }
});

module.exports = mongoose.model("User", UserSchema);
