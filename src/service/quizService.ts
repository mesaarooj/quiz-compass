import { TimedRecord, UntimedRecord } from '@/interface/GameStats';
import { requestApi } from './httpService';

export interface IUserRequest {
  language: string;
  full_name?: string;
  groupId?: number;
}

export const saveUsername = (data: IUserRequest | null) => {
  const formdata = new FormData();
  if (data) {
    formdata.append('language', data.language);

    if (data.full_name) {
      formdata.append('full_name', data.full_name);
    }
    if (data.groupId) {
      formdata.append('group_user_id', JSON.stringify(data.groupId));
    }
  }

  formdata.append('quiz_type', '3');

  return requestApi('/participant/store', formdata, 0, true);
};

export const fetchTimeQuizData = async (language: string) => {
  return await requestApi('/quizQuestion/get', null, 0, true);
};

export const fetchUntimedQuizData = async (
  lang: string,
  excludedIds: number[],
) => {
  const data = new FormData();
  data.append('language', lang);
  data.append('exclude_ids', JSON.stringify(excludedIds));

  return await requestApi('/quizQuestion/get', data, 0, true);
};

export const fetchUntimedQuizDataById = async (lang: string, id: number) => {
  const data = new FormData();
  data.append('language', lang);
  data.append('profession_id', JSON.stringify(id));

  return await requestApi(
    '/quizQuestion/getProfessionAllQuizQuetion',
    data,
    0,
    true,
  );
};

export const fetchTimeQuizSettings = () =>
  requestApi('/setting/get', null, 0, true);

export const fetchTimedQuizData = (lang: string, professionId: number) => {
  const data = new FormData();
  data.append('language', lang);
  data.append('professionId', JSON.stringify(professionId));

  return requestApi('/timeLimitQuestion/get', data, 0, true);
};

export const fetchCompassQuizData = (lang: string) => {
  const data = new FormData();
  data.append('language', lang);

  return requestApi('/compassQuestion/get', data, 0, true);
};
export interface UntimedPostData {
  questionId: number;
  answerId: number;
  isCorrect: number;
  scoreId: number;
}
export const postUntimedQuizData = (
  language: string,
  user_id: number,
  quizData: UntimedPostData[],
  userGroupId?: number,
) => {
  const data = {
    language,
    user_id,
    quizData,
    userGroupId,
  };

  return requestApi(
    '/quizQuestion/getQuizResult',
    JSON.stringify(data),
    0,
    true,
    'application/json',
  );
};

export interface TimedPostData {
  questionId: number;
  answerId: number;
  isCorrect: number;
  timeSpend: number;
}
export const postTimedQuizData = (
  language: string,
  user_id: number,
  quizData: TimedPostData[],
  userGroupId?: number,
) => {
  const data = {
    language,
    user_id,
    quizData,
    userGroupId,
  };

  return requestApi(
    '/timeLimitQuestion/getTimeQuizResult',
    JSON.stringify(data),
    0,
    true,
    'application/json',
  );
};

export interface IUpdateDataPayload {
  id: number;
  token: string;
  full_name?: string;
  language: string;
  completed?: boolean;
  compass_completed?: boolean;
  is_share?: boolean;
  group_user_id?: number;
  clicked_readmore_profession_from_compass?: boolean;
  clicked_quiz_from_compass?: boolean;
  clicked_compass_again?: boolean;
}

export const updateUserData = (data: IUpdateDataPayload) => {
  const updatedData = {
    ...data,
    quiz_type: 3,
  };

  return requestApi(
    '/participant/update',
    JSON.stringify(updatedData),
    0,
    true,
    'application/json',
  );
};
