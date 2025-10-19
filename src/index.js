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
  static load() {
    return read().then(data => json(data)).then(str => JSON.parse(str)).then(data => new GameSaving(data));
  }
}
