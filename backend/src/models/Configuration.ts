import mongoose, { Schema, Document } from 'mongoose';

export interface IConfiguration extends Document {
  configurationId: string;
  data: string[][];
  remark?: string;
}

const ConfigurationSchema: Schema = new Schema({
  configurationId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  data: {
    type: [[String]],
    required: true
  },
  remark: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

export default mongoose.model<IConfiguration>('Configuration', ConfigurationSchema);

