import React from 'react';
import PostJobForm from './PostJobForm';
import { getLoggedInRecruiterCompany } from '@/lib/api/companies';
// import { getUserSession } from '@/lib/core/session';
// import { getRecruiterCompany } from '@/lib/api/companies';

const PostJobPage = async () => {


    // const user = await getUserSession();
    // // console.log('user', user);
    // const company = await getRecruiterCompany(user?.id);

    const company = await getLoggedInRecruiterCompany();


    return (
        <div>
            <PostJobForm company={company} />
            {/* <PostJobForm recruiter={user} recruiterCompany={company} /> */}
        </div>
    );
};

export default PostJobPage;