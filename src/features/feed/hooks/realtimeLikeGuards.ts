// Временно игнорируем отложенный like_updated после своего лайка, чтобы счетчик не прыгал.
const LIKE_UPDATE_IGNORE_MS = 3500;

const ignoreLikeUpdatesUntil = new Map<string, number>();

export const markPostLikeUpdateAsLocal = (postId: string) => {
  ignoreLikeUpdatesUntil.set(postId, Date.now() + LIKE_UPDATE_IGNORE_MS);
};

export const shouldIgnoreLikeUpdate = (postId: string) => {
  const ignoreUntil = ignoreLikeUpdatesUntil.get(postId);
  if (!ignoreUntil) {
    return false;
  }
  if (Date.now() >= ignoreUntil) {
    ignoreLikeUpdatesUntil.delete(postId);
    return false;
  }
  return true;
};