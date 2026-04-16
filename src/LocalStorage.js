export const GetUserData = (data) => {
  return JSON.parse(localStorage.getItem(data));
};

export const SetUserData = (key, value) => {
  return localStorage.setItem(key, JSON.stringify(value));
};

export const RemoveUserData = (data) => {
  return localStorage.removeItem(`${data}`);
};
