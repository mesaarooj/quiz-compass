'use client';

import { Dropdown } from 'react-bootstrap';
import C from './InfoDropdown.module.scss';
import { useState } from 'react';
import { useAppSelector } from '@/hooks/storeHooks';
import { EQuizTypes } from '@/interface/GameStats';

const InfoDropdown = () => {
  const [show, setShow] = useState(false);
  const { activeQuizType } = useAppSelector((state) => state.gameStats);
  const { lang, translations } = useAppSelector((state) => state.common);

  const toggleDropDown = () => {
    setShow((show) => !show);
  };

  return translations ? (
    <Dropdown
      className={`${C.infoDropdown} ${
        lang === 'ar' || lang === 'fa' ? C.rtl : ''
      }`}
      show={show}
    >
      <Dropdown.Toggle onClick={toggleDropDown}>
        <div className={C.info}>
          <i className="icon icon-info"></i>
        </div>
      </Dropdown.Toggle>

      <Dropdown.Menu className={C.menu}>
        <Dropdown.Header className={C.header}>
          {activeQuizType === EQuizTypes.UnTimed && (
            <div className={C.notice}>
              <div className={C.item}>
                <i className="icon icon-comment"></i>
                <div
                  dangerouslySetInnerHTML={{
                    __html: translations.guess_profession_rule_1,
                  }}
                ></div>
              </div>
              <div className={C.item}>
                <i className={`${C.dropDown} icon icon-list`}></i>
                <div
                  dangerouslySetInnerHTML={{
                    __html: translations.guess_profession_rule_2,
                  }}
                ></div>
              </div>
              <div className={C.item}>
                <i className={`${C.dropDown} icon icon-close`}></i>
                <div
                  dangerouslySetInnerHTML={{
                    __html: translations.guess_profession_rule_3,
                  }}
                ></div>
              </div>
              <div className={C.item}>
                <i className="icon icon-hourglass"></i>
                <div
                  dangerouslySetInnerHTML={{
                    __html: translations.guess_profession_rule_4,
                  }}
                ></div>
              </div>
            </div>
          )}
          {activeQuizType === EQuizTypes.Timed && (
            <div className={C.notice}>
              <div className={C.item}>
                <i className="icon icon-comment"></i>
                <div
                  dangerouslySetInnerHTML={{
                    __html: translations.work_knowledge_rule_1,
                  }}
                ></div>
              </div>
              <div className={C.item}>
                <i className="icon icon-hour-timer"></i>
                <div
                  dangerouslySetInnerHTML={{
                    __html: translations.work_knowledge_rule_2,
                  }}
                ></div>
              </div>
              <div className={C.item}>
                <i className={`${C.dropDown} icon icon-clock`}></i>
                <div
                  dangerouslySetInnerHTML={{
                    __html: translations.work_knowledge_rule_3,
                  }}
                ></div>
              </div>
            </div>
          )}
          <div className={C.close} onClick={toggleDropDown}>
            <p>
              <i className="icon icon-minus"></i>
              close
            </p>
          </div>
        </Dropdown.Header>
      </Dropdown.Menu>
    </Dropdown>
  ) : (
    <></>
  );
};

export default InfoDropdown;
