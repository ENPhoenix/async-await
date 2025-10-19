import GameSavingLoader from './index.js';

GameSavingLoader.load().then((saving) => {
  console.log('Id:', saving.id);
  console.log('Created:', saving.created);
  console.log('UserInfo:', saving.userInfo);
}, (error) => {
  console.error(error);
});
