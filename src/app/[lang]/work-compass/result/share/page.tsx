'use client';

import { useAppSelector } from '@/hooks/storeHooks';
import Link from 'next/link';
import { Modal } from 'react-bootstrap';
import { FacebookIcon, FacebookShareButton } from 'react-share';

import C from './SharePreview.module.scss';

const page = ({ params }: { params: { lang: string } }) => {
  const { translations } = useAppSelector((state) => state.common);

  return translations ? (
    <>
      <Modal
        centered
        animation={false}
        show={true}
        className={`${C.customModal} ${
          params.lang === 'ar' || params.lang === 'fa' ? C.rtlModal : ''
        }`}
      >
        <Modal.Body>
          {translations ? (
            <>
              <button className={C.closeBtn}>
                <i className="icon icon-close"></i>
              </button>
              {window && (
                <>
                  <div className={C.title}>
                    <p>{translations.social_share}</p>
                  </div>
                  <div className={C.shareList}>
                    <FacebookShareButton
                      url={`${window.location.href.replace(
                        '/work-compass',
                        '',
                      )}/?id=0`}
                      quote={`Mitt framtidsyrke är preview. Vilket är ditt? Gör Yrkeskompassen nu och få reda på din byggframtid! preview/0?id=0`}
                      hashtag="#CompassQuiz"
                    >
                      <FacebookIcon />
                    </FacebookShareButton>
                    <Link
                      href={`sms:?&body=Mitt framtidsyrke är preview. Vilket är ditt? Gör Yrkeskompassen nu och få reda på din byggframtid! preview/0?id=0`}
                      className={`${C.iconContainer} ${C.mobile}`}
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

                <div className={C.copyContents}>
                  <input
                    type="text"
                    value={`preview/0?id=0`}
                    disabled
                    id="copyLink"
                  />
                  <button className={C.copy}>
                    {translations.share_copy}
                    <i className="icon icon-copy"></i>
                  </button>
                </div>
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

export default page;
