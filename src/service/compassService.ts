import { CompassRecord } from '@/interface/GameStats';
import { requestApi } from './httpService';

export interface ICompassResultPayload {
  language: string;
  user_id: number;
  quizData: CompassRecord[];
  is_new: true | null;
  userGroupId?: number;
  compassUserAttemptId?: number | null;
}

export const fetchResult = (data: ICompassResultPayload) => {
  return requestApi(
    '/compassQuestion/getCompassResult',
    JSON.stringify(data),
    0,
    true,
    'application/json',
  );
};
export const fetchResultComplete = (data: ICompassResultPayload) => {
  return requestApi(
    '/compassQuestion/getCompassResult',
    JSON.stringify(data),
    0,
    true,
    'application/json',
    'POST',
    null,
    true,
  );
};

export const fetchResultById = (
  lang: string,
  token: string,
  compassUserAttemptId: string,
) => {
  const data = new FormData();
  data.append('language', lang);
  data.append('token', token);
  data.append('compassUserAttemptId', compassUserAttemptId);

  return requestApi('/compassQuestion/getShareResult', data, 0, true);
};
