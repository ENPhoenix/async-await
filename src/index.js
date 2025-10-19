import read from './reader.js';
import json from './parser.js';

class GameSaving {
  constructor(data) {
    this.id = data.id;
    this.created = data.created;
    this.userInfo = data.userInfo;
  }
}

export default class GameSavingLoader {
  static async load() {
    try {
      const data = await read();
      const str = await json(data);
      const parsedData = JSON.parse(str);
      return new GameSaving(parsedData);
    } catch (error) {
      throw new Error('Failed to load game saving: ' + error.message);
    }
  }
}
