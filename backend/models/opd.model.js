import mongoose from 'mongoose';

const opdVisitSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  visitDate: {
    type: Date,
    default: Date.now
  },
  remarks: {
    type: String,
    required: false
  },
  counter: {
    type: Number,
    min: 1
  },
}, { timestamps: true });

const OPDVisit = mongoose.model('OPDVisit', opdVisitSchema);
export default OPDVisit;
