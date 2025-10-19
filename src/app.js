import GameSavingLoader from './index.js';

(async () => {
  try {
    const saving = await GameSavingLoader.load();
    console.log('Id:', saving.id);
    console.log('Created:', saving.created);
    console.log('UserInfo:', saving.userInfo);
  } catch (error) {
    console.error(error);
  }
})();
