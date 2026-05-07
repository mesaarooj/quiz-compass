'use client';

import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import { fetchGroupData, fetchUserFromToken } from '@/service/homeService';
import { saveUsername, updateUserData } from '@/service/quizService';
import {
  IGroupData,
  IUserData,
  clearUser,
  setGroupData,
  setGroupName,
  setUser,
} from '@/store/commonSlice';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

const PreloadUser = ({ lang, token }: { lang: string; token?: string }) => {
  const loader = useRef(false);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { userData, groupData, groupName } = useAppSelector(
    (state) => state.common,
  );
  const clearStorage = () => {
    localStorage.removeItem('userData');
    localStorage.removeItem('groupData');
    localStorage.removeItem('groupName');
    dispatch(clearUser());
  };
  const validateToken = (localToken: string) => {
    fetchUserFromToken(localToken)
      .then((data) => {
        if (!data) {
          throw Error('User not found');
        }
      })
      .catch((err) => {
        clearStorage();
        window.location.reload();
        console.log(err);
      });
  };
  const setUserAndGroupData = (parsedData: IUserData) => {
    dispatch(setUser(parsedData));

    const groupName = localStorage.getItem('groupName');
    if (groupName) {
      dispatch(setGroupName(groupName));
    }
    const localGroupData = localStorage.getItem('groupData');

    if (localGroupData) {
      dispatch(setGroupData(JSON.parse(localGroupData)));
    }
  };

  const clearData = (err: any) => {
    console.log(err);
    clearStorage();
    window.location.reload();
  };

  const createNewUser = (lang: string, id?: number) => {
    saveUsername(
      groupData ? { groupId: id, language: lang } : { language: lang },
    )
      .then((data) => {
        dispatch(setUser(data));
      })
      .catch((err) => {
        clearData(err);
      });
  };
  const reValidatedGroupLink = (
    slug: string,
    groupData: string,
    userdata: IUserData,
  ) => {
    fetchGroupData(slug, `${process.env.APP_URL}/${slug}`)
      .then((data) => {
        if (data) {
          return data;
        } else {
          throw Error('No module found');
        }
      })
      .then((data) => {
        const parsedLocalGroup: IGroupData = JSON.parse(groupData);

        if (+parsedLocalGroup.id !== +userdata.group_user_id) {
          createNewUser(lang, parsedLocalGroup?.id);
        } else {
          const localToken = userdata.token;

          //Revalidate if the user exists
          validateToken(localToken);

          //set group and user data to state
          setUserAndGroupData(userdata);
        }
      })
      .catch((err) => {
        clearData(err);
      });
  };

  useEffect(() => {
    if (!loader.current) {
      if (token) {
        clearStorage();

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
            window.location.reload();

            console.log(err);
          });
      } else {
        const localUser = localStorage.getItem('userData');

        if (!localUser) {
          createNewUser(lang, groupData?.id);
        } else if (userData) {
        } else {
          const localUserData: IUserData = JSON.parse(localUser);
          const localGroupData = localStorage.getItem('groupData');
          const localGroupName = localStorage.getItem('groupName');

          if (localGroupData) {
            if (localGroupName) {
              reValidatedGroupLink(
                localGroupName,
                localGroupData,
                localUserData,
              );
            } else {
              clearData('err');
            }
          } else {
            const localToken = localUserData.token;

            //Revalidate if the user exists
            validateToken(localToken);

            //set group and user data to state
            setUserAndGroupData(localUserData);
          }
        }
      }

      loader.current = true;
    }
  }, [token]);

  return null;
};

export default PreloadUser;
