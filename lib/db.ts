import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('helios.db');

export const init = () => {
  const promise = new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'CREATE TABLE IF NOT EXISTS user (id INTEGER PRIMARY KEY NOT NULL, phoneNumber TEXT NOT NULL, isRegistered INTEGER NOT NULL);',
        [],
        () => {
          resolve(true);
        },
        (_, err) => {
          reject(err);
          return false;
        }
      );
    });
  });
  return promise;
};
