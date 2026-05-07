'use client';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import { fetchUserFromToken } from '@/service/homeService';
import { updateUserData } from '@/service/quizService';
import { setUser } from '@/store/commonSlice';
import { useRouter } from 'next/navigation';
import { useRef, useEffect } from 'react';

const PreloadTokenUser = ({ token }: { token: string }) => {
  const dispatch = useAppDispatch();
  const loaded = useRef(false);
  const router = useRouter();
  const { lang } = useAppSelector((state) => state.common);

  useEffect(() => {
    const clearStorage = () => {
      localStorage.removeItem('userData');
      localStorage.removeItem('groupData');
      localStorage.removeItem('groupName');
    };

    if (!loaded.current) {
      if (token) {
        localStorage.removeItem('userData');

        fetchUserFromToken(token)
          .then((data) => {
            const stringData = {
              ...data,
              group_user_id: JSON.stringify(data.group_user_id),
              language_id: JSON.stringify(data.language_id),
            };

            dispatch(setUser(stringData));

            return updateUserData({
              full_name: data.full_name,
              id: data.id,
              language: lang,
              token: token,
              group_user_id: data.group_user_id,
            });
          })
          .then((data) => {
            console.log('updated user', data);
          })
          .catch((err) => {
            clearStorage();
            console.log(err);
            window.location.href = '/';
          });
      }

      loaded.current = true;
    }
  }, [token]);

  return null;
};

export default PreloadTokenUser;
