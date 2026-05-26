import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';


const DATA_DIR = path.resolve('./data');


class MockDocument {
  constructor(modelName, data) {
    this._modelName = modelName;
    Object.assign(this, data);
    if (!this._id) {
      this._id = Math.random().toString(36).substring(2, 9) + Date.now().toString(36).slice(-4);
    }
  }

  async save() {
    const filePath = path.join(DATA_DIR, `${this._modelName.toLowerCase()}.json`);
    let list = [];
    if (fs.existsSync(filePath)) {
      try {
        list = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      } catch (err) {
        list = [];
      }
    }
    const idx = list.findIndex(item => item._id === this._id);
    const dataToSave = { ...this };
    delete dataToSave._modelName;
    
    if (idx >= 0) {
      list[idx] = dataToSave;
    } else {
      list.push(dataToSave);
    }
    
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(list, null, 2));
    return this;
  }
}


class MockModel {
  constructor(name) {
    this.name = name;
    this.filePath = path.join(DATA_DIR, `${name.toLowerCase()}.json`);
  }

  _read() {
    if (!fs.existsSync(this.filePath)) {
      return [];
    }
    try {
      return JSON.parse(fs.readFileSync(this.filePath, 'utf8'));
    } catch (err) {
      return [];
    }
  }

  _write(data) {
    fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
  }

  async find(query = {}) {
    let items = this._read();
    return items.filter(item => {
      for (let key in query) {
        if (query[key] && typeof query[key] === 'object' && query[key].$ne !== undefined) {
          if (item[key] === query[key].$ne) return false;
        } else {
          if (item[key] !== query[key]) return false;
        }
      }
      return true;
    }).map(item => new MockDocument(this.name, item));
  }

  async findOne(query = {}) {
    let items = this._read();
    const found = items.find(item => {
      for (let key in query) {
        if (item[key] !== query[key]) return false;
      }
      return true;
    });
    return found ? new MockDocument(this.name, found) : null;
  }

  async findById(id) {
    return this.findOne({ _id: id });
  }

  async create(data) {
    const doc = new MockDocument(this.name, data);
    await doc.save();
    return doc;
  }

  async findByIdAndUpdate(id, update, options = {}) {
    let items = this._read();
    const idx = items.findIndex(item => item._id === id);
    if (idx === -1) return null;
    
    const fieldsToUpdate = update.$set ? update.$set : update;
    items[idx] = { ...items[idx], ...fieldsToUpdate, _id: id };
    this._write(items);
    return new MockDocument(this.name, items[idx]);
  }

  async findByIdAndDelete(id) {
    let items = this._read();
    const idx = items.findIndex(item => item._id === id);
    if (idx === -1) return null;
    const deleted = items.splice(idx, 1)[0];
    this._write(items);
    return new MockDocument(this.name, deleted);
  }
}


global.isMockDB = true;

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.warn('\n======================================================');
    console.warn('⚠️  MONGO_URI not configured in .env.');
    console.warn('➡️  Falling back to file-system JSON database in ./data/');
    console.warn('======================================================\n');
    global.isMockDB = true;
    return;
  }

  try {
    
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3000
    });
    console.log('⚡ Connected to MongoDB successfully.');
    global.isMockDB = false;
  } catch (error) {
    console.warn('\n======================================================');
    console.warn('⚠️  Could not connect to MongoDB:', error.message);
    console.warn('➡️  Falling back to file-system JSON database in ./data/');
    console.warn('======================================================\n');
    global.isMockDB = true;
  }
};

export const getModel = (name, schemaDefinition) => {
  if (global.isMockDB) {
    return new MockModel(name);
  }
  
  
  if (mongoose.models[name]) {
    return mongoose.models[name];
  }
  
  const schema = new mongoose.Schema(schemaDefinition, { timestamps: true });
  return mongoose.model(name, schema);
};
