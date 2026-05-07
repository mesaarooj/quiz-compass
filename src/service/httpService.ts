export const requestApi: (
  apiEndpoint: string,
  data?: any,
  revalidate?: number | false | null,
  returnData?: boolean,
  contentType?: string | null,
  method?: 'POST' | 'GET',
  token?: string | null,
  completeData?: boolean,
) => Promise<any> = async (
  apiEndpoint,
  data = null,
  revalidate = null,
  returnData = false,
  contentType = null,
  method = 'POST',
  token = null,
  completeData = false,
) => {
  const options: RequestInit = {
    method: method,
    cache: 'no-store',
  };

  if (data) {
    options.body = data;
  }
  if (token) {
    options.headers = {
      authorization: token,
    };
  }
  if (contentType) {
    options.headers = {
      'Content-Type': contentType,
    };
  }
  if (revalidate) {
    options.next = {
      revalidate,
    };
  }

  if (returnData) {
    let data: any;

    try {
      const res = await fetch(`${process.env.API_URL}${apiEndpoint}`, options);
      data = await res.json();
    } catch (error) {
      console.log(error);
    }
    if (data) {
      if (completeData) {
        return data;
      } else {
        return data.data;
      }
    } else {
      return null;
    }
  } else {
    return fetch(`${process.env.API_URL}${apiEndpoint}`, options);
  }
};
