import { makeAutoObservable } from 'mobx';
import { env } from '../config/env';

class SessionStore {
  userUuid = env.userUuid;

  constructor() {
    makeAutoObservable(this);
  }

  setUserUuid(value: string) {
    this.userUuid = value;
  }
}

export const sessionStore = new SessionStore();