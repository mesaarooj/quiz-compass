'use client';

import C from './Header.module.scss';
import { useEffect, useState } from 'react';

import Link from 'next/link';
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/hooks/storeHooks';
import PriorityImage from '../container/PriorityImage';

import LogoH from '/public/images/logo.png';

import InfoDropdown from '../container/InfoDropdown';
import { resetBuildingQuizRecords } from '@/store/gameStatsSlice';

import { FacebookIcon, FacebookShareButton } from 'react-share';
import { Modal } from 'react-bootstrap';
import { IResultData } from '../container/ProfessionCard';
import { IUserData } from '@/store/commonSlice';
import { IUpdateDataPayload, updateUserData } from '@/service/quizService';

const Header = () => {
  const pathname = usePathname();
  const params = useParams();
  const searchParams = useSearchParams();

  const dispatch = useAppDispatch();
  const [copyMsg, setCopyMsg] = useState<string | null>(null);

  const {
    answerActive,
    lang: langInState,
    translations,
    userData,
    groupData,
    compassUserAttemptId,
    groupName,
  } = useAppSelector((state) => state.common);
  const { languages } = useAppSelector((state) => state.home);
  const { result } = useAppSelector((state) => state.compass);

  const [showLanguages, setShowLanguages] = useState(false);
  const [showLanguageSwitch, setShowLanguageSwitch] = useState(true);

  const [isResult, setIsResult] = useState(false);
  const [infoVisible, setInfoVisible] = useState(false);

  const [modalShow, setModalShow] = useState(false);
  const [profession, setProfession] = useState<IResultData | null>(null);

  useEffect(() => {
    if (pathname.includes('/work-compass/result')) {
      setIsResult(true);
    } else {
      setIsResult(false);
    }

    if (pathname.includes('/preview')) {
      setShowLanguageSwitch(false);
    } else {
      setShowLanguageSwitch(true);
    }

    if (
      pathname === `/${langInState}/building-quiz/untimed-quiz` ||
      pathname === `/${langInState}/building-quiz/timed-quiz` ||
      pathname.includes(`/${langInState}/building-quiz/timed-quiz/answer`) ||
      pathname.includes(`/${langInState}/building-quiz/untimed-quiz/answer`)
    ) {
      setInfoVisible(false);
    } else if (
      ((pathname !== `/${langInState}/building-quiz/untimed-quiz` ||
        pathname !== `/${langInState}/building-quiz/timed-quiz`) &&
        pathname.includes('/building-quiz/untimed-quiz')) ||
      pathname.includes('/building-quiz/timed-quiz')
    ) {
      setInfoVisible(true);
    } else {
      setInfoVisible(false);
    }
  }, [pathname, langInState]);

  useEffect(() => {
    if (!result || result.length === 0) return;

    setProfession(result[0]);
  }, [result]);

  const redirectedPathName = (lang: string) => {
    const segments = pathname.split('/');
    segments[1] = lang;

    return `${segments.join('/')}?${searchParams}`;
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setCopyMsg(null);
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [copyMsg]);

  const resetState = () => {
    dispatch(resetBuildingQuizRecords(null));
  };

  const captureShare = (user: IUserData | null) => {
    if (!user) return;

    let data: IUpdateDataPayload = {
      id: user.id,
      language: langInState,
      token: user.token,
      is_share: true,
    };

    if (groupData) {
      data = {
        ...data,
        group_user_id: groupData.id,
      };
    }

    updateUserData(data);
  };

  const handleReplayClick = () => {
    if (userData) {
      updateUserData({
        id: userData.id,
        language: langInState,
        token: userData.token,
        group_user_id: +userData.group_user_id,
        clicked_compass_again: true,
      });
    }
  };
  return translations ? (
    <>
      <header
        className={`${C.header} ${answerActive ? C.hide : ''} ${
          langInState === 'ar' || langInState === 'fa' ? C.rtl : ''
        }`}
        dir={'ltr'}
      >
        <div className={C.headerLogo}>
          <Link href={{ pathname: `/${langInState}` }} onClick={resetState}>
            <div className={C.logo}>
              <PriorityImage src={LogoH} alt="logo" width={1005} height={302} />
              <div className={C.logoTxt}>
                <p>
                  <span>{translations.welcome_logo_number}</span>
                  {translations.welcome_logo_title}
                </p>
              </div>
            </div>
          </Link>
        </div>
        {isResult && !showLanguages && (
          <div className={C.gameActions}>
            <Link
              href={{
                pathname: `/${langInState}`,
                query: groupName
                  ? {
                      groupId: groupName,
                    }
                  : {},
              }}
              onClick={handleReplayClick}
            >
              <i className="icon icon-reload"></i>{' '}
              {translations.compass_result_redo_work}
            </Link>

            <button className={C.shareBtn} onClick={() => setModalShow(true)}>
              <i className="icon icon-share"></i>{' '}
              {translations.compass_result_share}
            </button>
          </div>
        )}

        {showLanguages && (
          <div className={C.languageScroller}>
            <ul>
              {languages.length > 0 &&
                languages.map((lang) => {
                  if (lang.code.toLowerCase() === langInState) {
                    return null;
                  }

                  return (
                    <li key={lang.id}>
                      <Link
                        href={redirectedPathName(lang.code.toLowerCase())}
                        className={`${lang.code.toLowerCase()}`}
                      >
                        {lang.name}
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </div>
        )}
        <div className={C.languageSwitcher}>
          {!showLanguages && infoVisible && <InfoDropdown />}

          <div className={C.switch}>
            <button
              type="button"
              aria-label="language switcher"
              onClick={() =>
                showLanguageSwitch ? setShowLanguages((value) => !value) : {}
              }
            >
              <p>
                <i className="icon icon-globe"></i>
                {langInState.toUpperCase()}
              </p>
            </button>
          </div>
        </div>
      </header>
      <Modal
        centered
        animation={false}
        show={modalShow}
        className={`${C.customModal} ${
          langInState === 'ar' || langInState === 'fa' ? C.rtlModal : ''
        }`}
      >
        <Modal.Body>
          {translations ? (
            <>
              <button
                onClick={() => setModalShow(false)}
                className={C.closeBtn}
              >
                <i className="icon icon-close"></i>
              </button>
              {window && userData && profession && (
                <>
                  <div className={C.title}>
                    <p>{translations.social_share}</p>
                  </div>
                  <div className={C.shareList}>
                    <FacebookShareButton
                      url={`${process.env.APP_URL}${
                        groupName ? `/${groupName}` : ''
                      }`}
                      quote={translations.sms_text
                        .replace('###PROFESION NAME###', profession.name)
                        .replace(
                          '##LINK TO COMPASS###',
                          `${process.env.APP_URL}${
                            groupName ? `/${groupName}` : ''
                          }`,
                        )}
                      hashtag="#CompassQuiz"
                      onClick={() => captureShare(userData)}
                    >
                      <FacebookIcon />
                    </FacebookShareButton>
                    <Link
                      href={`sms:?&body=${translations.sms_text
                        .replace('###PROFESION NAME###', profession.name)
                        .replace(
                          '##LINK TO COMPASS###',
                          `${process.env.APP_URL}${
                            groupName ? `/${groupName}` : ''
                          }`,
                        )}`}
                      className={`${C.iconContainer} ${C.mobile}`}
                      onClick={() => captureShare(userData)}
                    >
                      <i className="icon icon-sms"></i>
                    </Link>
                  </div>
                </>
              )}
              <div className={C.copyContainer}>
                <div className={C.subTitle}>
                  <p>{translations.share_using_link} </p>
                </div>

                {userData && userData.token && (
                  <div className={C.copyContents}>
                    <input
                      type="text"
                      value={`${process.env.APP_URL}${
                        groupName ? `/${groupName}` : ''
                      }`}
                      disabled
                      id="copyLink"
                    />
                    <button
                      className={C.copy}
                      onClick={() => {
                        if (copyMsg !== null) return;

                        setCopyMsg(translations.copy_to_clipboard);
                        captureShare(userData);

                        navigator?.clipboard?.writeText(
                          `${process.env.APP_URL}${
                            groupName ? `/${groupName}` : ''
                          }`,
                        );
                      }}
                    >
                      {translations.share_copy}
                      <i className="icon icon-copy"></i>
                    </button>
                  </div>
                )}
                {copyMsg !== null && (
                  <div className={C.copyMsg}>
                    <p>{copyMsg}</p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <></>
          )}
        </Modal.Body>
      </Modal>
    </>
  ) : (
    <></>
  );
};

export default Header;
