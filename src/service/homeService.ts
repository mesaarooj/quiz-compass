import { requestApi } from './httpService';

export const fetchLanguages = () => {
  return requestApi('/language/get', null, 0, true);
};
export const fetchProfessions = (lang: string) => {
  const data = new FormData();
  data.append('language', lang);

  return requestApi('/profession/get', data, 0, true);
};
export const fetchGroupData = (ref: string, url: string) => {
  const data = new FormData();
  data.append('ref', ref);
  data.append('url', url);

  return requestApi(`/userGroup/getQrUpdate`, data, 0, true);
};
export const fetchTranslation = (lang: string) => {
  const data = new FormData();
  data.append('language', lang);

  return requestApi(`/translateSystemText`, data, 0, true);
};
export const fetchUserFromToken = (
  token: string,
): Promise<{
  id: number;
  token: string;
  full_name: string;
  language_id: number;
  ip: string;
  group_user_id: number;
}> => {
  const data = new FormData();
  data.append('token', token);

  return requestApi('/participant/getUsers', data, 0, true);
};
