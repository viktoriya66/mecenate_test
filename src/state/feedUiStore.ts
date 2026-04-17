import { makeAutoObservable } from 'mobx';
import { PostTier } from '../shared/types/common';

class FeedUiStore {
  tier: PostTier | undefined = undefined;
  simulateError = false;

  constructor() {
    makeAutoObservable(this);
  }

  setTier(value: PostTier | undefined) {
    this.tier = value;
  }

  setSimulateError(value: boolean) {
    this.simulateError = value;
  }
}

export const feedUiStore = new FeedUiStore();