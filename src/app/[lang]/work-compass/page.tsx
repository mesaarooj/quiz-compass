import { redirect } from 'next/navigation';

const page = ({ params }: { params: { lang: string } }) => {
  redirect(`/${params.lang}`);
  return null;
};

export default page;
