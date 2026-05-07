/** @type {import('next').NextConfig} */
const {
  PHASE_DEVELOPMENT_SERVER,
  PHASE_PRODUCTION_BUILD,
} = require('next/constants');

module.exports = (phase) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  const isProd =
    phase === PHASE_PRODUCTION_BUILD && process.env.STAGING !== '1';

  const isStaging =
    phase === PHASE_PRODUCTION_BUILD && process.env.STAGING === '1';

  console.log(`isDev:${isDev}  isProd:${isProd}   isStaging:${isStaging}`);

  let envData = {};

  if (isProd) {
    envData = {
      COMPASS_URL: 'compassbygg.vercel.app',
      BUILDING_URL: 'quizbygg.vercel.app',
      API_URL: 'https://bynquizadmin.websearchpro.net/api/v1',
      APP_URL: 'https://compassbygg.vercel.app',
      ENV_TYPE: 'development',
    };
  } else if (isStaging) {
    envData = {
      COMPASS_URL: 'localhost:3000',
      BUILDING_URL: 'localhost:3000',
      API_URL: 'http://127.0.0.1:8000/api/v1',
      APP_URL: 'http://localhost:3000',
      ENV_TYPE: 'staging',
    };
  } else {
    envData = {
      COMPASS_URL: 'compassbygg.vercel.app',
      BUILDING_URL: 'quizbygg.vercel.app',
      API_URL: 'https://bynquizadmin.websearchpro.net/api/v1',
      APP_URL: 'https://compassbygg.vercel.app',
      ENV_TYPE: 'development',
    };
  }

  return {
    transpilePackages: ['gsap'],
    env: {
      ...envData,
      //Shared env variables goes here
    },
    images: {
      domains: [
        'bynquizadmin.websearchpro.net',
        'quizadmin.websearchpro.net',
        'quizadmin.byggdinframtid.se',
      ],
    },
  };
};
