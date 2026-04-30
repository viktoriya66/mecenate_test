import { makeAutoObservable } from 'mobx';
import { FeedFilterValue, PostTier } from '../shared/types/common';

class FeedUiStore {
  tier: PostTier | undefined = undefined;
  simulateError = false;
  filter: FeedFilterValue = 'all';

  constructor() {
    makeAutoObservable(this);
  }

  setTier(value: PostTier | undefined) {
    this.tier = value;
  }

  setFilter(value: FeedFilterValue) {
    this.filter = value;
  }

  setSimulateError(value: boolean) {
    this.simulateError = value;
  }
}

export const feedUiStore = new FeedUiStore();