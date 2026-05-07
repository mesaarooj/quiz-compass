import { requestApi } from './httpService';

export const fetchTimePreview = (lang: string, slug: string) => {
  const data = new FormData();
  data.append('language', lang);
  data.append('slug', slug);

  return requestApi('/timeLimitQuestion/getPreviewTimeQuetion', data, 0, true);
};
export const fetchUnTimePreview = (lang: string, slug: string) => {
  const data = new FormData();
  data.append('language', lang);
  data.append('slug', slug);

  return requestApi('/quizQuestion/getPreviewQuizQuetion', data, 0, true);
};
export const fetchCompassPreview = (lang: string, slug: string) => {
  const data = new FormData();
  data.append('language', lang);
  data.append('slug', slug);

  return requestApi(
    '/compassQuestion/getPreviewCompassQuestion',
    data,
    0,
    true,
  );
};
