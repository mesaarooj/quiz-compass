import Link from 'next/link';
import C from './notFound.module.scss';
const NotFound = ({ params }: { params: { lang: string } }) => {
  return (
    <div
      className={`page page--blue ${C.notFound} ${
        params.lang === 'ar' || params.lang === 'fa' ? C.rtl : ''
      }`}
    >
      <p>Something went wrong</p>
      <Link
        href={{
          pathname: `/${params.lang}`,
        }}
        className="btn btn--blue"
      >
        Go to homepage
      </Link>
    </div>
  );
};

export default NotFound;
